(ns mug.state.events
  (:require [re-frame.core :as rf]
            [mug.state.db :as db]
            [mug.state.effects :as fx]))

(defn- evaluate [source]
  [::fx/evaluate {:source source
                  :on-success [::evaluated source]
                  :on-failure [::evaluation-failed]}])

(defn- open-track [db {:keys [symphony rate]} shared?]
  (let [rate (db/valid-rate rate)]
    {:db (assoc db :loading? false :symphony symphony :rate rate :shared? shared?)
     :fx [[::fx/apply-rate rate]
          (evaluate symphony)]}))

(rf/reg-event-fx
 ::init
 [(rf/inject-cofx ::fx/saved) (rf/inject-cofx ::fx/link)]
 (fn [{:keys [saved link]} _]
   (let [{:keys [symphony paste rate]} link
         volume (:volume saved)
         db (assoc db/initial :volume volume)]
     (update (cond
               symphony (open-track db link true)
               paste {:db db
                      :fx [[::fx/download {:paste paste
                                           :on-success [::downloaded rate]
                                           :on-failure [::download-failed]}]]}
               :else (open-track db saved false))
             :fx conj [::fx/apply-volume volume]))))

(rf/reg-event-fx
 ::downloaded
 (fn [{:keys [db]} [_ rate symphony]]
   (open-track db {:symphony symphony :rate rate} true)))

(rf/reg-event-fx
 ::download-failed
 [(rf/inject-cofx ::fx/saved)]
 (fn [{:keys [db saved]} _]
   (update (open-track db saved false)
           :fx conj [::fx/alert "Could not load the shared track"])))

(rf/reg-event-fx
 ::edit
 (fn [_ [_ source]]
   {:fx [(evaluate source)]}))

(rf/reg-event-fx
 ::evaluated
 (fn [{{:keys [shared? symphony rate] :as db} :db} [_ source error]]
   (if (and shared? (= source symphony))
     {:db (assoc db :error error)}
     {:db (assoc db :symphony source :shared? false :error error)
      :fx [[::fx/save {:symphony source :rate rate}]
           (when shared? [::fx/clear-link])]})))

(rf/reg-event-db ::evaluation-failed (fn [db [_ error]] (assoc db :error error)))

(rf/reg-event-fx
 ::set-rate
 (fn [{{:keys [shared? symphony playing?] :as db} :db} [_ rate]]
   {:db (assoc db :rate rate)
    :fx [(when playing? [::fx/top-up])
         [::fx/apply-rate rate]
         (when-not shared? [::fx/save {:rate rate}])
         (evaluate symphony)]}))

(rf/reg-event-fx
 ::set-volume
 (fn [{:keys [db]} [_ volume]]
   {:db (assoc db :volume volume)
    :fx [[::fx/apply-volume volume]
         [::fx/save {:volume volume}]]}))

(rf/reg-event-fx
 ::play
 (fn [_ _]
   {:fx [[::fx/play {:on-success [::playing]}]]}))

(rf/reg-event-db ::playing (fn [db _] (assoc db :playing? true)))

(rf/reg-event-fx
 ::stop
 (fn [{:keys [db]} _]
   {:db (assoc db :playing? false)
    :fx [[::fx/stop]]}))

(rf/reg-event-fx
 ::grab
 (fn [_ _]
   {:fx [[::fx/grab]]}))

(rf/reg-event-fx
 ::release
 (fn [_ [_ seconds]]
   {:fx [[::fx/release seconds]]}))

(rf/reg-event-fx
 ::share
 (fn [{{:keys [symphony rate] :as db} :db} _]
   {:db (assoc db :share :loading)
    :fx [[::fx/copy-link {:symphony symphony
                          :rate rate
                          :on-success [::link-copied]
                          :on-failure [::copy-failed]}]]}))

(rf/reg-event-fx
 ::link-copied
 (fn [{:keys [db]} _]
   {:db (assoc db :share :copied)
    :fx [[:dispatch-later {:ms 2000 :dispatch [::share-idle]}]]}))

(rf/reg-event-fx
 ::copy-failed
 (fn [{:keys [db]} [_ link]]
   {:db (assoc db :share :idle)
    :fx [[::fx/prompt ["Copy this link" link]]]}))

(rf/reg-event-db ::share-idle (fn [db _] (assoc db :share :idle)))
