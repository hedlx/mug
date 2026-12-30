(ns mug.domain.stdlib
  (:refer-clojure :exclude [seq])
  (:require [mug.domain.stdlibm])
  (:require-macros [mug.domain.stdlibm :refer [defsig]]))

(defonce rate (atom 8000))
(defn norm [t] (/ t @rate))

#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defn byte->signal [x]
  (-> x
      (mod 256)
      (- 128)
      (/ 128)))
(defn unwrap [fnt] (fnt))

#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defn midi [n] (* 440 (Math/pow 2 (/ (- n 69) 12))))

(defn- sine$ [freq shift fnt] 
  (let [nt (norm (unwrap fnt))]
    (Math/sin (+ (* 2 Math/PI nt freq) shift))))
#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defsig sine
  ([freq shift] (partial sine$ freq shift))
  ([freq] (sine freq 0)))

(defn- saw$ [freq shift fnt]
  (let [nt (norm (+ (unwrap fnt) shift))
        trunc (Math/trunc (+ 0.5 (* nt freq)))]
    (-> nt (* freq) (- trunc) (* 2))))
#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defsig saw
  ([freq shift] (partial saw$ freq shift))
  ([freq] (saw freq 0)))

(defn- pulse$ [freq width shift fnt]
  (let [nt (norm (+ (unwrap fnt) shift))
        phase (- (* nt freq) (Math/floor (* nt freq)))
        w (if (fn? width) (width fnt) width)]
    (if (< phase w) 1 -1)))
#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defsig pulse
  ([freq width shift] (partial pulse$ freq width shift))
  ([freq width] (pulse freq width 0)))

#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defsig square
  ([freq shift] (pulse freq 0.5 shift))
  ([freq] (square freq 0)))

(defn- triangle$ [freq shift fnt]
  (let [nt (norm (+ (unwrap fnt) shift))
        phase (+ (* nt freq) 0.25)]
    (- 1 (* 4 (Math/abs (- phase (Math/floor phase) 0.5))))))
#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defsig triangle
  ([freq shift] (partial triangle$ freq shift))
  ([freq] (triangle freq 0)))

(defn- pcg [x]
  (let [state (unsigned-bit-shift-right (+ (Math/imul x 747796405) 2891336453) 0)
        word (Math/imul (bit-xor (unsigned-bit-shift-right state (+ (unsigned-bit-shift-right state 28) 4)) state)
                        277803737)]
    (unsigned-bit-shift-right (bit-xor (unsigned-bit-shift-right word 22) word) 0)))
(defn- noise$ [seed fnt]
  (-> (unwrap fnt)
      (bit-xor (pcg seed))
      (pcg)
      (/ 2147483648)
      (- 1)))
#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defsig noise
  ([seed] (partial noise$ seed))
  ([] (noise 0)))

#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defsig gain
  ([value level] (if (fn? value) #(* level (value %)) (* level value)))
  ([level] #(* level %)))

#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defsig add [& opts]
  (fn [fnt] (->> opts (map #(% fnt)) (reduce +))))

#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defsig mul [& opts]
  (fn [fnt] (->> opts (map #(% fnt)) (reduce *))))

#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defn stereo [left right] [left right])

#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defn mono [signal]
  (if (vector? signal)
    (let [[left right] signal]
      (fn [fnt] (/ (+ (left fnt) (right fnt)) 2)))
    signal))

(defn- angle [position fnt]
  (* (inc (if (fn? position) (position fnt) position)) (/ Math/PI 4)))
#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defn pan [signal position]
  (let [[left right] (if (vector? signal) signal [signal signal])]
    [(fn [fnt] (* (left fnt) (Math/cos (angle position fnt))))
     (fn [fnt] (* (right fnt) (Math/sin (angle position fnt))))]))

(defn- seq$ [len freqs cums total osc args fnt]
  (let [t (norm (unwrap fnt))
        n (count freqs)
        loop (Math/floor (/ t (* n len)))
        i (mod (Math/floor (/ t len)) n)
        f (freqs i)]
    (if (pos? f)
      (let [cycles (+ (* loop total) (cums i) (* f (- t (* len (+ (* loop n) i)))))]
        (apply osc (with-meta (fn [] (* (/ cycles f) @rate)) {:fnt true}) f args))
      0)))
#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defn seq [len pattern osc & args]
  (let [freqs (mapv #(or % 0) pattern)
        cums (vec (reductions + 0 (map #(* % len) freqs)))]
    (partial seq$ len freqs cums (peek cums) osc args)))

(defn- gate-on? [x] (and x (not= x 0)))
(defn- gate-edges [len on? width t]
  (let [n (count on?)
        i (Math/floor (/ t len))
        k (some #(when (on? (mod % n)) %) (range i (max -1 (- i n)) -1))]
    (when k [(* k len) (* (+ k width) len)])))
(defn- gate$ [edges fnt]
  (let [t (norm (unwrap fnt))
        [_ off] (edges t)]
    (if (and off (< t off)) 1 0)))
#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defn gate
  ([len pattern width]
   (let [edges (partial gate-edges len (mapv gate-on? pattern) width)]
     (with-meta (partial gate$ edges) {:edges edges})))
  ([len pattern] (gate len pattern 0.5)))

(defn- attack-decay [a d s l0 x]
  (cond (< x a) (+ l0 (* (- 1 l0) (/ x a)))
        (< x (+ a d)) (- 1 (* (- 1 s) (/ (- x a) d)))
        :else s))
(defn- adsr-level [edges a d s r depth t]
  (if-let [[on off] (when (pos? depth) (edges t))]
    (let [l0 (adsr-level edges a d s r (dec depth) (- on 1e-9))]
      (if (< t off)
        (attack-decay a d s l0 (- t on))
        (* (attack-decay a d s l0 (- off on)) (if (pos? r) (max 0 (- 1 (/ (- t off) r))) 0))))
    0))
#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defsig adsr [a d s r gate]
  (let [edges (:edges (meta gate))]
    (when-not edges (throw (ex-info "adsr: gate must be made by gate" {})))
    #(adsr-level edges a d s r 16 (norm (unwrap %)))))

