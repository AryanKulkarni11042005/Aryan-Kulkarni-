import { motion } from "framer-motion";
import { fadeUp, stagger, viewport } from "../lib/motion";
import { Section } from "./Section";
import type { Profile } from "../data/profile";

export function Skills({ profile }: { profile: Profile }) {
  return (
    <Section
      id="skills"
      index="05"
      label="Capabilities"
      title="What I work with"
      className="pt-16 pb-28 md:pt-20 md:pb-40"
    >
      <motion.ol
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={stagger}
        className="mt-12 grid sm:grid-cols-2 md:mt-16 md:gap-x-20 lg:grid-cols-3"
      >
        {profile.skills.map((skill, i) => (
          <motion.li
            key={skill}
            variants={fadeUp}
            className="group flex items-baseline gap-6 border-t border-line py-7"
          >
            <span className="font-mono text-xs text-muted/60">{String(i + 1).padStart(2, "0")}</span>
            <span className="font-display text-3xl tracking-tight transition-colors duration-500 group-hover:text-accent md:text-4xl">
              {skill}
            </span>
          </motion.li>
        ))}
      </motion.ol>
    </Section>
  );
}
