(ns mug.domain.synth
  (:require [goog.math :as math]))

(defn make-audio-ctx []
  (let [ctx (if js/window.AudioContext.
              (js/window.AudioContext.)
              (js/window.webkitAudioContext.))]
    (.then (-> ctx (.-audioWorklet) (.addModule "worklet/buffered.js")) (fn [] ctx))))

(defn- make-buffer-proc [ctx on-req]
  (let [node (js/AudioWorkletNode. ctx "buffer-processor")]
    (.connect node (.-destination ctx))
    (-> node
        (.-port)
        (-> .-onmessage (set! (fn [e] (on-req e node)))))
    node))

(defn- fnt [x] (with-meta (fn [] (int x)) {:fnt true}))
(defn- gen-sample [gen-fn x]
  (math/clamp
   -1 1
   (try
     (gen-fn (fnt (max 0 x)))
     (catch js/Error _ 0))))

(def taps 8)
(defn- weight [x cutoff]
  (let [y (* Math/PI x cutoff)]
    (* (if (zero? y) 1 (/ (Math/sin y) y))
       (Math/pow (Math/cos (/ (* Math/PI x) (* 2 (inc taps)))) 2))))

(defn- resample [samples position cutoff]
  (let [index (Math/floor position)]
    (loop [i (- index taps -1) acc 0 total 0]
      (if (> i (+ index taps))
        (/ acc total)
        (let [w (weight (- i position) cutoff)]
          (recur (inc i) (+ acc (* w (aget samples i))) (+ total w)))))))

(defn- make-buffer-js [size gen-fn offset step]
  (let [start (- (Math/floor (* offset step)) taps)
        end (+ (Math/ceil (* (+ offset size) step)) taps 1)
        samples (into-array (map #(gen-sample gen-fn %) (range start end)))
        cutoff (min 1 (/ 1 step))]
    (into-array
     (map #(resample samples (- (* % step) start) cutoff)
          (range offset (+ offset size))))))

(defn- send-proc [proc data]
  (-> proc (.-port) (.postMessage data)))

(defn- step [ctx]
  (/ (:rate @ctx) (.-sampleRate (:ctx @ctx))))

(defn make-on-req [ctx]
  (fn [_ node]
    (let [buffer-size (:buffer-size @ctx)
          offset (:offset @ctx)
          gen-fn (:gen-fn @ctx)
          new-offset (+ buffer-size offset)]
      (swap! ctx assoc :offset new-offset :topped-up false)
      (send-proc node (make-buffer-js buffer-size gen-fn offset (step ctx))))))

(defn top-up [ctx]
  (when-let [node (:node @ctx)]
    (when-not (:topped-up @ctx)
      ((make-on-req ctx) nil node)
      (swap! ctx assoc :topped-up true))))

(defn- actual-play [ctx init-offset]
  (let [audio-ctx (:ctx @ctx)
        buffer-size (:buffer-size @ctx)
        gen-fn (:gen-fn @ctx)
        buffer (make-buffer-js buffer-size gen-fn init-offset (step ctx))
        node (make-buffer-proc audio-ctx (make-on-req ctx))]
    (send-proc node buffer)
    (swap! ctx assoc :offset (+ init-offset buffer-size))
    (swap! ctx assoc :node node)))

(defn play [ctx offset]
  (if-let [audio-ctx (:ctx @ctx)]
    (do (-> (:node @ctx) (.-parameters) (.get "stopped") (.setValueAtTime false (.-currentTime audio-ctx))) (js/Promise.resolve audio-ctx))
    (.then (make-audio-ctx) #(do (swap! ctx assoc :ctx % :buffer-size (quot (.-sampleRate %) 4)) (actual-play ctx offset)))))

(defn stop [ctx]
  (when-let [audio-ctx (:ctx @ctx)]
    (when-let [node (:node @ctx)]
      (-> node (.-parameters) (.get "stopped") (.setValueAtTime true (.-currentTime audio-ctx))))))
