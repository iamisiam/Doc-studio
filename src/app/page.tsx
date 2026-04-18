"use client";

import { useState, useRef, useCallback } from "react";

const GF = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Dancing+Script:wght@400;700&family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Bebas+Neue&family=Permanent+Marker&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Caveat:wght@400;700&family=IM+Fell+English:ital@0;1&family=Raleway:ital,wght@0,300;0,400;0,600;1,400&family=Josefin+Sans:ital,wght@0,300;0,400;0,600;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300&display=swap";

const BGs = [
  { id: "looseleaf", label: "Looseleaf" },
  { id: "graph",     label: "Graph Paper" },
  { id: "parchment", label: "Parchment" },
  { id: "chalkboard",label: "Chalkboard" },
  { id: "watercolor",label: "Watercolor" },
  { id: "nightsky",  label: "Night Sky" },
  { id: "clean",     label: "Clean White" },
  { id: "rosegarden",label: "Rose Garden" },
];

const FONTS = [
  { id: "playfair",    name: "Playfair Display",  family: "'Playfair Display', serif",    tag: "Elegant" },
  { id: "dancing",     name: "Dancing Script",     family: "'Dancing Script', cursive",    tag: "Script"  },
  { id: "spacemono",   name: "Space Mono",         family: "'Space Mono', monospace",      tag: "Tech"    },
  { id: "bebas",       name: "Bebas Neue",         family: "'Bebas Neue', cursive",        tag: "Bold"    },
  { id: "marker",      name: "Permanent Marker",   family: "'Permanent Marker', cursive",  tag: "Fun"     },
  { id: "baskerville", name: "Libre Baskerville",  family: "'Libre Baskerville', serif",   tag: "Classic" },
  { id: "caveat",      name: "Caveat",             family: "'Caveat', cursive",            tag: "Casual"  },
  { id: "imfell",      name: "IM Fell English",    family: "'IM Fell English', serif",     tag: "Old World"},
  { id: "raleway",     name: "Raleway",            family: "'Raleway', sans-serif",        tag: "Modern"  },
  { id: "josefin",     name: "Josefin Sans",       family: "'Josefin Sans', sans-serif",   tag: "Geometric"},
];

const MOTIONS = [
  { id: "none",    name: "None",       icon: "—" },
  { id: "glow",    name: "Glow Pulse", icon: "✦" },
  { id: "float",   name: "Floating",   icon: "〜" },
  { id: "fadeIn",  name: "Fade In",    icon: "◑" },
  { id: "slideUp", name: "Slide Up",   icon: "↑" },
  { id: "shake",   name: "Heartbeat",  icon: "♥" },
];

const AUDIENCES = [
  { id:"academic", label:"📚 Academic",    bg:"looseleaf",  font:"baskerville", textColor:"#1a1a2e", fontSize:16 },
  { id:"creative", label:"🎨 Creative",    bg:"watercolor", font:"dancing",     textColor:"#3d1a4a", fontSize:19 },
  { id:"business", label:"💼 Business",    bg:"clean",      font:"raleway",     textColor:"#1a1a1a", fontSize:15 },
  { id:"kids",     label:"🌈 Kids",        bg:"graph",      font:"marker",      textColor:"#b03030", fontSize:20 },
  { id:"moody",    label:"🕯 Dark & Moody",bg:"chalkboard", font:"imfell",      textColor:"#e8e0d0", fontSize:16 },
  { id:"poetic",    label:"🌿 Poetic",      bg:"parchment",  font:"playfair",    textColor:"#3a2a1a", fontSize:17 },
  { id:"cosmic",   label:"🌌 Cosmic",      bg:"nightsky",   font:"josefin",     textColor:"#e0e8ff", fontSize:16 },
];

const ACCENT = "#c9a84c";

