(ns mug.domain.spectrum
  (:require ["fourier-transform$default" :as rfft]
            [goog.math :as math]))

(def min-freq 30)
(def max-freq 20000)
(def tilt 3)
(def bass-freq 200)
(def bass-detail 4)

(defn- treble-size [rate]
  (Math/pow 2 (Math/round (Math/log2 (* 0.05 rate)))))

(defn window-size [rate]
  (* bass-detail (treble-size rate)))

(def ^:private hann
  (memoize
   (fn [size]
     (.from js/Float32Array #js {:length size} #(- 1 (Math/cos (/ (* 2 Math/PI %2) size)))))))

(defn- analyse [samples rate]
  (let [size (.-length samples)
        window (hann size)]
    {:magnitudes (rfft (.map samples #(* %1 (aget window %2))))
     :hz-per-bin (/ rate size)}))

(defn- decibels [magnitude]
  (* 20 (Math/log10 (+ 1e-9 magnitude))))

(defn- level [{:keys [magnitudes hz-per-bin]} low-freq high-freq]
  (let [low (/ low-freq hz-per-bin)
        high (/ high-freq hz-per-bin)]
    (cond
      (>= high (dec (.-length magnitudes))) js/-Infinity
      (< (- high low) 1) (let [bin (Math/floor low)]
                           (math/lerp (decibels (aget magnitudes bin))
                                      (decibels (aget magnitudes (inc bin)))
                                      (- low bin)))
      :else (loop [bin (Math/ceil low) loudest 0]
              (if (> bin high)
                (decibels loudest)
                (recur (inc bin) (max loudest (aget magnitudes bin))))))))

(defn- blended-level [bass treble low-freq high-freq]
  (let [part (math/clamp (Math/log2 (/ low-freq bass-freq)) 0 1)]
    (case part
      0 (level bass low-freq high-freq)
      1 (level treble low-freq high-freq)
      (math/lerp (level bass low-freq high-freq) (level treble low-freq high-freq) part))))

(defn- row-freq [row rows]
  (* max-freq (Math/pow (/ min-freq max-freq) (/ row rows))))

(defn levels [samples rate rows]
  (let [size (treble-size rate)
        start (quot (- (.-length samples) size) 2)
        bass (analyse samples rate)
        treble (analyse (.subarray samples start (+ start size)) rate)]
    (.from js/Float32Array #js {:length rows}
           (fn [_ row]
             (let [low (row-freq (inc row) rows)
                   high (row-freq row rows)]
               (+ (blended-level bass treble low high)
                  (* tilt (Math/log2 (/ low 1000)))))))))
