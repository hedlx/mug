(ns mug.domain.render
  (:require [mug.domain.chunks :as chunks]))

(def taps 8)
(defn- weight [x cutoff]
  (let [y (* Math/PI x cutoff)]
    (* (if (zero? y) 1 (/ (Math/sin y) y))
       (Math/pow (Math/cos (/ (* Math/PI x) (* 2 (inc taps)))) 2))))

(def resolution 512)
(def weights
  (let [span (inc taps)
        table (js/Float64Array. (inc (* 2 span resolution)))]
    (dotimes [k (.-length table)]
      (aset table k (weight (- (/ k resolution) span) 1)))
    table))

(defn- table-weight [x]
  (let [position (* (+ x taps 1) resolution)
        k (Math/floor position)
        a (aget weights k)]
    (+ a (* (- position k) (- (aget weights (inc k)) a)))))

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

(defn resample [offset step size left right]
  (let [cutoff (min 1 (/ 1 (Math/abs step)))
        weigh (if (= 1 cutoff) table-weight #(weight % cutoff))
        out-left (js/Float32Array. size)
        out-right (js/Float32Array. size)]
    (dotimes [n size]
      (let [position (+ offset (* n step))
            index (Math/floor position)]
        (loop [i (- index taps -1) l 0 r 0 total 0]
          (if (> i (+ index taps))
            (do (aset out-left n (/ l total))
                (aset out-right n (/ r total)))
            (let [w (weigh (- i position))]
              (recur (inc i) (+ l (* w (aget left i))) (+ r (* w (aget right i))) (+ total w)))))))
    #js [out-left out-right]))