function getBgStyle(id: string) {
  const m: Record<string, React.CSSProperties> = {
    looseleaf: {
      backgroundColor: "#fefefe",
      backgroundImage: [
        "repeating-linear-gradient(transparent, transparent 27px, #aac4e4 27px, #aac4e4 28px)",
        "linear-gradient(90deg, transparent 60px, #e87c7c 60px, #e87c7c 62px, transparent 62px)"
      ].join(", "),
      backgroundSize: "100% 28px, 100% 100%",
    },
    graph: {
      backgroundColor: "#f8fbff",
      backgroundImage: [
        "linear-gradient(#c0d8f0 1px, transparent 1px)",
        "linear-gradient(90deg, #c0d8f0 1px, transparent 1px)",
        "linear-gradient(#e4f0f8 1px, transparent 1px)",
        "linear-gradient(90deg, #e4f0f8 1px, transparent 1px)"
      ].join(", "),
      backgroundSize: "48px 48px, 48px 48px, 12px 12px, 12px 12px",
    },
    parchment: {
      background: [
        "radial-gradient(ellipse at 20% 80%, rgba(180,130,70,.25) 0%, transparent 50%)",
        "radial-gradient(ellipse at 80% 20%, rgba(160,110,50,.2) 0%, transparent 50%)",
        "linear-gradient(160deg, #f6e7ca 0%, #eeddb0 35%, #e9d5a2 65%, #f1e1b2 100%)"
      ].join(", "),
    },
    chalkboard: {
      background: [
        "radial-gradient(ellipse at 30% 70%, rgba(60,100,80,.5) 0%, transparent 60%)",
        "radial-gradient(ellipse at 70% 30%, rgba(40,80,60,.4) 0%, transparent 50%)",
        "linear-gradient(145deg, #2a3d32 0%, #1e3028 40%, #253a2f 70%, #1a2d24 100%)"
      ].join(", "),
    },
    watercolor: {
      background: [
        "radial-gradient(ellipse at 10% 20%, rgba(255,182,193,.55) 0%, transparent 40%)",
        "radial-gradient(ellipse at 80% 10%, rgba(173,216,230,.6) 0%, transparent 45%)",
        "radial-gradient(ellipse at 50% 80%, rgba(221,160,221,.45) 0%, transparent 50%)",
        "radial-gradient(ellipse at 90% 60%, rgba(152,251,152,.3) 0%, transparent 40%)",
        "radial-gradient(ellipse at 30% 50%, rgba(255,223,150,.35) 0%, transparent 45%)",
        "linear-gradient(135deg, #fef9ff 0%, #f0f8ff 50%, #fff5f8 100%)"
      ].join(", "),
    },
    nightsky: {
      background: [
        "radial-gradient(1.5px 1.5px at 15% 25%, white 0%, transparent 100%)",
        "radial-gradient(1px 1px at 35% 55%, rgba(255,255,255,.8) 0%, transparent 100%)",
        "radial-gradient(1.5px 1.5px at 55% 15%, white 0%, transparent 100%)",
        "radial-gradient(1px 1px at 72% 38%, rgba(255,255,255,.9) 0%, transparent 100%)",
        "radial-gradient(2px 2px at 88% 72%, white 0%, transparent 100%)",
        "radial-gradient(1px 1px at 18% 82%, rgba(255,255,255,.7) 0%, transparent 100%)",
        "radial-gradient(2px 2px at 62% 62%, rgba(200,200,255,.9) 0%, transparent 100%)",
        "radial-gradient(1px 1px at 42% 88%, rgba(200,200,255,.7) 0%, transparent 100%)",
        "radial-gradient(ellipse at 50% 0%, rgba(76,29,149,.5) 0%, transparent 60%)",
        "linear-gradient(180deg, #050a1a 0%, #0a1628 40%, #0d1f3c 70%, #0f1e35 100%)"
      ].join(", "),
    },
    rosegarden: {
      background: [
        "radial-gradient(ellipse at 15% 25%, rgba(255,182,193,.5) 0%, transparent 40%)",
        "radial-gradient(ellipse at 85% 75%, rgba(255,105,150,.35) 0%, transparent 45%)",
        "radial-gradient(ellipse at 60% 30%, rgba(255,192,203,.55) 0%, transparent 40%)",
        "radial-gradient(ellipse at 25% 75%, rgba(255,160,180,.3) 0%, transparent 35%)",
        "linear-gradient(135deg, #fff0f3 0%, #ffe4e9 40%, #ffd6e0 70%, #fff0f3 100%)"
      ].join(", "),
    },
    clean: { background: "#ffffff" },
  };
  return m[id] || m.clean;
}

