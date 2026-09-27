# JH Music — Design System

The visual design system for **JH Music**, the studio-tools brand of Finnish musician and producer **Juhani "JH" Hakopuro** (Lilla Edet / Finland · [hakopuro.com](https://hakopuro.com)). JH Music ships a family of small, single-purpose, browser-based tools for musicians — lyric transcription, chord transposing, karaoke, audio conversion, tape emulation, instrument inventory — all sharing one tightly-disciplined look: **warm-black backgrounds, a single orange accent (`#D75C0A`), and an editorial Bebas / DM Sans / IBM Plex Mono / Cormorant type pairing.**

This project packages that language as a reusable design system so any agent or collaborator can produce on-brand JH Music interfaces, mockups and assets.

---

## Sources

Everything here was reverse-engineered from the brand's own repository — read these for ground truth:

- **GitHub — `Jussum/jh-design-system`** (private): https://github.com/Jussum/jh-design-system
  - `DESIGN_SYSTEM.md` — the canonical spec: tokens, type, components, do/don't rules.
  - `canonical/Lyriikka-transkriboija.html` — **the source of truth.** A full, finished tool. Every token and component in this design system was lifted from it.
  - `examples/` — five real products on the system: *JH Karaoke Maestro*, *JH Chord Transposer*, *inventaario* (instrument inventory), *JH Mediamuunnin* (WAV↔MP3 converter), *JH Wobbler* (wow/flutter tape emulator).
  - `assets/JHMusic Logo.png` — the dragon-with-instrument-neck logo mark.
- **GitHub — `Jussum/Hakopuro---website`** (private): https://github.com/Jussum/Hakopuro---website — the marketing site (not yet mined here; see Caveats).

> If you have access, browse those repos — especially the canonical HTML — to build even higher-fidelity work. Nothing beats reading the real tool.

---

## What's in this folder (index)

| Path | What it is |
|---|---|
| `README.md` | This file — brand context, content & visual foundations, iconography. |
| `SKILL.md` | Agent-skill manifest so this can be dropped into Claude Code as a skill. |
| `colors_and_type.css` | All design tokens (CSS custom properties) + semantic type classes (`.jh-h1`, `.jh-body`, …). **Import this first.** |
| `assets/` | Logo mark, wordmarks, and warm low-key brand photography. |
| `preview/` | Small HTML specimen cards that populate the Design System tab. |
| `ui_kits/studio-tools/` | High-fidelity, interactive React recreation of a JH Music studio tool (the *Lyriikka-transkriboija*). See its own `README.md`. |

There are no slides — no deck template was provided.

---

## Brand at a glance

- **Who:** Juhani Hakopuro — musician, producer, builder of his own studio tools.
- **What:** A suite of free/cheap, single-file, browser-first utilities for working musicians. They favour privacy (local processing, keys stored only in the browser), pragmatism, and honest plain language.
- **Voice:** Finnish-first, warm, technically candid, slightly hand-built. Speaks to the musician as a peer, not a customer.
- **Look:** A dark studio at night — warm black, a single hot-orange accent, condensed display caps over clean humanist body text, with the occasional italic serif flourish like a signature on a record sleeve.

---

## CONTENT FUNDAMENTALS

How JH Music writes copy:

- **Language:** **Finnish first.** UI labels, buttons, hints and status messages are all in Finnish (e.g. *"Aloita nauhoitus"*, *"Hae valmiit sanat"*, *"Valmis!"*). English appears only as proper nouns / technical terms (Whisper, OpenAI API, MediaRecorder) and as one of several offered languages.
- **Person:** Addresses the user directly and informally with the imperative — *"Syötä artisti ja biisi"* ("Enter artist and song"), *"Paina nauhoitus ja soita biisi"* ("Press record and play the song"). No corporate "we"; it reads like the maker talking to you over his shoulder.
- **Tone:** **Plain, candid, practical, reassuring.** It explains trade-offs honestly rather than selling. Example: it warns *"OpenAI ja Anthropic ovat eri firmoja"* (OpenAI and Anthropic are different companies) so you don't paste the wrong API key, and reassures *"tallentuu vain tähän selaimeen"* (stored only in this browser). Hints anticipate real problems — Brave Shields, ad-blockers, pop-up blockers, file-size limits — and tell you exactly how to fix them.
- **Casing:** **Display text is UPPERCASE** because Bebas Neue is an all-caps face — titles, buttons, tabs, labels all render caps with generous letter-spacing. Body copy and hints are normal sentence case. Field labels are small uppercase eyebrows.
- **Numbers & specifics:** Concrete and honest — *"~150 MB · tasapaino"*, *"n. $0.006 / minuutti (3-min biisi = ~0.02 USD)"*, *"yli 15 700 suomalaista biisiä"*. Real figures, never vague marketing rounding.
- **Versioning:** A two-tone mono **version pill** under the title, written *"v2.1"*: the *v* in orange (smaller), the number in bold white, a thin dark-orange (`--gold-d`) border and a **transparent background** (the header shows through, no brown fill). There is **no "© JH Music" mark in the header**; the brand lives only in the footer.
- **Footer:** identical in every tool: *"**JH Music** — Juhani Hakopuro · Lilla Edet · 2026"*, Cormorant italic in muted, with "JH Music" in orange and upright. Functional status rows may sit beside it, but the brand line itself never varies.
- **Emoji:** **Yes, sparingly and functionally** — as category/section markers only (🇫🇮 Finnish sites, 🌍 international, 🎸 chords, 📺 aids, ⚡ direct search, ✓/✗ for success/error). Never decorative, never in body prose.
- **Vibe:** A trustworthy indie tool made by a working musician. Generous with help text, allergic to hype.

---

## VISUAL FOUNDATIONS

- **Color:** **Warm black** base (`#0b0a09`) — never a cool or purple dark. A four-step surface ramp (`bg → bg2 → surface → card`) builds depth, tuned **balanced-warm**: it keeps the warmth of the brand without tipping brown, so the accent reads clean against it. Exactly **one accent: burnt orange `#D75C0A`** — taken straight from the logo squircle, not a bright safety-orange — extended only through its own ramp (`gold-l` `#F5721E` lighter/hover, `gold-dim` tint, `gold-d` hover border, `gold-dk` pill background). The brand explicitly **retired its old gold `#c9a84c`** — do not reintroduce it, and never add a second hue. Status colors (red record, green success, red danger) appear only in functional context.
- **Logo & lockups:** The **wolf-head + headstock** mark ships in three lockups, all on the squircle tile (`~22%` corner radius): **black-on-orange** (`#D75C0A`) is the primary stamp / app icon — the hero; **orange-on-black** sits beside titles inside dark UI; **white-on-black** is the mono / safe version for print, tiny sizes and uncontrolled backgrounds. Clear space ≥25% of mark height; min size 32px; never recolor, stretch or add effects. Files: `assets/logo-black-on-orange.png`, `logo-orange-on-black.png`, `logo-white-on-black.png`.
- **App icons / favicons:** A simplified set lives in `assets/favicon/` (256/48/32/16px PNG each), recoloured from the same mark — **no new hues**: `classic` (black on burnt orange, the flagship), `inverted` (orange on black), `mono` (cream on black), `amber` (black on light orange `#F5721E`). Use a different variant per app so they're distinguishable in a tab strip. The full mark reads cleanly down to ~32px (ideal for app icons / PWA / bookmarks); for crisp **16px browser-tab favicons** there's a **compact dragon-head crop** of all four variants (`*-head-*.png`) that stays legible at 16px. Masters are generated from the brand mark recoloured to burnt orange — the user's original bright-orange source art is kept under `assets/source/` for reference. **Ready-to-drop `.ico` bundles** (16/32/48/64px multi-size) are built for every variant in `assets/favicon/`: `<variant>.ico` (full mark), `<variant>-head.ico` (compact head), and `favicon.ico` (default = classic head).
- **Type:** Four families, each with a fixed job. **Bebas Neue** (condensed all-caps) for every title, button, tab, card number and eyebrow — always letter-spaced. **DM Sans** (300/400/500) for paragraphs and UI text. **IBM Plex Mono** (400/500) for version pills, inputs, and technical values. **Cormorant Garamond** italic for the editorial footer signature only. See `colors_and_type.css` for the semantic roles.
- **Spacing & radii:** Calm, consistent. Cards/panels `10px` radius, buttons/inputs/inner wells `7px`, pills/chips `20px`. Layout gaps cluster around 8–16px; content column maxes at ~820px and centers.
- **Backgrounds:** Solid warm black or a subtle vertical gradient (`surface → bg2`) on headers. **No imagery, patterns, textures or big gradients behind content** — the dark is the canvas. Brand photography lives in marketing contexts, not behind UI.
- **Cards:** `--card` fill, `1px solid --border` hairline, `10px` radius, and a soft deep shadow `0 4px 24px rgba(0,0,0,.55)`. The signature pattern is the **numbered card**: a `.card-head` strip (`--surface` fill, bottom hairline) opening with a filled **orange circular number badge** next to a Bebas title, and an optional muted caption pushed to the right.
- **Buttons:** Bebas caps labels. *Secondary/default:* surface fill, `border2` border, muted text; hover lifts text to `--text` and border to `--gold-d`. *Primary:* solid `--gold` fill, dark `--bg` text, a warm glow shadow `0 3px 14px rgba(215,92,10,.22)`; hover brightens to `--gold-l`, nudges up `translateY(-1px)`, and deepens the glow. *Recording/danger:* solid `--red-br`.
- **Borders:** Always thin (`1px`) hairlines in `--border` / `--border2`. Dashed border (`--border2`) marks file-drop affordances. A `3px` orange left-border accents status banners and chord buttons.
- **Shadows / elevation:** Two systems — a **deep neutral drop shadow** for cards (depth on black) and a **warm orange glow** for primary buttons and the number badge. No inner shadows; no neumorphism.
- **Animation:** Restrained and quick. Transitions `.14s–.18s` ease on hover/active. The only looping animation is a 1s opacity `pulse` on the red recording dot. Primary buttons rise `1px` on hover. No bounces, no parallax, no decorative motion.
- **Hover / press states:** Hover = border shifts to `--gold-d` and text warms toward orange/`--text`; primary buttons brighten + lift. Disabled = `opacity: 0.4`, no shadow, `not-allowed`. Active tabs/toggles invert to solid orange with dark text.
- **Transparency & blur:** Sparingly. The sticky header uses `backdrop-filter: blur(16px)`. `--gold-dim` (13% orange) tints active wells and hover fills. Otherwise surfaces are opaque.
- **Progress / feedback:** A 6px track (`--bg2`, hairline border) with an orange `gold-d → gold` gradient bar. Status banners use a left accent rule colored by state (info orange, ok green, err red, recording red).
- **Imagery vibe:** **Warm, low-key, analogue** — amber studio light, deep shadows, real gear and hands on keys. Naturally matches the warm-black + orange palette; no cool tones, no stock-photo gloss.
- **Layout rules:** Sticky blurred header with a **dual logo** (mark on the left at 72px, jh signature on the right at 84px; header padding 8px vertical; mobile 48 / 52px), centered single-column main (~820px), understated centered serif footer. Mobile collapses tab grids to one column and shrinks the logos.

---

## ICONOGRAPHY

JH Music has **no icon font and no SVG icon set.** Icons are **Unicode glyphs and a small, functional set of emoji**, rendered inline in text — deliberately lo-fi and dependency-free, in keeping with the single-file ethos.

- **Unicode symbols as control glyphs:** `⚙` (settings/engine), `⬤` (record), `■` (stop), `▶` (open/expand), `✓` (success), `✗` (error), `⚡` (direct/instant search). These sit directly inside Bebas/DM Sans labels.
- **Emoji as section markers only:** `🇫🇮` Finnish sources · `🌍` international · `🎸` lyrics-with-chords · `📺` aids/video · `📁` file picker. Used to label groups, never as decorative filler and never in body prose.
- **The dropdown chevron** is the one inline SVG — a tiny hand-set `<path>` data-URI arrow on `<select>` elements, colored `--muted`.
- **No third-party icon library** (Lucide, Heroicons, Font Awesome, etc.) is used anywhere. If a future surface genuinely needs a richer icon set, match the brand's spirit — thin, monochrome, restrained — and **flag the addition**; don't silently introduce a library.

**Assets** (`assets/`):
- `logo-mark.png` — the JH Music dragon/instrument-headstock mark, black on orange. The primary square logo (used left in the header, app icon, favicon source).
- `wordmark-orange.png` / `wordmark-gold.png` — the *"jh — Juhani Hakopuro · JH Music"* signature wordmark (used right in the header as the personal signature).
- `portrait-studio.jpg`, `portrait-keys.jpg`, `studio-daw.jpg` — warm low-key brand/studio photography for marketing contexts.

---

## Do / Don't

**Do** — import `colors_and_type.css` verbatim · keep warm-black + single-orange discipline · use the dual-logo header, version pill and numbered cards · write Finnish-first, candid, helpful copy · use Bebas caps (letter-spaced) for display, DM Sans for body · reach for the example tools and the canonical HTML for fidelity.

**Don't** — use the retired gold `#c9a84c` or any cool/purple dark · add a second accent hue · put imagery, gradients or textures behind UI · pull in an icon-font library · use decorative animation · write in marketing-speak or corporate "we".

*JH Music · Juhani Hakopuro · Lilla Edet · 2026*
