# Design

Chosen on 2026-12-04 from the side-by-side previews (milestone 2): **Option L4 · Zoom into the terminal**, with a graph-paper grid (picked on 2026-12-04 from a follow-up grid comparison).
In short: Option B's black and gold, Option A's bold sans headlines, a full-screen headline that you scroll "through" into a live prompt terminal.

## Mock-up

The chosen preview was kept as a working mock-up at `/previews/q` while the site was built, then deleted before release (milestone 9, user's choice). It can be viewed again with `git checkout 5a72b84 -- src/app/previews/q`.

App screenshots are in `src/assets/apps/` (shared with the real site), imported rather than served from `public/` so a changed screenshot gets a new URL instead of a cached old one.

The real site is built in `src/components/` (see `docs/SETUP.md`).

## Colour tokens

Dark only. Defined as CSS custom properties on the page root.

| Token | Value | Use |
|---|---|---|
| `--bg` | `#0b0a08` | Page background |
| `--panel` | `#15130f` | Cards, terminal, timeline cards |
| `--ink` | `#f2ece0` | Main text, headline line 1 |
| `--muted` | `#a29a8a` | Body copy, nav, secondary text |
| `--line` | `#2e2920` | Borders and dividers |
| `--accent` | `#d4a93c` | Gold: headline line 2, primary button, highlights, grid light |
| `--on-accent` | `#0b0a08` | Text on gold |

The gold matches the user's live apps (TheSight, TheHunt, TheVault, TheNexus), which are all black and gold.

## Type

| Role | Font | Settings |
|---|---|---|
| Display (headings, stack rows, timeline years) | Bricolage Grotesque | weight 800, tracking −0.035em |
| Body | Inter | 400; buttons 600 |
| Terminal / code | JetBrains Mono | 400–500 |

All loaded with `next/font/google`. Hero headline: `clamp(3rem, 10.5vw, 10rem)`, line-height 0.88, centred on desktop and left-aligned on phones.

## Spacing and shape

- Content width `max-w-7xl` (80rem) with a 24px (`px-6`) side gutter.
- Sections: 112–128px vertical padding (`py-28` / `py-32`).
- Radius: cards and terminal 16px (`rounded-2xl`); buttons and pills fully rounded.
- Buttons: min height 48px, 24px side padding. Primary = gold fill; secondary = 1px `--line` border.
- Gap from the hero buttons to the terminal: 24px.

## Page structure

1. Header: name (display font) left, nav (Apps, About, Resume, Contact) right; on phones a burger menu instead (milestone 9). Sticky at the top (`--bg` at 85% with a blur and a `--line` bottom border), above the pinned hero and timeline (milestone 7).
2. Hero (ZoomHero): headline "Engineer by profession. / **Builder by passion.**", tagline, "See all four apps" and "Download CV" buttons, the prompt terminal below. Graph paper behind it.
3. How I got here (`#resume`): heading with a "Download CV" button, horizontal timeline cards that slide sideways while pinned (the last one gold); a grid with reduced motion (milestone 6).
4. About: "The day job keeps me *precise.* The side projects keep me curious." with the two About paragraphs.
5. Tech stack: two rows of the stack in the display font, the second in gold.
6. Live now: the four apps, in this order: TheNexus, TheHunt, TheVault, TheSight (the terminal cycles in the same order). Built as alternating rows (milestone 4).
7. Footer (`#contact`, compact: 40px top and bottom padding): "Good things start here." opens the contact pop-up, with the email address (a mailto link) under it; GitHub and LinkedIn as round icon buttons (56px, open in a new tab) on the right, under it on phones (milestone 7).

Copy lives in `src/content/`.

## Motion

Easing for entrances and hovers: `cubic-bezier(0.16, 1, 0.3, 1)`.

- **Entrances:** headline lines rise from a mask (1100ms, 110ms stagger); supporting copy blurs in (900ms).
- **Hero zoom (desktop, 768px+):** the hero pins right under the sticky header from the first scroll, for 1.4 screens of scrolling (scrub 0.7). The headline scales to 3.2× while it blurs and fades; the terminal starts at scale 0.55, tilted 28° (rotateX), from its top edge 24px under the buttons, and rises to full size in the centre. On phones the hero is a plain stack with no pin.
- **Prompt terminal:** the `build …` line wraps instead of cutting off with "…" (user request, after release): 2 lines on a 430px phone, 3 at 360–390px, 4 only on a 320px phone; one line on laptops. The line is always as tall as the longest prompt, so the screenshot under it never jumps while it types. It opens with TheNexus already shown (no typing first, screenshot loaded with priority and without the assemble effect) so the biggest thing on a phone paints at once (milestone 9, option B of two previews); from the next app on it types `build <prompt>` (14ms per letter), "building" for 0.6s, decodes the app name (0.5s), wipes the screenshot in, holds 2.2s, then moves to the next app. Pause/play button and app dots; it stops when off screen or the tab is hidden.
- **Graph-paper grid:** fine lines every 16px (35% strength) with a stronger line every 64px, at 9% of `--ink`. Shown behind the hero (fading out towards the bottom) and from About through Live now (fading in at the top). How I got here, the tech stack band and the footer stay plain. On desktop a 260px gold light (60% `--accent`) follows the cursor and stays under it while scrolling. The lines are painted as background gradients (not a masked solid layer), so accessibility checkers measure the real background (milestone 8).
- **Timeline:** pinned and scrolled sideways (scrub 0.8) for as far as the cards are wide, with a gold progress line filling in. With reduced motion: no pin, the cards sit in a 1, 2 or 3 column grid.
- **Tech stack:** both rows drift on their own in opposite directions at 90px per second, looping seamlessly (no scroll link).
- **Hover/press:** buttons scale to 0.97 when pressed; links and cards change colour on hover.
- **Reduced motion:** no pin or zoom, the stack rows and prompt stand still, entrances fade only.

## Decisions

- Dark only: no light theme (milestone 3, 2026-12-04).
- Apps showcase (milestone 4, 2026-12-04): **option C, alternating rows**, chosen from three previews (A list with hover screen, B cards, C alternating rows). One wide row per app: screenshot (7 of 12 columns, its own aspect ratio, never cropped) and text (5 columns) swapping sides; mono index and kind, name, gold tagline, summary, tech tags, "Open <app>" (live site, new tab) and "How it works" (detail page). Graph-paper grid fades in behind the section.
- Each app has a detail page at `/apps/<slug>`: title and tagline, Open button, full screenshot, "What it does", "Built with", and a "Next app" link.
- About (milestone 5, 2026-12-04): text only, **no photo** (user's choice). Built as in the mock-up; the skills band (two drifting rows at 90 px/s, still with reduced motion) follows it. Screen readers get the skills as a plain list; the moving rows are hidden from them. One graph-paper ground fades in at About and runs behind About, skills and Live now.
- Hero terminal screen area is 2:1 (was 16:10 in the mock-up) so the full-width app screenshots aren't trimmed at the sides; TheHunt's older 16:10 screenshot loses a little at the bottom.
- CV (milestone 6): **design A, Classic**, chosen from three previews. White A4, one column, Inter, dark-gold (#8a6510) section labels (the site gold is too light on paper), " | " separators; built to be ATS-friendly. Its source page was removed before release; restore it from git to edit (see `docs/SETUP.md`).
- How I got here (milestone 6, 2026-12-04): built as in the mock-up and placed right after the hero; six cards from the CV (2019 to 2026), the last one ("Four live apps, built with Claude Code") gold. "Download CV" in its heading row and in the hero, both saving `ShairaAndreaSantos_CV.pdf`.
- Real name and email shown on the site (milestone 6, user's choice), matching the CV.
- Contact (milestone 7, 2026-12-04): **option C, round icon buttons**, chosen from three footer previews (A text links under the email, B three large links in a row, C icon buttons). GitHub and LinkedIn on the site only, not on the CV (user's choice). Profile URLs in `socials` in `src/content/site.ts`; icons (Simple Icons paths) in `src/components/SocialIcon.tsx`. Previews deleted.
- Contact form (milestone 7, 2026-12-04): **option A, pop-up**, chosen from three previews (A pop-up, B its own Contact page, C the footer opening into the form). "Good things start here." (footer heading, user's wording; was "Let's build something") opens it; the pop-up's own title is "Let's connect." and the message box hint reads "Got something to talk about?". Clickable cue (user's choice): a gold outline manicule after the heading, an old printer's pointing hand with a shirt cuff, tilted to point up-left (option 4 of five pointer previews: outline link hand, cartoon glove, duotone hand, manicule, minimal finger; drawn for the site, not a stock icon), its fingertip at the full stop, tapping up-left every 1.8s while a thin ring ripples from the fingertip (every 0.9s on hover; still and without the ring with reduced motion; placed absolutely so it never changes the line height), and a small gold mono label "Send me a message" (underlined on hover) that fades in above the heading on hover or keyboard focus while the heading turns gold; on touch screens the label is always shown. The email address under the heading stays a mailto link. Panel `--panel`, 16px radius, max 36rem wide, backdrop `--bg` at 70% with a blur; fields 48px tall with a gold focus border; gold "Send message" button; status line under it. Copy in `contactForm` in `src/content/site.ts`.
- Tab icon (2026-12-04, user's choice): TheNexus logo (gold hexagon), copied from TheNexus's `src/app/favicon.ico` (16 to 64px) into `src/app/favicon.ico`, replacing the Next.js default.
- Phone menu (milestone 9, 2026-12-04, user's choice: "a burger menu"): a 48px round button with three lines that turn into an ✕; it drops a solid panel under the sticky header with the four links in the display font (64px rows, dividers). A link or Esc closes it; hidden from 768px up, where the inline nav shows.
- 404 page (milestone 9): header, "404" in gold mono, "This page could not be found.", a short line and a gold "Back to the home page" button over the graph paper, then the footer. Copy in `notFoundPage`.
- Sharing card (milestone 9): `src/app/opengraph-image.png`, 1200×630, the hero headline (cream and gold) on graph paper with the name and "Four live apps · built with Claude Code" in mono. App pages share their own screenshot instead.
- Screenshots render at quality 90 (`images.qualities` in `next.config.ts`); 75 softens small UI text.

## Open points

- Optional: a 2:1 TheHunt screenshot, so it fills the terminal like the other three.
