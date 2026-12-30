(ns mug.domain.chunks)

(def chunk-seconds 0.05)

(defn empty-cache [version rate]
  {:version version :rate rate :size (Math/round (* rate chunk-seconds)) :chunks {}})

(defn index-of [cache sample]
  (quot (max 0 sample) (:size cache)))

(defn index-at [cache seconds]
  (index-of cache (Math/round (* (:rate cache) seconds))))

(defn has? [cache index]
  (contains? (:chunks cache) index))

(defn ready? [cache start length]
  (every? #(has? cache %) (range (index-of cache start) (inc (index-of cache (+ start length -1))))))

(defn put [cache start channels]
  (assoc-in cache [:chunks (index-of cache start)] channels))

(defn keep-near [cache center reach]
  (update cache :chunks #(into {} (filter (fn [[index]] (<= (Math/abs (- index center)) reach))) %)))

(defn- read-channel [{:keys [chunks size]} channel start length]
  (let [result (js/Float32Array. length)]
    (loop [i 0 index -1 samples nil]
      (when (< i length)
        (let [x (max 0 (+ start i))
              current (quot x size)
              samples (if (= current index)
                        samples
                        (some-> (get chunks current) (nth channel)))]
          (when samples
            (aset result i (aget samples (- x (* current size)))))
          (recur (inc i) current samples))))
    result))

(defn read [cache start length]
  [(read-channel cache 0 start length) (read-channel cache 1 start length)])

(defn mix [[left right]]
  (.map left #(/ (+ %1 (aget right %2)) 2)))
