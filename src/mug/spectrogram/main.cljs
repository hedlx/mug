(ns mug.spectrogram.main
  (:require [mug.spectrogram.spectrum :as spectrum]))

(defn- reply [message transfer]
  (js/self.postMessage (clj->js message) (into-array transfer)))

(defn- on-spectrum [{:keys [version index view columns samples start rate]}]
  (let [pixels (spectrum/paint samples start rate view columns)]
    (reply {:type "spectrum" :version version :index index :view view :pixels pixels}
           [(.-buffer pixels)])))

(defn init! []
  (js/self.addEventListener
   "message"
   (fn [e]
     (let [{:keys [type] :as message} (js->clj (.-data e) :keywordize-keys true)]
       (case type
         "spectrum" (on-spectrum message)
         nil)))))
