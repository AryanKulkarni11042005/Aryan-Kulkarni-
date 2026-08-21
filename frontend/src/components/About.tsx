import { motion } from "framer-motion";
import { fadeUp, stagger, viewport } from "../lib/motion";
import { Section } from "./Section";
import type { Profile } from "../data/profile";

export function About({ profile }: { profile: Profile }) {
  const [lede, ...rest] = profile.bio;

  return (
    <Section id="about" index="01" label="About" className="pt-16 pb-28 md:pt-20 md:pb-40">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={stagger}
        className="mt-12 grid gap-14 md:mt-16 md:grid-cols-12"
      >
        <motion.p
          variants={fadeUp}
          className="font-display text-[clamp(1.9rem,4.2vw,3.4rem)] leading-[1.18] tracking-tight md:col-span-9"
        >
          {lede.replace("systems.", "")}
          <em className="text-accent">systems.</em>
        </motion.p>

        <motion.figure variants={fadeUp} className="md:col-span-5">
          <div className="relative overflow-hidden border border-line bg-surface">
            <img
              src="/image.png"
              alt="Aryan Kulkarni"
              width={720}
              height={860}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <figcaption className="eyebrow mt-4">
            {profile.location} · Computer Engineering
          </figcaption>
        </motion.figure>

        <motion.div
          variants={fadeUp}
          className="flex flex-col justify-center gap-8 md:col-span-6 md:col-start-7"
        >
          <p className="text-base leading-relaxed text-muted">{rest[0]}</p>
          <p className="text-base leading-relaxed text-muted">{rest[1]}</p>
        </motion.div>
      </motion.div>
    </Section>
  );
}
