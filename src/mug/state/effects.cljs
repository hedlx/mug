(ns mug.state.effects
  (:require [re-frame.core :as rf]
            [mug.context :refer [manual-context]]
            [mug.domain.samples :as samples]
            [mug.domain.stdlib :as std]
            [mug.domain.synth :as synth]
            [mug.eval :as eval]
            [mug.media-session :as sess]
            [mug.share :as share]
            [mug.storage :as storage]
            [shadow.cljs.bootstrap.browser :as boot]))

(defonce concrete-eval (eval/build {:init boot/init :load boot/load} "js/bootstrap"))

(rf/reg-cofx ::saved #(assoc % :saved (storage/load)))
(rf/reg-cofx ::link #(assoc % :link (share/open)))

(rf/reg-fx ::save storage/save)

(rf/reg-fx
 ::evaluate
 (fn [{:keys [source on-success on-failure]}]
   (concrete-eval source
                  #(rf/dispatch (conj on-success (or % (samples/gen-error manual-context))))
                  #(rf/dispatch (conj on-failure %)))))

(rf/reg-fx
 ::play
 (fn [{:keys [on-success]}]
   (.then (synth/play manual-context)
          (fn []
            (sess/setup-media-session!)
            (sess/sess-playing!)
            (rf/dispatch on-success)))))

(rf/reg-fx
 ::stop
 (fn []
   (synth/stop manual-context)
   (sess/sess-paused!)))

(rf/reg-fx ::grab #(synth/grab manual-context))
(rf/reg-fx ::release #(synth/release manual-context %))
(rf/reg-fx ::top-up #(synth/top-up manual-context))
(rf/reg-fx ::apply-volume #(synth/set-volume manual-context %))

(rf/reg-fx
 ::apply-rate
 (fn [rate]
   (swap! manual-context assoc :rate rate)
   (reset! std/rate rate)))

(rf/reg-fx
 ::download
 (fn [{:keys [paste on-success on-failure]}]
   (-> (share/download paste)
       (.then #(rf/dispatch (conj on-success %)))
       (.catch (fn [e]
                 (print "download error:" e)
                 (rf/dispatch on-failure))))))

(rf/reg-fx
 ::copy-link
 (fn [{:keys [symphony rate on-success on-failure]}]
   (let [link (share/link symphony rate)
         blob (.then link #(js/Blob. #js [%] #js {:type "text/plain"}))]
     (-> (.write js/navigator.clipboard #js [(js/ClipboardItem. #js {"text/plain" blob})])
         (.then #(rf/dispatch on-success))
         (.catch (fn [] (.then link #(rf/dispatch (conj on-failure %)))))))))

(rf/reg-fx ::clear-link share/clear)
(rf/reg-fx ::alert #(js/alert %))
(rf/reg-fx ::prompt (fn [[message value]] (js/prompt message value)))
