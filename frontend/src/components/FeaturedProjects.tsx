import { motion } from "framer-motion";
import { fadeUp, stagger, viewport } from "../lib/motion";
import { Link } from "../lib/router";
import { Section } from "./Section";
import { StatusBadge } from "./ProjectCard";
import type { Profile } from "../data/profile";

export function FeaturedProjects({ profile }: { profile: Profile }) {
  const featured = profile.projects.filter((p) => p.featured);

  return (
    <Section
      id="work"
      index="03"
      label="Selected Work"
      title="Featured projects"
      className="pt-16 pb-28 md:pt-20 md:pb-40"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={stagger}
        className="mt-12 grid gap-px border border-line bg-line md:mt-16 md:grid-cols-3"
      >
        {featured.map((project, i) => (
          <motion.article key={project.slug} variants={fadeUp} className="group relative flex flex-col bg-bg p-6 md:p-8">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-muted/60">{String(i + 1).padStart(2, "0")}</span>
              <StatusBadge status={project.status} />
            </div>
            <h3 className="font-display mt-8 text-3xl tracking-tight">
              {/* The stretched ::after makes the whole card clickable. */}
              <Link
                href={`/projects#${project.slug}`}
                className="transition-colors duration-300 after:absolute after:inset-0 group-hover:text-accent"
              >
                {project.title}
              </Link>
            </h3>
            <p className="mt-2 text-sm text-muted">{project.subtitle}</p>
            <p className="mt-6 text-sm leading-relaxed text-muted">{project.tagline}</p>
            <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-8">
              {project.stack.slice(0, 4).map((tech) => (
                <li key={tech} className="font-mono text-[11px] text-muted/80">
                  {tech}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </motion.div>

      <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={fadeUp} className="mt-10">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-3 bg-ink px-7 py-3.5 text-sm font-medium text-bg transition-colors duration-300 hover:bg-accent hover:text-ink"
        >
          View all projects
          <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </Link>
      </motion.div>
    </Section>
  );
}
