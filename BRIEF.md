# OS 212 — Complete Branding + Website Rebuild Brief

Read this file fully before doing anything. You are rebuilding the OS 212 studio landing into a complete, professional brand + site. Work in this repo (`~/projects/os212-site`). Commit locally with git (do NOT push).

## What OS 212 is
Software studio + AI-agent agency, Casablanca, Morocco. One place a company gets everything digital. Current phase = START: winning first local clients (businesses, agencies, SMEs) through warm intros. The site's job: make a Moroccan business owner trust OS 212 enough to start a conversation.

## Hard rules (locked)
- Brand names, exact: primary **OS 212**; legal alternates "OmniSolution 212", "OS 212 Digital". NEVER use "OmniRise" (old brand, stale).
- Offers are a fixed menu — do not invent offers/prices: Landing 7 days / Website 10 days / CRM 21–30 days / Custom platform 10,000–30,000 MAD.
- Proof (real, do not embellish): vet clinic website — delivered 10 days, 2,500 MAD, paid, happy; ETS Business Management Suite (custom platform, in production); ELOS (custom dev).
- Public copy: broad developer/studio positioning. No Islamic-finance history, no personal info, no invented client logos or testimonials.
- Contact section: KEEP placeholders (`[email à compléter]` / `[téléphone / WhatsApp à compléter]`) — real details come later. Style the placeholders to look intentional, not broken.
- Bilingual: French default + English toggle. Use `data-fr`/`data-en` attributes + one toggle function (existing pattern). Keep this pattern; no i18n framework.
- Static files only: HTML/CSS/vanilla JS. No build step, no framework, no external CDNs (must work offline). Google Fonts is NOT allowed — use a system font stack done well.

## Design bar
Stripe / Linear / Vercel grade. Minimalistic, professional, calm motion (subtle fade/slide on scroll via IntersectionObserver, prefers-reduced-motion respected). Removing clutter beats adding. Zero layout twitch. Fully responsive (360px → 1440px). Dark-mode aware via `prefers-color-scheme` is a plus, not required.

## Branding deliverables (build all, as SVG + CSS, in-repo)
1. **Logo/mark**: an angular, confident SVG mark + wordmark for "OS 212". Original work — must not resemble any red/green angular emblem you may find in other projects. SVG in `assets/`, used inline in the header and footer. Also `assets/favicon.svg`.
2. **Palette**: define a full design-token set (CSS custom properties): background layers, foreground, muted, borders, one primary accent + one supporting accent, semantic colors. Cohesive with a Moroccan-modern, tech-studio feel. The current green/red (#1c5f40/#bb2322) may be kept, refined, or replaced — your call, but commit to a coherent system.
3. **Typography system**: scale (display/h1/h2/body/small), weights, tracking — system stack only.
4. **Favicon + social**: `favicon.svg`, plus Open Graph + Twitter meta tags. OG images need PNG — if you can generate one with available tools, do; otherwise note it as pending in BRANDING-NOTES.md.

## Site structure (rebuild/expand index.html)
- Header: mark + wordmark, nav, language toggle — sticky, quiet.
- Hero: strong one-line promise, subline, single CTA. Maybe a subtle abstract SVG motif.
- Sections: Services (4 lines), Offers (fixed menu with prices/delays), Proof (the 3 real projects), Why OS 212 (short: fixed prices, deadlines kept, one point of contact, Morocco-based), Process (call → fixed quote → build → live), FAQ (4–6 questions a Moroccan SME owner would actually ask, FR+EN), Contact, Footer (OS 212 — OmniSolution 212 · Casablanca).
- All copy FR + EN, professionally written, no lorem.

## Quality gates before you finish
- Valid HTML, no JS errors (test the toggle logic by reading it carefully), works at 360/768/1440 widths.
- `git add -A && git commit` with a clear message.
- Write BRANDING-NOTES.md: palette tokens, type scale, logo rationale, pending items (contact details, og:image PNG).

## When you truly cannot proceed without the user
Write your questions (max 4, each with 2–3 proposed answers) to `QUESTIONS.md` and stop. Do not block on trivia — pick the best default, note it in BRANDING-NOTES.md, and keep going. Prefer defaults over questions.
