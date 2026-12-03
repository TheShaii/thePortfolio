// Site-wide copy. Name and email are placeholders until the real ones are provided.

export const person = {
  name: "Your Name",
  role: "Software engineer and full-stack developer",
  headline: ["Engineer by profession.", "Builder by passion."],
  tagline:
    "Software engineer with a passion for building practical applications, solving problems, and turning ideas into working products.",
  email: "hello@example.com",
};

// Section anchors on the home page (from the root, so they also work on app pages); About and Resume arrive in milestones 5 and 6.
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
