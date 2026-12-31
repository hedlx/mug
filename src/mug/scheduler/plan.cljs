(ns mug.scheduler.plan
  (:require [mug.scheduler.cache :as chunks]
            [mug.spectrogram.spectrum :as spectrum]
            [mug.transport.request :as request]))

(def reach (Math/ceil (/ 15 chunks/chunk-seconds)))
(def swap-seconds 1)
(def initial-rate 8000)
(def render-batch 4)
(def ahead-ratio 3)
(def swap-chunks (Math/ceil (/ swap-seconds chunks/chunk-seconds)))
(def job-smoothing 0.2)
(def stuck-ms 10000)

(def initial
  {:workers {}
   :painter {:job nil}
   :requested 0
   :now 0
   :job-ms 0
   :playing? false
   :position 0
   :visible 0
   :live (chunks/empty-cache nil initial-rate)
   :next nil
   :replies {}})

(defn- target-key [s]
  (if (:next s) :next :live))

(defn- target [s]
  (get s (target-key s)))

(defn- outward [center step]
  (let [group (quot step (inc ahead-ratio))
        slot (mod step (inc ahead-ratio))]
    (if (< slot ahead-ratio)
      (+ center (* ahead-ratio group) slot)
      (- center (inc group)))))

(defn- forward [center lead step]
  (let [ahead (- (inc reach) lead)]
    (if (< step ahead)
      (+ center lead step)
      (- center (inc (- step ahead))))))

(defn- lead-of [{:keys [playing? job-ms]}]
  (if playing? (Math/ceil (/ job-ms 1000 chunks/chunk-seconds)) 0))

