import { clamp01, ease, useAnimationGate, useLoopClock } from "./useAnimationGate";

const LAYERS = [3, 4, 4, 1];
const LX = [70, 190, 310, 430];
const HOP = 480;
const FWD_END = HOP * 3; // 1440
const BWD_START = FWD_END + 260; // 1700
const BWD_END = BWD_START + HOP * 3; // 3140
const PERIOD = BWD_END + 500; // 3640

// Illustrative loss curve, one value per training loop.
const LOSSES = [4.12, 2.37, 1.18, 0.54, 0.21, 0.08, 0.03];

const nodeY = (count: number, j: number) => 112 + (j - (count - 1) / 2) * 34;
const NODES = LAYERS.map((count, l) => Array.from({ length: count }, (_, j) => ({ x: LX[l], y: nodeY(count, j) })));
const EDGES = LAYERS.slice(0, -1).flatMap((_, l) =>
  NODES[l].flatMap((a, i) => NODES[l + 1].map((b, j) => ({ l, a, b, seed: l * 31 + i * 7 + j * 3 })))
);

/** Deterministic pseudo-weight in [0.25, 1] that drifts a little each loop. */
const weight = (seed: number, step: number) => 0.62 + 0.38 * Math.sin(seed * 1.93 + step * 0.9);

/** MicroGrad: forward pulses left→right, gradient pulses right→left, loss falling. */
export default function MlpPass() {
  const { ref, active, reduced, started } = useAnimationGate<SVGSVGElement>();
  const { t, cycle } = useLoopClock(active, PERIOD);
  const now = reduced || !started ? -1 : t;
  const step = reduced ? LOSSES.length - 1 : cycle % LOSSES.length;
  // Weights (and the loss) update once the backward pass has finished.
  const updated = now >= BWD_END;
  const loss = reduced ? LOSSES[LOSSES.length - 1] : LOSSES[updated ? Math.min(step + 1, LOSSES.length - 1) : step];
  const wStep = updated ? step + 1 : step;

  const fwdLayerLit = (l: number) => {
    if (reduced) return 0.5;
    if (now < 0) return 0;
    const at = l * HOP;
    return now >= at && now < BWD_START ? clamp01(1 - (now - at) / 900) * 0.7 + 0.3 : 0;
  };
  const bwdLayerLit = (l: number) => {
    if (now < 0) return 0;
    const at = BWD_START + (LAYERS.length - 1 - l) * HOP;
    return now >= at ? clamp01(1 - (now - at) / 700) : 0;
  };

  return (
    <svg ref={ref} viewBox="0 0 500 200" className="h-full w-full" preserveAspectRatio="xMidYMid meet" fill="none">
      <text x="24" y="26" className="fill-muted/70 font-mono" fontSize="9" letterSpacing="2">
        MLP(3 → 4 → 4 → 1)
      </text>
      <text x="476" y="26" textAnchor="end" className="fill-muted font-mono" fontSize="10">
        step {step + 1} · loss <tspan className="fill-ink">{loss.toFixed(2)}</tspan>
      </text>

      {EDGES.map((e, k) => {
        const w = weight(e.seed, wStep);
        return (
          <line
            key={k}
            x1={e.a.x}
            y1={e.a.y}
            x2={e.b.x}
            y2={e.b.y}
            className="stroke-muted/30"
            strokeWidth={0.4 + w * 1.4}
            style={{ transition: "stroke-width 500ms ease" }}
          />
        );
      })}

      {/* pulses travelling along the edges */}
      {now >= 0 &&
        EDGES.map((e, k) => {
          const fStart = e.l * HOP;
          const bStart = BWD_START + (LAYERS.length - 2 - e.l) * HOP;
          if (now >= fStart && now < fStart + HOP) {
            const f = ease((now - fStart) / HOP);
            return <circle key={k} cx={e.a.x + (e.b.x - e.a.x) * f} cy={e.a.y + (e.b.y - e.a.y) * f} r="2.2" className="fill-accent" />;
          }
          if (now >= bStart && now < bStart + HOP) {
            const f = ease((now - bStart) / HOP);
            return <circle key={k} cx={e.b.x + (e.a.x - e.b.x) * f} cy={e.b.y + (e.a.y - e.b.y) * f} r="2.2" className="fill-orange-400" />;
          }
          return null;
        })}

      {NODES.map((layer, l) =>
        layer.map((n, j) => {
          const f = fwdLayerLit(l);
          const b = bwdLayerLit(l);
          return (
            <g key={`${l}-${j}`}>
              <circle cx={n.x} cy={n.y} r="13" className="fill-accent" opacity={f * 0.18} />
              <circle cx={n.x} cy={n.y} r="13" className="fill-orange-400" opacity={b * 0.2} />
              <circle cx={n.x} cy={n.y} r="8" className="fill-surface stroke-line" strokeWidth="1.2" />
              <circle cx={n.x} cy={n.y} r="8" className="stroke-accent" strokeWidth="1.4" opacity={f} />
              <circle cx={n.x} cy={n.y} r="8" className="stroke-orange-400" strokeWidth="1.4" opacity={b} />
            </g>
          );
        })
      )}

      <text x="24" y="188" className="fill-accent font-mono" fontSize="9">
        → forward
      </text>
      <text x="96" y="188" className="fill-orange-400 font-mono" fontSize="9">
        ← backward
      </text>
      <text x="476" y="188" textAnchor="end" className="fill-muted/50 font-mono" fontSize="8.5">
        illustrative loss
      </text>
    </svg>
  );
}
