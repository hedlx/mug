(ns mug.spectrogram.palette
  (:require [goog.math :as math]))

(def min-db -80)
(def max-db 0)
(def magma [0x111111 0x180f3e 0x451077 0x721f81 0x9f2f7f 0xcd4071 0xf1605d 0xfd9567 0xfec98d 0xfcfdbf])

(def colors
  (.from js/Uint32Array #js {:length 256}
         (fn [_ i]
           (let [position (* (/ i 255) (dec (count magma)))
                 index (min (Math/floor position) (- (count magma) 2))
                 channel (fn [shift]
                           (Math/round (math/lerp (bit-and 255 (bit-shift-right (magma index) shift))
                                                  (bit-and 255 (bit-shift-right (magma (inc index)) shift))
                                                  (- position index))))]
             (bit-or 0xff000000 (bit-shift-left (channel 0) 16) (bit-shift-left (channel 8) 8) (channel 16))))))

(defn color [db]
  (aget colors (Math/round (* 255 (math/clamp (/ (- db min-db) (- max-db min-db)) 0 1)))))
