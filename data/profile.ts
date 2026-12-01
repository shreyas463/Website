export const profile = {
  name: "Shreyas Chaudhary",
  monogram: "SC",
  headline: "Software Engineer",
  tagline:
    "Software Engineer building AI-powered products, agentic workflows, and scalable software systems. Engineering experience across WebPT, Walgreens, and Method.",
  roles: [
    "Full-Stack Engineering",
    "Backend Systems",
    "AI Engineering",
    "Cloud Applications",
    "Test Automation",
  ],
  location: "San Mateo, CA, USA",
  email: "shreyaschaudhary3@gmail.com",
  schoolEmail: "shreyasc@cpp.edu",
  availability: "Open to software engineering opportunities",
  currentRole: "Software Development Engineer in Test @ WebPT",
  social: {
    github: "https://github.com/shreyas463",
    linkedin: "https://www.linkedin.com/in/shreyaschaudharysc/",
    scholar: "https://scholar.google.com/citations?hl=en&user=gZP2TpoAAAAJ",
  },
  githubUsername: "shreyas463",
  siteUrl: "https://shreyaschaudhary.netlify.app",
  about: {
    intro:
      "I'm a software engineer working across full-stack development, backend systems, test automation, and AI-powered applications. I like turning ambiguous problems into clean, testable systems — and owning quality end to end.",
    highlights: [
      {
        label: "Scale",
        text: "Built distributed systems powering 8,000+ pharmacies nationwide",
      },
      {
        label: "Research",
        text: "4 peer-reviewed publications across autonomous vehicles, deep learning, and computer vision",
      },
      {
        label: "Academics",
        text: "M.S. Computer Science, Cal Poly Pomona — 4.0 GPA",
      },
      {
        label: "Range",
        text: "From React frontends to ROS2 robots to dark-web threat-intel pipelines",
      },
    ],
    interests: [
      "Distributed backend systems",
      "AI-enabled products",
      "Platform & developer tooling",
      "Quality engineering at scale",
    ],
    focus:
      "Currently focused on backend, full-stack, and forward-deployed engineering roles where I can own technically complex systems in production.",
    timeline: [
      { year: "2026", event: "Sep — Joined WebPT as a Software Development Engineer in Test" },
      { year: "2026", event: "Mar — Full-time Software Engineer at Walgreens" },
      { year: "2025", event: "Aug — Joined Walgreens as a Software Development Engineer in Test Intern" },
      { year: "2025", event: "Jun — Full-Stack Engineering Intern at Method" },
      { year: "2025", event: "May — Graduated, M.S. Computer Science, Cal Poly Pomona (4.0 GPA)" },
      { year: "2024", event: "SWE intern at Method" },
      { year: "2024", event: "Autonomous vehicle research at Cal Poly" },
      { year: "2023", event: "B.E. Computer Science · Started M.S. in California" },
    ],
  },
  testimonial: {
    quote:
      "I was lucky to mentor Shreyas during the 2024 summer internship program by GlobalLogic / Method. I was genuinely impressed by the level of commitment he has shown, curiosity and team spirit. He was able to deliver high quality solutions in the multi-team environment, that not only showcased his technical abilities but strong collaborative skills!",
    author: "Artem Paskhin",
    title: "Director, Engineering at GlobalLogic",
    linkedin: "https://www.linkedin.com/in/artempaskhin/",
    image: "/images/artem.jpeg",
    context: "GlobalLogic · 2024 Summer Internship",
  },
  photo: "/images/betterpic.jpg",
} as const;

export type Profile = typeof profile;
