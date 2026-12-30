(ns mug.ui.spectrogram
  (:require [goog.math :as math]
            [re-frame.core :as rf]
            [mug.context :refer [manual-context]]
            [mug.domain.chunks :as chunks]
            [mug.domain.spectrum :as spectrum]
            [mug.domain.synth :as synth]
            [mug.state.events :as events]
            [mug.ui.sidebar :refer [header-height]]))

(def visible-seconds 10)
(def edge-fade "linear-gradient(to right, transparent, black 10%, black 90%, transparent)")
(def max-tiles 60)
(def budget-ms 8)
(def wave-seconds 0.02)
(def wave-width 14)
(def follow-speed 0.4)
(def min-db -80)
(def max-db 0)
(def magma [0x111111 0x180f3e 0x451077 0x721f81 0x9f2f7f 0xcd4071 0xf1605d 0xfd9567 0xfec98d 0xfcfdbf])

(def colors
  (.from js/Uint32Array #js {:length 256}
         (fn [_ i]
           (let [position (* (/ i 255) (dec (count magma)))
                 index (min (Math/floor position) (- (count magma) 2))
                 channel (fn [shift]
                           (Math/round (math/lerp (bit-and 255 (bit-shift-right (magma index) shift))
                                                  (bit-and 255 (bit-shift-right (magma (inc index)) shift))
                                                  (- position index))))]
             (bit-or 0xff000000 (bit-shift-left (channel 0) 16) (bit-shift-left (channel 8) 8) (channel 16))))))

(defn- color [db]
  (aget colors (Math/round (* 255 (math/clamp (/ (- db min-db) (- max-db min-db)) 0 1)))))

(defn- column-span [cache seconds]
  (let [rate (:rate cache)
        size (spectrum/window-size rate)]
    [(- (Math/round (* rate seconds)) (quot size 2)) size]))

(defn- draw-column [canvas x cache [start size]]
  (let [ctx (.getContext canvas "2d")
        rows (.-height canvas)
        image (.createImageData ctx 1 rows)
        samples (chunks/mix (chunks/read cache start size))
        levels (spectrum/levels samples (:rate cache) rows)]
    (.set (js/Uint32Array. (.. image -data -buffer))
          (.from js/Uint32Array levels color))
    (.putImageData ctx image x 0)))

(defn- make-tile [width height]
  (let [canvas (.createElement js/document "canvas")]
    (set! (.-width canvas) width)
    (set! (.-height canvas) height)
    {:canvas canvas :ready (js/Uint8Array. width)}))

(defn- get-tile [{:keys [tiles columns-per-second rows]} index]
  (let [tile (or (.get tiles index) (make-tile columns-per-second rows))]
    (.delete tiles index)
    (.set tiles index tile)
    (when (> (.-size tiles) max-tiles)
      (.delete tiles (.-value (.next (.keys tiles)))))
    tile))

(defn- fill-column [{:keys [columns-per-second] :as view} cache column]
  (when (>= column 0)
    (let [index (quot column columns-per-second)
          x (mod column columns-per-second)
          {:keys [canvas ready]} (get-tile view index)
          [start size :as span] (column-span cache (/ column columns-per-second))]
      (when (and (zero? (aget ready x)) (chunks/ready? cache start size))
        (draw-column canvas x cache span)
        (aset ready x 1)))))

(defn- fill [{:keys [columns-per-second] :as view} cache position]
  (let [deadline (+ (js/performance.now) budget-ms)
        center (Math/floor (* position columns-per-second))
        reach (* columns-per-second (inc (/ visible-seconds 2)))]
    (loop [distance 0]
      (when (and (<= distance reach) (< (js/performance.now) deadline))
        (fill-column view cache (+ center distance))
        (fill-column view cache (- center distance))
        (recur (inc distance))))))

(defn- current-view [view canvas cache]
  (let [columns-per-second (max 1 (Math/round (/ (.-width canvas) visible-seconds)))
        rows (.-height canvas)
        key [columns-per-second rows]
        version (:version cache)]
    (when-not (= key (:key @view))
      (reset! view {:key key :columns-per-second columns-per-second :rows rows :tiles (js/Map.)}))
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
  (or (some #(when (and (neg? (aget samples (dec %))) (>= (aget samples %) 0)) %)
            (range 1 end))
      0))

(defn- draw-playhead [ctx cache position center height]
  (let [scale js/devicePixelRatio
        rate (:rate cache)
        size (Math/round (* rate wave-seconds))
        samples (chunks/mix (chunks/read cache (-(Math/round (* rate position)) size) (* 2 size)))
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

(defn- draw [canvas {:keys [tiles columns-per-second]} cache position]
  (let [ctx (.getContext canvas "2d")
        width (.-width canvas)
        height (.-height canvas)
        half (/ visible-seconds 2)
        ->x #(Math/round (+ (/ width 2) (* columns-per-second (- % position))))]
    (.clearRect ctx 0 0 width height)
    (doseq [index (range (Math/floor (- position half)) (+ position half 1))]
      (when-let [tile (.get tiles index)]
        (.drawImage ctx (:canvas tile) (->x index) 0)))
    (draw-playhead ctx cache position (->x position) height)))

(defn- drag-to [{:keys [position from] :as drag} e]
  (let [width (.. e -currentTarget -clientWidth)
        seconds (* visible-seconds (/ (- (.-clientX e) from) width))]
    (assoc drag :target (max 0 (- position seconds)))))

(defn- follow [{:keys [target]}]
  (let [position (synth/position manual-context)]
    (synth/move manual-context (+ position (* follow-speed (- target position))))))

(defn spectrogram []
  (let [drag (atom nil)
        view (atom nil)
        attach (fn [canvas]
                 (let [frame (atom nil)
                       tick (fn tick []
                              (reset! frame (js/requestAnimationFrame tick))
                              (fit canvas)
                              (when @drag (follow @drag))
                              (let [position (synth/position manual-context)
                                    cache (:cache @manual-context)
                                    view (current-view view canvas cache)]
                                (fill view cache position)
                                (draw canvas view cache position)))]
                   (tick)
                   #(js/cancelAnimationFrame @frame)))
        start (fn [e]
                (.setPointerCapture (.-currentTarget e) (.-pointerId e))
                (rf/dispatch-sync [::events/grab])
                (let [position (synth/position manual-context)]
                  (reset! drag {:from (.-clientX e) :position position :target position})))
        move (fn [e]
               (when @drag
                 (swap! drag drag-to e)))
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
