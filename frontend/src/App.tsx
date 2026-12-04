import { lazy, Suspense, useEffect } from "react";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { useProfile } from "./hooks/useProfile";
import { scrollToHash, useRoute } from "./lib/router";

// The projects page (and its animations) only downloads when visited.
const ProjectsPage = lazy(() => import("./pages/ProjectsPage"));

export default function App() {
  const profile = useProfile();
  const route = useRoute();

  // After a route change, land on the requested #section or the top.
  useEffect(() => {
    const id = window.requestAnimationFrame(() => scrollToHash(window.location.hash, "instant" as ScrollBehavior));
    return () => window.cancelAnimationFrame(id);
  }, [route]);

  return (
    <div className="bg-bg text-ink">
      <Nav route={route} />
      <main>
        {route === "/projects" ? (
          <Suspense fallback={<div className="min-h-svh" />}>
            <ProjectsPage profile={profile} />
          </Suspense>
        ) : (
          <Home profile={profile} />
        )}
      </main>
      <Footer />
    </div>
  );
}
