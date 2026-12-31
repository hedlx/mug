(ns mug.ui.spectrogram.tiles
  (:require [mug.scheduler.cache :as chunks]
            [mug.spectrogram.spectrum :as spectrum]))

(def max-tiles 60)
(def fill-margin-seconds 0.5)

(defn make-view [columns-per-second rows]
  {:key [columns-per-second rows]
   :columns-per-second columns-per-second
   :rows rows
   :tiles (js/Map.)
   :version nil})

(defn stale? [view cache]
  (not= (:version view) (:version cache)))

(defn invalidate! [{:keys [tiles] :as view} cache]
  (.forEach tiles #(.fill (:ready %) 0))
  (assoc view :version (:version cache)))

(defn visible-seconds [{:keys [columns-per-second]} width]
  (+ (/ width columns-per-second 2) fill-margin-seconds))

(defn touch! [tiles index tile]
  (.delete tiles index)
  (.set tiles index tile)
  (when (> (.-size tiles) max-tiles)
    (.delete tiles (.-value (.next (.keys tiles))))))

(defn- make-tile [width height]
  (let [canvas (.createElement js/document "canvas")]
    (set! (.-width canvas) width)
    (set! (.-height canvas) height)
    {:canvas canvas :ctx (.getContext canvas "2d") :ready (js/Uint8Array. width)}))

(defn- tile-at! [{:keys [tiles columns-per-second rows]} index]
  (or (.get tiles index)
      (let [tile (make-tile columns-per-second rows)]
        (touch! tiles index tile)
        tile)))

(defn- paint-chunk! [{:keys [columns-per-second key] :as view} cache index]
  (when-let [pixels (chunks/spectrum cache index key)]
    (let [[start-column columns] (spectrum/chunk-columns columns-per-second index)
          {:keys [ready ctx]} (tile-at! view (quot start-column columns-per-second))
          x (mod start-column columns-per-second)]
      (when (zero? (aget ready x))
        (.putImageData ctx (js/ImageData. (js/Uint8ClampedArray. (.-buffer pixels)) columns) x 0)
        (.fill ready 1 x (+ x columns))))))

(defn fill! [view width cache position]
  (let [half (visible-seconds view width)]
    (doseq [index (range (chunks/index-at cache (- position half))
                         (inc (chunks/index-at cache (+ position half))))]
      (paint-chunk! view cache index))))
