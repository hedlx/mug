(ns mug.playback
  (:require
   [reagent.core :as r]
   [mug.domain.stdlib :as std]
   [mug.domain.synth :as synth]
   [mug.eval :as eval]
   [mug.context :as context]
   [mug.media-session :as sess]
   [mug.storage :as storage]))

(def rates [8000 11025 16000 22050 32000 44100 48000])

(defonce playing (r/atom false))
(defonce rate (r/atom (or (some #{(storage/get-rate)} rates) 8000)))

(defn- apply-rate []
  (swap! context/manual-context assoc :rate @rate)
  (reset! std/rate @rate))

(defn stop [] (synth/stop context/manual-context) (reset! playing false) (sess/sess-paused!))
(defn play [] (.then (synth/play context/manual-context (:offset @context/manual-context))
                     (fn [] (reset! playing true) (sess/setup-media-session!) (sess/sess-playing!))))
(defn update-source [source] (eval/concrete-eval source))

(defn set-rate [new-rate]
  (when @playing (synth/top-up context/manual-context))
  (reset! rate new-rate)
  (storage/set-rate new-rate)
  (apply-rate)
  (eval/concrete-eval (storage/get-symph)))

(apply-rate)
(sess/set-callbacks! play stop)
