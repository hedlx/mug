(ns mug.ui.editor
  (:require [goog.functions :as gfuncs]
            [re-frame.core :as rf]
            [mug.state.events :as events]
            [mug.state.subs :as subs]))

(defn editor []
  (let [symphony (rf/subscribe [::subs/symphony])
        on-change (gfuncs/debounce #(rf/dispatch [::events/edit %]) 500)
        attach (fn [el]
                 (let [inst (-> js/window
                                (. -monaco)
                                (. -editor)
                                (. create el (clj->js {:value @symphony
                                                       :language "clojure"
                                                       :automaticLayout true
                                                       :minimap {:enabled false}})))]
                   (. inst onDidChangeModelContent #(on-change (. inst getValue)))
                   #(. inst dispose)))]
    (fn []
      [:div {:class "w-100"
             :ref attach}])))
