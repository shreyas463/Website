export interface Repo {
  name: string;
  description: string;
  url: string;
  language: string;
  stars: number;
}

/**
 * Static fallback shown when the GitHub API is unavailable or rate-limited.
 * Mirrors the featured repositories as of November 2026.
 */
export const fallbackRepos: Repo[] = [
{
  "name": "tiny-llm",
  "description": "Understanding language models means building and measuring the training loop yourself.",
  "url": "https://github.com/shreyas463/tiny-llm",
  "language": "Python",
  "stars": 0
},
{
  "name": "Medu",
  "description": "Learning hieroglyphs is easier when you can explore and arrange the signs.",
  "url": "https://github.com/shreyas463/medu",
  "language": "TypeScript",
  "stars": 0
},
{
  "name": "Festivs",
  "description": "A holiday greeting should feel personal and be easy to share.",
  "url": "https://github.com/shreyas463/festivs",
  "language": "TypeScript",
  "stars": 0
},
{
  "name": "EvalForge",
  "description": "Continuous evaluation and regression gates for AI applications.",
  "url": "https://github.com/shreyas463/EvalForge",
  "language": "Python",
  "stars": 0
},
  {
    name: "WalletLens",
    description: "Free, open-source Rocket Money — Plaid sync and subscription detection.",
    url: "https://github.com/shreyas463/WalletLens",
    language: "TypeScript",
    stars: 0,
  },
  {
    name: "tally",
    description: "High-throughput event counting service in Go with from-scratch HyperLogLog.",
    url: "https://github.com/shreyas463/tally",
    language: "Go",
    stars: 0,
  },
  {
    name: "rackLAB",
    description: "Walkable 3D data-center simulator with live thermal and power chains.",
    url: "https://github.com/shreyas463/rackLAB",
    language: "TypeScript",
    stars: 0,
  },
  {
    name: "2026-fifa-world-cup-final-predictor",
    description: "Knockout-stage World Cup predictor with an interactive bracket.",
    url: "https://github.com/shreyas463/2026-fifa-world-cup-final-predictor",
    language: "TypeScript",
    stars: 1,
  },
  {
    name: "Stock-Analysis-platform",
    description: "Basis — evidence-based investing workbench, Next.js 15 + SQLite/Drizzle.",
    url: "https://github.com/shreyas463/Stock-Analysis-platform",
    language: "TypeScript",
    stars: 1,
  },
  {
    name: "AI-Powered-Resume-Analyzer",
    description: "Resume builder with transparent scoring and ATS analysis.",
    url: "https://github.com/shreyas463/AI-Powered-Resume-Analyzer",
    language: "TypeScript",
    stars: 0,
  },
];

// Keep projects removed from the portfolio out of the live activity cards too.
export const excludedGithubRepos = new Set([
  "jobscout",
  "pagelens",
  "sticky-notepad",
  "opspulse-monitoring-dashboard-with-discord-gmail-alerts",
  "pokemon-tcg-ai-agent",
  "ai-agent-security-multistep-attacks",
  "kaggle-playground-s6e7",
]);
