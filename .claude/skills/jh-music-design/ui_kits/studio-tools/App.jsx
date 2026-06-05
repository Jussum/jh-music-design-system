/* ══════════════════════════════════════════════════════════════
   JH MUSIC — STUDIO TOOLS · interactive recreation
   JH Lyriikka-transkriboija (the canonical reference tool).
   Faithful UI + click-through behaviour; transcription is simulated.
   ══════════════════════════════════════════════════════════════ */
const { useState: useS, useEffect: useE, useRef: useR } = React;

const SOURCE_GROUPS = [
  { label: "🇫🇮 Suomalaiset lyriikkasivustot", engines: [
    { id: "lyricsfi", name: "lyrics.fi" }, { id: "lyricsfiCom", name: "lyricsfi.com" },
    { id: "lyriikat", name: "lyriikat.org" }, { id: "sanatsoinnut", name: "sanatjasoinnut.fi", chord: true },
    { id: "geniusfi", name: "Genius (FI)" }, { id: "googlefi", name: "Google · \"sanat\"" },
  ]},
  { label: "🌍 Yleiset lyriikkasivustot", engines: [
    { id: "genius", name: "Genius" }, { id: "azlyrics", name: "AZLyrics" },
    { id: "musixmatch", name: "Musixmatch" }, { id: "songlyrics", name: "SongLyrics" },
    { id: "lyricsmode", name: "LyricsMode" }, { id: "googlelyrics", name: "Google · \"lyrics\"" },
  ]},
  { label: "🎸 Sanat + soinnut", engines: [
    { id: "ug", name: "Ultimate Guitar", chord: true }, { id: "chordie", name: "Chordie", chord: true },
    { id: "echords", name: "E-Chords", chord: true }, { id: "chordify", name: "Chordify", chord: true },
    { id: "songsterr", name: "Songsterr", chord: true }, { id: "cifra", name: "Cifra Club", chord: true },
  ]},
];

const DEMO_LYRICS = `[ demo-transkriptio · simuloitu ]

Yön yli soi hiljainen sävel,
kaupungin valot kuin tähtien tie.
Muistojen kaiku, lämmin ja matala —
laulu joka kantaa kotiin asti.

(säkeistö 2)
Nauhuri pyörii, hetki tallentuu,
orgaaninen sointi, ei kiirettä.
Tässä huoneessa aika hidastuu,
ja jokainen sana löytää paikkansa.`;

function SearchGrid({ onPick }) {
  return (
    <React.Fragment>
      {SOURCE_GROUPS.map((g, i) => (
        <div className="engine-group" key={i}>
          <div className="engine-label">
            <span className="lbl-text">{g.label}</span>
            <button className="open-all-btn" onClick={() => onPick("Avaa kaikki — " + g.label)}>▶ Avaa kaikki</button>
          </div>
          <div className="engine-grid">
            {g.engines.map(e => (
              <button key={e.id} className={"src-btn" + (e.chord ? " chord-btn" : "")}
                onClick={() => onPick(e.name)}>{e.name}</button>
            ))}
          </div>
        </div>
      ))}
    </React.Fragment>
  );
}

