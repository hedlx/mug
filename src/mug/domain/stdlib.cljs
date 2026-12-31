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

(def ^:private svf-block 0.05)
(def ^:private svf-nepers 20)
(def ^:private svf-max-warm 2)
(def ^:private svf-kept 48)

(defn- fnt-at [x] (with-meta (fn [] x) {:fnt true}))
(defn- svf-g [r fc] (Math/tan (/ (* Math/PI (min (* 0.49 r) (max 1 fc))) r)))
(defn- svf-k [q] (/ 1 (max 0.01 q)))
(defn- svf-decay [g k]
  (if (< k 2)
    (* 0.5 (Math/log (/ (+ 1 (* g k) (* g g)) (+ (- 1 (* g k)) (* g g)))))
    (let [p (/ (+ (- k) (Math/sqrt (- (* k k) 4))) 2)]
      (- (Math/log (Math/abs (/ (+ 1 (* g p)) (- 1 (* g p)))))))))

(defn- svf-run [high? xs gs ks from to dir st out]
  (loop [i from
         ic1 (aget st 0)
         ic2 (aget st 1)]
    (if (== i to)
      (do (aset st 0 ic1) (aset st 1 ic2))
      (let [g (aget gs i)
            k (aget ks i)
            v0 (aget xs i)
            a1 (/ 1 (+ 1 (* g (+ g k))))
            a2 (* g a1)
            a3 (* g a2)
            v3 (- v0 ic2)
            v1 (+ (* a1 ic1) (* a2 v3))
            v2 (+ ic2 (* a2 ic1) (* a3 v3))]
        (when out (aset out i (if high? (- v0 (* k v1) v2) v2)))
        (recur (+ i dir) (- (* 2 v1) ic1) (- (* 2 v2) ic2))))))

(defn- svf [mode cutoff q input]
  (let [r @rate
        b (Math/round (* r svf-block))
        cap (Math/round (* r svf-max-warm))
        high? (= mode :high)
        const? (not (or (fn? cutoff) (fn? q)))
        g0 (when const? (svf-g r cutoff))
        k0 (when const? (svf-k q))
        d0 (when const? (svf-decay g0 k0))
        sample! (fn [xs gs ks i x]
                  (let [f (fnt-at x)]
                    (aset xs i (input f))
                    (aset gs i (if const? g0 (svf-g r (value cutoff f))))
                    (aset ks i (if const? k0 (svf-k (value q f))))))
        blocks (js/Map.)
        wx (js/Float64Array. cap)
        wg (js/Float64Array. cap)
        wk (js/Float64Array. cap)
        st (js/Float64Array. 2)
        warm! (fn [start]
                (loop [i 0
                       acc 0]
                  (let [x (- start i 1)]
                    (if (or (>= acc svf-nepers) (>= i cap) (and (>= start 0) (neg? x)))
                      i
                      (let [j (Math/floor (/ x b))
                            o (- x (* j b))]
                        (if-let [prev (.get blocks j)]
                          (do (aset wx i (aget (.-xs prev) o))
                              (aset wg i (aget (.-gs prev) o))
                              (aset wk i (aget (.-ks prev) o)))
                          (sample! wx wg wk i x))
                        (recur (inc i) (+ acc (or d0 (svf-decay (aget wg i) (aget wk i))))))))))
        compute! (fn [j]
                   (let [start (* j b)
                         xs (js/Float64Array. b)
                         gs (js/Float64Array. b)
                         ks (js/Float64Array. b)
                         out (js/Float64Array. b)]
                     (dotimes [i b] (sample! xs gs ks i (+ start i)))
                     (let [w (warm! start)]
                       (.fill st 0)
                       (svf-run high? wx wg wk (dec w) -1 -1 st nil)
                       (svf-run high? xs gs ks 0 b 1 st out))
                     (let [block #js {:xs xs :gs gs :ks ks :out out}]
                       (.set blocks j block)
                       (when (> (.-size blocks) svf-kept)
                         (.delete blocks (.-value (.next (.keys blocks)))))
                       block)))]
    (fn [fnt]
      (let [t (Math/floor (unwrap fnt))
            j (Math/floor (/ t b))
            block (or (.get blocks j) (compute! j))]
        (aget (.-out block) (- t (* j b)))))))

#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defsig lpf
  ([cutoff q input] (svf :low cutoff q input))
  ([cutoff input] (lpf cutoff 0.7071 input)))

#_{:clj-kondo/ignore [:clojure-lsp/unused-public-var]}
(defsig hpf
  ([cutoff q input] (svf :high cutoff q input))
  ([cutoff input] (hpf cutoff 0.7071 input)))

