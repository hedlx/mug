(ns mug.state.db)

(def rates [8000 11025 16000 22050 32000 44100 48000])
(def default-rate 8000)

(defn valid-rate [rate]
  (or (some #{rate} rates) default-rate))

(def initial
  {:loading? true
   :symphony ""
   :draft ""
   :injected nil
   :params []
   :overrides {}
   :error nil
   :rate default-rate
   :volume 1
   :playing? false
   :shared? false
   :share :idle})
