// Single source of truth for every piece of copy on the site.
// Edit here; the pages only render this data.

export const profile = {
  name: "Faiz Muhammad Muflich",
  shortName: "Faiz",
  role: "AI Engineer",
  tagline: "LLM applications, RAG, agents and evals. Python and TypeScript.",
  location: "Solo, Central Java, Indonesia (UTC+7)",
  availability: "Open to full-remote contract or fixed-term (PKWT) roles, 3 to 24 months",
  email: "faizmuh26@gmail.com",
  github: "https://github.com/chukbert",
  linkedin: "https://www.linkedin.com/in/faiz-muhammad-muflich",
  cv: "/cv-faiz-muhammad-muflich.pdf",
  siteUrl: "https://portfolio.muflichlabs.online",
  summary:
    "I build and run production LLM products end to end: retrieval grounded in real source documents, agents with tool calling and structured output, evaluation suites that gate every prompt change, and cost controls that meter every AI call. I co-founded Capaikara, an Indonesian AI product company, and I ship client systems for healthcare and community organisations on fixed-term contracts.",
};

export const stats = [
  { value: "4", label: "AI products built at Capaikara" },
  { value: "3", label: "client platforms delivered on contract" },
  { value: "48%", label: "faster inference for a Pertamina ML pipeline" },
  { value: "3x", label: "ACM-ICPC Asia Jakarta finalist" },
];

export type Status = "Live" | "Paid SaaS" | "Pre-launch" | "In development" | "Delivered" | "In maintenance";

export interface CaseStudy {
  slug: string;
  name: string;
  kind: "product" | "client";
  org: string;
  role: string;
  period: string;
  status: Status;
  oneLiner: string;
  /** Longer intro on the case study page. */
  overview: string;
  problem?: string;
  highlights: { title: string; body: string }[];
  stack: string[];
  /** Small "how it works" pipeline rendered as a diagram. */
  pipeline?: string[];
  metrics?: { value: string; label: string }[];
  images?: { src: string; alt: string; w: number; h: number }[];
  link?: { href: string; label: string };
  note?: string;
}

export const capaikara = {
  name: "Capaikara",
  role: "Co-founder & Product Engineer",
  period: "Mar 2026 to present",
  blurb:
    "An Indonesian AI product company I co-founded in 2026. I own product and engineering end to end (AI, backend, frontend, deployment) while my co-founder leads marketing.",
};

