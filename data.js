// PMO Tracker — data, store, utils

const { useState, useEffect, useMemo, useRef, useCallback } = React;

// ============ THEME ============
const THEME = {
  primary:     '#FF5722',
  primarySoft: '#FFF0EB',
  teal:        '#00C9A7',
  tealSoft:    '#E6FBF8',
  purple:      '#7C3AED',
  purpleSoft:  '#EDE9FE',
  amber:       '#F59E0B',
  amberSoft:   '#FFFBEB',
  blue:        '#3B82F6',
  blueSoft:    '#EFF6FF',
  bg:          '#F5F6FA',
  surface:     '#FFFFFF',
  border:      '#ECEEF2',
  text:        '#1E293B',
  textMuted:   '#94A3B8',
  textLight:   '#CBD5E1',
};

// ============ DATA ============
const PEOPLE = [
  { id: "rizi", name: "Rizi",        color: "#FF5722", initials: "R"  },
  { id: "mumu", name: "Mumu",        color: "#7C3AED", initials: "M"  },
  { id: "both", name: "Rizi & Mumu", color: "#00C9A7", initials: "RM" },
  { id: "team", name: "Tim",         color: "#3B82F6", initials: "T"  },
];

const STATUSES = [
  { id: "todo",     label: "Todo",        color: "#7C3AED", ring: "#DDD6FE", bg: "#EDE9FE" },
  { id: "progress", label: "In Progress", color: "#FF5722", ring: "#FFCCBC", bg: "#FFF0EB" },
  { id: "waiting",  label: "Blocked",     color: "#F59E0B", ring: "#FDE68A", bg: "#FFFBEB" },
  { id: "done",     label: "Done",        color: "#00C9A7", ring: "#A7F3D0", bg: "#E6FBF8" },
  { id: "cancel",   label: "Cancelled",   color: "#94A3B8", ring: "#E2E8F0", bg: "#F8FAFC" },
];

const PRIORITIES = [
  { id: "high", label: "High", color: "#EF4444", glyph: "!!" },
  { id: "med",  label: "Med",  color: "#F59E0B", glyph: "!"  },
  { id: "low",  label: "Low",  color: "#94A3B8", glyph: "·"  },
];

const CATEGORIES = [
  { id: "bimtek",   label: "Bimtek",     color: "#7C3AED" },
  { id: "tok",      label: "ToK",        color: "#3B82F6" },
  { id: "dev",      label: "Dev",        color: "#00C9A7" },
  { id: "security", label: "Security",   color: "#EF4444" },
  { id: "report",   label: "Report",     color: "#F59E0B" },
  { id: "coord",    label: "Coordinate", color: "#EC4899" },
  { id: "ops",      label: "Ops",        color: "#64748B" },
];

