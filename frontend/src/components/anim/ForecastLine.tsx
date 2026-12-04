import { motion } from "framer-motion";
import { useAnimationGate } from "./useAnimationGate";

// Illustrative 48-hour load curve (not real EIA data): two daily peaks.
const HOURS = 48;
const load = (h: number) =>
  0.5 + 0.22 * Math.sin(((h - 10) / 24) * Math.PI * 2) + 0.07 * Math.sin(((h - 4) / 12) * Math.PI * 2);
const noise = (h: number) => 0.04 * Math.sin(h * 2.7) + 0.022 * Math.cos(h * 5.3);

const X0 = 40;
const X1 = 460;
const Y0 = 160;
const Y1 = 46;
const px = (h: number) => X0 + (h / (HOURS - 1)) * (X1 - X0);
const py = (v: number) => Y0 - v * (Y0 - Y1);
const path = (f: (h: number) => number) =>
  Array.from({ length: HOURS }, (_, h) => `${h === 0 ? "M" : "L"}${px(h).toFixed(1)} ${py(f(h)).toFixed(1)}`).join(" ");

const ACTUAL = path((h) => load(h) + noise(h));
const FORECAST = path(load);

/** Energy forecasting: actual vs forecast, drawn in once when scrolled into view. */
export default function ForecastLine() {
  const { ref, reduced, started } = useAnimationGate<SVGSVGElement>();
  const drawn = reduced || started;
  const draw = (delay: number) => ({
    initial: { pathLength: reduced ? 1 : 0 },
    animate: { pathLength: drawn ? 1 : 0 },
    transition: reduced ? { duration: 0 } : { duration: 2.2, ease: [0.16, 1, 0.3, 1] as const, delay },
  });

  return (
    <svg ref={ref} viewBox="0 0 500 200" className="h-full w-full" preserveAspectRatio="xMidYMid meet" fill="none">
      <text x="24" y="26" className="fill-muted/70 font-mono" fontSize="9" letterSpacing="2">
        DEMAND · ILLUSTRATIVE DATA
      </text>
      {[0.25, 0.5, 0.75].map((v) => (
        <line key={v} x1={X0} x2={X1} y1={py(v)} y2={py(v)} className="stroke-line" />
      ))}
      {[0, 12, 24, 36].map((h) => (
        <text key={h} x={px(h)} y="180" className="fill-muted/60 font-mono" fontSize="8.5">
          {h === 0 || h === 24 ? (h === 0 ? "day 1" : "day 2") : `${String(h % 24).padStart(2, "0")}:00`}
        </text>
      ))}
      <motion.path d={ACTUAL} className="stroke-ink" strokeWidth="1.4" {...draw(0)} />
      <motion.path d={FORECAST} className="stroke-accent" strokeWidth="1.4" strokeDasharray="4 4" {...draw(0.35)} />
      <g className="font-mono" fontSize="9">
        <line x1="318" x2="334" y1="23" y2="23" className="stroke-ink" strokeWidth="1.4" />
        <text x="338" y="26" className="fill-muted">actual</text>
        <line x1="384" x2="400" y1="23" y2="23" className="stroke-accent" strokeWidth="1.4" strokeDasharray="4 3" />
        <text x="404" y="26" className="fill-muted">forecast</text>
      </g>
    </svg>
  );
}
