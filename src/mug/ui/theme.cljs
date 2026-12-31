(ns mug.ui.theme)

(def gap "8px")

(def css "
@import url('https://cdn.jsdelivr.net/npm/@fontsource-variable/jetbrains-mono@5/index.css');
@import url('https://cdn.jsdelivr.net/npm/@fontsource/space-grotesk@5/700.css');

:root {
  --ink: #0b0910;
  --panel: #14111b;
  --raised: #1c1825;
  --line: rgba(255, 255, 255, 0.07);
  --text: #ddd7e8;
  --dim: #8a8499;
  --hot: #cd4071;
  --warm: #fd9567;
  --grad: linear-gradient(135deg, #721f81, #cd4071 55%, #fd9567);
}

body { background: var(--ink); }

.mug {
  height: 100vh;
  height: 100dvh;
  padding: 8px;
  gap: 8px;
  color: var(--text);
  font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
  background:
    radial-gradient(1100px 600px at 0% 0%, rgba(114, 31, 129, 0.22), transparent 60%),
    radial-gradient(900px 520px at 100% 100%, rgba(241, 96, 93, 0.12), transparent 60%),
    var(--ink);
}

.mug-panel {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 14px;
  box-shadow: 0 12px 32px -14px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.03);
}

.mug-side { width: 55%; }

.mug-scroll { scrollbar-width: thin; scrollbar-color: rgba(255, 255, 255, 0.12) transparent; }

.mug-logo {
  font-family: 'Space Grotesk', sans-serif;
  font-weight: 700;
  font-size: 2.25rem;
  letter-spacing: -0.04em;
  line-height: 1;
  position: relative;
  background: linear-gradient(90deg, #721f81, #cd4071, #fd9567, #fec98d, #fd9567, #cd4071, #721f81) 0 0 / 200% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: mug-flow 10s linear infinite;
  transition: filter 0.6s;
}

.mug-logo::after {
  content: attr(data-text);
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(90deg, #fec98d, #fcfdbf);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  mix-blend-mode: screen;
  opacity: 0;
}

.mug-logo.mug-live {
  animation-duration: 2.5s;
  filter: drop-shadow(0 0 14px rgba(205, 64, 113, 0.6));
}

.mug-logo.mug-live::after { animation: mug-glitch 3.2s steps(1) infinite; }

@keyframes mug-flow { to { background-position: 200% 0; } }

@keyframes mug-glitch {
  0%, 86%, 100% { opacity: 0; transform: none; clip-path: none; }
  88% { opacity: 0.85; transform: translate(-3px, 1px); clip-path: inset(0 0 55% 0); }
  91% { opacity: 0.85; transform: translate(3px, -1px); clip-path: inset(45% 0 0 0); }
  94% { opacity: 0; transform: none; clip-path: none; }
}

.mug-tagline {
  font-size: 0.625rem;
  line-height: 1.45;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: pre;
  color: var(--dim);
}

.mug-tagline span:first-child { color: var(--warm); }

.mug-brand { position: relative; gap: 0.75rem; }

.mug-side .mug-brand {
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 0.375rem;
}

.mug-side .mug-brand .mug-dot { position: absolute; top: 1rem; right: 1rem; }

.mug-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
  transition: background 0.3s, box-shadow 0.3s;
}

.mug-dot.mug-live {
  background: var(--warm);
  box-shadow: 0 0 12px 2px rgba(253, 149, 103, 0.7);
  animation: mug-blink 1.6s ease-in-out infinite;
}

@keyframes mug-blink { 50% { opacity: 0.45; } }

.mug-label {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.5rem;
  font-size: 0.6875rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--dim);
}

.mug-value {
  color: var(--text);
  letter-spacing: 0;
  text-transform: none;
  font-variant-numeric: tabular-nums;
}

.mug-divider { height: 1px; margin: 0 1rem; background: var(--line); }

.mug-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  height: 2.75rem;
  padding: 0 1rem;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  background: linear-gradient(180deg, #1f1a29, #15111c);
  color: var(--text);
  font: inherit;
  font-size: 0.875rem;
  cursor: pointer;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);
  transition: transform 0.12s, border-color 0.3s, box-shadow 0.3s, color 0.3s;
}

.mug-btn:hover {
  color: #fff;
  border-color: rgba(205, 64, 113, 0.5);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 0 18px -6px rgba(205, 64, 113, 0.7);
}

.mug-btn:hover svg { filter: drop-shadow(0 0 5px rgba(253, 149, 103, 0.8)); }
.mug-btn:active { transform: scale(0.97); }
.mug-btn:disabled { cursor: default; opacity: 0.6; }
.mug-btn:focus-visible, .mug-field:focus-visible, .mug-range:focus-visible, .mug-switch:focus-visible {
  outline: 2px solid var(--warm);
  outline-offset: 2px;
}

@property --mug-angle {
  syntax: '<angle>';
  initial-value: 0deg;
  inherits: false;
}

.mug-play, .mug-play:hover {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border: 1px solid transparent;
  border-radius: 12px;
  background:
    linear-gradient(180deg, #1d1726, #120e18) padding-box,
    conic-gradient(from var(--mug-angle), #721f81, #cd4071, #fd9567, #fec98d, #cd4071, #721f81) border-box;
  color: #fff;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.32em;
  text-indent: 0.32em;
  text-transform: uppercase;
  box-shadow: 0 0 22px -8px rgba(205, 64, 113, 0.7);
  transition: transform 0.12s, box-shadow 0.4s;
}

.mug-play::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    radial-gradient(120% 140% at 50% 130%, rgba(205, 64, 113, 0.55), transparent 60%),
    radial-gradient(60% 80% at 15% -20%, rgba(114, 31, 129, 0.5), transparent 70%);
  opacity: 0.55;
  transition: opacity 0.4s;
}

.mug-play::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(105deg, transparent 35%, rgba(255, 255, 255, 0.16) 50%, transparent 65%);
  transform: translateX(-120%);
}

