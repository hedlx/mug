(ns mug.eval
  (:require [mug.domain.eval :as eval-core]))

(def header
  (str
   '(ns mug.player
      (:require [mug.gen]
                [mug.domain.params]
                [mug.domain.stdlib :as s]
                [mug.domain.notes :as n]
                [mug.domain.stdlibm])
      (:require-macros [mug.domain.stdlibm :refer [defsig defparam]]))))

(def footer
  (str '(when-not (nil? (resolve 'gen))
          (reset! mug.gen/current gen))))

(defn build [boot path]
  (eval-core/build-eval boot 'mug.player header footer path))
