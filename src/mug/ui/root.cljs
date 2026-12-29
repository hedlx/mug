(ns mug.ui.root
  (:require [re-frame.core :as rf]
            [mug.state.subs :as subs]
            [mug.ui.editor :refer [editor]]
            [mug.ui.icons :as icons]
            [mug.ui.sidebar :refer [sidebar]]
            [mug.ui.spectrogram :refer [spectrogram]]))

(defn- loading-screen []
  [:div {:class "bg-near-black silver flex items-center justify-center vh-100 w-100 code f5"}
   [icons/spinner]
   "Loading track"])

(defn- app []
  [:div {:class "bg-near-black silver flex flex-column flex-row-ns vh-100 w-100"}
   [sidebar]
   [:div {:class "flex-auto flex flex-column overflow-hidden"}
    [spectrogram]
    [:div {:class "flex-auto flex overflow-hidden"}
     [editor]]]])

(defn root []
  (if @(rf/subscribe [::subs/loading?])
    [loading-screen]
    [app]))
