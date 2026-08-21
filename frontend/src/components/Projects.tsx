import { motion } from "framer-motion";
import { fadeUp, stagger, viewport } from "../lib/motion";
import { Section } from "./Section";
import { ProjectVisual } from "./ProjectVisual";
import { ProjectShots } from "./ProjectShots";
import { ProjectTerminal } from "./ProjectTerminal";
import type { Profile } from "../data/profile";

export function Projects({ profile }: { profile: Profile }) {
  return (
    <Section
      id="work"
      index="03"
      label="Selected Work"
      title="Projects"
      className="pt-16 pb-28 md:pt-20 md:pb-40"
    >
      <div className="mt-14 space-y-28 md:mt-20 md:space-y-36">
        {profile.projects.map((project, i) => {
          const reversed = i % 2 === 1;
          const metrics = project.metrics ?? [project.metric];

          return (
            <motion.article
              key={project.title}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              variants={stagger}
              className="grid items-start gap-10 md:grid-cols-12 md:gap-14"
            >
              <motion.div
                variants={fadeUp}
                className={`md:col-span-5 ${reversed ? "md:order-2 md:col-start-8" : ""}`}
              >
                <p className="eyebrow text-accent">Project {project.index}</p>
                <h3 className="font-display mt-6 text-[clamp(2.4rem,5vw,4.2rem)] leading-none tracking-tight">
                  {project.title}
                </h3>
                <p className="mt-4 text-lg text-muted">{project.subtitle}</p>
                {project.status && (
                  <p className="mt-3 inline-block border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
                    {project.status}
                  </p>
                )}
                <p className="mt-8 leading-relaxed text-muted">{project.description}</p>

                {project.highlights && (
                  <ul className="mt-6 space-y-3">
                    {project.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex gap-4 text-sm leading-relaxed text-muted"
                      >
                        <span aria-hidden className="mt-2 h-px w-4 shrink-0 bg-muted/50" />
                        {point}
                      </li>
                    ))}
                  </ul>
                )}

                <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-line pt-6">
                  {metrics.map((m) => (
                    <div key={m.label}>
                      <dt className="eyebrow">{m.label}</dt>
                      <dd className="font-display mt-2 text-2xl tracking-tight">
                        {m.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                  {project.stack.map((tech) => (
                    <li key={tech} className="font-mono text-xs text-muted/80">
                      {tech}
                    </li>
                  ))}
                </ul>

                {project.links && (
                  <div className="mt-8 flex flex-wrap gap-4">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-2 border border-line px-5 py-2.5 text-sm transition-colors duration-300 hover:border-muted"
                      >
                        {link.label}
                        <span
                          aria-hidden
                          className="text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        >
                          ↗
                        </span>
                      </a>
                    ))}
                  </div>
                )}

                {project.note && (
                  <p className="mt-5 flex gap-3 text-xs leading-relaxed text-muted/70">
                    <span aria-hidden className="text-accent">
                      &#9432;
                    </span>
                    {project.note}
                  </p>
                )}
              </motion.div>

              <motion.div
                variants={fadeUp}
                className={`md:col-span-7 ${reversed ? "md:order-1 md:col-start-1" : ""}`}
              >
                {project.shots?.length ? (
                  <ProjectShots shots={project.shots} />
                ) : project.terminal?.length ? (
                  <ProjectTerminal lines={project.terminal} title={project.title} />
                ) : (
                  <ProjectVisual index={project.index} title={project.title} />
                )}
              </motion.div>
            </motion.article>
          );
        })}
      </div>
    </Section>
  );
}
