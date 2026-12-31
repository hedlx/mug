(ns mug.speaker.main
  (:require [mug.speaker.queue :as buffer]
            [shadow.cljs.modern :refer [defclass]]))

(defn- receive [state ^js data]
  (cond
    (= data "CLEAR") (swap! state buffer/clear)
    (array? data) (swap! state buffer/push data)
    :else (set! (.. data -port -onmessage) #(receive state (.-data %)))))

(defn- write! [outputs segments]
  (doseq [output outputs
          [index samples] (map-indexed vector output)]
    (reduce (fn [position {:keys [chunk start size]}]
              (let [source (buffer/channel chunk index)]
                (dotimes [i size]
                  (aset samples (+ position i) (aget source (+ start i)))))
              (+ position size))
            0
            segments)))

(defn- play [state port outputs]
  (when-let [[segments next] (buffer/pull @state (.-length (aget outputs 0 0)))]
    (write! outputs segments)
    (if (buffer/starving? next)
      (do (reset! state (buffer/request next))
          (.postMessage port "DATA_REQUIRED"))
      (reset! state next))))

(defclass BufferProcessor
  (extends js/AudioWorkletProcessor)

  (field state (atom buffer/empty-buffer))

  (constructor [this]
    (super)
    (set! (.. this -port -onmessage) #(receive state (.-data %))))

  Object
  (process [this _inputs outputs]
    (play state (.-port this) outputs)
    true))

(defn init! []
  (js/registerProcessor "buffer-processor" BufferProcessor))
