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
  (let [end (index-of cache (+ start length -1))]
    (loop [index (index-of cache start)]
      (cond
        (> index end) true
        (has? cache index) (recur (inc index))
        :else false))))

(defn put [cache start channels]
  (assoc-in cache [:chunks (index-of cache start)] channels))

(defn keep-near [cache center reach]
  (update cache :chunks #(into {} (filter (fn [[index]] (<= (Math/abs (- index center)) reach))) %)))

(defn- add-channel! [result {:keys [chunks size]} channel start gain]
  (loop [i 0 index -1 samples nil]
    (when (< i (.-length result))
      (let [x (max 0 (+ start i))
            current (quot x size)
            samples (if (= current index)
                      samples
                      (some-> (get chunks current) (nth channel)))]
        (when samples
          (aset result i (+ (aget result i) (* gain (aget samples (- x (* current size)))))))
        (recur (inc i) current samples))))
  result)

(defn read [cache start length]
  [(add-channel! (js/Float32Array. length) cache 0 start 1)
   (add-channel! (js/Float32Array. length) cache 1 start 1)])

(defn read-mono [cache start length]
  (-> (js/Float32Array. length)
      (add-channel! cache 0 start 0.5)
      (add-channel! cache 1 start 0.5)))
