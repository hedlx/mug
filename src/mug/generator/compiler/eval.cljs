(ns mug.generator.compiler.eval
  (:require [cljs.analyzer :as ana]
            [cljs.js :refer [empty-state eval-str js-eval]]
            [clojure.string :as string]))

(defn- describe [line message]
  (str (when line (str "line " line ": "))
       (string/replace message #"^user-fn \[line \d+, col \d+\] |mug\.player/" "")))

(defn- describe-error [error]
  (let [causes (take-while some? (iterate ex-cause error))]
    (describe (some #(or (:line %) (:clojure.error/line %)) (map ex-data causes))
              (last (keep ex-message causes)))))

(defonce warning (atom nil))
(defonce output (atom {}))
(defn- on-warning [type env extra]
  (when (type ana/*cljs-warnings*)
    (when-let [message (ana/error-message type extra)]
      (swap! warning #(or % (describe (:line env) message))))))

(defn- run-eval [boot state compiled ns footer source on-success on-failure]
  (reset! warning nil)
  (try
    (eval-str
     state
     (str source "\n" footer)
     "user-fn"
     {:ns ns
      :eval js-eval
      :load (partial (:load boot) state)
      :cache-source (fn [m done]
                      (reset! compiled {:source source :js m})
                      (swap! output assoc :js (:source m))
                      (done {:value nil}))}
     (fn [r]
       (if-let [err (:error r)]
         (on-failure (describe-error err))
         (do
           (swap! compiled assoc :warning @warning)
           (on-success @warning)))))
    (catch js/Error e (on-failure (describe-error e)))))

(defn- rerun [{:keys [js warning]} on-success on-failure]
  (try
    (js-eval js)
    (on-success warning)
    (catch js/Error e (on-failure (describe-error e)))))

(defn- init [boot state header path resolve]
  ((:init boot) state {:path path}
                #(eval-str state header "header"
                           {:eval js-eval
                            :load (partial (:load boot) state)
                            :cache-source (fn [m done]
                                            (swap! output assoc :header (:source m))
                                            (done {:value nil}))}
                           (fn [r]
                             (when-let [err (:error r)]
                               (print "header error:" (describe-error err)))
                             (resolve nil)))))

(defn build-eval [boot ns header footer path]
  (set! ana/*cljs-warning-handlers* [on-warning])
  (let [state (empty-state)
        compiled (atom nil)
        ready (js/Promise. (fn [resolve _] (init boot state header path resolve)))]
    (fn [source on-success on-failure]
      (.then ready #(if (and (= source (:source @compiled)) (contains? @compiled :warning))
                      (rerun @compiled on-success on-failure)
                      (run-eval boot state compiled ns footer source on-success on-failure))))))
