(ns mug.domain.synth
  (:require [mug.domain.clock :as clock]
            [mug.domain.render :refer [render]]))

(defn make-audio-ctx []
  (let [ctx (if js/window.AudioContext.
              (js/window.AudioContext.)
              (js/window.webkitAudioContext.))]
    (.then (-> ctx (.-audioWorklet) (.addModule "js/worklet/worklet.js")) (fn [] ctx))))

(defn- gain-of [volume]
  (* volume volume))

(defn- make-gain [ctx volume]
  (let [gain (.createGain ctx)]
    (set! (.. gain -gain -value) (gain-of volume))
    (.connect gain (.-destination ctx))
    gain))

(defn- make-buffer-proc [ctx output on-req]
  (let [node (js/AudioWorkletNode. ctx "buffer-processor" #js {:outputChannelCount #js [2]})]
    (.connect node output)
    (-> node
        (.-port)
        (-> .-onmessage (set! (fn [e] (on-req e node)))))
    node))

(defn- send-proc [proc data]
  (-> proc (.-port) (.postMessage data)))

(defn- send-next [ctx]
  (let [{:keys [node offset buffer-size cache] audio-ctx :ctx} @ctx
        sample-rate (.-sampleRate audio-ctx)
        end (+ offset buffer-size)]
    (swap! ctx assoc :offset end)
    (send-proc node (render cache (/ offset sample-rate) (/ end sample-rate) buffer-size))))

(defn- audio-time
  ([ctx] (audio-time ctx (js/performance.now)))
  ([ctx ms]
   (let [audio (.-currentTime (:ctx @ctx))]
     (-> (swap! ctx update :clock clock/advance audio (/ ms 1000)) :clock :time))))

(defn position
  ([ctx] (position ctx (js/performance.now)))
  ([ctx ms]
   (let [{:keys [position anchor]} @ctx]
     (if anchor
       (+ position (- (audio-time ctx ms) anchor))
       position))))

(defn- run-from [ctx seconds]
  (swap! ctx assoc :position seconds :anchor (audio-time ctx)))

(def max-drift 0.1)
(defn- sync-position [ctx]
  (let [{:keys [offset buffer-size] audio-ctx :ctx} @ctx
        actual (/ (- offset (/ buffer-size 2)) (.-sampleRate audio-ctx))]
    (when (> (Math/abs (- actual (position ctx))) max-drift)
      (run-from ctx actual))))

(defn- stale-request? [ctx]
  (let [{:keys [started buffer-size] audio-ctx :ctx} @ctx]
    (< (- (audio-time ctx) started)
       (/ buffer-size 4 (.-sampleRate audio-ctx)))))

(defn- on-req [ctx]
  (when (and (:anchor @ctx) (not (stale-request? ctx)))
    (sync-position ctx)
    (send-next ctx)))

(defn- init-audio [ctx]
  (or (:ready @ctx)
      (let [ready (.then (make-audio-ctx)
                         (fn [audio-ctx]
                           (let [gain (make-gain audio-ctx (:volume @ctx))]
                             (swap! ctx assoc
                                    :ctx audio-ctx
                                    :gain gain
                                    :node (make-buffer-proc audio-ctx gain (fn [] (on-req ctx)))
                                    :buffer-size (quot (.-sampleRate audio-ctx) 4)))))]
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
    (swap! ctx assoc :started (:anchor @ctx))))

(def volume-smoothing 0.01)
(defn set-volume [ctx volume]
  (swap! ctx assoc :volume volume)
  (when-let [gain (:gain @ctx)]
    (.setTargetAtTime (.-gain gain) (gain-of volume) (.-currentTime (:ctx @ctx)) volume-smoothing)))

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
  (let [{:keys [position node queued-until cache] audio-ctx :ctx} @ctx]
    (if (and node (= "running" (.-state audio-ctx)))
      (let [now (.-currentTime audio-ctx)
            sample-rate (.-sampleRate audio-ctx)
            queue-end (max now queued-until)
            size (Math/round (* sample-rate (- (+ now lead-seconds) queue-end)))]
        (when (pos? size)
          (send-proc node (render cache position seconds size))
          (swap! ctx assoc :position seconds :queued-until (+ queue-end (/ size sample-rate)))))
      (swap! ctx assoc :position seconds))))

(def glide-seconds 0.033)
(defn glide [ctx target ms elapsed]
  (let [current (position ctx ms)
        pull (- 1 (Math/exp (/ (- elapsed) glide-seconds)))]
    (move ctx (+ current (* pull (- target current))))))

(defn release [ctx seconds]
  (swap! ctx assoc :position seconds)
  (if (:grabbed-playing @ctx) (start ctx) (clear ctx)))
