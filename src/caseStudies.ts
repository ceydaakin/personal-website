// Long-form case studies served at /work/<slug>/.
// Sources: the master CV (cv-tailor/cv.yaml) and each project's own README. Numbers are quoted as
// the README states them; nothing here may go beyond those sources. Customers stay unnamed.

export type Metric = { label: string; value: string };
export type Section = { heading: string; paragraphs?: string[]; bullets?: string[] };
export type CaseStudy = {
  slug: string;
  kind: "Work" | "Research" | "Project";
  title: string;
  role?: string;
  org: string;
  dateRange: string;
  summary: string;
  metrics?: Metric[];
  sections: Section[];
  stack: string[];
  links?: { label: string; href: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "qualia-agent-integrations",
    kind: "Work",
    title: "Integrations for an AI agent platform",
    role: "Forward Deployed Engineer",
    org: "Qualia",
    dateRange: "Oct 2026 – Present",
    summary:
      "I sit in customer meetings, turn what they ask for into scoped work and ship it myself: new tools the agent can call, the failure handling behind them, and the operator-facing fixes.",
    metrics: [
      { label: "Agent emails rendered correctly (LLM eval)", value: "0/10 → 10/10" },
      { label: "Slack reconnect backoff", value: "2–60 s" },
      { label: "Alert threshold for a real outage", value: "30 min down" },
      { label: "Collection scans allowed by the query tool", value: "0" },
    ],
    sections: [
      {
        heading: "The role",
        paragraphs: [
          "Forward deployed means the distance between a customer's request and production is short: I hear the problem first-hand, write it down as scoped work, and own it until it ships. The platform is TypeScript and Node.js on MongoDB.",
        ],
      },
      {
        heading: "An MCP server as agent tools",
        paragraphs: [
          "The REST toolkit in use could not change site styles. I connected the vendor's Model Context Protocol (MCP) server as agent-callable tools, authenticated through OAuth with dynamic client registration. Every write goes through human approval before it runs.",
        ],
      },
      {
        heading: "Email formatting, fixed by reading the schema",
        paragraphs: [
          "Gmail and Outlook sends arrived as raw Markdown. Instead of keeping a hard-coded list of which actions take HTML, the fix reads each action's JSON schema and renders Markdown to HTML where the schema allows it. An LLM eval took correctly formatted mails from 0/10 to 10/10.",
        ],
      },
      {
        heading: "A query tool that refuses expensive queries",
        bullets: [
          "Operators can query MongoDB read-only, both in the web app and in Slack.",
          "The tenant filter is owned by the server, never by the caller, and only allowlisted fields come back.",
          "Every query is explain-checked first and refused if it would scan a whole collection.",
          "Per-workspace usage metrics are exposed to the agent through the same path.",
        ],
      },
      {
        heading: "Failure handling",
        bullets: [
          "The Slack tool (DMs, channel posts, file uploads on the Slack Web API) crashed the process when tokens were refused. I replaced the SDK's Socket Mode reconnect with a supervised one: 2–60 s backoff, and a single alert only after 30 minutes down, so alerts mean a real outage.",
          "Web-extraction API failures are classified by HTTP status (429, 400, 401–403) instead of by provider error text, and a silent truncation bug was fixed.",
          "Each of these invariants is documented in the team's engineering rules.",
        ],
      },
      {
        heading: "Also shipped",
        bullets: [
          "Answer and app feedback: API, operator console pages and Slack webhook alerts.",
          "Self-service account deletion for the web and iOS apps.",
          "A built-in agent skill that produces styled PDF reports.",
        ],
      },
    ],
    stack: ["TypeScript", "Node.js", "MongoDB", "MCP", "OAuth (DCR)", "Slack Web API", "LLM evals", "Webhooks"],
  },
  {
    slug: "ckks-encrypted-inference",
    kind: "Research",
    title: "Fast encrypted inference that explains itself",
    role: "Undergraduate Researcher",
    org: "Istanbul Technical University",
    dateRange: "Oct 2026 – Present",
    summary:
      "A neural network runs on homomorphically encrypted data (CKKS), and the goal is to explain its predictions with KernelSHAP while the model is evaluated under encryption. The baseline was far too slow for that. I changed only how CKKS evaluates the model; the network, its weights and the activation coefficients stay exactly as the team gave them.",
    metrics: [
      { label: "Encrypted forward pass (scenario 1)", value: "137,236 ms → 436 ms (315×)" },
      { label: "KernelSHAP, 152 forward passes", value: "≈5.8 h (est.) → 17.7 s" },
      { label: "Max logit error vs. plaintext", value: "9.4e-3 → 4.7e-8" },
      { label: "Encrypted weights + TEE (scenario 2)", value: "9,295 ms → 31.2 ms (298×)" },
    ],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "The model is a small network (784 → 128 → 128 → 10) with a cubic polynomial activation, evaluated with Pyfhel on Microsoft SEAL. KernelSHAP needs 152 forward passes per explanation, so a two-minute encrypted forward pass made explanations impractical. The baseline also carried a systematic precision error.",
        ],
      },
      {
        heading: "What changed",
        bullets: [
          "Whole layer in one ciphertext: a hybrid-diagonal matrix-vector product with baby-step/giant-step rotations (GAZELLE, Halevi–Shoup), about 25 rotations per layer instead of 1,664 for layer 1.",
          "The activation polynomial is rewritten so each layer needs one ciphertext-ciphertext multiply, with its constants folded into the next layer's weights offline. Multiplicative depth went from 11 to 5.",
          "Exact scale tracking: the baseline reset every ciphertext's scale to 2^30 after rescaling while SEAL's primes sit slightly below it. Plaintexts are now encoded at the scale of the prime the next rescale removes.",
          "SIMD batching puts 4 queries in one ciphertext, so KernelSHAP's 152 passes run as 38.",
          "Parameters stay at 128-bit security per the Homomorphic Encryption Security Standard.",
        ],
      },
      {
        heading: "How it was checked",
        paragraphs: [
          "Every result is compared with the plaintext forward pass by automated tests (pytest), including a test that batched queries never leak into each other. Timings are the mean of 5 runs on Apple Silicon, single core, Pyfhel 3.5.0, measured on 2026-11-25. SHAP values match the plaintext ones to within 5.7e-8 (scenario 1) and the top-5 superpixels are identical. An earlier run on 2026-10-30 measured 307× and 301×.",
        ],
      },
      {
        heading: "Limits",
        bullets: [
          "The baseline KernelSHAP times are estimates (152 × one forward pass), not runs.",
          "Batching is only safe when one party owns the key.",
          "Hoisted rotations and an OpenFHE port are next steps, not done.",
        ],
      },
    ],
    stack: ["Python 3.11", "Pyfhel 3.5", "Microsoft SEAL", "CKKS", "NumPy", "KernelSHAP", "pytest"],
  },
  {
    slug: "bloom-blast",
    kind: "Project",
    title: "Bloom Blast",
    org: "Unity game, solo",
    dateRange: "2026",
    summary:
      "A cosy tap-blast puzzle game in Unity 6: blast gems, break crates and boulders, and spend stars to restore a garden across 50 levels in five areas. Game design, code, levels, story and UI are mine; art and sounds are Kenney's CC0 packs.",
    metrics: [
      { label: "Unit tests (dotnet test, ~1 s)", value: "39" },
      { label: "Simulated plays per level", value: "300" },
      { label: "Bot win rate, tutorial → finale", value: "92% → 60%" },
      { label: "Web build", value: "≈13 MB" },
    ],
    sections: [
      {
        heading: "Rules outside the engine",
        paragraphs: [
          "Every game rule lives in plain C# with no reference to UnityEngine: an immutable Board and Game, randomness behind an IRandom seam, and a MoveResult that the Unity side only animates. That makes the rules testable on plain .NET, so CI runs the 39 tests without a Unity license. Each guard was mutation-checked by removing the rule and confirming a test fails, which caught two tests that passed with the rule removed.",
        ],
      },
      {
        heading: "Difficulty tuned by simulation",
        paragraphs: [
          "A .NET tool, LevelLab, plays each level 300 times with a greedy bot on the real rules and sets the move count from the median, times a slack factor. A percentile approach was tried first and handed out 49–65 moves for levels the bot cleared in about 20. Layouts that fewer than 97% of runs can clear are rerolled, and no board is more than 42% obstacles. The result is a saw-tooth curve with a measured win rate per level type: tutorial 92%, normal 81%, hard 67%, finale 60%.",
        ],
      },
      {
        heading: "Everything from code",
        bullets: [
          "UI is drawn from design tokens: mockups become 9-slice sprites through a Python script.",
          "Frame-animated characters are generated too, so a fresh clone needs no editor wiring.",
          "Each gem colour has its own shape, for colour-blind players.",
          "A Playwright pass over the web build caught two web-only bugs.",
        ],
      },
    ],
    stack: ["Unity 6", "C#", ".NET 8", "NUnit", "Python", "GitHub Actions", "Playwright"],
    links: [
      { label: "Play in the browser", href: "https://ceydaakin.github.io/bloom-blast/" },
      { label: "Code", href: "https://github.com/ceydaakin/bloom-blast" },
    ],
  },
  {
    slug: "aletheia",
    kind: "Project",
    title: "Aletheia: a RAG gateway with a risk bound",
    org: "Personal research project",
    dateRange: "2026",
    summary:
      "Most RAG systems answer confidently and leave verification to the reader. Aletheia verifies every sentence against the retrieved sources and only answers when it can keep the rate of unsupported claims under a stated bound, with a stated confidence. Otherwise it abstains.",
    metrics: [
      { label: "Unsupported-claim responses, English (held-out)", value: "46.2% → 0.2%" },
      { label: "Unsupported-claim responses, Turkish (held-out)", value: "38.0% → 6.5%" },
      { label: "Retrieval top-6 recall", value: "96–99.7%" },
      { label: "Answer rate at α = 0.05 (English)", value: "88%" },
    ],
    sections: [
      {
        heading: "Design",
        bullets: [
          "A Go gateway owns the request deadline; a verifier timeout becomes an abstention, never an unverified answer.",
          "Hybrid retrieval: BM25 with a language-specific stemmer (and accent folding for Turkish) plus pgvector, reranked and fused with Reciprocal Rank Fusion.",
          "Answers are split into claims and each is checked by an NLI entailment verifier.",
          "The acceptance threshold comes from Learn-then-Test risk control, calibrated on ground truth from controlled claim corruption rather than on the verifier's own labels. With no fresh calibration it abstains; there is no default threshold.",
          "Drift is watched with a conformal test martingale; ingestion runs on NATS and every request is traced with OpenTelemetry.",
        ],
      },
      {
        heading: "What the evaluation showed",
        paragraphs: [
          "Evaluated on 1,500 questions over 200 random splits. A first version certified the wrong quantity (marginal instead of selective risk), and held-out risk then exceeded the budget in 56% of runs; the fix is documented. Turkish is not certified: the verifier falsely accepts swapped legal terms 30.8% of the time in Turkish against 1.3% in English.",
        ],
      },
      {
        heading: "Limits, stated in the repo",
        bullets: [
          "The questions are LLM-drafted and not yet human-verified.",
          "The bound holds only under the error model; relevance is not bounded.",
          "The verifier rejects many correct claims, so useful answers are 15–26% of queries and latency misses its target by about 4×.",
        ],
      },
    ],
    stack: ["Go", "Python", "FastAPI", "PostgreSQL", "pgvector", "NATS JetStream", "OpenTelemetry", "Prometheus", "Grafana", "k3s"],
    links: [{ label: "Code", href: "https://github.com/ceydaakin/Aletheia" }],
  },
  {
    slug: "asl-realtime",
    kind: "Project",
    title: "Real-time sign language recognition, on-device",
    org: "Personal project",
    dateRange: "2026",
    summary:
      "Recognises isolated American Sign Language signs from a live camera, entirely on the device: no video leaves the phone. A temporal transformer reads hand and pose landmarks instead of pixels.",
    metrics: [
      { label: "Top-1 / top-5, held-out signers (250 classes)", value: "74.7% / 92.3%" },
      { label: "WLASL, no fine-tuning (top-1)", value: "55.1%" },
      { label: "Core ML 8-bit model", value: "1.36 MB" },
      { label: "Latency, M4 Pro CPU", value: "≈0.5 ms" },
    ],
    sections: [
      {
        heading: "Approach",
        bullets: [
          "3D landmarks from MediaPipe Holistic instead of pixels: smaller, faster and less sensitive to background and skin tone.",
          "Each clip is normalised relative to the shoulders, because a live camera varies position and distance.",
          "GRU, Conv1D and transformer models compared; the exported transformer has 4 layers, 1.26 M parameters, and scores 74.6 ± 0.2% top-1 over three seeds.",
          "Exported to Core ML and TFLite (8-bit), with a parity check: 99.1% of predictions match PyTorch.",
          "Cross-dataset test on WLASL through the same landmark path a live camera takes.",
        ],
      },
      {
        heading: "Limits",
        bullets: [
          "Phone latency is not measured yet and there is no native app.",
          "The browser demo is tested with video files in desktop Chromium, not a live camera.",
        ],
      },
    ],
    stack: ["Python", "PyTorch", "MediaPipe", "Core ML", "TFLite", "WebAssembly"],
    links: [
      { label: "Code", href: "https://github.com/ceydaakin/asl-realtime" },
      { label: "Model on Kaggle", href: "https://www.kaggle.com/models/ceydaakin2004/asl-realtime-transformer" },
    ],
  },
  {
    slug: "concurrent-web-crawler",
    kind: "Project",
    title: "Concurrent web crawler and search engine in Go",
    org: "ITU, BLG483E course project",
    dateRange: "2026",
    summary:
      "Crawls recursively from a seed URL while users search the index live, in Go with only the standard library and shipped as a single binary.",
    sections: [
      {
        heading: "Concurrency design",
        bullets: [
          "A bounded channel is the crawl frontier and doubles as back pressure: when it is full, new URLs are dropped instead of growing memory.",
          "A fixed pool of goroutine workers, with pause and resume through atomic state.",
          "A per-domain rate limiter keeps the crawler polite.",
          "The visited set is a sync.Map using LoadOrStore, so two workers never fetch the same URL.",
          "The inverted index sits behind a sync.RWMutex, so searches neither block each other nor the crawl.",
          "Graceful shutdown in order: pause, save state, stop, drain.",
        ],
      },
      {
        heading: "Search and quality",
        paragraphs: [
          "Results are ranked by term frequency and crawl depth, with AND semantics for multi-word queries. Crawl state can be saved and restored, and the dashboard is embedded in the binary. Tests cover 80%+ of the code and run with the race detector.",
        ],
      },
    ],
    stack: ["Go", "goroutines", "channels", "sync", "embed"],
    links: [{ label: "Code", href: "https://github.com/ceydaakin/web-crawler" }],
  },
  {
    slug: "company-intel-ai",
    kind: "Project",
    title: "Company Intel AI",
    org: "Full-stack case project",
    dateRange: "2026",
    summary:
      "An AI company-intelligence tool for venture capital analysts: from a company profile it produces a report, a 0–100 Deal Attractiveness Score and a one-page investment memo.",
    metrics: [
      { label: "Backend tests", value: "27" },
      { label: "Frontend tests", value: "5" },
      { label: "Scoring factors", value: "5, weighted" },
    ],
    sections: [
      {
        heading: "Design decisions",
        bullets: [
          "The score is deterministic: the model returns a per-factor breakdown (market 30%, team 25%, traction 20%, moat 15%, fund fit 10%) and the server computes the total, so the same inputs always give the same number.",
          "Report, score and memo come from one Gemini call with structured output.",
          "Async FastAPI with SQLAlchemy 2.0 and Alembic migrations on PostgreSQL; JWT cookie auth; PDF export.",
          "A stub AI provider makes the tests run without the model.",
          "Packaged with Docker Compose and instrumented with Prometheus and a preloaded Grafana dashboard.",
        ],
      },
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind", "FastAPI", "SQLAlchemy", "PostgreSQL", "Gemini", "Docker Compose", "Prometheus", "Grafana"],
    links: [{ label: "Code", href: "https://github.com/ceydaakin/company-intel-ai" }],
  },
  {
    slug: "agentic-rag",
    kind: "Project",
    title: "Agentic RAG without a framework",
    org: "Personal project",
    dateRange: "2026",
    summary:
      "An AI agent built from scratch with a custom ReAct loop, no LangChain, to understand the internals: it classifies the question, picks among six tools, retrieves with hybrid search and streams an answer with its sources.",
    sections: [
      {
        heading: "How it works",
        bullets: [
          "ReAct loop with a query classifier, a tool selector and a context builder.",
          "Six tools: knowledge search, weather, news, finance, web search and a calculator. A new tool is a small subclass.",
          "Hybrid retrieval: dense vectors in ChromaDB plus BM25, merged with Reciprocal Rank Fusion.",
          "The agent's steps stream to the client over Server-Sent Events, and every answer cites its sources; sessions are multi-turn.",
        ],
      },
    ],
    stack: ["Python", "FastAPI", "ChromaDB", "BM25", "LLM APIs", "SSE"],
    links: [{ label: "Code", href: "https://github.com/ceydaakin/agentic-rag" }],
  },
  {
    slug: "ios-app-portfolio",
    kind: "Work",
    title: "Eight live iOS apps from one template",
    role: "Mobile App Developer",
    org: "Sentez",
    dateRange: "Oct 2025 – Present",
    summary:
      "Eight apps on the App Store ship from one shared React Native / Expo and Swift template with vision-LLM inference and subscriptions. I own the subscription and billing module that their recurring revenue runs on.",
    metrics: [
      { label: "Live App Store apps", value: "8" },
      { label: "Analytics providers fed by one dispatcher", value: "3" },
    ],
    sections: [
      {
        heading: "The apps",
        bullets: [
          "FamilyCode (Ancestry & Origins): AI origin reports and interactive family trees, with automatic PII sanitisation before anything reaches analytics.",
          "SIGMA (Looksmaxxing AI): vision-LLM facial analysis, with one event dispatcher fanning out to three analytics providers.",
          "Stamp Appraisal, Banknote ID and Retro ID: identification and valuation of stamps, currency and vintage electronics from a single photo.",
          "Stalker, Inkfit and Textopia ship from the same template."
        ],
      },
      {
        heading: "Subscriptions and billing",
        paragraphs: [
          "StoreKit in-app purchases, plan upgrades and renewal handling, through Adapty or RevenueCat with server-to-server renewal webhooks. Paywalls are A/B-tested and wired to Mixpanel, Firebase and Adjust.",
        ],
      },
      {
        heading: "Growth",
        paragraphs: [
          "I also run user acquisition for the apps on Meta, TikTok Ads, Google Ads and Apple Search Ads with Adjust attribution, propose and A/B-test ad creatives, and track KPIs in dashboards.",
        ],
      },
    ],
    stack: ["React Native", "Expo", "Swift", "SwiftUI", "StoreKit", "Adapty", "RevenueCat", "Firebase", "Node.js", "Mixpanel", "Adjust"],
  },
  {
    slug: "genomics-pipeline",
    kind: "Research",
    title: "Comparative genomics of Lactobacillus strains",
    org: "Bioinformatics research, manuscript in preparation",
    dateRange: "2026",
    summary:
      "A reproducible analysis of 30 lactic acid bacteria genomes (local Levilactobacillus isolates against reference strains), automated so the whole study reruns with one command.",
    metrics: [
      { label: "Genomes", value: "30" },
      { label: "Commands to run it all", value: "1" },
      { label: "Analysis stages", value: "10" },
    ],
    sections: [
      {
        heading: "Pipeline",
        bullets: [
          "One make run discovers the genomes and runs BUSCO, Prokka, FastANI, Snippy, Panaroo, IQ-TREE and EggNOG-mapper end to end.",
          "Each tool runs in its own conda environment, and steps whose output already exists are skipped, so a failed run resumes where it stopped.",
          "Strain names are read from FASTA headers so every table and figure is labelled by strain. Bugs where same-species genomes overwrote each other's outputs, and where genomes sharing contig names were dropped, were found and fixed.",
          "Adds PCoA, core and accessory genome, Jaccard distance analyses and maximum-likelihood phylogenies with bootstrap support.",
        ],
      },
    ],
    stack: ["Python", "R", "Make", "Conda", "BUSCO", "Prokka", "Panaroo", "IQ-TREE"],
    links: [{ label: "Code", href: "https://github.com/ceydaakin/genomics-pipeline" }],
  },
];
