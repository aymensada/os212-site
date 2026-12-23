# OS 212 — Branding notes

Brand system and site rebuild for **OS 212** (OmniSolution 212 · Casablanca).
Everything is static: hand-written HTML, CSS and vanilla JS in `assets/`. No build step, no framework, no CDN, no web font.

## 1. Logo

**Files:** `assets/logo.svg` (mark + wordmark), `assets/logo-mark.svg` (mark only), `assets/favicon.svg`, `assets/apple-touch-icon.png`.

The mark is an octagon split in two by a stepped channel.

- **The shape.** An octagon is the base grid of Moroccan tilework: squares set at 45°. It reads as a precise, solid tile rather than a soft app icon.
- **The reading.** The octagon is an angular **O**. The channel running through it is an angular **S**. Together: **OS**.
- **212.** The channel is drawn in three strokes — down, across, down — two ends and one centre: **2 · 1 · 2**.
- **Two pieces.** The two halves only form a whole tile when they interlock: one place where the parts fit.
- **Construction.** 32-unit grid, octagon from 2 to 30, 45° corners. The channel is 4 units wide with 45° inner elbows, so every angle in the mark is either 90° or 45°. The two halves are exact 180° rotations of each other (one path, one `transform`), which keeps the mark balanced at every size.
- **Originality.** This is new geometry drawn for OS 212. It uses no red or green and is not derived from any earlier emblem. I did not audit other projects on this machine for the old red/green emblem, so give it one glance next to it.

**Colours.** Lower-left piece in cobalt, upper-right piece in saffron. A single-colour version (both pieces in ink or cobalt) is the fallback for monochrome use.

**Wordmark.** "OS 212" is live text in the system font, weight 700, tracking −0.02em. It is not drawn as outlines on purpose: with no web font, a text wordmark stays crisp and matches the page on every platform. `assets/logo.svg` uses `<text>` for the same reason and needs a system font to render.

**Usage.** Minimum size 16px. Keep clear space equal to one channel width on every side. Do not rotate, recolour outside the palette, or add effects.

## 2. Palette

The previous green/red pair was replaced. Red and green together read as the national flag and as "local administration", and green with gold evokes banking. Cobalt and saffron give a Moroccan-modern studio feel with no political or sectoral attachment — Majorelle blue and saffron — and cobalt carries the trust that a business audience expects.

To change the accent pair later, edit `--accent*` and `--accent-2*` only. Nothing else references a raw colour except the logo files.

| Token | Light | Dark | Role |
|---|---|---|---|
| `--bg` | `#fbfbfc` | `#0b0d12` | page background |
| `--bg-subtle` | `#f4f5f8` | `#0f1218` | tinted sections, hover rows |
| `--surface` | `#ffffff` | `#14171e` | cards, menu, header controls |
| `--fg` | `#15171c` | `#eceef2` | primary text |
| `--fg-muted` | `#5a6070` | `#a0a6b4` | secondary text |
| `--border` | `#e6e8ee` | `#22262e` | hairlines, card edges |
| `--border-strong` | `#cfd3dd` | `#353a46` | control edges, dividers |
| `--accent` | `#1f3fd1` | `#8fa5ff` | primary accent: links, labels, buttons |
| `--accent-hover` | `#1a36b8` | `#a8b8ff` | button hover |
| `--accent-soft` | `#e9edfc` | `rgba(143,165,255,.12)` | accent tint: chips, icon tiles |
| `--on-accent` | `#ffffff` | `#0b0d12` | text on the primary button |
| `--accent-2` | `#e2a33a` | `#e8b45a` | supporting accent: saffron |
| `--accent-2-ink` | `#935e0e` | `#e8b45a` | saffron used as text on light surfaces |
| `--accent-2-soft` | `#fbf1dc` | `rgba(232,180,90,.12)` | saffron tint: price chip |
| `--success` | `#1a7f5a` | `#4cc38a` | status "delivered / in production" |
| `--warning` | `#b7791f` | `#e0a94a` | defined, not used yet |
| `--danger` | `#c2362b` | `#f0756a` | defined, not used yet |
| `--info` | `#1f3fd1` | `#8fa5ff` | defined, not used yet |

Only `--success` is on the page today (the green status dots in *Réalisations*). The others are defined so that future states (a contact form, error messages) do not introduce ad-hoc colours.

