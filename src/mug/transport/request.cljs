(ns mug.transport.request
  (:require [mug.resampler.sinc :refer [taps]]
            [mug.scheduler.cache :as chunks]))

(defn- sample-span [rate from to]
  [(- (Math/floor (* rate (min from to))) taps)
   (+ (Math/ceil (* rate (max from to))) taps 1)])

(defn ready? [cache from to]
  (let [[start end] (sample-span (:rate cache) from to)]
    (chunks/ready? cache start (- end start))))

(defn request [cache from to size]
  (let [rate (:rate cache)
        [start end] (sample-span rate from to)
        [left right] (chunks/read cache start (- end start))]
    {:offset (- (* from rate) start)
     :step (/ (* rate (- to from)) size)
     :size size
     :left left
     :right right}))
