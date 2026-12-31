(ns mug.transport.context
  (:require [mug.transport.clock :as clock]))

(defn empty-audio-context []
  (atom {:ctx nil
         :buffer-size 2000
         :offset 0
         :position 0
         :anchor nil
         :node nil
         :gain nil
         :clock clock/initial
         :volume 1}))

(defonce manual-context (empty-audio-context))
