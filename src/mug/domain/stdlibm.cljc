(ns mug.domain.stdlibm)

(defn- fnt? [x] (-> x (meta) (get :fnt false)))
(defn- channel [index x] (if (vector? x) (nth x index) x))
(defn signal-form [signal]
  (fn form [maybe-fnt & rest]
    (let [opts (cons maybe-fnt rest)]
      (cond
        (fnt? maybe-fnt) ((apply signal rest) maybe-fnt)
        (some vector? opts) (mapv #(apply form (map (partial channel %) opts)) [0 1])
        :else (apply signal opts)))))

(defmacro defsig [name & body]
  (let [foo (cons 'fn body)]
    `(def ~name (signal-form ~foo))))

(defmacro defnotes []
  (let [names ["c" "cs" "d" "ds" "e" "f" "fs" "g" "gs" "a" "as" "b"]]
    `(do ~@(for [n (range 128)]
             `(def ~(symbol (str (names (mod n 12)) (dec (quot n 12)))) ~n)))))

(defmacro defparam [name value & {:as opts}]
  (when-not (or (number? value) (boolean? value) (keyword? value) (string? value))
    (throw (ex-info (str "defparam " name ": value must be a literal") {})))
  `(def ~name (mug.domain.params/declare! '~name ~value ~opts ~(select-keys (meta &form) [:line :column]))))
