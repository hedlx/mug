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