/* ── TAB 1 · Microphone ─────────────────────────────────────── */
function MicTab() {
  const [rec, setRec] = useS(false);
  const [secs, setSecs] = useS(0);
  const [phase, setPhase] = useS("idle"); // idle | transcribing | done
  const [pct, setPct] = useS(0);
  const tick = useR(null);

  useE(() => () => clearInterval(tick.current), []);

  const fmt = s => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  function toggle() {
    if (rec) {
      clearInterval(tick.current);
      setRec(false);
      setPhase("transcribing"); setPct(8);
      let p = 8;
      const iv = setInterval(() => {
        p += 14; setPct(Math.min(100, p));
        if (p >= 100) { clearInterval(iv); setPhase("done"); }
      }, 220);
    } else {
      setRec(true); setPhase("idle"); setSecs(0);
      tick.current = setInterval(() => setSecs(s => s + 1), 1000);
    }
  }

  const status = rec
    ? <Status kind="rec"><span className="dot-pulse"></span>Nauhoittaa… paina pysäytä kun valmis.</Status>
    : phase === "transcribing" ? <Status kind="info">Transkriboidaan… (Whisper-base)</Status>
    : phase === "done" ? <Status kind="ok">Valmis!</Status>
    : <Status kind="info">Valmis. Paina nauhoitus ja soita biisi kaiuttimista — pysäytä kun valmis, Whisper transkriboi.</Status>;

  const footer = (<React.Fragment>
    <button className="btn btn-sec">Kopioi</button>
    <button className="btn btn-sec">Lataa .txt</button>
    <button className="btn btn-sec" onClick={() => setPhase("idle")}>Tyhjennä</button>
  </React.Fragment>);

  return (
    <Card num="1" title="Nauhoita mikrofonilla" sub="MediaRecorder + Whisper" footer={footer}>
      <Label>Malli ja kieli</Label>
      <div className="row">
        <select defaultValue="base"><option value="tiny">whisper-tiny · ~80 MB · nopea</option><option value="base">whisper-base · ~150 MB · tasapaino</option><option value="small">whisper-small · ~500 MB · tarkka</option></select>
        <select defaultValue="auto"><option value="auto">Auto-tunnistus</option><option>Suomi</option><option>English</option><option>Svenska</option></select>
      </div>
      <div className="row">
        <button className={"btn btn-primary" + (rec ? " recording" : "")} style={{ flex: 1 }} onClick={toggle}>
          {rec ? "■ Pysäytä ja transkriboi" : "⬤ Aloita nauhoitus"}
        </button>
        <span className="timer">{fmt(secs)}</span>
      </div>
      {status}
      {phase === "transcribing" && <div className="progress"><div className="progress-bar" style={{ width: pct + "%" }}></div></div>}
      <Output text={phase === "done" ? DEMO_LYRICS : ""} placeholder="Sanat ilmestyvät tähän…" />
      <div className="hint">Toimii kaikissa selaimissa. Paras tulos hiljaisessa tilassa, mikki lähellä kaiutinta. Malli ladataan ensimmäisellä kerralla, sen jälkeen välimuistissa.</div>
    </Card>
  );
}

/* ── TAB 2 · Search ─────────────────────────────────────────── */
function SearchTab({ toast }) {
  const [artist, setArtist] = useS("");
  const [title, setTitle] = useS("");
  const [st, setSt] = useS({ kind: "info", msg: "Syötä artisti ja biisi. \"Suora haku\" hakee lyrics.ovh:sta — muut napit avaavat hakusivun." });
  const [out, setOut] = useS("");

  function direct() {
    if (!artist || !title) { setSt({ kind: "err", msg: "Suoraan hakuun tarvitaan sekä artisti että biisin nimi." }); return; }
    setSt({ kind: "info", msg: "Haetaan lyrics.ovh-rajapinnasta…" });
    setOut("");
    setTimeout(() => { setSt({ kind: "ok", msg: "✓ Löytyi lyrics.ovh:sta!" }); setOut(DEMO_LYRICS); }, 700);
  }
  function pick(name) {
    if (!artist && !title) { setSt({ kind: "err", msg: "Syötä artisti tai biisin nimi ensin." }); return; }
    setSt({ kind: "ok", msg: `→ Avattu uuteen välilehteen: ${name}` });
    toast(`→ ${name}`);
  }

  const footer = (<React.Fragment>
    <button className="btn btn-sec">Kopioi</button>
    <button className="btn btn-sec">Lataa .txt</button>
  </React.Fragment>);

  return (
    <Card num="2" title="Hae valmiit sanat" sub="Useita hakukoneita + soinnut" footer={footer}>
      <Label>Artisti ja biisi</Label>
      <div className="row">
        <input type="text" placeholder="Artisti — esim. Eppu Normaali" value={artist} onChange={e => setArtist(e.target.value)} />
        <input type="text" placeholder="Biisi — esim. Murheellisten laulujen maa" value={title} onChange={e => setTitle(e.target.value)} />
      </div>
      <div className="row">
        <button className="btn btn-primary" style={{ flex: 1 }} onClick={direct}>⚡ Suora haku (lyrics.ovh)</button>
      </div>
      <Status kind={st.kind}>{st.msg}</Status>
      <Output text={out} placeholder="Sanat ilmestyvät tähän automaattisen haun jälkeen…" />
      <div className="search-divider"></div>
      <SearchGrid onPick={pick} />
      <div className="hint"><strong>🎸-merkityt</strong> näyttävät myös soinnut. <code>sanatjasoinnut.fi</code> sisältää yli 15 700 suomalaista biisiä sointuineen. Kategorianapit avaavat uuden välilehden esitäytetyllä hakulauseella.</div>
    </Card>
  );
}