(defn- pick [n tasks steps task-at]
  (loop [tasks tasks
         step 0]
    (if (or (= n (count tasks)) (= step steps))
      tasks
      (recur (let [task (task-at step)]
               (cond-> tasks (and task (not (some #{task} tasks))) (conj task)))
             (inc step)))))

(defn- busy [workers kind version]
  (set (keep (fn [{[job-kind job-version index] :job}] (when (and (= job-kind kind) (= job-version version)) index)) (vals workers))))

(defn- idle [workers version]
  (keep (fn [[id {:keys [job] worker-version :version}]]
          (when (and version (= worker-version version) (nil? job)) id))
        workers))

(defn- block-of [index]
  (* render-batch (quot index render-batch)))

(defn- settled? [{:keys [settled]} cache inputs]
  (and (identical? cache (:cache settled))
       (= inputs (:inputs settled))))

(defn- analysable? [{:keys [rate] :as cache} [columns-per-second] index]
  (let [[start length] (spectrum/span rate columns-per-second (spectrum/chunk-columns columns-per-second index))]
    (chunks/ready? cache start length)))

(defn- job [{:keys [version size rate] :as cache} [columns-per-second :as view] [kind index]]
  (case kind
    :render {:type "render" :version version :start (* index size) :size (* render-batch size)}
    :spectrum (let [columns (spectrum/chunk-columns columns-per-second index)
                    [start length] (spectrum/span rate columns-per-second columns)]
                {:type "spectrum" :version version :index index :view view :columns columns
                 :start start :rate rate :samples (chunks/read-mono cache start length)})))

(defn- around [center order task-at]
  #(let [index (order %)]
     (when (and (not (neg? index)) (<= (Math/abs (- index center)) reach))
       (task-at index))))

(defn- order [playing? center lead]
  (if playing? (partial forward center lead) (partial outward center)))

(defn- schedule [{:keys [workers painter position view visible playing? now] :as s}]
  (let [{:keys [version] :as cache} (target s)
        ids (vec (idle workers version))
        paint? (and version (nil? (:job painter)))
        center (chunks/index-at cache position)
        lead (lead-of s)
        inputs [center lead playing? view visible workers painter]]
    (if (or (and (empty? ids) (not paint?)) (settled? s cache inputs))
      [s []]
      (let [rendering (busy workers :render version)
            render? #(not (or (rendering (block-of %)) (chunks/has? cache %)))
            spectrum? #(and view
                            (<= (Math/abs (- % center)) (Math/ceil (/ visible chunks/chunk-seconds)))
                            (not (chunks/spectrum cache % view))
                            (analysable? cache view %))
            steps (* (inc ahead-ratio) reach)
            urgent (if (:next s)
                     (pick (count ids) [] (inc swap-chunks)
                           #(let [index (+ center lead %)] (when (render? index) [:render (block-of index)])))
                     [])
            renders (pick (count ids) urgent steps
                          (around center (order playing? center lead) #(when (render? %) [:render (block-of %)])))
            paints (if paint?
                     (pick 1 [] steps (around center (order playing? center 0) #(when (spectrum? %) [:spectrum %])))
                     [])
            jobs (map vector ids renders)]
        [(cond-> (reduce (fn [s [id [kind index]]] (update-in s [:workers id] assoc :job [kind version index] :since now))
                         (assoc s :settled (when (and (empty? renders) (empty? paints)) {:cache cache :inputs inputs}))
                         jobs)
           (seq paints) (assoc-in [:painter :job] (first paints)))
         (cond-> (mapv (fn [[id task]] [:post id (job cache view task)]) jobs)
           (seq paints) (conj [:paint (job cache view (first paints))]))]))))

(defn- caught-up? [live next position]
  (>= (chunks/ahead next position swap-chunks)
      (chunks/ahead live position swap-chunks)))

(defn- promote [{:keys [live next position] :as s}]
  (if (and next (or (nil? (:version live))
                    (request/ready? next position (+ position swap-seconds))
                    (caught-up? live next position)))
    (assoc s :live next :next nil)
    s))

(defn- prune [{:keys [position] :as s}]
  (let [near #(chunks/keep-near % (chunks/index-at % position) reach)]
    (cond-> (update s :live near)
      (:next s) (update :next near))))

(defn- newer? [s version]
  (> version (or (:version (target s)) 0)))

(defn- activate [s version rate]
  (-> s
      (assoc :next (chunks/empty-cache version rate))
      (update :replies #(into {} (remove (fn [[v]] (< v version))) %))))

(defn- on-evaluate [s message reply]
  (let [version (inc (:requested s))]
    [(-> s
         (assoc :requested version)
         (assoc-in [:replies version] reply))
     [[:compile (assoc message :version version)]]]))

(defn- on-compiled [s {:keys [version failure] :as result}]
  (let [reply (get-in s [:replies version])]
    [(update s :replies dissoc version)
     (cond-> []
       reply (conj [:reply reply (-> result (dissoc :header :js :values) (assoc :type "ready"))])
       (not failure) (conj [:broadcast (-> result
                                           (select-keys [:version :rate :values :header :js])
                                           (assoc :type "load"))]))]))

(defn- on-ready [s id {:keys [version rate failure]}]
  (let [success? (not failure)]
    (schedule (promote (cond-> s
                         success? (assoc-in [:workers id :version] version)
                         (and success? (newer? s version)) (activate version rate))))))

(defn- measure [job-ms ms]
  (if (pos? job-ms) (+ job-ms (* job-smoothing (- ms job-ms))) ms))

(defn- finish [s id]
  (let [since (get-in s [:workers id :since])]
    (cond-> (update-in s [:workers id] assoc :job nil :since nil)
      since (update :job-ms measure (- (:now s) since)))))

(defn- on-chunk [s id {:keys [version start left right]}]
  (schedule (promote (reduce (fn [s k]
                               (cond-> s
                                 (= version (get-in s [k :version])) (update k chunks/put start [left right])))
                             (finish s id)
                             [:live :next]))))

(defn- on-spectrum [s {:keys [version index view pixels]}]
  (schedule (promote (reduce (fn [s k]
                               (cond-> s
                                 (and (= view (:view s)) (= version (get-in s [k :version])))
                                 (update k chunks/put-spectrum index view pixels)))
                             (assoc-in s [:painter :job] nil)
                             [:live :next]))))

(defn- on-view [s view]
  (schedule (cond-> (-> s (assoc :view view) (update :live chunks/clear-spectra))
              (:next s) (update :next chunks/clear-spectra))))

(defn- on-visible [s seconds]
  (schedule (assoc s :visible seconds)))

(defn- playing? [{:keys [position tick]} now]
  (when tick
    (let [elapsed (/ (- now (:now tick)) 1000)]
      (and (pos? elapsed)
           (< 0.5 (/ (- position (:position tick)) elapsed) 2)))))

(defn- stuck [{:keys [workers now]}]
  (keep (fn [[id {:keys [job since]}]] (when (and job (> (- now since) stuck-ms)) id)) workers))

(defn- restart [[s fx] ids]
  [(reduce (fn [s id] (assoc-in s [:workers id] {:version nil :job nil :since nil})) s ids)
   (into fx (map (fn [id] [:respawn id])) ids)])

(defn- on-tick [s position]
  (let [s (-> s
              (assoc :position position)
              (assoc :playing? (boolean (playing? (assoc s :position position) (:now s))))
              (assoc :tick {:position position :now (:now s)}))
        ids (stuck s)]
    (if (seq ids)
      (let [[s fx] (restart [s []] ids)
            [s more] (schedule (promote (prune s)))]
        [s (into fx more)])
      (schedule (promote (prune s))))))

(defn step [s [kind & args] now]
  (let [s (assoc s :now now)]
    (case kind
    :evaluate (apply on-evaluate s args)
    :compiled (apply on-compiled s args)
    :ready (apply on-ready s args)
    :chunk (apply on-chunk s args)
    :spectrum (apply on-spectrum s args)
    :view (apply on-view s args)
    :visible (apply on-visible s args)
    :tick (apply on-tick s args)
    [s nil])))
