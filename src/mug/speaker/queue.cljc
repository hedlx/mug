(ns mug.speaker.queue)

(def empty-buffer {:chunks [] :offset 0 :size 0 :requested? false})

(defn- chunk-size [chunk]
  (.-length (first chunk)))

(defn- available [{:keys [chunks offset]}]
  (- (reduce + (map chunk-size chunks)) offset))

(defn push [buffer chunk]
  (-> buffer
      (update :chunks conj chunk)
      (assoc :size (chunk-size chunk) :requested? false)))

(defn clear [buffer]
  (assoc buffer :chunks [] :offset 0))

(defn pull [buffer n]
  (when (>= (available buffer) n)
    (loop [{[chunk & more] :chunks offset :offset :as buffer} buffer
           n n
           segments []]
      (if (zero? n)
        [segments buffer]
        (let [size (min n (- (chunk-size chunk) offset))
              end (+ offset size)]
          (recur (if (= end (chunk-size chunk))
                   (assoc buffer :chunks (vec more) :offset 0)
                   (assoc buffer :offset end))
                 (- n size)
                 (conj segments {:chunk chunk :start offset :size size})))))))

(defn starving? [{:keys [size requested?] :as buffer}]
  (and (not requested?) (< (available buffer) (/ size 2))))

(defn request [buffer]
  (assoc buffer :requested? true))

(defn channel [chunk index]
  (nth chunk (min index (dec (count chunk)))))