export const products: CaseStudy[] = [
  {
    slug: "paham-pajak",
    name: "Paham Pajak",
    kind: "product",
    org: "Capaikara",
    role: "Co-founder, sole engineer",
    period: "Launched 13 Mar 2026",
    status: "Live",
    oneLiner:
      "AI tax assistant for Indonesians, grounded in 2023 to 2026 tax regulations, with 10 tax calculators. Live with real users.",
    overview:
      "Paham Pajak answers everyday Indonesian tax questions in plain language and shows the exact regulation behind every answer. It pairs an AI assistant with a curated rule engine and ten tax calculators, so the numbers come from code, not from the model.",
    problem:
      "Tax rules are dense, change every year, and a confident wrong answer is costly. The system had to cite real articles, refuse to invent them, and stay cheap enough to run per message.",
    highlights: [
      {
        title: "Hybrid retrieval in one query",
        body: "pgvector embeddings and PostgreSQL full-text search fused with Reciprocal Rank Fusion in a single SQL query, with linked article and explanation chunks retrieved together.",
      },
      {
        title: "Rules first, model second",
        body: "A curated rule engine answers first. Every rule links verbatim to its source article, and playbooks are only published after scoring against a 7-point curation rubric.",
      },
      {
        title: "Citation post-check",
        body: "Each regulation the model cites is validated against the chunks that were actually retrieved, and the answer gets a grounding-confidence score.",
      },
      {
        title: "Privacy and cost controls",
        body: "PII is masked before any text reaches the model. The LLM client runs through an OpenAI-compatible endpoint with automatic failover, token budgets and per-message cost metering.",
      },
      {
        title: "Evals gate every change",
        body: "An offline harness (golden Q&A set plus regression cases per playbook) runs before any prompt or corpus change ships.",
      },
    ],
    pipeline: ["Question", "PII mask", "Rule engine", "Hybrid RAG (RRF)", "LLM", "Citation check", "Answer + sources"],
    stack: ["Next.js 16", "PostgreSQL + pgvector", "Drizzle", "Qwen (OpenAI-compatible)", "Redis", "Docker"],
    images: [
      { src: "/images/paham-pajak/konsultasi_ai.png", alt: "Paham Pajak AI assistant answering a tax question with sources", w: 1596, h: 887 },
      { src: "/images/paham-pajak/kalkulator_pajak.png", alt: "Paham Pajak tax calculator", w: 1596, h: 887 },
      { src: "/images/paham-pajak/dashboard.png", alt: "Paham Pajak dashboard", w: 1596, h: 887 },
    ],
    link: { href: "https://pahampajak.capaikara.tech", label: "Visit pahampajak.capaikara.tech" },
  },
  {
    slug: "piawai-guru",
    name: "Piawai Guru",
    kind: "product",
    org: "Capaikara",
    role: "Co-founder, sole engineer",
    period: "2026",
    status: "Paid SaaS",
    oneLiner:
      "AI curriculum assistant that drafts a teacher's full set of Kurikulum Merdeka documents, from learning outcomes to report-card text.",
    overview:
      "Indonesian teachers spend evenings writing ATP, Prota, Promes, modul ajar, assessments and report-card descriptions. Piawai Guru generates the whole chain in one flow, grounded in official regulation documents, and shows the source reference next to each output.",
    problem:
      "It is a paid product for individual teachers, so every generated document has a hard cost ceiling. The system had to stay accurate to official curriculum text while keeping model spend per teacher under a fixed budget.",
    highlights: [
      {
        title: "Cheapest model that is good enough",
        body: "Each task routes to its own provider: Gemini for one-time PDF reading, DeepSeek for chat, MiniMax for heavy generation, GPT-Image for worksheet images.",
      },
      {
        title: "Per-call USD ledger",
        body: "Every model call is written to a cost ledger, and a content-addressed cache means the same input is never paid for twice.",
      },
      {
        title: "Grounded in official documents",
        body: "Outputs are generated from regulation and curriculum PDFs indexed in ChromaDB, with source references shown to the teacher.",
      },
      {
        title: "Tested like a product, not a demo",
        body: "250+ test files across the FastAPI backend and the Next.js app.",
      },
    ],
    pipeline: ["Official PDFs", "Extract (Gemini)", "ChromaDB index", "Task router", "Generate (MiniMax / DeepSeek)", "Cost ledger", "Teacher document"],
    stack: ["FastAPI", "PostgreSQL", "ChromaDB", "Next.js 16", "Gemini", "DeepSeek", "MiniMax", "GPT-Image"],
    note: "Source code is private. Happy to walk through it on a call.",
  },
  {
    slug: "rangkai-slide",
    name: "Rangkai Slide",
    kind: "product",
    org: "Capaikara",
    role: "Co-founder, sole engineer",
    period: "2026",
    status: "Pre-launch",
    oneLiner:
      "AI slide generator: a prompt, optional source files and a visual style become ready-to-present slides drawn by an image model.",
    overview:
      "Rangkai Slide turns a prompt plus optional source files and a chosen visual style into landscape slides, each rendered by an image model, with text processing on cheaper LLMs and credit-based billing.",
    highlights: [
      {
        title: "Image-model slides",
        body: "Each slide is drawn by GPT-Image from a structured layout, so styles look designed rather than templated.",
      },
      {
        title: "Split model duties",
        body: "Gemini and DeepSeek handle extraction and outline writing, keeping the expensive image model for the final render only.",
      },
      {
        title: "Money is tested",
        body: "Credit math lives in a shared contracts package with its own test suite, and an eval step measures cost per deck before pricing changes.",
      },
    ],
    pipeline: ["Prompt + files", "Extract", "Outline (LLM)", "Layout", "Render (image model)", "Export"],
    stack: ["Bun", "TypeScript", "PocketBase", "React + Vite", "GPT-Image", "Gemini", "DeepSeek"],
    note: "Not public yet. Source code is private.",
  },
];

export const telaahIlmu = {
  name: "Telaah Ilmu",
  status: "In development" as Status,
  oneLiner: "Capaikara's newest product. Details soon.",
};

