(ns mug.domain.samples
  (:require [goog.math :as math]))

(def chunk-size 256)
(def max-chunks 20000)
(def silence (js/Float32Array. chunk-size))

(defn- fnt [x] (with-meta (fn [] (int x)) {:fnt true}))
(defn- gen-sample [gen-fn x]
  (math/clamp
   (try
     (gen-fn (fnt (max 0 x)))
     (catch js/Error _ 0))
   -1 1))

(defn gen-error [ctx]
  (try
    ((:gen-fn @ctx) (fnt 0))
    nil
    (catch js/Error e (str "gen: " (.-message e)))))

(defn chunks [ctx]
  (let [{:keys [gen-fn rate cache]} @ctx]
    (if (and (identical? gen-fn (:gen-fn cache)) (= rate (:rate cache)))
      (:chunks cache)
      (let [chunks (js/Map.)]
        (swap! ctx assoc :cache {:gen-fn gen-fn :rate rate :chunks chunks})
        chunks))))

(defn- cached-chunk [chunks _ index]
  (or (.get chunks index) silence))

(defn- get-chunk [chunks gen-fn index]
  (or (.get chunks index)
      (let [chunk (js/Float32Array. chunk-size)]
        (dotimes [i chunk-size]
          (aset chunk i (gen-sample gen-fn (+ (* index chunk-size) i))))
        (.set chunks index chunk)
        (when (> (.-size chunks) max-chunks)
          (.delete chunks (.-value (.next (.keys chunks)))))
        chunk)))

(defn- read-with [get-chunk ctx start size]
  (let [gen-fn (:gen-fn @ctx)
        chunks (chunks ctx)
        result (js/Float32Array. size)]
    (dotimes [i size]
      (let [x (max 0 (+ start i))
            index (quot x chunk-size)]
        (aset result i (aget (get-chunk chunks gen-fn index) (- x (* index chunk-size))))))
    result))

(def read-all (partial read-with get-chunk))
(def read-cached (partial read-with cached-chunk))
