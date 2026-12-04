import { lazy, type LazyExoticComponent } from "react";
import type { ProjectVisual } from "../../data/profile";

/**
 * Card-header visuals, one lazily loaded chunk each. Every visual is
 * decorative (its wrapper is aria-hidden), pauses when off-screen, and
 * renders a static final frame under prefers-reduced-motion.
 */
export const VISUALS: Record<ProjectVisual, LazyExoticComponent<() => JSX.Element>> = {
  "token-stream": lazy(() => import("./TokenStream")),
  "forecast-line": lazy(() => import("./ForecastLine")),
  "vector-match": lazy(() => import("./VectorMatch")),
  "agent-graph": lazy(() => import("./AgentGraph")),
  "mlp-pass": lazy(() => import("./MlpPass")),
  "fit-line": lazy(() => import("./FitLine")),
  evidence: lazy(() => import("./EvidencePipeline")),
};
