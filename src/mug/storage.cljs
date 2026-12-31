(ns mug.storage
  (:refer-clojure :exclude [load])
  (:require [mug.symphony :refer [symphony]]))

(defn- ls-get [key fallback]
  (let [value (.getItem js/localStorage key)]
    (if (nil? value) fallback value)))

(defn- ls-set [key value]
  (.setItem js/localStorage key value))

(defn load []
  {:symphony (ls-get "symphony" symphony)
   :rate (some-> (ls-get "rate" nil) js/parseInt)
   :volume (js/parseFloat (ls-get "volume" "1"))})

(defn save [values]
  (doseq [[key value] values]
    (ls-set (name key) value)))
