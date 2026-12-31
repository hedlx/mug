(ns mug.state.events
  (:require [re-frame.core :as rf]
            [mug.source.params :as params]
            [mug.state.db :as db]
            [mug.state.effects :as fx]))

(defn- evaluate [{:keys [compiled rate values draft]}]
  [::fx/evaluate {:source compiled
                  :rate rate
                  :values values
                  :on-success [::evaluated draft]
                  :on-failure [::evaluation-failed]}])

(defn- open-track [db {:keys [symphony rate]} shared?]
  (let [db (assoc db
                  :loading? false
                  :symphony symphony
                  :draft symphony
                  :compiled symphony
                  :values {}
                  :rate (db/valid-rate rate)
                  :shared? shared?)]
    {:db db
     :fx [(evaluate db)]}))

(defn- edit [{:keys [draft compiled params] :as db} source]
  (when-not (= source draft)
    (let [values (params/values compiled params source)
          db (if values
               (assoc db :draft source :values values)
               (assoc db :draft source :compiled source :values {}))]
      {:db db
       :fx [(evaluate db)]})))

(defn- open-local [db {:keys [rate] :as saved}]
  (open-track db (assoc saved :rate (or rate (db/native-rate (:native-rate db)))) false))

(rf/reg-event-fx
 ::init
 [(rf/inject-cofx ::fx/saved) (rf/inject-cofx ::fx/link) (rf/inject-cofx ::fx/native-rate)]
 (fn [{:keys [saved link native-rate]} _]
   (let [{:keys [symphony paste rate]} link
         volume (:volume saved)
         db (assoc db/initial :volume volume :native-rate native-rate)]
     (update (cond
               symphony (open-track db link true)
               paste {:db db
                      :fx [[::fx/download {:paste paste
                                           :on-success [::downloaded rate]
                                           :on-failure [::download-failed]}]]}
               :else (open-local db saved))
             :fx conj [::fx/apply-volume volume]))))

(rf/reg-event-fx
 ::downloaded
 (fn [{:keys [db]} [_ rate symphony]]
   (open-track db {:symphony symphony :rate rate} true)))

(rf/reg-event-fx
 ::download-failed
 [(rf/inject-cofx ::fx/saved)]
 (fn [{:keys [db saved]} _]
   (update (open-local db saved)
           :fx conj [::fx/alert "Could not load the shared track"])))

(rf/reg-event-fx
 ::edit
 (fn [{:keys [db]} [_ source]]
   (edit db source)))

(rf/reg-event-fx
 ::evaluated
 (fn [{{:keys [shared? symphony rate] :as db} :db} [_ source warning params]]
   (if (and shared? (= source symphony))
     {:db (assoc db :error warning :params params)}
     {:db (assoc db :symphony source :shared? false :error warning :params params)
      :fx [[::fx/save {:symphony source :rate rate}]
           (when shared? [::fx/clear-link])]})))

(defn- show-value [db name value]
  (update db :params (partial mapv #(cond-> % (= name (:name %)) (assoc :value value)))))

(rf/reg-event-fx
 ::set-param
 (fn [{:keys [db]} [_ name value]]
   (when-let [source (params/rewrite (:draft db) name value)]
     (edit (-> db (assoc :injected source) (show-value name value)) source))))

(rf/reg-event-db ::evaluation-failed (fn [db [_ error]] (assoc db :error error)))

(rf/reg-event-fx
 ::set-rate
 (fn [{{:keys [shared?] :as db} :db} [_ rate]]
   (let [db (assoc db :rate rate)]
     {:db db
      :fx [(when-not shared? [::fx/save {:rate rate}])
           (evaluate db)]})))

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
 ::rewind
 (fn [_ _]
   {:fx [[::fx/rewind]]}))

(rf/reg-event-fx
 ::stop
 (fn [{:keys [db]} _]
   {:db (assoc db :playing? false)
    :fx [[::fx/stop]]}))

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

(rf/reg-event-db ::set-mobile (fn [db [_ mobile?]] (assoc db :mobile? mobile?)))
