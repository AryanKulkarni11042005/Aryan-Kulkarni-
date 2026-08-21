import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE } from "../lib/motion";
import type { ProjectShot } from "../data/profile";

/**
 * Screenshot gallery for a case study: one large frame plus thumbnails.
 * Falls back to nothing when a project has no shots yet — Projects.tsx
 * renders the schematic ProjectVisual in that case instead.
 */
export function ProjectShots({ shots }: { shots: ProjectShot[] }) {
  const [active, setActive] = useState(0);
  const shot = shots[active];

  return (
    <div>
      <figure className="overflow-hidden border border-line bg-surface">
        <div className="flex items-center justify-between border-b border-line px-5 py-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            {shot.caption}
          </span>
          <span className="font-mono text-[10px] text-muted/60">
            {String(active + 1).padStart(2, "0")} / {String(shots.length).padStart(2, "0")}
          </span>
        </div>

        <div className="relative aspect-[800/377] bg-bg">
          <AnimatePresence mode="wait">
            <motion.img
              key={shot.src}
              src={shot.src}
              alt={shot.alt}
              loading="lazy"
              decoding="async"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="absolute inset-0 h-full w-full object-contain"
            />
          </AnimatePresence>
        </div>
      </figure>

      {shots.length > 1 && (
        <div className="mt-3 flex gap-3">
          {shots.map((s, i) => (
            <button
              key={s.src}
              onClick={() => setActive(i)}
              aria-label={`View ${s.caption}`}
              aria-current={i === active}
              className={`relative aspect-[800/377] w-24 overflow-hidden border transition-colors duration-300 ${
                i === active ? "border-accent" : "border-line hover:border-muted"
              }`}
            >
              <img
                src={s.src}
                alt=""
                aria-hidden
                loading="lazy"
                decoding="async"
                className={`h-full w-full object-cover object-top transition-opacity duration-300 ${
                  i === active ? "opacity-100" : "opacity-50 hover:opacity-80"
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
