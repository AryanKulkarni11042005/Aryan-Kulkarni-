// Illustrative scatter around y = 0.72x + 0.12 with deterministic jitter.
const POINTS = Array.from({ length: 26 }, (_, i) => {
  const x = (i + 0.5) / 26;
  const y = 0.12 + 0.72 * x + 0.09 * Math.sin(i * 2.31) + 0.04 * Math.cos(i * 5.7);
  return { x, y };
});

const X0 = 50;
const X1 = 450;
const Y0 = 168;
const Y1 = 44;
const px = (x: number) => X0 + x * (X1 - X0);
const py = (y: number) => Y0 - y * (Y0 - Y1);

/** Linear regression: fitted line through a scatter (static). */
export default function FitLine() {
  return (
    <svg viewBox="0 0 500 200" className="h-full w-full" preserveAspectRatio="xMidYMid meet" fill="none">
      <text x="24" y="26" className="fill-muted/70 font-mono" fontSize="9" letterSpacing="2">
        GRADIENT DESCENT · FITTED LINE
      </text>
      <text x="476" y="26" textAnchor="end" className="fill-muted font-mono" fontSize="10">
        MSE <tspan className="fill-ink">0.098</tspan>
      </text>
      <line x1={X0} x2={X1} y1={Y0} y2={Y0} className="stroke-line" />
      <line x1={X0} x2={X0} y1={Y1 - 6} y2={Y0} className="stroke-line" />
      {POINTS.map((p, i) => {
        const fit = 0.12 + 0.72 * p.x;
        return (
          <g key={i}>
            <line x1={px(p.x)} x2={px(p.x)} y1={py(p.y)} y2={py(fit)} className="stroke-muted/25" strokeDasharray="2 2" />
            <circle cx={px(p.x)} cy={py(p.y)} r="2.6" className="fill-muted" />
          </g>
        );
      })}
      <line x1={px(0)} y1={py(0.12)} x2={px(1)} y2={py(0.84)} className="stroke-accent" strokeWidth="1.6" />
      <text x={px(1) - 4} y={py(0.84) - 10} textAnchor="end" className="fill-accent font-mono" fontSize="10">
        ŷ = Xw
      </text>
      <text x={X0} y="188" className="fill-muted/50 font-mono" fontSize="8.5">
        illustrative points · weights mapped back to original units
      </text>
    </svg>
  );
}
