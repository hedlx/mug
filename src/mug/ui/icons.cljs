(ns mug.ui.icons)

(defn play []
  [:svg {:width 12 :height 12 :view-box "0 0 12 12" :fill "currentColor" :aria-hidden true}
   [:path {:d "M0 0 L12 6 L0 12 Z"}]])

(defn stop []
  [:svg {:class "mug-stop" :width 12 :height 12 :view-box "0 0 12 12" :fill "currentColor" :aria-hidden true}
   [:rect {:width 12 :height 12 :rx 2}]])

(defn equalizer []
  [:svg {:class "mug-eq" :width 12 :height 12 :view-box "0 0 12 12" :fill "currentColor" :aria-hidden true}
   [:rect {:x 0 :width 3 :height 12 :rx 1}]
   [:rect {:x 4.5 :width 3 :height 12 :rx 1}]
   [:rect {:x 9 :width 3 :height 12 :rx 1}]])

(defn rewind []
  [:svg {:width 12 :height 12 :view-box "0 0 12 12" :fill "currentColor" :aria-hidden true}
   [:rect {:width 2 :height 12}]
   [:path {:d "M12 0 L2 6 L12 12 Z"}]])

(defn- outline [& content]
  (into [:svg {:width 14 :height 14 :view-box "0 0 14 14" :fill "none" :stroke "currentColor" :stroke-width 1.5 :aria-hidden true}]
        content))

(defn spinner []
  [outline
   [:path {:d "M7 1.5 A5.5 5.5 0 1 1 1.5 7"}
    [:animateTransform {:attribute-name "transform"
                        :type "rotate"
                        :from "0 7 7"
                        :to "360 7 7"
                        :dur "0.8s"
                        :repeat-count "indefinite"}]]])

(defn check []
  [outline [:path {:d "M1.5 7.5 L5 11 L12.5 3"}]])

(defn share []
  [outline
   [:path {:d "M4.6 6.1 L9.4 3.6 M4.6 7.9 L9.4 10.4"}]
   [:circle {:cx 3 :cy 7 :r 1.8}]
   [:circle {:cx 11 :cy 2.8 :r 1.8}]
   [:circle {:cx 11 :cy 11.2 :r 1.8}]])