function getAnimCss(id: string): React.CSSProperties {
  const m: Record<string, React.CSSProperties> = {
    glow:    { animation: "dsGlow 3s ease-in-out infinite" },
    float:   { animation: "dsFloat 6s ease-in-out infinite" },
    fadeIn:  { animation: "dsFade 1.2s ease forwards" },
    slideUp: { animation: "dsSlide 0.8s cubic-bezier(.16,1,.3,1) forwards" },
    shake:   { animation: "dsShake 2.5s ease-in-out infinite" },
  };
  return m[id] || {};
}

const KF = `
@import url('${GF}');
@keyframes dsGlow   { 0%,100%{filter:drop-shadow(0 0 0 rgba(255,220,100,0))} 50%{filter:drop-shadow(0 0 12px rgba(255,220,100,.35))} }
@keyframes dsFloat  { 0%,100%{transform:translateY(0) rotate(0deg)} 33%{transform:translateY(-8px) rotate(.3deg)} 66%{transform:translateY(-4px) rotate(-.2deg)} }
@keyframes dsFade   { from{opacity:0} to{opacity:1} }
@keyframes dsSlide  { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
@keyframes dsShake  { 0%,100%{transform:scale(1)} 15%{transform:scale(1.003) rotate(.15deg)} 30%{transform:scale(.997) rotate(-.1deg)} 45%{transform:scale(1.002) rotate(.1deg)} 60%{transform:scale(1)} }
[contenteditable]:focus { outline: none; }
[contenteditable]:empty::before { content: attr(data-ph); color: inherit; opacity: .28; pointer-events: none; display: block; }
::-webkit-scrollbar { width: 5px; }
::-webkit-scrollbar-track { background: #111; }
::-webkit-scrollbar-thumb { background: #2a2a2a; border-radius: 4px; }
.fmt-btn { padding:4px 10px; background:#222; border:1px solid #333; border-radius:4px; color:#ccc; cursor:pointer; font-size:13px; transition:all .15s; line-height:1.4; }
.fmt-btn:hover { background:#2c2c2c; border-color:#555; color:#fff; }
.panel-btn { display:flex; width:100%; padding:10px 12px; margin-bottom:5px; background:#1c1c1c; border:1px solid #282828; border-radius:6px; cursor:pointer; color:#999; font-size:13px; text-align:left; transition:all .2s; align-items:center; gap:8px; }
.panel-btn:hover { border-color:#c9a84c; color:#fff; background:#222; }
.panel-btn.active { border-color:#c9a84c; color:#c9a84c; background:#222; }
.tab-btn { flex:1; padding:8px 4px; background:transparent; border:none; border-bottom:2px solid transparent; cursor:pointer; font-size:10px; letter-spacing:.1em; text-transform:uppercase; transition:all .2s; font-family:inherit; }
`;

function TabBtn({ id, label, active, onClick }: { id: string; label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="tab-btn"
      style={{ color: active ? ACCENT : "#555", borderBottomColor: active ? ACCENT : "transparent", background: active ? "#1e1e1e" : "transparent" }}
    >{label}</button>
  );
}

function Divider({ label }: { label: string }) {
  return <div style={{ padding: "14px 14px 6px", fontSize: 9, letterSpacing: ".15em", textTransform: "uppercase", color: "#444", borderTop: "1px solid #1e1e1e" }}>{label}</div>;
}

function FmtBtn({ label, cmd, extra = {} }: { label: string; cmd: string; extra?: React.CSSProperties }) {
  const fmt = useCallback((c: string, v: string | undefined = undefined) => {
    document.execCommand("styleWithCSS", false, "true");
    document.execCommand(c, false, v);
  }, []);
  return <button className="fmt-btn" style={extra} onMouseDown={e => { e.preventDefault(); fmt(cmd); }}>{label}</button>;
}

function AlignBtn({ val, icon, active }: { val: string; icon: string; active: boolean }) {
  return (
    <button
      className="fmt-btn"
      style={{ borderColor: active ? ACCENT : "#333", color: active ? ACCENT : "#ccc" }}
    >{icon}</button>
  );
}

