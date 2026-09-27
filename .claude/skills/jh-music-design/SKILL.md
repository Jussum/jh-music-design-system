---
name: jh-music-design
description: Use this skill to generate well-branded interfaces and assets for JH Music (Juhani Hakopuro's studio-tools brand), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping. Warm-black backgrounds, a single orange accent (#D75C0A), Bebas / DM Sans / IBM Plex Mono / Cormorant type.
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files (`colors_and_type.css` for tokens + semantic type classes, `assets/` for logos, lockups, favicons and photography, `preview/` for visual specimens, `ui_kits/studio-tools/` for an interactive component recreation).

Logo & favicon assets live in `assets/`: four lockups (`logo-black-on-orange.png` primary, `logo-orange-on-black.png`, `logo-orange-on-black2.png`, `logo-white-on-black.png`) plus the bare mark `logo-mark.png`, and a per-app favicon set in `assets/favicon/` — `<variant>.ico` / `<variant>-head.ico` multi-size bundles plus PNGs (classic / inverted / mono / amber). Original source art is under `assets/source/`. Backgrounds are tuned **balanced-warm** (`#0b0a09 → #1c1813`) — warm but not brown. Accent: burnt orange `#D75C0A` (old `#FF6600` and gold `#c9a84c` are RETIRED).

**⚠ CORRECT LOGOS FOR HTML MINI-APPS (assets at M:\ root, NOT under Claude workmap):**
Left header logo: `M:\JH Music Design System\repo-ready\.claude\skills\jh-music-design\assets\logo-orange-on-black.png`
Right-side signature: `M:\Jussi kuvat\JH_transp.png`
Favicon: `M:\JH Music Design System\repo-ready\.claude\skills\jh-music-design\assets\favicon\favicon.ico`

Relative paths from an `M:\Ohjelmat\<tool>\` file (one level under Ohjelmat -> use `../../`):
- Left logo: `../../JH Music Design System/repo-ready/.claude/skills/jh-music-design/assets/logo-orange-on-black.png`
- Right signature: `../../Jussi kuvat/JH_transp.png`
- Favicon: `../../JH Music Design System/repo-ready/.claude/skills/jh-music-design/assets/favicon/favicon.ico`

Add one extra `../` per extra subfolder depth (e.g. `M:\Ohjelmat\<tool>\renderer\` uses `../../../`).
DO NOT use `Jussi kuvat/JHMusic Logo.png` or `Jussi kuvat/favicon.ico` — those are RETIRED.

**Header & footer standard (9/2026, all JH Music tools, NOT Yeeho):**
- Left logo 72px, right signature 84px, header padding 8px vertical (mobile 48 / 52px).
- Version pill text `v2.1`: orange `v` via `::first-letter` (0.85em), bold white number, IBM Plex Mono 600, `background: transparent`, `border: 1px solid var(--gold-d)`, `display: inline-block`.
- NO "© JH Music" in the header.
- Footer, word for word in every tool: `<span class="gold">JH Music</span> — Juhani Hakopuro · Lilla Edet · 2026` (Cormorant italic, muted; `.gold` orange + `font-style: normal`).

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view — always `@import` or link `colors_and_type.css` first so you inherit the tokens. If working on production code, copy assets and read the rules in `README.md` to become an expert in designing with this brand.

Key non-negotiables: warm-black backgrounds only (never cool/purple); exactly one accent, orange `#D75C0A` (the old gold `#c9a84c` is retired); Bebas Neue uppercase + letter-spacing for display, DM Sans for body, IBM Plex Mono for technical values, Cormorant italic for footer signatures; dual-logo header, version pill, and numbered cards as signature patterns; Finnish-first, candid, helpful copy; Unicode/emoji glyphs for icons (no icon-font library).

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some clarifying questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.
