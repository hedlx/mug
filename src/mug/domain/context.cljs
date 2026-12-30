(ns mug.domain.context)

(defn empty-audio-context []
  (atom {:ctx nil
         :buffer-size 2000
         :offset 0
         :position 0
         :anchor nil
         :node nil
         :gain nil
         :volume 1}))
