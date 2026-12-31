(ns mug.ui.spectrogram
  (:require [re-frame.core :as rf]
            [mug.context :refer [manual-context]]
            [mug.domain.chunks :as chunks]
            [mug.domain.palette :as palette]
            [mug.domain.spectrum :as spectrum]
            [mug.domain.synth :as synth]
            [mug.state.events :as events]
            [mug.ui.sidebar :refer [header-height]]))

(def pixels-per-second 135)
(def fill-margin-seconds 0.5)
(def edge-fade "linear-gradient(to right, transparent, black 2.5%, black 97.5%, transparent)")
(def max-tiles 60)
(def budget-ms 8)
(def wave-seconds 0.02)
(def wave-width 14)
(def follow-seconds 0.033)

(defn- column-levels [cache seconds rows]
  (let [rate (:rate cache)
        size (spectrum/window-size rate)
        start (- (Math/round (* rate seconds)) (quot size 2))]
    (when (chunks/ready? cache start size)
      (spectrum/levels (chunks/read-mono cache start size) rate rows))))

(defn- make-tile [width height]
  (let [canvas (.createElement js/document "canvas")]
    (set! (.-width canvas) width)
    (set! (.-height canvas) height)
    {:canvas canvas :ctx (.getContext canvas "2d") :ready (js/Uint8Array. width)}))

(defn- touch-tile! [tiles index tile]
  (.delete tiles index)
  (.set tiles index tile)
  (when (> (.-size tiles) max-tiles)
    (.delete tiles (.-value (.next (.keys tiles))))))

(defn- tile-at! [{:keys [tiles columns-per-second rows]} index]
  (or (.get tiles index)
      (let [tile (make-tile columns-per-second rows)]
        (touch-tile! tiles index tile)
        tile)))

(defn- paint-column! [{:keys [image pixels]} {:keys [ctx]} x levels]
  (dotimes [row (.-length levels)]
    (aset pixels row (palette/color (aget levels row))))
  (.putImageData ctx image x 0))

(defn- fill-column! [{:keys [columns-per-second rows] :as view} cache column]
  (when (>= column 0)
    (let [{:keys [ready] :as tile} (tile-at! view (quot column columns-per-second))
          x (mod column columns-per-second)]
      (when (zero? (aget ready x))
        (when-let [levels (column-levels cache (/ column columns-per-second) rows)]
          (paint-column! view tile x levels)
          (aset ready x 1))))))

(defn- fill! [{:keys [columns-per-second] :as view} width cache position]
  (let [deadline (+ (js/performance.now) budget-ms)
        center (Math/floor (* position columns-per-second))
        reach (+ (/ width 2) (* columns-per-second fill-margin-seconds))]
    (loop [distance 0]
      (cond
        (> distance reach) true
        (< (js/performance.now) deadline) (do (fill-column! view cache (+ center distance))
                                              (fill-column! view cache (- center distance))
                                              (recur (inc distance)))
        :else false))))

(defn- unchanged? [drawn cache frame]
  (and (identical? cache (:cache drawn)) (= frame (:frame drawn))))

(defn- make-view [columns-per-second rows]
  (let [image (js/ImageData. 1 rows)]
    {:key [columns-per-second rows]
     :columns-per-second columns-per-second
     :rows rows
     :tiles (js/Map.)
     :image image
     :pixels (js/Uint32Array. (.. image -data -buffer))
     :version nil}))

(defn- current-view [view canvas cache]
  (let [columns-per-second (Math/round (* pixels-per-second js/devicePixelRatio))
        rows (.-height canvas)
        version (:version cache)]
    (when-not (= [columns-per-second rows] (:key @view))
      (reset! view (make-view columns-per-second rows)))
    (when-not (= version (:version @view))
      (.forEach (:tiles @view) #(.fill (:ready %) 0))
      (swap! view assoc :version version))
    @view))

(defn- fit [canvas]
  (let [width (Math/round (* js/devicePixelRatio (.-clientWidth canvas)))
        height (max 1 (Math/round (* js/devicePixelRatio (.-clientHeight canvas))))]
    (when-not (and (= width (.-width canvas)) (= height (.-height canvas)))
      (set! (.-width canvas) width)
      (set! (.-height canvas) height))))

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

(defn- draw! [canvas {:keys [tiles columns-per-second]} cache position]
  (let [ctx (.getContext canvas "2d")
        width (.-width canvas)
        height (.-height canvas)
        half (/ width columns-per-second 2)
        ->x #(Math/round (+ (/ width 2) (* columns-per-second (- % position))))]
    (.clearRect ctx 0 0 width height)
    (doseq [index (range (Math/floor (- position half)) (+ position half 1))]
      (when-let [tile (.get tiles index)]
        (touch-tile! tiles index tile)
        (.drawImage ctx (:canvas tile) (->x index) 0)))
    (draw-playhead ctx cache position (->x position) height)))

(defn- drag-to [{:keys [position from] :as drag} columns-per-second e]
  (let [seconds (/ (* js/devicePixelRatio (- (.-clientX e) from)) columns-per-second)]
    (assoc drag :target (max 0 (- position seconds)))))

(defn- follow! [{:keys [target]} time elapsed]
  (let [position (synth/position manual-context time)
        pull (- 1 (Math/exp (/ (- elapsed) follow-seconds)))]
    (synth/move manual-context (+ position (* pull (- target position))))))

(defn spectrogram []
  (let [drag (atom nil)
        view (atom nil)
        attach (fn [canvas]
                 (let [frame (atom nil)
                       previous (atom nil)
                       drawn (atom nil)
                       tick (fn tick [time]
                              (reset! frame (js/requestAnimationFrame tick))
                              (fit canvas)
                              (when @drag
                                (follow! @drag time (/ (- time (or @previous time)) 1000)))
                              (reset! previous time)
                              (let [position (synth/position manual-context time)
                                    cache (:cache @manual-context)
                                    view (current-view view canvas cache)
                                    width (.-width canvas)
                                    state [width (.-height canvas) position (:key view)]]
                                (when-not (unchanged? @drawn cache state)
                                  (reset! drawn (when (fill! view width cache position) {:cache cache :frame state}))
                                  (draw! canvas view cache position))))]
                   (tick (js/performance.now))
                   #(js/cancelAnimationFrame @frame)))
        start (fn [e]
                (.setPointerCapture (.-currentTarget e) (.-pointerId e))
                (rf/dispatch-sync [::events/grab])
                (let [position (synth/position manual-context)]
                  (reset! drag {:from (.-clientX e) :position position :target position})))
        move (fn [e]
               (when @drag
                 (swap! drag drag-to (:columns-per-second @view) e)))
        end (fn [_]
              (when @drag
                (rf/dispatch-sync [::events/release (:target @drag)])
                (reset! drag nil)))]
    (fn []
      [:div {:class "flex-none bb b--dark-gray" :style {:height header-height}}
       [:canvas {:class "db w-100 h-100"
                 :style {:cursor "grab" :touch-action "none" :mask-image edge-fade}
                 :on-pointer-down start
                 :on-pointer-move move
                 :on-pointer-up end
                 :on-pointer-cancel end
                 :ref attach}]])))
