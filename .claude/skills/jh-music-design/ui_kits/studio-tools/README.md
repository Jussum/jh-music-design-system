# JH Music — Studio Tools UI Kit

A high-fidelity, interactive recreation of a **JH Music studio tool**, modelled on the canonical product *JH Lyriikka-transkriboija* (the lyric transcriber) from `Jussum/jh-design-system` → `canonical/Lyriikka-transkriboija.html`.

This is the reference implementation of the JH Music UI in React — the patterns here (dual-logo header, numbered cards, segmented toggle, tab strip, status banners, output wells, Bebas buttons) are the reusable building blocks for any JH Music studio tool.

Open **`index.html`** to see it running. It's a working click-through: switch transcription engines, move between the three tabs (Mikki / Hae sanat / Äänitiedosto), run a simulated recording + transcription, type an artist/song and "search", and pick a lyrics source. All processing is faked — this is a UI kit, not the real tool.

## Files

| File | What it is |
|---|---|
| `index.html` | Mounts React + Babel and the kit. Loads Google Fonts and `kit.css`. |
| `kit.css` | The full stylesheet, lifted from the canonical tool (tokens mirror `colors_and_type.css`). |
| `components.jsx` | Reusable primitives (exported to `window`). |
| `App.jsx` | The three tab screens + app shell wired together with state. |

## Components (`components.jsx`)

- **`ToolHeader`** — sticky, blurred, dual-logo header: dragon mark left, jh signature right, Bebas title with orange `JH` accent, two-tone version pill (`v2.1`: orange v, white number, transparent background). No copyright line in the header.
- **`ToolFooter`** — the one brand footer used in every tool: "JH Music — Juhani Hakopuro · Lilla Edet · 2026".
- **`Tabs`** — the segmented tab strip (active tab inverts to solid orange).
- **`Card`** — the signature numbered card: orange circular number badge (`num` accepts a digit *or* a glyph like `⚙`), Bebas title, optional muted caption, body, and optional footer action row.
- **`Status`** — left-accented status banner with `info` / `ok` / `err` / `rec` variants.
- **`Label`** — small uppercase eyebrow field label.
- **`Output`** — mono output well with empty/placeholder state.
- **`EngineToggle`** — segmented local-vs-API engine selector with the collapsible API-key row.

`App.jsx` adds the three screen compositions — `MicTab`, `SearchTab` (with `SearchGrid`), `FileTab` — plus the `App` shell with tab + engine state and a toast.

## Fidelity notes

- Visuals are copied faithfully from the canonical HTML; logic is simplified to cosmetic stand-ins (timers, fake progress, demo lyrics).
- Logos are referenced from the project `assets/` folder via relative paths.
- Only the patterns present in the source are recreated — no invented screens. JH Music's other tools (Karaoke Maestro, Chord Transposer, etc.) reuse these same primitives; build them by composing the components here.
