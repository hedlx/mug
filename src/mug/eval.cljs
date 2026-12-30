(ns mug.eval
  (:require [mug.domain.eval :as eval-core]))

(def header
  (str
   '(ns mug.player
      (:require [mug.gen]
                [mug.domain.stdlib :as std]
                [mug.domain.stdlibm])
      (:require-macros [mug.domain.stdlibm :refer [defsig]]))))

(def footer
  (str '(when-not (nil? (resolve 'gen))
          (reset! mug.gen/current gen))))

(defn build [boot path]
  (eval-core/build-eval boot header footer path))
