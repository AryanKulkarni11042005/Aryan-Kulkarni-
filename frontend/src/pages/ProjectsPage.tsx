import { motion } from "framer-motion";
import { EASE, lineMask } from "../lib/motion";
import { usePageMeta } from "../lib/router";
import { ProjectCard } from "../components/ProjectCard";
import type { Profile } from "../data/profile";

export default function ProjectsPage({ profile }: { profile: Profile }) {
  usePageMeta(
    "Projects — Aryan Kulkarni, AI Engineer",
    "Projects by Aryan Kulkarni: TinyGPT, an energy demand forecasting MLOps pipeline, ResumeDB, an agentic startup advisor, and ML built from scratch in C++.",
    "/projects"
  );

  return (
    <div id="top" className="px-6 pt-32 pb-28 md:px-12 md:pt-40 md:pb-40 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <header className="border-t border-line pt-8">
          <div className="flex items-baseline justify-between">
            <span className="eyebrow">Index / Projects</span>
            <span className="eyebrow hidden text-line md:inline" aria-hidden>
              AK — {String(profile.projects.length).padStart(2, "0")}
            </span>
          </div>
          <h1 className="font-display mt-8 overflow-hidden pb-[0.06em] text-[clamp(3rem,9vw,7rem)] leading-[0.95] tracking-tight">
            <motion.span className="block" variants={lineMask} initial="hidden" animate="visible">
              Projects
            </motion.span>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
            className="mt-6 max-w-xl leading-relaxed text-muted"
          >
            Models trained from scratch, inference made faster, and ML systems taken all the way to
            production.
          </motion.p>
        </header>

        <div className="mt-14 grid gap-6 md:mt-20 md:grid-cols-2 md:gap-8">
          {profile.projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
