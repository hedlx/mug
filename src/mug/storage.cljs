(ns mug.storage
  (:require [mug.domain.eval :as e]
            [mug.share :as share]
            [mug.symphony :refer [symphony]]))

(defn- ls-get [key fallback]
  (let [value (.getItem js/localStorage key)]
    (if (nil? value) fallback value)))

(defn- ls-set [key value]
  (.setItem js/localStorage key value))

(defonce shared (atom (share/open)))

(defn get-symph [] (or (:symphony @shared) (ls-get "symphony" symphony)))
(defn get-rate [] (or (:rate @shared) (js/parseInt (ls-get "rate" "8000"))))
(defn set-rate [rate]
  (if @shared
    (swap! shared assoc :rate rate)
    (ls-set "rate" rate)))

(defn- set-symph [source]
  (when-not (= source (:symphony @shared))
    (when-let [{:keys [rate]} @shared]
      (reset! shared nil)
      (set-rate rate)
      (.replaceState js/history nil "" (.-pathname js/location)))
    (ls-set "symphony" source)))

(e/sub set-symph)