function BgCard({ b, active }: { b: { id: string; label: string }; active: boolean }) {
  const s = getBgStyle(b.id);
  return (
    <button
      onClick={() => {}}
      style={{ padding: 0, border: `2px solid ${active ? ACCENT : "#2a2a2a"}`, borderRadius: 7, cursor: "pointer", overflow: "hidden", background: "none", transition: "border-color .2s" }}
    >
      <div style={{ ...s, height: 42, width: "100%" }} />
      <div style={{ padding: "4px 6px", background: "#1a1a1a", color: active ? ACCENT : "#777", fontSize: 10, letterSpacing: ".05em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
        {b.label}
      </div>
    </button>
  );
}

export default function DocStudio() {
  const [bg,        setBg]        = useState("looseleaf");
  const [fontId,    setFontId]    = useState("playfair");
  const [motion,    setMotion]    = useState("none");
  const [textColor, setTextColor] = useState("#1a1a2e");
  const [fontSize,  setFontSize]  = useState(16);
  const [align,     setAlign]     = useState("left");
  const [tab,       setTab]       = useState("bg");
  const [panelOpen, setPanelOpen] = useState(true);
  const [animKey,   setAnimKey]   = useState(0);

  const editorRef = useRef<HTMLDivElement>(null);
  const titleRef  = useRef<HTMLDivElement>(null);

  const font    = FONTS.find(f => f.id === fontId) || FONTS[0];
  const bgStyle = getBgStyle(bg);
  const isDark  = ["chalkboard", "nightsky"].includes(bg);

  const fmt = useCallback((cmd: string, val: string | undefined = undefined) => {
    document.execCommand("styleWithCSS", false, "true");
    document.execCommand(cmd, false, val || undefined);
    editorRef.current?.focus();
  }, []);

  const applyPreset = (a: { bg: string; font: string; textColor: string; fontSize: number }) => {
    setBg(a.bg); setFontId(a.font);
    setTextColor(a.textColor); setFontSize(a.fontSize);
  };

  const changeMotion = (id: string) => {
    setMotion(id);
    setAnimKey(k => k + 1);
  };

  const handleAlign = (val: string) => setAlign(val);
  const handleBg = (id: string) => setBg(id);
  const handleFont = (id: string) => setFontId(id);
  const handleColor = (c: string) => setTextColor(c);
  const handleFsize = (n: number) => setFontSize(n);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", background: "#0d0d0d", fontFamily: "'Cormorant Garamond', Georgia, serif", overflow: "hidden", color: "#fff" }}>
      <style>{KF}</style>

      <header style={{ display: "flex", alignItems: "center", height: 46, padding: "0 16px", background: "#111", borderBottom: "1px solid #1e1e1e", gap: 10, flexShrink: 0 }}>
        <button
          onClick={() => setPanelOpen(p => !p)}
          style={{ background: "none", border: "1px solid #2a2a2a", color: "#666", padding: "3px 9px", cursor: "pointer", borderRadius: 4, fontSize: 15 }}
        >☰</button>

        <span style={{ fontSize: 22, fontWeight: 300, letterSpacing: ".25em", color: ACCENT, fontStyle: "italic", marginLeft: 4 }}>
          ✦ DocStudio
        </span>

        <div style={{ flex: 1 }} />

        <span style={{ fontSize: 10, color: "#383838", letterSpacing: ".12em" }}>
          {bg.toUpperCase()} · {font.tag.toUpperCase()} · {fontSize}PX
        </span>
      </header>

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>

        {panelOpen && (
          <aside style={{ width: 230, background: "#141414", borderRight: "1px solid #1e1e1e", display: "flex", flexDirection: "column", flexShrink: 0, overflow: "hidden" }}>
            <div style={{ display: "flex", borderBottom: "1px solid #1e1e1e" }}>
              <TabBtn id="bg"       label="Paper"  active={tab === "bg"} onClick={() => setTab("bg")} />
              <TabBtn id="font"     label="Font"   active={tab === "font"} onClick={() => setTab("font")} />
              <TabBtn id="motion"  label="Motion" active={tab === "motion"} onClick={() => setTab("motion")} />
              <TabBtn id="audience" label="Preset" active={tab === "audience"} onClick={() => setTab("audience")} />
            </div>

            <div style={{ flex: 1, overflowY: "auto", paddingBottom: 20 }}>

              {tab === "bg" && <>
                <div style={{ padding: "12px 12px 4px", fontSize: 9, color: "#444", letterSpacing: ".15em", textTransform: "uppercase" }}>Paper Style</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7, padding: "4px 12px" }}>
                  {BGs.map(b => <BgCard key={b.id} b={b} active={bg === b.id} />)}
                </div>

                <Divider label="Text Color" />
                <div style={{ padding: "0 12px" }}>
                  <input type="color" value={textColor} onChange={e => handleColor(e.target.value)}
                    style={{ width: "100%", height: 34, border: "1px solid #2a2a2a", borderRadius: 5, cursor: "pointer", background: "#1a1a1a", padding: 2 }} />
                </div>

                <Divider label={`Font Size — ${fontSize}px`} />
                <div style={{ padding: "0 12px" }}>
                  <input type="range" min={11} max={30} value={fontSize} onChange={e => handleFsize(+e.target.value)}
                    style={{ width: "100%", accentColor: ACCENT }} />
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, color: "#444", marginTop: 2 }}>
                    <span>Small</span><span>Large</span>
                  </div>
                </div>
              </>}

              {tab === "font" && (
                <div style={{ padding: "8px 0" }}>
                  {FONTS.map(f => (
                    <button
                      key={f.id}
                      onClick={() => handleFont(f.id)}
                      style={{
                        display: "flex", flexDirection: "column", width: "100%", padding: "9px 14px",
                        background: fontId === f.id ? "#1e1e1e" : "transparent",
                        border: "none", borderLeft: `3px solid ${fontId === f.id ? ACCENT : "transparent"}`,
                        cursor: "pointer", textAlign: "left", transition: "all .15s",
                      }}
                    >
                      <span style={{ fontFamily: f.family, fontSize: 15, color: fontId === f.id ? "#fff" : "#aaa" }}>{f.name}</span>
                      <span style={{ fontSize: 9, color: fontId === f.id ? ACCENT : "#484848", letterSpacing: ".1em", textTransform: "uppercase", marginTop: 1, fontFamily: "inherit" }}>{f.tag}</span>
                    </button>
                  ))}
                </div>
              )}

              {tab === "motion" && (
                <div style={{ padding: 12 }}>
                  <div style={{ fontSize: 9, color: "#444", letterSpacing: ".15em", textTransform: "uppercase", marginBottom: 8 }}>Animation</div>
                  {MOTIONS.map(m => (
                    <button
                      key={m.id}
                      onClick={() => changeMotion(m.id)}
                      className={`panel-btn ${motion === m.id ? "active" : ""}`}
                    >
                      <span style={{ fontSize: 16, width: 20, textAlign: "center" }}>{m.icon}</span>
                      <span>{m.name}</span>
                    </button>
                  ))}

                  <div style={{ marginTop: 18, fontSize: 9, color: "#444", letterSpacing: ".15em", textTransform: "uppercase", marginBottom: 8 }}>Text Align</div>
                  <div style={{ display: "flex", gap: 6 }}>
                    {[["left","⬅"],["center","⬌"],["right","➡"],["justify","≡"]].map(([v,icon]) => (
                      <button
                        key={v}
                        className="fmt-btn"
                        onClick={() => handleAlign(v)}
                        style={{ flex: 1, padding: "6px 2px", borderColor: align === v ? ACCENT : "#333", color: align === v ? ACCENT : "#666" }}
                      >{icon}</button>
                    ))}
                  </div>
                </div>
              )}

              {tab === "audience" && (
                <div style={{ padding: 12 }}>
                  <div style={{ fontSize: 9, color: "#444", letterSpacing: ".15em", textTransform: "uppercase", marginBottom: 8 }}>Audience Presets</div>
                  {AUDIENCES.map(a => (
                    <button
                      key={a.id}
                      onClick={() => applyPreset(a)}
                      className="panel-btn"
                      style={{ fontFamily: "'Cormorant Garamond', serif", justifyContent: "flex-start" }}
                    >
                      {a.label}
                    </button>
                  ))}
                  <div style={{ marginTop: 12, padding: 10, background: "#111", borderRadius: 6, border: "1px solid #1e1e1e", fontSize: 10, color: "#444", lineHeight: 1.7 }}>
                    Presets instantly configure paper, font, color & size for your intended reader.
                  </div>
                </div>
              )}
            </div>
          </aside>
        )}

        <main style={{ flex: 1, overflow: "auto", padding: "20px 24px", display: "flex", flexDirection: "column", alignItems: "center" }}>

          <div style={{ display: "flex", alignItems: "center", gap: 5, padding: "6px 10px", background: "#141414", border: "1px solid #222", borderRadius: 8, marginBottom: 18, flexWrap: "wrap", width: "100%", maxWidth: 660 }}>
            <FmtBtn label="B" cmd="bold"         extra={{ fontWeight:700 }} />
            <FmtBtn label="I" cmd="italic"        extra={{ fontStyle:"italic" }} />
            <FmtBtn label="U" cmd="underline"     extra={{ textDecoration:"underline" }} />
            <FmtBtn label="S" cmd="strikeThrough" extra={{ textDecoration:"line-through" }} />

            <div style={{ width:1, height:18, background:"#2a2a2a", margin:"0 3px" }} />

            <AlignBtn val="left"    icon="⬅" active={align === "left"} />
            <AlignBtn val="center"  icon="⬌" active={align === "center"} />
            <AlignBtn val="right"   icon="➡" active={align === "right"} />
            <AlignBtn val="justify" icon="≡" active={align === "justify"} />

            <div style={{ width:1, height:18, background:"#2a2a2a", margin:"0 3px" }} />

            <label title="Highlight / text color" style={{ position:"relative" }}>
              <button className="fmt-btn" style={{ padding:"4px 8px", position:"relative" }}>
                <span style={{ fontSize:14 }}>A</span>
                <input type="color" onChange={e => fmt("foreColor", e.target.value)}
                  style={{ position:"absolute", inset:0, opacity:0, cursor:"pointer", width:"100%", height:"100%" }} />
              </button>
            </label>

            <div style={{ flex:1 }} />
            <span style={{ fontSize:10, color:"#383838", letterSpacing:".1en", fontFamily:"'Cormorant Garamond', serif" }}>
              {font.family.split(",")[0].replace(/'/g, "")}
            </span>
          </div>

          <div
            key={animKey}
            style={{
              ...bgStyle,
              ...getAnimCss(motion),
              width: "100%",
              maxWidth: 660,
              minHeight: 620,
              borderRadius: 2,
              boxShadow: isDark
                ? "0 6px 60px rgba(0,0,0,.8), 0 0 0 1px rgba(255,255,255,.03)"
                : "0 6px 60px rgba(0,0,0,.45), 0 0 0 1px rgba(0,0,0,.07)",
              padding: bg === "looseleaf" ? "56px 80px 60px 84px" : "56px 76px 60px",
              position: "relative",
            }}
          >
            {bg === "looseleaf" && (
              <div style={{ position:"absolute", left:16, top:0, bottom:0, display:"flex", flexDirection:"column", justifyContent:"space-evenly", alignItems:"center", paddingBlock:40 }}>
                {[0,1,2].map(i => (
                  <div key={i} style={{ width:13, height:13, borderRadius:"50%", border:"2px solid #d0d8e8", background:"rgba(200,210,240,.15)", flexShrink:0 }} />
                ))}
              </div>
            )}

            <div
              ref={titleRef}
              contentEditable
              suppressContentEditableWarning
              data-ph="Document Title"
              style={{
                fontFamily: font.family,
                fontSize: Math.round(fontSize * 1.9),
                color: textColor,
                fontWeight: 700,
                lineHeight: 1.2,
                marginBottom: 22,
                paddingBottom: 14,
                borderBottom: `1px solid ${textColor}25`,
                textAlign: align as "left" | "center" | "right" | "justify",
                wordBreak: "break-word",
              }}
            />

            <div
              ref={editorRef}
              contentEditable
              suppressContentEditableWarning
              data-ph="Begin writing your document here…"
              style={{
                fontFamily: font.family,
                fontSize,
                color: textColor,
                lineHeight: 1.9,
                minHeight: 400,
                textAlign: align as "left" | "center" | "right" | "justify",
                wordBreak: "break-word",
              }}
            />
          </div>

          <div style={{ marginTop: 14, fontSize: 10, color: "#2a2a2a", letterSpacing: ".12em" }}>
            CLICK TITLE OR BODY TO WRITE  ✦  CUSTOMIZE WITH THE PANEL
          </div>
        </main>
      </div>
    </div>
  );
}