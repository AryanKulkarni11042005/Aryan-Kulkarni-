export interface Experience {
  period: string;
  company: string;
  role: string;
  summary: string;
  details: string[];
  stack: string[];
}

export type ProjectStatus = "Complete" | "Released" | "In Development" | "In Progress";

/** Which header visual a project card renders (see components/anim). */
export type ProjectVisual =
  | "token-stream"
  | "forecast-line"
  | "vector-match"
  | "agent-graph"
  | "mlp-pass"
  | "fit-line"
  | "evidence";

export interface ProjectLink {
  kind: "github" | "live" | "download";
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  tagline: string;
  bullets: string[];
  stack: string[];
  status: ProjectStatus;
  links: ProjectLink[];
  visual?: ProjectVisual;
  featured?: boolean;
  note?: string;
}

export interface Profile {
  name: string;
  roles: string[];
  location: string;
  coordinates: string;
  tagline: string;
  bio: string[];
  experience: Experience[];
  projects: Project[];
  learning: string[];
  skills: string[];
  contact: { email: string; github: string; linkedin: string };
}

/**
 * Bundled copy of the portfolio data. The same data is served by the
 * backend at GET /api/profile — see useProfile(), which prefers the API
 * and falls back to this snapshot so the site renders instantly and
 * works even when the API is unreachable.
 */
