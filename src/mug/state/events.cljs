(ns mug.state.events
  (:require [re-frame.core :as rf]
            [mug.domain.params :as params]
            [mug.state.db :as db]
            [mug.state.effects :as fx]))

(defn- evaluate
  ([source rate] (evaluate source rate {}))
  ([source rate values]
   [::fx/evaluate {:source source
                   :rate rate
                   :values values
                   :on-success [::evaluated source]
                   :on-failure [::evaluation-failed]}]))

(defn- open-track [db {:keys [symphony rate]} shared?]
  (let [rate (db/valid-rate rate)]
    {:db (assoc db :loading? false :symphony symphony :draft symphony :rate rate :shared? shared?)
     :fx [(evaluate symphony rate)]}))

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
 (fn [{:keys [db]} [_ source]]
   {:db (assoc db :draft source)
    :fx [(evaluate source (:rate db))]}))

(rf/reg-event-fx
 ::evaluated
 (fn [{{:keys [shared? symphony rate] :as db} :db} [_ source warning params]]
   (if (and shared? (= source symphony))
     {:db (assoc db :error warning :params params)}
     {:db (assoc db :symphony source :shared? false :error warning :params params)
      :fx [[::fx/save {:symphony source :rate rate}]
           (when shared? [::fx/clear-link])]})))

(defn- override [db name value]
  (-> db
      (assoc-in [:overrides name] value)
      (update :params (partial mapv #(cond-> % (= name (:name %)) (assoc :value value))))))

(defn- commit [{:keys [shared? draft rate overrides] :as db}]
  (let [source (->> (:params db)
                    (filter #(contains? overrides (:name %)))
                    (sort-by (comp (juxt :line :column) :span) #(compare %2 %1))
                    (reduce #(or (params/rewrite %1 %2 (get overrides (:name %2))) %1) draft))
        db (assoc db :overrides {})]
    (if (= source draft)
      {:db db}
      {:db (assoc db :draft source :injected source :shared? false)
       :fx [(evaluate source rate)
            (when shared? [::fx/clear-link])]})))

(rf/reg-event-fx
 ::preview-param
 (fn [{{:keys [draft rate] :as db} :db} [_ name value]]
   (let [db (override db name value)]
     {:db db
      :fx [(evaluate draft rate (:overrides db))]})))

(rf/reg-event-fx
 ::commit-params
 (fn [{:keys [db]} _]
   (commit db)))

(rf/reg-event-fx
 ::set-param
 (fn [{:keys [db]} [_ name value]]
   (commit (override db name value))))

(rf/reg-event-db ::evaluation-failed (fn [db [_ error]] (assoc db :error error)))

(rf/reg-event-fx
 ::set-rate
 (fn [{{:keys [shared? symphony] :as db} :db} [_ rate]]
   {:db (assoc db :rate rate)
    :fx [(when-not shared? [::fx/save {:rate rate}])
         (evaluate symphony rate)]}))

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
