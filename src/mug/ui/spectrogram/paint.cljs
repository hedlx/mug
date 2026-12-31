(ns mug.ui.spectrogram.paint
  (:require [mug.scheduler.cache :as chunks]
            [mug.ui.spectrogram.tiles :as tiles]))

(def wave-seconds 0.02)
(def wave-width 14)

(defn- rising-edge [samples end]
  (loop [i 1]
    (cond
      (>= i end) 0
      (and (neg? (aget samples (dec i))) (>= (aget samples i) 0)) i
      :else (recur (inc i)))))

(defn- draw-playhead [ctx cache position center height]
  (let [scale js/devicePixelRatio
        rate (:rate cache)
        size (Math/round (* rate wave-seconds))
        samples (chunks/read-mono cache (- (Math/round (* rate position)) size) (* 2 size))
        start (rising-edge samples size)]
    (.beginPath ctx)
    (dotimes [y (inc height)]
      (let [part (/ y height)
            sample (aget samples (+ start (Math/floor (* part (dec size)))))]
        (.lineTo ctx (+ center (* sample wave-width scale (Math/sin (* Math/PI part)))) y)))
    (set! (.-lineJoin ctx) "round")
    (doseq [[color width] [["#111111" 4] ["#eeeeee" 1.5]]]
      (set! (.-strokeStyle ctx) color)
      (set! (.-lineWidth ctx) (* width scale))
      (.stroke ctx))))

(defn- draw-grid [ctx ->x from to height]
  (let [scale js/devicePixelRatio]
    (doseq [second (range (max 0 (Math/ceil from)) (inc to))]
      (set! (.-fillStyle ctx) (cond
                                (zero? second) "rgba(253, 149, 103, 0.45)"
                                (zero? (mod second 5)) "rgba(255, 255, 255, 0.12)"
                                :else "rgba(255, 255, 255, 0.05)"))
      (.fillRect ctx (->x second) 0 scale height))))

(defn draw! [canvas vertical? {:keys [tiles columns-per-second]} cache position]
  (let [ctx (.getContext canvas "2d")
        [width height] (if vertical?
                         [(.-height canvas) (.-width canvas)]
                         [(.-width canvas) (.-height canvas)])
        half (/ width columns-per-second 2)
        ->x #(Math/round (+ (/ width 2) (* columns-per-second (- % position))))]
    (.setTransform ctx 1 0 0 1 0 0)
    (.clearRect ctx 0 0 (.-width canvas) (.-height canvas))
    (when vertical?
      (.setTransform ctx 0 1 -1 0 (.-width canvas) 0))
    (doseq [index (range (Math/floor (- position half)) (+ position half 1))]
      (when-let [tile (.get tiles index)]
        (tiles/touch! tiles index tile)
        (.drawImage ctx (:canvas tile) (->x index) 0)))
    (draw-grid ctx ->x (- position half) (+ position half) height)
    (draw-playhead ctx cache position (->x position) height)))
