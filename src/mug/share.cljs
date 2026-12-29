(ns mug.share
  (:require ["fflate" :as fflate]
            [goog.crypt.base64 :as base64]))

(defn- encode [text]
  (-> (fflate/strToU8 text)
      (fflate/deflateSync #js {:level 9})
      (base64/encodeByteArray base64/Alphabet.WEBSAFE_NO_PADDING)))

(defn- decode [data]
  (-> (base64/decodeStringToUint8Array data)
      (fflate/inflateSync)
      (fflate/strFromU8)))

(def pastes-url "https://api.pastes.dev/")
(def max-link-length 500)

(def timeout-ms 10000)

(defn- request [path options]
  (.then (js/fetch (str pastes-url path)
                   (js/Object.assign #js {:signal (js/AbortSignal.timeout timeout-ms)} options))
         #(if (.-ok %) % (throw (js/Error. (str "pastes.dev: " (.-status %)))))))

(defn- upload [symphony]
  (-> (request "post" #js {:method "POST"
                           :headers #js {"Content-Type" "text/plain"}
                           :body symphony})
      (.then #(.json %))
      (.then #(.-key %))))

(defn download [paste]
  (.then (request (js/encodeURIComponent paste) #js {})
         #(.text %)))

(defn- build-link [params]
  (str (.-origin js/location) (.-pathname js/location)
       "#" (js/URLSearchParams. (clj->js params))))

(defn link [symphony rate]
  (let [full (build-link {:rate rate :symphony (encode symphony)})]
    (if (<= (count full) max-link-length)
      (js/Promise.resolve full)
      (-> (upload symphony)
          (.then #(build-link {:rate rate :paste %}))
          (.catch (fn [e]
                    (print "upload error:" e)
                    full))))))

(defn open []
  (try
    (let [params (js/URLSearchParams. (subs (.-hash js/location) 1))
          data (.get params "symphony")
          paste (.get params "paste")]
      (when (or data paste)
        {:symphony (when data (decode data))
         :paste paste
         :rate (js/parseInt (.get params "rate"))}))
    (catch :default e (print "bad share link:" e))))

(defn clear []
  (.replaceState js/history nil "" (.-pathname js/location)))
