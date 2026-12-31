(ns mug.ui.params
  (:require [re-frame.core :as rf]
            [mug.state.events :as events]
            [mug.state.subs :as subs]))

(def field-class "db w-100 mt2 pa2 code f5 ba br0 b--gray bg-near-black light-gray")

(defn- set-param [name value]
  (rf/dispatch [::events/set-param name value]))

(defn- set-number [name e]
  (let [value (js/parseFloat (.. e -target -value))]
    (when-not (js/isNaN value)
      (set-param name value))))

(defn- slider [{:keys [name value min max step]}]
  [:label {:class "db pa3 bb b--dark-gray code f6"}
   (str name " " value)
   [:input {:class "db w-100 mt2 pointer"
            :style {:accent-color "#cccccc"}
            :type "range" :min (or min 0) :max (or max 1) :step (or step "any")
            :value value
            :on-change (partial set-number name)}]])

(defn- input [{:keys [name value min max step]}]
  [:label {:class "db pa3 bb b--dark-gray code f6"}
   name
   [:input {:class field-class
            :type "number" :min min :max max :step (or step "any")
            :default-value value
            :on-change (partial set-number name)}]])

(defn- toggle [{:keys [name value]}]
  [:label {:class "flex items-center pa3 bb b--dark-gray code f6 pointer"}
   [:input {:class "mr2 pointer"
            :style {:accent-color "#cccccc"}
            :type "checkbox"
            :checked value
            :on-change #(set-param name (.. % -target -checked))}]
   name])

(defn- select [{:keys [name value options]}]
  [:label {:class "db pa3 bb b--dark-gray code f6"}
   name
   [:select {:class (str field-class " pointer")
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
    [:div {:class "pa3 bb b--dark-gray code f6 light-red"} (str (:name param) ": unknown type " type)]))

(defn controls []
  (into [:<>]
        (for [{:keys [name] :as param} @(rf/subscribe [::subs/params])]
          ^{:key name} [control param])))

(defn params []
  (when (seq @(rf/subscribe [::subs/params]))
    [:div {:class "flex w5 flex-none flex-column bl b--dark-gray overflow-y-auto"}
     [controls]]))
