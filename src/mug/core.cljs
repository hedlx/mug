(ns mug.core
  (:require [reagent.dom.client :as rdc]
            [mug.root :as root]))

(defonce react-root (rdc/create-root (.getElementById js/document "app")))

(defn ^:dev/after-load mount-root []
  (rdc/render react-root [root/root]))

(defn init! []
  (when-not goog.DEBUG
    (set! *print-fn* (fn [& _])))
  (.addEventListener js/window "hashchange" #(.reload js/location))
  (mount-root))
