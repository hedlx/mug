(ns mug.domain.render
  (:require [mug.domain.chunks :as chunks]))

(def taps 8)
(defn- weight [x cutoff]
  (let [y (* Math/PI x cutoff)]
    (* (if (zero? y) 1 (/ (Math/sin y) y))
       (Math/pow (Math/cos (/ (* Math/PI x) (* 2 (inc taps)))) 2))))

(defn- resample [samples position cutoff]
  (let [index (Math/floor position)]
    (loop [i (- index taps -1) acc 0 total 0]
      (if (> i (+ index taps))
        (/ acc total)
        (let [w (weight (- i position) cutoff)]
          (recur (inc i) (+ acc (* w (aget samples i))) (+ total w)))))))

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
        channels (chunks/read cache start (- end start))
        cutoff (min 1 (/ 1 (Math/abs step)))]
    (into-array
     (map (fn [samples]
            (into-array
             (map #(resample samples (- (+ first-sample (* % step)) start) cutoff)
                  (range size))))
          channels))))
