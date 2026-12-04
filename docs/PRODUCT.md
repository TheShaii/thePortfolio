# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Recruiters and hiring managers** checking whether the owner fits a full-stack or software engineering role.
- **Potential freelance clients** deciding whether the owner can build their app.

Both arrive from a CV, LinkedIn or a shared link, usually skim on a laptop or phone, and decide within seconds whether to read further.

## Product Purpose

A personal portfolio that shows who the owner is professionally, the apps they have shipped, their background, their CV, and how to get in touch. Success is a visitor opening an app, downloading the CV, or making contact.

## Positioning

A software engineer and full-stack developer (4+ years: React, TypeScript, C#/.NET, SQL Server, Azure, data warehousing, ETL, BI dashboards) who also ships real, live products as side projects, built with Claude Code. The side projects are about exploration and upskilling, not a separate business.

Title: "Software engineer" / "Full-stack developer". Never "enterprise engineer": the owner works on enterprise apps, but that is not their title.

## Operating Context

- The apps showcased, in this order: **TheNexus** (single sign-on for the other apps, plus a page listing every live app), **TheHunt** (job search workspace), **TheVault** (expense tracker with receipt OCR), and **TheSight** (Excel to interactive dashboard, offline).
- Sections: Apps, About, Resume/CV, Contact.

## Capabilities and Constraints

- Next.js (App Router, TypeScript) and Tailwind CSS, deployed to Vercel.
- Must work well on phones and laptops and respect reduced-motion preferences. The site is dark only (decided in milestone 3).
- Contact is email, GitHub and LinkedIn links (site only, not on the CV) and a contact form that emails the owner (milestone 7).

## Brand Commitments

- App names are written as TheSight, TheHunt, TheVault, TheNexus.
- The look was chosen from previews: black and gold with a bold sans and a graph-paper grid (see `docs/DESIGN.md`).

## Evidence on Hand

- CV: the public CV is `public/ShairaAndreaSantos_CV.pdf` (name, Quezon City, email; no address or phone), generated from a CV page kept in git history (see `docs/SETUP.md`). The old CV with the address and phone was deleted (milestone 6) and must never be published.
- App screenshots: supplied by the owner, kept in `src/assets/apps/`. Check every new one for personal data (the owner's email shows in signed-in screens) before it is committed.
- Live URLs: in `src/content/apps.ts`.
- No portrait photo, by choice (milestone 5). No testimonials, client logos or metrics beyond the CV; none may be invented.

## Product Principles

1. Show the real apps, not descriptions of them.
2. Lead with the software engineer; present the side projects as proof of curiosity and range.
3. Fast to skim: a visitor should know who, what and where to click within one screen.
4. Personal data stays minimal: no address or phone on the site.
