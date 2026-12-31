(ns mug.domain.render
  (:require [mug.domain.chunks :as chunks]))

(def taps 8)
(defn- weight [x cutoff]
  (let [y (* Math/PI x cutoff)]
    (* (if (zero? y) 1 (/ (Math/sin y) y))
       (Math/pow (Math/cos (/ (* Math/PI x) (* 2 (inc taps)))) 2))))

(defn- sample-span [rate from to]
  [(- (Math/floor (* rate (min from to))) taps)
   (+ (Math/ceil (* rate (max from to))) taps 1)])

(defn ready? [cache from to]
  (let [[start end] (sample-span (:rate cache) from to)]
    (chunks/ready? cache start (- end start))))

(defn render [cache from to size]
  (let [rate (:rate cache)
        first-sample (* from rate)
        step (/ (- (* to rate) first-sample) size)
        [start end] (sample-span rate from to)
        [left right] (chunks/read cache start (- end start))
        cutoff (min 1 (/ 1 (Math/abs step)))
        out-left (js/Float32Array. size)
        out-right (js/Float32Array. size)]
    (dotimes [n size]
      (let [position (- (+ first-sample (* n step)) start)
            index (Math/floor position)]
        (loop [i (- index taps -1) l 0 r 0 total 0]
          (if (> i (+ index taps))
            (do (aset out-left n (/ l total))
                (aset out-right n (/ r total)))
            (let [w (weight (- i position) cutoff)]
              (recur (inc i) (+ l (* w (aget left i))) (+ r (* w (aget right i))) (+ total w)))))))
    #js [out-left out-right]))
