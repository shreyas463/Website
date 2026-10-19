export type ProjectCategory =
  | "Full Stack"
  | "Backend"
  | "AI"
  | "Cloud"
  | "Automation"
  | "Research";

export interface Project {
  id: string;
  title: string;
  problem: string;
  solution: string;
  categories: ProjectCategory[];
  stack: string[];
  features: string[];
  image: string;
  video?: string;
  github: string;
  demo?: string;
  featured?: boolean;
  architecture?: { component: string; detail: string }[];
}

export const projects: Project[] = [
{
  "id": "evalforge",
  "title": "EvalForge",
  "problem": "AI changes can pass average scores while breaking critical cases.",
  "solution": "A local evaluation engine comparing baseline and candidate AI applications on versioned datasets, with category and critical-case gates, immutable evidence, a dashboard, and recorded-result replay. Core engine and local workflows are implemented; hosted workers remain planned.",
  "categories": [
    "AI",
    "Automation",
    "Backend"
  ],
  "stack": [
    "Python",
    "pytest",
    "PostgreSQL",
    "GitHub Actions"
  ],
  "features": [
    "Paired evaluations with deterministic checks, schema validation, and category and critical-case quality gates",
    "Public SQuAD subset benchmark detects annotated-source retrieval recall dropping from 98% to 88.5% across 200 questions",
    "Python 3.11–3.14 CI with PostgreSQL integration, a 90% coverage threshold, diagnostic artifacts, and deliberately failing regression fixtures",
    "Local dashboard, approved baselines, deterministic tool-trajectory checks, and human-review exports"
  ],
  "image": "/projects/evalforge/overview.svg",
  "github": "https://github.com/shreyas463/EvalForge",
  "featured": true
},
{
  "id": "jobscout",
  "title": "jobscout",
  "problem": "Job listings rarely make sponsorship eligibility easy to assess.",
  "solution": "A resume-aware job finder matching public Greenhouse and Lever listings against skills, salary preferences, and sponsorship signals, with support for importing DOL employer history.",
  "categories": [
    "Full Stack",
    "Automation"
  ],
  "stack": [
    "Node.js",
    "SQLite",
    "Claude API"
  ],
  "features": [
    "PDF, DOCX, and text resume extraction with optional Claude profiling and a keyword fallback",
    "Weighted matching with explicit sponsorship-language classification",
    "Tests for salary parsing, deduplication, sponsorship rules, and scoring"
  ],
  "image": "/projects/jobscout/overview.svg",
  "github": "https://github.com/shreyas463/jobscout"
},
{
  "id": "opspulse",
  "title": "OpsPulse",
  "problem": "Service failures need metrics and actionable alerts to investigate.",
  "solution": "A containerized monitoring demo combining an instrumented Express application, Prometheus metrics, Grafana dashboards, and Alertmanager notifications.",
  "categories": [
    "Cloud",
    "Automation"
  ],
  "stack": [
    "Node.js",
    "Prometheus",
    "Grafana",
    "Docker",
    "k6"
  ],
  "features": [
    "Latency, request, error-rate, and system-metric dashboards",
    "Configurable Discord and Gmail alerts through Alertmanager",
    "Chaos endpoints and k6 scenarios exercise high latency, errors, and downtime"
  ],
  "image": "/projects/opspulse/overview.svg",
  "github": "https://github.com/shreyas463/OpsPulse-Monitoring-Dashboard-with-Discord-Gmail-Alerts"
},
{
  "id": "pagelens",
  "title": "PageLens",
  "problem": "SEO metadata is difficult to inspect across search and social previews.",
  "solution": "A web tool that fetches page HTML, inspects SEO and social metadata, and presents structured-data analysis and recommendations.",
  "categories": [
    "Full Stack"
  ],
  "stack": [
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Recharts",
    "Cheerio"
  ],
  "features": [
    "Title, description, canonical, robots, and social metadata analysis",
    "Google and social sharing previews",
    "JSON-LD inspection with recommendations"
  ],
  "image": "/projects/pagelens/overview.svg",
  "github": "https://github.com/shreyas463/PageLens",
  "demo": "https://page-lens.vercel.app"
},
{
  "id": "sticky-notepad",
  "title": "Sticky Notepad",
  "problem": "Browser notes should stay within reach while navigating.",
  "solution": "A Chrome and Brave extension with persistent draggable notes, resize controls, themes, autosave, and local or synced storage. Available for manual installation.",
  "categories": [
    "Full Stack"
  ],
  "stack": [
    "JavaScript",
    "Chrome Extensions API",
    "HTML/CSS"
  ],
  "features": [
    "Multiple draggable, resizable notes with minimize controls",
    "Adjustable themes, opacity, and font size",
    "Autosave with local and cross-device storage options"
  ],
  "image": "/projects/sticky-notepad/overview.svg",
  "github": "https://github.com/shreyas463/sticky-notepad"
},
{
  "id": "pokemon-agent",
  "title": "Pokémon TCG Battle Agent",
  "problem": "A card-game agent must make decisions under uncertainty while respecting legal actions.",
  "solution": "A public engineering showcase of a legal-action decision policy and self-play evaluation harness. Running it requires proprietary competition materials that are excluded from the repository.",
  "categories": [
    "AI",
    "Research"
  ],
  "stack": [
    "Python",
    "Self-play",
    "Simulation"
  ],
  "features": [
    "Scores engine-provided legal actions with defensive fallback behavior",
    "Seat-swapped self-play against random and greedy baselines",
    "Reports win rates, failures, and game length; competitive deck details are withheld"
  ],
  "image": "/projects/pokemon-agent/overview.svg",
  "github": "https://github.com/shreyas463/pokemon-tcg-ai-agent"
},
{
  "id": "student-health",
  "title": "Student Health Risk",
  "problem": "Imbalanced synthetic classes make ordinary accuracy a misleading objective.",
  "solution": "A Kaggle classification experiment using class-balanced training, stratified validation, and out-of-fold decision-rule tuning on 690k synthetic training rows.",
  "categories": [
    "AI",
    "Research"
  ],
  "stack": [
    "Python",
    "LightGBM",
    "XGBoost",
    "scikit-learn"
  ],
  "features": [
    "Compares seven model families with balanced accuracy",
    "Tunes class probability multipliers using out-of-fold predictions",
    "Investigates source-data rules, feature engineering, and model blending"
  ],
  "image": "/projects/student-health/overview.svg",
  "github": "https://github.com/shreyas463/kaggle-playground-s6e7"
},
  {
    id: "racklab",
    title: "RackLAB",
    problem:
      "Cloud infrastructure is invisible — most engineers never see how a data center physically stays alive.",
    solution:
      "A walkable, first-person 3D data-center simulator. Explore server halls in a thermal view, trigger cooling and power failures, and watch a live power chain (grid → UPS → generator) respond — all driven by a pure, unit-tested simulation core.",
    categories: ["Cloud", "Research"],
    stack: ["TypeScript", "Three.js", "React Three Fiber", "Zustand", "Vite", "Vitest"],
    features: [
      "Built a browser-based 3D simulation with 6 interactive racks and 36 servers, equipment inspectors, thermal views, and live dashboards; synchronized the scene and React interface through a shared Zustand store",
      "Lazy-loaded and prefetched the 3D bundle; kept per-frame animation outside React state updates and separated the fixed-timestep simulation from rendering, with CSS design tokens and reduced-motion support",
      "First-person exploration of 6 openable racks and 36 live-simulated servers with a thermal view",
      "Real-time power chain — utility grid, UPS batteries and diesel generator with realistic timing",
      "Pure, unit-tested simulation core (38 Vitest tests), with code-splitting that cut the initial payload 78% to a 64 kB gzip entry chunk",
      "CI gates deployment on lint, simulation and state-orchestration tests, and production builds",
    ],
    image: "/projects/racklab/poster.jpg",
    video: "/projects/racklab/demo.mp4",
    github: "https://github.com/shreyas463/rackLAB",
    demo: "https://shreyas463.github.io/rackLAB/",
    featured: true,
    architecture: [
      { component: "sim/ core", detail: "Pure, testable simulation model (thermal, power, load)" },
      { component: "Zustand store", detail: "Fixed-timestep tick and world state" },
      { component: "React Three Fiber", detail: "First-person 3D rendering of the facility" },
      { component: "React HUD", detail: "NOC dashboards, missions, beginner/engineer modes" },
    ],
  },
  {
    id: "walletlens",
    title: "WalletLens",
    problem:
      "Subscription trackers like Rocket Money charge a fee — or take a cut of the savings — just to tell you where your money already went.",
    solution:
      "A free, open-source alternative. It links a bank through Plaid, reads the rhythm of each merchant's charges to find what recurs, projects the next 30 days of cash, and learns when you get paid — so the thing that finds your wasted money isn't itself a subscription.",
    categories: ["Full Stack", "Automation"],
    stack: ["Next.js 16", "TypeScript", "PostgreSQL", "Plaid", "Tailwind CSS"],
    features: [
      "Built responsive spending dashboards and a transaction explorer with account/category filters, 50-row pagination, inline category editing, and reusable form, card, and loading components",
      "Debounced search by 250 ms and guarded state updates with request IDs so stale responses cannot overwrite newer results; reset pagination with filter changes and kept category controls accessible on narrow screens",
      "Recurrence engine detects subscriptions from charge rhythm rather than a list of known merchants — it catches rent and the gym, not just Netflix",
      "30-day forward calendar of every charge and deposit, with projected cash on hand and payday prediction",
      "Encrypted Plaid access tokens, bcrypt + JWT auth, and 188 tests over the detection engine",
    ],
    image: "/projects/walletlens/poster.jpg",
    video: "/projects/walletlens/demo.mp4",
    github: "https://github.com/shreyas463/WalletLens",
    demo: "https://wallet-lens-woad.vercel.app",
    featured: true,
    architecture: [
      { component: "Next.js App Router", detail: "Server components and route handlers" },
      { component: "recurrence.ts", detail: "Interval detection over merchant-grouped transactions" },
      { component: "insights.ts", detail: "Aggregates, category breakdown, 30-day forecast" },
      { component: "Plaid + crypto.ts", detail: "Bank sync with encrypted access tokens" },
      { component: "PostgreSQL", detail: "Accounts, transactions, and derived insights" },
    ],
  },
  {
    id: "tally",
    title: "Tally",
    problem:
      "Counting a firehose of analytics events is trivial until scale — then you either block on the database or quietly start losing events.",
    solution:
      "An event counting and analytics service written from scratch in Go. It accepts events without ever waiting on Postgres, batches writes behind an in-process queue, and answers \"how many today?\" from per-minute rollups instead of scanning millions of rows.",
    categories: ["Backend", "Cloud"],
    stack: ["Go", "PostgreSQL", "gRPC", "Kafka", "Prometheus", "Grafana", "Docker", "Kubernetes"],
    features: [
      "Queue-and-batch ingest that never blocks the caller; graceful shutdown drains every accepted event",
      "From-scratch HyperLogLog for unique-user counts — roughly 16 KB per event per day at ~1% error",
      "Per-client rate limiting, queue-full backpressure (503 + Retry-After), Prometheus metrics and pprof profiling",
      "A Kafka durable mode that commits offsets only after inserts land, verified by a chaos script that kills a worker mid-batch — 0 events lost",
    ],
    image: "/projects/tally/poster.jpg",
    video: "/projects/tally/demo.mp4",
    github: "https://github.com/shreyas463/tally",
    featured: true,
    architecture: [
      { component: "HTTP + gRPC ingest", detail: "Accepts events and returns immediately" },
      { component: "In-process queue", detail: "Buffers with backpressure instead of blocking" },
      { component: "Batch writers", detail: "One atomic CTE inserts, deduplicates, and increments rollups, so replays can't double-count" },
      { component: "Kafka durable mode", detail: "Offsets commit only after inserts land, so a crash replays instead of dropping" },
      { component: "Minute rollups", detail: "Pre-aggregated counts for instant range queries" },
      { component: "internal/hll", detail: "Hand-rolled HyperLogLog sketch per event per day" },
    ],
  },
  {
    id: "wc2026",
    title: "World Cup 2026 Predictor",
    problem:
      "World Cup predictions are usually hype — not evidence, and rarely honest about uncertainty.",
    solution:
      "A full-stack machine-learning app that predicts the 2026 World Cup. It rates all 48 nations from 49k real historical internationals, predicts any match, folds in fan sentiment, and runs thousands of Monte Carlo tournament simulations to estimate every team's odds of lifting the trophy.",
    categories: ["AI", "Full Stack"],
    stack: ["Python", "FastAPI", "scikit-learn", "React", "TypeScript", "Tailwind CSS"],
    features: [
      "Trained on 49k real internationals (1872–2026) with chronological train/val/test — ~0.61 accuracy",
      "Monte Carlo simulates the full 48-team tournament thousands of times for each team's title odds",
      "Live match predictor, the real recorded bracket, and a fan-sentiment model — deployed static",
    ],
    image: "/projects/wc2026/poster.jpg",
    video: "/projects/wc2026/demo.mp4",
    github: "https://github.com/shreyas463/2026-fifa-world-cup-final-predictor",
    demo: "https://shreyas463.github.io/2026-fifa-world-cup-final-predictor/",
    featured: true,
    architecture: [
      { component: "FastAPI backend", detail: "Match, simulation, bracket and sentiment endpoints" },
      { component: "ML pipeline", detail: "Elo replay + a validated classifier on real results" },
      { component: "Monte Carlo engine", detail: "Full 48-team tournament simulated thousands of times" },
      { component: "React frontend", detail: "9 pages with Recharts; static-export build" },
    ],
  },
  {
    id: "basis",
    title: "Basis",
    problem:
      "Most retail investors buy on hype and can't say why they own what they own.",
    solution:
      "An evidence-based investing workbench: deep stock research, honest statistical forecasts, and a $100k paper-trading engine with exact accounting — so you can practice a disciplined process before a single real dollar moves.",
    categories: ["Full Stack", "Backend"],
    stack: ["Next.js 15", "React 19", "TypeScript", "SQLite", "Drizzle ORM", "Tailwind CSS"],
    features: [
      "Built a stock-research workbench with sortable market tables, portfolio views, and interactive candlestick charts with range selection, indicator overlays, and crosshair readouts; reused typed UI components across screens",
      "Managed server state with TanStack Query and memoized derived chart data; added responsive layouts, loading skeletons, retryable errors, empty states, and source labels for delayed or synthetic market data",
      "Forecast Lab benchmarks statistical models (Damped Holt, AR) against a naive baseline by MAPE, surfacing a prediction only when it wins",
      "Ledger-correct paper trading — every buy, sell, and balance update reconciles exactly, and invalid trades are rejected before they touch state",
      "$100k paper-trading engine with real-time P/L, deep stock research, and technical alerts (RSI, moving averages)",
    ],
    image: "/projects/basis/poster.jpg",
    video: "/projects/basis/demo.mp4",
    github: "https://github.com/shreyas463/Stock-Analysis-platform",
    demo: "https://basis-retr.onrender.com/welcome",
    featured: true,
    architecture: [
      { component: "Next.js 15 app", detail: "Research, forecast lab, paper-trading UI" },
      { component: "Route handlers", detail: "Quotes, forecasts, orders, portfolio endpoints" },
      { component: "Forecast engine", detail: "Walk-forward validation against a naive baseline" },
      { component: "SQLite + Drizzle", detail: "Typed schema and migrations behind the trade ledger" },
      { component: "Docker + CI/CD", detail: "Containerized build and deploy on every push" },
    ],
  },
  {
    id: "resume-analyzer",
    title: "AI-Powered Resume Analyzer",
    problem:
      "Job seekers rarely get objective feedback on how a resume reads to screeners and ATS systems.",
    solution:
      "A resume analyzer and builder that scores across impact, skills, structure, ATS readiness, and writing — every check visible, matched against any job description, with a step-by-step builder and live PDF export. The deterministic scoring engine works without an AI key; optional Claude features propose rewrites that the same rules verify.",
    categories: ["AI", "Full Stack"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "unpdf", "Firebase", "Claude API", "Vitest"],
    features: [
      "Transparent scoring across 5 weighted categories with a letter grade (A+ to D)",
      "Job-description keyword matching and ATS-readiness analysis",
      "Step-by-step resume builder with templates and client-side PDF export",
      "Optional Claude bullet rewrites rechecked by deterministic rules, plus recruiter first impressions",
      "Vitest coverage of validation, scoring, keyword boundaries, and AI rewrite verification; CI gates tests, type checks, and production builds",
    ],
    image: "/projects/resume/poster.jpg",
    video: "/projects/resume/demo.mp4",
    github: "https://github.com/shreyas463/AI-Powered-Resume-Analyzer",
    demo: "https://aipoweredresume.netlify.app/",
    featured: true,
    architecture: [
      { component: "Next.js app", detail: "Builder and analyzer UI" },
      { component: "unpdf", detail: "Serverless-safe PDF text extraction through Next.js route handlers" },
      { component: "Scoring engine", detail: "Pure, deterministic scoring across 5 weighted categories" },
      { component: "Claude API", detail: "Optional rewrites verified by the scoring engine" },
      { component: "Firebase", detail: "Optional auth and saved resumes" },
    ],
  },
  {
    id: "spendwise",
    title: "SpendWise Desktop",
    problem:
      "Personal-finance apps demand cloud accounts and hand your bank data to third parties.",
    solution:
      "A local-first, fully offline desktop app that imports bank and credit-card statements (CSV or PDF) and turns them into categorized analytics, budgets, and a natural-language query interface — every byte processed on your own machine.",
    categories: ["Full Stack", "Automation"],
    stack: ["TypeScript", "Electron", "React", "Vite", "Tailwind CSS", "Recharts"],
    features: [
      "Smart CSV / PDF statement import with merchant extraction and ~150 auto-categorization rules",
      "Interactive dashboards, budgets with alerts, and exportable charts",
      "Natural-language query interface over your transactions",
    ],
    image: "/projects/spendwise/poster.jpg",
    video: "/projects/spendwise/demo.mp4",
    github: "https://github.com/shreyas463/spendwise-desktop",
    demo: "https://shreyas463.github.io/spendwise-desktop/",
    featured: true,
    architecture: [
      { component: "Electron shell", detail: "Cross-platform desktop runtime" },
      { component: "React + Vite UI", detail: "Dashboards, analytics, budgets" },
      { component: "CSV engine", detail: "Multi-format parsing + merchant extraction" },
      { component: "Rule engine", detail: "~150 built-in auto-categorization rules" },
      { component: "Local store", detail: "Offline JSON / localStorage — no cloud" },
    ],
  },
  {
    id: "freelycluely",
    title: "FreelyCluely",
    problem:
      "Cluely charges a monthly subscription for an AI overlay that watches your screen and listens to your calls.",
    solution:
      "A self-hostable macOS replica. A frameless, always-on-top panel that macOS excludes from screen capture, transcribes both your microphone and the meeting's system audio locally with Whisper, and streams an answer from whichever model you plug in.",
    categories: ["AI", "Full Stack"],
    stack: ["Electron", "JavaScript", "Whisper", "macOS APIs"],
    features: [
      "Overlay excluded from screen sharing via setContentProtection — invisible to Zoom, OBS, and screen recording",
      "Dual-channel capture labels your mic as You and system audio as Them, giving the model real conversational context",
      "Local Whisper transcription with pluggable Claude / GPT-4o / Gemini backends and a zero-config mock provider",
    ],
    image: "/projects/freely/poster.jpg",
    video: "/projects/freely/demo.mp4",
    github: "https://github.com/shreyas463/DontPayFREELY",
    featured: true,
    architecture: [
      { component: "Electron main", detail: "Frameless, always-on-top, content-protected window" },
      { component: "Audio capture", detail: "Mic and system audio via the app's screen-recording grant" },
      { component: "Local Whisper", detail: "On-device transcription with speaker labelling" },
      { component: "Provider layer", detail: "Swappable LLM backends, streamed token by token" },
    ],
  },
  {
    id: "formula1won",
    title: "Formula1Won",
    problem:
      "Path-planning behavior in dynamic traffic is hard to reason about without a visual sandbox.",
    solution:
      "A self-driving car simulation navigating dynamic traffic with greedy pathfinding and collision avoidance.",
    categories: ["AI", "Research"],
    stack: ["Python", "Pathfinding", "Simulation"],
    features: [
      "Greedy pathfinding through moving traffic",
      "Collision-avoidance system",
      "Configurable traffic density and scenarios",
    ],
    image: "/projects/formula1one/7.gif",
    github: "https://github.com/shreyas463/Formula1Won",
    demo: "https://formula1won.netlify.app/",
    featured: true,
  },
  {
    id: "livesketch",
    title: "LiveSketch",
    problem: "Remote teams need a zero-friction shared canvas that feels instant.",
    solution:
      "A collaborative whiteboard desktop app with real-time multi-user drawing over WebSockets.",
    categories: ["Full Stack", "Backend"],
    stack: ["Electron", "Socket.io", "Canvas API", "Node.js"],
    features: [
      "Real-time synchronized drawing across clients",
      "Desktop app packaged with Electron",
      "Low-latency updates via Socket.io rooms",
    ],
    image: "/projects/livesketch/4.3.png",
    github: "https://github.com/shreyas463/LiveSketch",
    demo: "https://live-sketch.vercel.app",
    featured: true,
  },
  {
    id: "paysmart",
    title: "PaySmart",
    problem:
      "Crowdfunding platforms ask backers to trust a middleman with the money — high fees, opaque spending, refunds at the platform's discretion.",
    solution:
      "An Ethereum crowdfunding contract that holds contributions in on-chain escrow. The campaign manager cannot move a single wei without majority approval from the people who paid in, and if the deadline passes with the target unmet, any contributor can reclaim their money.",
    categories: ["Backend", "Research"],
    stack: ["Solidity", "Ethereum", "Remix"],
    features: [
      "Contributor-majority voting gates every payment out of escrow",
      "Automatic refunds once the deadline passes with the target unmet",
      "Money leaves the contract in exactly two ways — a refund, or a payment the majority approved",
    ],
    image: "/projects/crowfund/poster.jpg",
    github: "https://github.com/shreyas463/crowfund",
  },
  {
    id: "epidmi",
    title: "Disease Spread Simulation",
    problem:
      "Epidemic dynamics are unintuitive; simple charts hide how network structure drives spread.",
    solution:
      "An agent-based and social-network-based simulation visualizing disease propagation through a population.",
    categories: ["Research", "AI"],
    stack: ["Python", "Agent-Based Modeling", "Network Science"],
    features: [
      "Agent-based and network-based propagation models",
      "Visual simulation of infection dynamics",
      "Tunable transmission and recovery parameters",
    ],
    image: "/projects/epidmi/6.gif",
    github: "https://github.com/shreyas463/epidmi",
  },
  {
    id: "biosearch",
    title: "BioSearch-CPP",
    problem:
      "Students couldn't easily find Cal Poly Pomona biology faculty by research area.",
    solution:
      "A domain-specific search engine indexing faculty by research interests and expertise for the CPP Biology Department.",
    categories: ["Backend", "AI"],
    stack: ["Python", "Information Retrieval", "Web Crawling"],
    features: [
      "Custom crawler and index over faculty pages",
      "Ranked search by research interest",
      "Built for a real university department",
    ],
    image: "/projects/cs5180/bio.gif",
    github: "https://github.com/shreyas463/BioSearch-CPP",
  },
  {
    id: "prenba",
    title: "PreNBA",
    problem: "Sports fans bounce between apps for Premier League and NBA player info.",
    solution:
      "A responsive web app unifying Premier League and NBA player stats and information.",
    categories: ["Full Stack"],
    stack: ["React", "REST APIs", "Vercel"],
    features: [
      "Unified player search across two leagues",
      "Live stats via sports data APIs",
      "Responsive, mobile-first UI",
    ],
    image: "/projects/sportsinfoapp/preview.gif",
    github: "https://github.com/shreyas463/PreNBA",
    demo: "https://pre-nba.vercel.app",
  },
  {
    id: "bartender",
    title: "The Bartender",
    problem: "Cocktail recipes are scattered and hard to browse by what you have on hand.",
    solution:
      "An interactive cocktail discovery app with a React front end and a Laravel + GraphQL backend over TheCocktailDB.",
    categories: ["Full Stack", "Backend"],
    stack: ["React", "Tailwind CSS", "Laravel", "GraphQL"],
    features: [
      "GraphQL API over TheCocktailDB",
      "Ingredient-based recipe discovery",
      "Polished, responsive UI",
    ],
    image: "/projects/bartender/Thebartender.gif",
    github: "https://github.com/shreyas463/TheBartender",
  },
  {
    id: "pokeinfo",
    title: "PokeInfo Hub",
    problem: "Pokémon data is deep but fragmented across wikis.",
    solution: "A comprehensive Pokémon information center with fast search and rich detail pages.",
    categories: ["Full Stack"],
    stack: ["React", "PokéAPI", "REST APIs"],
    features: ["Fast search across all generations", "Rich stat and evolution views"],
    image: "/projects/Pokemon/1.gif",
    github: "https://github.com/shreyas463/PokeInfo-Hub",
    demo: "https://pokeinfohub.netlify.app/",
  },
  {
    id: "virtual-art",
    title: "Virtual Art Gallery",
    problem: "Museum collections are hard to explore remotely.",
    solution:
      "An interactive gallery streaming artworks in real time from the MET Museum API.",
    categories: ["Full Stack", "Backend"],
    stack: ["React", "Node.js", "Express", "MongoDB"],
    features: [
      "Live artwork data from the MET API",
      "Curated browsing experience",
      "Express + MongoDB backend",
    ],
    image: "/projects/artg/art.gif",
    github: "https://github.com/shreyas463/Virtual-art",
  },
];

export const projectCategories: ProjectCategory[] = [
  "Full Stack",
  "Backend",
  "AI",
  "Cloud",
  "Automation",
  "Research",
];
