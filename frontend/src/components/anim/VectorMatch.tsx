/** ResumeDB: word vectors, where "developer" sits close to "engineer" (static). */
export default function VectorMatch() {
  const O = { x: 128, y: 168 };
  const vec = (deg: number, len: number) => ({
    x: O.x + Math.cos((deg * Math.PI) / 180) * len,
    y: O.y - Math.sin((deg * Math.PI) / 180) * len,
  });
  const dev = vec(58, 130);
  const eng = vec(44, 138);
  const chef = vec(152, 108);
  const arc = (r: number) => {
    const a = vec(44, r);
    const b = vec(58, r);
    return `M${a.x} ${a.y} A${r} ${r} 0 0 0 ${b.x} ${b.y}`;
  };

  return (
    <svg viewBox="0 0 500 200" className="h-full w-full" preserveAspectRatio="xMidYMid meet" fill="none">
      <text x="24" y="26" className="fill-muted/70 font-mono" fontSize="9" letterSpacing="2">
        GLOVE · COSINE SIMILARITY
      </text>
      <line x1="30" x2="290" y1={O.y} y2={O.y} className="stroke-line" />
      <line x1={O.x} x2={O.x} y1="40" y2="186" className="stroke-line" />

      <line x1={O.x} y1={O.y} x2={chef.x} y2={chef.y} className="stroke-muted/40" strokeWidth="1.4" />
      <line x1={O.x} y1={O.y} x2={eng.x} y2={eng.y} className="stroke-ink" strokeWidth="1.4" />
      <line x1={O.x} y1={O.y} x2={dev.x} y2={dev.y} className="stroke-accent" strokeWidth="1.6" />
      <path d={arc(56)} className="stroke-accent" strokeWidth="1" />
      <circle cx={chef.x} cy={chef.y} r="3" className="fill-muted/40" />
      <circle cx={eng.x} cy={eng.y} r="3" className="fill-ink" />
      <circle cx={dev.x} cy={dev.y} r="3.5" className="fill-accent" />

      <g className="font-mono" fontSize="10.5">
        <text x={dev.x - 8} y={dev.y - 9} textAnchor="end" className="fill-accent">"developer"</text>
        <text x={eng.x + 8} y={eng.y + 2} className="fill-ink">"engineer"</text>
        <text x={chef.x - 6} y={chef.y - 8} className="fill-muted/60">"chef"</text>
        <text x={O.x + 58} y={O.y - 22} className="fill-accent" fontSize="9">θ</text>
      </g>

      {/* query → ranked results */}
      <g className="font-mono" fontSize="9.5">
        <rect x="318" y="50" width="158" height="24" rx="2" className="stroke-line fill-surface" />
        <text x="328" y="66" className="fill-muted">query: <tspan className="fill-ink">developer</tspan></text>
        {[
          { y: 96, name: "resume_engineer.pdf", w: 130, cls: "fill-accent" },
          { y: 124, name: "resume_backend.pdf", w: 96, cls: "fill-muted/60" },
          { y: 152, name: "resume_chef.pdf", w: 30, cls: "fill-muted/30" },
        ].map((r) => (
          <g key={r.name}>
            <text x="318" y={r.y} className="fill-muted">{r.name}</text>
            <rect x="318" y={r.y + 6} width={r.w} height="3" className={r.cls} />
          </g>
        ))}
      </g>
    </svg>
  );
}
