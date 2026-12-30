(ns mug.ui.editor
  (:require [goog.functions :as gfuncs]
            [re-frame.core :as rf]
            [mug.state.events :as events]
            [mug.state.subs :as subs]))

(defn- common [a b]
  (count (take-while true? (map = a b))))

(defn- inject [^js inst source]
  (let [model (.getModel inst)
        before (.getValue model)]
    (when (and source (not= before source))
      (let [prefix (common before source)
            suffix (min (common (reverse before) (reverse source))
                        (- (min (count before) (count source)) prefix))]
        (.executeEdits inst "params"
                       #js [#js {:range (js/monaco.Range.fromPositions
                                         (.getPositionAt model prefix)
                                         (.getPositionAt model (- (count before) suffix)))
                                 :text (subs source prefix (- (count source) suffix))}])))))

(defn editor []
  (let [symphony (rf/subscribe [::subs/symphony])
        injected (rf/subscribe [::subs/injected])
        instance (atom nil)
        attach (fn [el]
                 (let [inst (-> js/window
                                (. -monaco)
                                (. -editor)
                                (. create el (clj->js {:value @symphony
                                                       :language "clojure"
                                                       :automaticLayout true
                                                       :minimap {:enabled false}})))
                       on-change (gfuncs/debounce #(let [source (. inst getValue)]
                                                     (when (not= source @injected)
                                                       (rf/dispatch [::events/edit source])))
                                                  500)]
                   (reset! instance inst)
                   (. inst onDidChangeModelContent on-change)
                   #(do (reset! instance nil) (. inst dispose))))]
    (fn []
      (let [source @injected]
        (when-let [inst @instance]
          (inject inst source)))
      [:div {:class "flex-auto"
             :style {:min-width 0}
             :ref attach}])))