export const clients: CaseStudy[] = [
  {
    slug: "seha",
    name: "Seha+ EHR",
    kind: "client",
    org: "Seha Indonesia",
    role: "Freelance AI Engineer (contract)",
    period: "Dec 2025 to Feb 2026",
    status: "Delivered",
    oneLiner:
      "Multi-tenant EHR SaaS for Indonesian clinics with an AI clinical assistant and SATUSEHAT (FHIR R4) integration.",
    overview:
      "Seha+ is a clinic management system for general and dental clinics: registration, queue, nurse and doctor examinations, prescriptions, odontogram, medical letters and cashier. I built the platform and its AI clinical assistant, taking it from architecture to clinical UAT in about two weeks with an AI-agent development workflow.",
    problem:
      "Medical data is the most sensitive data there is. The assistant had to answer from the patient's own record only, never leak across clinics, and fail gracefully when the model provider has a bad day.",
    highlights: [
      {
        title: "Grounded clinical assistant",
        body: "Streaming chat on Gemini 2.5 Flash over SSE, grounded in the patient's own demographics, vitals, SOAP notes, diagnoses and visit history, with tenant-isolated context and medical-disclaimer guardrails.",
      },
      {
        title: "Tools and structured output",
        body: "Tool calling with structured JSON output, Redis conversation memory and per-user rate limiting.",
      },
      {
        title: "Resilient streaming",
        body: "Errors are classified (quota, rate limit, overload, invalid key) and a partially streamed answer is recovered when the stream fails.",
      },
      {
        title: "Security by default",
        body: "AES-256-GCM encryption for PII with searchable hashes, Argon2id passwords, per-tenant customisable RBAC and a full audit log.",
      },
      {
        title: "National health exchange",
        body: "SATUSEHAT integration via FHIR R4 mappers (Patient, Encounter, Condition, MedicationRequest and more) with a retrying sync queue.",
      },
    ],
    pipeline: ["Doctor question", "Tenant + RBAC check", "Patient record (decrypted)", "Gemini 2.5 Flash", "SSE stream", "Guardrails"],
    metrics: [
      { value: "~2 wks", label: "architecture to clinical UAT" },
      { value: "31", label: "data models" },
      { value: "84", label: "API routes" },
    ],
    stack: ["Next.js 15", "Prisma", "PostgreSQL", "Redis", "Gemini 2.5 Flash", "FHIR R4", "NextAuth"],
    images: [
      { src: "/images/seha/dashboard_dokter.png", alt: "Seha+ doctor dashboard", w: 1071, h: 879 },
      { src: "/images/seha/Chatbot_assistant.png", alt: "Seha+ AI clinical assistant", w: 357, h: 934 },
      { src: "/images/seha/odontogram.png", alt: "Seha+ dental odontogram", w: 1057, h: 1245 },
      { src: "/images/seha/super_admin_dashboard.png", alt: "Seha+ superadmin dashboard", w: 1661, h: 950 },
      { src: "/images/seha/SATUSEHAT_integration_proof.png", alt: "SATUSEHAT integration result", w: 991, h: 1305 },
    ],
  },
  {
    slug: "hagia",
    name: "Hagia Clinic Platform",
    kind: "client",
    org: "Hagia Pediatric Development Center",
    role: "Freelance Fullstack Engineer (contract)",
    period: "Oct 2025 to Dec 2025",
    status: "Delivered",
    oneLiner:
      "Operations platform for a child development clinic: staff app with role-based access, parent homework portal and a prepaid deposit ledger.",
    overview:
      "Hagia runs therapy sessions for children. I replaced spreadsheets with one platform covering patients, intake forms, therapy sessions, parent homework, prepaid deposits, reconciliation, exports and backups.",
    highlights: [
      {
        title: "Money that reconciles",
        body: "A prepaid deposit ledger with transactions and a reconciliation module, so every session charge traces back to a deposit.",
      },
      {
        title: "Two audiences, one system",
        body: "A staff app with role-based access, and a separate parent portal for homework and progress.",
      },
      {
        title: "Operable by a small team",
        body: "Activity log, scheduled backups with restore scripts, data exports and a security module.",
      },
      {
        title: "Tested end to end",
        body: "87 spec files across unit and Playwright end-to-end tests.",
      },
    ],
    stack: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "Playwright", "Docker"],
    images: [{ src: "/images/hagia/thumbnail.png", alt: "Hagia clinic platform", w: 1258, h: 1130 }],
    link: { href: "https://hagia.muflichlabs.online/", label: "View demo" },
  },
  {
    slug: "gsi",
    name: "GSI Member App",
    kind: "client",
    org: "Gerakan Solusi Indonesia",
    role: "Freelance Fullstack Engineer (contract)",
    period: "Jun 2026 to Oct 2026",
    status: "Delivered",
    oneLiner:
      "Mobile-first membership platform for a national youth movement: registration, digital member card with QR, events, complaints and an admin panel.",
    overview:
      "Gerakan Solusi Indonesia needed a front door and a home for its members, \"Sobat GSI\". I built the whole platform under a statement of work: 5-step registration, digital member card with a signed QR and PDF download, member dashboard with interest-based recommendations, a map of members by region, programs and events, QR check-in, a complaints channel with ticket tracking, and admin and superadmin panels.",
    problem:
      "Members' personal data falls under Indonesia's data protection law (UU PDP), so access control and encryption had to be in the database, not only in the UI.",
    highlights: [
      {
        title: "Defence in depth",
        body: "RBAC enforced twice, in server actions and in Postgres Row Level Security, across 41 migrations.",
      },
      {
        title: "UU PDP compliant data handling",
        body: "AES-256 encryption for sensitive fields (address, reporter identity), explicit consent capture and an audit trail.",
      },
      {
        title: "Tamper-proof QR",
        body: "Member card QR codes carry an HMAC token, verified on camera scan for event check-in.",
      },
      {
        title: "Production hygiene",
        body: "Rate limiting on login, registration and complaints, Zod validation everywhere, self-host deployment guide and a formal handover (BAST).",
      },
    ],
    stack: ["Next.js 14", "TypeScript", "Supabase (Postgres, Auth, Storage)", "Row Level Security", "Leaflet", "Tailwind CSS"],
    note: "Client project. Source code is private.",
  },
];

