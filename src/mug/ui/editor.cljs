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

(defn- mark [^js inst error]
  (let [model (.getModel inst)
        [_ line message] (some->> error (re-find #"^line (\d+): ([\s\S]*)"))
        line (some-> line js/parseInt)]
    (js/monaco.editor.setModelMarkers
     model "mug"
     (clj->js (if (and line (<= 1 line (.getLineCount model)))
                [{:startLineNumber line
                  :endLineNumber line
                  :startColumn 1
                  :endColumn (.getLineMaxColumn model line)
                  :message message
                  :severity js/monaco.MarkerSeverity.Error}]
                [])))))

(defn editor []
  (let [symphony (rf/subscribe [::subs/symphony])
        injected (rf/subscribe [::subs/injected])
        error (rf/subscribe [::subs/error])
        instance (atom nil)
        attach (fn [el]
                 (let [inst (-> js/window
                                (. -monaco)
                                (. -editor)
                                (. create el (clj->js {:value @symphony
                                                       :language "clojure"
                                                       :automaticLayout true
                                                       :minimap {:enabled false}
                                                       :fontFamily "'JetBrains Mono Variable', ui-monospace, monospace"
                                                       :fontSize 13
                                                       :lineHeight 21
                                                       :padding {:top 8 :bottom 8}
                                                       :overviewRulerLanes 0
                                                       :scrollbar {:verticalScrollbarSize 8 :horizontalScrollbarSize 8}})))
                       on-change (gfuncs/debounce #(rf/dispatch [::events/edit (. inst getValue)]) 500)]
                   (reset! instance inst)
                   (mark inst @error)
                   (.then (.-ready js/document.fonts) #(js/monaco.editor.remeasureFonts))
                   (. inst onDidChangeModelContent on-change)
                   #(do (reset! instance nil) (. inst dispose))))]
    (fn []
      (let [source @injected
            error @error]
        (when-let [inst @instance]
          (inject inst source)
          (mark inst error)))
      [:div {:class "flex-auto"
             :style {:min-width 0}
             :ref attach}])))
