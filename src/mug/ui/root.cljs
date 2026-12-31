(ns mug.ui.root
  (:require [re-frame.core :as rf]
            [mug.scheduler.main :as scheduler]
            [mug.state.subs :as subs]
            [mug.transport.context :refer [manual-context]]
            [mug.ui.editor :refer [editor]]
            [mug.ui.icons :as icons]
            [mug.ui.params :refer [controls params]]
            [mug.ui.sidebar :refer [sidebar]]
            [mug.ui.spectrogram :refer [spectrogram]]))

(defn- loading-screen []
  [:div {:class "bg-near-black silver flex items-center justify-center vh-100 w-100 code f5"}
   [icons/spinner]
   "Loading track"])

(defn- error-message []
  (when-let [error @(rf/subscribe [::subs/error])]
    [:div {:class "flex-none pa3 bt b--dark-gray code f6 light-red" :role "alert"} error]))

(def spectrogram-props {:ctx manual-context :on-view scheduler/view! :on-visible scheduler/visible!})

(defn- desktop-app []
  [:div {:class "bg-near-black silver flex vh-100 w-100"}
   [sidebar "w5"]
   [:div {:class "flex-auto flex flex-column overflow-hidden"}
    [spectrogram spectrogram-props]
    [:div {:class "flex-auto flex overflow-hidden"}
     [editor]
     [params]]
    [error-message]]])

(defn- mobile-app []
  [:div {:class "bg-near-black silver flex vh-100 w-100"}
   [sidebar "w-50 overflow-y-auto"
    [controls]
    [error-message]]
   [spectrogram (assoc spectrogram-props :vertical? true)]])

(defn root []
  (cond
    @(rf/subscribe [::subs/loading?]) [loading-screen]
    @(rf/subscribe [::subs/mobile?]) [mobile-app]
    :else [desktop-app]))
