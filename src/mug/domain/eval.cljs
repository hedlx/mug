(ns mug.domain.eval
  (:require [cljs.analyzer :as ana]
            [cljs.js :refer [empty-state eval-str js-eval]]
            [clojure.string :as string]
            [shadow.cljs.bootstrap.browser :as boot]))

(defn- describe [line message]
  (str (when line (str "line " line ": "))
       (string/replace message #"^user-fn \[line \d+, col \d+\] |mug\.player/" "")))

(defn- describe-error [error]
  (let [causes (take-while some? (iterate ex-cause error))]
    (describe (some #(or (:line %) (:clojure.error/line %)) (map ex-data causes))
              (last (keep ex-message causes)))))

(defonce warning (atom nil))
(defn- on-warning [type env extra]
  (when (type ana/*cljs-warnings*)
    (when-let [message (ana/error-message type extra)]
      (swap! warning #(or % (describe (:line env) message))))))

(defn- run-eval [state header footer source on-success on-failure]
  (reset! warning nil)
  (try
    (eval-str
     state
     (str header source footer)
     "user-fn"
     {:eval js-eval
      :load (partial boot/load state)}
     (fn [r]
       (if-let [err (:error r)]
         (on-failure (describe-error err))
         (on-success @warning))))
    (catch js/Error e (on-failure (describe-error e)))))

(defn build-eval [header footer path]
  (when goog.DEBUG
    (set! (.-isProvided_ js/goog) (constantly false)))
  (set! ana/*cljs-warning-handlers* [on-warning])
  (let [state (empty-state)
        ready (js/Promise. (fn [resolve _] (boot/init state {:path path} #(resolve nil))))]
    (fn [source on-success on-failure]
      (.then ready #(run-eval state header footer source on-success on-failure)))))