export const profile: Profile = {
  name: "Aryan Kulkarni",
  roles: ["AI Engineer", "ML from scratch"],
  location: "Mumbai, India",
  coordinates: "19.0760° N, 72.8777° E",
  tagline:
    "Building AI systems from first principles, from transformers and autograd engines to production ML pipelines.",
  bio: [
    "I'm a Computer Engineering student who enjoys building systems.",
    "From backend APIs and databases to machine learning models and cloud deployments, I enjoy understanding how things work under the hood.",
    "Currently focused on AI engineering: training models from scratch, making inference faster and smaller, and shipping ML systems to production.",
  ],
  experience: [
    {
      period: "March 2025 — September 2026",
      company: "Vest-Fundora",
      role: "Software Engineer (Founding Member)",
      summary:
        "Founding engineer on Fundora's platform, owning relational data modelling and backend services across the startup, investor, and onboarding modules.",
      details: [
        "Design and maintain PostgreSQL schemas, writing and optimising SQL across authentication, verification, and profile workflows.",
        "Built the Pitch Deck Analyzer and AI Fundraising Coach — two AI tools integrating LLM workflows and data pipelines for automated pitch feedback and fundraising guidance.",
        "Drove requirements gathering and end-to-end schema design for the Blogs feature, from data modelling through UI integration.",
        "Built secure RESTful APIs across authentication, profile, and verification flows, working with cross-functional stakeholders to turn business requirements into data solutions.",
      ],
      stack: ["PostgreSQL", "SQL", "REST APIs", "LLM Workflows", "Git"],
    },
    {
      period: "2025",
      company: "Dreamventz",
      role: "Web Developer Intern",
      summary: "Worked on a MERN-based event management platform.",
      details: [
        "Contributed to Razorpay integration, booking workflows, and frontend–backend functionality.",
      ],
      stack: ["MongoDB", "Express.js", "React", "Node.js", "Razorpay"],
    },
  ],
  projects: [
    {
      slug: "tinygpt",
      title: "TinyGPT",
      subtitle: "GPT from scratch + inference optimization",
      tagline:
        "A 12.3M-parameter decoder-only transformer written from scratch in PyTorch, trained on TinyStories, then made faster and smaller.",
      bullets: [
        "6 layers, 6 heads, d_model 384, context 256, custom byte-level BPE tokenizer (vocab 4096); trained ~200M tokens on an RTX 3050 4GB laptop GPU in ~2.5 h. Val loss 1.59, perplexity ~4.9.",
        "KV cache: ~3.1× faster generation on CPU (42 → 130 tok/s), ~1.2× on GPU.",
        "Per-channel INT8 weight quantization: weights 49 MB → 17.5 MB (2.8× smaller), perplexity unchanged (5.062 → 5.063), 99.4% top-1 token agreement with FP32.",
      ],
      stack: ["PyTorch", "Transformers (from scratch)", "BPE", "KV Cache", "INT8 Quantization"],
      status: "Complete",
      links: [
        { kind: "github", label: "GitHub", href: "https://github.com/AryanKulkarni11042005/TinyGPT" },
      ],
      visual: "token-stream",
      featured: true,
    },
    {
      slug: "energy-demand-forecasting",
      title: "Energy Demand Forecasting",
      subtitle: "Production MLOps pipeline",
      tagline:
        "Next-day electricity demand forecasting for 52 US balancing authorities from EIA API v2 data, with a full 13-phase MLOps lifecycle.",
      bullets: [
        "Per-tier LightGBM models (Large/Medium/Small regions) beat the EIA's own day-ahead forecast overall: WMAPE 3.87% vs 4.52%, SMAPE 4.60% vs 7.78%, R² 0.997.",
        "Beats the naive persistence baseline in 44 of 52 regions; automatic fallback to naive for anomalous regions.",
        "Optuna HPO with walk-forward time-series CV, MLflow tracking + model registry (champion/candidate aliases), Airflow orchestration, FastAPI serving + dashboard, drift monitoring, 105 offline tests.",
      ],
      stack: ["Python", "LightGBM", "Optuna", "MLflow", "Airflow", "FastAPI", "Docker"],
      status: "Complete",
      links: [
        {
          kind: "github",
          label: "GitHub",
          href: "https://github.com/AryanKulkarni11042005/Energy-Demand-Forecasting-Scalable-ML",
        },
        {
          kind: "live",
          label: "Live demo",
          href: "https://energy-demand-forecasting-scalable-ml.onrender.com",
        },
      ],
      visual: "forecast-line",
      featured: true,
    },
    {
      slug: "resumedb",
      title: "ResumeDB",
      subtitle: "Offline semantic resume search (desktop app in Rust)",
      tagline:
        "A free cross-platform desktop app (macOS, Windows, Linux) that stores resumes with metadata and finds the best one for a job, fully offline.",
      bullets: [
        "Search ranks resumes with TF-IDF + GloVe word embeddings and cosine similarity, so \"developer\" matches \"engineer\". No internet or API keys needed.",
        "Native GUI in Rust; installers (.dmg, .exe, .deb, AppImage) built automatically by GitHub Actions on version tags.",
        "Evolved from an earlier C++ CLI version that used cloud embeddings and ran in Docker on GCP.",
      ],
      stack: ["Rust", "TF-IDF", "GloVe", "Cosine Similarity", "GitHub Actions"],
      status: "Released",
      links: [
        { kind: "github", label: "GitHub", href: "https://github.com/AryanKulkarni11042005/ResumeDB" },
        {
          kind: "download",
          label: "Download app",
          href: "https://github.com/AryanKulkarni11042005/ResumeDB/releases",
        },
        {
          kind: "github",
          label: "C++ version",
          href: "https://github.com/AryanKulkarni11042005/ResumeDB-with-CPP",
        },
      ],
      visual: "vector-match",
      featured: true,
    },
    {
      slug: "startup-advisor-agent",
      title: "Startup Advisor Agent",
      subtitle: "Agentic RAG advisor for startups and deals",
      tagline:
        "An agentic AI advisor for startups and deals: retrieves from a curated knowledge corpus and reasons over it to give grounded advice.",
      bullets: [
        "Multi-step agent built with LangGraph + LangChain, using Gemini / Groq-hosted LLMs.",
        "Retrieval over a curated corpus stored in Postgres + pgvector; Redis for caching/state; FastAPI backend.",
      ],
      stack: ["LangGraph", "LangChain", "RAG", "pgvector", "PostgreSQL", "Redis", "FastAPI"],
      status: "In Development",
      links: [
        {
          kind: "github",
          label: "GitHub",
          href: "https://github.com/AryanKulkarni11042005/Deal-Advisor-Agent",
        },
      ],
      visual: "agent-graph",
    },
    {
      slug: "micrograd-cpp",
      title: "MicroGrad C++",
      subtitle: "Autograd engine from scratch",
      tagline:
        "A scalar autograd engine and neural-net library in modern C++, inspired by Karpathy's micrograd.",
      bullets: [
        "Value nodes connected with shared_ptr form a computation graph; backward pass uses topological sort and per-op _backward closures (chain rule).",
        "Supports add, multiply, power, exp and tanh; builds Neuron → Layer → MLP on top.",
        "Trains an MLP(3 → 4 → 4 → 1) with gradient descent: forward pass, zero-grad, backward, update.",
      ],
      stack: ["C++17/20", "Autograd", "Backpropagation", "Neural Networks"],
      status: "Complete",
      links: [
        {
          kind: "github",
          label: "GitHub",
          href: "https://github.com/AryanKulkarni11042005/micrograd-in-cpp",
        },
      ],
      visual: "mlp-pass",
    },
    {
      slug: "linear-regression-cpp",
      title: "Linear Regression in C++",
      subtitle: "From scratch, no libraries",
      tagline:
        "Linear regression trained with gradient descent on a hand-written C++ matrix library (no Eigen, no BLAS).",
      bullets: [
        "Implemented matrix multiply, transpose, MSE and the gradient (2/n)·Xᵀe from first principles.",
        "Feature standardization raised the max stable learning rate from ~0.0084 to ~1.0 (≈120×) with the same final fit (MSE 0.098), then converted the weights back to original units.",
      ],
      stack: ["C++", "Gradient Descent", "Linear Algebra"],
      status: "Complete",
      links: [
        {
          kind: "github",
          label: "GitHub",
          href: "https://github.com/AryanKulkarni11042005/Linear-Regression-in-CPP",
        },
      ],
      visual: "fit-line",
    },
    {
      slug: "hallucination-detection",
      title: "Hallucination Detection",
      subtitle: "Evidence-grounded hallucination detection in LLMs",
      tagline:
        "A trustworthy AI system that checks LLM outputs against retrieved evidence instead of taking them at face value.",
      bullets: [
        "Extracts factual claims from LLM output and retrieves supporting evidence for each one.",
        "Assigns a confidence score per claim, aimed at reducing hallucinations through evidence-grounded validation.",
      ],
      stack: ["Python", "LLMs", "Retrieval", "NLP"],
      status: "In Progress",
      links: [
        {
          kind: "github",
          label: "GitHub",
          href: "https://github.com/Siddharth-AIML/LLM-Hallucination-detection-system",
        },
      ],
      visual: "evidence",
      note: "Final-year team project.",
    },
  ],
  learning: [
    "Docker",
    "AWS",
    "Cloud Infrastructure",
    "System Design",
    "DevOps Practices",
    "AI Engineering",
  ],
  skills: ["AI", "ML", "Deep Learning", "Python", "C++", "Rust"],
  contact: {
    email: "aryankulkarni1104@gmail.com",
    github: "https://github.com/AryanKulkarni11042005",
    linkedin: "https://linkedin.com/in/aryan-kulkarni-a24a182b9",
  },
};
