(ns mug.domain.eval
  (:require [cljs.js :refer [empty-state eval-str js-eval]]
            [shadow.cljs.bootstrap.browser :as boot]))

(defonce eval-subs (atom {}))
(defn sub [s]
  (let [id (random-uuid)]
    (swap! eval-subs assoc id s)
    #(swap! eval-subs dissoc id)))

(defn- run-eval [state header footer source]
  (try
    (eval-str
     state
     (str header source footer)
     "user-fn"
     {:eval js-eval
      :load (partial boot/load state)}
     (fn [r]
       (let [err (:error r)]
         (if (nil? err)
           (doseq [sub (vals @eval-subs)] (sub source))
           (print "eval error:" err)))))
    (catch js/Error e (print "eval error:" e))))

(defn build-eval [header footer path]
  (when goog.DEBUG
    (set! (.-isProvided_ js/goog) (constantly false)))
  (let [state (empty-state)
        ready (js/Promise. (fn [resolve _] (boot/init state {:path path} #(resolve nil))))]
    (fn [source]
      (.then ready #(run-eval state header footer source)))))
