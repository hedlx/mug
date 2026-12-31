(ns mug.state.db)

(def rates [8000 11025 16000 22050 32000 44100 48000])
(def default-rate 8000)

(def native-fallback-rate 48000)

(defn valid-rate [rate]
  (or (some #{rate} rates) default-rate))

(defn native-rate [rate]
  (or (some #{rate} rates) native-fallback-rate))

(def initial
  {:loading? true
   :symphony ""
   :draft ""
   :compiled ""
   :values {}
   :injected nil
   :params []
   :error nil
   :rate default-rate
   :native-rate nil
   :volume 1
   :playing? false
   :shared? false
   :share :idle
   :mobile? false})