Dark mode follows `prefers-color-scheme` by re-declaring the tokens. The contact card is inverted (ink on light, a bordered surface on dark) so the conversion point stands out in both schemes.

**Contrast (WCAG 2.1 AA, 4.5:1 for body text), measured in Chrome:** body 17.3, secondary text 6.1, accent label 7.6, button 7.8, price chip 4.9, status 5.0, card text 6.3 in light. Every pair is ≥ 7.3 in dark. The dark price chip sits on a translucent background, so its figure (about 7.5) is estimated rather than measured.

## 3. Typography

System stack only: `system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`. This resolves to SF on Apple, Segoe UI on Windows, Roboto on Android.

| Token | Size (360px → 1440px) | Weight | Line height | Tracking | Use |
|---|---|---|---|---|---|
| `--text-display` | 34px → 60px | 700 | 1.04 | −0.03em | hero headline |
| `--text-h1` | 28px → 40px | 600 | 1.2 | −0.02em | contact card title |
| `--text-h2` | 22px → 28px | 600 | 1.2 | −0.02em | section titles |
| `--text-h3` | 18px | 600 | 1.3 | −0.01em | card and row titles, FAQ questions |
| `--text-lead` | 17px → 20px | 400 | 1.55 | 0 | hero and section intros |
| `--text-body` | 16px | 400 | 1.6 | 0 | body, buttons |
| `--text-small` | 14px | 400–600 | 1.5–1.6 | 0 | card text, chips, footer |
| `--text-label` | 13px | 600 | — | +0.08em, uppercase | section labels |

Rules: two weights only (400 body, 600/700 titles); negative tracking only above 22px; tabular numerals on every price, delay and index; `text-wrap: balance` on headings; one line maximum for buttons.

## 4. Layout and motion

- Container 1120px, gutters 20–32px. Sections at 56–112px vertical padding.
- Radii: 6px (small controls), 10px (buttons, chips), 16px (cards), pill (toggle, status chips).
- Breakpoints: 640, 720, 760, 900, 1024. Header shows brand and language toggle at every width, a Contact button from 720px, the nav from 900px.
- Motion: one scroll reveal (opacity + 12px translate, 550ms) through `IntersectionObserver`. Anything on screen at load is shown immediately. `prefers-reduced-motion` removes the reveal and smooth anchor scrolling. With JS off nothing is hidden.
- Nothing above the fold depends on JS, images or fonts, so there is no layout shift.

## 5. Bilingual behaviour

French is in the HTML; `data-fr` / `data-en` sit on text-only elements; `toggleLang()` swaps `textContent`, `<html lang>` and the `<title>`. The choice is not persisted: saving it would need an extra blocking script to avoid a flash of French on load, which was judged not worth it on a one-page site.

## 6. Defaults I chose (change them if you disagree)

- **Palette replaced** rather than refined (see §2).
- **ELOS** is described only as custom development. The previous page said "livré"; the brief lists it as "custom dev", so no delivery status is claimed.
- **FAQ answers** state that OS 212 works with companies across Morocco by phone or WhatsApp, and that a scope change is discussed before anything changes. Both are consistent with the brief, but please confirm they match how you work.
- **No prices were added** for Landing, Website or CRM. A line under the menu says the exact price is fixed in writing after a first conversation, which is the "fixed quote" step of the process.
- `assets/logo.svg` uses live text for the wordmark (see §1).

## 7. Pending

1. **Contact details.** `[email à compléter]` and `[téléphone / WhatsApp à compléter]` are still placeholders in the Contact section. Replace them with real `mailto:` / `tel:` links and remove the dashed "pending field" style.
2. **`og:image` needs an absolute URL.** It is set to the relative path `assets/og-image.png` because the production domain is unknown. Social scrapers (WhatsApp, LinkedIn, X) need `https://your-domain/assets/og-image.png`. Add `og:url` and `<link rel="canonical">` at the same time.
3. **ELOS.** One true sentence about what it is and its status would let its card match the other two.
4. **HTML validation.** Structure was checked with a tag-balance parser and in Chrome (balanced tags, unique ids, resolved links, zero console errors). It was not run through validator.w3.org, to keep the content off the network. One pass there before go-live is cheap.
5. **Visual check on real devices.** Screenshots were reviewed with Arial-metric fonts, bracketed by the widest and narrowest fonts on hand. SF, Segoe UI and Roboto were not available locally; a quick look on one iPhone and one Android phone is advised.
