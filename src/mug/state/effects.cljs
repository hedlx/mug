(ns mug.state.effects
  (:require [cljs.reader :as reader]
            [re-frame.core :as rf]
            [mug.media-session :as sess]
            [mug.scheduler.main :as scheduler]
            [mug.share :as share]
            [mug.storage :as storage]
            [mug.transport.context :refer [manual-context]]
            [mug.transport.main :as transport]))

(rf/reg-cofx ::saved #(assoc % :saved (storage/load)))
(rf/reg-cofx ::link #(assoc % :link (share/open)))
(rf/reg-cofx ::native-rate #(assoc % :native-rate (transport/native-rate manual-context)))

(rf/reg-fx ::save storage/save)

(rf/reg-fx
 ::evaluate
 (fn [{:keys [source rate values on-success on-failure]}]
   (scheduler/evaluate source
                       rate
                       values
                       (fn [{:keys [warning failure params]}]
                         (rf/dispatch (if failure
                                        (conj on-failure failure)
                                        (conj on-success warning (reader/read-string params))))))))

(rf/reg-fx
 ::play
 (fn [{:keys [on-success]}]
   (.then (transport/play manual-context)
          (fn []
            (sess/setup-media-session!)
            (sess/sess-playing!)
            (rf/dispatch on-success)))))

(rf/reg-fx
 ::stop
 (fn []
   (transport/stop manual-context)
   (sess/sess-paused!)))

(rf/reg-fx
 ::rewind
 (fn []
   (transport/grab manual-context)
   (transport/release manual-context 0)))

(rf/reg-fx ::apply-volume #(transport/set-volume manual-context %))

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
