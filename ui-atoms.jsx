// UI atoms — icons, status dot, avatar, pin pad

const Icon = {
  plus:     () => <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
  search:   () => <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.6"/><path d="M10.5 10.5L13.5 13.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>,
  close:    () => <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>,
  check:    () => <svg width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M3 8l3.5 3.5L13 4.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  paste:    () => <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="3.5" y="2.5" width="9" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.4"/><path d="M6 2v2h4V2" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/></svg>,
  export:   () => <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 10V2M8 2L5 5M8 2l3 3M3 10v3a1 1 0 001 1h8a1 1 0 001-1v-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  link:     () => <svg width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M7 9a2.5 2.5 0 003.5 0l2-2a2.5 2.5 0 00-3.5-3.5l-1 1M9 7a2.5 2.5 0 00-3.5 0l-2 2A2.5 2.5 0 007 12.5l1-1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  chevron:  () => <svg width="10" height="10" viewBox="0 0 16 16" fill="none"><path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  arrow:    () => <svg width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M4 12L12 4M12 4H6M12 4v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  lock:     () => <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="3" y="7" width="10" height="7" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M5 7V5a3 3 0 016 0v2" stroke="currentColor" strokeWidth="1.5"/></svg>,
  trash:    () => <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M5 3v-.5A1.5 1.5 0 016.5 1h3A1.5 1.5 0 0111 2.5V3m-7 0h10m-1 0v10.5A1.5 1.5 0 0111.5 15h-7A1.5 1.5 0 013 13.5V3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  bell:     () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M15 17h5l-1.4-1.4A2 2 0 0118 14V11a6 6 0 00-4-5.66V5a2 2 0 10-4 0v.34A6 6 0 006 11v3a2 2 0 01-.6 1.4L4 17h5m6 0H9m6 0a3 3 0 01-6 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  home:     () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M3 12L12 4l9 8M5 10v9a1 1 0 001 1h4v-5h4v5h4a1 1 0 001-1v-9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  board:    () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="18" rx="2" stroke="currentColor" strokeWidth="1.8"/><rect x="14" y="3" width="7" height="11" rx="2" stroke="currentColor" strokeWidth="1.8"/><rect x="14" y="18" width="7" height="3" rx="1" stroke="currentColor" strokeWidth="1.8"/></svg>,
  list:     () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M9 6h12M9 12h12M9 18h12M4 6v.01M4 12v.01M4 18v.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
  calendar: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.8"/><path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>,
  swap:     () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M7 16V4m0 0L4 7m3-3l3 3M17 8v12m0 0l3-3m-3 3l-3-3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  focus:    () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>,
  checkBox: () => <svg width="11" height="11" viewBox="0 0 16 16" fill="none"><path d="M3 6l2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><rect x="1.5" y="1.5" width="13" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.3"/></svg>,
};