const SEED_TASKS = [
  { id: "t1",  title: "Testing hasil perbaikan SCM pasca bimtek", notes: "Bersama Tim Product, Peruri dan Mitra.", pic: "rizi", status: "progress", priority: "high", category: "dev", date: "2026-04-24", time: "10:00",
    subtasks: [{ id: "s1", text: "Siapkan test case regresi SCM", done: true }, { id: "s2", text: "Join call bersama Peruri & mitra", done: false }, { id: "s3", text: "Catat bug & distribusikan ke mitra", done: false }],
    history: [{ at: "Kemarin 16:20", who: "rizi", text: "Jadwal confirm 10.00 WIB" }, { at: "Hari ini 09:10", who: "rizi", text: "Standby, buka link Zoom" }], deps: [] },
  { id: "t2",  title: "Collect data report pelaksanaan Bimtek", notes: "Cross-check absensi daerah 3T.", pic: "mumu", status: "progress", priority: "med", category: "bimtek", date: "2026-04-24", link: "https://docs.google.com/spreadsheets/d/1XQHWhkoQ_ObvduZJLIxIEvayfyaA5sAnuircy2cntNE",
    subtasks: [{ id: "s1", text: "Download sheet", done: true }, { id: "s2", text: "Cross-check absensi daerah 3T", done: false }, { id: "s3", text: "Draft ringkasan ke @rizi", done: false }],
    history: [{ at: "Hari ini 08:42", who: "mumu", text: "Mulai kompilasi data" }], deps: [] },
  { id: "t3",  title: "Follow up mitra apps PM", notes: "Info Kang Adam: development jalan, kendala komunikasi progress.", pic: "rizi", status: "waiting", priority: "high", category: "dev", date: "2026-04-24",
    subtasks: [{ id: "s1", text: "Chat Kang Adam minta kontak PM mitra", done: true }, { id: "s2", text: "Susun kanal komunikasi mingguan", done: false }], history: [{ at: "Kemarin 21:05", who: "rizi", text: "Nunggu balasan kontak" }], deps: [] },
  { id: "t4",  title: "Laporan mingguan cut off Kamis malam", notes: "Koordinasi Tim Product, MLTI, Data.", pic: "mumu", status: "progress", priority: "high", category: "report", date: "2026-04-24", link: "https://docs.google.com/presentation/d/1HWwY79EvBmIWhtVosFfTwlsgCCWZEZ8JBYd-AdswCQQ",
    subtasks: [{ id: "s1", text: "Kumpulkan slide per tim", done: true }, { id: "s2", text: "Konsolidasi ke master deck", done: false }, { id: "s3", text: "Kirim ke @rizi untuk review", done: false }],
    history: [{ at: "Kemarin 22:15", who: "mumu", text: "Draft master deck siap" }], deps: [] },
  { id: "t5",  title: "Follow up request administrasi PMO Peruri", notes: "Development Rating di PM — requirement brief.", pic: "rizi", status: "todo", priority: "med", category: "coord", date: "2026-04-24", subtasks: [{ id: "s1", text: "Susun requirement brief v1", done: false }], history: [], deps: ["t3"] },
  { id: "t6",  title: "Follow up hasil review VAPT oleh Dimas Andray", notes: "Lalu berlapor ke Mas Tota.", pic: "rizi", status: "progress", priority: "high", category: "security", date: "2026-04-24",
    subtasks: [{ id: "s1", text: "Download dokumen VAPT dari email", done: true }, { id: "s2", text: "Ringkas temuan untuk Mas Tota", done: false }],
    history: [{ at: "Hari ini 07:58", who: "rizi", text: "Doc VAPT diterima via email" }], deps: [] },
  { id: "t7",  title: "Handover source code ke Kang Syamsul", notes: "", pic: "rizi", status: "todo", priority: "med", category: "tok", date: "2026-04-24", subtasks: [], history: [], deps: [] },
  { id: "t8",  title: "Pemetaan personil Peleburan (Mba Neni Peruri)", notes: "Confirm ke Mas Tota apakah sampai memunculkan nama personal.", pic: "both", status: "waiting", priority: "med", category: "coord", date: "2026-04-24",
    subtasks: [{ id: "s1", text: "Tanya Mas Tota scope pemetaan", done: false }, { id: "s2", text: "Susun template pemetaan", done: false }], history: [], deps: [] },
  { id: "t9",  title: "Penyusunan Prioritas ToK", notes: "Request Mas Rizky.", pic: "rizi", status: "todo", priority: "med", category: "tok", date: "2026-04-24", subtasks: [], history: [], deps: [] },
  { id: "t10", title: "Skenario ideal take over development dari Tim Tech", notes: "Koordinasi dengan Ma'ruf.", pic: "rizi", status: "todo", priority: "low", category: "dev", date: "2026-04-24", subtasks: [], history: [], deps: [] },
  { id: "t11", title: "Follow up ToK Kong ke Peruri dan Haidar", notes: "Ekspektasi Mas Tota minggu ini; Peruri bisanya akhir bulan / W1 Mei.", pic: "rizi", status: "waiting", priority: "high", category: "tok", date: "2026-04-24",
    subtasks: [], history: [{ at: "2 hari lalu", who: "rizi", text: "Peruri info slot tersedia W1 Mei" }], deps: [] },
  { id: "t12", title: "Diskusi awal Assessment Massive Launching", notes: "Dengan tim Product.", pic: "team", status: "todo", priority: "med", category: "coord", date: "2026-04-24", subtasks: [], history: [], deps: [] },
  { id: "d1",  title: "Pemetaan Aset, Akses, ToK, Manual Guide & Deck Paparan", notes: "Handover dari Peruri.", pic: "team", status: "done", priority: "high", category: "tok", date: "2026-04-23", subtasks: [], history: [], deps: [] },
  { id: "d2",  title: "Pendampingan SIPHR after meeting SDMO", notes: "", pic: "mumu", status: "done", priority: "med", category: "coord", date: "2026-04-22", subtasks: [], history: [], deps: [] },
  { id: "d3",  title: "Konfirmasi support Peruri untuk Bimtek 23 April", notes: "", pic: "rizi", status: "done", priority: "med", category: "bimtek", date: "2026-04-22", subtasks: [], history: [], deps: [] },
  { id: "d4",  title: "Konfirmasi dokumen saat rapat evaluasi Bimtek", notes: "", pic: "mumu", status: "done", priority: "low", category: "bimtek", date: "2026-04-22", subtasks: [], history: [], deps: [] },
  { id: "d5",  title: "Kompilasi kontak all mitra developer + prioritas ToK", notes: "Lapor ke Mas Rizky TA.", pic: "rizi", status: "done", priority: "high", category: "tok", date: "2026-04-21", subtasks: [], history: [], deps: [] },
  { id: "d6",  title: "Daily Dashboard Kinops — Panic Button", notes: "", pic: "team", status: "done", priority: "med", category: "ops", date: "2026-04-21", subtasks: [], history: [], deps: [] },
  { id: "d7",  title: "Report akun error help desk (HRIS vs SCM)", notes: "", pic: "mumu", status: "done", priority: "med", category: "ops", date: "2026-04-20", subtasks: [], history: [], deps: [] },
  { id: "d8",  title: "Konfirmasi Akun PPK daerah 3T ke SDMO", notes: "", pic: "mumu", status: "done", priority: "med", category: "ops", date: "2026-04-20", subtasks: [], history: [], deps: [] },
  { id: "d9",  title: "Support persiapan & pelaksanaan Bimtek", notes: "", pic: "both", status: "done", priority: "high", category: "bimtek", date: "2026-04-23", subtasks: [], history: [], deps: [] },
  { id: "d10", title: "Koordinasi mitra SCM & Peruri — marketplace di Gd Ara", notes: "", pic: "rizi", status: "done", priority: "med", category: "coord", date: "2026-04-22", subtasks: [], history: [], deps: [] },
  { id: "d11", title: "Meeting dashboard aspirasi media", notes: "Product, data, Peruri.", pic: "team", status: "done", priority: "med", category: "coord", date: "2026-04-22", subtasks: [], history: [], deps: [] },
];

