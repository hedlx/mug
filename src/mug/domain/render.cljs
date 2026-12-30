(ns mug.domain.render)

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

(defn render [ctx read from to size]
  (let [rate (:rate @ctx)
        first-sample (* from rate)
        last-sample (* to rate)
        step (/ (- last-sample first-sample) size)
        start (- (Math/floor (min first-sample last-sample)) taps)
        end (+ (Math/ceil (max first-sample last-sample)) taps 1)
        channels (read ctx start (- end start))
        cutoff (min 1 (/ 1 (Math/abs step)))]
    (into-array
     (map (fn [samples]
            (into-array
             (map #(resample samples (- (+ first-sample (* % step)) start) cutoff)
                  (range size))))
          channels))))
