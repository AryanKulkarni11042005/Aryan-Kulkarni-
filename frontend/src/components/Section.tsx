import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { fadeUp, viewport } from "../lib/motion";

interface SectionProps {
  id: string;
  index: string;
  label: string;
  title?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function Section({
  id,
  index,
  label,
  title,
  children,
  className = "",
}: SectionProps) {
  return (
    // The anchor lives on the <section> itself so nav jumps land on the
    // section's top edge. scroll-mt offsets the fixed navbar; the vertical
    // rhythm comes from padding-bottom plus the next section's border rule,
    // so a jump never leaves a dead gap above the heading.
    <section
      id={id}
      className={`scroll-mt-20 px-6 md:scroll-mt-24 md:px-12 lg:px-20 ${className}`}
    >
      <div className="mx-auto max-w-6xl">
        <motion.header
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
          className="border-t border-line pt-8"
        >
          <div className="flex items-baseline justify-between">
            <span className="eyebrow">
              {index} / {label}
            </span>
            <span className="eyebrow hidden md:inline text-line" aria-hidden>
              AK — {index}
            </span>
          </div>
          {title && (
            <h2 className="font-display mt-8 text-[clamp(2.5rem,6vw,5rem)] leading-[1.05] tracking-tight">
              {title}
            </h2>
          )}
        </motion.header>
        {children}
      </div>
    </section>
  );
}
