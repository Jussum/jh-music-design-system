/* ══════════════════════════════════════════════════════════════
   JH MUSIC — STUDIO TOOLS · component primitives
   Reusable JSX pieces lifted from the canonical tool. Exported to
   window at the bottom for cross-file use.
   ══════════════════════════════════════════════════════════════ */
const { useState, useEffect, useRef } = React;

/* ── Dual-logo sticky header ─────────────────────────────────── */
function ToolHeader({ accent, title, version }) {
  return (
    <header className="hdr">
      <div className="hdr-mark"><img src="../../assets/logo-mark.png" alt="JH Music" /></div>
      <div className="hdr-txt">
        <h1><span className="accent">{accent}</span> {title}</h1>
        <div className="hdr-sub">
          {version && <span className="version-pill">{version}</span>}
        </div>
      </div>
      <div className="hdr-right"><img src="../../assets/wordmark-orange.png" alt="Juhani Hakopuro" /></div>
    </header>
  );
}

/* ── Brand footer: identical in every tool ─────────────────── */
function ToolFooter() {
  return (
    <footer><span className="gold">JH Music</span> — Juhani Hakopuro · Lilla Edet · 2026</footer>
  );
}

/* ── Tab strip ───────────────────────────────────────────────── */
function Tabs({ tabs, active, onChange }) {
  return (
    <div className="tabs">
      {tabs.map(t => (
        <button key={t.id} className={"tab" + (active === t.id ? " active" : "")}
          onClick={() => onChange(t.id)}>{t.label}</button>
      ))}
    </div>
  );
}

/* ── Numbered card ───────────────────────────────────────────── */
function Card({ num, title, sub, children, footer }) {
  return (
    <div className="card">
      <div className="card-head">
        <div className="card-num">{num}</div>
        <div className="card-title">{title}</div>
        {sub && <div className="card-sub">{sub}</div>}
      </div>
      <div className="card-body">{children}</div>
      {footer && <div className="action-row">{footer}</div>}
    </div>
  );
}

/* ── Status banner ───────────────────────────────────────────── */
function Status({ kind = "info", children }) {
  return <div className={"status " + kind}>{children}</div>;
}

/* ── Field label ─────────────────────────────────────────────── */
function Label({ children }) {
  return <div className="field-label">{children}</div>;
}

/* ── Output well ─────────────────────────────────────────────── */
function Output({ text, placeholder }) {
  const empty = !text || !text.trim();
  return <div className={"output" + (empty ? " empty" : "")}>{empty ? placeholder : text}</div>;
}

/* ── Segmented engine toggle + collapsible API key row ───────── */
function EngineToggle({ engine, onChange }) {
  return (
    <Card num="⚙" title="Transkriptiomoottori" sub={engine === "openai" ? "OpenAI API · whisper-1" : "Selaimen Whisper"}>
      <div className="engine-toggle">
        <button className={"eng-btn" + (engine === "local" ? " active" : "")} onClick={() => onChange("local")}>Selaimen Whisper · ilmainen</button>
        <button className={"eng-btn" + (engine === "openai" ? " active" : "")} onClick={() => onChange("openai")}>OpenAI API · tarkempi</button>
      </div>
      {engine === "openai" && (
        <div style={{ marginTop: 14 }}>
          <Label>OpenAI API-avain (tallentuu vain tähän selaimeen)</Label>
          <div className="row">
            <input type="text" placeholder="sk-..." />
            <button className="btn btn-sec">Tallenna</button>
            <button className="btn btn-sec">Testaa</button>
          </div>
          <div className="hint"><strong>Tärkeää:</strong> Whisper on <em>OpenAI</em>:n tuote — tarvitset OpenAI-avaimen (<code>sk-...</code>). Claude/Anthropic-avain ei toimi. Avain tallennetaan vain tähän selaimeen.</div>
        </div>
      )}
    </Card>
  );
}

Object.assign(window, { ToolHeader, ToolFooter, Tabs, Card, Status, Label, Output, EngineToggle });
