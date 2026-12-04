import { clamp01, ease, useAnimationGate, useLoopClock } from "./useAnimationGate";

// Timeline (ms) of one loop through the agent.
const SEG = 700;
const FAN = 1100;
const T_RETRIEVER = SEG * 2; // 1400
const T_ANALYST = T_RETRIEVER + FAN + SEG; // 3200
const T_ADVICE = T_ANALYST + SEG; // 3900
const PERIOD = T_ADVICE + 1200; // 5100

const Y = 78;
const NODES = [
  { label: "Question", x: 46, at: 0 },
  { label: "Planner", x: 142, at: SEG },
  { label: "Retriever", sub: "pgvector", x: 240, at: T_RETRIEVER },
  { label: "Analyst", x: 338, at: T_ANALYST },
  { label: "Advice", x: 434, at: T_ADVICE },
];
const DOCS = [196, 240, 284];
const DOC_Y = 158;
const NW = 78;
const NH = 34;

/** Where the packet is at time t, or null while the retriever is fanning out. */
function packet(t: number): { x: number; y: number } | null {
  const legs: [number, number, number][] = [
    [0, NODES[0].x, NODES[1].x],
    [SEG, NODES[1].x, NODES[2].x],
    [T_RETRIEVER + FAN, NODES[2].x, NODES[3].x],
    [T_ANALYST, NODES[3].x, NODES[4].x],
  ];
  for (const [start, from, to] of legs) {
    if (t >= start && t < start + SEG) {
      return { x: from + (to - from) * ease((t - start) / SEG), y: Y };
    }
  }
  return null;
}

/** Startup Advisor: a packet moves through Planner → Retriever → Analyst → Advice. */
export default function AgentGraph() {
  const { ref, active, reduced, started } = useAnimationGate<SVGSVGElement>();
  const { t } = useLoopClock(active, PERIOD);
  const now = started ? t : -1;

  const glow = (at: number, i: number) => {
    if (reduced) return i === NODES.length - 1 ? 1 : 0.35;
    if (now < 0) return 0;
    const decay = i === NODES.length - 1 ? 1100 : 650;
    return now >= at ? clamp01(1 - (now - at) / decay) : 0;
  };

  // Retrieval fan-out: out to the docs, then back to the retriever.
  const fan = reduced ? 1 : clamp01((now - T_RETRIEVER) / FAN);
  const fanning = !reduced && now >= T_RETRIEVER && now < T_RETRIEVER + FAN;
  const docOpacity = reduced ? 1 : fanning ? Math.min(1, Math.sin(Math.PI * fan) * 2) : 0;
  const outBack = fan < 0.5 ? ease(fan * 2) : 1 - ease((fan - 0.5) * 2);
  const p = reduced ? null : now >= 0 ? packet(now) : null;

  return (
    <svg ref={ref} viewBox="0 0 480 200" className="h-full w-full" preserveAspectRatio="xMidYMid meet" fill="none">
      <text x="24" y="26" className="fill-muted/70 font-mono" fontSize="9" letterSpacing="2">
        AGENT LOOP · LANGGRAPH
      </text>

      {/* edges */}
      {NODES.slice(0, -1).map((n, i) => (
        <line key={n.label} x1={n.x + NW / 2} x2={NODES[i + 1].x - NW / 2} y1={Y} y2={Y} className="stroke-line" strokeWidth="1.5" />
      ))}
      {DOCS.map((x) => (
        <line key={x} x1={NODES[2].x} y1={Y + NH / 2} x2={x} y2={DOC_Y - 10} className="stroke-line" strokeDasharray="3 3" opacity={docOpacity} />
      ))}

      {/* document chips */}
      {DOCS.map((x, i) => (
        <g key={x} opacity={docOpacity}>
          <rect x={x - 16} y={DOC_Y - 10} width="32" height="22" rx="2" className="fill-surface stroke-muted/60" />
          <line x1={x - 9} x2={x + 9} y1={DOC_Y - 2} y2={DOC_Y - 2} className="stroke-muted/60" />
          <line x1={x - 9} x2={x + 3} y1={DOC_Y + 4} y2={DOC_Y + 4} className="stroke-muted/60" />
          {fanning && (
            <circle
              cx={NODES[2].x + (x - NODES[2].x) * outBack}
              cy={Y + NH / 2 + (DOC_Y - 10 - Y - NH / 2) * outBack}
              r="2.5"
              className="fill-accent"
              opacity={i === 1 ? 1 : 0.8}
            />
          )}
        </g>
      ))}

      {/* nodes */}
      {NODES.map((n, i) => {
        const g = glow(n.at, i);
        return (
          <g key={n.label}>
            <rect x={n.x - NW / 2 - 4} y={Y - NH / 2 - 4} width={NW + 8} height={NH + 8} rx="6" className="fill-accent" opacity={g * 0.18} />
            <rect
              x={n.x - NW / 2}
              y={Y - NH / 2}
              width={NW}
              height={NH}
              rx="3"
              className="fill-surface stroke-line"
              strokeWidth="1"
            />
            <rect x={n.x - NW / 2} y={Y - NH / 2} width={NW} height={NH} rx="3" className="stroke-accent" strokeWidth="1.2" opacity={g} />
            <text
              x={n.x}
              y={n.sub ? Y - 1 : Y + 4}
              textAnchor="middle"
              className="fill-ink font-mono"
              fontSize="10.5"
              opacity={0.65 + g * 0.35}
            >
              {n.label}
            </text>
            {n.sub && (
              <text x={n.x} y={Y + 11} textAnchor="middle" className="fill-muted font-mono" fontSize="8">
                {n.sub}
              </text>
            )}
          </g>
        );
      })}

      {/* packet */}
      {p && (
        <>
          <circle cx={p.x} cy={p.y} r="8" className="fill-accent" opacity="0.2" />
          <circle cx={p.x} cy={p.y} r="3.5" className="fill-accent" />
        </>
      )}
    </svg>
  );
}
