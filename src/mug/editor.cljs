(ns mug.editor)

(defn editor [{on-change :on-change
               init-value :init-value}]
  (let [attach (fn [el]
                 (let [inst (-> js/window
                                (. -monaco)
                                (. -editor)
                                (. create el (clj->js {:value init-value
                                                       :language "clojure"
                                                       :automaticLayout true
                                                       :minimap {:enabled false}})))]
                   (. inst onDidChangeModelContent #(on-change (. inst getValue)))
                   #(. inst dispose)))]
    (fn []
      [:div {:class "w-100"
             :ref attach}])))
