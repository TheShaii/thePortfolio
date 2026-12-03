// Site-wide copy. Name and email are placeholders until the real ones are provided.

export const person = {
  name: "Your Name",
  role: "Software engineer and full-stack developer",
  headline: ["Engineer by profession.", "Builder by passion."],
  tagline:
    "Software engineer with a passion for building practical applications, solving problems, and turning ideas into working products.",
  email: "hello@example.com",
};

// Section anchors on the home page (from the root, so they also work on app pages); Resume arrives in milestone 6.
export const navLinks = [
  { label: "Apps", href: "/#apps" },
  { label: "About", href: "/#about" },
  { label: "Resume", href: "/#resume" },
  { label: "Contact", href: "/#contact" },
];

export const heroActions = {
  primary: { label: "See all four apps", href: "#apps" },
  secondary: { label: "Download CV", href: "#resume" },
};

export const footer = {
  cta: "Let's build something",
};

export const liveApps = {
  heading: "Live now",
  note: "04 apps · built with Claude Code",
};

export const appDetail = {
  back: "All apps",
  whatItDoes: "What it does",
  builtWith: "Built with",
  nextApp: "Next app",
};

export const about = {
  // The heading reads: "<before><accent><after>", with the accent word in gold.
  heading: { before: "The day job keeps me ", accent: "precise.", after: " The side projects keep me curious." },
  paragraphs: [
    "With 4+ years of experience building, deploying, and supporting web applications using React, TypeScript, C#/.NET, and SQL Server, I enjoy owning a change from requirement to production — building it, testing it, shipping it, and making sure it works after release.",
    "Outside of work, I've designed, built, and deployed four live applications using Claude Code, bringing them together under one platform: TheNexus. Each project pushed me to explore something new, solve unfamiliar problems, and learn beyond what my day-to-day work demands.",
  ],
};

// Skills from the 2026 CV, shown in the drifting stack band.
export const skills = {
  label: "Skills",
  items: [
    "Claude Code",
    "React",
    "TypeScript",
    "C#",
    ".NET",
    "ASP.NET Core",
    "SQL Server",
    "Supabase",
    "REST APIs",
    "Python",
    "Vercel",
    "GitHub",
    "Azure",
    "ETL",
    "Data warehousing",
    "Qlik Cloud",
    "Power BI",
  ],
};