export interface Role {
  org: string;
  role: string;
  period: string;
  place: string;
  points: string[];
}

export const experience: Role[] = [
  {
    org: "Capaikara",
    role: "Co-founder & Product Engineer",
    period: "Mar 2026 to present",
    place: "Remote",
    points: [
      "Built and run Paham Pajak (live), Piawai Guru (paid SaaS) and Rangkai Slide (pre-launch); Telaah Ilmu in development.",
      "Own AI, backend, frontend and deployment end to end on a self-managed VPS.",
    ],
  },
  {
    org: "Gerakan Solusi Indonesia",
    role: "Freelance Fullstack Engineer",
    period: "Jun 2026 to Oct 2026",
    place: "Remote, contract",
    points: ["Delivered the member platform with RBAC + RLS, encrypted PII and HMAC-signed QR check-in."],
  },
  {
    org: "Seha Indonesia",
    role: "Freelance AI Engineer",
    period: "Dec 2025 to Feb 2026",
    place: "Remote, contract",
    points: ["Built the Seha+ EHR platform and its grounded AI clinical assistant, with SATUSEHAT FHIR R4 integration."],
  },
  {
    org: "Hagia Pediatric Development Center",
    role: "Freelance Fullstack Engineer",
    period: "Oct 2025 to Dec 2025",
    place: "Remote, contract",
    points: ["Delivered the clinic operations platform: staff app, parent portal, prepaid deposit ledger."],
  },
  {
    org: "Xquisite AI",
    role: "Data Engineer",
    period: "Apr 2025 to Oct 2025",
    place: "Remote",
    points: [
      "ETL pipelines with Apache Airflow and NiFi from Google Cloud Storage to Amazon S3, with Snowflake transformations and automated backfill for failed runs.",
    ],
  },
  {
    org: "ITB AI Center (Pusat AI ITB)",
    role: "MLOps / Backend Engineer",
    period: "Nov 2024 to Mar 2025",
    place: "Bandung, fixed-term",
    points: [
      "End-to-end ML pipelines (training, validation, testing, inference) for Pertamina with FastAPI, Celery and Redis.",
      "Cut feature-engineering time by 38% and inference time by 48.2% with parallel Celery workers.",
      "GitHub Actions CI/CD for model deployment to Google Cloud Run.",
    ],
  },
  {
    org: "Prosa.ai",
    role: "Backend Engineer Intern",
    period: "Nov 2023 to Jan 2024",
    place: "Bandung",
    points: ["API features for an AI meeting note-taker (Django, DRF): per-organisation usage tracking and WhatsApp OTP."],
  },
];

export interface SideProject {
  name: string;
  kind: string;
  body: string;
  stack: string[];
  href?: string;
}

