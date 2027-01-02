(ns mug.track.stdlibm)

(defn channel [index x] (if (vector? x) (nth x index) x))
(defn signal-form [signal]
  (fn form [& opts]
    (if (some vector? opts)
      (mapv #(apply form (map (partial channel %) opts)) [0 1])
      (apply signal opts))))

(defn custom [{:keys [name params] :as spec}]
  (fn [& args]
    (when-not (= (count params) (count args))
      (throw (ex-info (str name ": expected " (count params) " arguments, got " (count args)) {})))
    (let [stereo? (fn [{:keys [type]} x] (and (vector? x) (not= type "table")))]
      (if (some true? (map stereo? params args))
        (mapv (fn [side] {:spec spec :args (mapv #(if (stereo? %1 %2) (nth %2 side) %2) params args)}) [0 1])
        {:spec spec :args (vec args)}))))

(defn- type-of [form]
  (let [tag (:tag (meta form))]
    (get {"" "f32" "int" "i32" "uint" "u32"} (str tag) (str tag))))

(defn- fields [forms]
  (mapv #(hash-map :name (str %) :type (type-of %)) forms))

(defmacro defsig [name & body]
  (let [[params & more] body
        options (if (map? (first more)) (first more) {})
        code (last more)]
    (if (and (vector? params) (string? code) (<= (count more) 2))
      `(def ~name (mug.track.stdlibm/custom ~(assoc options
                                                    :name (str name)
                                                    :params (fields params)
                                                    :linear (not-empty (fields (:linear options)))
                                                    :returns (type-of params)
                                                    :code code)))
      `(def ~name (mug.track.stdlibm/signal-form (fn ~@body))))))

(defmacro defnotes []
  (let [names ["c" "cs" "d" "ds" "e" "f" "fs" "g" "gs" "a" "as" "b"]]
    `(do ~@(for [n (range 128)]
             `(def ~(symbol (str (names (mod n 12)) (dec (quot n 12)))) ~n)))))

(defmacro defparam [name value & {:as opts}]
  (when-not (or (number? value) (boolean? value) (keyword? value) (string? value))
    (throw (ex-info (str "defparam " name ": value must be a literal") {})))
  `(def ~name (mug.track.params/declare! '~name ~value ~opts ~(select-keys (meta &form) [:line :column]))))
