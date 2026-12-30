(ns mug.cli
  (:require ["fs" :as fs]
            ["os" :as os]
            ["path" :as path]
            ["wavefile" :refer [WaveFile]]
            ["worker_threads" :as threads]
            [mug.domain.samples :as samples]
            [mug.domain.stdlib :as std]
            [mug.eval :as eval]
            [mug.gen :as gen]
            [shadow.cljs.bootstrap.node :as boot]))

(defn- report [message]
  (binding [*print-fn* *print-err-fn*]
    (println message)))

(defn- fail [message]
  (report message)
  (js/process.exit 1))

(defn- evaluate [source rate on-success on-failure]
  (reset! std/rate rate)
  ((eval/build {:init boot/init :load boot/load} (path/resolve js/__dirname "bootstrap"))
   source on-success on-failure))

(defn- write-wav [out rate samples]
  (let [wav (WaveFile.)]
    (.fromScratch wav 2 rate "32f" (into-array samples))
    (fs/writeFileSync out (.toBuffer wav))))

(defn- slices [total threads]
  (let [size (Math/ceil (/ total threads))]
    (for [start (range 0 total size)]
      {:start start :size (min size (- total start))})))

(defn- spawn [source rate slice]
  (js/Promise.
   (fn [resolve reject]
     (doto (threads/Worker. js/__filename #js {:workerData (clj->js (assoc slice :source source :rate rate))
                                         :resourceLimits #js {:maxYoungGenerationSizeMb (js/parseFloat js/process.env.YOUNG)}})
       (.once "message" resolve)
       (.once "error" reject)))))

(defn- join [parts]
  (let [result (js/Float32Array. (reduce + (map #(.-length %) parts)))]
    (reduce (fn [offset part]
              (.set result part offset)
              (+ offset (.-length part)))
            0
            parts)
    result))

(defn- render [source out rate seconds warning]
  (when warning
    (report warning))
  (if-let [error (samples/gen-error @gen/current)]
    (fail error)
    (-> (js/Promise.all (into-array (map (partial spawn source rate)
                                         (slices (Math/round (* rate seconds)) (js/parseInt (or js/process.env.THREADS (os/availableParallelism)))))))
        (.then (fn [parts]
                 (write-wav out rate [(join (map #(.-left %) parts)) (join (map #(.-right %) parts))])))
        (.catch (comp fail str)))))

(defn- render-slice [{:keys [source rate start size]}]
  (evaluate source rate
            (fn [_]
              (let [[left right] (samples/generate @gen/current start size)]
                (.postMessage threads/parentPort
                              #js {:left left :right right}
                              (into-array (distinct [(.-buffer left) (.-buffer right)])))))
            (fn [error]
              (throw (js/Error. error)))))

(defn main [source rate seconds out]
  (if threads/isMainThread
    (let [source (fs/readFileSync source "utf8")
          rate (js/parseInt rate)]
      (evaluate source rate (partial render source out rate (js/parseFloat seconds)) fail))
    (render-slice (js->clj threads/workerData :keywordize-keys true))))
