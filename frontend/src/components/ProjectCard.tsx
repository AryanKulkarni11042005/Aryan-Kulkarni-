import { motion } from "framer-motion";
import { Suspense } from "react";
import { fadeUp, viewport } from "../lib/motion";
import { VISUALS } from "./anim";
import type { Project, ProjectStatus } from "../data/profile";

const STATUS_STYLE: Record<ProjectStatus, { text: string; dot: string; live: boolean }> = {
  Complete: { text: "text-muted", dot: "bg-muted", live: false },
  Released: { text: "text-accent", dot: "bg-accent", live: false },
  "In Development": { text: "text-amber-400", dot: "bg-amber-400", live: true },
  "In Progress": { text: "text-amber-400", dot: "bg-amber-400", live: true },
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const s = STATUS_STYLE[status];
  return (
    <span
      className={`inline-flex items-center gap-2 border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.15em] ${s.text}`}
    >
      <span className="relative flex h-1.5 w-1.5" aria-hidden>
        {s.live && (
          <span className={`absolute inline-flex h-full w-full rounded-full opacity-60 motion-safe:animate-ping ${s.dot}`} />
        )}
        <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${s.dot}`} />
      </span>
      {status}
    </span>
  );
}

const LINK_ICON: Record<Project["links"][number]["kind"], string> = {
  github: "↗",
  live: "↗",
  download: "↓",
};

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const Visual = project.visual ? VISUALS[project.visual] : null;
  const headingId = `${project.slug}-title`;

  return (
    <motion.article
      id={project.slug}
      aria-labelledby={headingId}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={fadeUp}
      custom={index % 2}
      className="group flex scroll-mt-28 flex-col border border-line bg-surface transition-colors duration-500 hover:border-muted/40"
    >
      {Visual && (
        <div aria-hidden="true" className="relative h-[200px] overflow-hidden border-b border-line bg-bg md:h-[210px]">
          <Suspense fallback={null}>
            <Visual />
          </Suspense>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6 md:p-8">
        <div className="flex items-center justify-between gap-4">
          <StatusBadge status={project.status} />
          <span className="font-mono text-[10px] text-muted/60" aria-hidden>
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h2 id={headingId} className="font-display mt-6 text-[clamp(1.8rem,3.4vw,2.4rem)] leading-[1.05] tracking-tight">
          {project.title}
        </h2>
        <p className="mt-2 text-sm text-muted">{project.subtitle}</p>
        <p className="mt-5 leading-relaxed text-ink/90">{project.tagline}</p>

        <ul className="mt-5 space-y-3">
          {project.bullets.map((point) => (
            <li key={point} className="flex gap-4 text-sm leading-relaxed text-muted">
              <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-muted/50" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
          {project.stack.map((tech) => (
            <li key={tech} className="border border-line px-2.5 py-1 font-mono text-[11px] text-muted">
              {tech}
            </li>
          ))}
        </ul>

        {project.note && <p className="mt-5 text-xs text-muted/70">{project.note}</p>}

        <div className="mt-auto flex flex-wrap gap-3 pt-8">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group/link inline-flex items-center gap-2 px-4 py-2 text-sm transition-colors duration-300 ${
                link.kind === "github"
                  ? "border border-line hover:border-muted"
                  : "bg-ink text-bg hover:bg-accent hover:text-ink"
              }`}
            >
              {link.label}
              <span
                aria-hidden
                className="transition-transform duration-300 group-hover/link:-translate-y-0.5"
              >
                {LINK_ICON[link.kind]}
              </span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
