import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { Experience } from "../components/Experience";
import { FeaturedProjects } from "../components/FeaturedProjects";
import { Learning } from "../components/Learning";
import { Skills } from "../components/Skills";
import { Contact } from "../components/Contact";
import { usePageMeta } from "../lib/router";
import type { Profile } from "../data/profile";

export function Home({ profile }: { profile: Profile }) {
  usePageMeta(
    "Aryan Kulkarni — AI Engineer",
    "Aryan Kulkarni — AI Engineer. Transformers, autograd engines and production ML pipelines built from first principles in Python, C++ and Rust.",
    "/"
  );

  return (
    <>
      <Hero profile={profile} />
      <About profile={profile} />
      <Experience profile={profile} />
      <FeaturedProjects profile={profile} />
      <Learning profile={profile} />
      <Skills profile={profile} />
      <Contact profile={profile} />
    </>
  );
}
