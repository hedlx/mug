(ns mug.domain.stdlibm)

(defn fnt? [x] (-> x (meta) (get :fnt false)))
(defn channel [index x] (if (vector? x) (nth x index) x))
(defn built-once [name]
  (throw (ex-info (str "s/" name ": build the signal once, e.g. (def osc (s/" name " ...)), then call (osc t)") {})))
(defn signal-form [name signal]
  (fn form [& opts]
    (cond
      (fnt? (first opts)) (built-once name)
      (some vector? opts) (mapv #(apply form (map (partial channel %) opts)) [0 1])
      :else (apply signal opts))))

(defn- arity [name signal form n]
  (let [[a :as args] (vec (repeatedly n gensym))
        i (gensym)]
    (if (zero? n)
      `([] (.call ~signal nil))
      `([~@args]
        (cond
          (fnt? ~a) (built-once ~(str name))
          (or ~@(map #(list `vector? %) args)) (mapv (fn [~i] (~form ~@(map #(list `channel i %) args))) [0 1])
          :else (.call ~signal nil ~@args))))))

(defmacro defsig [name & body]
  (let [signal (gensym "signal")
        form (gensym "form")]
    `(def ~name
       (let [~signal (fn ~@body)
             general# (signal-form ~(str name) ~signal)]
         (fn ~form
           ~@(map (partial arity name signal form) (range 4))
           ([a# b# c# d# & more#] (apply general# a# b# c# d# more#)))))))

(defmacro defnotes []
  (let [names ["c" "cs" "d" "ds" "e" "f" "fs" "g" "gs" "a" "as" "b"]]
    `(do ~@(for [n (range 128)]
             `(def ~(symbol (str (names (mod n 12)) (dec (quot n 12)))) ~n)))))

(defmacro defparam [name value & {:as opts}]
  (when-not (or (number? value) (boolean? value) (keyword? value) (string? value))
    (throw (ex-info (str "defparam " name ": value must be a literal") {})))
  `(def ~name (mug.domain.params/declare! '~name ~value ~opts ~(select-keys (meta &form) [:line :column]))))
