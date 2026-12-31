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

#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defn step [bpm division] (/ 240 bpm division))

(defn- value [x fnt] (if (fn? x) (x fnt) x))
(defn- cycles [freq shift fnt]
  (+ (* (norm (unwrap fnt)) freq) (/ (value shift fnt) (* 2 Math/PI))))

(defn- sine$ [freq shift fnt]
  (let [nt (norm (unwrap fnt))]
    (Math/sin (+ (* 2 Math/PI nt freq) (value shift fnt)))))
#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defsig sine
  ([freq shift] (partial sine$ freq shift))
  ([freq] (sine freq 0)))

(defn- saw$ [freq shift fnt]
  (let [c (cycles freq shift fnt)]
    (-> c (- (Math/trunc (+ 0.5 c))) (* 2))))
#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defsig saw
  ([freq shift] (partial saw$ freq shift))
  ([freq] (saw freq 0)))

(defn- pulse$ [freq width shift fnt]
  (let [c (cycles freq shift fnt)]
    (if (< (- c (Math/floor c)) (value width fnt)) 1 -1)))
#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defsig pulse
  ([freq width shift] (partial pulse$ freq width shift))
  ([freq width] (pulse freq width 0)))

#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defsig square
  ([freq shift] (pulse freq 0.5 shift))
  ([freq] (square freq 0)))

(defn- triangle$ [freq shift fnt]
  (let [phase (+ (cycles freq shift fnt) 0.25)]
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

(defn- tanh$ [drive input fnt]
  (Math/tanh (* (if (fn? drive) (drive fnt) drive) (input fnt))))
#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defsig tanh
  ([drive input] (if (fn? input) (partial tanh$ drive input) (Math/tanh (* drive input))))
  ([input] (tanh 1 input)))

(defn- combine [op opts]
  (let [fs (to-array opts)
        n (alength fs)]
    (fn [fnt]
      (loop [i 1
             acc ((aget fs 0) fnt)]
        (if (< i n)
          (recur (inc i) (op acc ((aget fs i) fnt)))
          acc)))))

#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defsig add [& opts]
  (combine #(+ %1 %2) opts))

#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defsig mul [& opts]
  (combine #(* %1 %2) opts))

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

(defn- seq$ [len freqs cums total oscs fnt]
  (let [t (norm (unwrap fnt))
        n (count freqs)
        loop (Math/floor (/ t (* n len)))
        i (mod (Math/floor (/ t len)) n)
        f (freqs i)]
    (if (pos? f)
      (let [cycles (+ (* loop total) (cums i) (* f (- t (* len (+ (* loop n) i)))))]
        ((oscs i) (with-meta (fn [] (* (/ cycles f) @rate)) {:fnt true})))
      0)))
(defn- hold [pattern]
  (rest (reductions #(if (some? %2) %2 %1) (last (filter some? pattern)) pattern)))
#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defn seq [len pattern osc & args]
  (let [freqs (mapv #(or % 0) (hold pattern))
        cums (vec (reductions + 0 (map #(* % len) freqs)))
        total (peek cums)
        oscs (mapv #(when (pos? %) (apply osc % args)) freqs)]
    (fn [fnt] (seq$ len freqs cums total oscs fnt))))

(defn- gate-on? [x] (and x (not= x 0)))
(defn- gate-edges [len on? width t]
  (let [n (count on?)
        i (Math/floor (/ t len))
        stop (max -1 (- i n))
        k (loop [k i]
            (cond (<= k stop) nil
                  (on? (mod k n)) k
                  :else (recur (dec k))))]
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
    (let [x (if (< t off) (- t on) (- off on))
          l0 (if (< x a) (adsr-level edges a d s r (dec depth) (- on 1e-9)) 0)]
      (if (< t off)
        (attack-decay a d s l0 x)
        (* (attack-decay a d s l0 x) (if (pos? r) (max 0 (- 1 (/ (- t off) r))) 0))))
    0))
#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defsig adsr [a d s r gate]
  (let [edges (:edges (meta gate))]
    (when-not edges (throw (ex-info "adsr: gate must be made by gate" {})))
    #(adsr-level edges a d s r 16 (norm (unwrap %)))))

(def ^:private cache-size 65536)
(defn- fnt-at [x] (with-meta (fn [] x) {:fnt true}))
(defn- recursive [size block warm step]
  (let [st (js/Float64Array. size)
        keys (.fill (js/Float64Array. cache-size) js/NaN)
        vals (js/Float64Array. cache-size)
        last (volatile! js/NaN)]
    (fn [fnt]
      (let [t (Math/floor (unwrap fnt))
            slot (mod t cache-size)]
        (if (== (aget keys slot) t)
          (aget vals slot)
          (let [b (Math/round (* block @rate))
                start (* b (Math/floor (/ t b)))
                from (if (and (== t (inc @last)) (not= t start))
                       t
                       (let [w (Math/round (* (warm start) @rate))]
                         (.fill st 0)
                         (if (neg? t) (- start w) (max 0 (- start w)))))]
            (loop [x from]
              (let [y (step st (fnt-at x))]
                (when (>= x start)
                  (aset keys (mod x cache-size) x)
                  (aset vals (mod x cache-size) y))
                (if (< x t)
                  (recur (inc x))
                  (do (vreset! last t) y))))))))))

(defn- svf-coefs! [coefs cutoff q]
  (let [fc (min (* 0.49 @rate) (max 1 cutoff))
        g (Math/tan (/ (* Math/PI fc) @rate))
        k (/ 1 q)
        a1 (/ 1 (+ 1 (* g (+ g k))))
        a2 (* g a1)]
    (doto coefs
      (aset 0 k)
      (aset 1 a1)
      (aset 2 a2)
      (aset 3 (* g a2)))))
(defn- svf-step [low? coefs input st fnt]
  (let [k (aget coefs 0)
        a1 (aget coefs 1)
        a2 (aget coefs 2)
        a3 (aget coefs 3)
        v0 (input fnt)
        ic1 (aget st 0)
        ic2 (aget st 1)
        v3 (- v0 ic2)
        v1 (+ (* a1 ic1) (* a2 v3))
        v2 (+ ic2 (* a2 ic1) (* a3 v3))]
    (aset st 0 (- (* 2 v1) ic1))
    (aset st 1 (- (* 2 v2) ic2))
    (if low? v2 (- v0 (* k v1) v2))))
(defn- svf-warm [fc q]
  (min 2 (max 0.01 (/ (* 40 q) (* 2 Math/PI (max 20 fc))))))
(defn- svf [mode cutoff q input]
  (let [low? (= mode :low)
        coefs (js/Float64Array. 4)]
    (if (or (fn? cutoff) (fn? q))
      (recursive 2 0.1
                 #(svf-warm (value cutoff (fnt-at %)) (value q (fnt-at %)))
                 (fn [st fnt] (svf-step low? (svf-coefs! coefs (value cutoff fnt) (value q fnt)) input st fnt)))
      (let [w (svf-warm cutoff q)]
        (svf-coefs! coefs cutoff q)
        (recursive 2 w (constantly w) (fn [st fnt] (svf-step low? coefs input st fnt)))))))

#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defsig lpf
  ([cutoff q input] (svf :low cutoff q input))
  ([cutoff input] (lpf cutoff 0.7071 input)))

#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defsig hpf
  ([cutoff q input] (svf :high cutoff q input))
  ([cutoff input] (hpf cutoff 0.7071 input)))

