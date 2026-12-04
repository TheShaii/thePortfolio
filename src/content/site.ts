// Site-wide copy.

export const person = {
  name: "Shaira Andrea Santos",
  role: "Software engineer and full-stack developer",
  headline: ["Engineer by profession.", "Builder by passion."],
  tagline:
    "Software engineer with a passion for building practical applications, solving problems, and turning ideas into working products.",
  email: "shairaandreasantos@gmail.com",
};

// Section anchors on the home page (from the root, so they also work on app pages).
export const navLinks = [
  { label: "Apps", href: "/#apps" },
  { label: "About", href: "/#about" },
  { label: "Resume", href: "/#resume" },
  { label: "Contact", href: "/#contact" },
];

// The CV PDF in public/, made from the CV page (see docs/SETUP.md, "Update the CV").
export const cvFile = { href: "/ShairaAndreaSantos_CV.pdf", downloadName: "ShairaAndreaSantos_CV.pdf" };

export const heroActions = {
  primary: { label: "See all four apps", href: "#apps" },
  secondary: { label: "Download CV" },
};

export const footer = {
  cta: "Good things start here.",
  ctaHint: "Send me a message",
};

// The contact pop-up opened by the footer heading.
export const contactForm = {
  title: "Let's connect.",
  close: "Close",
  name: "Name",
  namePlaceholder: "Your name",
  email: "Email",
  emailPlaceholder: "you@example.com",
  message: "Message",
  messagePlaceholder: "Got something to talk about?",
  send: "Send message",
  sending: "Sending…",
  sent: "Thanks, your message is on its way. I'll reply by email.",
  invalid: "Please add your name, a valid email and a message of at least 10 characters.",
  tooMany: "Too many messages from here. Please try again in a few minutes.",
  failed: "Sorry, it couldn't be sent. Please email me directly:",
};

// The page shown for an address that doesn't exist.
export const notFoundPage = {
  code: "404",
  heading: "This page could not be found.",
  body: "The link may be old or mistyped. Everything I've built is on the home page.",
  home: "Back to the home page",
};

// Profiles linked in the footer (site only; the CV keeps just the email).
export const socials = [
  { label: "GitHub", href: "https://github.com/TheShaii" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/shaira-andrea-santos-60245b18a/" },
];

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

export const resume = {
  heading: "How I got here",
  download: "Download CV",
  // From the CV. The last entry is shown in gold.
  timeline: [
    { year: "2019", title: "BA Information Technology", place: "CAP College Foundation" },
    { year: "2021", title: "Software Engineer", place: "Accenture" },
    { year: "2022", title: "Application Developer", place: "Accenture" },
    { year: "2023", title: "Software Engineer", place: "Indra Philippines" },
    { year: "2025", title: "Diploma in Computer Science", place: "UP Open University" },
    { year: "2026", title: "Four live apps, built with Claude Code", place: "TheNexus" },
  ],
};
