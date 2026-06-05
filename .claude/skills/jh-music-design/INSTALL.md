# Installing the JH Music design skill

This folder is a self-contained **Agent Skill**. It works in Claude Code (and any agent that reads `SKILL.md`). Nothing here is build-step dependent — it's CSS tokens, image assets, and reference HTML.

## Option A — Claude Code skill (recommended)

Place the skill folder where Claude Code looks for skills:

```
# global (available in every project)
~/.claude/skills/jh-music-design/

# or per-repo (committed alongside your app)
<your-repo>/.claude/skills/jh-music-design/
```

Steps:
1. Copy the **`jh-music-design/`** folder (the one containing `SKILL.md`) into one of the paths above.
2. Open Claude Code in your project.
3. Ask, e.g.: *"Use the jh-music-design skill and rebrand this app's colors, logo and favicon."*

Claude Code reads `SKILL.md` → `README.md` → the tokens and assets, and applies the brand.

## Option B — plain reference in any repo

Drop the folder anywhere in your repo (e.g. `design/jh-music-design/`) and tell your agent: *"Read `design/jh-music-design/README.md` and follow it."*

## What's inside

```
jh-music-design/
├── SKILL.md              ← skill manifest (read first)
├── README.md             ← full brand guide: voice, visual foundations, iconography
├── INSTALL.md            ← this file
├── colors_and_type.css   ← drop-in CSS variables + semantic type classes
├── assets/
│   ├── logo-black-on-orange.png      ← primary lockup (app icon / stamp)
│   ├── logo-orange-on-black.png      ← UI lockup
│   ├── logo-white-on-black.png       ← mono / safe lockup
│   ├── favicon/                       ← per-app icons
│   │   ├── favicon.ico                ← default (classic head, multi-size)
│   │   ├── <variant>.ico              ← full mark, 16/32/48/64
│   │   ├── <variant>-head.ico         ← compact dragon head, crisp at 16px
│   │   └── <variant>-<size>.png       ← PNG masters (classic/inverted/mono/amber)
│   ├── source/                        ← original brand art (bright-orange originals)
│   └── *.jpg                          ← brand photography
├── preview/              ← visual specimens (open in a browser to see the system)
└── ui_kits/studio-tools/ ← interactive component recreation (open index.html)
```

## Quick start in code

```html
<!-- 1. fonts (all Google Fonts) -->
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Bebas+Neue&family=DM+Sans:wght@300;400;500&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
<!-- 2. tokens -->
<link rel="stylesheet" href="colors_and_type.css">
<!-- 3. favicon -->
<link rel="icon" href="assets/favicon/favicon.ico">
```

```css
body { background: var(--bg); color: var(--text); font-family: var(--font-body); }
.title { /* Bebas, uppercase, letter-spaced */ }   /* see .jh-h1 / .jh-h2 in the CSS */
.accent { color: var(--gold); }                     /* burnt orange #D75C0A */
```

## Non-negotiables (the short list)

- **Backgrounds:** warm black only (`--bg #0b0a09` … `--card #1c1813`). Never cool/blue, never purple, never brown.
- **Accent:** exactly one — burnt orange `#D75C0A` (`--gold`). The old gold `#c9a84c` is retired. No second hue.
- **Type:** Bebas Neue (display, uppercase + letter-spacing) · DM Sans (body) · IBM Plex Mono (technical values) · Cormorant italic (footer signature).
- **Favicons:** use a *different* variant per app so tabs are distinguishable.

Full rationale and examples are in `README.md`.