.mug-play:hover { box-shadow: 0 0 30px -6px rgba(205, 64, 113, 0.85); }
.mug-play:hover::before { opacity: 0.85; }
.mug-play:hover::after { transform: translateX(120%); transition: transform 0.7s ease; }

.mug-play svg { filter: drop-shadow(0 0 6px rgba(253, 149, 103, 0.9)); }

.mug-play.mug-playing {
  animation: mug-spin 3s linear infinite;
  box-shadow: 0 0 34px -4px rgba(205, 64, 113, 0.9), 0 0 70px -20px rgba(253, 149, 103, 0.8);
}

.mug-play.mug-playing::before { opacity: 1; animation: mug-breathe 2.4s ease-in-out infinite; }

@keyframes mug-spin { to { --mug-angle: 360deg; } }
@keyframes mug-breathe { 50% { opacity: 0.6; } }

.mug-play .mug-stop { display: none; }
.mug-play:hover .mug-stop { display: block; }
.mug-play:hover .mug-eq { display: none; }

.mug-eq rect {
  transform-box: fill-box;
  transform-origin: bottom;
  animation: mug-eq 0.9s ease-in-out infinite;
}

.mug-eq rect:nth-child(2) { animation-delay: -0.3s; }
.mug-eq rect:nth-child(3) { animation-delay: -0.6s; }

@keyframes mug-eq {
  0%, 100% { transform: scaleY(0.3); }
  50% { transform: scaleY(1); }
}

@media (prefers-reduced-motion: reduce) {
  .mug-play.mug-playing, .mug-play.mug-playing::before, .mug-eq rect, .mug-logo, .mug-logo::after { animation: none; }
}

.mug-ok, .mug-ok:hover { color: #9be7b4; border-color: rgba(155, 231, 180, 0.4); }

.mug-range {
  -webkit-appearance: none;
  appearance: none;
  display: block;
  width: 100%;
  height: 18px;
  margin: 0.5rem 0 0;
  background: transparent;
  cursor: pointer;
}

.mug-range::-webkit-slider-runnable-track {
  height: 4px;
  border-radius: 4px;
  background:
    linear-gradient(90deg, var(--hot), var(--warm)) 0 / var(--p, 0%) 100% no-repeat,
    rgba(255, 255, 255, 0.08);
}

.mug-range::-moz-range-track { height: 4px; border-radius: 4px; background: rgba(255, 255, 255, 0.08); }
.mug-range::-moz-range-progress { height: 4px; border-radius: 4px; background: linear-gradient(90deg, var(--hot), var(--warm)); }

.mug-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 14px;
  height: 14px;
  margin-top: -5px;
  border: 0;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 0 0 4px rgba(205, 64, 113, 0.28), 0 2px 6px rgba(0, 0, 0, 0.5);
  transition: box-shadow 0.2s;
}

.mug-range::-moz-range-thumb {
  width: 14px;
  height: 14px;
  border: 0;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 0 0 4px rgba(205, 64, 113, 0.28), 0 2px 6px rgba(0, 0, 0, 0.5);
}

.mug-range:hover::-webkit-slider-thumb { box-shadow: 0 0 0 6px rgba(205, 64, 113, 0.35), 0 2px 6px rgba(0, 0, 0, 0.5); }
.mug-range:hover::-moz-range-thumb { box-shadow: 0 0 0 6px rgba(205, 64, 113, 0.35), 0 2px 6px rgba(0, 0, 0, 0.5); }

.mug-field {
  display: block;
  width: 100%;
  height: 2.25rem;
  margin-top: 0.5rem;
  padding: 0 0.75rem;
  border-radius: 8px;
  border: 1px solid var(--line);
  background: var(--ink);
  color: var(--text);
  font: inherit;
  font-size: 0.8125rem;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.mug-field:focus { outline: none; border-color: var(--hot); box-shadow: 0 0 0 3px rgba(205, 64, 113, 0.2); }

select.mug-field {
  -webkit-appearance: none;
  appearance: none;
  padding-right: 2rem;
  cursor: pointer;
  background: var(--ink) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%238a8499' stroke-width='1.5'/%3E%3C/svg%3E\") no-repeat right 0.75rem center;
}

.mug-switch {
  -webkit-appearance: none;
  appearance: none;
  position: relative;
  flex: none;
  width: 32px;
  height: 18px;
  margin: 0;
  border-radius: 9px;
  background: rgba(255, 255, 255, 0.1);
  cursor: pointer;
  transition: background 0.2s;
}

.mug-switch::after {
  content: '';
  position: absolute;
  top: 3px;
  left: 3px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #fff;
  transition: transform 0.2s;
}

.mug-switch:checked { background: var(--grad); }
.mug-switch:checked::after { transform: translateX(14px); }

.mug-clock {
  position: absolute;
  z-index: 1;
  pointer-events: none;
  padding: 2px 8px;
  border-radius: 6px;
  border: 1px solid var(--line);
  background: rgba(11, 9, 16, 0.65);
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  font-variant-numeric: tabular-nums;
  text-shadow: 0 0 8px rgba(253, 149, 103, 0.8);
}

.mug-hint {
  position: absolute;
  z-index: 1;
  pointer-events: none;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.4s;
}

.mug-error {
  padding: 0.75rem 1rem;
  border-radius: 10px;
  border: 1px solid rgba(241, 96, 93, 0.3);
  background: rgba(241, 96, 93, 0.08);
  color: #ff9a92;
  font-size: 0.75rem;
  white-space: pre-wrap;
}
")

(defn styles []
  [:style css])
