import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import type { TerminalLine } from "../data/profile";

const TONE: Record<TerminalLine["kind"], string> = {
  prompt: "text-ink",
  out: "text-muted",
  accent: "text-accent",
  muted: "text-muted/60",
};

/**
 * A scripted CLI session for projects with no UI to screenshot.
 * Lines reveal one at a time once the block scrolls into view; users who
 * prefer reduced motion get the finished transcript immediately.
 */
export function ProjectTerminal({
  lines,
  title,
}: {
  lines: TerminalLine[];
  title: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setShown(lines.length);
      return;
    }
    let i = 0;
    const tick = () => {
      i += 1;
      setShown(i);
      if (i < lines.length) {
        // Pause a beat longer after a typed command than after output.
        const delay = lines[i - 1].kind === "prompt" ? 260 : 90;
        timer = window.setTimeout(tick, delay);
      }
    };
    let timer = window.setTimeout(tick, 260);
    return () => window.clearTimeout(timer);
  }, [inView, reduced, lines]);

  const done = shown >= lines.length;

  return (
    <div ref={ref} className="overflow-hidden border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          {title} — session
        </span>
        <span aria-hidden className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
        </span>
      </div>

      <div className="min-h-[22rem] bg-bg p-5 font-mono text-[13px] leading-[1.85] md:min-h-[26rem]">
        {lines.slice(0, shown).map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.18 }}
            className={TONE[line.kind]}
          >
            {line.kind === "prompt" && (
              <span className="mr-2 select-none text-accent">$</span>
            )}
            {line.text || " "}
          </motion.div>
        ))}

        {!done && (
          <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-accent" />
        )}
      </div>
    </div>
  );
}
