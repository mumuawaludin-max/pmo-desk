// Main App — mobile-first shell with bottom nav

const { useState: useAS, useMemo: useAM, useEffect: useAE } = React;

// ── Bottom navigation ────────────────────────────────────────────────────────
function BottomNav({ tab, setTab, onPaste, onDigest }) {
  const items = [
    { id: "home",     label: "Home",    icon: () => <Icon.home />    },
    { id: "list",     label: "Tasks",   icon: () => <Icon.list />    },
    { id: "board",    label: "Board",   icon: () => <Icon.board />   },
    { id: "calendar", label: "Kalender",icon: () => <Icon.calendar />},
  ];
  return (
    <nav style={{
      position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
      width: "100%", maxWidth: 480,
      background: "white", borderTop: `1px solid ${THEME.border}`,
      display: "flex", padding: "10px 0 14px",
      zIndex: 50, boxShadow: "0 -4px 20px rgba(0,0,0,0.07)",
    }}>
      {items.map(item => {
        const active = tab === item.id;
        return (
          <button key={item.id} onClick={() => setTab(item.id)} style={{
            flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
            background: "transparent", border: "none", cursor: "pointer",
            color: active ? THEME.primary : THEME.textLight, transition: "color 0.15s",
          }}>
            <div style={{ transition: "transform 0.15s", transform: active ? "scale(1.1)" : "scale(1)" }}>
              <item.icon />
            </div>
            <span style={{ fontSize: 10, fontWeight: active ? 700 : 500 }}>{item.label}</span>
            {active && <div style={{ width: 4, height: 4, borderRadius: 2, background: THEME.primary, marginTop: -2 }} />}
          </button>
        );
      })}
    </nav>
  );
}

// ── Top bar ──────────────────────────────────────────────────────────────────
function TopBar({ title, subtitle, onLock, onPaste, onDigest, onAdd, showActions = false, focus, setFocus, search, setSearch, showSearch, setShowSearch }) {
  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 40,
      background: "white", borderBottom: `1px solid ${THEME.border}`,
      padding: "12px 20px",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, maxWidth: 480, margin: "0 auto" }}>
        {/* Logo */}
        <div style={{ width: 36, height: 36, borderRadius: 11, background: THEME.primary, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 18, color: "white", flexShrink: 0 }}>P</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: THEME.text, lineHeight: 1.1 }}>{title}</div>
          {subtitle && <div style={{ fontSize: 11, color: THEME.textMuted, marginTop: 2 }}>{subtitle}</div>}
        </div>

        {showActions && (
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <button onClick={() => setShowSearch(!showSearch)} style={iconBtnStyle(showSearch ? THEME.primarySoft : "transparent", showSearch ? THEME.primary : THEME.textMuted)} title="Cari">
              <Icon.search />
            </button>
            <button onClick={onPaste} style={iconBtnStyle("transparent", THEME.textMuted)} title="Paste WA">
              <Icon.paste />
            </button>
            <button onClick={onDigest} style={iconBtnStyle("transparent", THEME.textMuted)} title="Digest">
              <Icon.export />
            </button>
          </div>
        )}

        {/* Avatar / lock */}
        <button onClick={onLock} style={{ width: 36, height: 36, borderRadius: 18, background: THEME.primary, display: "flex", alignItems: "center", justifyContent: "center", border: "none", cursor: "pointer", color: "white", fontWeight: 700, fontSize: 13 }} title="Lock">
          R
        </button>
      </div>

      {/* Search bar slide-down */}
      {showSearch && (
        <div style={{ maxWidth: 480, margin: "10px auto 0", position: "relative" }}>
          <span style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: THEME.textMuted, pointerEvents: "none" }}><Icon.search /></span>
          <input
            autoFocus
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Cari task…"
            style={{ width: "100%", padding: "9px 12px 9px 34px", border: `1.5px solid ${THEME.border}`, borderRadius: 12, fontSize: 14, background: THEME.bg, outline: "none", color: THEME.text }}
          />
          {search && (
            <button onClick={() => setSearch("")} style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: THEME.textMuted }}>
              <Icon.close />
            </button>
          )}
        </div>
      )}
    </header>
  );
}

const iconBtnStyle = (bg, color) => ({
  width: 34, height: 34, borderRadius: 10, border: "none",
  background: bg, color, cursor: "pointer",
  display: "inline-flex", alignItems: "center", justifyContent: "center",
  transition: "all 0.12s",
});

