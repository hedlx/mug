(ns mug.scheduler.cache)

(def chunk-seconds 0.1)

(defn empty-cache [version rate]
  {:version version :rate rate :size (Math/round (* rate chunk-seconds)) :chunks {} :spectra {}})

(defn index-of [cache sample]
  (quot (max 0 sample) (:size cache)))

(defn index-at [cache seconds]
  (index-of cache (Math/round (* (:rate cache) seconds))))

(defn has? [cache index]
  (contains? (:chunks cache) index))

(defn ahead [cache seconds limit]
  (let [start (index-at cache seconds)]
    (count (take-while (partial has? cache) (range start (+ start limit))))))

(defn ready? [cache start length]
  (let [end (index-of cache (+ start length -1))]
    (loop [index (index-of cache start)]
      (cond
        (> index end) true
        (has? cache index) (recur (inc index))
        :else false))))

(defn put [{:keys [size] :as cache} start channels]
  (let [index (index-of cache start)
        chunk-count (quot (.-length (first channels)) size)]
    (reduce (fn [cache k]
              (assoc-in cache [:chunks (+ index k)]
                        (mapv #(.subarray % (* k size) (* (inc k) size)) channels)))
            cache
            (range chunk-count))))

(defn put-spectrum [cache index view pixels]
  (assoc-in cache [:spectra index] {:view view :pixels pixels}))

(defn clear-spectra [cache]
  (assoc cache :spectra {}))

(defn spectrum [cache index view]
  (let [{:keys [pixels] stored :view} (get-in cache [:spectra index])]
    (when (= view stored) pixels)))

(defn keep-near [cache center reach]
  (let [near? (fn [[index]] (<= (Math/abs (- index center)) reach))
        near (fn [entries] (if (every? near? entries) entries (into {} (filter near?) entries)))
        result (-> cache (update :chunks near) (update :spectra near))]
    (if (and (identical? (:chunks cache) (:chunks result)) (identical? (:spectra cache) (:spectra result)))
      cache
      result)))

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
