(ns mug.worker
  (:require [cljs.js :refer [js-eval]]
            [cljs.reader :as reader]
            [mug.domain.eval :refer [output]]
            [mug.domain.notes]
            [mug.domain.params :as params]
            [mug.domain.samples :as samples]
            [mug.domain.spectrum :as spectrum]
            [mug.domain.stdlib :as std]
            [mug.eval :as eval]
            [mug.gen :as gen]
            [shadow.cljs.bootstrap.browser :as boot]))

(defonce evaluate (atom nil))
(defonce queue (atom (js/Promise.resolve)))
(defonce latest (atom 0))
(defonce header (atom nil))

(defn- reply
  ([message] (reply message []))
  ([message transfer] (js/self.postMessage (clj->js message) (into-array transfer))))

(defn- run-source [{:keys [version rate source values]}]
  (let [previous-rate @std/rate
        compiled #(reply (merge {:type "compiled" :version version :rate rate :values values} %))]
    (js/Promise.
     (fn [resolve]
       (if (< version @latest)
         (resolve)
         (do
           (reset! std/rate rate)
           (params/reset (reader/read-string values))
           (@evaluate source
                      (fn [warning]
                        (compiled (merge (select-keys @output [:header :js])
                                         {:warning (or warning (samples/gen-error @gen/current))
                                          :params (pr-str @params/declared)}))
                        (resolve))
                      (fn [failure]
                        (reset! std/rate previous-rate)
                        (compiled {:failure failure})
                        (resolve)))))))))

(defn- on-compile [{:keys [version bootstrap] :as message}]
  (reset! latest version)
  (when-not @evaluate
    (reset! evaluate (eval/build {:init boot/init :load boot/load} bootstrap)))
  (swap! queue #(.then % (fn [] (run-source message)))))

(defn- on-load [{:keys [version rate values js] :as message}]
  (let [ready #(reply (merge {:type "ready" :version version :rate rate} %))]
    (try
      (reset! std/rate rate)
      (params/reset (reader/read-string values))
      (when (not= (:header message) @header)
        (js-eval {:source (:header message)})
        (reset! header (:header message)))
      (js-eval {:source js})
      (ready {})
      (catch :default e
        (ready {:failure (str "load: " (ex-message e))})))))

(defn- on-render [{:keys [version start size]}]
  (let [[left right :as channels] (samples/generate @gen/current start size)]
    (reply {:type "chunk" :version version :start start :left left :right right}
           (distinct (map #(.-buffer ^js %) channels)))))

(defn- on-spectrum [{:keys [version index view columns samples start rate]}]
  (let [pixels (spectrum/paint samples start rate view columns)]
    (reply {:type "spectrum" :version version :index index :view view :pixels pixels}
           [(.-buffer pixels)])))

(defn init! []
  (js/self.addEventListener
   "message"
   (fn [e]
     (let [{:keys [type] :as message} (js->clj (.-data e) :keywordize-keys true)]
       (case type
         "compile" (on-compile message)
         "load" (on-load message)
         "render" (on-render message)
         "spectrum" (on-spectrum message)
         nil)))))
