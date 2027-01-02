(ns mug.track.stdlib
  (:refer-clojure :exclude [seq delay mod bit-and bit-or bit-xor])
  (:require [mug.track.stdlibm])
  (:require-macros [mug.track.stdlibm :refer [defsig]]))

(defsig ^:private seconds []
  "return f32(time) / RATE;")
(def norm (seconds))

(defsig ^:private sample ^int []
  "return time;")
(def index (sample))

(defsig ^:private add-real [a b] "return a + b;")
(defsig ^:private mul-real [a b] "return a * b;")
(defsig ^:private mod-real [a b] "return a - b * floor(a / b);")
(defsig ^:private add-whole ^int [^int a ^int b] "return a + b;")
(defsig ^:private mul-whole ^int [^int a ^int b] "return a * b;")
(defsig ^:private mod-whole ^int [^int a ^int b] "return floorMod(a, b);")
(defsig ^:private and-whole ^int [^int a ^int b] "return a & b;")
(defsig ^:private or-whole ^int [^int a ^int b] "return a | b;")
(defsig ^:private xor-whole ^int [^int a ^int b] "return a ^ b;")
(defsig ^:private shr-whole ^int [^int a ^int b] "return a >> (u32(b) & 31u);")
(defsig ^:private shl-whole ^int [^int a ^int b] "return a << (u32(b) & 31u);")

(defn- whole? [x]
  (if (number? x)
    (== x (cljs.core/bit-or x 0))
    (= "i32" (:returns (:spec x)))))

