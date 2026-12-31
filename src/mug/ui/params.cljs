(ns mug.ui.params
  (:require [re-frame.core :as rf]
            [mug.state.events :as events]
            [mug.state.subs :as subs]))

(defn- set-param [name value]
  (rf/dispatch [::events/set-param name value]))

(defn- set-number [name e]
  (let [value (js/parseFloat (.. e -target -value))]
    (when-not (js/isNaN value)
      (set-param name value))))

(defn- progress [value min max]
  (let [low (or min 0)
        high (or max 1)]
    (str (* 100 (/ (- value low) (- high low))) "%")))

(defn- slider [{:keys [name value min max step]}]
  [:label {:class "db pa3"}
   [:span {:class "mug-label"} name [:span {:class "mug-value"} value]]
   [:input {:class "mug-range"
            :style {"--p" (progress value min max)}
            :type "range" :min (or min 0) :max (or max 1) :step (or step "any")
            :value value
            :on-change (partial set-number name)}]])

(defn- input [{:keys [name value min max step]}]
  [:label {:class "db pa3"}
   [:span {:class "mug-label"} name]
   [:input {:class "mug-field"
            :type "number" :min min :max max :step (or step "any")
            :default-value value
            :on-change (partial set-number name)}]])

(defn- toggle [{:keys [name value]}]
  [:label {:class "flex items-center justify-between pa3 pointer"}
   [:span {:class "mug-label"} name]
   [:input {:class "mug-switch"
            :type "checkbox"
            :checked value
            :on-change #(set-param name (.. % -target -checked))}]])

(defn- select [{:keys [name value options]}]
  [:label {:class "db pa3"}
   [:span {:class "mug-label"} name]
   [:select {:class "mug-field"
             :value (str (.indexOf options value))
             :on-change #(set-param name (nth options (js/parseInt (.. % -target -value))))}
    (map-indexed (fn [index option]
                   ^{:key index} [:option {:value index} (pr-str option)])
                 options)]])

(defn- control [{:keys [type] :as param}]
  (case type
    :slider [slider param]
    :input [input param]
    :toggle [toggle param]
    :select [select param]
    [:div {:class "ma3 mug-error"} (str (:name param) ": unknown type " type)]))

(defn controls []
  (let [params @(rf/subscribe [::subs/params])]
    (when (seq params)
      (into [:<>
             [:div {:class "mug-divider"}]
             [:div {:class "mug-label ph3 pt3"} "params"]]
            (for [{:keys [name] :as param} params]
              ^{:key name} [control param])))))

(defn params []
  (when (seq @(rf/subscribe [::subs/params]))
    [:div {:class "mug-panel mug-scroll w5 flex-none flex flex-column overflow-y-auto"}
     [controls]]))
