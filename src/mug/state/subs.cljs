(ns mug.state.subs
  (:require [re-frame.core :as rf]))

(rf/reg-sub ::loading? :-> :loading?)
(rf/reg-sub ::symphony :-> :symphony)
(rf/reg-sub ::injected :-> :injected)
(rf/reg-sub ::params :-> :params)
(rf/reg-sub ::error :-> :error)
(rf/reg-sub ::rate :-> :rate)
(rf/reg-sub ::native-rate :-> :native-rate)
(rf/reg-sub ::volume :-> :volume)
(rf/reg-sub ::playing? :-> :playing?)
(rf/reg-sub ::share :-> :share)
(rf/reg-sub ::mobile? :-> :mobile?)
