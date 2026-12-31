(ns mug.generator.compiler.player
  (:require [mug.generator.compiler.eval :as eval-core]))

(def header
  (str
   '(ns mug.player
      (:require [mug.track.gen]
                [mug.track.params]
                [mug.track.stdlib :as s]
                [mug.track.notes :as n]
                [mug.track.stdlibm])
      (:require-macros [mug.track.stdlibm :refer [defsig defparam]]))))

(def footer
  (str '(when-not (nil? (resolve 'gen))
          (reset! mug.track.gen/current gen))))

(defn build [boot path]
  (eval-core/build-eval boot 'mug.player header footer path))
