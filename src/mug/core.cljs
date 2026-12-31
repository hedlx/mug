(ns mug.core
  (:require [re-frame.core :as rf]
            [reagent.dom.client :as rdc]
            [mug.media-session :as sess]
            [mug.scheduler.main :as scheduler]
            [mug.state.events :as events]
            [mug.transport.context :refer [manual-context]]
            [mug.transport.main :as transport]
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
  (scheduler/start! {:position #(transport/position manual-context)
                     :on-live #(swap! manual-context assoc :cache %)})
  (rf/dispatch-sync [::events/init])
  (let [desktop (js/matchMedia "(min-width: 720px)")]
    (rf/dispatch-sync [::events/set-mobile (not (.-matches desktop))])
    (.addEventListener desktop "change" #(rf/dispatch [::events/set-mobile (not (.-matches %))])))
  (mount-root))
