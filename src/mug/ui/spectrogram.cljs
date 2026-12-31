(ns mug.ui.spectrogram
  (:require [mug.transport.main :as transport]
            [mug.ui.sidebar :refer [header-height]]
            [mug.ui.spectrogram.paint :as paint]
            [mug.ui.spectrogram.tiles :as tiles]))

(def pixels-per-second 135)
(defn- edge-fade [vertical?]
  (str "linear-gradient(to " (if vertical? "bottom" "right") ", transparent, black 2.5%, black 97.5%, transparent)"))

(defn- extent [canvas vertical?]
  (if vertical?
    [(.-height canvas) (.-width canvas)]
    [(.-width canvas) (.-height canvas)]))

(defn- pointer [vertical? e]
  (if vertical? (.-clientY e) (.-clientX e)))

(defn- drawn? [{:keys [drawn]} cache length position]
  (and (identical? cache (:cache drawn))
       (= length (:length drawn))
       (= position (:position drawn))))

(defn- render! [canvas {:keys [ctx vertical?]} state ms]
  (let [position (transport/position ctx ms)
        cache (:cache @ctx)
        [length] (extent canvas vertical?)]
    (when (tiles/stale? (:view @state) cache)
      (swap! state update :view tiles/invalidate! cache))
    (when-not (drawn? @state cache length position)
      (let [{:keys [view]} @state]
        (swap! state assoc :drawn {:cache cache :length length :position position})
        (tiles/fill! view length cache position)
        (paint/draw! canvas vertical? view cache position)))))

(defn- resize! [canvas {:keys [on-view on-visible vertical?] :as props} state]
  (let [scale js/devicePixelRatio]
    (set! (.-width canvas) (max 1 (Math/round (* scale (.-clientWidth canvas)))))
    (set! (.-height canvas) (max 1 (Math/round (* scale (.-clientHeight canvas))))))
  (let [[length across] (extent canvas vertical?)
        view (tiles/make-view (Math/round (* pixels-per-second js/devicePixelRatio)) across)]
    (when-not (= (:key view) (get-in @state [:view :key]))
      (swap! state assoc :view view)
      (on-view (:key view)))
    (on-visible (tiles/visible-seconds (:view @state) length))
    (swap! state assoc :drawn nil)
    (render! canvas props state (js/performance.now))))

(defn- watch-pixel-ratio! [state on-change]
  (let [query (js/matchMedia (str "(resolution: " js/devicePixelRatio "dppx)"))
        listener (fn []
                   (on-change)
                   (watch-pixel-ratio! state on-change))]
    (.addEventListener query "change" listener #js {:once true})
    (swap! state assoc :unwatch-pixel-ratio #(.removeEventListener query "change" listener))))

(defn- tick! [canvas {:keys [ctx] :as props} state ms]
  (let [{:keys [drag last-ms]} @state]
    (when drag
      (transport/glide ctx (:target drag) ms (/ (- ms (or last-ms ms)) 1000))))
  (swap! state assoc :last-ms ms)
  (render! canvas props state ms))

(defn- attach! [canvas {:keys [ctx] :as props} state]
  (let [resize #(resize! canvas props state)
        observer (js/ResizeObserver. resize)
        frame (fn frame [ms]
                (swap! state assoc :raf-id (js/requestAnimationFrame frame))
                (tick! canvas props state ms))]
    (.observe observer canvas)
    (watch-pixel-ratio! state resize)
    (resize)
    (frame (js/performance.now))
    (fn []
      (let [{:keys [raf-id unwatch-pixel-ratio drag]} @state]
        (js/cancelAnimationFrame raf-id)
        (.disconnect observer)
        (unwatch-pixel-ratio)
        (when drag
          (transport/release ctx (:target drag)))
        (reset! state {})))))

(defn- drag-to [{:keys [position from] :as drag} columns-per-second at]
  (let [seconds (/ (* js/devicePixelRatio (- at from)) columns-per-second)]
    (assoc drag :target (max 0 (- position seconds)))))

(defn spectrogram [{:keys [ctx vertical?] :as props}]
  (let [state (atom {})
        attach #(attach! % props state)
        start (fn [e]
                (.setPointerCapture (.-currentTarget e) (.-pointerId e))
                (transport/grab ctx)
                (let [position (transport/position ctx)]
                  (swap! state assoc :drag {:from (pointer vertical? e) :position position :target position})))
        move (fn [e]
               (when (:drag @state)
                 (swap! state update :drag drag-to (get-in @state [:view :columns-per-second]) (pointer vertical? e))))
        end (fn [_]
              (when-let [{:keys [target]} (:drag @state)]
                (transport/release ctx target)
                (swap! state dissoc :drag)))]
    (fn []
      [:div (if vertical?
              {:class "flex-auto overflow-hidden"}
              {:class "flex-none bb b--dark-gray" :style {:height header-height}})
       [:canvas {:class "db w-100 h-100"
                 :style {:cursor "grab" :touch-action "none" :mask-image (edge-fade vertical?)}
                 :on-pointer-down start
                 :on-pointer-move move
                 :on-pointer-up end
                 :on-pointer-cancel end
                 :ref attach}]])))