export const sideProjects: SideProject[] = [
  {
    name: "SuratInstan",
    kind: "AI product",
    body: "Formal-letter generator: Gemini with per-template JSON Schema output across 13 templates, editor with DOCX/PDF export, credit billing and per-document cost metering. 386+ tests.",
    stack: ["Next.js", "Gemini", "Prisma", "TipTap"],
  },
  {
    name: "Creator Pulse",
    kind: "Portfolio piece",
    body: "Chat-with-your-data agent: Text-to-SQL on a read-only database role with layered SQL guardrails; one structured call returns both the query and the chart type.",
    stack: ["Elixir / Phoenix", "Nuxt 3", "Text-to-SQL"],
    href: "https://github.com/chukbert/creator-pulse",
  },
  {
    name: "Indonesian paraphrase detection",
    kind: "ITB thesis",
    body: "Adapted AMR + LSA to Indonesian with graph and lexical features (68.5% F1). Fine-tuned multilingual Sentence-BERT later, reaching 79.1% F1 on validation.",
    stack: ["PyTorch", "Sentence-BERT", "XGBoost"],
    href: "https://github.com/chukbert/paraphrase-detection-indonesia",
  },
  {
    name: "Spotify review sentiment",
    kind: "ML on AWS",
    body: "Fine-tuned DistilBERT on 51,000+ reviews (95.2% accuracy vs 88.3% TF-IDF baseline), served from a SageMaker endpoint.",
    stack: ["DistilBERT", "AWS SageMaker"],
  },
  {
    name: "Telco churn prediction",
    kind: "MLOps",
    body: "Baseline vs deep model comparison with preprocessing pipeline and real-time SageMaker inference endpoint.",
    stack: ["TensorFlow", "AWS SageMaker"],
    href: "https://github.com/chukbert/telco-churn",
  },
  {
    name: "Paham Emiten",
    kind: "Hackathon 2026",
    body: "Explains any IDX-listed company in plain language with 30 fundamental checks, built on the Sectors API. 42 tests.",
    stack: ["TypeScript", "Sectors API"],
    href: "https://github.com/chukbert/sectors-hackathon-2026",
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "LLM engineering",
    items: ["Hybrid RAG (pgvector + FTS, RRF)", "Chunking & embeddings", "Citation verification", "Agents & tool calling", "Structured output (JSON Schema)", "Text-to-SQL", "PII masking", "Multi-model routing", "SSE streaming"],
  },
  {
    group: "Evals & LLMOps",
    items: ["Golden-set & regression evals", "LLM-as-judge rubrics", "Tracing", "Per-call token & cost metering", "Rate limiting", "Caching"],
  },
  {
    group: "Models",
    items: ["Gemini", "Qwen", "OpenAI GPT & GPT-Image", "Claude", "DeepSeek", "MiniMax", "Hugging Face Transformers"],
  },
  {
    group: "ML & MLOps",
    items: ["PyTorch", "scikit-learn", "XGBoost", "LightGBM", "Optuna", "Celery", "Docker", "Cloud Run", "SageMaker"],
  },
  {
    group: "Backend & data",
    items: ["Python (FastAPI, Django)", "TypeScript (Next.js, Node, Bun)", "PostgreSQL + pgvector", "ChromaDB", "Redis", "Prisma", "Drizzle", "Supabase", "Airflow", "Snowflake"],
  },
];

export const principles = [
  {
    title: "Ground it or don't ship it",
    body: "Answers come from retrieved sources, citations are checked against what was actually retrieved, and the system says \"I don't know\" instead of guessing.",
  },
  {
    title: "Evals before vibes",
    body: "A golden set and regression cases run before every prompt or corpus change, so quality is a number, not a feeling.",
  },
  {
    title: "Every call has a price tag",
    body: "Token budgets, per-call cost ledgers, caching and routing each task to the cheapest model that is good enough.",
  },
  {
    title: "Async by default",
    body: "Written plans, small commits, tested changes and clear handovers. I am used to fixed-term delivery with remote teams.",
  },
];

export const education = {
  school: "Institut Teknologi Bandung (ITB)",
  degree: "Bachelor of Informatics",
  year: "2024",
};

export const awards = [
  "ACM-ICPC Asia Jakarta Regional finalist (2017, 2018, 2019)",
  "7th place, ICPC Indonesia National Contest 2018",
];

export const languages = ["Indonesian (native)", "English (professional working proficiency)"];

export const allCaseStudies = [...products, ...clients];
