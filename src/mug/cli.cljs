(ns mug.cli
  (:require ["fs" :as fs]
            ["path" :as path]
            ["wavefile" :refer [WaveFile]]
            [mug.context :refer [manual-context]]
            [mug.domain.samples :as samples]
            [mug.domain.stdlib :as std]
            [mug.eval :as eval]
            [shadow.cljs.bootstrap.node :as boot]))

(defn- report [message]
  (binding [*print-fn* *print-err-fn*]
    (println message)))

(defn- fail [message]
  (report message)
  (js/process.exit 1))

(defn- write-wav [out rate samples]
  (let [wav (WaveFile.)]
    (.fromScratch wav 2 rate "32f" (into-array samples))
    (fs/writeFileSync out (.toBuffer wav))))

(defn- render [out rate seconds warning]
  (when warning
    (report warning))
  (if-let [error (samples/gen-error manual-context)]
    (fail error)
    (write-wav out rate (samples/read-all manual-context 0 (Math/round (* rate seconds))))))

(defn main [source rate seconds out]
  (let [rate (js/parseInt rate)
        evaluate (eval/build {:init boot/init :load boot/load} (path/resolve js/__dirname "bootstrap"))]
    (swap! manual-context assoc :rate rate)
    (reset! std/rate rate)
    (evaluate (fs/readFileSync source "utf8")
              (partial render out rate (js/parseFloat seconds))
              fail)))