// ── Status dot ──────────────────────────────────────────────────────────────
function StatusDot({ status, size = 14, onClick }) {
  const s = STATUSES.find(x => x.id === status) || STATUSES[0];
  const r = size / 2;
  const isProgress = status === "progress";
  const isDone     = status === "done";
  const isWaiting  = status === "waiting";
  const isCancel   = status === "cancel";

  return (
    <button onClick={onClick} style={{
      width: size + 4, height: size + 4, padding: 0, background: "transparent", border: "none",
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      cursor: onClick ? "pointer" : "default", flexShrink: 0,
    }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {isProgress ? (
          <>
            <circle cx={r} cy={r} r={r-1} fill="none" stroke={s.ring} strokeWidth="1.5"/>
            <circle cx={r} cy={r} r={r-1} fill="none" stroke={s.color} strokeWidth="1.5"
                    strokeDasharray={`${(r-1)*2*Math.PI*0.6} ${(r-1)*2*Math.PI}`}
                    transform={`rotate(-90 ${r} ${r})`} strokeLinecap="round"/>
          </>
        ) : isDone ? (
          <>
            <circle cx={r} cy={r} r={r-1} fill={s.color}/>
            <path d={`M${r-3} ${r} l${2.2} ${2.2} l${4} -${4.2}`} stroke="white" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          </>
        ) : isWaiting ? (
          <>
            <circle cx={r} cy={r} r={r-1} fill="none" stroke={s.color} strokeWidth="1.3" strokeDasharray="2 1.5"/>
            <circle cx={r} cy={r} r={1.5} fill={s.color}/>
          </>
        ) : isCancel ? (
          <>
            <circle cx={r} cy={r} r={r-1} fill="none" stroke={s.ring} strokeWidth="1.3"/>
            <path d={`M${r-2.5} ${r-2.5} l5 5 M${r+2.5} ${r-2.5} l-5 5`} stroke={s.color} strokeWidth="1.3" strokeLinecap="round"/>
          </>
        ) : (
          <circle cx={r} cy={r} r={r-1} fill="none" stroke={s.ring} strokeWidth="1.5" strokeDasharray="1.5 1.5"/>
        )}
      </svg>
    </button>
  );
}

// ── Avatar ──────────────────────────────────────────────────────────────────
function Avatar({ pic, size = 24 }) {
  const p = PEOPLE.find(x => x.id === pic) || PEOPLE[0];
  return (
    <div style={{
      width: size, height: size, borderRadius: size / 2,
      background: p.color, color: "white",
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      fontSize: size <= 22 ? 9 : 11, fontWeight: 700, flexShrink: 0, letterSpacing: 0,
    }} title={p.name}>{p.initials}</div>
  );
}

// ── Pill / chip ──────────────────────────────────────────────────────────────
function Pill({ children, color, bg, onClick }) {
  return (
    <span onClick={onClick} style={{
      display: "inline-flex", alignItems: "center", gap: 4, padding: "3px 9px",
      fontSize: 11, fontWeight: 600, borderRadius: 50, background: bg, color,
      cursor: onClick ? "pointer" : "default", letterSpacing: 0, whiteSpace: "nowrap",
    }}>{children}</span>
  );
}

// ── Priority badge ───────────────────────────────────────────────────────────
function PriorityBadge({ priority }) {
  const p = PRIORITIES.find(x => x.id === priority);
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 3,
      color: p.color, fontSize: 11, fontWeight: 700,
      background: p.color + "15", padding: "2px 7px", borderRadius: 50,
    }}>
      <span style={{ fontFamily: "ui-monospace, monospace", fontSize: 10 }}>{p.glyph}</span>
      {p.label}
    </span>
  );
}

// ── Filter chip ──────────────────────────────────────────────────────────────
function FilterChip({ label, active, onClick, color }) {
  const activeColor = color || THEME.primary;
  return (
    <button onClick={onClick} style={{
      padding: "7px 16px", borderRadius: 50,
      border: `1.5px solid ${active ? activeColor : THEME.border}`,
      background: active ? activeColor + "18" : THEME.surface,
      color: active ? activeColor : THEME.textMuted,
      fontSize: 13, fontWeight: 600, cursor: "pointer",
      whiteSpace: "nowrap", transition: "all 0.15s",
      outline: "none",
    }}>{label}</button>
  );
}

