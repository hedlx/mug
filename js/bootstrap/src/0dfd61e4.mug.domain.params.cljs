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

(defn rewrite [source {:keys [name span]} value]
  (try
    (let [start (offset source (:line span) (:column span))
          text (subs source start)
          rdr (rt/indexing-push-back-reader text)]
      (when (and (= \( (rt/read-char rdr))
                 (= 'defparam (edn/read rdr))
                 (= name (str (edn/read rdr))))
        (while (whitespace? (rt/peek-char rdr))
          (rt/read-char rdr))
        (let [from (position text rdr)
              _ (edn/read rdr)
              to (position text rdr)]
          (str (subs source 0 (+ start from)) (pr-str value) (subs source (+ start to))))))
    (catch :default _ nil)))
