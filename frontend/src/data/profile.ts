export interface Experience {
  period: string;
  company: string;
  role: string;
  summary: string;
  details: string[];
  stack: string[];
}

export interface ProjectShot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  index: string;
  title: string;
  subtitle: string;
  status?: string;
  description: string;
  highlights?: string[];
  metric: { value: string; label: string };
  metrics?: { value: string; label: string }[];
  stack: string[];
  links?: ProjectLink[];
  note?: string;
  shots?: ProjectShot[];
  terminal?: TerminalLine[];
}

export type TerminalLine =
  | { kind: "prompt"; text: string }
  | { kind: "out"; text: string }
  | { kind: "accent"; text: string }
  | { kind: "muted"; text: string };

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
  skills: Record<string, string[]>;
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
  roles: ["Backend Engineer", "AI Builder", "Cloud & DevOps Learner"],
  location: "Mumbai, India",
  coordinates: "19.0760° N, 72.8777° E",
  tagline:
    "Building intelligent systems, scalable backends, and cloud-native applications.",
  bio: [
    "I'm a Computer Engineering student who enjoys building systems.",
    "From backend APIs and databases to machine learning models and cloud deployments, I enjoy understanding how things work under the hood.",
    "Currently focused on backend engineering, AI systems, Docker, cloud infrastructure, and scalable architecture.",
  ],
  experience: [
    {
      period: "March 2025 — Present",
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
      index: "01",
      title: "TradeCast",
      subtitle: "Macro-economic trade forecasting AI",
      description:
        "An end-to-end platform that forecasts India's next-month trade deficit from monthly macroeconomic and trade data spanning 2011–2025. A CatBoost regressor — selected over Linear Regression, Random Forest, and XGBoost — drives forecasting, scenario simulation, and model explainability behind a single-page analytics interface.",
      highlights: [
        "Engineered lag, rolling-average, and macro-interaction features (usd_oil_interaction) plus regime flags for COVID-19 and geopolitical shocks to capture non-linear macro dynamics.",
        "Interactive simulator recomputes the deficit live as oil price, USD/INR, and country-level import assumptions are adjusted.",
        "Explainability view surfaces the feature contributions behind each prediction, backed by a full historical data explorer.",
        "Live market integration pulls real-time USD/INR and Brent crude prices via yfinance; backend deployed on a Google Cloud Compute Engine VM.",
      ],
      metric: { value: "1.79B", label: "RMSE" },
      metrics: [
        { value: "1.79B", label: "CatBoost RMSE" },
        { value: "2011–2025", label: "Training window" },
        { value: "4 models", label: "Benchmarked" },
      ],
      stack: [
        "FastAPI",
        "CatBoost",
        "React 19",
        "Vite",
        "Tailwind v4",
        "Recharts",
        "Zustand",
        "Pandas",
        "yfinance",
        "GCP",
      ],
      links: [
        { label: "Live site", href: "https://trade-forecasting-ml-model.vercel.app" },
        {
          label: "Source",
          href: "https://github.com/AryanKulkarni11042005/Trade-Forecasting-ML-Model",
        },
      ],
      note: "The Vercel frontend is live; the FastAPI backend runs on a GCP Compute Engine VM that is currently powered down to save cost, so live predictions may not load.",
      shots: [
        {
          src: "/projects/tradecast/dashboard.jpeg",
          alt: "TradeCast dashboard showing current and predicted trade deficit, an actual vs predicted time series, and live market rates",
          caption: "Intelligence overview — forecast, risk level, and live market feeds",
        },
        {
          src: "/projects/tradecast/simulator.jpeg",
          alt: "TradeCast scenario simulator with variable controls for oil price and USD/INR beside a six-month temporal impact projection",
          caption: "Scenario simulator — six-month impact projection",
        },
        {
          src: "/projects/tradecast/about.jpeg",
          alt: "TradeCast about page describing the inspiration and the intelligence engine behind the project",
          caption: "About — the thinking behind the build",
        },
      ],
    },
    {
      index: "02",
      title: "Hallucination Detection",
      subtitle: "Evidence-grounded hallucination detection in LLMs",
      status: "In progress — final year project",
      description:
        "A trustworthy AI system that extracts factual claims, retrieves supporting evidence, and assigns confidence scores to LLM outputs. Focused on reducing hallucinations through evidence-grounded validation.",
      metric: { value: "Claim → Evidence", label: "Validation pipeline" },
      stack: ["Python", "LLMs", "Retrieval", "NLP"],
    },
    {
      index: "03",
      title: "ResumeDB",
      subtitle: "Semantic resume search from the command line",
      description:
        "A C++17 CLI for placement season. Insert a PDF and it extracts the text, generates a semantic embedding via Hugging Face's Inference API, and stores the file alongside structured metadata — company, role, version, status. Search then works by meaning rather than filename.",
      highlights: [
        "Hand-built in-memory VectorStore with efficient insert and cosine-similarity search, persisted to disk so the index survives between runs.",
        "Embeddings generated over HTTP through libcurl against the Hugging Face Inference API, parsed with nlohmann-json.",
        "PDF text extraction shells out to Poppler's pdftotext, keeping the ingest pipeline dependency-light.",
        "Structured metadata search runs alongside semantic search, so a query can be narrowed by company, role, or version.",
      ],
      metric: { value: "C++17", label: "Language" },
      metrics: [
        { value: "C++17", label: "Built in" },
        { value: "Cosine", label: "Similarity search" },
        { value: "On-disk", label: "Persistence" },
      ],
      stack: [
        "C++17",
        "CMake",
        "libcurl",
        "nlohmann-json",
        "Poppler",
        "Hugging Face API",
      ],
      links: [
        {
          label: "Source",
          href: "https://github.com/AryanKulkarni11042005/ResumeDB-with-CPP",
        },
      ],
      terminal: [
        { kind: "prompt", text: "./build/resumedb" },
        { kind: "muted", text: "ResumeDB — semantic resume store" },
        { kind: "out", text: "" },
        { kind: "out", text: "  1. Insert Resume" },
        { kind: "out", text: "  2. Search" },
        { kind: "out", text: "  3. Exit" },
        { kind: "out", text: "" },
        { kind: "prompt", text: "1" },
        { kind: "muted", text: "path> ~/Downloads/resume_backend_v3.pdf" },
        { kind: "out", text: "extracting text ....... 3,412 chars" },
        { kind: "out", text: "embedding (HF API) .... 384 dims" },
        { kind: "accent", text: "stored  company=Fundora  role=Backend  v3" },
        { kind: "out", text: "" },
        { kind: "prompt", text: "2" },
        { kind: "muted", text: "query> distributed systems and cloud work" },
        { kind: "out", text: "" },
        { kind: "accent", text: "  0.84  resume_backend_v3.pdf   Fundora / Backend" },
        { kind: "out", text: "  0.71  resume_devops_v1.pdf     Generic / DevOps" },
        { kind: "out", text: "  0.62  resume_ml_v2.pdf         TradeCast / ML" },
        { kind: "out", text: "" },
        { kind: "muted", text: "3 results in 12ms" },
      ],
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
  skills: {
    Languages: ["Python", "C++", "JavaScript", "SQL", "Java"],
    Backend: ["Node.js", "Express.js", "FastAPI", "Flask", "REST APIs"],
    Frontend: ["React", "Vite", "Tailwind CSS"],
    Databases: ["PostgreSQL", "MongoDB"],
    "Cloud & DevOps": ["Docker", "Azure", "CI/CD", "Nginx"],
    "Machine Learning": [
      "Scikit-Learn",
      "CatBoost",
      "XGBoost",
      "Pandas",
      "NumPy",
    ],
  },
  contact: {
    email: "aryankulkarni1104@gmail.com",
    github: "https://github.com/AryanKulkarni11042005",
    linkedin: "https://linkedin.com/in/aryan-kulkarni-a24a182b9",
  },
};
