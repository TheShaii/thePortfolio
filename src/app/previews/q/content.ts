// Copy for the design mock-up (chosen in milestone 2; see docs/DESIGN.md).
// Name and email are placeholders; role, apps, timeline and skills come from the 2026 CV.

import type { StaticImageData } from "next/image";
import thehunt from "@/assets/apps/thehunt.png";
import thenexus from "@/assets/apps/thenexus.jpg";
import thesight from "@/assets/apps/thesight.jpg";
import thevault from "@/assets/apps/thevault.jpg";

export type App = {
  name: string;
  line: string;
  summary: string;
  image: StaticImageData;
  url: string;
  kind: string;
  prompt: string;
};

export const person = {
  name: "Your Name",
  role: "Software engineer and full-stack developer",
  tagline:
    "Software engineer with a passion for building practical applications, solving problems, and turning ideas into working products.",
  intro:
    "With 4+ years of experience building, deploying, and supporting web applications using React, TypeScript, C#/.NET, and SQL Server, I enjoy owning a change from requirement to production — building it, testing it, shipping it, and making sure it works after release.",
  sideProjects:
    "Outside of work, I've designed, built, and deployed four live applications using Claude Code, bringing them together under one platform: TheNexus. Each project pushed me to explore something new, solve unfamiliar problems, and learn beyond what my day-to-day work demands.",
  email: "hello@example.com",
};

export const apps: App[] = [
  {
    name: "TheNexus",
    line: "One account. Every app.",
    summary: "The home of my Claude Code apps: one account with email-code sign-up, and \"Continue with TheNexus\" single sign-on for the others.",
    image: thenexus,
    url: "https://thenexus-sand.vercel.app/",
    kind: "Platform",
    prompt: "one account and sign-in for all my apps",
  },
  {
    name: "TheHunt",
    line: "Hunt smarter. Get hired faster.",
    summary: "Track applications on a drag-and-drop board, with follow-up reminders, interview planning, a calendar and a printable CV builder.",
    image: thehunt,
    url: "https://thehunt-eosin.vercel.app/dashboard",
    kind: "Career",
    prompt: "track every job application and follow-up",
  },
  {
    name: "TheVault",
    line: "Snap the receipt. See where it all goes.",
    summary: "Reads receipts, bills and e-wallet screenshots, pulls out the merchant, date and total, warns about duplicates, and tracks monthly budgets.",
    image: thevault,
    url: "https://thevault-theshaii.vercel.app/login",
    kind: "Finance",
    prompt: "read my receipts and show where the money goes",
  },
  {
    name: "TheSight",
    line: "Excel to interactive dashboard, in seconds.",
    summary: "Finds every table in an Excel or CSV file, suggests charts and builds a dashboard. Your data never leaves your computer, and it runs offline too.",
    image: thesight,
    url: "https://thesightapp.vercel.app/",
    kind: "Analytics",
    prompt: "turn any Excel export into a dashboard, offline",
  },
];

export const stack = [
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
];

export const timeline = [
  { year: "2019", title: "BA Information Technology", place: "CAP College Foundation" },
  { year: "2021", title: "Software Engineer", place: "Accenture" },
  { year: "2022", title: "Application Developer", place: "Accenture" },
  { year: "2023", title: "Software Engineer", place: "Indra Philippines" },
  { year: "2025", title: "Diploma in Computer Science", place: "UP Open University" },
  { year: "2026", title: "Four live apps, built with Claude Code", place: "TheNexus" },
];

export const navLinks = ["Apps", "About", "Resume", "Contact"];

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
