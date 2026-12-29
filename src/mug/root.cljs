(ns mug.root
  (:require [goog.functions :as gfuncs]
            [mug.editor :as e]
            [mug.playback :as pb]
            [mug.storage :refer [get-symph]]))

(defn- logo []
  [:div {:class "pa3 f2 b code near-white bb b--dark-gray"} "μG"])

(defn- playback []
  [:div {:class "pa3 bb-ns b--dark-gray"}
   [:button {:class (str "w-100 pa3 flex items-center code f5 ba br0 pointer "
                         (if @pb/playing
                           "bg-light-gray near-black b--light-gray"
                           "bg-transparent light-gray b--gray hover-bg-dark-gray"))
             :on-click #(if @pb/playing (pb/stop) (pb/play))}
    [:svg {:class "mr3" :width 12 :height 12 :view-box "0 0 12 12" :fill "currentColor" :aria-hidden true}
     (if @pb/playing
       [:rect {:width 12 :height 12}]
       [:path {:d "M0 0 L12 6 L0 12 Z"}])]
    (if @pb/playing "stop" "play")]])

(defn- sample-rate []
  [:label {:class "db pa3 bb-ns b--dark-gray code f6"}
   "sample rate"
   [:select {:class "db w-100 mt2 pa2 code f5 ba br0 b--gray bg-near-black light-gray pointer"
             :value @pb/rate
             :on-change #(pb/set-rate (js/parseInt (.. % -target -value)))}
    (for [rate pb/rates]
      ^{:key rate} [:option {:value rate} (str rate " Hz")])]])

(defn- sidebar []
  [:div {:class "w-100 w5-ns flex-none bb bb-0-ns br-ns b--dark-gray"}
   [logo]
   [playback]
   [sample-rate]])

(defn root []
  [:div {:class "bg-near-black silver flex flex-column flex-row-ns vh-100 w-100"}
   [sidebar]
   [:div {:class "flex-auto flex overflow-hidden"}
    [e/editor {:on-change (gfuncs/debounce pb/update-source 500)
               :init-value (get-symph)}]]])
