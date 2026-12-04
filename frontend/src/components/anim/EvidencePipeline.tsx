/** Hallucination detection: LLM output → claims → evidence → confidence (static). */
export default function EvidencePipeline() {
  const box = "fill-surface stroke-line";
  return (
    <svg viewBox="0 0 500 200" className="h-full w-full" preserveAspectRatio="xMidYMid meet" fill="none">
      <text x="24" y="26" className="fill-muted/70 font-mono" fontSize="9" letterSpacing="2">
        EVIDENCE-GROUNDED VALIDATION
      </text>
      <g className="font-mono" fontSize="10">
        <rect x="24" y="56" width="112" height="92" rx="2" className={box} />
        <text x="36" y="76" className="fill-ink">LLM output</text>
        {[96, 110, 124, 138].map((y, i) => (
          <line key={y} x1="36" x2={124 - (i % 2) * 26} y1={y} y2={y} className={i === 1 ? "stroke-accent/70" : "stroke-line"} strokeWidth="4" />
        ))}

        <rect x="174" y="62" width="96" height="30" rx="2" className={box} />
        <text x="186" y="81" className="fill-ink">claim #1</text>
        <rect x="174" y="112" width="96" height="30" rx="2" className={box} />
        <text x="186" y="131" className="fill-muted">claim #2</text>

        <rect x="306" y="62" width="76" height="30" rx="2" className={box} />
        <text x="316" y="81" className="fill-muted">evidence</text>
        <rect x="306" y="112" width="76" height="30" rx="2" className={box} />
        <text x="316" y="131" className="fill-muted">evidence</text>

        <rect x="414" y="62" width="62" height="80" rx="2" className="fill-surface stroke-accent/70" />
        <text x="445" y="86" textAnchor="middle" className="fill-muted" fontSize="8.5">score</text>
        <circle cx="445" cy="106" r="5" className="fill-accent" />
        <circle cx="445" cy="124" r="5" className="fill-amber-400/80" />
      </g>
      {[77, 127].map((y) => (
        <g key={y} className="stroke-muted/50">
          <line x1="136" x2="174" y1={y < 100 ? 92 : 112} y2={y} />
          <line x1="270" x2="306" y1={y} y2={y} strokeDasharray="3 3" />
          <line x1="382" x2="414" y1={y} y2={y} />
        </g>
      ))}
      <text x="24" y="182" className="fill-muted/60 font-mono" fontSize="9">
        extract → retrieve → score
      </text>
    </svg>
  );
}
