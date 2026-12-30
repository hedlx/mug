(ns mug.core
  (:require [re-frame.core :as rf]
            [reagent.dom.client :as rdc]
            [mug.context :refer [manual-context]]
            [mug.domain.synth :as synth]
            [mug.media-session :as sess]
            [mug.pool :as pool]
            [mug.state.events :as events]
            [mug.ui.root :as root]))

(defonce react-root (rdc/create-root (.getElementById js/document "app")))

(defn ^:dev/after-load mount-root []
  (rf/clear-subscription-cache!)
  (rdc/render react-root [root/root]))

(defn init! []
  (when-not goog.DEBUG
    (set! *print-fn* (fn [& _])))
  (.addEventListener js/window "hashchange" #(.reload js/location))
  (sess/set-callbacks! #(rf/dispatch [::events/play]) #(rf/dispatch [::events/stop]))
  (pool/start! {:position #(synth/position manual-context)
                :on-live #(swap! manual-context assoc :cache %)})
  (rf/dispatch-sync [::events/init])
  (mount-root))
