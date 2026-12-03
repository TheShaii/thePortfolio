// The live apps, in display order.

export type App = {
  name: string;
  line: string;
  summary: string;
  image: string;
  url: string;
  kind: string;
  // What the hero terminal "asks Claude to build" for this app.
  prompt: string;
};

export const apps: App[] = [
  {
    name: "TheNexus",
    line: "One account. Every app.",
    summary: "The home of my Claude Code apps: one account with email-code sign-up, and \"Continue with TheNexus\" single sign-on for the others.",
    image: "/apps/thenexus.png",
    url: "https://thenexus-sand.vercel.app/",
    kind: "Platform",
    prompt: "one account and sign-in for all my apps",
  },
  {
    name: "TheHunt",
    line: "Hunt smarter. Get hired faster.",
    summary: "Track applications on a drag-and-drop board, with follow-up reminders, interview planning, a calendar and a printable CV builder.",
    image: "/apps/thehunt.png",
    url: "https://thehunt-eosin.vercel.app/dashboard",
    kind: "Career",
    prompt: "track every job application and follow-up",
  },
  {
    name: "TheVault",
    line: "Snap the receipt. See where it all goes.",
    summary: "Reads receipts, bills and e-wallet screenshots, pulls out the merchant, date and total, warns about duplicates, and tracks monthly budgets.",
    image: "/apps/thevault.png",
    url: "https://thevault-theshaii.vercel.app/login",
    kind: "Finance",
    prompt: "read my receipts and show where the money goes",
  },
  {
    name: "TheSight",
    line: "Excel to interactive dashboard, in seconds.",
    summary: "Finds every table in an Excel or CSV file, suggests charts and builds a dashboard. Your data never leaves your computer, and it runs offline too.",
    image: "/apps/thesight.png",
    url: "https://thesightapp.vercel.app/",
    kind: "Analytics",
    prompt: "turn any Excel export into a dashboard, offline",
  },
];
