(ns mug.transport.clock)

(def lead 0.05)
(def snap 0.1)
(def smoothing 0.5)

(def initial {:time 0 :wall 0})

(defn advance [{:keys [time wall]} audio now]
  (let [elapsed (max 0 (- now wall))
        predicted (+ time elapsed)
        error (- audio predicted)]
    {:wall (max now wall)
     :time (if (> error snap)
             audio
             (min (+ audio lead)
                  (+ predicted (* error (min 1 (/ elapsed smoothing))))))}))