(defn- combine [numbers wholes reals opts]
  (if (every? number? opts)
    (apply numbers opts)
    (let [pair (fn [[a b :as both]]
                 (cond (= 1 (count both)) a
                       (and (number? a) (number? b)) (numbers a b)
                       (and (whole? a) (whole? b)) (wholes a b)
                       :else (reals a b)))]
      (ffirst (drop-while next (iterate #(map pair (partition-all 2 %)) opts))))))

(defsig add [& opts] (combine + add-whole add-real opts))
(defsig mul [& opts] (combine * mul-whole mul-real opts))
(defsig mod [x n] (combine cljs.core/mod mod-whole mod-real [x n]))
(defsig bit-and [& opts] (combine cljs.core/bit-and and-whole and-whole opts))
(defsig bit-or [& opts] (combine cljs.core/bit-or or-whole or-whole opts))
(defsig bit-xor [& opts] (combine cljs.core/bit-xor xor-whole xor-whole opts))
(defsig shr [x n] (combine bit-shift-right shr-whole shr-whole [x n]))
(defsig shl [x n] (combine bit-shift-left shl-whole shl-whole [x n]))

(defsig gain
  ([value level] (mul level value))
  ([level] #(gain % level)))

(defsig byte->signal [x]
  (add (mul (mod x 256) (/ 1 128)) -1))

(defn midi [n] (* 440 (Math/pow 2 (/ (- n 69) 12))))

(defn step [bpm division] (/ 240 bpm division))

(defsig ^:private steady-phase [freq]
  "let cycles = f32((u32(time) + voice.lead) * cyclesPerSample(freq)) * INV_2_32;
   return fract(cycles + voice.leadFraction * freq / RATE);")

(defsig ^:private running-phase ^uint [freq] {:linear [^uint p] :from-start true}
  "let now = p;
   p += cyclesPerSample(freq);
   return now;")

(defsig ^:private cycle-of [^uint p]
  "return f32(p) * INV_2_32;")

(defsig phase [freq]
  (if (number? freq) (steady-phase freq) (cycle-of (running-phase freq))))

(defsig ^:private sine-wave [phase shift]
  "return sin(TAU * fract(phase + shift / TAU));")
(defsig sine
  ([freq shift] (sine-wave (phase freq) shift))
  ([freq] (sine freq 0)))

(defsig ^:private saw-wave [phase shift]
  "return 2.0 * fract(phase + shift / TAU + 0.5) - 1.0;")
(defsig saw
  ([freq shift] (saw-wave (phase freq) shift))
  ([freq] (saw freq 0)))

(defsig ^:private pulse-wave [phase width shift]
  "return select(-1.0, 1.0, fract(phase + shift / TAU) < width);")
(defsig pulse
  ([freq width shift] (pulse-wave (phase freq) width shift))
  ([freq width] (pulse freq width 0)))

(defsig square
  ([freq shift] (pulse freq 0.5 shift))
  ([freq] (square freq 0)))

(defsig ^:private triangle-wave [phase shift]
  "return 1.0 - 4.0 * abs(fract(phase + shift / TAU + 0.25) - 0.5);")
(defsig triangle
  ([freq shift] (triangle-wave (phase freq) shift))
  ([freq] (triangle freq 0)))

(defsig ^:private noise-wave [^int seed]
  "return f32(pcgHash(u32(time) ^ pcgHash(u32(seed)))) / 2147483648.0 - 1.0;")
(defsig noise
  ([seed] (noise-wave seed))
  ([] (noise 0)))

(defsig ^:private tanh-wave [drive x]
  "return tanh(clamp(drive * x, -15.0, 15.0));")
(defsig tanh
  ([drive input] (tanh-wave drive input))
  ([input] (tanh 1 input)))

(defsig ^:private svf [cutoff q x high] {:linear [band low]}
  "let k = 1.0 / max(0.01, q);
   let g = tan(PI * min(0.49 * RATE, max(1.0, cutoff)) / RATE);
   let b = (band + g * (x - low)) / (1.0 + g * (g + k));
   let l = low + g * b;
   band = 2.0 * b - band;
   low = 2.0 * l - low;
   return select(l, x - k * b - l, high > 0.5);")
(defsig lpf
  ([cutoff q input] (svf cutoff q input 0))
  ([cutoff input] (lpf cutoff 0.7071 input)))
(defsig hpf
  ([cutoff q input] (svf cutoff q input 1))
  ([cutoff input] (hpf cutoff 0.7071 input)))

(defsig delay [time x]
  "return past_x(round(time * RATE) / RATE);")

(defn stereo [left right] [left right])

(defn mono [signal]
  (if (vector? signal)
    (mul 0.5 (apply add signal))
    signal))

(defsig ^:private pan-left [x position]
  "return x * cos((position + 1.0) * QUARTER_PI);")
(defsig ^:private pan-right [x position]
  "return x * sin((position + 1.0) * QUARTER_PI);")
(defn pan [signal position]
  (let [[left right] (if (vector? signal) signal [signal signal])]
    [(pan-left left position) (pan-right right position)]))

(defn- grid [len pattern]
  (keep-indexed (fn [i x] (when (some? x) [(* i len) x])) pattern))

(defsig ^:private gate-wave [^events gate]
  "let latest = latestEvent(gate);
   return select(0.0, 1.0, latest >= 0 && eventLength(gate, latest, latest) < eventValue(gate, latest));")
(defn- gate-of [events]
  (merge (gate-wave events) events))
(defn gate
  ([notes] (gate-of {:events (mapv (fn [[onset len]] [onset len]) (sort-by first notes))}))
  ([len pattern width]
   (gate-of {:events (vec (for [[onset on] (grid len pattern) :when (and on (not= 0 on))]
                            [onset (* width len)]))
             :period (* len (count pattern))}))
  ([len pattern] (gate len pattern 0.5)))

(defsig since [^events gate]
  "let latest = latestEvent(gate);
   if (latest < 0) { return LONG_AGO; }
   return eventLength(gate, latest, latest);")

(defsig adsr [a d s r ^events gate] {:store true}
  "return envelope(gate, a, d, s, r);")

(defsig ^:private stepped [^events points]
  "let latest = latestEvent(points);
   if (latest < 0) { return 0.0; }
   return eventValue(points, latest);")
(defn level [notes]
  (stepped {:events (mapv (fn [[onset _ _ velocity]] [onset (if (some? velocity) velocity 1)]) (sort-by first notes))}))

(defsig ^:private sloped [^events points]
  "let latest = latestEvent(points);
   if (latest < 0) { return eventValue(points, 0); }
   if (latest == i32(tab[points]) - 1) { return eventValue(points, latest); }
   let since = samplesSince(points, latest);
   let length = since - samplesSince(points, latest + 1);
   return mix(eventValue(points, latest), eventValue(points, latest + 1), since / length);")
(defn curve [points]
  (when (empty? points)
    (throw (ex-info "curve: needs at least one point" {})))
  (sloped {:events (vec (sort-by first points))}))

(defsig ^:private played [^notes line]
  "return line;")
(defn- play [notes osc args]
  (let [notes (mapv (fn [[onset freq]] {:onset onset :freq freq :signal (when (pos? freq) (apply osc freq args))})
                    (:notes notes))
        side (fn [i] (mapv #(update % :signal (fn [signal] (if (vector? signal) (nth signal i) signal))) notes))]
    (if (some (comp vector? :signal) notes) [(side 0) (side 1)] notes)))
(defn seq [notes-or-len & args]
  (let [grid? (number? notes-or-len)
        [pattern osc & args] (if grid? args (cons nil args))
        line (if grid?
               {:notes (grid notes-or-len pattern) :period (* notes-or-len (count pattern))}
               {:notes (map (fn [[onset _ pitch]] [onset (midi pitch)]) (sort-by first notes-or-len))})
        notes (play line osc args)
        wave #(played (assoc line :notes %))]
    (if (vector? (first notes)) (mapv wave notes) (wave notes))))

(defn- line-end [line]
  (let [[onset len] (peek line)]
    (if onset (+ onset len) js/-Infinity)))
(defn voices [notes n]
  (reduce (fn [lines note]
            (update lines (apply min-key #(line-end (lines %)) (range n)) conj note))
          (vec (repeat n []))
          (sort-by first notes)))