/* ── TAB 3 · Audio file ─────────────────────────────────────── */
function FileTab() {
  const [file, setFile] = useS(null);
  const [phase, setPhase] = useS("idle");
  const [pct, setPct] = useS(0);

  function transcribe() {
    setPhase("transcribing"); setPct(10);
    let p = 10;
    const iv = setInterval(() => { p += 16; setPct(Math.min(100, p)); if (p >= 100) { clearInterval(iv); setPhase("done"); } }, 200);
  }

  const footer = (<React.Fragment>
    <button className="btn btn-sec">Kopioi</button>
    <button className="btn btn-sec">Lataa .txt</button>
  </React.Fragment>);

  return (
    <Card num="3" title="Transkriboi äänitiedosto" sub="OpenAI Whisper / selaimessa" footer={footer}>
      <Label>Äänitiedosto ja malli</Label>
      <div className="row">
        <label className={"file-label" + (file ? " loaded" : "")} onClick={() => setFile("biisi-demo.mp3")}>
          <span>{file ? "✓" : "📁"}</span><span>{file || "Valitse mp3 / wav / m4a"}</span>
        </label>
        <select defaultValue="base"><option value="tiny">whisper-tiny · ~80 MB</option><option value="base">whisper-base · ~150 MB</option><option value="small">whisper-small · ~500 MB</option></select>
      </div>
      <Label>Kieli</Label>
      <div className="row">
        <select defaultValue="auto"><option value="auto">Auto-tunnistus</option><option>Suomi</option><option>English</option></select>
        <button className="btn btn-primary" disabled={!file} onClick={transcribe}>Transkriboi</button>
      </div>
      <Status kind={phase === "done" ? "ok" : "info"}>{file ? (phase === "done" ? "Valmis!" : phase === "transcribing" ? "Transkriboidaan…" : "Tiedosto valmis. Paina Transkriboi.") : "Valitse tiedosto aloittaaksesi."}</Status>
      {phase === "transcribing" && <div className="progress"><div className="progress-bar" style={{ width: pct + "%" }}></div></div>}
      <Output text={phase === "done" ? DEMO_LYRICS : ""} placeholder="Transkriptio ilmestyy tähän…" />
      <div className="hint">YouTube-äänen saat tiedostoksi esim. komennolla <code>yt-dlp -x --audio-format mp3 URL</code>. Whisper toimii hyvin myös suomen kanssa.</div>
    </Card>
  );
}

/* ── App shell ──────────────────────────────────────────────── */
function App() {
  const [tab, setTab] = useS("mic");
  const [engine, setEngine] = useS("local");
  const [toast, setToast] = useS(null);
  const tt = useR(null);

  function showToast(msg) {
    setToast(msg); clearTimeout(tt.current);
    tt.current = setTimeout(() => setToast(null), 2600);
  }

  const tabs = [
    { id: "mic", label: "1 · Mikki" },
    { id: "search", label: "2 · Hae sanat" },
    { id: "file", label: "3 · Äänitiedosto" },
  ];

  return (
    <React.Fragment>
      <ToolHeader accent="JH" title="Lyriikka-transkriboija" version="versio 2.0" />
      <main>
        <EngineToggle engine={engine} onChange={setEngine} />
        <Tabs tabs={tabs} active={tab} onChange={setTab} />
        {tab === "mic" && <MicTab />}
        {tab === "search" && <SearchTab toast={showToast} />}
        {tab === "file" && <FileTab />}
      </main>
      <footer>
        JH Lyriikka-transkriboija &nbsp;·&nbsp; versio 2.0 &nbsp;·&nbsp;
        <a href="https://hakopuro.com" target="_blank" rel="noreferrer">hakopuro.com</a> &nbsp;·&nbsp;
        JH Music Production &nbsp;·&nbsp; 2025–2026
      </footer>
      <div className={"toast" + (toast ? " show ok" : "")}>{toast}</div>
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
