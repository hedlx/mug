(ns mug.scheduler.main
  (:require [goog.functions :as gfuncs]
            [mug.scheduler.plan :as plan]))

(def generator-url "js/generator/generator.js")
(def spectrogram-url "js/spectrogram/spectrogram.js")
(def bootstrap-path "js/bootstrap")
(def tick-ms 50)
(def max-workers 4)
(def evaluate-ms 100)

(defonce hooks (atom nil))
(defonce workers (atom {}))
(defonce compiler (atom nil))
(defonce painter (atom nil))
(defonce loaded (atom nil))
(defonce state (atom plan/initial))

(defn- url [path]
  (.-href (js/URL. path js/document.baseURI)))

(defn- post! [worker {:keys [samples] :as message}]
  (.postMessage worker (clj->js message) (if samples #js [(.-buffer samples)] #js [])))

(declare respawn!)

(defn- perform! [[kind & args]]
  (case kind
    :post (let [[id message] args] (post! (@workers id) message))
    :paint (post! @painter (first args))
    :compile (.postMessage @compiler (clj->js (first args)))
    :broadcast (let [message (clj->js (first args))]
                 (reset! loaded message)
                 (doseq [worker (vals @workers)] (.postMessage worker message)))
    :respawn (respawn! (first args))
    :reply (let [[reply result] args] (reply result))))

(defn- dispatch! [event]
  (let [before @state
        [after fx] (plan/step before event (js/performance.now))]
    (reset! state after)
    (when-not (identical? (:live before) (:live after))
      ((:on-live @hooks) (:live after)))
    (run! perform! fx)))

(defn- spawn [worker-url on-message]
  (doto (js/Worker. (url worker-url))
    (.addEventListener "message"
                       (fn [e]
                         (let [{:keys [type] :as message} (js->clj (.-data e) :keywordize-keys true)]
                           (dispatch! (on-message (keyword type) message)))))))

(defn- generator [id]
  (spawn generator-url (fn [type message] [type id message])))

(defn- respawn! [id]
  (.terminate (@workers id))
  (let [worker (generator id)]
    (swap! workers assoc id worker)
    (when-let [message @loaded]
      (.postMessage worker message))))

(defn start! [callbacks]
  (when (empty? @workers)
    (let [ids (range (min max-workers (max 1 (dec (or js/navigator.hardwareConcurrency 2)))))]
      (reset! hooks callbacks)
      (reset! compiler (spawn generator-url (fn [type message] [type message])))
      (reset! painter (spawn spectrogram-url (fn [type message] [type message])))
      (reset! workers (into {} (map (fn [id] [id (generator id)])) ids))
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
