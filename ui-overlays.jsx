// Overlays — task drawer, paste modal, digest modal

const { useState: useS2, useEffect: useE2, useMemo: useM2 } = React;

// ── Task detail drawer ────────────────────────────────────────────────────────
function Drawer({ task, store, onClose }) {
  if (!task) return null;
  const [noteInput, setNoteInput] = useS2("");

  const toggleSub      = sid => store.update(task.id, { subtasks: task.subtasks.map(s => s.id === sid ? { ...s, done: !s.done } : s) });
  const addSub         = () => store.update(task.id, { subtasks: [...task.subtasks, { id: "s" + Date.now(), text: "Sub-task baru", done: false }] });
  const updateSubText  = (sid, text) => store.update(task.id, { subtasks: task.subtasks.map(s => s.id === sid ? { ...s, text } : s) });
  const removeSub      = sid => store.update(task.id, { subtasks: task.subtasks.filter(s => s.id !== sid) });
  const addHist        = text => { if (!text.trim()) return; store.update(task.id, { history: [...task.history, { at: "Baru saja", who: task.pic, text }] }); };

  const s = STATUSES.find(x => x.id === task.status);
  const subDone = task.subtasks.filter(x => x.done).length;
  const subPct  = task.subtasks.length ? Math.round(subDone / task.subtasks.length * 100) : 0;

  return (
    <>
      <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,0.4)", zIndex: 60, animation: "fade 0.15s ease-out" }} />
      <div style={{
        position: "fixed", top: 0, right: 0, bottom: 0, width: "min(460px, 100vw)",
        background: "white", zIndex: 61, display: "flex", flexDirection: "column",
        boxShadow: "-8px 0 40px rgba(0,0,0,0.15)",
        animation: "slideRight 0.22s cubic-bezier(0.32,0.72,0,1)",
      }}>
        {/* Drawer header */}
        <div style={{ padding: "16px 20px", borderBottom: `1px solid ${THEME.border}`, display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 11, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <StatusDot status={task.status} size={16} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, color: THEME.textMuted, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>{task.id.toUpperCase()}</div>
            <div style={{ fontSize: 12, color: s.color, fontWeight: 700, marginTop: 1 }}>{s.label}</div>
          </div>
          <button onClick={() => { store.remove(task.id); onClose(); }} style={drawerIconBtn("#EF444420", "#EF4444")} title="Hapus task">
            <Icon.trash />
          </button>
          <button onClick={onClose} style={drawerIconBtn(THEME.bg, THEME.textMuted)} title="Tutup">
            <Icon.close />
          </button>
        </div>

        {/* Scrollable body */}
        <div style={{ flex: 1, overflowY: "auto", padding: "20px" }}>

          {/* Title */}
          <textarea
            value={task.title}
            onChange={e => store.update(task.id, { title: e.target.value })}
            placeholder="Judul task…"
            rows={2}
            style={{ width: "100%", background: "transparent", border: "none", resize: "none", color: THEME.text, fontSize: 20, fontWeight: 700, lineHeight: 1.35, outline: "none", padding: 0, letterSpacing: -0.3 }}
          />

          {/* Subtask progress bar */}
          {task.subtasks.length > 0 && (
            <div style={{ marginTop: 12, marginBottom: 4 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: THEME.textMuted }}>Progress Checklist</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: THEME.primary }}>{subDone}/{task.subtasks.length}</span>
              </div>
              <div style={{ height: 6, background: THEME.bg, borderRadius: 3, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${subPct}%`, background: THEME.primary, borderRadius: 3, transition: "width 0.3s ease" }} />
              </div>
            </div>
          )}

          {/* Properties */}
          <div style={{ marginTop: 18, display: "grid", gridTemplateColumns: "100px 1fr", rowGap: 10, columnGap: 12, alignItems: "center" }}>
            <PropLabel>Status</PropLabel>
            <select value={task.status} onChange={e => store.update(task.id, { status: e.target.value })} style={selectSt}>
              {STATUSES.map(x => <option key={x.id} value={x.id}>{x.label}</option>)}
            </select>

            <PropLabel>PIC</PropLabel>
            <select value={task.pic} onChange={e => store.update(task.id, { pic: e.target.value })} style={selectSt}>
              {PEOPLE.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>

            <PropLabel>Prioritas</PropLabel>
            <select value={task.priority} onChange={e => store.update(task.id, { priority: e.target.value })} style={selectSt}>
              {PRIORITIES.map(p => <option key={p.id} value={p.id}>{p.label}</option>)}
            </select>

            <PropLabel>Kategori</PropLabel>
            <select value={task.category} onChange={e => store.update(task.id, { category: e.target.value })} style={selectSt}>
              {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>

            <PropLabel>Tanggal</PropLabel>
            <input type="date" value={task.date} onChange={e => store.update(task.id, { date: e.target.value })} style={selectSt} />

            <PropLabel>Jam</PropLabel>
            <input type="text" placeholder="HH:MM" value={task.time || ""} onChange={e => store.update(task.id, { time: e.target.value })} style={selectSt} />

            <PropLabel>Link</PropLabel>
            <input type="url" placeholder="https://…" value={task.link || ""} onChange={e => store.update(task.id, { link: e.target.value })} style={selectSt} />
          </div>

          {/* Notes */}
          <div style={{ marginTop: 20 }}>
            <SectionLabel>Catatan</SectionLabel>
            <textarea
              value={task.notes}
              onChange={e => store.update(task.id, { notes: e.target.value })}
              placeholder="Tambahkan catatan atau konteks..."
              rows={3}
              style={{ ...selectSt, width: "100%", resize: "vertical", lineHeight: 1.6, marginTop: 6 }}
            />
          </div>

          {/* Checklist */}
          <div style={{ marginTop: 20 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
              <SectionLabel mb={0}>
                Checklist {task.subtasks.length > 0 && <span style={{ color: THEME.textLight, fontWeight: 500 }}> · {subDone}/{task.subtasks.length}</span>}
              </SectionLabel>
              <button onClick={addSub} style={addBtn}><Icon.plus /> Tambah</button>
            </div>
            {task.subtasks.length === 0 && (
              <div style={{ padding: "12px 0", fontSize: 13, color: THEME.textLight, fontStyle: "italic" }}>Belum ada sub-task</div>
            )}
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {task.subtasks.map(sub => (
                <div key={sub.id} className="sub-row" style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 0" }}>
                  <button onClick={() => toggleSub(sub.id)} style={{
                    width: 20, height: 20, border: `2px solid ${sub.done ? THEME.teal : THEME.textLight}`,
                    background: sub.done ? THEME.teal : "transparent",
                    borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center",
                    cursor: "pointer", flexShrink: 0, transition: "all 0.15s",
                  }}>
                    {sub.done && <span style={{ color: "white" }}><Icon.check /></span>}
                  </button>
                  <input
                    value={sub.text}
                    onChange={e => updateSubText(sub.id, e.target.value)}
                    style={{ flex: 1, background: "transparent", border: "none", outline: "none", fontSize: 14, color: sub.done ? THEME.textMuted : THEME.text, textDecoration: sub.done ? "line-through" : "none", padding: 0 }}
                  />
                  <button onClick={() => removeSub(sub.id)} className="sub-del" style={{ background: "none", border: "none", cursor: "pointer", color: THEME.textLight, padding: 2, opacity: 0, transition: "opacity 0.1s" }}>
                    <Icon.close />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Activity */}
          <div style={{ marginTop: 20 }}>
            <SectionLabel>Aktivitas</SectionLabel>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 14 }}>
              {task.history.length === 0 && (
                <div style={{ fontSize: 13, color: THEME.textLight, fontStyle: "italic" }}>Belum ada update</div>
              )}
              {task.history.map((h, i) => {
                const p = PEOPLE.find(x => x.id === h.who);
                return (
                  <div key={i} style={{ display: "flex", gap: 10 }}>
                    <Avatar pic={h.who} size={24} />
                    <div style={{ flex: 1, background: THEME.bg, borderRadius: 10, padding: "8px 12px" }}>
                      <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 3 }}>
                        <span style={{ fontSize: 12, fontWeight: 700, color: THEME.text }}>{p?.name}</span>
                        <span style={{ fontSize: 11, color: THEME.textMuted }}>{h.at}</span>
                      </div>
                      <div style={{ fontSize: 13, color: THEME.text, lineHeight: 1.5 }}>{h.text}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Add note */}
            <div style={{ display: "flex", gap: 8, padding: "10px 12px", background: THEME.bg, borderRadius: 12, border: `1.5px solid ${THEME.border}` }}>
              <input
                value={noteInput}
                onChange={e => setNoteInput(e.target.value)}
                placeholder="Tulis update…"
                onKeyDown={e => { if (e.key === "Enter") { addHist(noteInput); setNoteInput(""); } }}
                style={{ flex: 1, background: "transparent", border: "none", outline: "none", fontSize: 13, color: THEME.text }}
              />
              <button
                onClick={() => { addHist(noteInput); setNoteInput(""); }}
                style={{ background: THEME.primary, color: "white", border: "none", borderRadius: 8, padding: "6px 14px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}
              >Kirim</button>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        @keyframes slideRight { from { transform: translateX(100%); } to { transform: translateX(0); } }
        @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
        .sub-row:hover .sub-del { opacity: 1 !important; }
      `}</style>
    </>
  );
}

const drawerIconBtn = (bg, color) => ({
  width: 34, height: 34, borderRadius: 10, border: "none", background: bg, color,
  cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
  transition: "all 0.12s",
});

const selectSt = {
  width: "100%", background: THEME.bg, border: `1.5px solid ${THEME.border}`,
  borderRadius: 10, padding: "8px 12px", fontSize: 13, color: THEME.text,
  outline: "none",
};

const PropLabel = ({ children }) => (
  <div style={{ fontSize: 12, color: THEME.textMuted, fontWeight: 600 }}>{children}</div>
);

const SectionLabel = ({ children, mb = 6 }) => (
  <div style={{ fontSize: 11, color: THEME.textMuted, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: mb }}>{children}</div>
);

const addBtn = {
  background: "transparent", border: "none", color: THEME.primary, cursor: "pointer",
  fontSize: 12, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 4, padding: 0,
};

// ── Paste from WhatsApp modal ─────────────────────────────────────────────────
function PasteModal({ open, onClose, onImport }) {
  const [text, setText] = useS2(SAMPLE_WA);
  const items = useM2(() => parseWA(text), [text]);
  if (!open) return null;
  return (
    <div onClick={onClose} style={backdropSt}>
      <div onClick={e => e.stopPropagation()} style={{ ...cardSt, width: "min(740px, 96vw)", maxHeight: "85vh" }}>
        <div style={cardHeaderSt}>
          <div>
            <div style={{ fontSize: 11, color: THEME.textMuted, textTransform: "uppercase", letterSpacing: 1, fontWeight: 700, marginBottom: 4 }}>Import</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: THEME.text, letterSpacing: -0.3 }}>Paste dari WhatsApp</div>
          </div>
          <button onClick={onClose} style={drawerIconBtn(THEME.bg, THEME.textMuted)}><Icon.close /></button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", flex: 1, overflow: "hidden", borderTop: `1px solid ${THEME.border}` }}>
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            style={{ border: "none", borderRight: `1px solid ${THEME.border}`, padding: 18, resize: "none", fontFamily: "ui-monospace, Menlo, monospace", fontSize: 12.5, lineHeight: 1.7, outline: "none", color: THEME.text, background: THEME.bg }}
          />
          <div style={{ padding: 18, overflowY: "auto" }}>
            <div style={{ fontSize: 11, color: THEME.textMuted, textTransform: "uppercase", letterSpacing: 1, fontWeight: 700, marginBottom: 12 }}>Preview · {items.length} task</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {items.map((it, i) => {
                const s = STATUSES.find(x => x.id === it.status);
                const p = PEOPLE.find(x => x.id === it.pic);
                return (
                  <div key={i} style={{ padding: 12, border: `1.5px solid ${THEME.border}`, borderRadius: 12, background: "white" }}>
                    <div style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 8 }}>
                      <div style={{ width: 30, height: 30, borderRadius: 9, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <StatusDot status={it.status} size={12} />
                      </div>
                      <div style={{ flex: 1, fontSize: 13, fontWeight: 600, color: THEME.text, lineHeight: 1.4 }}>{it.title}</div>
                    </div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 11, color: THEME.textMuted }}>
                      <Avatar pic={it.pic} size={16} />
                      <span>{p?.name}</span>
                      {it.time && <><span>·</span><span>🕐 {it.time} WIB</span></>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div style={cardFooterSt}>
          <button onClick={onClose} style={btnGhostSt}>Batal</button>
          <button onClick={() => { onImport(items); onClose(); }} style={btnPrimarySt}>Import {items.length} task</button>
        </div>
      </div>
    </div>
  );
}

// ── Digest modal ──────────────────────────────────────────────────────────────
function DigestModal({ open, store, onClose }) {
  if (!open) return null;
  const text = tasksToWA(store.tasks);
  const [copied, setCopied] = useS2(false);
  return (
    <div onClick={onClose} style={backdropSt}>
      <div onClick={e => e.stopPropagation()} style={{ ...cardSt, width: "min(500px, 96vw)" }}>
        <div style={cardHeaderSt}>
          <div>
            <div style={{ fontSize: 11, color: THEME.textMuted, textTransform: "uppercase", letterSpacing: 1, fontWeight: 700, marginBottom: 4 }}>Export</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: THEME.text, letterSpacing: -0.3 }}>WhatsApp Digest</div>
          </div>
          <button onClick={onClose} style={drawerIconBtn(THEME.bg, THEME.textMuted)}><Icon.close /></button>
        </div>
        <div style={{ padding: 20, borderTop: `1px solid ${THEME.border}` }}>
          <textarea
            readOnly value={text}
            style={{ width: "100%", height: 240, border: `1.5px solid ${THEME.border}`, borderRadius: 12, padding: 14, background: THEME.bg, fontSize: 12.5, fontFamily: "ui-monospace, Menlo, monospace", resize: "none", outline: "none", color: THEME.text, lineHeight: 1.7 }}
          />
        </div>
        <div style={cardFooterSt}>
          <button onClick={onClose} style={btnGhostSt}>Tutup</button>
          <button
            onClick={() => { navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1400); }}
            style={{ ...btnPrimarySt, minWidth: 120 }}
          >{copied ? "✓ Disalin!" : "Salin"}</button>
        </div>
      </div>
    </div>
  );
}

const backdropSt = {
  position: "fixed", inset: 0, background: "rgba(15,23,42,0.45)", zIndex: 80,
  display: "flex", alignItems: "center", justifyContent: "center",
  animation: "fade 0.15s ease-out", padding: "20px",
};
const cardSt = {
  background: "white", borderRadius: 20, display: "flex", flexDirection: "column",
  overflow: "hidden", boxShadow: "0 24px 80px rgba(15,23,42,0.25)", animation: "pop 0.18s cubic-bezier(0.32,0.72,0,1)",
};
const cardHeaderSt = { padding: "18px 22px", display: "flex", justifyContent: "space-between", alignItems: "center" };
const cardFooterSt = { padding: "14px 22px", borderTop: `1px solid ${THEME.border}`, display: "flex", justifyContent: "flex-end", gap: 10 };
const btnGhostSt   = { background: "transparent", border: `1.5px solid ${THEME.border}`, color: THEME.text, padding: "9px 18px", borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: "pointer" };
const btnPrimarySt = { background: THEME.primary, color: "white", border: "none", padding: "9px 18px", borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: "pointer" };

Object.assign(window, { Drawer, PasteModal, DigestModal });
