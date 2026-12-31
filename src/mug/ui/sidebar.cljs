(ns mug.ui.sidebar
  (:require [re-frame.core :as rf]
            [reagent.core :as r]
            [mug.state.db :refer [rates]]
            [mug.state.events :as events]
            [mug.state.subs :as subs]
            [mug.ui.icons :as icons]
            [mug.ui.theme :as theme]))

(def header-height "6rem")

(def glyphs "01<>/\\|#%&*+=~^")

(defn- glyph []
  (nth glyphs (rand-int (count glyphs))))

(defn- masked [text hidden?]
  (apply str (map-indexed (fn [i c] (if (and (not= c " ") (hidden? i)) (glyph) c)) text)))

(defn- animate! [timer shown text hidden-at]
  (js/clearInterval @timer)
  (let [frame (atom 0)]
    (reset! timer (js/setInterval
                   (fn []
                     (let [hidden? (hidden-at (swap! frame inc))]
                       (reset! shown (masked text hidden?))
                       (when-not (some hidden? (range (count text)))
                         (js/clearInterval @timer)
                         (reset! timer nil))))
                   30))))

(defn- decode! [timer shown text]
  (animate! timer shown text (fn [frame] #(>= % (quot frame 2)))))

(defn- flicker! [timer shown text]
  (let [letters (remove #(= " " (nth text %)) (range (count text)))
        third (/ (count letters) 3)
        lives (->> (shuffle letters)
                   (take (+ (Math/ceil third) (rand-int (inc (Math/floor third)))))
                   (map (fn [i] [i (+ 3 (rand-int 8))]))
                   (into {}))]
    (animate! timer shown text (fn [frame] #(> (get lives % 0) frame)))))

(defn- scramble [_ _]
  (let [shown (r/atom "")
        timer (atom nil)
        idle (atom nil)
        text (atom "")
        schedule! (fn schedule! []
                    (reset! idle (js/setTimeout
                                  (fn []
                                    (when-not @timer
                                      (flicker! timer shown @text))
                                    (schedule!))
                                  (+ 3000 (rand-int 5000)))))]
    (r/create-class
     {:component-did-mount (fn [this]
                             (reset! text (second (r/argv this)))
                             (decode! timer shown @text)
                             (schedule!))
      :component-did-update (fn [this [_ _ old-trigger]]
                              (let [[_ value trigger] (r/argv this)]
                                (reset! text value)
                                (when (not= trigger old-trigger)
                                  (decode! timer shown value))))
      :component-will-unmount (fn []
                                (js/clearInterval @timer)
                                (js/clearTimeout @idle))
      :reagent-render (fn [_ _] [:span {:class "db"} @shown])})))

(defn- logo []
  (let [playing? @(rf/subscribe [::subs/playing?])]
    [:div {:class "mug-panel mug-brand flex-none flex items-center ph3" :style {:height header-height}}
     [:span {:class (str "mug-logo" (when playing? " mug-live")) :data-text "μG"} "μG"]
     [:div {:class "mug-tagline"}
      [scramble "wannabe" playing?]
      [scramble "music synthesizer" playing?]]
     [:span {:class (str "mug-dot" (when playing? " mug-live")) :style {:margin-left "auto"}}]]))

(defn- playback []
  (let [playing? @(rf/subscribe [::subs/playing?])]
    [:div {:class "pa3 flex" :style {:gap theme/gap}}
     [:button {:class (str "mug-btn mug-play flex-auto" (when playing? " mug-playing"))
               :on-click #(rf/dispatch [(if playing? ::events/stop ::events/play)])}
      (if playing? [:<> [icons/equalizer] [icons/stop]] [icons/play])
      (if playing? "Stop" "Play")]
     [:button {:class "mug-btn flex-none"
               :style {:width "2.75rem" :padding 0}
               :aria-label "rewind"
               :on-click #(rf/dispatch [::events/rewind])}
      [icons/rewind]]]))

(defn- sample-rate []
  (let [native @(rf/subscribe [::subs/native-rate])]
    [:label {:class "db pa3"}
     [:span {:class "mug-label"} "sample rate" [:span {:class "mug-value"} "Hz"]]
     [:select {:class "mug-field"
               :value @(rf/subscribe [::subs/rate])
               :on-change #(rf/dispatch [::events/set-rate (js/parseInt (.. % -target -value))])}
      (for [rate rates]
        ^{:key rate} [:option {:value rate} (str rate (when (= rate native) " · native"))])]]))

(defn- volume []
  (let [percent (Math/round (* 100 @(rf/subscribe [::subs/volume])))]
    [:label {:class "db pa3"}
     [:span {:class "mug-label"} "volume" [:span {:class "mug-value"} (str percent "%")]]
     [:input {:class "mug-range"
              :style {"--p" (str percent "%")}
              :type "range" :min 0 :max 1 :step 0.01
              :value (/ percent 100)
              :on-change #(rf/dispatch [::events/set-volume (js/parseFloat (.. % -target -value))])}]]))

(defn- share []
  (let [state @(rf/subscribe [::subs/share])]
    [:div {:class "pa3" :style {:margin-top "auto"}}
     [:button {:class (str "mug-btn w-100" (when (= state :copied) " mug-ok"))
               :disabled (= state :loading)
               :on-click #(rf/dispatch-sync [::events/share])}
      (case state
        :copied [icons/check]
        :loading [icons/spinner]
        [icons/share])
      (case state
        :copied "Copied"
        :loading "Sharing"
        "Share")]]))

(defn sidebar [class & children]
  [:div {:class (str class " flex-none flex flex-column") :style {:gap theme/gap}}
   [logo]
   [:div {:class "mug-panel mug-scroll flex-auto flex flex-column overflow-y-auto"}
    [playback]
    [:div {:class "mug-divider"}]
    [volume]
    [sample-rate]
    (into [:<>] children)
    [share]]])
