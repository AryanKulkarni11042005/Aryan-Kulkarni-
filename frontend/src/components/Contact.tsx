import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { fadeUp, stagger, viewport } from "../lib/motion";
import { Section } from "./Section";
import type { Profile } from "../data/profile";

const SECRETS = [
  "you found it.",
  "curiosity compiles.",
  "still clicking? respect.",
  "ok, now you're just fuzzing.",
  "there is no more dot lore.",
];

interface Burst {
  id: number;
  parts: { dx: number; dy: number }[];
}

/** The accent full stop — a hidden easter egg. Click (or Enter/Space) to pop it. */
function SecretDot() {
  const [bursts, setBursts] = useState<Burst[]>([]);
  const [clicks, setClicks] = useState(0);

  const pop = () => {
    if (clicks === 0) {
      // eslint-disable-next-line no-console
      console.log("%c👋 hey, curious dev. let's build something together.", "color:#3b82f6");
    }
    setClicks((c) => c + 1);
    const parts = Array.from({ length: 12 }, (_, i) => {
      const angle = (i / 12) * Math.PI * 2 + Math.random() * 0.5;
      const dist = 34 + Math.random() * 46;
      return { dx: Math.cos(angle) * dist, dy: Math.sin(angle) * dist };
    });
    const id = Date.now() + Math.random();
    setBursts((b) => [...b, { id, parts }]);
    window.setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 900);
  };

  const secret = SECRETS[Math.min(clicks - 1, SECRETS.length - 1)];

  return (
    <span className="relative inline-block">
      <span
        role="button"
        tabIndex={0}
        aria-label="Easter egg"
        onClick={pop}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            pop();
          }
        }}
        className="inline-block cursor-pointer text-accent transition-transform duration-150 hover:scale-125 active:scale-90 focus:outline-none"
      >
        .
      </span>

      <AnimatePresence>
        {bursts.map((burst) => (
          <span
            key={burst.id}
            className="pointer-events-none absolute left-1/2 top-1/2"
            aria-hidden
          >
            {burst.parts.map((p, i) => (
              <motion.span
                key={i}
                initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                animate={{ x: p.dx, y: p.dy, opacity: 0, scale: 0.3 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="absolute h-1.5 w-1.5 rounded-full bg-accent"
              />
            ))}
          </span>
        ))}
      </AnimatePresence>

      {clicks > 0 && (
        <motion.span
          key={clicks}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute left-0 top-full mt-4 whitespace-nowrap font-mono text-xs tracking-wide text-muted"
          aria-live="polite"
        >
          {`// ${secret}`}
        </motion.span>
      )}
    </span>
  );
}

export function Contact({ profile }: { profile: Profile }) {
  const links = [
    { label: "Email", href: `mailto:${profile.contact.email}`, meta: profile.contact.email },
    { label: "GitHub", href: profile.contact.github, meta: "github.com" },
    { label: "LinkedIn", href: profile.contact.linkedin, meta: "linkedin.com" },
  ];

  return (
    <Section id="contact" index="06" label="Contact" className="pt-16 pb-28 md:pt-20 md:pb-44">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={stagger}
        className="mt-12 grid gap-12 md:mt-16 md:grid-cols-12 md:items-center md:gap-16"
      >
        <motion.h2
          variants={fadeUp}
          className="font-display text-[clamp(3rem,7vw,6.5rem)] leading-[0.95] tracking-tight md:col-span-7"
        >
          Let's build
          <br />
          something
          <br />
          interesting<SecretDot />
        </motion.h2>

        <motion.div variants={fadeUp} className="md:col-span-5">
          <ul className="grid gap-0">
            {links.map((link) => (
              <li key={link.label} className="border-t border-line last:border-b">
                <a
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-baseline justify-between py-8 pr-6 transition-colors duration-300"
                >
                  <span>
                    <span className="block text-2xl font-light tracking-tight transition-colors duration-300 group-hover:text-accent">
                      {link.label}
                    </span>
                    <span className="mt-1 block font-mono text-xs text-muted/70">
                      {link.meta}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className="text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                  >
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>
    </Section>
  );
}
