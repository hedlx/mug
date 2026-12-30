(ns mug.worker
  (:require [cljs.reader :as reader]
            [mug.domain.params :as params]
            [mug.domain.samples :as samples]
            [mug.domain.stdlib :as std]
            [mug.eval :as eval]
            [mug.gen :as gen]
            [shadow.cljs.bootstrap.browser :as boot]))

(defonce evaluate (atom nil))
(defonce queue (atom (js/Promise.resolve)))
(defonce latest (atom 0))

(defn- reply
  ([message] (reply message []))
  ([message transfer] (js/self.postMessage (clj->js message) (into-array transfer))))

(defn- run-source [{:keys [version rate source values]}]
  (let [previous-rate @std/rate
        ready #(reply (merge {:type "ready" :version version :rate rate} %))]
    (js/Promise.
     (fn [resolve]
       (if (< version @latest)
         (resolve)
         (do
           (reset! std/rate rate)
           (params/reset (reader/read-string values))
           (@evaluate source
                      (fn [warning]
                        (ready {:warning (or warning (samples/gen-error @gen/current))
                                :params (pr-str @params/declared)})
                        (resolve))
                      (fn [failure]
                        (reset! std/rate previous-rate)
                        (ready {:failure failure})
                        (resolve)))))))))

(defn- on-source [{:keys [version bootstrap] :as message}]
  (reset! latest version)
  (when-not @evaluate
    (reset! evaluate (eval/build {:init boot/init :load boot/load} bootstrap)))
  (swap! queue #(.then % (fn [] (run-source message)))))

(defn- on-render [{:keys [version start size]}]
  (let [[left right :as channels] (samples/generate @gen/current start size)]
    (reply {:type "chunk" :version version :start start :left left :right right}
           (distinct (map #(.-buffer ^js %) channels)))))

(defn init! []
  (js/self.addEventListener
   "message"
   (fn [e]
     (let [{:keys [type] :as message} (js->clj (.-data e) :keywordize-keys true)]
       (case type
         "source" (on-source message)
         "render" (on-render message)
         nil)))))
