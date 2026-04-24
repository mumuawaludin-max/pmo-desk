// Board + Calendar views (List/Home handled in app.jsx)

const { useState: useS3, useMemo: useM3 } = React;

// ── Board (Kanban) ────────────────────────────────────────────────────────────
function BoardView({ tasks, store, onOpen }) {
  const [dragId, setDragId] = useS3(null);
  const [dragOver, setDragOver] = useS3(null);

  return (
    <div style={{ padding: "16px 16px", overflowX: "auto" }}>
      <div style={{ display: "flex", gap: 12, minWidth: "fit-content" }}>
        {STATUSES.map(s => {
          const col = tasks.filter(t => t.status === s.id);
          const isOver = dragOver === s.id;
          return (
            <div
              key={s.id}
              onDragOver={e => { e.preventDefault(); setDragOver(s.id); }}
              onDragLeave={() => setDragOver(null)}
              onDrop={e => { e.preventDefault(); if (dragId) store.update(dragId, { status: s.id }); setDragId(null); setDragOver(null); }}
              style={{
                width: 240, flexShrink: 0,
                background: isOver ? s.bg : THEME.surface,
                borderRadius: 20, border: `1.5px solid ${isOver ? s.color + "60" : THEME.border}`,
                display: "flex", flexDirection: "column", minHeight: 300,
                transition: "all 0.15s",
              }}
            >
              {/* Column header */}
              <div style={{ padding: "14px 16px 10px", display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: 4, background: s.color, flexShrink: 0 }} />
                <span style={{ fontSize: 13, fontWeight: 700, color: THEME.text }}>{s.label}</span>
                <span style={{ fontSize: 12, color: THEME.textMuted, marginLeft: "auto", background: THEME.bg, borderRadius: 50, padding: "1px 8px", fontWeight: 600 }}>{col.length}</span>
              </div>

              {/* Cards */}
              <div style={{ padding: "0 10px 14px", display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
                {col.map(t => <KanbanCard key={t.id} task={t} store={store} onOpen={onOpen} onDragStart={() => setDragId(t.id)} />)}
                {col.length === 0 && (
                  <div style={{ padding: "24px 0", textAlign: "center", fontSize: 12, color: THEME.textLight }}>— kosong —</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function KanbanCard({ task, store, onOpen, onDragStart }) {
  const cat     = CATEGORIES.find(c => c.id === task.category);
  const s       = STATUSES.find(x => x.id === task.status);
  const subDone = task.subtasks.filter(x => x.done).length;

  return (
    <div
      draggable onDragStart={onDragStart}
      onClick={() => onOpen(task.id)}
      className="board-card"
      style={{
        background: "white", borderRadius: 14, padding: "12px 14px",
        border: `1px solid ${THEME.border}`, cursor: "pointer",
        boxShadow: "0 1px 4px rgba(0,0,0,0.05)", transition: "all 0.15s",
      }}
    >
      {/* Priority stripe */}
      <div style={{ height: 3, width: "100%", background: s.color + "40", borderRadius: 99, marginBottom: 10 }} />

      <div style={{ fontSize: 13, fontWeight: 600, color: task.status === "done" ? THEME.textMuted : THEME.text, lineHeight: 1.4, marginBottom: 10,
                    textDecoration: task.status === "done" ? "line-through" : "none" }}>
        {task.title || <span style={{ color: THEME.textLight, fontStyle: "italic" }}>Untitled</span>}
      </div>

      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        <Pill bg={cat.color + "15"} color={cat.color}>{cat.label}</Pill>
        <PriorityBadge priority={task.priority} />
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontSize: 11, color: THEME.textMuted, display: "flex", gap: 8, alignItems: "center" }}>
          {task.subtasks.length > 0 && <span>{subDone}/{task.subtasks.length} ✓</span>}
          {task.time && <span>🕐 {task.time}</span>}
          {task.link && <Icon.link />}
        </div>
        <Avatar pic={task.pic} size={22} />
      </div>
    </div>
  );
}

// ── Calendar / Timeline ──────────────────────────────────────────────────────
function CalendarView({ tasks, store, onOpen }) {
  const days  = ["2026-04-20","2026-04-21","2026-04-22","2026-04-23","2026-04-24","2026-04-25","2026-04-26"];
  const names = ["Sen","Sel","Rab","Kam","Jum","Sab","Min"];

  return (
    <div style={{ padding: "16px 16px" }}>
      {/* Day headers */}
      <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4 }}>
        {days.map((d, i) => {
          const isToday = d === "2026-04-24";
          const dayTasks = tasks.filter(t => t.date === d);
          return (
            <div key={d} style={{
              flexShrink: 0, width: 58, textAlign: "center",
              padding: "10px 6px",
              background: isToday ? THEME.primary : "white",
              borderRadius: 16, border: `1.5px solid ${isToday ? THEME.primary : THEME.border}`,
            }}>
              <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: 0.5, textTransform: "uppercase", color: isToday ? "rgba(255,255,255,0.8)" : THEME.textMuted }}>{names[i]}</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: isToday ? "white" : THEME.text, lineHeight: 1.2, marginTop: 4, letterSpacing: -0.5 }}>{d.slice(8)}</div>
              {dayTasks.length > 0 && (
                <div style={{ fontSize: 10, fontWeight: 600, color: isToday ? "rgba(255,255,255,0.9)" : THEME.primary, marginTop: 4 }}>{dayTasks.length} task</div>
              )}
            </div>
          );
        })}
      </div>

      {/* Timeline by PIC */}
      <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 16 }}>
        {PEOPLE.map(p => {
          const picTasks = tasks.filter(t => t.pic === p.id);
          if (!picTasks.length) return null;
          return (
            <div key={p.id} style={{ background: "white", borderRadius: 16, border: `1px solid ${THEME.border}`, overflow: "hidden" }}>
              {/* PIC header */}
              <div style={{ padding: "12px 14px", display: "flex", alignItems: "center", gap: 8, borderBottom: `1px solid ${THEME.border}` }}>
                <Avatar pic={p.id} size={28} />
                <span style={{ fontSize: 13, fontWeight: 700, color: THEME.text }}>{p.name}</span>
                <span style={{ fontSize: 11, color: THEME.textMuted, marginLeft: "auto" }}>{picTasks.length} task</span>
              </div>

              {/* Days row */}
              <div style={{ display: "flex", gap: 0, overflowX: "auto" }}>
                {days.map(d => {
                  const isToday = d === "2026-04-24";
                  const dayTasks = picTasks.filter(t => t.date === d);
                  return (
                    <div key={d} style={{
                      flex: 1, minWidth: 80, padding: "8px",
                      background: isToday ? THEME.primarySoft : "transparent",
                      borderRight: `1px solid ${THEME.border}`,
                      display: "flex", flexDirection: "column", gap: 4,
                    }}>
                      {dayTasks.map(t => {
                        const s = STATUSES.find(x => x.id === t.status);
                        return (
                          <div key={t.id} onClick={() => onOpen(t.id)} className="cal-chip" style={{
                            padding: "6px 8px", borderRadius: 8,
                            background: s.bg, borderLeft: `2.5px solid ${s.color}`,
                            cursor: "pointer", transition: "transform 0.1s",
                          }}>
                            <div style={{ fontSize: 11, fontWeight: 600, color: THEME.text, lineHeight: 1.3 }}>
                              {t.title.length > 40 ? t.title.slice(0, 40) + "…" : t.title}
                            </div>
                            {t.time && <div style={{ fontSize: 10, color: THEME.textMuted, marginTop: 2 }}>🕐 {t.time}</div>}
                          </div>
                        );
                      })}
                      {!dayTasks.length && <div style={{ height: 24, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: THEME.textLight }}>—</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Date format helpers ──────────────────────────────────────────────────────
function formatDate(d) {
  const months = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
  const days   = ["Min","Sen","Sel","Rab","Kam","Jum","Sab"];
  const dt = new Date(d + "T00:00");
  return `${days[dt.getDay()]}, ${dt.getDate()} ${months[dt.getMonth()]}`;
}
function formatShortDate(d) {
  const months = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
  const dt = new Date(d + "T00:00");
  return `${dt.getDate()} ${months[dt.getMonth()]}`;
}

Object.assign(window, { BoardView, CalendarView, formatDate, formatShortDate });