// ── Greeting / hero card ─────────────────────────────────────────────────────
function GreetingCard({ stats, onAdd }) {
  const pct = stats.total ? Math.round(stats.done / stats.total * 100) : 0;
  const r = 26, c = 2 * Math.PI * r;

  return (
    <div style={{ padding: "16px 20px 0" }}>
      <div style={{
        background: `linear-gradient(135deg, ${THEME.primary} 0%, #FF8A65 100%)`,
        borderRadius: 24, padding: "22px 22px 18px",
        color: "white", position: "relative", overflow: "hidden",
      }}>
        {/* Background decor */}
        <div style={{ position: "absolute", width: 200, height: 200, borderRadius: "50%", background: "rgba(255,255,255,0.07)", top: -60, right: -40, pointerEvents: "none" }} />
        <div style={{ position: "absolute", width: 120, height: 120, borderRadius: "50%", background: "rgba(255,255,255,0.05)", bottom: -30, left: 100, pointerEvents: "none" }} />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", position: "relative" }}>
          <div style={{ flex: 1, paddingRight: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 600, opacity: 0.8, letterSpacing: 0.5, textTransform: "uppercase" }}>Jumat · 24 April 2026</div>
            <div style={{ fontSize: 24, fontWeight: 800, lineHeight: 1.25, marginTop: 8, letterSpacing: -0.3 }}>
              Hi, Tim PMO! 👋
            </div>
            <div style={{ fontSize: 14, fontWeight: 500, opacity: 0.88, marginTop: 6, lineHeight: 1.4 }}>
              {stats.total - stats.done} task menunggu, {stats.inProgress} sedang jalan.
            </div>
          </div>

          {/* Progress ring */}
          <div style={{ position: "relative", width: 64, height: 64, flexShrink: 0 }}>
            <svg width="64" height="64" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r={r} fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="4.5"/>
              <circle cx="32" cy="32" r={r} fill="none" stroke="white" strokeWidth="4.5"
                      strokeDasharray={`${c * pct / 100} ${c}`} strokeDashoffset="0"
                      transform="rotate(-90 32 32)" strokeLinecap="round"
                      style={{ transition: "stroke-dasharray 0.5s ease" }}/>
            </svg>
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", lineHeight: 1 }}>
              <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: -0.5 }}>{pct}<span style={{ fontSize: 9, opacity: 0.8 }}>%</span></div>
              <div style={{ fontSize: 9, opacity: 0.75, marginTop: 1 }}>{stats.done}/{stats.total}</div>
            </div>
          </div>
        </div>

        {/* Stat pills */}
        <div style={{ display: "flex", gap: 8, marginTop: 18, flexWrap: "wrap" }}>
          {[
            { label: "In Progress", value: stats.inProgress, color: "rgba(255,255,255,0.9)" },
            { label: "Blocked",     value: stats.blocked,    color: "rgba(255,255,255,0.9)" },
            { label: "Done",        value: stats.done,       color: "rgba(255,255,255,0.9)" },
          ].map(s => (
            <div key={s.label} style={{ background: "rgba(255,255,255,0.18)", borderRadius: 50, padding: "5px 12px", display: "flex", gap: 6, alignItems: "center" }}>
              <span style={{ fontSize: 12, opacity: 0.9 }}>{s.label}</span>
              <span style={{ fontSize: 13, fontWeight: 700 }}>{s.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── PIC mini rings ────────────────────────────────────────────────────────────
function PicMiniCards({ tasks }) {
  const today = "2026-04-24";
  return (
    <div style={{ padding: "14px 20px 0", display: "flex", gap: 10 }}>
      {PEOPLE.filter(p => p.id !== "both" && p.id !== "team").map(p => {
        const pt = tasks.filter(t => t.pic === p.id && t.date === today);
        const done = pt.filter(t => t.status === "done").length;
        const pct = pt.length ? Math.round(done / pt.length * 100) : 0;
        return (
          <div key={p.id} style={{
            flex: 1, background: THEME.surface, borderRadius: 16,
            padding: "12px 14px", border: `1px solid ${THEME.border}`,
            display: "flex", alignItems: "center", gap: 10,
          }}>
            <div style={{ width: 38, height: 38, borderRadius: 12, background: p.color + "18", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Avatar pic={p.id} size={28} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: THEME.text }}>{p.name}</div>
              <div style={{ fontSize: 11, color: THEME.textMuted, marginTop: 1 }}>{done}/{pt.length} selesai</div>
              <div style={{ height: 4, background: THEME.bg, borderRadius: 2, marginTop: 5, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${pct}%`, background: p.color, borderRadius: 2, transition: "width 0.4s ease" }} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── Status filter chips row ───────────────────────────────────────────────────
function FilterChipsRow({ filterStatus, setFilterStatus, filterPic, setFilterPic }) {
  return (
    <div style={{ padding: "14px 20px 0" }}>
      <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 2 }}>
        <FilterChip label="Semua" active={filterStatus === "all"} onClick={() => setFilterStatus("all")} />
        {STATUSES.map(s => (
          <FilterChip key={s.id} label={s.label} active={filterStatus === s.id}
                      onClick={() => setFilterStatus(filterStatus === s.id ? "all" : s.id)} color={s.color} />
        ))}
      </div>
    </div>
  );
}

// ── CTA promo banner ─────────────────────────────────────────────────────────
function CtaBanner({ onAdd }) {
  return (
    <div style={{ padding: "14px 20px 0" }}>
      <div style={{ background: THEME.primarySoft, borderRadius: 20, padding: "18px 20px", display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: THEME.text, lineHeight: 1.4 }}>Semua task sudah masuk? 🎯</div>
          <div style={{ fontSize: 13, color: THEME.textMuted, marginTop: 4 }}>Tambahkan task baru hari ini.</div>
          <button onClick={onAdd} style={{
            marginTop: 12, background: THEME.primary, color: "white",
            border: "none", borderRadius: 50, padding: "10px 20px",
            fontSize: 13, fontWeight: 700, cursor: "pointer",
            display: "inline-flex", alignItems: "center", gap: 6,
            boxShadow: "0 4px 14px rgba(255,87,34,0.35)",
          }}>
            <Icon.plus /> Tambah Task Baru
          </button>
        </div>
        <div style={{ fontSize: 44, flexShrink: 0 }}>📋</div>
      </div>
    </div>
  );
}

// ── Group label ──────────────────────────────────────────────────────────────
function SectionHeader({ label, count, color, statusId }) {
  return (
    <div style={{ padding: "16px 20px 8px", display: "flex", alignItems: "center", gap: 8 }}>
      {statusId && <StatusDot status={statusId} size={13} />}
      <span style={{ fontSize: 13, fontWeight: 700, color: color || THEME.text }}>{label}</span>
      <span style={{ fontSize: 12, color: THEME.textMuted, fontWeight: 500 }}>· {count}</span>
    </div>
  );
}

// ── Main App ─────────────────────────────────────────────────────────────────
function App() {
  const defaults = /*EDITMODE-BEGIN*/{ "startLocked": true }/*EDITMODE-END*/;
  const [tweaks, setTweaks] = useTweaks(defaults);

  const [locked, setLocked] = useAS(tweaks.startLocked);
  useAE(() => { setLocked(tweaks.startLocked); }, [tweaks.startLocked]);

  const store = useStore();
  const [tab, setTab]               = useAS("home");
  const [selectedId, setSelectedId] = useAS(null);
  const [pasteOpen, setPasteOpen]   = useAS(false);
  const [digestOpen, setDigestOpen] = useAS(false);
  const [search, setSearch]         = useAS("");
  const [showSearch, setShowSearch] = useAS(false);
  const [filterStatus, setFilterStatus] = useAS("all");
  const [filterPic, setFilterPic]   = useAS("all");
  const [focus, setFocus]           = useAS(false);

  const today = "2026-04-24";
  const selected = store.tasks.find(t => t.id === selectedId);

  const filtered = useAM(() => store.tasks.filter(t => {
    if (tab === "home" && t.date !== today) return false;
    if (filterStatus !== "all" && t.status !== filterStatus) return false;
    if (filterPic !== "all" && t.pic !== filterPic) return false;
    if (search && !(t.title + " " + t.notes).toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }), [store.tasks, tab, filterStatus, filterPic, search]);

  const stats = useAM(() => {
    const todayTasks = store.tasks.filter(t => t.date === today);
    const done = todayTasks.filter(t => t.status === "done").length;
    const inProgress = todayTasks.filter(t => t.status === "progress").length;
    const blocked = todayTasks.filter(t => t.status === "waiting").length;
    return { total: todayTasks.length, done, inProgress, blocked };
  }, [store.tasks]);

  if (locked) return <PinPad onUnlock={() => setLocked(false)} />;

  const tabTitles = { home: "PMO Desk", list: "Semua Task", board: "Board", calendar: "Kalender" };
  const tabSubs   = { home: "Jumat · 24 April 2026", list: `${filtered.length} task ditemukan`, board: "Kanban view", calendar: "Timeline minggu ini" };

  return (
    <div style={{ maxWidth: 480, margin: "0 auto", minHeight: "100vh", background: THEME.bg, display: "flex", flexDirection: "column", position: "relative" }}>

      <TopBar
        title={tabTitles[tab] || "PMO Desk"}
        subtitle={tabSubs[tab]}
        onLock={() => setLocked(true)}
        onPaste={() => setPasteOpen(true)}
        onDigest={() => setDigestOpen(true)}
        onAdd={() => { const id = store.add({}); setSelectedId(id); }}
        showActions={tab !== "home"}
        search={search} setSearch={setSearch}
        showSearch={showSearch} setShowSearch={setShowSearch}
        focus={focus} setFocus={setFocus}
      />

      <main style={{ flex: 1, overflowY: "auto", paddingBottom: 90 }}>

        {/* HOME TAB */}
        {tab === "home" && (
          <>
            <GreetingCard stats={stats} onAdd={() => { const id = store.add({}); setSelectedId(id); setTab("list"); }} />
            <PicMiniCards tasks={store.tasks} />
            <FilterChipsRow filterStatus={filterStatus} setFilterStatus={setFilterStatus} filterPic={filterPic} setFilterPic={setFilterPic} />
            <div style={{ height: 10 }} />
            <HomeTaskList tasks={filtered} store={store} onOpen={setSelectedId} />
            <CtaBanner onAdd={() => { const id = store.add({}); setSelectedId(id); }} />
            <div style={{ height: 20 }} />
          </>
        )}

        {/* LIST TAB */}
        {tab === "list" && (
          <>
            <div style={{ padding: "14px 20px 0", display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <FilterChip label="Semua PIC" active={filterPic === "all"} onClick={() => setFilterPic("all")} />
              {PEOPLE.map(p => (
                <FilterChip key={p.id} label={p.name} active={filterPic === p.id} onClick={() => setFilterPic(filterPic === p.id ? "all" : p.id)} color={p.color} />
              ))}
            </div>
            <FilterChipsRow filterStatus={filterStatus} setFilterStatus={setFilterStatus} filterPic={filterPic} setFilterPic={setFilterPic} />
            <div style={{ height: 10 }} />
            <HomeTaskList tasks={filtered} store={store} onOpen={setSelectedId} showDate />
            {filtered.length === 0 && <EmptyState />}
            <div style={{ height: 20 }} />

            {/* FAB */}
            <button onClick={() => { const id = store.add({}); setSelectedId(id); }} style={{
              position: "fixed", bottom: 80, right: "calc(50% - 220px)", zIndex: 45,
              width: 52, height: 52, borderRadius: 26,
              background: THEME.primary, color: "white", border: "none",
              cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 6px 20px rgba(255,87,34,0.45)",
              transition: "transform 0.15s",
            }}>
              <Icon.plus />
            </button>
          </>
        )}

        {/* BOARD TAB */}
        {tab === "board" && (
          <BoardView tasks={filtered} store={store} onOpen={setSelectedId} />
        )}

        {/* CALENDAR TAB */}
        {tab === "calendar" && (
          <CalendarView tasks={filtered} store={store} onOpen={setSelectedId} />
        )}
      </main>

      <BottomNav tab={tab} setTab={setTab} onPaste={() => setPasteOpen(true)} onDigest={() => setDigestOpen(true)} />

      {/* Overlays */}
      {selected && <Drawer task={selected} store={store} onClose={() => setSelectedId(null)} />}
      <PasteModal open={pasteOpen} onClose={() => setPasteOpen(false)} onImport={items => store.bulkAdd(items)} />
      <DigestModal open={digestOpen} store={store} onClose={() => setDigestOpen(false)} />

      {/* Tweaks panel */}
      <TweaksPanel title="Tweaks">
        <TweakSection title="Tampilan">
          <TweakToggle label="Mulai terkunci (PIN)" value={tweaks.startLocked} onChange={v => setTweaks({ startLocked: v })} />
        </TweakSection>
        <TweakSection title="Shortcut">
          <div style={{ fontSize: 11, color: "#64748B", lineHeight: 1.7 }}>
            Tap status circle untuk cycle (Todo→Progress→Done).<br/>
            Di Board, <b>drag</b> kartu antar kolom.<br/>
            PIN: <b>2404</b>
          </div>
        </TweakSection>
      </TweaksPanel>

      <style>{`
        .task-card:hover { box-shadow: 0 4px 16px rgba(0,0,0,0.10) !important; transform: translateY(-1px); }
        .task-card:active { transform: translateY(0); }
        .board-card:hover { box-shadow: 0 4px 16px rgba(0,0,0,0.10) !important; transform: translateY(-1px); }
        @keyframes pop { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
        select { appearance: none; background-image: url("data:image/svg+xml,%3Csvg width='10' height='10' viewBox='0 0 10 10' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M2 4l3 3 3-3' stroke='%2394A3B8' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 8px center; padding-right: 24px; }
      `}</style>
    </div>
  );
}

// ── Home task list (card style) ───────────────────────────────────────────────
function HomeTaskList({ tasks, store, onOpen, showDate = false }) {
  const groups = useMemo(() => {
    const order = ["progress", "waiting", "todo", "done", "cancel"];
    return order.map(sid => {
      const s = STATUSES.find(x => x.id === sid);
      return { ...s, items: tasks.filter(t => t.status === sid) };
    }).filter(g => g.items.length);
  }, [tasks]);

  if (tasks.length === 0) return null;

  return (
    <div>
      {groups.map(g => (
        <div key={g.id}>
          <SectionHeader label={g.label} count={g.items.length} color={g.color} statusId={g.id} />
          <div style={{ padding: "0 16px", display: "flex", flexDirection: "column", gap: 10 }}>
            {g.items.map(t => <TaskCard key={t.id} task={t} store={store} onOpen={onOpen} showDate={showDate} />)}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Task card ────────────────────────────────────────────────────────────────
function TaskCard({ task, store, onOpen, showDate = false }) {
  const s   = STATUSES.find(x => x.id === task.status);
  const cat = CATEGORIES.find(c => c.id === task.category);
  const subDone = task.subtasks.filter(x => x.done).length;

  const cycleStatus = e => {
    e.stopPropagation();
    const order = ["todo", "progress", "done"];
    const idx = order.indexOf(task.status);
    store.update(task.id, { status: order[(idx + 1) % order.length] });
  };

  return (
    <div onClick={() => onOpen(task.id)} className="task-card" style={{
      background: "white", borderRadius: 18, padding: "14px 16px",
      display: "flex", alignItems: "center", gap: 12,
      boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
      cursor: "pointer", transition: "all 0.15s",
      border: `1px solid ${THEME.border}`,
    }}>
      {/* Status icon box */}
      <div onClick={cycleStatus} style={{
        width: 44, height: 44, borderRadius: 14, background: s.bg,
        display: "flex", alignItems: "center", justifyContent: "center",
        flexShrink: 0, transition: "background 0.15s",
      }}>
        <StatusDot status={task.status} size={18} onClick={() => {}} />
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflow: "hidden" }}>
        <div style={{
          fontSize: 14, fontWeight: 600, color: task.status === "done" ? THEME.textMuted : THEME.text,
          textDecoration: task.status === "done" ? "line-through" : "none",
          overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
          lineHeight: 1.3,
        }}>
          {task.title || <span style={{ color: THEME.textLight, fontStyle: "italic" }}>Untitled</span>}
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 5, flexWrap: "wrap" }}>
          <Pill bg={cat.color + "15"} color={cat.color}>{cat.label}</Pill>
          {task.subtasks.length > 0 && (
            <span style={{ fontSize: 11, color: THEME.textMuted, display: "inline-flex", alignItems: "center", gap: 3 }}>
              <Icon.checkBox /> {subDone}/{task.subtasks.length}
            </span>
          )}
          {task.time && <span style={{ fontSize: 11, color: THEME.textMuted }}>🕐 {task.time}</span>}
          {showDate && <span style={{ fontSize: 11, color: THEME.textLight }}>{formatShortDate(task.date)}</span>}
          {task.link && <span style={{ color: THEME.blue }}><Icon.link /></span>}
        </div>
      </div>

      {/* Right: avatar + arrow */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, flexShrink: 0 }}>
        <Avatar pic={task.pic} size={26} />
        <div style={{ width: 26, height: 26, borderRadius: 8, background: THEME.bg, display: "flex", alignItems: "center", justifyContent: "center", color: THEME.textMuted }}>
          <Icon.arrow />
        </div>
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div style={{ padding: "60px 20px", textAlign: "center" }}>
      <div style={{ fontSize: 44, marginBottom: 12 }}>✨</div>
      <div style={{ fontSize: 20, fontWeight: 800, color: THEME.text, letterSpacing: -0.3 }}>Semua beres!</div>
      <div style={{ fontSize: 14, color: THEME.textMuted, marginTop: 6, lineHeight: 1.6 }}>Tidak ada task yang cocok<br/>dengan filter yang dipilih.</div>
    </div>
  );
}

function formatShortDate(d) {
  const months = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
  const dt = new Date(d + "T00:00");
  return `${dt.getDate()} ${months[dt.getMonth()]}`;
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
