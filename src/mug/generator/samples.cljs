(ns mug.generator.samples
  (:require [goog.math :as math]))

(defn- fnt [x] (with-meta (fn [] (int x)) {:fnt true}))
(defn- gen-sample [gen-fn x]
  (math/clamp
   (try
     (gen-fn (fnt (max 0 x)))
     (catch :default _ 0))
   -1 1))

(defn- channels [gen-fn]
  (if (vector? gen-fn) gen-fn [gen-fn gen-fn]))

(defn gen-error [gen-fn]
  (try
    (doseq [channel (channels gen-fn)]
      (channel (fnt 0)))
    nil
    (catch :default e (str "gen: " (or (ex-message e) e)))))

(defn- generate-channel [gen-fn start size]
  (let [result (js/Float32Array. size)]
    (dotimes [i size]
      (aset result i (gen-sample gen-fn (+ start i))))
    result))

(defn generate [gen-fn start size]
  (let [[left right] (channels gen-fn)
        left-samples (generate-channel left start size)]
    [left-samples (if (identical? left right) left-samples (generate-channel right start size))]))
