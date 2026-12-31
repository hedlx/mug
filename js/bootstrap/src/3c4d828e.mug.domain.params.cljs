(ns mug.domain.params
  (:require [cljs.tools.reader.edn :as edn]
            [cljs.tools.reader.impl.utils :refer [whitespace?]]
            [cljs.tools.reader.reader-types :as rt]
            [clojure.string :as string]))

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

(defn- offset [source line column]
  (->> (string/split source #"\n" -1)
       (take (dec line))
       (map #(inc (count %)))
       (reduce + (dec column))))

(defn- position [text rdr]
  (offset text (rt/get-line-number rdr) (rt/get-column-number rdr)))

(defn- literal-at [source start name]
  (try
    (let [text (subs source start)
          rdr (rt/indexing-push-back-reader text)]
      (when (and (= \( (rt/read-char rdr))
                 (= 'defparam (edn/read rdr))
                 (= name (str (edn/read rdr))))
        (while (whitespace? (rt/peek-char rdr))
          (rt/read-char rdr))
        (let [from (position text rdr)
              value (edn/read rdr)
              to (position text rdr)]
          {:from (+ start from) :to (+ start to) :value value})))
    (catch :default _ nil)))

(defn- literal-by-span [source {:keys [name span]}]
  (literal-at source (offset source (:line span) (:column span)) name))

(defn- literal-by-name [source name]
  (let [pattern (str "(defparam " name)
        start (string/index-of source pattern)]
    (when (and start (= start (string/last-index-of source pattern)))
      (literal-at source start name))))

(defn- splice [source {:keys [from to]} text]
  (str (subs source 0 from) text (subs source to)))

(defn rewrite [source name value]
  (when-let [literal (literal-by-name source name)]
    (splice source literal (pr-str value))))

(defn values [compiled declarations source]
  (let [found (for [{:keys [name] :as param} declarations]
                [name (literal-by-span compiled param) (literal-by-name source name)])]
    (when (every? (fn [[_ old new]] (and old new)) found)
      (let [spliced (reduce (fn [text [_ old {:keys [from to]}]]
                              (splice text old (subs source from to)))
                            compiled
                            (sort-by (comp :from second) > found))]
        (when (= spliced source)
          (into {} (map (fn [[name _ new]] [name (:value new)])) found))))))
