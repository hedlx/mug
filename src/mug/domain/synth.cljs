(ns mug.domain.synth
  (:require [mug.domain.render :refer [render]]
            [mug.domain.samples :as samples]))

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

(defn- send-proc [proc data]
  (-> proc (.-port) (.postMessage data)))

(defn- send-next [ctx]
  (let [{:keys [node offset buffer-size] audio-ctx :ctx} @ctx
        sample-rate (.-sampleRate audio-ctx)
        end (+ offset buffer-size)]
    (swap! ctx assoc :offset end :topped-up false)
    (send-proc node (render ctx samples/read-all (/ offset sample-rate) (/ end sample-rate) buffer-size))))

(defn top-up [ctx]
  (when (and (:anchor @ctx) (not (:topped-up @ctx)))
    (send-next ctx)
    (swap! ctx assoc :topped-up true)))

(defn- rendered-position [ctx]
  (let [{:keys [position anchor] audio-ctx :ctx} @ctx]
    (+ position (- (.-currentTime audio-ctx) anchor))))

(defn position [ctx]
  (let [{:keys [position anchor started-from] audio-ctx :ctx} @ctx]
    (if anchor
      (max started-from (- (rendered-position ctx) (or (.-outputLatency audio-ctx) 0)))
      position)))

(defn- run-from [ctx seconds]
  (swap! ctx assoc :position seconds :anchor (.-currentTime (:ctx @ctx))))

(def max-drift 0.1)
(defn- sync-position [ctx]
  (let [{:keys [offset buffer-size] audio-ctx :ctx} @ctx
        actual (/ (- offset (/ buffer-size 2)) (.-sampleRate audio-ctx))]
    (when (> (Math/abs (- actual (rendered-position ctx))) max-drift)
      (run-from ctx actual))))

(defn- stale-request? [ctx]
  (let [{:keys [started buffer-size] audio-ctx :ctx} @ctx]
    (< (- (.-currentTime audio-ctx) started)
       (/ buffer-size 4 (.-sampleRate audio-ctx)))))

(defn- on-req [ctx]
  (when (and (:anchor @ctx) (not (stale-request? ctx)))
    (sync-position ctx)
    (send-next ctx)))

(defn- init-audio [ctx]
  (or (:ready @ctx)
      (let [ready (.then (make-audio-ctx)
                         #(swap! ctx assoc
                                 :ctx %
                                 :node (make-buffer-proc % (fn [] (on-req ctx)))
                                 :buffer-size (quot (.-sampleRate %) 4)))]
        (swap! ctx assoc :ready ready)
        ready)))

(defn- clear [ctx]
  (when-let [node (:node @ctx)]
    (send-proc node "CLEAR")))

(defn- start [ctx]
  (let [{:keys [position] audio-ctx :ctx} @ctx]
    (clear ctx)
    (swap! ctx assoc :offset (Math/round (* position (.-sampleRate audio-ctx))))
    (send-next ctx)
    (run-from ctx position)
    (swap! ctx assoc :started (:anchor @ctx) :started-from position)))

(defn play [ctx]
  (.then (init-audio ctx)
         (fn []
           (.resume (:ctx @ctx))
           (when-not (:anchor @ctx) (start ctx)))))

(defn stop [ctx]
  (clear ctx)
  (swap! ctx assoc :position (position ctx) :anchor nil))

(defn grab [ctx]
  (init-audio ctx)
  (swap! ctx assoc :grabbed-playing (some? (:anchor @ctx)) :queued-until 0)
  (stop ctx))

(def lead-seconds 0.04)
(defn move [ctx seconds]
  (let [{:keys [position node queued-until] audio-ctx :ctx} @ctx]
    (if (and node (= "running" (.-state audio-ctx)))
      (let [now (.-currentTime audio-ctx)
            sample-rate (.-sampleRate audio-ctx)
            queue-end (max now queued-until)
            size (Math/round (* sample-rate (- (+ now lead-seconds) queue-end)))]
        (when (pos? size)
          (send-proc node (render ctx samples/read-cached position seconds size))
          (swap! ctx assoc :position seconds :queued-until (+ queue-end (/ size sample-rate)))))
      (swap! ctx assoc :position seconds))))

(defn release [ctx seconds]
  (swap! ctx assoc :position seconds)
  (if (:grabbed-playing @ctx) (start ctx) (clear ctx)))
