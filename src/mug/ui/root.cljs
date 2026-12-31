(ns mug.ui.root
  (:require [re-frame.core :as rf]
            [mug.scheduler.main :as scheduler]
            [mug.state.subs :as subs]
            [mug.transport.context :refer [manual-context]]
            [mug.ui.editor :refer [editor]]
            [mug.ui.icons :as icons]
            [mug.ui.params :refer [controls params]]
            [mug.ui.sidebar :refer [sidebar]]
            [mug.ui.spectrogram :refer [spectrogram]]
            [mug.ui.theme :as theme]))

(defn- loading-screen []
  [:div {:class "mug flex flex-column items-center justify-center w-100" :style {:gap "1.5rem"}}
   [:span {:class "mug-logo" :data-text "μG"} "μG"]
   [:span {:class "mug-label items-center"} [icons/spinner] "loading track"]])

(defn- error-message [class]
  (when-let [error @(rf/subscribe [::subs/error])]
    [:div {:class (str "mug-error flex-none " class) :role "alert"} error]))

(def spectrogram-props {:ctx manual-context :on-view scheduler/view! :on-visible scheduler/visible!})

(defn- desktop-app []
  [:div {:class "mug flex w-100"}
   [sidebar "w5"]
   [:div {:class "flex-auto flex flex-column overflow-hidden" :style {:gap theme/gap}}
    [spectrogram spectrogram-props]
    [:div {:class "flex-auto flex overflow-hidden" :style {:gap theme/gap}}
     [:div {:class "mug-panel flex-auto flex overflow-hidden pt2"}
      [editor]]
     [params]]
    [error-message ""]]])

(defn- mobile-app []
  [:div {:class "mug flex w-100"}
   [sidebar "mug-side"
    [controls]
    [error-message "ma3"]]
   [spectrogram (assoc spectrogram-props :vertical? true)]])

(defn root []
  [:<>
   [theme/styles]
   (cond
     @(rf/subscribe [::subs/loading?]) [loading-screen]
     @(rf/subscribe [::subs/mobile?]) [mobile-app]
     :else [desktop-app])])
