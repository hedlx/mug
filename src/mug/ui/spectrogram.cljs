(ns mug.ui.spectrogram
  (:require [re-frame.core :as rf]
            [mug.context :refer [manual-context]]
            [mug.domain.chunks :as chunks]
            [mug.domain.spectrum :as spectrum]
            [mug.domain.synth :as synth]
            [mug.pool :as pool]
            [mug.state.events :as events]
            [mug.ui.sidebar :refer [header-height]]))

(def pixels-per-second 135)
(def fill-margin-seconds 0.5)
(def edge-fade "linear-gradient(to right, transparent, black 2.5%, black 97.5%, transparent)")
(def max-tiles 60)
(def wave-seconds 0.02)
(def wave-width 14)
(def follow-seconds 0.033)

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

(defn- paint-chunk! [{:keys [columns-per-second key] :as view} cache index]
  (when-let [pixels (chunks/spectrum cache index key)]
    (let [[first count] (spectrum/chunk-columns columns-per-second index)
          {:keys [ready ctx]} (tile-at! view (quot first columns-per-second))
          x (mod first columns-per-second)]
      (when (zero? (aget ready x))
        (.putImageData ctx (js/ImageData. (js/Uint8ClampedArray. (.-buffer pixels)) count) x 0)
        (.fill ready 1 x (+ x count))))))

(defn- visible-seconds [{:keys [columns-per-second]} width]
  (+ (/ width columns-per-second 2) fill-margin-seconds))

(defn- fill! [view width cache position]
  (let [half (visible-seconds view width)]
    (doseq [index (range (chunks/index-at cache (- position half))
                         (inc (chunks/index-at cache (+ position half))))]
      (paint-chunk! view cache index))))

(defn- unchanged? [drawn cache frame]
  (and (identical? cache (:cache drawn)) (= frame (:frame drawn))))

(defn- make-view [columns-per-second rows]
  {:key [columns-per-second rows]
   :columns-per-second columns-per-second
   :rows rows
   :tiles (js/Map.)
   :version nil})

(defn- current-view [view cache]
  (let [version (:version cache)]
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
                       zoom (atom nil)
                       watch (fn watch []
                               (fit canvas)
                               (reset! drawn nil)
                               (reset! view (make-view (Math/round (* pixels-per-second js/devicePixelRatio)) (.-height canvas)))
                               (pool/view! (:key @view))
                               (reset! zoom (js/matchMedia (str "(resolution: " js/devicePixelRatio "dppx)")))
                               (.addEventListener @zoom "change" watch #js {:once true}))
                       tick (fn tick [time]
                              (reset! frame (js/requestAnimationFrame tick))
                              (fit canvas)
                              (when @drag
                                (follow! @drag time (/ (- time (or @previous time)) 1000)))
                              (reset! previous time)
                              (let [position (synth/position manual-context time)
                                    cache (:cache @manual-context)
                                    view (current-view view cache)
                                    width (.-width canvas)
                                    state [width position]]
                                (when-not (unchanged? @drawn cache state)
                                  (when-not (= width (first (:frame @drawn)))
                                    (pool/visible! (visible-seconds view width)))
                                  (reset! drawn {:cache cache :frame state})
                                  (fill! view width cache position)
                                  (draw! canvas view cache position))))]
                   (watch)
                   (tick (js/performance.now))
                   #(do (js/cancelAnimationFrame @frame)
                        (some-> @zoom (.removeEventListener "change" watch)))))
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
