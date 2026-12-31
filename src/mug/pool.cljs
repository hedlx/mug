(ns mug.pool
  (:require [goog.functions :as gfuncs]
            [mug.domain.chunks :as chunks]
            [mug.domain.render :as render]
            [mug.domain.spectrum :as spectrum]))

(def worker-url "js/worker/worker.js")
(def bootstrap-path "js/bootstrap")
(def reach (Math/ceil (/ 15 chunks/chunk-seconds)))
(def swap-seconds 1)
(def tick-ms 50)
(def max-workers 4)
(def evaluate-ms 100)
(def initial-rate 8000)
(def render-batch 4)

(defonce hooks (atom nil))
(defonce workers (atom {}))
(defonce compiler (atom nil))
(defonce state
  (atom {:workers {}
         :requested 0
         :position 0
         :visible 0
         :live (chunks/empty-cache nil initial-rate)
         :next nil
         :replies {}}))

(defn- url [path]
  (.-href (js/URL. path js/document.baseURI)))

(defn- target-key [s]
  (if (:next s) :next :live))

(defn- target [s]
  (get s (target-key s)))

(defn- outward [center step]
  (if (odd? step)
    (+ center (quot (inc step) 2))
    (- center (quot step 2))))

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

(defn- schedule [{:keys [workers position view visible] :as s}]
  (let [{:keys [version] :as cache} (target s)
        ids (vec (idle workers version))
        n (count ids)
        center (chunks/index-at cache position)
        inputs [center view visible workers]]
    (if (or (zero? n) (settled? s cache inputs))
      [s []]
      (let [rendering (busy workers :render version)
            analysing (busy workers :spectrum version)
            render? #(not (or (rendering (block-of %)) (chunks/has? cache %)))
            spectrum? #(and view
                            (<= (Math/abs (- % center)) (Math/ceil (/ visible chunks/chunk-seconds)))
                            (not (analysing %))
                            (not (chunks/spectrum cache % view))
                            (analysable? cache view %))
            urgent (if (:next s)
                     (pick n [] (Math/ceil (/ swap-seconds chunks/chunk-seconds))
                           #(let [index (+ center %)] (when (render? index) [:render (block-of index)])))
                     [])
            tasks (pick n urgent (dec (* 2 reach))
                        #(let [index (outward center %)]
                           (cond
                             (neg? index) nil
                             (render? index) [:render (block-of index)]
                             (spectrum? index) [:spectrum index])))
            jobs (map vector ids tasks)]
        [(reduce (fn [s [id [kind index]]] (assoc-in s [:workers id :job] [kind version index]))
                 (assoc s :settled (when (empty? tasks) {:cache cache :inputs inputs}))
                 jobs)
         (mapv (fn [[id task]] [:post id (job cache view task)]) jobs)]))))

(defn- promote [{:keys [live next position] :as s}]
  (if (and next (or (nil? (:version live)) (render/ready? next position (+ position swap-seconds))))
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

(defn- on-chunk [s id {:keys [version start left right]}]
  (schedule (promote (cond-> (assoc-in s [:workers id :job] nil)
                       (= version (:version (target s))) (update (target-key s) chunks/put start [left right])))))

(defn- on-spectrum [s id {:keys [version index view pixels]}]
  (schedule (promote (reduce (fn [s k]
                               (cond-> s
                                 (and (= view (:view s)) (= version (get-in s [k :version])))
                                 (update k chunks/put-spectrum index view pixels)))
                             (assoc-in s [:workers id :job] nil)
                             [:live :next]))))

(defn- on-view [s view]
  (schedule (cond-> (-> s (assoc :view view) (update :live chunks/clear-spectra))
              (:next s) (update :next chunks/clear-spectra))))

(defn- on-visible [s seconds]
  (schedule (assoc s :visible seconds)))

(defn- on-tick [s position]
  (schedule (promote (prune (assoc s :position position)))))

(defn- step [s [kind & args]]
  (case kind
    :evaluate (apply on-evaluate s args)
    :compiled (apply on-compiled s args)
    :ready (apply on-ready s args)
    :chunk (apply on-chunk s args)
    :spectrum (apply on-spectrum s args)
    :view (apply on-view s args)
    :visible (apply on-visible s args)
    :tick (apply on-tick s args)
    [s nil]))

(defn- perform! [[kind & args]]
  (case kind
    :post (let [[id {:keys [samples] :as message}] args]
            (.postMessage (@workers id) (clj->js message) (if samples #js [(.-buffer samples)] #js [])))
    :compile (.postMessage @compiler (clj->js (first args)))
    :broadcast (doseq [worker (vals @workers)] (.postMessage worker (clj->js (first args))))
    :reply (let [[reply result] args] (reply result))))

(defn- dispatch! [event]
  (let [before @state
        [after fx] (step before event)]
    (reset! state after)
    (when-not (identical? (:live before) (:live after))
      ((:on-live @hooks) (:live after)))
    (run! perform! fx)))

(defn- spawn [on-message]
  (doto (js/Worker. (url worker-url))
    (.addEventListener "message"
                       (fn [e]
                         (let [{:keys [type] :as message} (js->clj (.-data e) :keywordize-keys true)]
                           (dispatch! (on-message (keyword type) message)))))))

(defn start! [callbacks]
  (when (empty? @workers)
    (let [ids (range (min max-workers (max 1 (dec (or js/navigator.hardwareConcurrency 2)))))]
      (reset! hooks callbacks)
      (reset! compiler (spawn (fn [type message] [type message])))
      (reset! workers (into {} (map (fn [id] [id (spawn (fn [type message] [type id message]))])) ids))
      (swap! state assoc :workers (into {} (map (fn [id] [id {:version nil :job nil}])) ids))
      ((:on-live callbacks) (:live @state))
      (js/setInterval #(dispatch! [:tick ((:position @hooks))]) tick-ms))))

(def evaluate
  (gfuncs/debounce
   (fn [source rate values reply]
     (dispatch! [:evaluate {:type "compile" :source source :rate rate :values (pr-str values) :bootstrap (url bootstrap-path)} reply]))
   evaluate-ms))

(defn view! [view]
  (dispatch! [:view view]))

(defn visible! [seconds]
  (dispatch! [:visible seconds]))
