(ns mug.eval
  (:require [mug.domain.eval :as eval-core]
            [mug.storage :refer [get-symph]]))

(def header
  (str
   '(ns mug.player
      (:require [mug.context :refer [manual-context]]
                [mug.domain.stdlib :as std]
                [mug.domain.stdlibm])
      (:require-macros [mug.domain.stdlibm :refer [defsig]]))))

(def footer
  (str '(when-not (nil? (resolve 'gen))
          (swap! manual-context assoc :gen-fn gen))))

(defonce concrete-eval (eval-core/build-eval header footer "js/bootstrap"))

(concrete-eval (get-symph))