const SAMPLE_WA = `Fokus PMO Jumat, 24 April 2026

1. Testing hasil perbaikan SCM pasca bimtek Jam 10.00 WIB (Rizi)
2. Collect data report pelaksanaan Bimtek (mumu)
3. Follow up mitra apps PM (Rizi)
4. Laporan mingguan cut off Kamis Malam (mumu)`;

// ============ UTILS ============
const uid = () => "t_" + Math.random().toString(36).slice(2, 9);

function parseWA(text) {
  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const items = [];
  for (const line of lines) {
    const m = line.match(/^(?:\d+[\.\)]|[-•⁠*])\s*(.+)$/);
    if (!m) continue;
    let body = m[1].replace(/^[⁠·•\s]+/, "").trim();
    let status = "todo";
    if (/[✅✔]/.test(body)) status = "done";
    else if (/⏳/.test(body)) status = "waiting";
    body = body.replace(/[✅✔⏳]/g, "").trim();
    let pic = null;
    const pm = body.match(/\(([^)]+)\)\s*$/);
    if (pm) {
      const raw = pm[1].toLowerCase();
      if (raw.includes("rizi") && raw.includes("mumu")) pic = "both";
      else if (raw.includes("rizi")) pic = "rizi";
      else if (raw.includes("mumu")) pic = "mumu";
      body = body.replace(/\s*\([^)]+\)\s*$/, "").trim();
    }
    const lm = body.match(/https?:\/\/\S+/);
    const link = lm ? lm[0] : "";
    if (link) body = body.replace(link, "").replace(/sumber\s*:?/i, "").trim();
    let time = "";
    const tm = body.match(/jam\s*(\d{1,2}[.:]\d{2})\s*wib/i);
    if (tm) time = tm[1].replace(".", ":");
    items.push({ title: body.replace(/\s+/g, " "), notes: "", pic: pic || "rizi", status, priority: "med", category: "coord", date: "2026-04-24", time, link, subtasks: [], history: [], deps: [] });
  }
  return items;
}

function tasksToWA(tasks) {
  const today = tasks.filter(t => t.status !== "done" && t.status !== "cancel");
  const done = tasks.filter(t => t.status === "done" && t.date === "2026-04-24");
  const picName = id => (PEOPLE.find(p => p.id === id) || {}).name || "?";
  const glyph = s => s === "done" ? "✅" : s === "waiting" ? "⏳" : "";
  let out = `*Daily Digest PMO — Jumat, 24 April 2026*\n\n*Aktif:*\n`;
  today.forEach((t, i) => { out += `${i + 1}. ${t.title} (${picName(t.pic)}) ${glyph(t.status)}\n`; });
  out += `\n*Done hari ini:* ${done.length} task`;
  return out;
}

// ============ STORE ============
function useStore() {
  const [tasks, setTasks] = useState(() => SEED_TASKS.map(t => ({ ...t })));
  const update = (id, patch) => setTasks(p => p.map(t => t.id === id ? { ...t, ...patch } : t));
  const add = (partial = {}) => {
    const id = uid();
    setTasks(p => [{ id, title: "", notes: "", pic: "rizi", status: "todo", priority: "med", category: "coord", date: "2026-04-24", subtasks: [], history: [], deps: [], ...partial }, ...p]);
    return id;
  };
  const remove = id => setTasks(p => p.filter(t => t.id !== id));
  const bulkAdd = items => setTasks(p => [...items.map(it => ({ id: uid(), title: "", notes: "", pic: "rizi", status: "todo", priority: "med", category: "coord", date: "2026-04-24", subtasks: [], history: [], deps: [], ...it })), ...p]);
  return { tasks, setTasks, update, add, remove, bulkAdd };
}

Object.assign(window, { THEME, PEOPLE, STATUSES, PRIORITIES, CATEGORIES, SAMPLE_WA, parseWA, tasksToWA, useStore, uid });
