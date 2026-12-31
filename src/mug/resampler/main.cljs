(ns mug.resampler.main
  (:require [mug.resampler.sinc :as sinc]))

(defonce output (atom nil))

(defn- forward! [data transfer]
  (.postMessage @output data transfer))

(defn- on-render [^js data]
  (let [channels (sinc/resample (.-offset data) (.-step data) (.-size data) (.-left data) (.-right data))]
    (forward! channels (.map channels #(.-buffer %)))))

(defn- on-copy [^js data]
  (let [channels #js [(.-left data) (.-right data)]]
    (forward! channels (.map channels #(.-buffer %)))))

(defn- on-message [^js data]
  (cond
    (string? data) (forward! data #js [])
    (.-port data) (reset! output (.-port data))
    (.-copy data) (on-copy data)
    :else (on-render data)))

(defn init! []
  (js/self.addEventListener "message" #(on-message (.-data %))))
