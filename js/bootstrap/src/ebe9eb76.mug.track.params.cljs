(ns mug.track.params)

(defonce declared (atom []))
(defonce overrides (atom {}))

(defn reset [values]
  (reset! declared [])
  (reset! overrides values))

(defn- infer [value {:keys [options]}]
  (cond
    options :select
    (boolean? value) :toggle
    :else :slider))

(defn declare! [name value opts span]
  (let [value (get @overrides (str name) value)]
    (swap! declared conj (merge {:type (infer value opts)} opts {:name (str name) :value value :span span}))
    value))
