(ns mug.ui.sidebar
  (:require [re-frame.core :as rf]
            [mug.state.db :refer [rates]]
            [mug.state.events :as events]
            [mug.state.subs :as subs]
            [mug.ui.icons :as icons]))

(def header-height "4.6875rem")
(def button-class "w-100 pa3 flex items-center code f5 ba br0 ")

(defn- logo []
  [:div {:class "pa3 f2 b code near-white bb b--dark-gray flex-none" :style {:height header-height}} "μG"])

(defn- playback []
  (let [playing? @(rf/subscribe [::subs/playing?])]
    [:div {:class "pa3 bb b--dark-gray flex"}
     [:button {:class (str button-class
                           (if playing?
                             "pointer bg-light-gray near-black b--light-gray"
                             "pointer bg-transparent light-gray b--gray hover-bg-dark-gray"))
               :on-click #(rf/dispatch [(if playing? ::events/stop ::events/play)])}
      (if playing? [icons/stop] [icons/play])
      (if playing? "stop" "play")]
     [:button {:class "flex-none ml2 pa3 flex items-center ba br0 pointer bg-transparent light-gray b--gray hover-bg-dark-gray"
               :aria-label "rewind"
               :on-click #(rf/dispatch [::events/rewind])}
      [icons/rewind]]]))

(defn- sample-rate []
  (let [native @(rf/subscribe [::subs/native-rate])]
    [:label {:class "db pa3 bb b--dark-gray code f6"}
     "sample rate"
     [:select {:class "db w-100 mt2 pa2 code f5 ba br0 b--gray bg-near-black light-gray pointer"
               :value @(rf/subscribe [::subs/rate])
               :on-change #(rf/dispatch [::events/set-rate (js/parseInt (.. % -target -value))])}
      (for [rate rates]
        ^{:key rate} [:option {:value rate} (str rate " Hz" (when (= rate native) " · native"))])]]))

(defn- volume []
  (let [value @(rf/subscribe [::subs/volume])]
    [:label {:class "db pa3 bb b--dark-gray code f6"}
     (str "volume " (Math/round (* 100 value)) "%")
     [:input {:class "db w-100 mt2 pointer"
              :style {:accent-color "#cccccc"}
              :type "range" :min 0 :max 1 :step 0.01
              :value value
              :on-change #(rf/dispatch [::events/set-volume (js/parseFloat (.. % -target -value))])}]]))

(defn- share []
  (let [state @(rf/subscribe [::subs/share])]
    [:div {:class "pa3 bt b--dark-gray" :style {:margin-top "auto"}}
     [:button {:class (str button-class "bg-transparent "
                           (case state
                             :copied "pointer green b--green"
                             :loading "gray b--dark-gray"
                             "pointer light-gray b--gray hover-bg-dark-gray"))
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
  [:div {:class (str class " flex-none flex flex-column br b--dark-gray")}
   [logo]
   [playback]
   [volume]
   [sample-rate]
   (into [:<>] children)
   [share]])
