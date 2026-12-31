(ns mug.pool
  (:require [goog.functions :as gfuncs]
            [mug.domain.chunks :as chunks]
            [mug.domain.render :as render]))

(def worker-url "js/worker/worker.js")
(def bootstrap-path "js/bootstrap")
(def reach (Math/ceil (/ 15 chunks/chunk-seconds)))
(def swap-seconds 1)
(def tick-ms 50)
(def max-workers 4)
(def evaluate-ms 100)
(def initial-rate 8000)

(defonce hooks (atom nil))
(defonce workers (atom {}))
(defonce compiler (atom nil))
(defonce state
  (atom {:workers {}
         :requested 0
         :position 0
         :live (chunks/empty-cache nil initial-rate)
         :next nil
         :replies {}}))

(defn- url [path]
  (.-href (js/URL. path js/document.baseURI)))

(defn- target-key [s]
  (if (:next s) :next :live))

(defn- target [s]
  (get s (target-key s)))

(defn- ahead-then-behind [center]
  (concat (range center (+ center reach))
          (range (dec center) (max -1 (- center reach)) -1)))

(defn- rendering [workers version]
  (set (keep (fn [{[job-version index] :job}] (when (= job-version version) index)) (vals workers))))

(defn- idle [workers version]
  (keep (fn [[id {:keys [job] worker-version :version}]]
          (when (and version (= worker-version version) (nil? job)) id))
        workers))

(defn- schedule [{:keys [workers position] :as s}]
  (let [{:keys [version size] :as cache} (target s)
        busy (rendering workers version)
        wanted (remove #(or (busy %) (chunks/has? cache %)) (ahead-then-behind (chunks/index-at cache position)))
        jobs (map vector (idle workers version) wanted)]
    [(reduce (fn [s [id index]] (assoc-in s [:workers id :job] [version index])) s jobs)
     (map (fn [[id index]] [:post id {:type "render" :version version :start (* index size) :size size}]) jobs)]))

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

(defn- on-tick [s position]
  (schedule (promote (prune (assoc s :position position)))))

(defn- step [s [kind & args]]
  (case kind
    :evaluate (apply on-evaluate s args)
    :compiled (apply on-compiled s args)
    :ready (apply on-ready s args)
    :chunk (apply on-chunk s args)
    :tick (apply on-tick s args)
    [s nil]))

(defn- perform! [[kind & args]]
  (case kind
    :post (let [[id message] args] (.postMessage (@workers id) (clj->js message)))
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
