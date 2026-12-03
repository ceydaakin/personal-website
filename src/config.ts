// Site content. Every fact here comes from Ceyda's master CV (cv-tailor/cv.yaml) or her public GitHub repos.
export const siteConfig = {
  name: "Ceyda Akın",
  title: "Software Engineer · Backend & Infrastructure · AI Agent Integrations · Encrypted ML Research",
  description:
    "Ceyda Akın, software engineer: AI agent integrations (MCP, OAuth), Go microservices on Kubernetes, fast encrypted inference research, eight live iOS apps and a Unity puzzle game.",
  siteUrl: "https://ceydaakin.vercel.app",
  accentColor: "#c2410c",
  social: {
    email: "ceydaakin04@gmail.com",
    linkedin: "https://linkedin.com/in/ceydaakin",
    github: "https://github.com/ceydaakin",
  },
  aboutMe:
    "Computer Engineering student at Istanbul Technical University with over a year of professional engineering work. I run a Go microservice backend on a self-managed Kubernetes (k3s) cluster at feast, build AI agent integrations (MCP, OAuth, Slack and email tools, guarded database queries) as a Forward Deployed Engineer at Qualia, and own the subscription and billing module of live iOS apps at Sentez. In research I made CKKS homomorphic-encryption inference 315× faster so it can explain its own predictions, and automated a 30-genome comparative genomics pipeline. In practice that means retries with backoff, alerts that fire only when an outage is real, and queries refused before they scan a whole collection.",
  // Editorial layout copy. Segments with serif: true render in the italic serif accent.
  hero: {
    eyebrow: "Software engineer · Istanbul",
    lines: [
      [{ text: "Backends, agents" }],
      [{ text: "& " }, { text: "encrypted", serif: true }, { text: " ML," }],
      [{ text: "owned end to end." }],
    ],
    intro:
      "Go on Kubernetes at feast, AI agent integrations at Qualia, billing for live iOS apps at Sentez, and research that made encrypted inference fast enough to explain itself.",
    stats: [
      { value: "315×", label: "faster encrypted inference" },
      { value: "8", label: "live App Store apps" },
      { value: "30", label: "genomes in one pipeline run" },
      { value: "10/10", label: "agent mails formatted after an LLM eval" },
    ],
  },
  statement: [
    { text: "I like owning a problem " },
    { text: "end to end,", serif: true },
    { text: " failure cases included." },
  ],
  skillGroups: [
    { label: "Languages", items: ["Go", "Python", "TypeScript", "SQL", "C++", "Swift", "C#"] },
    { label: "Infrastructure", items: ["Kubernetes (k3s)", "Docker", "CI/CD", "Prometheus", "Grafana"] },
    { label: "Backend & data", items: ["REST APIs", "Node.js", "FastAPI", "PostgreSQL", "MongoDB", "Apache Airflow"] },
    { label: "AI & research", items: ["MCP", "LLM agents", "RAG", "Homomorphic encryption (CKKS)", "Bioinformatics"] },
    { label: "Product", items: ["React", "React Native", "Unity"] },
  ],
  skills: [
    "Go",
    "Python",
    "TypeScript",
    "SQL",
    "C++",
    "Swift",
    "C#",
    "Kubernetes (k3s)",
    "Docker",
    "CI/CD",
    "Prometheus",
    "Grafana",
    "REST APIs",
    "Node.js",
    "FastAPI",
    "PostgreSQL",
    "MongoDB",
    "Apache Airflow",
    "MCP",
    "LLM agents",
    "RAG",
    "Homomorphic encryption (CKKS)",
    "React",
    "React Native",
    "Unity",
    "Bioinformatics",
  ],
  // Sources: ~/GitHub/ckks-xai-he README (measured on Apple Silicon, single core, Pyfhel 3.5.0)
  // and the public genomics-pipeline repo + CV entry "Comparative Genomics Pipeline".
  research: [
    {
      title: "Fast encrypted inference with explanations (CKKS + KernelSHAP)",
      group: "ITU research project · Homomorphic encryption",
      dateRange: "Oct 2026 – Present",
      summary:
        "Made CKKS homomorphic-encryption inference fast enough to explain its own predictions with KernelSHAP. The network (784→128→128→10 with a polynomial activation), its weights and the activation coefficients stay exactly as the team gave them; only how CKKS evaluates them changed, and every result is checked against the plaintext forward pass.",
      metrics: [
        { label: "Encrypted forward pass", value: "315× faster" },
        { label: "KernelSHAP over HE (baseline est.)", value: "≈5.8 h → 17.7 s" },
        { label: "Max logit error", value: "9.4e-3 → 4.7e-8" },
        { label: "Encrypted weights + TEE", value: "298× faster" },
      ],
      bullets: [
        "Packed each layer into one ciphertext with a hybrid-diagonal matrix-vector product and baby-step/giant-step rotations (GAZELLE, Halevi–Shoup): about 25 rotations per layer instead of 1,664 for layer 1.",
        "Rewrote the activation polynomial so each layer needs one ciphertext-ciphertext multiply instead of 1,024 in total, folding its constants into the next layer offline; multiplicative depth went from 11 to 5.",
        "Found a systematic precision bug: the baseline reset the ciphertext scale to 2^30 after every rescale while SEAL's primes sit up to 0.28% below it. Weights are now encoded at each prime's exact scale.",
        "Batched 4 queries per ciphertext (SIMD slots) so KernelSHAP's 152 forward passes run as 38, with parameters kept at 128-bit security per the HE Security Standard.",
        "Tests show real CKKS matches the plaintext model in both scenarios and batched queries never leak into each other.",
      ],
      skills: ["Python", "CKKS", "Pyfhel / Microsoft SEAL", "KernelSHAP", "NumPy"],
      caseStudy: "ckks-encrypted-inference",
    },
    {
      title: "Comparative genomics of Lactobacillus strains",
      group: "Bioinformatics research · Manuscript in preparation",
      dateRange: "2026",
      summary:
        "Automated a reproducible 30-genome analysis of lactic acid bacteria (Levilactobacillus local isolates against reference strains): genome quality, phylogeny, pangenome, CRISPR and bacteriocin mining, for a manuscript in preparation.",
      metrics: [
        { label: "Genomes", value: "30" },
        { label: "Command to run it all", value: "1" },
        { label: "Analysis stages", value: "10" },
      ],
      bullets: [
        "One make run command discovers the genomes and runs BUSCO, Prokka, FastANI, Snippy, Panaroo, IQ-TREE and EggNOG-mapper end to end, each in its own conda environment, skipping steps whose output already exists.",
        "Strain names are extracted from FASTA headers so every table and publication figure is labelled by strain; fixed bugs where same-species genomes overwrote each other's outputs and genomes sharing contig names were dropped.",
        "Adds PCoA, core/accessory genome and Jaccard distance analyses and ML phylogenies with bootstrap support.",
      ],
      skills: ["Python", "R", "Conda", "BUSCO", "Prokka", "Panaroo", "IQ-TREE"],
      link: "https://github.com/ceydaakin/genomics-pipeline",
      caseStudy: "genomics-pipeline",
    },
  ],
  projects: [
    {
      name: "Bloom Blast",
      description:
        "An original tap-blast puzzle game in Unity 6, playable in the browser: 50 data-driven levels in five areas, rockets with chain reactions and a star-based garden meta loop. Every rule lives in a pure C# core covered by 39 NUnit tests, and move counts are tuned by a bot that plays each level 300 times.",
      link: "https://ceydaakin.github.io/bloom-blast/",
      caseStudy: "bloom-blast",
      skills: ["Unity 6", "C#", ".NET", "NUnit"],
    },
    {
      name: "Agentic RAG",
      description:
        "An AI agent built from scratch with a custom ReAct loop (no LangChain) that chooses among six tools, retrieves with dense vectors plus BM25 merged by Reciprocal Rank Fusion, streams answers over SSE, and cites a source for every answer.",
      link: "https://github.com/ceydaakin/agentic-rag",
      caseStudy: "agentic-rag",
      skills: ["Python", "FastAPI", "ChromaDB", "LLM APIs"],
    },
    {
      name: "Concurrent Web Crawler & Search Engine",
      description:
        "A concurrent web crawler and real-time search engine written in Go, built for ITU's BLG483E course.",
      link: "https://github.com/ceydaakin/web-crawler",
      caseStudy: "concurrent-web-crawler",
      skills: ["Go", "Concurrency"],
    },
    {
      name: "Company Intel AI",
      description:
        "A full-stack tool for VC analysts: an AI report, a deterministic 0–100 Deal Attractiveness Score computed server-side, and a one-page memo. Async FastAPI + PostgreSQL, React/TypeScript, Docker Compose, Prometheus and Grafana; 27 backend tests.",
      link: "https://github.com/ceydaakin/company-intel-ai",
      caseStudy: "company-intel-ai",
      skills: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Gemini"],
    },
    {
      name: "Competitor Analysis Pipeline",
      description:
        "AImpact Hackathon, Yataş Group Challenge. In a three-person team, replaced a manual two-day monthly Excel workflow with Airflow-scheduled scrapers tracking 180+ products from three rival brands, Gemini attribute extraction, TimescaleDB storage, weekly PDF/Excel reports and Prometheus/Grafana monitoring.",
      skills: ["Python", "Airflow", "PostgreSQL/TimescaleDB", "Grafana"],
    },
    {
      name: "Aletheia",
      description:
        "A risk-controlled RAG gateway: sentence-level NLI verification plus distribution-free risk control (Learn-then-Test) bounds the unsupported-claim rate, and the gateway abstains when the bound can't be met.",
      link: "https://github.com/ceydaakin/Aletheia",
      caseStudy: "aletheia",
      skills: ["Python", "RAG", "NLI"],
    },
    {
      name: "Eight Live iOS Apps",
      description:
        "FamilyCode, SIGMA, Stamp Appraisal, Banknote ID, Retro ID, Stalker, Inkfit and Textopia ship from one shared React Native / Swift template: vision-LLM inference, subscriptions with server-to-server renewal webhooks, and one event dispatcher fanning out to Mixpanel, Firebase and Adjust.",
      caseStudy: "ios-app-portfolio",
      skills: ["React Native", "Swift", "RevenueCat", "Adapty"],
    },
    {
      name: "ASL Realtime",
      description:
        "Real-time American Sign Language recognition from hand and pose landmarks with a temporal transformer, running on-device.",
      link: "https://github.com/ceydaakin/asl-realtime",
      caseStudy: "asl-realtime",
      skills: ["Python", "Transformers", "Computer Vision"],
    },
  ],
  experience: [
    {
      company: "Qualia",
      title: "Forward Deployed Engineer",
      dateRange: "Oct 2026 – Present",
      caseStudy: "qualia-agent-integrations",
      skills: ["TypeScript", "Node.js", "MongoDB", "MCP", "OAuth", "Slack Web API", "LLM evals"],
      bullets: [
        "Connected a vendor's MCP server to the AI agent platform as agent-callable tools through OAuth with dynamic client registration; every write goes through human approval.",
        "Made Gmail and Outlook sends render the agent's Markdown as HTML by reading each action's JSON schema; an LLM eval took formatted mails from 0/10 to 10/10.",
        "Shipped a read-only MongoDB query tool for operators with a server-owned tenant filter and field allowlist; every query is explain-checked and refused on a collection scan.",
        "Replaced the Slack SDK's reconnect with a supervised one (2–60 s backoff, one alert only after 30 minutes down) after refused tokens crashed the process.",
        "Join customer meetings, turn their requests into scoped work and ship it, from the agent integration to the operator-facing fix.",
      ],
    },
    {
      company: "Vodafone, Consumer Business Unit (CBU)",
      title: "Software Test Intern, Offer Team",
      dateRange: "Jul 2026 – Present",
      skills: ["CI/CD", "Agile"],
      bullets: [
        "Test offer and campaign features of consumer mobile and web products inside an Agile delivery team, verifying each release through the CI/CD pipeline before it reaches customers.",
      ],
    },
    {
      company: "feast (Remote)",
      title: "Backend & Infrastructure Engineer",
      dateRange: "Mar 2026 – Present",
      skills: ["Go", "Kubernetes (k3s)", "REST APIs", "Microservices"],
      bullets: [
        "Design and operate the Go microservice backend for a social restaurant-discovery platform, serving the mobile client over REST.",
        "Own deployment and reliability on a self-managed Kubernetes (k3s) cluster: monitoring, horizontal scaling and releases, without a dedicated ops team.",
      ],
    },
    {
      company: "Sentez (Remote)",
      title: "Mobile App Developer",
      dateRange: "Oct 2025 – Present",
      caseStudy: "ios-app-portfolio",
      skills: ["React Native", "Swift / SwiftUI", "StoreKit", "Node.js", "Firebase Cloud Functions"],
      bullets: [
        "Own the subscription and billing module end to end (StoreKit in-app purchases, plan upgrades and renewal handling), powering the recurring revenue of a live iOS product.",
        "Ship cross-platform features from a shared React Native codebase alongside native iOS (Swift/SwiftUI), including an edit-section module backed by Node.js and Firebase Cloud Functions.",
        "Run user acquisition campaigns on Meta, TikTok Ads, Google Ads and Apple Search Ads with Adjust attribution; propose and A/B-test ad creative ideas and track KPIs in dashboards.",
      ],
    },
    {
      company: "Intertech",
      title: "Software Engineering Intern",
      dateRange: "Aug 2025 – Sep 2025",
      skills: ["React Native", "TypeScript", "Expo"],
      bullets: [
        "Built and shipped a mobile chatbot in React Native, TypeScript and Expo, from Figma UI/UX design through backend integration.",
      ],
    },
    {
      company: "Gamelab Istanbul",
      title: "Software Developer Intern",
      dateRange: "Jul 2025 – Aug 2025",
      skills: ["C++"],
      bullets: [
        "Developed custom C++ UI components for graphics rendering in an AI desktop application, optimizing core rendering paths.",
      ],
    },
    {
      company: "GDG on Campus ITU",
      title: "Organizer & Community Lead",
      dateRange: "Sep 2024 – Jun 2025",
      skills: ["Google Cloud", "Firebase", "ML"],
      bullets: [
        "Ran 8+ workshops on Google Cloud, Firebase and ML for 300+ students, growing the community to 250+ active members.",
      ],
    },
  ],
  education: [
    {
      school: "Istanbul Technical University",
      degree: "B.Sc. Computer Engineering",
      dateRange: "2022 – 2027 (expected)",
      achievements: ["GPA 3.08 / 4.00"],
    },
    {
      school: "Global AI Hub, Turkcell, Gamelab Istanbul",
      degree: "Certifications",
      dateRange: "2024 – 2025",
      achievements: [
        "Akbank Machine Learning Bootcamp, Global AI Hub (2024)",
        "Python Programming 101–401, Turkcell (2024)",
        "AI Programming with C++, Gamelab Istanbul (2025)",
      ],
    },
  ],
};