// ── PIN pad ──────────────────────────────────────────────────────────────────
function PinPad({ onUnlock }) {
  const [pin, setPin]   = useState("");
  const [shake, setShake] = useState(false);
  const CORRECT = "2404";

  useEffect(() => {
    if (pin.length === 4) {
      if (pin === CORRECT) setTimeout(onUnlock, 200);
      else { setShake(true); setTimeout(() => { setShake(false); setPin(""); }, 400); }
    }
  }, [pin]);

  const press = d => setPin(p => p.length < 4 ? p + d : p);

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "linear-gradient(155deg, #FFF0EB 0%, #FFFFFF 45%, #E6FBF8 100%)",
      padding: "40px 24px", position: "relative", overflow: "hidden",
    }}>
      {/* Decorative blobs */}
      <div style={{ position:"absolute", width:360, height:360, borderRadius:"50%", background:"radial-gradient(circle, rgba(255,87,34,0.14) 0%, transparent 70%)", top:-100, right:-80, pointerEvents:"none" }}/>
      <div style={{ position:"absolute", width:280, height:280, borderRadius:"50%", background:"radial-gradient(circle, rgba(0,201,167,0.12) 0%, transparent 70%)", bottom:-60, left:-60, pointerEvents:"none" }}/>
      <div style={{ position:"absolute", width:200, height:200, borderRadius:"50%", background:"radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)", top:"30%", left:-40, pointerEvents:"none" }}/>

      <div style={{ animation: shake ? "pinShake 0.4s" : "none", display:"flex", flexDirection:"column", alignItems:"center", gap:32, position:"relative", zIndex:1 }}>

        {/* Logo + greeting */}
        <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:14, textAlign:"center" }}>
          <div style={{
            width:72, height:72, borderRadius:22, background:THEME.primary,
            display:"flex", alignItems:"center", justifyContent:"center",
            boxShadow:"0 12px 32px rgba(255,87,34,0.38)",
            fontSize:34, fontWeight:800, color:"white", letterSpacing:-1,
          }}>P</div>
          <div>
            <div style={{ fontSize:28, fontWeight:800, color:THEME.text, letterSpacing:-0.5, lineHeight:1.2 }}>Welcome back! 👋</div>
            <div style={{ fontSize:14, color:THEME.textMuted, marginTop:8, fontWeight:500 }}>Masukkan PIN untuk melanjutkan</div>
          </div>
        </div>

        {/* PIN dots */}
        <div style={{ display:"flex", gap:14 }}>
          {[0,1,2,3].map(i => (
            <div key={i} style={{
              width:14, height:14, borderRadius:7,
              background: i < pin.length ? THEME.primary : "transparent",
              border: `2px solid ${i < pin.length ? THEME.primary : THEME.textLight}`,
              transition: "all 0.18s cubic-bezier(0.34,1.56,0.64,1)",
              transform: i < pin.length ? "scale(1.15)" : "scale(1)",
            }}/>
          ))}
        </div>

        {/* Numpad */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3, 72px)", gap:12 }}>
          {["1","2","3","4","5","6","7","8","9"].map(d => (
            <button key={d} onClick={() => press(d)} className="pin-num-btn" style={pinNumBtnStyle}>{d}</button>
          ))}
          <button onClick={() => setPin("")} className="pin-num-btn" style={{ ...pinNumBtnStyle, fontSize:11, color:THEME.textMuted, letterSpacing:1.2, fontWeight:700 }}>CLR</button>
          <button onClick={() => press("0")} className="pin-num-btn" style={pinNumBtnStyle}>0</button>
          <button onClick={() => setPin(p => p.slice(0,-1))} className="pin-num-btn" style={{ ...pinNumBtnStyle, fontSize:20, color:THEME.textMuted }}>⌫</button>
        </div>

        <div style={{ fontSize:11, color:THEME.textLight, letterSpacing:2.5, textTransform:"uppercase", fontWeight:600 }}>PMO · Internal · 2026</div>
      </div>

      <style>{`
        @keyframes pinShake { 0%,100%{transform:translateX(0)} 20%,60%{transform:translateX(-10px)} 40%,80%{transform:translateX(10px)} }
        .pin-num-btn:hover { background:#F8F9FA !important; transform:scale(0.96) !important; }
        .pin-num-btn:active { transform:scale(0.91) !important; }
      `}</style>
    </div>
  );
}

const pinNumBtnStyle = {
  width:72, height:72, borderRadius:36,
  border: `1.5px solid ${THEME.border}`,
  background: THEME.surface,
  fontSize:22, fontWeight:600, color:THEME.text,
  cursor:"pointer", transition:"all 0.12s",
  boxShadow:"0 2px 10px rgba(0,0,0,0.07)",
  display:"flex", alignItems:"center", justifyContent:"center",
};

Object.assign(window, { Icon, StatusDot, Avatar, Pill, PriorityBadge, FilterChip, PinPad });
