// The live apps, in display order.

import type { StaticImageData } from "next/image";
import thehunt from "@/assets/apps/thehunt.png";
import thenexus from "@/assets/apps/thenexus.jpg";
import thesight from "@/assets/apps/thesight.jpg";
import thevault from "@/assets/apps/thevault.jpg";

export type App = {
  slug: string;
  name: string;
  line: string;
  summary: string;
  image: StaticImageData;
  url: string;
  kind: string;
  // What the hero terminal "asks Claude to build" for this app.
  prompt: string;
  // Main technologies, taken from each app's own repo.
  tech: string[];
};

export const apps: App[] = [
  {
    slug: "thenexus",
    name: "TheNexus",
    line: "One account. Every app.",
    summary: "The home of my Claude Code apps: one account with email-code sign-up, and \"Continue with TheNexus\" single sign-on for the others.",
    image: thenexus,
    url: "https://thenexus-sand.vercel.app/",
    kind: "Platform",
    prompt: "one account and sign-in for all my apps",
    tech: ["Next.js", "TypeScript", "Supabase Auth (OAuth 2.1 / OIDC)", "Tailwind CSS", "shadcn/ui", "Zod"],
  },
  {
    slug: "thehunt",
    name: "TheHunt",
    line: "Hunt smarter. Get hired faster.",
    summary: "Track applications on a drag-and-drop board, with follow-up reminders, interview planning, a calendar and a printable CV builder.",
    image: thehunt,
    url: "https://thehunt-eosin.vercel.app/dashboard",
    kind: "Career",
    prompt: "track every job application and follow-up",
    tech: ["React", "Vite", "Supabase", "TanStack Query", "dnd-kit", "Tailwind CSS", "shadcn/ui"],
  },
  {
    slug: "thevault",
    name: "TheVault",
    line: "Snap the receipt. See where it all goes.",
    summary: "Reads receipts, bills and e-wallet screenshots, pulls out the merchant, date and total, warns about duplicates, and tracks monthly budgets.",
    image: thevault,
    url: "https://thevault-theshaii.vercel.app/login",
    kind: "Finance",
    prompt: "read my receipts and show where the money goes",
    tech: ["Next.js", "TypeScript", "Supabase", "Tesseract.js OCR", "pdf.js", "Gemini API", "Recharts"],
  },
  {
    slug: "thesight",
    name: "TheSight",
    line: "Excel to interactive dashboard, in seconds.",
    summary: "Finds every table in an Excel or CSV file, suggests charts and builds a dashboard. Your data never leaves your computer, and it runs offline too.",
    image: thesight,
    url: "https://thesightapp.vercel.app/",
    kind: "Analytics",
    prompt: "turn any Excel export into a dashboard, offline",
    tech: ["Vanilla JavaScript", "Apache ECharts", "SheetJS", "Single offline HTML file"],
  },
];
