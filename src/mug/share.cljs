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

(defn link [symphony rate]
  (str (.-origin js/location) (.-pathname js/location)
       "#" (js/URLSearchParams. #js {:rate rate :symphony (encode symphony)})))

(defn open []
  (try
    (let [params (js/URLSearchParams. (subs (.-hash js/location) 1))]
      (when-let [data (.get params "symphony")]
        {:symphony (decode data)
         :rate (js/parseInt (.get params "rate"))}))
    (catch :default e (print "bad share link:" e))))
