/* ===================== Speakwise: логіка застосунку ===================== */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pad = n => String(n).padStart(2, "0");
const dkey = (d = new Date()) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
const today = () => dkey();
const addDays = (n, from = new Date()) => { const d = new Date(from); d.setDate(d.getDate() + n); return dkey(d); };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const uid = () => Math.random().toString(36).slice(2, 9);
const lvlIdx = l => Math.max(0, LEVELS.indexOf(l));
const norm = s => String(s).trim().toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, " ").replace(/[.!?]$/, "");

const ICONS = {
  home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  teacher:'<path d="M4 5h16v11H8l-4 4z"/><path d="M8 9h8M8 12h5"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  cards:'<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',
  book:'<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-1 .2"/><path d="M20 4v14h-7"/>',
  read:'<path d="M2 5c3-1 7-1 10 1 3-2 7-2 10-1v14c-3-1-7-1-10 1-3-2-7-2-10-1z"/><path d="M12 6v14"/>',
  ear:'<path d="M6 9a6 6 0 1 1 12 0c0 3-2 4-3 5s-1 3-3 4-4 0-4-2"/><path d="M10 9a2 2 0 1 1 4 0"/>',
  plan:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M7 13h4M7 17h7"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  send:'<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
  play:'<path d="M7 4l13 8-13 8z" fill="currentColor"/>',
  stop:'<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>',
  pause:'<path d="M8 5v14M16 5v14" stroke-width="3"/>',
  speaker:'<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  check:'<path d="M5 12l5 5 9-10"/>',
  star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
  trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'
};
const ic = (n, extra = "") => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${ICONS[n] || ""}</svg>`;
const LOGO = `<svg viewBox="0 0 32 32" aria-hidden="true"><rect class="bub" x="2" y="4" width="24" height="18" rx="7" fill="#101B34"/><path class="bub" d="M8 22l-2 6 7-6z" fill="#101B34"/><circle cx="30" cy="9" r="0"/><path d="M8 13c2-3 4 3 6 0s4 3 6 0" stroke="#7EAEFF" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="27" cy="6" r="3.5" fill="#2F6FE4"/></svg>`;

/* ---------------- Стан і збереження ---------------- */
const LS_KEY = "speakwise.v1";
const ENV = { mode: "local", docRef: null, sample: null, dict: null, saveTimer: null, sync: "ok", aiChecked: false };
let state = null;

function defaultState() {
  return {
    v: 1, profile: null, test: null,
    stats: { xp: 0, minutes: 0, days: {}, answered: 0, correct: 0, reviews: 0, chatMsgs: 0, speaking: 0 },
    vocab: [], grammar: {}, reading: {}, listening: {}, weak: {}, ach: {},
    last: null, daily: null, plan: { ai: null }, recsAI: null, teacher: [], reports: [], prefs: { voice: "en-US", rate: 1, tts: true, theme: "system" }
  };
}
function mergeState(s) {
  const d = defaultState();
  const out = Object.assign(d, s || {});
  out.stats = Object.assign(defaultState().stats, (s && s.stats) || {});
  out.prefs = Object.assign(defaultState().prefs, (s && s.prefs) || {});
  out.plan = Object.assign({ ai: null }, (s && s.plan) || {});
  return out;
}
function readLocal() { try { const r = localStorage.getItem(LS_KEY); return r ? JSON.parse(r) : null; } catch { return null; } }
function writeLocal() { try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch {} }

function save() {
  // обрізаємо довгі історії, щоб документ не розростався
  if (state.teacher.length > 40) state.teacher = state.teacher.slice(-40);
  if (state.reports.length > 12) state.reports = state.reports.slice(-12);
  if (ENV.mode === "local") { writeLocal(); return; }
  if (ENV.mode === "server") { ENV.dirty = true; clearTimeout(ENV.saveTimer); ENV.saveTimer = setTimeout(flushServer, 900); return; }
  clearTimeout(ENV.saveTimer);
  ENV.saveTimer = setTimeout(async () => {
    try { await ENV.docRef.set({ s: JSON.stringify(state), at: Date.now() }); setSync("ok"); }
    catch (e) { setSync("err"); writeLocal(); }
  }, 900);
}
async function flushServer(keep) {
  if (ENV.mode !== "server" || !ENV.dirty) return;
  ENV.dirty = false;
  try { const r = await fetch("/api/state", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ state }), keepalive: !!keep }); if (!r.ok) throw 0; setSync("ok"); }
  catch { ENV.dirty = true; setSync("err"); }
}
window.addEventListener("pagehide", () => flushServer(true));
document.addEventListener("visibilitychange", () => { if (document.hidden) flushServer(true); });
function setSync(s) { ENV.sync = s; const el = $("#sync"); if (el) el.outerHTML = syncBadge(); }
function syncBadge() {
  if (ENV.mode === "local") return `<span id="sync" class="sync local" title="Дані зберігаються лише в цьому браузері"><i></i>На цьому пристрої</span>`;
  if (ENV.sync === "err") return `<span id="sync" class="sync err" title="Не вдалося зберегти в акаунт. Спробуємо ще раз при наступній дії."><i></i>Помилка синхронізації</span>`;
  return `<span id="sync" class="sync" title="Прогрес зберігається у вашому акаунті"><i></i>Збережено в акаунті</span>`;
}

/* ---------- Окремий сайт: AI через власний сервер /api/ai, голос через Web Speech API ---------- */
const HTTP_AI = { url: "/api/ai", needsCode: false, codeOk: false, reachable: false };
function getCode() { try { return localStorage.getItem("speakwise.code") || ""; } catch { return ""; } }
function setCode(c) { try { localStorage.setItem("speakwise.code", c); } catch {} }
async function initHttpAI() {
  try {
    const r = await fetch(HTTP_AI.url, { headers: { "x-access-code": getCode() } });
    if (!r.ok) return null;
    const j = await r.json();
    HTTP_AI.reachable = !!j.ok; HTTP_AI.needsCode = !!j.needsCode; HTTP_AI.codeOk = !!j.codeOk;
    if (!j.ok || (j.needsCode && !j.codeOk)) return null;
    return makeHttpSample();
  } catch { return null; }
}
function makeHttpSample() {
  const call = async (input, opts = {}) => {
    const messages = typeof input === "string" ? [{ role: "user", content: input }] : input;
    let r;
    try { r = await fetch(HTTP_AI.url, { method: "POST", headers: { "content-type": "application/json", "x-access-code": getCode() }, body: JSON.stringify({ messages, json: !!opts._json }), signal: opts.signal }); }
    catch { throw { code: "upstream_error" }; }
    if (r.status === 429) throw { code: "rate_limited" };
    if (r.status === 401) throw { code: "bad_code" };
    if (!r.ok || !r.body) throw { code: "upstream_error" };
    const reader = r.body.getReader(), dec = new TextDecoder(); let text = "";
    for (;;) { const { done, value } = await reader.read(); if (done) break; const d = dec.decode(value, { stream: true }); text += d; if (opts.onText) opts.onText({ text, delta: d }); }
    return { text, truncated: false };
  };
  const sample = (i, o) => call(i, o);
  sample.json = async (i, o = {}) => {
    const input = typeof i === "string" ? i + "\n\nRespond with only valid JSON. No prose, no code fences." : i;
    const { text } = await call(input, Object.assign({}, o, { _json: true }));
    const m = text.match(/\{[\s\S]*\}/); if (!m) throw { code: "upstream_error" };
    try { return JSON.parse(m[0]); } catch { throw { code: "upstream_error" }; }
  };
  return sample;
}
function makeWebDictation() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) return null;
  const L = { p: [], f: [], s: [] }; let rec = null, reason = "stopped";
  const emit = (arr, x) => arr.forEach(fn => { try { fn(x); } catch {} });
  const setSt = (st, why) => emit(L.s, { state: st, reason: why });
  const add = (arr, fn) => { arr.push(fn); return () => { const i = arr.indexOf(fn); if (i > -1) arr.splice(i, 1); }; };
  return {
    onPartial: fn => add(L.p, fn), onFinal: fn => add(L.f, fn), onState: fn => add(L.s, fn),
    start(opts = {}) {
      return new Promise((res, rej) => {
        try {
          rec = new SR(); rec.lang = opts.language || "en-US"; rec.interimResults = true; rec.continuous = true; reason = "stopped";
          rec.onstart = () => { setSt("listening"); res(); };
          rec.onresult = e => { let interim = ""; for (let i = e.resultIndex; i < e.results.length; i++) { const r = e.results[i]; if (r.isFinal) emit(L.f, { text: r[0].transcript.trim() }); else interim += r[0].transcript; } emit(L.p, { text: interim.trim() }); };
          rec.onerror = e => { if (e.error === "not-allowed" || e.error === "service-not-allowed") { reason = "not_granted"; rej({ code: "not_granted" }); } else if (e.error !== "no-speech" && e.error !== "aborted") reason = "upstream_error"; };
          rec.onend = () => { rec = null; setSt("idle", reason); };
          setSt("starting"); rec.start();
        } catch { rej({ code: "unavailable" }); }
      });
    },
    stop() { if (rec) { reason = "stopped"; rec.stop(); } return Promise.resolve(); }
  };
}

async function boot() {
  applyTheme();
  const C = window.claude;
  let loaded = false;
  if (C && C.use) {
    // AI та диктовка підключаються у фоні — сторінка працює і без них
    C.use("sample").then(s => { ENV.sample = s; ENV.aiChecked = true; refreshAI(); }).catch(() => { ENV.aiChecked = true; refreshAI(); });
    C.use("dictation").then(d => { ENV.dict = d; if (d) wireDictation(d); refreshAI(); }).catch(() => {});
    const cloud = (async () => {
      const [user, db] = await Promise.all([C.use("user"), C.use("db")]);
      if (!user || !db) return null;
      const id = await user.id();
      if (!id) return null;
      const ref = db.doc("data/users/" + id + "/state");
      let snap = await ref.get();
      if (!snap.exists && snap.metadata && snap.metadata.fromCache) snap = await ref.get();
      return { ref, snap };
    })().catch(() => null);
    const timeout = new Promise(r => setTimeout(() => r("timeout"), 9000));
    const res = await Promise.race([cloud, timeout]);
    if (res && res !== "timeout") {
      ENV.mode = "cloud"; ENV.docRef = res.ref;
      const data = res.snap.exists ? res.snap.data() : null;
      let parsed = null;
      if (data && typeof data.s === "string") { try { parsed = JSON.parse(data.s); } catch {} }
      state = mergeState(parsed || readLocal()); // новий акаунт може перенести локальний прогрес
      loaded = true;
    }
  } else {
    ENV.standalone = true;
    const d = makeWebDictation(); if (d) { ENV.dict = d; wireDictation(d); }
    try {
      const r = await fetch("/api/me");
      if (r.ok) {
        const me = await r.json(); ENV.auth = !!me.auth;
        if (me.user) { ENV.user = me.user; ENV.mode = "server"; state = mergeState(me.state); loaded = true; }
        else { state = mergeState(null); loaded = true; }
      }
    } catch {}
    if (ENV.user || !ENV.auth) initHttpAI().then(s => { ENV.sample = s; ENV.aiChecked = true; refreshAI(); }); else ENV.aiChecked = true;
  }
  if (!loaded) { state = mergeState(readLocal()); }
  applyTheme();
  ensureDaily();
  window.addEventListener("hashchange", route);
  route();
  startActivityClock();
}

/* ---------------- Тема ---------------- */
function applyTheme() {
  const t = state ? state.prefs.theme : "system";
  if (t === "system") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.setAttribute("data-theme", t);
}

/* ---------------- Активність, XP, досягнення ---------------- */
let lastInput = Date.now();
["pointerdown","keydown","scroll"].forEach(ev => window.addEventListener(ev, () => { lastInput = Date.now(); }, { passive: true }));
function startActivityClock() {
  setInterval(() => {
    if (!state || !state.profile || document.hidden) return;
    if (Date.now() - lastInput > 120000) return; // рахуємо лише активний час
    const h = currentView();
    if (["home","start"].includes(h)) return;
    const k = today();
    state.stats.days[k] = Math.round(((state.stats.days[k] || 0) + 0.5) * 10) / 10;
    state.stats.minutes = Math.round((state.stats.minutes + 0.5) * 10) / 10;
    checkAch(); save();
  }, 30000);
}
function xp(n) { state.stats.xp += n; }
function markDayActive() { const k = today(); if (!state.stats.days[k]) state.stats.days[k] = 0.1; }
function streak() {
  let s = 0, d = new Date();
  if (!state.stats.days[dkey(d)]) d.setDate(d.getDate() - 1);
  while (state.stats.days[dkey(d)]) { s++; d.setDate(d.getDate() - 1); }
  return s;
}
function learnedCount() { return state.vocab.filter(w => w.box >= 3).length; }
function dueWords() { const t = today(); return state.vocab.filter(w => w.due <= t); }
function grammarDone() { return Object.values(state.grammar).filter(g => g.best != null).length; }
function checkAch() {
  const a = state.ach, now = today(), got = [];
  const give = (id, cond) => { if (cond && !a[id]) { a[id] = now; got.push(id); } };
  give("first-step", !!state.test);
  give("first-chat", state.stats.chatMsgs > 0);
  give("first-talk", state.stats.speaking > 0);
  give("grammar-1", grammarDone() >= 1);
  give("grammar-5", grammarDone() >= 5);
  give("words-25", learnedCount() >= 25);
  give("reviews-100", state.stats.reviews >= 100);
  give("reader", Object.keys(state.reading).length >= 3);
  give("listener", Object.keys(state.listening).length >= 3);
  give("streak-3", streak() >= 3);
  give("streak-7", streak() >= 7);
  give("xp-500", state.stats.xp >= 500);
  got.forEach(id => { const x = ACHIEVEMENTS.find(z => z.id === id); toast("Нове досягнення: " + x.t); });
}
function addWeak(topic, n = 1) { if (!topic) return; state.weak[topic] = (state.weak[topic] || 0) + n; }
function reduceWeak(topic, n = 1) { if (state.weak[topic]) { state.weak[topic] = Math.max(0, state.weak[topic] - n); if (!state.weak[topic]) delete state.weak[topic]; } }
function topWeak(n = 3) { return Object.entries(state.weak).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k]) => k); }
const topicName = id => (GRAMMAR.find(g => g.id === id) || {}).t || ({ vocabulary: "Словниковий запас", prepositions: "Прийменники", "word-order": "Порядок слів", pronunciation: "Вимова", other: "Інше" }[id] || id);
function setLast(hash, label) { state.last = { hash, label, at: Date.now() }; }

/* ---------------- Щоденні завдання ---------------- */
function nextGrammarTopic() {
  const lv = state.profile ? lvlIdx(state.profile.level || "A1") : 0;
  const weak = topWeak(5).find(id => GRAMMAR.some(g => g.id === id));
  if (weak) return GRAMMAR.find(g => g.id === weak);
  return GRAMMAR.find(g => lvlIdx(g.l) >= Math.max(0, lv - 1) && !(state.grammar[g.id] && state.grammar[g.id].best >= 75))
      || GRAMMAR.find(g => !(state.grammar[g.id] && state.grammar[g.id].best != null)) || GRAMMAR[0];
}
function ensureDaily() {
  if (!state.profile || !state.profile.level) return;
  if (state.daily && state.daily.date === today()) return;
  const g = nextGrammarTopic();
  const lv = lvlIdx(state.profile.level);
  const rd = READING.slice().sort((a, b) => Math.abs(lvlIdx(a.l) - lv) - Math.abs(lvlIdx(b.l) - lv)).find(r => !state.reading[r.id]) || READING[0];
  const dayN = new Date().getDate();
  const tasks = [
    { id: "review", label: "Повторіть слова, що чекають на вас", hash: "vocab", done: false },
    { id: "grammar", label: "Граматика: " + g.t, hash: "grammar", ref: g.id, done: false },
    dayN % 2 ? { id: "speak", label: "5 хвилин розмови в Speaking", hash: "speaking", done: false }
             : { id: "chat", label: "Поговоріть з AI-викладачем (3+ повідомлення)", hash: "teacher", done: false, need: 3, count: 0 },
    { id: "read", label: "Reading: " + rd.t, hash: "reading", ref: rd.id, done: false }
  ];
  state.daily = { date: today(), tasks };
}
function completeTask(id) {
  if (!state.daily || state.daily.date !== today()) ensureDaily();
  const t = state.daily && state.daily.tasks.find(x => x.id === id);
  if (!t || t.done) return;
  if (t.need) { t.count = (t.count || 0) + 1; if (t.count < t.need) return; }
  t.done = true; xp(15); toast("Щоденне завдання виконано: +15 XP");
}

/* ---------------- AI ---------------- */
function aiReady() { return !!ENV.sample; }
function aiNote() {
  if (aiReady()) return "";
  if (!ENV.aiChecked) return `<div class="notice info"><div class="spin" style="width:16px;height:16px;border-width:2px"></div><div>Підключаємо AI-викладача…</div></div>`;
  if (ENV.standalone) {
    if (HTTP_AI.needsCode) return `<form class="notice info" id="codeForm" style="flex-wrap:wrap"><div style="flex:1;min-width:200px"><b>Введіть код доступу до AI.</b> Його дає власник сайту. Вправи, словник, тексти й аудіо працюють і без коду.</div><div class="row" style="flex-wrap:nowrap;flex:1;min-width:220px"><input id="codeIn" type="text" placeholder="Код доступу" autocomplete="off"><button class="btn primary" type="submit">Увійти</button></div></form>`;
    return `<div class="notice"><div><b>AI-викладач зараз недоступний.</b> Сервер AI не відповідає або ще не налаштований. Вправи, словник, тексти й аудіо працюють і без AI.</div></div>`;
  }
  return `<div class="notice"><div><b>AI зараз недоступний у цьому перегляді.</b> Він працює, коли ви відкриваєте Speakwise у Claude, увійшовши в акаунт, і дозволяєте сторінці звертатися до Claude. Вправи, словник, тексти й аудіо працюють і без AI.</div></div>`;
}
function refreshAI() { if (!state || !UI.view) return; const v = currentView(); if (["teacher","speaking","dashboard","plan","vocab","grammar","reading","test"].includes(v)) render(); }
function profileContext() {
  const p = state.profile || {};
  const diff = { easier: "Make it easier than the level: shorter sentences, simpler words.", normal: "", challenge: "Push slightly above the level with richer vocabulary." }[p.difficulty || "normal"];
  return `Learner profile: name ${p.name || "student"}; CEFR level ${p.level || "A2"}; goal: ${p.goal || "general English"}; interests: ${(p.interests || []).join(", ") || "various"}; native language: Ukrainian. Weak areas so far: ${topWeak(4).map(topicName).join(", ") || "not known yet"}. ${diff}`;
}
async function aiText(input, opts = {}) {
  if (!ENV.sample) throw { code: "unavailable", message: "AI недоступний" };
  return ENV.sample(input, Object.assign({ cache: false }, opts));
}
async function aiJSON(input, opts = {}) {
  if (!ENV.sample) throw { code: "unavailable", message: "AI недоступний" };
  return ENV.sample.json(input, Object.assign({ cache: false }, opts));
}
function aiErr(e) {
  const c = e && e.code;
  if (c === "not_granted") return "Ви не дозволили сторінці звертатися до Claude. Дозвіл можна змінити в меню дозволів цього артефакту.";
  if (c === "bad_code") return "Код доступу до AI невірний. Перевірте його в налаштуваннях.";
  if (c === "rate_limited") return "Забагато запитів за короткий час. Зачекайте хвилину й спробуйте знову.";
  if (c === "unavailable") return "AI недоступний у цьому перегляді.";
  return "Не вдалося отримати відповідь від AI. Спробуйте ще раз.";
}

/* ---------------- Голос: розпізнавання (dictation) і синтез (speechSynthesis) ---------------- */
const VOICE = { listening: false, target: null, base: "", onEnd: null };
function wireDictation(d) {
  d.onPartial(({ text }) => { const el = VOICE.target && $(VOICE.target); if (el) el.value = (VOICE.base + " " + text).trim(); });
  d.onFinal(({ text }) => { VOICE.base = (VOICE.base + " " + text).trim(); const el = VOICE.target && $(VOICE.target); if (el) el.value = VOICE.base; });
  d.onState(({ state: st, reason }) => {
    VOICE.listening = st === "listening" || st === "starting";
    document.querySelectorAll("[data-act=mic]").forEach(b => { b.classList.toggle("on", VOICE.listening); b.setAttribute("aria-pressed", VOICE.listening); });
    if (st === "idle") {
      if (reason === "not_granted") toast("Доступ до мікрофона не надано — можна писати текстом.");
      if (VOICE.onEnd && VOICE.base.trim() && ["stopped","viewer_stopped","time_limit"].includes(reason)) { const f = VOICE.onEnd; VOICE.onEnd = null; f(); }
    }
  });
}
function micStart(targetSel, onEnd) {
  const d = ENV.dict; if (!d) return;
  if (VOICE.listening) { d.stop().catch(() => {}); return; }
  speechStop();
  const el = $(targetSel);
  VOICE.target = targetSel; VOICE.base = el ? el.value.trim() : ""; VOICE.onEnd = onEnd || null;
  d.start({ language: "en-US" }).catch(e => { if (e && e.code === "not_granted") toast("Мікрофон не дозволено. Пишіть відповідь текстом."); else if (e && e.code !== "dismissed") toast("Не вдалося увімкнути мікрофон."); });
}
const TTS = { ok: "speechSynthesis" in window, voices: [] };
function loadVoices() { if (!TTS.ok) return; TTS.voices = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang)); }
if (TTS.ok) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function pickVoice(lang) {
  const L = lang.toLowerCase().replace("_", "-");
  const list = TTS.voices.filter(v => v.lang.toLowerCase().replace("_", "-") === L);
  return list.find(v => /natural|neural|google|premium|enhanced/i.test(v.name)) || list[0] || null;
}
function speak(text, lang, rate, onend) {
  if (!TTS.ok) { toast("Ваш браузер не підтримує синтез мовлення."); return false; }
  speechSynthesis.cancel();
  // довгий текст ділимо на речення: деякі браузери обривають довгі фрази
  const parts = String(text || "").match(/[^.!?]+[.!?]*\s*/g) || [String(text || "")];
  const L = lang || state.prefs.voice, v = pickVoice(L);
  parts.forEach((p, i) => {
    const u = new SpeechSynthesisUtterance(p.trim());
    u.lang = L; u.rate = rate || state.prefs.rate; if (v) u.voice = v;
    if (i === parts.length - 1 && onend) { u.onend = onend; u.onerror = onend; }
    speechSynthesis.speak(u);
  });
  return true;
}
function speechStop() { if (TTS.ok) speechSynthesis.cancel(); }
function voiceAvailable(lang) { return !!pickVoice(lang); }

/* ---------------- Роутинг ---------------- */
const APP_VIEWS = ["dashboard","teacher","speaking","vocab","grammar","reading","listening","plan","prefs","minitest"];
function currentView() { return (location.hash || "").slice(1) || (state && state.profile && state.profile.level ? "dashboard" : "home"); }
function go(h) { if (location.hash.slice(1) === h) route(); else location.hash = h; }
const UI = {}; // тимчасовий стан інтерфейсу (не зберігається)
function route() {
  speechStop();
  if (VOICE.listening && ENV.dict) ENV.dict.stop().catch(() => {});
  closePop();
  let v = currentView();
  if (ENV.auth && !ENV.user && (APP_VIEWS.includes(v) || v === "start" || v === "test")) v = "auth";
  if (ENV.user && v === "auth") v = state.profile ? (state.profile.level ? "dashboard" : "test") : "start";
  if (APP_VIEWS.includes(v) || v === "test") {
    if (!state.profile) v = "start";
    else if (!state.profile.level && v !== "test") v = "test";
  }
  UI.view = v;
  render();
  window.scrollTo(0, 0);
}
function render() {
  const v = UI.view || currentView();
  const app = $("#app");
  document.body.classList.toggle("app", APP_VIEWS.includes(v));
  if (v === "home") app.innerHTML = vHome();
  else if (v === "auth") app.innerHTML = vAuth();
  else if (v === "start") app.innerHTML = vStart();
  else if (v === "test") app.innerHTML = vTest();
  else if (APP_VIEWS.includes(v)) {
    const html = ({ dashboard: vDash, teacher: vTeacher, speaking: vSpeaking, vocab: vVocab, grammar: vGrammar, reading: vReading, listening: vListening, plan: vPlan, prefs: vPrefs, minitest: vMini })[v]();
    app.innerHTML = shell(v, html);
    if (v === "teacher" || v === "speaking") { const log = $(".chat-log"); if (log) log.scrollTop = log.scrollHeight; }
  } else app.innerHTML = vHome();
}

const NAV = [
  ["dashboard","Кабінет","home"],["teacher","AI Teacher","teacher"],["speaking","Speaking","mic"],["vocab","Vocabulary","cards"],
  ["grammar","Grammar","book"],["reading","Reading","read"],["listening","Listening","ear"],["plan","Навчальний план","plan"],["prefs","Налаштування","gear"]
];
function shell(v, body) {
  const links = NAV.map(([h, t, i]) => `<a class="nav-a" href="#${h}" ${v === h ? 'aria-current="page"' : ""}>${ic(i)}${t}</a>`).join("");
  const p = state.profile;
  return `<div class="shell">
  <aside class="side"><button class="logo" data-act="go" data-arg="home">${LOGO}Speakwise</button>${links.replace(/(<a[^>]*href="#plan")/, '<div class="sep"></div>$1')}
    <div class="who"><b>${esc(p.name)}</b><span>Рівень ${esc(p.level)} · ${esc(LEVEL_NAMES[p.level])}</span>${ENV.user ? `<span class="muted" style="overflow-wrap:anywhere">${esc(ENV.user.email)}</span>` : ""}${syncBadge()}${ENV.user ? `<button class="btn sm ghost" data-act="logout" style="color:var(--side-fg);justify-content:flex-start;padding-left:0">Вийти</button>` : ""}</div></aside>
  <header class="topbar"><div class="row between"><button class="logo" data-act="go" data-arg="home">${LOGO}Speakwise</button><span class="lvl">${esc(p.level)}</span></div><nav class="mnav">${links}</nav></header>
  <main class="main"><div class="main-in">${body}</div></main></div>`;
}

/* ---------------- Головна сторінка ---------------- */
function vHome() {
  const has = state.profile && state.profile.level;
  const feats = [
    ["teacher","AI Teacher","Персональний викладач, який розмовляє англійською, пояснює граматику українською і виправляє помилки з поясненням.",true],
    ["mic","Speaking","Голосові діалоги через мікрофон у реальних ситуаціях і звіт про помилки та нові слова після розмови."],
    ["cards","Vocabulary","Картки з транскрипцією та прикладами й інтервальне повторення, щоб слова не забувалися."],
    ["book","Grammar","13 тем від A1 до C2: пояснення українською, вправи, тести й AI-розбір помилок."],
    ["read","Reading","Сучасні тексти різної складності з перекладом слова одним дотиком."],
    ["ear","Listening","Британська та американська вимова, завдання й транскрипція."],
    ["plan","AI Study Plan","План на тиждень за вашим рівнем, ціллю і часом. Оновлюється разом із прогресом."]
  ].map(([i, t, d, big]) => `<div class="feat ${big ? "big" : ""}"><div class="ic">${ic(i)}</div><h3>${t}</h3><p>${d}</p></div>`).join("");
  return `<div class="land">
  <nav class="lnav"><button class="logo" data-act="go" data-arg="home">${LOGO}Speakwise</button>
    <div class="links"><button class="btn ghost sm hide-m" data-act="scroll" data-arg="features">Можливості</button><button class="btn ghost sm hide-m" data-act="scroll" data-arg="how">Як це працює</button>
    ${ENV.auth && !ENV.user ? `<button class="btn sm" data-act="login">Увійти</button><button class="btn sm primary" data-act="start">Реєстрація</button>` : `<button class="btn sm ${has ? "primary" : ""}" data-act="start">${has ? "Мій кабінет" : "Увійти"}</button>`}</div></nav>
  <section class="hero">
    <div>
      <div class="eyebrow">Персональна AI-школа англійської</div>
      <h1 style="margin-top:14px">Your English. Your&nbsp;Pace. <em>Your Future.</em></h1>
      <p class="lead">Speakwise визначає ваш рівень, складає план і щодня розмовляє з вами англійською. Ви говорите більше, ніж заповнюєте вправи, а AI підлаштовується під ваші цілі, темп та інтереси.</p>
      <div class="ctas"><button class="btn primary lg" data-act="start">Почати навчання ${ic("arrow")}</button><button class="btn lg" data-act="scroll" data-arg="features">Дізнатися більше</button></div>
      <div class="cefr" aria-label="Рівні">${LEVELS.map(l => `<span>${l}</span>`).join("")}</div>
      <p class="small muted" style="margin-top:8px">Від перших фраз до вільного володіння за шкалою CEFR</p>
    </div>
    <div class="demo" aria-label="Приклад заняття з AI-викладачем">
      <div class="demo-top"><div class="row" style="gap:10px"><span class="lvl">B1</span><b style="color:var(--ink);font-size:.92rem">AI Teacher · Приклад заняття</b></div><div class="wave" aria-hidden="true"><i style="animation-delay:0s"></i><i style="animation-delay:.15s"></i><i style="animation-delay:.3s"></i><i style="animation-delay:.45s"></i><i style="animation-delay:.6s"></i></div></div>
      <div class="demo-body">
        <div class="dmsg ai" style="animation-delay:.2s">Hi Olha! How was your weekend? Did you go anywhere?</div>
        <div class="dmsg me" style="animation-delay:.9s">Yes, I have been in Lviv on Saturday with my friends.</div>
        <div class="dmsg ai" style="animation-delay:1.6s">Lviv is lovely! What did you enjoy most there?</div>
        <div class="dfix" style="animation-delay:2.2s"><div class="eyebrow" style="margin-bottom:6px">Виправлення</div><s>I have been in Lviv on Saturday</s> → <b>I was in Lviv on Saturday</b><p class="muted small" style="margin-top:4px">Є конкретний час (on Saturday), тому Past Simple, а не Present Perfect.</p></div>
        <div class="row" style="gap:6px;animation:pop .4s 2.8s both"><span class="chip">+ to go sightseeing</span><span class="chip">+ cobbled streets</span></div>
      </div>
    </div>
  </section>
  <section class="section" id="features">
    <div class="head"><div><div class="eyebrow">Можливості</div><h2 style="margin-top:8px">Усе для того, щоб заговорити</h2></div><p>Розмовна практика стоїть у центрі навчання. Граматика, слова, читання та аудіо підтримують її, а не замінюють.</p></div>
    <div class="features">${feats}<div class="feat"><div class="ic">${ic("star")}</div><h3>Мотивація</h3><p>Щоденні завдання, серії днів, досягнення і статистика занять.</p></div></div>
  </section>
  <section class="section" id="how">
    <div class="head"><div><div class="eyebrow">Як це працює</div><h2 style="margin-top:8px">Три кроки до першої розмови</h2></div></div>
    <div class="steps">
      <div class="step"><span class="n">Крок 1</span><h3 style="margin-top:6px">Профіль і тест</h3><p>Розкажіть про цілі та вільний час. Короткий тест з 18 питань визначить рівень від A1 до C2.</p></div>
      <div class="step"><span class="n">Крок 2</span><h3 style="margin-top:6px">Персональний план</h3><p>Отримайте план на тиждень і щоденні завдання. Вони змінюються, коли ви прогресуєте або помиляєтесь.</p></div>
      <div class="step"><span class="n">Крок 3</span><h3 style="margin-top:6px">Щоденна практика</h3><p>Розмовляйте з AI голосом або текстом, повторюйте слова й закривайте прогалини в граматиці.</p></div>
    </div>
  </section>
  <section class="section">
    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr))">
      <div class="card soft"><h4>AI-викладач</h4><p class="small muted" style="margin-top:6px">Відповіді генерує Claude через захищене серверне з'єднання. Ключ API ніколи не потрапляє у браузер.</p></div>
      <div class="card soft"><h4>Голос</h4><p class="small muted" style="margin-top:6px">Розпізнавання мовлення з мікрофона і синтез голосу з британською та американською вимовою.</p></div>
      <div class="card soft"><h4>Ваші дані</h4><p class="small muted" style="margin-top:6px">${ENV.auth ? "Прогрес зберігається у вашому акаунті на сервері. Пароль зберігається лише у вигляді хешу." : ENV.standalone ? "Прогрес зберігається у вашому браузері й нікуди не передається. Резервну копію можна завантажити й перенести на інший пристрій." : "Прогрес зберігається в приватному розділі вашого акаунта, недоступному іншим користувачам."}</p></div>
    </div>
  </section>
  <footer class="lfoot"><span>© 2026 Speakwise</span><span>Інтерфейс українською · навчальний матеріал англійською</span></footer></div>`;
}

/* ---------------- Вхід і реєстрація (акаунт) ---------------- */
function vAuth() {
  const t = UI.authTab || "register", reg = t === "register";
  return `<div class="land"><nav class="lnav"><button class="logo" data-act="go" data-arg="home">${LOGO}Speakwise</button></nav>
  <div class="authbox stack" style="gap:18px">
    <div><div class="eyebrow">${reg ? "Реєстрація" : "Вхід"}</div><h2 style="font-size:1.8rem;margin-top:8px">${reg ? "Створіть особистий кабінет" : "З поверненням!"}</h2><p class="muted" style="margin-top:8px">${reg ? "Акаунт зберігає ваш рівень, словник, план і прогрес на будь-якому пристрої." : "Увійдіть, щоб продовжити навчання."}</p></div>
    <div class="tabs" role="tablist"><button class="tab" role="tab" aria-selected="${reg}" data-act="authTab" data-arg="register">Реєстрація</button><button class="tab" role="tab" aria-selected="${!reg}" data-act="authTab" data-arg="login">Вхід</button></div>
    <form id="authForm" class="card stack" style="gap:16px;padding:24px" novalidate>
      ${reg ? `<label class="f" for="auName">Ім'я<input id="auName" type="text" maxlength="40" required autocomplete="given-name" placeholder="Наприклад, Олена"></label>` : ""}
      <label class="f" for="auEmail">Електронна пошта<input id="auEmail" type="email" maxlength="120" required autocomplete="email" placeholder="you@example.com"></label>
      <label class="f" for="auPw">Пароль${reg ? ` <span class="muted" style="font-weight:400">щонайменше 8 символів</span>` : ""}<input id="auPw" type="password" maxlength="128" required autocomplete="${reg ? "new-password" : "current-password"}"></label>
      <div id="authErr" class="notice" role="alert" ${UI.authErr ? "" : "hidden"}>${esc(UI.authErr || "")}</div>
      <button class="btn primary lg" type="submit" id="authBtn">${reg ? "Створити акаунт" : "Увійти"}</button>
    </form>
    <p class="small muted">${reg ? "Уже є акаунт?" : "Ще немає акаунта?"} <a href="#auth" data-act="authTab" data-arg="${reg ? "login" : "register"}">${reg ? "Увійти" : "Зареєструватися"}</a></p>
  </div></div>`;
}
const AUTH_ERR = { exists: "Акаунт з такою поштою вже існує. Увійдіть.", bad: "Невірна пошта або пароль.", rate: "Забагато спроб. Зачекайте 15 хвилин і спробуйте знову.", weak: "Пароль має містити від 8 до 128 символів.", email: "Введіть правильну адресу пошти.", name: "Введіть ім'я.", full: "Реєстрацію тимчасово закрито: досягнуто ліміт користувачів." };
async function submitAuth() {
  const reg = (UI.authTab || "register") === "register";
  const email = $("#auEmail").value.trim(), password = $("#auPw").value, name = reg ? $("#auName").value.trim() : undefined;
  const showErr = m => { UI.authErr = m; const e = $("#authErr"); if (e) { e.textContent = m; e.hidden = false; } const b = $("#authBtn"); if (b) b.disabled = false; };
  if (reg && !name) return showErr(AUTH_ERR.name);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return showErr(AUTH_ERR.email);
  if (reg && (password.length < 8 || password.length > 128)) return showErr(AUTH_ERR.weak);
  if (!password) return showErr(AUTH_ERR.bad);
  $("#authBtn").disabled = true;
  let r, j = {};
  try { r = await fetch(reg ? "/api/register" : "/api/login", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email, password, name }) }); j = await r.json().catch(() => ({})); }
  catch { return showErr("Немає зв'язку з сервером. Перевірте інтернет і спробуйте знову."); }
  if (!r.ok) return showErr(AUTH_ERR[j.error] || "Не вдалося виконати запит. Спробуйте ще раз.");
  ENV.user = j.user; ENV.mode = "server"; ENV.dirty = false;
  state = mergeState(j.state); applyTheme(); UI.authErr = null; UI.reg = null; UI.test = null; ensureDaily();
  initHttpAI().then(s => { ENV.sample = s; ENV.aiChecked = true; refreshAI(); });
  go(state.profile ? (state.profile.level ? "dashboard" : "test") : "start");
  toast(reg ? "Акаунт створено" : "Вітаємо, " + ENV.user.name + "!");
}

/* ---------------- Реєстрація ---------------- */
const GOALS = ["Подорожі","Робота і кар'єра","Навчання та іспити","Спілкування","Переїзд за кордон"];
const INTERESTS = ["Технології","Кіно і серіали","Спорт","Бізнес","Наука","Музика","Подорожі","Їжа","Психологія","Мистецтво"];
function vStart() {
  const d = UI.reg || (UI.reg = { goal: GOALS[1], minutes: 20, interests: ["Технології","Кіно і серіали"] });
  return `<div class="land"><nav class="lnav"><button class="logo" data-act="go" data-arg="home">${LOGO}Speakwise</button>${syncBadge()}</nav>
  <div style="max-width:620px;margin:24px auto 64px" class="stack">
    <div class="eyebrow">Крок 1 з 2 · Профіль</div>
    <h2 style="font-size:1.9rem">Створімо ваш профіль</h2>
    <p class="muted">${ENV.mode === "server" ? "Акаунт створено. Кілька питань, щоб підлаштувати навчання під вас. Прогрес зберігається в акаунті й доступний на будь-якому пристрої." : ENV.mode === "cloud" ? "Ви увійшли через акаунт Claude, тому прогрес буде доступний на будь-якому пристрої." : ENV.standalone ? "Профіль і прогрес зберігаються у вашому браузері. Резервну копію можна завантажити в налаштуваннях і перенести на інший пристрій." : "Зараз немає підключення до акаунта, тому профіль збережеться лише в цьому браузері."}</p>
    <form id="regForm" class="card stack" style="gap:20px;padding:24px">
      <label class="f" for="regName">Як до вас звертатися?<input id="regName" type="text" maxlength="40" required placeholder="Наприклад, Олена" autocomplete="given-name" value="${esc(ENV.user ? ENV.user.name : "")}"></label>
      <div class="f" style="display:flex;flex-direction:column;gap:8px"><span style="font-weight:600;font-size:.88rem;color:var(--ink)">Головна мета</span><div class="pills">${GOALS.map(g => `<button type="button" class="pill" data-act="regGoal" data-arg="${esc(g)}" aria-pressed="${d.goal === g}">${esc(g)}</button>`).join("")}</div></div>
      <div style="display:flex;flex-direction:column;gap:8px"><span style="font-weight:600;font-size:.88rem;color:var(--ink)">Скільки хвилин на день готові приділяти?</span><div class="pills">${[10,20,30,45,60].map(m => `<button type="button" class="pill" data-act="regMin" data-arg="${m}" aria-pressed="${d.minutes === m}">${m} хв</button>`).join("")}</div></div>
      <div style="display:flex;flex-direction:column;gap:8px"><span style="font-weight:600;font-size:.88rem;color:var(--ink)">Що вам цікаво? <span class="muted" style="font-weight:400">AI добиратиме теми розмов</span></span><div class="pills">${INTERESTS.map(g => `<button type="button" class="pill" data-act="regInt" data-arg="${esc(g)}" aria-pressed="${d.interests.includes(g)}">${esc(g)}</button>`).join("")}</div></div>
      <div class="row between"><span class="small muted">Далі: тест рівня, ~5 хвилин</span><button class="btn primary" type="submit">Продовжити ${ic("arrow")}</button></div>
    </form></div></div>`;
}

/* ---------------- Тест рівня ---------------- */
function vTest() {
  const T = UI.test || (UI.test = { i: 0, answers: [], order: PLACEMENT.map(q => ({ ...q, opts: shuffle(q.o) })) });
  if (T.i >= T.order.length || T.result) return vTestResult();
  const q = T.order[T.i];
  return `<div class="land"><nav class="lnav"><button class="logo" data-act="go" data-arg="home">${LOGO}Speakwise</button><span class="small muted num">${T.i + 1} / ${T.order.length}</span></nav>
  <div style="max-width:620px;margin:24px auto 64px" class="stack">
    <div class="eyebrow">Крок 2 з 2 · Визначення рівня</div>
    <div class="bar"><i style="width:${(T.i / T.order.length) * 100}%"></i></div>
    <div class="card stack" style="padding:28px;gap:18px">
      <span class="muted small">Оберіть варіант, що підходить. Якщо не знаєте — так і скажіть, це покращить точність.</span>
      <p class="q" style="font-size:1.25rem">${esc(q.q)}</p>
      <div class="opts">${q.opts.map((o, k) => `<button class="opt" data-act="testAns" data-arg="${k}">${esc(o)}</button>`).join("")}
      <button class="opt" data-act="testAns" data-arg="-1" style="color:var(--muted)">Не знаю</button></div>
    </div></div></div>`;
}
function scorePlacement(T) {
  const per = {}; LEVELS.forEach(l => per[l] = 0);
  T.order.forEach((q, i) => { if (T.answers[i] === q.o[0]) per[q.l]++; });
  let level = "A1";
  for (const l of LEVELS) { if (per[l] >= 2) level = l; else break; }
  return { level, per };
}
function vTestResult() {
  const T = UI.test;
  if (!T.result) {
    T.result = scorePlacement(T);
    const first = !state.profile.level;
    state.profile.level = T.result.level;
    state.test = { date: today(), level: T.result.level, per: T.result.per };
    if (first) seedVocab(T.result.level);
    ensureDaily(); markDayActive(); xp(30); checkAch(); save();
  }
  const r = T.result;
  return `<div class="land"><nav class="lnav"><button class="logo" data-act="go" data-arg="home">${LOGO}Speakwise</button></nav>
  <div style="max-width:680px;margin:24px auto 64px" class="stack" >
    <div class="card hello" style="padding:28px"><div><div class="eyebrow" style="color:#A9B5CC">Ваш рівень</div><div class="bigl" style="margin-top:6px">${r.level}</div><p class="muted" style="margin-top:6px">${LEVEL_NAMES[r.level]}</p></div>
      <div class="stack" style="gap:6px;min-width:200px">${LEVELS.map(l => `<div class="row" style="gap:10px"><span class="small" style="width:24px;color:#fff">${l}</span><div class="bar" style="flex:1;background:rgba(255,255,255,.15)"><i style="width:${(r.per[l] / 3) * 100}%;background:#7EAEFF"></i></div><span class="small num" style="color:#A9B5CC">${r.per[l]}/3</span></div>`).join("")}</div></div>
    <div class="card stack">
      <h3>Що далі</h3>
      <p class="muted">Ми склали навчальний план і додали ${state.vocab.length} слів рівня ${r.level} до словника. Рівень можна змінити в налаштуваннях, якщо він здається завищеним або заниженим.</p>
      ${UI.testAI ? `<div class="ai-ex">${esc(UI.testAI)}</div>` : aiReady() ? `<div><button class="btn sm" data-act="testAI">${ic("spark")}Отримати AI-коментар до результату</button></div>` : ""}
      <div class="row"><button class="btn primary" data-act="finishTest">До особистого кабінету ${ic("arrow")}</button></div>
    </div></div></div>`;
}
function seedVocab(level) {
  const i = lvlIdx(level), pick = [...(VOCAB_SEED[LEVELS[i]] || []), ...(VOCAB_SEED[LEVELS[Math.min(5, i + 1)]] || []).slice(0, 4)];
  pick.forEach(([w, t, ipa, ex]) => { if (!state.vocab.some(v => v.w === w)) state.vocab.push(newWord(w, t, ipa, ex, "Стартовий набір")); });
}
function newWord(w, t, ipa, ex, src) { return { id: uid(), w, t, ipa: ipa || "", ex: ex || "", src: src || "Власне", box: 0, due: today(), added: today(), reviews: 0, ok: 0 }; }

/* ---------------- Кабінет ---------------- */
function vDash() {
  ensureDaily();
  const p = state.profile, st = state.stats, due = dueWords().length, s = streak();
  const lv = lvlIdx(p.level);
  const gAt = GRAMMAR.filter(g => g.l === p.level);
  const gDoneAt = gAt.filter(g => state.grammar[g.id] && state.grammar[g.id].best >= 60).length;
  const days7 = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return { k: dkey(d), lab: ["Нд","Пн","Вт","Ср","Чт","Пт","Сб"][d.getDay()], v: st.days[dkey(d)] || 0 }; });
  const acc = st.answered ? Math.round(st.correct / st.answered * 100) : 0;
  const tasks = state.daily.tasks;
  const doneT = tasks.filter(t => t.done).length;
  const skills = [
    ["Граматика " + p.level, gAt.length ? gDoneAt / gAt.length : 0, `${gDoneAt}/${gAt.length}`],
    ["Слова", Math.min(1, learnedCount() / Math.max(1, state.vocab.length)), `${learnedCount()}/${state.vocab.length}`],
    ["Reading", Object.keys(state.reading).length / READING.length, `${Object.keys(state.reading).length}/${READING.length}`],
    ["Listening", Object.keys(state.listening).length / LISTENING.length, `${Object.keys(state.listening).length}/${LISTENING.length}`],
    ["Speaking", Math.min(1, st.speaking / 10), `${st.speaking} сес.`]
  ];
  const nextLevelHint = lv < 5 ? `Наступна мета: ${LEVELS[lv + 1]}` : "Ви на найвищому рівні";
  return `
  <div class="page-h"><div><div class="eyebrow">${new Date().toLocaleDateString("uk-UA", { weekday: "long", day: "numeric", month: "long" })}</div><h2 style="margin-top:6px;font-size:1.7rem">Привіт, ${esc(p.name)}!</h2></div>${syncBadge()}</div>
  <div class="dash">
    <div class="card hello span-12" style="padding:26px">
      <div class="row" style="gap:22px"><div><div class="eyebrow" style="color:#A9B5CC">Поточний рівень</div><div class="bigl">${p.level}</div></div>
        <div><p style="color:#fff;font-weight:600">${LEVEL_NAMES[p.level]}</p><p class="muted small">${nextLevelHint} · Мета: ${esc(p.goal)} · ${p.minutes} хв/день</p></div></div>
      <div class="row">${state.last ? `<button class="btn" data-act="go" data-arg="${esc(state.last.hash)}">${ic("play")}Продовжити: ${esc(state.last.label)}</button>` : `<button class="btn" data-act="go" data-arg="teacher">${ic("teacher")}Почати з AI-викладачем</button>`}<button class="btn ghost" data-act="go" data-arg="minitest">Мінітест</button></div>
    </div>
    <div class="card tile span-3"><div class="k">Серія днів</div><div class="v num">${s}</div><div class="k">${s ? "не переривайте!" : "почніть сьогодні"}</div></div>
    <div class="card tile span-3"><div class="k">Вивчені слова</div><div class="v num">${learnedCount()}</div><div class="k">${due} на повторення</div></div>
    <div class="card tile span-3"><div class="k">Час занять</div><div class="v num">${Math.round(st.minutes)} <span style="font-size:.9rem">хв</span></div><div class="k">сьогодні ${Math.round(st.days[today()] || 0)} з ${p.minutes}</div></div>
    <div class="card tile span-3"><div class="k">Досвід</div><div class="v num">${st.xp} <span style="font-size:.9rem">XP</span></div><div class="k">точність ${acc}%</div></div>

    <div class="card span-7 stack"><div class="row between"><h3>Завдання на сьогодні</h3><span class="chip ${doneT === tasks.length ? "good" : ""}">${doneT}/${tasks.length}</span></div>
      <div>${tasks.map(t => `<div class="task ${t.done ? "done" : ""}"><span class="check">${ic("check", 'width="14" height="14" stroke-width="3"')}</span><span class="tl">${esc(t.label)}${t.need && !t.done ? ` <span class="muted small">(${t.count || 0}/${t.need})</span>` : ""}</span>${t.done ? "" : `<button class="btn sm" data-act="openTask" data-arg="${t.id}">Почати</button>`}</div>`).join("")}</div></div>
    <div class="card span-5 stack chart"><div class="row between"><h3>Хвилини за тиждень</h3><span class="small muted">мета ${p.minutes} хв</span></div>${weekChart(days7, p.minutes)}</div>

    <div class="card span-6 stack"><h3>Прогрес навчання</h3>${skills.map(([n, v, l]) => `<div class="skill"><span>${n}</span><div class="bar"><i style="width:${Math.round(v * 100)}%"></i></div><span class="small muted num" style="text-align:right">${l}</span></div>`).join("")}</div>
    <div class="card span-6 stack"><div class="row between"><h3>Рекомендації</h3>${aiReady() ? `<button class="btn sm" data-act="recsAI" ${UI.recsBusy ? "disabled" : ""}>${ic("spark")}${UI.recsBusy ? "Аналізую…" : "Порада від AI"}</button>` : ""}</div>
      ${state.recsAI ? `<div class="ai-ex">${esc(state.recsAI.text)}<div class="small muted" style="margin-top:6px">AI-аналіз від ${esc(state.recsAI.date)}</div></div>` : ""}
      ${recommendations().map(r => `<div class="rec"><span class="dot"></span><div style="flex:1;min-width:0"><b style="color:var(--ink)">${esc(r.t)}</b><p class="small muted">${esc(r.d)}</p></div>${r.h ? `<button class="btn sm" data-act="go" data-arg="${r.h}">Перейти</button>` : ""}</div>`).join("")}</div>

    <div class="card span-12 stack"><div class="row between"><h3>Навчальний план на сьогодні</h3><button class="btn sm ghost" data-act="go" data-arg="plan">Увесь план ${ic("arrow")}</button></div>
      <div class="row">${computePlan().week.find(d => d.today).items.map(it => `<button class="btn sm" data-act="go" data-arg="${it.h}">${esc(it.t)} · ${it.m} хв</button>`).join("")}</div></div>

    <div class="card span-12 stack"><div class="row between"><h3>Досягнення</h3><span class="small muted">${Object.keys(state.ach).length} з ${ACHIEVEMENTS.length}</span></div>
      <div class="ach">${ACHIEVEMENTS.map(a => `<div class="a ${state.ach[a.id] ? "on" : ""}"><span class="medal">${ic("star")}</span><b>${esc(a.t)}</b><span class="muted">${esc(a.d)}</span></div>`).join("")}</div></div>
  </div>`;
}
function weekChart(days, goal) {
  const W = 340, H = 150, pl = 26, pb = 22, pt = 10;
  const max = Math.max(goal, ...days.map(d => d.v), 10);
  const top = Math.ceil(max / 10) * 10;
  const bw = (W - pl) / days.length;
  const y = v => H - pb - (v / top) * (H - pb - pt);
  const ticks = [0, top / 2, top];
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Хвилини навчання за останні 7 днів">
    ${ticks.map(t => `<line x1="${pl}" x2="${W}" y1="${y(t)}" y2="${y(t)}" stroke="var(--line)" stroke-width="1"/><text x="${pl - 6}" y="${y(t) + 4}" text-anchor="end" font-size="10" fill="var(--muted)">${t}</text>`).join("")}
    <line x1="${pl}" x2="${W}" y1="${y(goal)}" y2="${y(goal)}" stroke="var(--accent)" stroke-dasharray="4 4" stroke-width="1"/>
    ${days.map((d, i) => { const h = Math.max(0, H - pb - y(d.v)); const x = pl + i * bw + bw * .22; return `<rect x="${x}" y="${y(d.v)}" width="${bw * .56}" height="${h}" rx="4" fill="${i === 6 ? "var(--accent)" : "var(--sky)"}"><title>${d.v} хв</title></rect><text x="${x + bw * .28}" y="${H - 6}" text-anchor="middle" font-size="10" fill="var(--muted)">${d.lab}</text>`; }).join("")}
  </svg>`;
}
function recommendations() {
  const r = [], due = dueWords().length, weak = topWeak(2);
  if (due) r.push({ t: `${due} слів чекають на повторення`, d: "Повторення в потрібний момент закріплює слова в довготривалій пам'яті.", h: "vocab" });
  weak.forEach(w => { const g = GRAMMAR.find(x => x.id === w); r.push({ t: "Повторіть: " + topicName(w), d: "Ви кілька разів помилялися в цій темі у вправах або розмовах.", h: g ? "grammar" : "teacher" }); });
  const lastSpeak = state.reports.length ? state.reports[state.reports.length - 1].date : null;
  if (!lastSpeak || lastSpeak < addDays(-3)) r.push({ t: "Час поговорити", d: "Розмовна практика — найшвидший шлях до впевненості. Оберіть ситуацію в Speaking.", h: "speaking" });
  const g = nextGrammarTopic(); if (!weak.includes(g.id)) r.push({ t: "Наступна тема: " + g.t, d: `Рівень ${g.l}. Пояснення, вправи і тест.`, h: "grammar" });
  return r.slice(0, 4);
}

/* ---------------- Навчальний план ---------------- */
function computePlan() {
  const p = state.profile, m = p.minutes, lv = p.level;
  const weak = topWeak(3);
  const g = nextGrammarTopic();
  const focus = [];
  if (weak.length) focus.push(...weak.map(w => "Слабке місце: " + topicName(w)));
  focus.push("Граматика: " + g.t);
  const goalFocus = { "Подорожі": "Ситуації в аеропорту, готелі, кав'ярні", "Робота і кар'єра": "Співбесіди, зустрічі, ділове листування", "Навчання та іспити": "Академічні тексти й аргументація", "Спілкування": "Small talk і знайомства", "Переїзд за кордон": "Побутові ситуації та офіційні розмови" }[p.goal];
  if (goalFocus) focus.push("Під вашу мету: " + goalFocus);
  const split = m <= 10 ? [["Vocabulary","vocab",5],["AI Teacher","teacher",5]] : null;
  const rot = [["Speaking","speaking"],["Grammar","grammar"],["Reading","reading"],["AI Teacher","teacher"],["Listening","listening"],["Speaking","speaking"],["Grammar","grammar"]];
  const names = ["Пн","Вт","Ср","Чт","Пт","Сб","Нд"];
  const todayIdx = (new Date().getDay() + 6) % 7;
  const week = names.map((n, i) => {
    let items;
    if (split) items = [{ t: split[0][0], h: split[0][1], m: split[0][2] }, { t: i % 2 ? "Speaking" : split[1][0], h: i % 2 ? "speaking" : split[1][1], m: split[1][2] }];
    else {
      const voc = Math.max(5, Math.round(m * .2)), rest = m - voc;
      const a = rot[i], b = rot[(i + 3) % 7];
      items = [{ t: "Vocabulary", h: "vocab", m: voc }, { t: a[0], h: a[1], m: Math.round(rest * .6) }, { t: b[0], h: b[1], m: rest - Math.round(rest * .6) }];
      if (a[1] === b[1]) items[2] = { t: "AI Teacher", h: "teacher", m: items[2].m };
    }
    return { n, today: i === todayIdx, items };
  });
  return { focus, week, level: lv };
}
function vPlan() {
  const P = computePlan(), ai = state.plan.ai, p = state.profile;
  const stale = ai && (ai.level !== p.level || Math.abs(grammarDone() - ai.gDone) >= 2 || ai.date < addDays(-7));
  setLast("plan", "Навчальний план");
  return `<div class="page-h"><div><h2>Навчальний план</h2><p>План перераховується автоматично після кожного заняття: враховує рівень ${p.level}, мету «${esc(p.goal)}», ${p.minutes} хв на день, результати тестів і теми, де трапляються помилки.</p></div></div>
  <div class="card stack"><h3>Фокус цього тижня</h3><div class="row">${P.focus.map(f => `<span class="chip">${esc(f)}</span>`).join("")}</div></div>
  <div class="plan-week">${P.week.map(d => `<div class="pday ${d.today ? "today" : ""}"><b>${d.n}${d.today ? " · сьогодні" : ""}</b>${d.items.map(it => `<button class="it" data-act="go" data-arg="${it.h}">${esc(it.t)}<br><span class="muted">${it.m} хв</span></button>`).join("")}</div>`).join("")}</div>
  <div class="card stack"><div class="row between"><div><h3>Довгостроковий план від AI</h3><p class="small muted" style="margin-top:4px">Стратегія на 4 тижні з урахуванням вашого прогресу.</p></div>
    ${aiReady() ? `<button class="btn ${ai && !stale ? "" : "primary"} sm" data-act="planAI" ${UI.planBusy ? "disabled" : ""}>${ic("spark")}${UI.planBusy ? "Складаю план…" : ai ? "Оновити план" : "Скласти план"}</button>` : ""}</div>
    ${aiNote()}
    ${stale ? `<div class="notice info">Ваш прогрес змінився відтоді, як план було складено. Оновіть його, щоб AI врахував нові результати.</div>` : ""}
    ${ai ? `<p>${esc(ai.summary)}</p><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">${(ai.weeks || []).map((w, i) => `<div class="card soft"><div class="eyebrow">Тиждень ${i + 1}</div><h4 style="margin:6px 0 8px">${esc(w.title)}</h4><ul class="small" style="margin:0;padding-left:18px">${(w.goals || []).map(g => `<li>${esc(g)}</li>`).join("")}</ul></div>`).join("")}</div>
      ${(ai.tips || []).length ? `<div><h4>Поради</h4><ul class="small muted" style="padding-left:18px">${ai.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>` : ""}<p class="small muted">Складено ${esc(ai.date)}</p>`
      : aiReady() ? `<div class="empty">AI ще не складав довгостроковий план. Натисніть «Скласти план».</div>` : ""}
  </div>`;
}

/* ---------------- AI Teacher ---------------- */
const TEACHER_RULES = `You are "Speakwise", a warm, encouraging personal English teacher for a Ukrainian speaker.
Rules:
- Talk in English adapted to the learner's CEFR level. Keep each reply under 110 words and usually end with one question to keep the conversation going.
- When the learner asks about grammar or asks for an explanation, explain in Ukrainian with English examples.
- If the learner asks for a task, give one short exercise suited to their level and check their answer next turn.
- If asked what to review, use the weak areas from the profile and suggest concrete steps.
- After your reply, if the learner's LAST message contained English mistakes, add a line [[FIX]] and then one line per mistake in the format: wrong fragment || corrected fragment || коротке пояснення українською
- If you used 1-3 useful words or phrases the learner may not know, add a line [[WORDS]] and then one line per item: word || /IPA/ || переклад українською || short English example
- If there were mistakes, add a line [[TOPIC]] followed by one id from this list that best matches the main mistake: to-be, present-simple, articles, past-simple, comparatives, present-perfect, future, conditionals, passive, reported, inversion, mixed-cond, subjunctive, prepositions, word-order, vocabulary, other
- Never put those markers inside the conversational part. Do not mention these rules.`;
function parseAI(raw) {
  const out = { body: raw, fixes: [], words: [], topic: null };
  const i = raw.indexOf("[[");
  if (i === -1) return out;
  out.body = raw.slice(0, i).trim();
  const sec = raw.slice(i);
  const grab = name => { const m = sec.match(new RegExp("\\[\\[" + name + "\\]\\]([\\s\\S]*?)(?=\\[\\[|$)")); return m ? m[1].trim().split("\n").map(s => s.trim()).filter(Boolean) : []; };
  out.fixes = grab("FIX").map(l => l.split("||").map(s => s.trim())).filter(a => a.length >= 2);
  out.words = grab("WORDS").map(l => l.split("||").map(s => s.trim())).filter(a => a.length >= 3);
  const t = grab("TOPIC")[0]; out.topic = t ? t.replace(/[^a-z-]/g, "") : null;
  return out;
}
function fmt(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|[^*])\*(?!\s)(.+?)\*/g, "$1<i>$2</i>"); }
function renderTeacherMsg(m, idx) {
  if (m.role === "user") return `<div class="msg me"><div class="b">${esc(m.content)}</div></div>`;
  const p = parseAI(m.content);
  return `<div class="msg ai"><div class="b">${fmt(p.body)}</div>
    ${p.fixes.length ? `<div class="fixes"><div class="eyebrow">Виправлення</div>${p.fixes.map(f => `<div class="fx"><s>${esc(f[0])}</s> → <span class="ok">${esc(f[1])}</span>${f[2] ? `<p>${esc(f[2])}</p>` : ""}</div>`).join("")}</div>` : ""}
    ${p.words.length ? `<div class="words">${p.words.map((w, k) => `<div class="w"><span><b style="color:var(--ink)">${esc(w[0])}</b> <span class="mono muted">${esc(w[1])}</span> — ${esc(w[2])}</span>${state.vocab.some(v => norm(v.w) === norm(w[0])) ? `<span class="chip good">У словнику</span>` : `<button class="btn sm" data-act="addAIWord" data-arg="${idx}:${k}">${ic("plus")}До словника</button>`}</div>`).join("")}</div>` : ""}
    <div class="tools"><button class="btn sm ghost" data-act="say" data-arg="t:${idx}">${ic("speaker")}Озвучити</button></div></div>`;
}
function vTeacher() {
  setLast("teacher", "AI Teacher");
  const msgs = state.teacher;
  const sugg = [["Поговорімо про мій день","Let's talk about my day. Ask me questions!"],["Поясни Present Perfect","Поясни, будь ласка, різницю між Present Perfect і Past Simple."],["Дай мені завдання","Give me a short exercise for my level, please."],["Що мені повторити?","Що мені варто повторити, з огляду на мої помилки?"],["Нові слова на тему " + ((state.profile.interests || [])[0] || "подорожей"), "Teach me 3 useful words about " + ((state.profile.interests || [])[0] || "travel") + " and use them in a short dialogue."]];
  const weak = topWeak(4);
  return `<div class="page-h"><div><h2>AI Teacher</h2><p>Пишіть або говоріть англійською. Викладач відповідає на вашому рівні, виправляє помилки і пояснює граматику українською.</p></div>${msgs.length ? `<button class="btn sm" data-act="askClear">Нова розмова</button>` : ""}</div>
  ${aiNote()}
  <div class="chat-wrap">
    <div class="card chat">
      <div class="chat-log" id="log">
        ${msgs.length ? msgs.map(renderTeacherMsg).join("") : `<div class="msg ai"><div class="b">Hi ${esc(state.profile.name)}! I'm your English teacher. We can chat about anything, practise grammar, or learn new words. What would you like to do today?\n\nМожете писати й українською, якщо щось незрозуміло.</div></div>`}
        <div id="stream"></div>
      </div>
      ${msgs.length < 2 ? `<div class="suggest">${sugg.map(([l, t]) => `<button class="btn sm" data-act="suggest" data-arg="${esc(t)}" ${aiReady() ? "" : "disabled"}>${esc(l)}</button>`).join("")}</div>` : ""}
      <form class="composer" id="teacherForm">
        ${ENV.dict ? `<button type="button" class="btn mic" data-act="mic" data-arg="#teacherIn" aria-label="Говорити в мікрофон" aria-pressed="false">${ic("mic")}</button>` : ""}
        <textarea id="teacherIn" rows="1" placeholder="Type in English…" ${aiReady() ? "" : "disabled"}></textarea>
        <button class="btn primary mic" type="submit" aria-label="Надіслати" ${aiReady() ? "" : "disabled"}>${ic("send")}</button>
      </form>
    </div>
    <aside class="stack">
      <div class="card stack"><h4>Ваш профіль для викладача</h4><div class="small muted">Рівень <b style="color:var(--ink)">${state.profile.level}</b> · ${esc(state.profile.goal)}</div><div class="small muted">Складність: ${({ easier: "легше", normal: "звичайна", challenge: "складніше" })[state.profile.difficulty || "normal"]}</div></div>
      <div class="card stack"><h4>Над чим працюємо</h4>${weak.length ? weak.map(w => `<div class="row between small"><span>${esc(topicName(w))}</span><span class="chip warn">${state.weak[w]}</span></div>`).join("") : `<p class="small muted">Поки помилок не зафіксовано. Викладач запам'ятає теми, де ви помиляєтесь.</p>`}</div>
      <div class="card stack"><h4>Порада</h4><p class="small muted">Натисніть мікрофон і говоріть — текст з'явиться в полі, і його можна відредагувати перед відправкою.</p></div>
    </aside>
  </div>`;
}
let teacherBusy = false;
async function sendTeacher(text) {
  text = (text || "").trim(); if (!text || teacherBusy || !aiReady()) return;
  teacherBusy = true;
  state.teacher.push({ role: "user", content: text });
  state.stats.chatMsgs++; xp(3); markDayActive(); completeTask("chat");
  render();
  const streamEl = () => $("#stream");
  const s0 = streamEl(); if (s0) s0.innerHTML = `<div class="msg ai"><div class="b"><span class="typing"><i></i><i></i><i></i></span></div></div>`;
  const hist = state.teacher.slice(-16).map(m => ({ role: m.role, content: m.content }));
  if (hist[0].role !== "user") hist.shift();
  hist[0] = { role: "user", content: TEACHER_RULES + "\n\n" + profileContext() + "\n\n---\nLearner: " + hist[0].content };
  try {
    const res = await aiText(hist, { onText: ({ text: t }) => { const el = streamEl(); if (el) { el.innerHTML = `<div class="msg ai"><div class="b">${fmt(parseAI(t).body || "…")}</div></div>`; const log = $("#log"); if (log) log.scrollTop = log.scrollHeight; } } });
    const raw = res.text || "";
    state.teacher.push({ role: "assistant", content: raw });
    const p = parseAI(raw);
    if (p.fixes.length && p.topic) addWeak(p.topic, 1);
    checkAch(); save();
  } catch (e) { state.teacher.pop(); toast(aiErr(e)); const box = $("#teacherIn"); if (box) box.value = text; }
  teacherBusy = false;
  if (UI.view === "teacher") { const keep = $("#teacherIn") ? $("#teacherIn").value : ""; render(); const ti = $("#teacherIn"); if (ti) { ti.value = keep; } }
}

/* ---------------- Speaking ---------------- */
function vSpeaking() {
  const S = UI.speak;
  if (S && S.report) return vSpeakReport();
  if (S && S.scenario) return vSpeakSession();
  const cats = [...new Set(SCENARIOS.map(s => s.cat))];
  const hist = state.reports.slice().reverse().slice(0, 4);
  setLast("speaking", "Speaking");
  return `<div class="page-h"><div><h2>Speaking</h2><p>Оберіть ситуацію, і AI зіграє роль співрозмовника. Говоріть через мікрофон або пишіть. Після розмови отримаєте звіт про помилки та нові слова.</p></div></div>
  ${aiNote()}
  ${!ENV.dict ? `<div class="notice info">Голосове введення доступне в браузерах Chrome, Edge і Safari${ENV.standalone ? "" : " та в застосунку Claude для комп'ютера"}. Тут можна відповідати текстом, а відповіді AI все одно озвучуються.</div>` : ""}
  ${cats.map(c => `<div class="stack"><div class="eyebrow">${esc(c)}</div><div class="scen">${SCENARIOS.filter(s => s.cat === c).map(s => `<button data-act="startScen" data-arg="${s.id}" ${aiReady() ? "" : "disabled"}><b>${esc(s.t)}</b><span class="small muted">${esc(s.goal.charAt(0).toUpperCase() + s.goal.slice(1))}</span></button>`).join("")}</div></div>`).join("")}
  <form class="card stack" id="customScen"><h4>Своя тема</h4><div class="row" style="flex-wrap:nowrap"><input id="customTopic" type="text" maxlength="120" placeholder="Наприклад: обговорити улюблений серіал з другом" ${aiReady() ? "" : "disabled"}><button class="btn primary" type="submit" ${aiReady() ? "" : "disabled"}>Почати</button></div></form>
  ${hist.length ? `<div class="card stack"><h3>Попередні розмови</h3>${hist.map(r => `<div class="row between task"><span class="tl"><b style="color:var(--ink)">${esc(r.title)}</b><br><span class="small muted">${esc(r.date)} · граматика ${r.grammar}/10 · ${r.errors.length} помилок · ${r.words.length} нових слів</span></span><button class="btn sm" data-act="openReport" data-arg="${esc(r.id)}">Звіт</button></div>`).join("")}</div>` : ""}`;
}
function scenPrompt(sc) {
  return `Role-play for English speaking practice. You are ${sc.role}. The learner's task: ${sc.goal}. ${profileContext()}
Stay in character. Reply with 1-3 short, natural spoken sentences adapted to the learner's level, then wait. Do not correct mistakes during the conversation and do not use markdown, lists or emoji. If the learner seems stuck, offer a simple hint inside your line. Start the conversation now with your first line.`;
}
function vSpeakSession() {
  const S = UI.speak, sc = S.scenario;
  return `<div class="page-h"><div><div class="eyebrow">${esc(sc.cat)}</div><h2 style="margin-top:6px">${esc(sc.t)}</h2><p>Ваше завдання: ${esc(sc.goal)}.</p></div>
    <div class="row"><label class="row small" style="gap:6px"><input type="checkbox" id="ttsToggle" ${state.prefs.tts ? "checked" : ""}> Озвучувати відповіді</label><button class="btn sm" data-act="endScen" ${S.turns.filter(t => t.role === "user").length && !S.busy ? "" : "disabled"}>Завершити й отримати звіт</button><button class="btn sm ghost" data-act="quitScen">Вийти</button></div></div>
  <div class="card chat">
    <div class="chat-log" id="log">${S.turns.map((t, i) => t.role === "user" ? `<div class="msg me"><div class="b">${esc(t.content)}</div></div>` : `<div class="msg ai"><div class="b">${esc(t.content)}</div><div class="tools"><button class="btn sm ghost" data-act="say" data-arg="s:${i}">${ic("speaker")}Ще раз</button></div></div>`).join("")}<div id="stream">${S.busy ? `<div class="msg ai"><div class="b"><span class="typing"><i></i><i></i><i></i></span></div></div>` : ""}</div></div>
    <form class="composer" id="speakForm">
      ${ENV.dict ? `<button type="button" class="btn mic" data-act="mic" data-arg="#speakIn" data-auto="1" aria-label="Говорити" aria-pressed="false">${ic("mic")}</button>` : ""}
      <textarea id="speakIn" rows="1" placeholder="${ENV.dict ? "Натисніть мікрофон і говоріть або пишіть тут…" : "Напишіть свою репліку англійською…"}"></textarea>
      <button class="btn primary mic" type="submit" aria-label="Надіслати" ${S.busy ? "disabled" : ""}>${ic("send")}</button>
    </form>
  </div>
  <p class="small muted">${ENV.dict ? "Після того як ви зупините запис, репліка надішлеться автоматично. " : ""}Аналіз вимови базується на тому, як система розпізнала ваші слова: якщо слово розпізналося неправильно, звіт підкаже, яке саме варто потренувати.</p>`;
}
async function speakTurn(userText) {
  const S = UI.speak; if (!S || S.busy) return;
  if (userText) { S.turns.push({ role: "user", content: userText, voice: !!S.lastVoice }); S.lastVoice = false; }
  S.busy = true; render();
  const msgs = [{ role: "user", content: scenPrompt(S.scenario) }];
  S.turns.forEach(t => msgs.push({ role: t.role, content: t.content }));
  if (msgs[msgs.length - 1].role !== "user") { S.busy = false; render(); return; }
  try {
    const res = await aiText(msgs, { onText: ({ text }) => { const el = $("#stream"); if (el) { el.innerHTML = `<div class="msg ai"><div class="b">${esc(text)}</div></div>`; const log = $("#log"); if (log) log.scrollTop = log.scrollHeight; } } });
    S.turns.push({ role: "assistant", content: (res.text || "").trim() });
    S.busy = false; render();
    if (state.prefs.tts) speak(res.text, state.prefs.voice);
  } catch (e) { S.busy = false; if (userText) S.turns.pop(); toast(aiErr(e)); render(); }
}
async function endScen() {
  const S = UI.speak; if (!S || S.busy) return;
  speechStop(); S.busy = true; render();
  toast("Аналізуємо розмову…");
  const transcript = S.turns.map(t => (t.role === "user" ? "LEARNER" + (t.voice ? " (spoken, speech-recognised)" : " (typed)") : "PARTNER") + ": " + t.content).join("\n");
  const prompt = `You are an English teacher. Analyse ONLY the LEARNER's lines in this role-play (${S.scenario.t}; task: ${S.scenario.goal}). ${profileContext()}
Transcript:
${transcript}

Return JSON with this exact shape:
{"grammar": integer 1-10, "fluency": integer 1-10, "summary": "2-3 sentences in Ukrainian with overall feedback", "errors": [{"wrong": "learner's fragment", "right": "corrected", "why": "коротко українською", "topic": "one of: to-be, present-simple, articles, past-simple, comparatives, present-perfect, future, conditionals, passive, reported, inversion, mixed-cond, subjunctive, prepositions, word-order, vocabulary, other"}], "words": [{"word": "useful word or phrase for this situation", "ipa": "/.../", "translation": "українською", "example": "short example"}], "pronunciation": "Ukrainian note: for spoken lines, words that look mis-recognised and may need pronunciation practice; if none or all typed, say so", "next": "one concrete Ukrainian tip for next time"}
Give at most 6 errors and 3-5 words.`;
  try {
    const r = await aiJSON(prompt, { modelTier: "default" });
    const rep = { id: uid(), date: today(), title: S.scenario.t, grammar: +r.grammar || 0, fluency: +r.fluency || 0, summary: String(r.summary || ""), errors: Array.isArray(r.errors) ? r.errors.slice(0, 6) : [], words: Array.isArray(r.words) ? r.words.slice(0, 6) : [], pron: String(r.pronunciation || ""), next: String(r.next || "") };
    rep.errors.forEach(e => addWeak(String(e.topic || "other").replace(/[^a-z-]/g, ""), 1));
    state.reports.push(rep); state.stats.speaking++; xp(30); markDayActive(); completeTask("speak"); checkAch(); save();
    UI.speak = { report: rep };
    render();
  } catch (e) { S.busy = false; toast(aiErr(e)); render(); }
}
function vSpeakReport() {
  const r = UI.speak.report;
  return `<div class="page-h"><div><div class="eyebrow">Звіт про розмову · ${esc(r.date)}</div><h2 style="margin-top:6px">${esc(r.title)}</h2></div><button class="btn" data-act="quitScen">${ic("back")}До ситуацій</button></div>
  <div class="dash report">
    <div class="card span-3 tile"><div class="k">Граматика</div><div class="sc num">${r.grammar}<span class="small muted">/10</span></div></div>
    <div class="card span-3 tile"><div class="k">Плавність</div><div class="sc num">${r.fluency}<span class="small muted">/10</span></div></div>
    <div class="card span-6"><div class="k small muted">Загальний відгук</div><p style="margin-top:6px;color:var(--ink)">${esc(r.summary)}</p></div>
    <div class="card span-7 stack"><h3>Помилки</h3>${r.errors.length ? `<div class="fixes" style="border:0;padding:0">${r.errors.map(e => `<div class="fx"><s>${esc(e.wrong)}</s> → <span class="ok">${esc(e.right)}</span><p>${esc(e.why)} ${e.topic && e.topic !== "other" ? `<span class="chip" style="margin-left:4px">${esc(topicName(e.topic))}</span>` : ""}</p></div>`).join("")}</div>` : `<p class="muted">Помилок не знайдено. Чудова робота!</p>`}</div>
    <div class="card span-5 stack"><h3>Нові слова</h3><div class="words">${r.words.map((w, k) => `<div class="w"><span><b style="color:var(--ink)">${esc(w.word)}</b> <span class="mono muted">${esc(w.ipa)}</span><br><span class="small">${esc(w.translation)}</span></span>${state.vocab.some(v => norm(v.w) === norm(w.word)) ? `<span class="chip good">У словнику</span>` : `<button class="btn sm" data-act="addRepWord" data-arg="${k}">${ic("plus")}Додати</button>`}</div>`).join("")}</div></div>
    <div class="card span-6 stack"><h4>Вимова</h4><p class="small">${esc(r.pron)}</p></div>
    <div class="card span-6 stack soft"><h4>Порада на наступний раз</h4><p class="small">${esc(r.next)}</p></div>
  </div>`;
}

/* ---------------- Vocabulary ---------------- */
const BOX_DAYS = [0, 1, 3, 7, 16, 35, 90];
function vVocab() {
  const tab = UI.vtab || "review";
  setLast("vocab", "Vocabulary");
  const due = dueWords();
  const tabs = [["review", `Повторення (${due.length})`], ["list", `Мій словник (${state.vocab.length})`], ["quiz", "Тест"], ["add", "Додати слово"]];
  let body = "";
  if (tab === "review") body = vReview(due);
  else if (tab === "list") body = vWordList();
  else if (tab === "quiz") body = vVocabQuiz();
  else body = vAddWord();
  return `<div class="page-h"><div><h2>Vocabulary</h2><p>Інтервальне повторення: слово, яке ви згадали, повертається через 1, 3, 7, 16, 35 і 90 днів. Забуте — знову завтра.</p></div></div>
  <div class="tabs" role="tablist">${tabs.map(([k, l]) => `<button class="tab" role="tab" aria-selected="${tab === k}" data-act="vtab" data-arg="${k}">${l}</button>`).join("")}</div>${body}`;
}
function vReview(due) {
  const R = UI.rev;
  if (!R || R.date !== today() || R.done) {
    if (R && R.done) return `<div class="card stack" style="text-align:center;padding:36px"><h3>Сесію завершено</h3><p class="muted">Повторено ${R.count} слів, правильно ${R.ok}. Наступні слова з'являться за розкладом.</p><div><button class="btn" data-act="revReset">Добре</button></div></div>`;
    if (!due.length) return `<div class="empty"><b style="color:var(--ink)">На сьогодні все повторено.</b><br>Додайте нові слова або пройдіть тест, щоб закріпити вивчене.</div>`;
    UI.rev = { date: today(), queue: shuffle(due.map(w => w.id)).slice(0, 20), i: 0, flip: false, ok: 0, count: 0 };
  }
  const Rv = UI.rev, w = state.vocab.find(x => x.id === Rv.queue[Rv.i]);
  if (!w) { Rv.done = true; return vReview(due); }
  return `<div class="stack"><div class="row between small muted"><span class="num">${Rv.i + 1} з ${Rv.queue.length}</span><span>Пробіл — перевернути картку</span></div>
    <div class="flash ${Rv.flip ? "flip" : ""}" id="flash"><div class="in" data-act="flip">
      <div class="face"><span class="eyebrow">Згадайте переклад</span><div class="word">${esc(w.w)}</div>${w.ipa ? `<span class="mono muted">${esc(w.ipa)}</span>` : ""}<button class="btn sm ghost" data-act="sayWord" data-arg="${w.id}">${ic("speaker")}Вимова</button></div>
      <div class="face back"><span class="eyebrow">${esc(w.w)}</span><div class="word" style="font-size:1.6rem">${esc(w.t)}</div>${w.ex ? `<p style="font-style:italic;color:var(--ink)">${esc(w.ex)}</p>` : ""}</div>
    </div></div>
    ${gradeHTML(Rv.flip)}</div>`;
}
function gradeHTML(flip) {
  return flip ? `<div class="grade" id="gradeBox"><button class="btn" data-act="grade" data-arg="0" style="color:var(--bad)">Не згадав <span class="muted small">1</span></button><button class="btn" data-act="grade" data-arg="1">Важко <span class="muted small">2</span></button><button class="btn accent" data-act="grade" data-arg="2">Знаю <span class="small">3</span></button></div>`
    : `<div class="grade" id="gradeBox" style="grid-template-columns:1fr"><button class="btn primary" data-act="flip">Показати переклад</button></div>`;
}
function grade(g) {
  const Rv = UI.rev, w = state.vocab.find(x => x.id === Rv.queue[Rv.i]); if (!w) return;
  w.reviews++; state.stats.reviews++;
  if (g === 0) { w.box = Math.max(0, w.box - 2); w.due = addDays(1); }
  else if (g === 1) { w.box = Math.max(1, w.box); w.due = addDays(Math.max(1, Math.round(BOX_DAYS[w.box] / 2))); w.ok++; Rv.ok++; }
  else { w.box = Math.min(6, w.box + 1); w.due = addDays(BOX_DAYS[w.box]); w.ok++; Rv.ok++; }
  xp(1); Rv.count++; Rv.i++; Rv.flip = false; markDayActive();
  if (Rv.i >= Rv.queue.length) { Rv.done = true; completeTask("review"); }
  checkAch(); save(); render();
}
function vWordList() {
  const q = (UI.vq || "").toLowerCase();
  const list = state.vocab.filter(w => !q || w.w.toLowerCase().includes(q) || w.t.toLowerCase().includes(q)).slice().reverse();
  return `<div class="card stack"><input type="search" id="vsearch" placeholder="Пошук слова або перекладу" value="${esc(UI.vq || "")}">
   ${list.length ? `<div class="tbl-wrap"><table class="vtable"><thead><tr><th>Слово</th><th>Переклад</th><th>Приклад</th><th>Засвоєння</th><th></th></tr></thead><tbody>${list.map(w => `<tr><td><b>${esc(w.w)}</b><br><span class="mono muted">${esc(w.ipa)}</span></td><td>${esc(w.t)}</td><td class="small muted" style="min-width:180px">${esc(w.ex)}</td><td><div class="boxes" title="Рівень засвоєння ${w.box}/6">${[1,2,3,4,5,6].map(b => `<i class="${w.box >= b ? "on" : ""}"></i>`).join("")}</div><span class="small muted">наступне: ${w.due <= today() ? "сьогодні" : esc(w.due)}</span></td><td style="white-space:nowrap"><button class="btn sm ghost" data-act="sayWord" data-arg="${w.id}" aria-label="Вимова">${ic("speaker")}</button><button class="btn sm ghost" data-act="askDelWord" data-arg="${w.id}" aria-label="Видалити">${ic("trash")}</button></td></tr>`).join("")}</tbody></table></div>` : `<div class="empty">Нічого не знайдено.</div>`}</div>`;
}
function vAddWord() {
  const d = UI.newWord || {};
  return `<form class="card stack" id="addWordForm" style="max-width:640px">
    <h3>Нове слово</h3><p class="small muted">Введіть англійське слово. AI може заповнити переклад, транскрипцію та приклад — перевірте їх перед збереженням.</p>
    <div class="row" style="flex-wrap:nowrap;align-items:flex-end"><label class="f" style="flex:1" for="nwW">Слово або фраза<input id="nwW" type="text" required maxlength="60" value="${esc(d.w || "")}" placeholder="e.g. breathtaking"></label>${aiReady() ? `<button type="button" class="btn" data-act="aiFill" ${UI.fillBusy ? "disabled" : ""}>${ic("spark")}${UI.fillBusy ? "Заповнюю…" : "Заповнити з AI"}</button>` : ""}</div>
    <label class="f" for="nwT">Переклад<input id="nwT" type="text" required maxlength="80" value="${esc(d.t || "")}" placeholder="захопливий"></label>
    <label class="f" for="nwI">Транскрипція <span class="muted" style="font-weight:400">необов'язково</span><input id="nwI" type="text" maxlength="60" value="${esc(d.ipa || "")}" placeholder="/ˈbreθteɪkɪŋ/"></label>
    <label class="f" for="nwE">Приклад <span class="muted" style="font-weight:400">необов'язково</span><input id="nwE" type="text" maxlength="160" value="${esc(d.ex || "")}" placeholder="The view from the top was breathtaking."></label>
    <div><button class="btn primary" type="submit">${ic("plus")}Додати до словника</button></div></form>`;
}
function vVocabQuiz() {
  if (state.vocab.length < 4) return `<div class="empty">Для тесту потрібно щонайменше 4 слова у словнику.</div>`;
  let Q = UI.vquiz;
  if (!Q) {
    const pool = shuffle(state.vocab).slice(0, Math.min(10, state.vocab.length));
    Q = UI.vquiz = { i: 0, ok: 0, items: pool.map(w => { const dir = Math.random() < .5; const others = shuffle(state.vocab.filter(x => x.id !== w.id)).slice(0, 3); return { id: w.id, dir, q: dir ? w.w : w.t, right: dir ? w.t : w.w, opts: shuffle([w, ...others].map(x => dir ? x.t : x.w)) }; }) };
  }
  if (Q.i >= Q.items.length) return `<div class="card stack" style="text-align:center;padding:36px"><h3>Результат: ${Q.ok} з ${Q.items.length}</h3><p class="muted">${Q.ok === Q.items.length ? "Бездоганно!" : "Слова з помилками повернуться на повторення завтра."}</p><div><button class="btn primary" data-act="vquizNew">Ще раз</button></div></div>`;
  const it = Q.items[Q.i];
  return `<div class="card stack" style="max-width:620px"><div class="row between small muted"><span class="num">${Q.i + 1} / ${Q.items.length}</span><span>${it.dir ? "Оберіть переклад" : "Оберіть англійське слово"}</span></div>
    <p class="q" style="font-size:1.4rem">${esc(it.q)}</p>
    <div class="opts">${it.opts.map((o, k) => `<button class="opt ${it.ans != null ? (o === it.right ? "right" : it.ans === k ? "wrong" : "") : ""}" data-act="vquizAns" data-arg="${k}" ${it.ans != null ? "disabled" : ""}>${esc(o)}</button>`).join("")}</div>
    ${it.ans != null ? `<div><button class="btn primary" data-act="vquizNext">Далі ${ic("arrow")}</button></div>` : ""}</div>`;
}

/* ---------------- Grammar ---------------- */
function vGrammar() {
  const open = UI.gtopic && GRAMMAR.find(g => g.id === UI.gtopic);
  if (open) return vTopic(open);
  setLast("grammar", "Grammar");
  const p = state.profile, rec = nextGrammarTopic();
  return `<div class="page-h"><div><h2>Grammar</h2><p>Теми від A1 до C2. Кожна містить пояснення українською, приклади, вправи з миттєвою перевіркою та підсумковий тест.</p></div></div>
  <div class="card soft row between"><div><div class="eyebrow">Рекомендовано зараз</div><h3 style="margin-top:6px">${esc(rec.t)}</h3></div><button class="btn primary" data-act="openTopic" data-arg="${rec.id}">Відкрити ${ic("arrow")}</button></div>
  ${LEVELS.map(l => { const ts = GRAMMAR.filter(g => g.l === l); if (!ts.length) return ""; return `<div class="stack"><div class="row" style="gap:10px"><span class="lvl" style="${l === p.level ? "background:var(--accent);color:var(--accent-ink)" : ""}">${l}</span><span class="eyebrow">${LEVEL_NAMES[l]}${l === p.level ? " · ваш рівень" : ""}</span></div><div class="topic-list">${ts.map(g => { const r = state.grammar[g.id]; const best = r && r.best != null ? r.best : null; return `<button class="topic" data-act="openTopic" data-arg="${g.id}"><span class="tt">${esc(g.t)}</span>${state.weak[g.id] ? `<span class="chip warn">повторити</span>` : ""}${best != null ? `<span class="chip ${best >= 75 ? "good" : best >= 50 ? "" : "bad"} num">${best}%</span>` : `<span class="chip">нова</span>`}${ic("arrow", 'width="16" height="16"')}</button>`; }).join("")}</div></div>`; }).join("")}`;
}
function vTopic(g) {
  setLast("grammar", g.t);
  const G = UI.g && UI.g.id === g.id ? UI.g : (UI.g = { id: g.id, pr: g.pr.map(x => ({ ...x, opts: x.o ? shuffle(x.o) : null })), ts: g.ts.map(x => ({ ...x, opts: shuffle(x.o) })), prAns: {}, tsAns: {}, tsDone: false, ai: {} });
  const prHTML = G.pr.map((x, i) => exItem(x, i, G.prAns[i], "pr", G)).join("");
  const tsAnswered = Object.keys(G.tsAns).length;
  const tsScore = G.ts.filter((x, i) => G.tsAns[i] === x.o[0]).length;
  return `<div class="row"><button class="btn sm ghost" data-act="closeTopic">${ic("back")}Усі теми</button></div>
  <div class="page-h"><div><div class="row" style="gap:10px"><span class="lvl">${g.l}</span><span class="eyebrow">Граматика</span></div><h2 style="margin-top:8px">${esc(g.t)}</h2></div></div>
  <div class="card stack expl">${g.ex}<div class="eyebrow" style="margin-top:6px">Приклади</div><div class="eg">${g.eg.map(e => `<div>${esc(e)}</div>`).join("")}</div>${aiReady() ? `<div><button class="btn sm" data-act="topicAsk" data-arg="${g.id}">${ic("teacher")}Запитати викладача про цю тему</button></div>` : ""}</div>
  <div class="card stack"><h3>Вправи</h3>${prHTML}</div>
  <div class="card stack"><div class="row between"><h3>Тест</h3><span class="small muted num">${tsAnswered}/${G.ts.length}</span></div>
    ${G.tsDone ? `<div class="feedback ${tsScore / G.ts.length >= .75 ? "ok" : "no"}"><b>Результат: ${tsScore} з ${G.ts.length} (${Math.round(tsScore / G.ts.length * 100)}%).</b> ${tsScore / G.ts.length >= .75 ? "Тему засвоєно!" : "Перегляньте пояснення і спробуйте ще раз."}</div>` : `<p class="small muted">Відповіді перевіряються після останнього питання.</p>`}
    ${G.ts.map((x, i) => exItem(x, i, G.tsAns[i], "ts", G)).join("")}
    ${G.tsDone ? `<div><button class="btn" data-act="retryTopic">Пройти ще раз</button></div>` : ""}</div>`;
}
function exItem(x, i, ans, kind, G) {
  const reveal = kind === "pr" ? ans != null : G.tsDone;
  const right = x.o ? x.o[0] : null;
  const isOk = ans != null && (x.o ? ans === right : x.a.some(a => norm(a) === norm(ans)));
  const aiKey = kind + i;
  let inner;
  if (x.o) inner = `<div class="opts" style="grid-template-columns:repeat(auto-fit,minmax(140px,1fr))">${x.opts.map(o => { let cls = ""; if (reveal) cls = o === right ? "right" : o === ans ? "wrong" : ""; else if (kind === "ts" && ans === o) cls = "" ; return `<button class="opt ${cls}" style="${!reveal && ans === o ? "border-color:var(--accent);background:var(--soft)" : ""}" data-act="exAns" data-arg="${kind}:${i}" data-v="${esc(o)}" ${reveal ? "disabled" : ""}>${esc(o)}</button>`; }).join("")}</div>`;
  else inner = reveal ? `<div class="opt ${isOk ? "right" : "wrong"}">${esc(ans)}</div>` : `<form class="row gapForm" data-k="${kind}:${i}" style="flex-wrap:nowrap"><input type="text" id="gap-${kind}-${i}" placeholder="Ваша відповідь" autocomplete="off"><button class="btn" type="submit">Перевірити</button></form>`;
  return `<div class="stack" style="gap:8px;padding-block:6px;border-bottom:1px solid var(--line);padding-bottom:14px">
    <p class="q">${i + 1}. ${esc(x.q)}</p>${inner}
    ${reveal ? `<div class="feedback ${isOk ? "ok" : "no"}">${isOk ? "Правильно! " : `Правильна відповідь: <b>${esc(right || x.a[0])}</b>. `}${x.e ? esc(x.e) : ""}</div>` : ""}
    ${reveal && !isOk && aiReady() ? (G.ai[aiKey] ? `<div class="ai-ex">${esc(G.ai[aiKey])}</div>` : `<div><button class="btn sm" data-act="exAI" data-arg="${aiKey}">${ic("spark")}Чому моя відповідь неправильна?</button></div>`) : ""}
  </div>`;
}
function answerEx(kind, i, v) {
  const G = UI.g, g = GRAMMAR.find(x => x.id === G.id);
  const item = G[kind][i];
  if (kind === "pr") {
    if (G.prAns[i] != null) return;
    G.prAns[i] = v;
    const ok = item.o ? v === item.o[0] : item.a.some(a => norm(a) === norm(v));
    state.stats.answered++; if (ok) { state.stats.correct++; xp(2); } else addWeak(g.id, 1);
    markDayActive(); save(); render(); return;
  }
  if (G.tsDone) return;
  G.tsAns[i] = v;
  if (Object.keys(G.tsAns).length === G.ts.length) {
    G.tsDone = true;
    const sc = G.ts.filter((x, k) => G.tsAns[k] === x.o[0]).length, pct = Math.round(sc / G.ts.length * 100);
    const r = state.grammar[g.id] || { best: null, tries: 0 };
    r.tries++; r.last = pct; r.best = Math.max(r.best || 0, pct); r.date = today(); state.grammar[g.id] = r;
    state.stats.answered += G.ts.length; state.stats.correct += sc;
    if (pct >= 75) reduceWeak(g.id, 3); else addWeak(g.id, G.ts.length - sc);
    xp(10 + sc * 3); markDayActive();
    if (state.daily && state.daily.tasks.some(t => t.id === "grammar" && t.ref === g.id)) completeTask("grammar");
    checkAch(); save();
  }
  render();
}

/* ---------------- Reading ---------------- */
function vReading() {
  const open = UI.rtext && READING.find(r => r.id === UI.rtext);
  if (open) return vText(open);
  setLast("reading", "Reading");
  const lv = lvlIdx(state.profile.level);
  return `<div class="page-h"><div><h2>Reading</h2><p>Тексти різної складності. Натисніть на будь-яке слово, щоб побачити переклад і додати його до словника.</p></div></div>
  <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(250px,1fr))">${READING.map(r => { const done = state.reading[r.id]; const fit = Math.abs(lvlIdx(r.l) - lv) <= 1; return `<button class="topic" style="flex-direction:column;align-items:flex-start;gap:10px" data-act="openText" data-arg="${r.id}"><div class="row" style="gap:8px"><span class="lvl">${r.l}</span><span class="chip">${esc(r.topic)}</span>${fit ? `<span class="chip good">для вас</span>` : ""}</div><span class="tt" style="font-size:1.05rem">${esc(r.t)}</span><span class="small muted">${r.text.split(" ").length} слів · ${r.qs.length} питання${done ? ` · результат ${done.score}/${r.qs.length}` : ""}</span></button>`; }).join("")}</div>`;
}
function vText(r) {
  setLast("reading", r.t);
  const R = UI.rd && UI.rd.id === r.id ? UI.rd : (UI.rd = { id: r.id, ans: {}, qs: r.qs.map(q => ({ ...q, opts: shuffle(q.o) })), done: false });
  const glossKeys = Object.keys(r.gl);
  const words = r.text.split(/(\s+)/).map(tok => { if (/^\s+$/.test(tok)) return tok; const m = tok.match(/^([^A-Za-z']*)([A-Za-z'-]+)([^A-Za-z']*)$/); if (!m) return esc(tok); const clean = m[2].toLowerCase(); return `${esc(m[1])}<span class="wd ${glossKeys.includes(clean) ? "gl" : ""}" data-act="word" data-arg="${esc(clean)}" tabindex="0">${esc(m[2])}</span>${esc(m[3])}`; }).join("");
  const sc = R.qs.filter((q, i) => R.ans[i] === q.o[0]).length;
  return `<div class="row"><button class="btn sm ghost" data-act="closeText">${ic("back")}Усі тексти</button></div>
  <div class="page-h"><div><div class="row" style="gap:8px"><span class="lvl">${r.l}</span><span class="chip">${esc(r.topic)}</span></div><h2 style="margin-top:8px">${esc(r.t)}</h2></div><button class="btn sm" data-act="readAloud" data-arg="${r.id}">${ic("speaker")}Прослухати текст</button></div>
  <div class="card"><div class="reader">${words}</div><p class="small muted" style="margin-top:14px">Підкреслені слова мають готовий переклад. Для інших — переклад через AI.</p></div>
  <div class="card stack"><h3>Питання на розуміння</h3>
   ${R.qs.map((q, i) => `<div class="stack" style="gap:8px"><p class="q">${i + 1}. ${esc(q.q)}</p><div class="opts">${q.opts.map(o => `<button class="opt ${R.ans[i] != null ? (o === q.o[0] ? "right" : R.ans[i] === o ? "wrong" : "") : ""}" data-act="readAns" data-arg="${i}" data-v="${esc(o)}" ${R.ans[i] != null ? "disabled" : ""}>${esc(o)}</button>`).join("")}</div></div>`).join("")}
   ${R.done ? `<div class="feedback ${sc === R.qs.length ? "ok" : "no"}">Результат: ${sc} з ${R.qs.length}</div>` : ""}</div>`;
}

/* ---------------- Listening ---------------- */
function vListening() {
  const open = UI.ltrack && LISTENING.find(r => r.id === UI.ltrack);
  if (open) return vTrack(open);
  setLast("listening", "Listening");
  return `<div class="page-h"><div><h2>Listening</h2><p>Аудіо з британською та американською вимовою, завдання після прослуховування і транскрипція.</p></div></div>
  ${!TTS.ok ? `<div class="notice">Ваш браузер не підтримує синтез мовлення, тому аудіо недоступне. Спробуйте Chrome, Edge або Safari.</div>` : ""}
  <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(250px,1fr))">${LISTENING.map(r => { const done = state.listening[r.id]; return `<button class="topic" style="flex-direction:column;align-items:flex-start;gap:10px" data-act="openTrack" data-arg="${r.id}"><div class="row" style="gap:8px"><span class="lvl">${r.l}</span><span class="chip">${ic("globe", 'width="12" height="12"')} ${esc(r.accName)}</span></div><span class="tt" style="font-size:1.05rem">${esc(r.t)}</span><span class="small muted">${r.qs.length} питання${done ? ` · результат ${done.score}/${r.qs.length}` : ""}</span></button>`; }).join("")}</div>`;
}
function vTrack(r) {
  setLast("listening", r.t);
  const L = UI.ls && UI.ls.id === r.id ? UI.ls : (UI.ls = { id: r.id, ans: {}, qs: r.qs.map(q => ({ ...q, opts: shuffle(q.o) })), show: false, playing: false, rate: 1, plays: 0 });
  const hasVoice = voiceAvailable(r.acc);
  const sc = L.qs.filter((q, i) => L.ans[i] === q.o[0]).length, done = Object.keys(L.ans).length === L.qs.length;
  return `<div class="row"><button class="btn sm ghost" data-act="closeTrack">${ic("back")}Усі аудіо</button></div>
  <div class="page-h"><div><div class="row" style="gap:8px"><span class="lvl">${r.l}</span><span class="chip">${esc(r.accName)} англійська</span></div><h2 style="margin-top:8px">${esc(r.t)}</h2></div></div>
  <div class="player"><button class="btn primary play" data-act="playTrack" aria-label="${L.playing ? "Зупинити" : "Відтворити"}">${ic(L.playing ? "stop" : "play")}</button>
    <div style="flex:1;min-width:160px"><b style="color:var(--ink)">${L.playing ? "Відтворюється…" : L.plays ? "Прослухати ще раз" : "Натисніть, щоб прослухати"}</b><div class="small muted">Прослухано: ${L.plays}</div></div>
    <div class="row small" style="gap:6px">Швидкість ${[0.75, 1, 1.15].map(s => `<button class="pill" style="padding:5px 10px" data-act="rate" data-arg="${s}" aria-pressed="${L.rate === s}">${s}×</button>`).join("")}</div></div>
  ${!hasVoice && TTS.ok ? `<div class="notice info">На вашому пристрої не знайдено голосу з ${r.acc === "en-GB" ? "британською" : "американською"} вимовою, тому браузер використає інший англійський голос.</div>` : ""}
  <div class="card stack"><h3>Завдання</h3>
   ${L.qs.map((q, i) => `<div class="stack" style="gap:8px"><p class="q">${i + 1}. ${esc(q.q)}</p><div class="opts">${q.opts.map(o => `<button class="opt ${L.ans[i] != null ? (o === q.o[0] ? "right" : L.ans[i] === o ? "wrong" : "") : ""}" data-act="lisAns" data-arg="${i}" data-v="${esc(o)}" ${L.ans[i] != null ? "disabled" : ""}>${esc(o)}</button>`).join("")}</div></div>`).join("")}
   ${done ? `<div class="feedback ${sc === L.qs.length ? "ok" : "no"}">Результат: ${sc} з ${L.qs.length}</div>` : ""}</div>
  <div class="card stack"><div class="row between"><h3>Транскрипція</h3><button class="btn sm" data-act="toggleScript">${L.show ? "Сховати" : "Показати"}</button></div>${L.show ? `<p class="reader" style="font-size:1rem">${esc(r.script)}</p>` : `<p class="small muted">Спробуйте спершу відповісти на питання без тексту.</p>`}</div>`;
}

/* ---------------- Мінітест ---------------- */
function vMini() {
  setLast("minitest", "Мінітест");
  let M = UI.mini;
  if (!M) {
    const lv = lvlIdx(state.profile.level);
    const gpool = GRAMMAR.filter(g => Math.abs(lvlIdx(g.l) - lv) <= 1).flatMap(g => g.ts.map(t => ({ ...t, topic: g.id, kind: "Граматика" })));
    const items = shuffle(gpool).slice(0, state.vocab.length >= 4 ? 3 : 5).map(t => ({ q: t.q, right: t.o[0], opts: shuffle(t.o), topic: t.topic, kind: t.kind }));
    if (state.vocab.length >= 4) shuffle(state.vocab).slice(0, 2).forEach(w => { const others = shuffle(state.vocab.filter(x => x.id !== w.id)).slice(0, 3); items.push({ q: "Переклад: " + w.w, right: w.t, opts: shuffle([w, ...others].map(x => x.t)), kind: "Слова", wid: w.id }); });
    M = UI.mini = { i: 0, ok: 0, items: shuffle(items) };
  }
  const head = `<div class="page-h"><div><h2>Мінітест</h2><p>5 швидких питань з граматики вашого рівня і слів зі словника.</p></div></div>`;
  if (M.i >= M.items.length) return head + `<div class="card stack" style="text-align:center;padding:36px"><h3>${M.ok} з ${M.items.length}</h3><p class="muted">${M.ok >= 4 ? "Чудовий результат!" : "Помилки враховано в рекомендаціях і плані."}</p><div class="row" style="justify-content:center"><button class="btn primary" data-act="miniNew">Ще один</button><button class="btn" data-act="go" data-arg="dashboard">До кабінету</button></div></div>`;
  const it = M.items[M.i];
  return head + `<div class="card stack" style="max-width:620px"><div class="row between small muted"><span class="chip">${it.kind}</span><span class="num">${M.i + 1} / ${M.items.length}</span></div><div class="bar"><i style="width:${M.i / M.items.length * 100}%"></i></div>
   <p class="q" style="font-size:1.25rem">${esc(it.q)}</p>
   <div class="opts">${it.opts.map((o, k) => `<button class="opt ${it.ans != null ? (o === it.right ? "right" : it.ans === k ? "wrong" : "") : ""}" data-act="miniAns" data-arg="${k}" ${it.ans != null ? "disabled" : ""}>${esc(o)}</button>`).join("")}</div>
   ${it.ans != null ? `<div><button class="btn primary" data-act="miniNext">Далі ${ic("arrow")}</button></div>` : ""}</div>`;
}

/* ---------------- Налаштування ---------------- */
function vPrefs() {
  const p = state.profile, pr = state.prefs;
  const gb = voiceAvailable("en-GB"), us = voiceAvailable("en-US");
  return `<div class="page-h"><div><h2>Налаштування</h2><p>Профіль, складність, голос і тема оформлення.</p></div>${syncBadge()}</div>
  <form class="card stack" id="profileForm" style="gap:18px"><h3>Профіль</h3>
    <label class="f" for="pfName">Ім'я<input id="pfName" type="text" maxlength="40" value="${esc(p.name)}"></label>
    <label class="f" for="pfGoal">Мета<select id="pfGoal">${GOALS.map(g => `<option ${g === p.goal ? "selected" : ""}>${esc(g)}</option>`).join("")}</select></label>
    <label class="f" for="pfMin">Хвилин на день<select id="pfMin">${[10,20,30,45,60].map(m => `<option value="${m}" ${m === p.minutes ? "selected" : ""}>${m} хв</option>`).join("")}</select></label>
    <div><button class="btn primary" type="submit">Зберегти профіль</button></div></form>
  <div class="card stack" style="gap:16px"><h3>Рівень і складність</h3>
    <div class="stack" style="gap:8px"><span class="small muted">Рівень англійської</span><div class="pills">${LEVELS.map(l => `<button class="pill" data-act="setLevel" data-arg="${l}" aria-pressed="${p.level === l}">${l}</button>`).join("")}</div></div>
    <div class="stack" style="gap:8px"><span class="small muted">Складність завдань і розмов з AI</span><div class="pills">${[["easier","Легше"],["normal","Звичайна"],["challenge","Складніше"]].map(([k, l]) => `<button class="pill" data-act="setDiff" data-arg="${k}" aria-pressed="${(p.difficulty || "normal") === k}">${l}</button>`).join("")}</div></div>
    <div><button class="btn" data-act="retest">Пройти тест рівня ще раз</button></div></div>
  <div class="card stack" style="gap:16px"><h3>Голос</h3>
    <div class="stack" style="gap:8px"><span class="small muted">Вимова AI-співрозмовника</span><div class="pills"><button class="pill" data-act="setVoice" data-arg="en-US" aria-pressed="${pr.voice === "en-US"}">Американська${us ? "" : " (немає на пристрої)"}</button><button class="pill" data-act="setVoice" data-arg="en-GB" aria-pressed="${pr.voice === "en-GB"}">Британська${gb ? "" : " (немає на пристрої)"}</button></div></div>
    <div class="stack" style="gap:8px"><span class="small muted">Швидкість мовлення</span><div class="pills">${[0.8, 0.9, 1, 1.1].map(s => `<button class="pill" data-act="setRate" data-arg="${s}" aria-pressed="${pr.rate === s}">${s}×</button>`).join("")}</div></div>
    <label class="row small" style="gap:8px"><input type="checkbox" id="prefTts" ${pr.tts ? "checked" : ""}> Автоматично озвучувати репліки в Speaking</label>
    <div><button class="btn sm" data-act="testVoice">${ic("speaker")}Перевірити голос</button></div>
    <p class="small muted">Розпізнавання мовлення: ${ENV.dict ? "доступне" : "недоступне в цьому браузері (працює в Chrome, Edge і Safari)"}.</p></div>
  <div class="card stack" style="gap:12px"><h3>Тема оформлення</h3><div class="pills">${[["system","Як у системі"],["light","Світла"],["dark","Темна"]].map(([k, l]) => `<button class="pill" data-act="setTheme" data-arg="${k}" aria-pressed="${pr.theme === k}">${l}</button>`).join("")}</div></div>
  ${ENV.user ? `<div class="card stack" style="gap:12px"><h3>Акаунт</h3><div class="small"><b style="color:var(--ink)">${esc(ENV.user.name)}</b><br><span class="muted">${esc(ENV.user.email)}</span></div><div class="row"><button class="btn" data-act="logout">Вийти з акаунта</button><button class="btn" data-act="askDeleteAccount" style="color:var(--bad)">Видалити акаунт</button></div></div>` : ""}
  <div class="card stack" style="gap:12px"><h3>Дані</h3><p class="small muted">${ENV.mode === "server" ? "Прогрес зберігається у вашому акаунті на сервері й доступний лише вам." : ENV.mode === "cloud" ? "Прогрес зберігається в приватному розділі вашого акаунта і доступний лише вам." : (ENV.standalone ? "Прогрес зберігається лише в цьому браузері. Завантажте резервну копію, щоб не втратити його або перенести на інший пристрій." : "Прогрес зберігається лише в цьому браузері. Відкрийте Speakwise в Claude, увійшовши в акаунт, щоб зберігати його в акаунті.")}</p>
    ${ENV.standalone ? `<div class="row"><button class="btn" data-act="exportData">Завантажити резервну копію</button><label class="btn" for="importFile">Відновити з копії</label><input type="file" id="importFile" accept="application/json,.json" hidden></div>` : ""}
    ${ENV.standalone && (HTTP_AI.needsCode || getCode()) ? `<form class="row" id="codeForm2" style="flex-wrap:nowrap"><input id="codeIn2" type="text" placeholder="Код доступу до AI" value="${esc(getCode())}" autocomplete="off"><button class="btn" type="submit">Зберегти код</button></form>` : ""}
    <div class="row"><button class="btn" data-act="askClearChat">Очистити історію чату</button><button class="btn" data-act="askReset" style="color:var(--bad)">${ic("trash")}Скинути весь прогрес</button></div></div>`;
}

/* ---------------- Спливаючі елементи ---------------- */
function toast(t) { const l = $("#layer"); const d = document.createElement("div"); d.className = "toast"; d.textContent = t; l.appendChild(d); setTimeout(() => d.remove(), 3200); }
function confirmBox(title, text, okLabel, onOk) {
  const l = $("#layer");
  l.insertAdjacentHTML("beforeend", `<div class="modal-bg" id="mbg"><div class="modal" role="dialog" aria-modal="true"><h3>${esc(title)}</h3><p class="muted">${esc(text)}</p><div class="row" style="justify-content:flex-end"><button class="btn" id="mNo">Скасувати</button><button class="btn primary" id="mOk">${esc(okLabel)}</button></div></div></div>`);
  const close = () => { const m = $("#mbg"); if (m) m.remove(); };
  $("#mNo").onclick = close; $("#mbg").onclick = e => { if (e.target.id === "mbg") close(); };
  $("#mOk").onclick = () => { close(); onOk(); };
  $("#mOk").focus();
}
let popEl = null;
function closePop() { if (popEl) { popEl.remove(); popEl = null; } }
function wordPop(word, anchor) {
  closePop();
  const r = READING.find(x => x.id === UI.rtext);
  const gl = r && r.gl[word];
  const inV = state.vocab.find(v => norm(v.w) === word);
  const rect = anchor.getBoundingClientRect();
  popEl = document.createElement("div"); popEl.className = "pop";
  popEl.innerHTML = `<div class="row between"><b style="color:var(--ink);font-size:1rem">${esc(word)}</b><button class="btn sm ghost" data-act="sayRaw" data-arg="${esc(word)}" aria-label="Вимова">${ic("speaker")}</button></div><div id="popBody">${gl ? esc(gl) : inV ? esc(inV.t) : aiReady() ? `<button class="btn sm" data-act="popAI" data-arg="${esc(word)}">${ic("spark")}Перекласти з AI</button>` : `<span class="muted small">Перекладу немає в глосарії. AI недоступний.</span>`}</div>${inV ? `<span class="chip good">У словнику</span>` : (gl ? `<button class="btn sm" data-act="popAdd" data-arg="${esc(word)}">${ic("plus")}До словника</button>` : "")}`;
  document.body.appendChild(popEl);
  const top = Math.min(window.innerHeight - popEl.offsetHeight - 12, rect.bottom + 8);
  popEl.style.top = Math.max(12, top) + "px";
  popEl.style.left = Math.max(16, Math.min(window.innerWidth - popEl.offsetWidth - 16, rect.left)) + "px";
}

/* ---------------- Дії ---------------- */
const ACT = {
  go: h => go(h),
  start: () => { if (ENV.auth && !ENV.user) { UI.authTab = "register"; UI.authErr = null; go("auth"); } else go(state.profile ? (state.profile.level ? "dashboard" : "test") : "start"); },
  login: () => { UI.authTab = "login"; UI.authErr = null; go("auth"); },
  authTab: t => { UI.authTab = t; UI.authErr = null; render(); },
  logout: async () => { try { await flushServer(); await fetch("/api/logout", { method: "POST", headers: { "content-type": "application/json" }, body: "{}" }); } catch {} ENV.user = null; ENV.mode = "local"; ENV.sample = null; state = mergeState(null); UI.reg = null; UI.test = null; applyTheme(); go("home"); toast("Ви вийшли з акаунта"); },
  askDeleteAccount: () => confirmBox("Видалити акаунт?", "Акаунт і весь прогрес буде назавжди видалено з сервера.", "Видалити", async () => { try { const r = await fetch("/api/delete", { method: "POST", headers: { "content-type": "application/json" }, body: "{}" }); if (!r.ok) throw 0; } catch { toast("Не вдалося видалити акаунт. Спробуйте ще раз."); return; } ENV.user = null; ENV.mode = "local"; ENV.sample = null; state = mergeState(null); applyTheme(); go("home"); toast("Акаунт видалено"); }),
  scroll: id => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: "smooth" }); },
  regGoal: g => { UI.reg.goal = g; keepName(() => render()); },
  regMin: m => { UI.reg.minutes = +m; keepName(() => render()); },
  regInt: g => { const a = UI.reg.interests; const i = a.indexOf(g); i > -1 ? a.splice(i, 1) : a.push(g); keepName(() => render()); },
  testAns: k => { const T = UI.test, q = T.order[T.i]; T.answers[T.i] = +k < 0 ? null : q.opts[+k]; T.i++; render(); },
  testAI: async () => {
    const r = UI.test.result; UI.testAI = "Аналізую…"; render();
    try { const res = await aiText(`A Ukrainian learner of English took an 18-question placement test (3 questions per CEFR level). Correct answers per level: ${JSON.stringify(r.per)}. Assigned level: ${r.level}. Goal: ${state.profile.goal}. Write 3-4 short sentences in Ukrainian: what the result means, the main area to focus on next, and one encouraging, practical tip. No markdown.`); UI.testAI = res.text; }
    catch (e) { UI.testAI = null; toast(aiErr(e)); }
    render();
  },
  finishTest: () => { UI.test = null; UI.testAI = null; go("dashboard"); },
  openTask: id => { const t = state.daily.tasks.find(x => x.id === id); if (!t) return; if (t.id === "grammar") { UI.gtopic = t.ref; UI.g = null; } if (t.id === "read") { UI.rtext = t.ref; UI.rd = null; } if (t.id === "review") UI.vtab = "review"; if (t.id === "speak") UI.speak = null; go(t.hash); },
  recsAI: async () => {
    UI.recsBusy = true; render();
    const summary = { level: state.profile.level, goal: state.profile.goal, minutesPerDay: state.profile.minutes, weakTopics: topWeak(5).map(topicName), grammarScores: Object.fromEntries(Object.entries(state.grammar).map(([k, v]) => [topicName(k), v.best])), wordsLearned: learnedCount(), wordsTotal: state.vocab.length, speakingSessions: state.stats.speaking, lastSpeakingErrors: (state.reports[state.reports.length - 1] || { errors: [] }).errors.map(e => e.wrong + " -> " + e.right), streakDays: streak(), accuracy: state.stats.answered ? Math.round(state.stats.correct / state.stats.answered * 100) : null };
    try { const res = await aiText(`You are an English teacher analysing a Ukrainian learner's progress data: ${JSON.stringify(summary)}. In Ukrainian, give 3 short, concrete, personalised recommendations as plain lines starting with "• ". Mention specific topics or habits. No markdown headings.`); state.recsAI = { text: res.text.trim(), date: today() }; save(); }
    catch (e) { toast(aiErr(e)); }
    UI.recsBusy = false; render();
  },
  planAI: async () => {
    UI.planBusy = true; render();
    const p = state.profile;
    const data = { level: p.level, goal: p.goal, interests: p.interests, minutesPerDay: p.minutes, difficulty: p.difficulty || "normal", placement: state.test, weakTopics: topWeak(5).map(topicName), grammarDone: Object.entries(state.grammar).map(([k, v]) => topicName(k) + ": " + v.best + "%"), wordsLearned: learnedCount(), speakingSessions: state.stats.speaking, readingDone: Object.keys(state.reading).length, listeningDone: Object.keys(state.listening).length };
    try {
      const r = await aiJSON(`Create a personalised 4-week English study plan for a Ukrainian learner. Data: ${JSON.stringify(data)}. The platform has: AI Teacher chat, Speaking role-plays, Vocabulary flashcards with spaced repetition, Grammar topics (${GRAMMAR.map(g => g.l + " " + g.t).join("; ")}), Reading, Listening. Prioritise speaking practice. Write all text in Ukrainian (English grammar terms are fine). Return JSON: {"summary": "2-3 sentences", "weeks": [{"title": "short", "goals": ["3-4 concrete goals"]}] (exactly 4), "tips": ["2-3 practical tips"]}`, { modelTier: "default" });
      state.plan.ai = { summary: String(r.summary || ""), weeks: Array.isArray(r.weeks) ? r.weeks.slice(0, 4) : [], tips: Array.isArray(r.tips) ? r.tips.slice(0, 4) : [], date: today(), level: p.level, gDone: grammarDone() };
      save();
    } catch (e) { toast(aiErr(e)); }
    UI.planBusy = false; render();
  },
  suggest: t => sendTeacher(t),
  askClear: () => confirmBox("Почати нову розмову?", "Поточна історія чату буде видалена. Помилки та прогрес залишаться.", "Почати нову", () => { state.teacher = []; save(); render(); }),
  addAIWord: arg => { const [mi, wi] = arg.split(":").map(Number); const p = parseAI(state.teacher[mi].content); const w = p.words[wi]; if (!w) return; state.vocab.push(newWord(w[0], w[2], w[1], w[3] || "", "AI Teacher")); xp(2); save(); toast("Додано до словника: " + w[0]); render(); },
  say: arg => { const [k, i] = arg.split(":"); if (k === "t") speak(parseAI(state.teacher[+i].content).body, state.prefs.voice); else speak(UI.speak.turns[+i].content, state.prefs.voice); },
  mic: (sel, el) => { if (sel === "#speakIn") micStart(sel, () => { const v = $("#speakIn").value.trim(); if (v) { UI.speak.lastVoice = true; $("#speakIn").value = ""; speakTurn(v); } }); else micStart(sel); },
  startScen: id => { const sc = SCENARIOS.find(s => s.id === id); UI.speak = { scenario: sc, turns: [], busy: false }; speakTurn(null); },
  endScen: () => endScen(),
  quitScen: () => { speechStop(); UI.speak = null; render(); },
  openReport: id => { const r = state.reports.find(x => x.id === id); if (r) { UI.speak = { report: r }; render(); } },
  addRepWord: k => { const w = UI.speak.report.words[+k]; if (!w) return; state.vocab.push(newWord(w.word, w.translation, w.ipa, w.example, "Speaking")); xp(2); save(); toast("Додано: " + w.word); render(); },
  vtab: t => { UI.vtab = t; if (t === "quiz") UI.vquiz = null; render(); },
  flip: () => { if (UI.rev && !UI.rev.done) { UI.rev.flip = !UI.rev.flip; const f = $("#flash"), g = $("#gradeBox"); if (f && g) { f.classList.toggle("flip", UI.rev.flip); g.outerHTML = gradeHTML(UI.rev.flip); } else render(); } },
  grade: g => grade(+g),
  revReset: () => { UI.rev = null; render(); },
  sayWord: id => { const w = state.vocab.find(x => x.id === id); if (w) speak(w.w, state.prefs.voice, 0.9); },
  sayRaw: w => speak(w, state.prefs.voice, 0.9),
  askDelWord: id => { const w = state.vocab.find(x => x.id === id); if (!w) return; confirmBox("Видалити слово?", `«${w.w}» буде видалено зі словника разом з історією повторень.`, "Видалити", () => { state.vocab = state.vocab.filter(x => x.id !== id); save(); render(); }); },
  aiFill: async () => {
    const w = $("#nwW").value.trim(); if (!w) { toast("Спершу введіть слово."); return; }
    UI.newWord = { w, t: $("#nwT").value, ipa: $("#nwI").value, ex: $("#nwE").value }; UI.fillBusy = true; render();
    try { const r = await aiJSON(`For the English word or phrase "${w}", for a Ukrainian learner at level ${state.profile.level}, return JSON {"translation": "Ukrainian translation, 1-3 words", "ipa": "British IPA in slashes", "example": "one natural example sentence"}.`); UI.newWord = { w, t: r.translation || "", ipa: r.ipa || "", ex: r.example || "" }; }
    catch (e) { toast(aiErr(e)); }
    UI.fillBusy = false; render();
  },
  vquizAns: k => { const Q = UI.vquiz, it = Q.items[Q.i]; it.ans = +k; const ok = it.opts[+k] === it.right; state.stats.answered++; const w = state.vocab.find(x => x.id === it.id); if (ok) { Q.ok++; state.stats.correct++; xp(2); } else if (w) { w.box = Math.max(0, w.box - 1); w.due = addDays(1); } markDayActive(); save(); render(); },
  vquizNext: () => { UI.vquiz.i++; render(); },
  vquizNew: () => { UI.vquiz = null; render(); },
  openTopic: id => { UI.gtopic = id; UI.g = null; render(); window.scrollTo(0, 0); },
  closeTopic: () => { UI.gtopic = null; render(); },
  retryTopic: () => { UI.g = null; render(); },
  topicAsk: id => { const g = GRAMMAR.find(x => x.id === id); go("teacher"); setTimeout(() => sendTeacher(`Поясни мені тему «${g.t}» простими словами українською, з прикладами, і дай одне коротке завдання.`), 50); },
  exAns: (arg, el) => { const [k, i] = arg.split(":"); answerEx(k, +i, el.dataset.v); },
  exAI: async key => {
    const G = UI.g, kind = key.slice(0, 2), i = +key.slice(2), x = G[kind][i], ans = G[kind === "pr" ? "prAns" : "tsAns"][i];
    const g = GRAMMAR.find(t => t.id === G.id);
    G.ai[key] = "Аналізую…"; render();
    try { const r = await aiText(`Grammar topic: ${g.t} (${g.l}). Exercise: "${x.q}". Learner answered: "${ans}". Correct answer: "${x.o ? x.o[0] : x.a[0]}". Explain in Ukrainian in 2-4 short sentences why the learner's answer is wrong and how to remember the rule. Give one more English example. No markdown.`); G.ai[key] = r.text.trim(); }
    catch (e) { delete G.ai[key]; toast(aiErr(e)); }
    render();
  },
  openText: id => { UI.rtext = id; UI.rd = null; render(); window.scrollTo(0, 0); },
  closeText: () => { UI.rtext = null; closePop(); render(); },
  word: (w, el) => wordPop(w, el),
  popAI: async w => {
    const b = $("#popBody"); if (b) b.textContent = "Перекладаю…";
    const r = READING.find(x => x.id === UI.rtext);
    try { const res = await aiJSON(`Translate the English word "${w}" as used in this text into Ukrainian. Text: "${r.text}". Return JSON {"translation": "1-3 Ukrainian words", "ipa": "IPA in slashes"}.`); UI.popWord = { w, t: res.translation, ipa: res.ipa, ex: (r.text.match(new RegExp("[^.]*\\b" + w.replace(/[^a-z'-]/gi, "") + "\\b[^.]*\\.", "i")) || [""])[0].trim() };
      if (popEl) { $("#popBody").textContent = res.translation + (res.ipa ? "  " + res.ipa : ""); popEl.insertAdjacentHTML("beforeend", `<button class="btn sm" data-act="popAddAI">${ic("plus")}До словника</button>`); } }
    catch (e) { if ($("#popBody")) $("#popBody").textContent = aiErr(e); }
  },
  popAdd: w => { const r = READING.find(x => x.id === UI.rtext); const ex = (r.text.match(new RegExp("[^.]*\\b" + w + "\\b[^.]*\\.", "i")) || [""])[0].trim(); state.vocab.push(newWord(w, r.gl[w], "", ex, "Reading")); save(); toast("Додано: " + w); closePop(); },
  popAddAI: () => { const p = UI.popWord; if (!p) return; state.vocab.push(newWord(p.w, p.t, p.ipa, p.ex, "Reading")); save(); toast("Додано: " + p.w); closePop(); },
  readAloud: id => { const r = READING.find(x => x.id === id); speak(r.text, state.prefs.voice); },
  readAns: (i, el) => { const R = UI.rd, r = READING.find(x => x.id === R.id); if (R.ans[i] != null) return; R.ans[i] = el.dataset.v; const ok = R.ans[i] === R.qs[i].o[0]; state.stats.answered++; if (ok) { state.stats.correct++; xp(3); }
    if (Object.keys(R.ans).length === R.qs.length) { R.done = true; const sc = R.qs.filter((q, k) => R.ans[k] === q.o[0]).length; state.reading[r.id] = { score: sc, date: today() }; xp(15); if (state.daily && state.daily.tasks.some(t => t.id === "read" && t.ref === r.id)) completeTask("read"); checkAch(); }
    markDayActive(); save(); render(); },
  openTrack: id => { UI.ltrack = id; UI.ls = null; render(); window.scrollTo(0, 0); },
  closeTrack: () => { speechStop(); UI.ltrack = null; render(); },
  playTrack: () => { const L = UI.ls, r = LISTENING.find(x => x.id === L.id); if (L.playing) { speechStop(); L.playing = false; render(); return; } const ok = speak(r.script, r.acc, L.rate * 0.95, () => { L.playing = false; if (UI.view === "listening" && UI.ls === L) render(); }); if (ok) { L.playing = true; L.plays++; render(); } },
  rate: s => { UI.ls.rate = +s; render(); },
  toggleScript: () => { UI.ls.show = !UI.ls.show; render(); },
  lisAns: (i, el) => { const L = UI.ls; if (L.ans[i] != null) return; L.ans[i] = el.dataset.v; state.stats.answered++; if (L.ans[i] === L.qs[i].o[0]) { state.stats.correct++; xp(3); }
    if (Object.keys(L.ans).length === L.qs.length) { const sc = L.qs.filter((q, k) => L.ans[k] === q.o[0]).length; state.listening[L.id] = { score: sc, date: today() }; xp(15); checkAch(); }
    markDayActive(); save(); render(); },
  miniAns: k => { const M = UI.mini, it = M.items[M.i]; it.ans = +k; const ok = it.opts[+k] === it.right; state.stats.answered++; if (ok) { M.ok++; state.stats.correct++; xp(2); } else if (it.topic) addWeak(it.topic, 1); markDayActive(); save(); render(); },
  miniNext: () => { UI.mini.i++; if (UI.mini.i >= UI.mini.items.length) { xp(10); checkAch(); save(); } render(); },
  miniNew: () => { UI.mini = null; render(); },
  setLevel: l => { state.profile.level = l; state.daily = null; ensureDaily(); save(); toast("Рівень змінено на " + l); render(); },
  setDiff: d => { state.profile.difficulty = d; save(); render(); },
  retest: () => { UI.test = null; UI.testAI = null; go("test"); },
  setVoice: v => { state.prefs.voice = v; save(); render(); },
  setRate: r => { state.prefs.rate = +r; save(); render(); },
  testVoice: () => speak("Hello! This is how I will sound during our conversations.", state.prefs.voice),
  setTheme: t => { state.prefs.theme = t; applyTheme(); save(); render(); },
  exportData: () => {
    const blob = new Blob([JSON.stringify(state, null, 1)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "speakwise-backup-" + today() + ".json";
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  },
  askClearChat: () => confirmBox("Очистити історію чату?", "Повідомлення з AI-викладачем буде видалено.", "Очистити", () => { state.teacher = []; save(); toast("Історію очищено"); }),
  askReset: () => confirmBox("Скинути весь прогрес?", "Профіль, слова, результати й досягнення буде видалено без можливості відновлення.", "Скинути", () => { state = defaultState(); UI.reg = null; UI.test = null; save(); writeLocal(); applyTheme(); go("home"); })
};
function keepName(fn) { const n = $("#regName") ? $("#regName").value : ""; fn(); const el = $("#regName"); if (el) el.value = n; }

document.addEventListener("click", e => {
  const t = e.target.closest("[data-act]");
  if (!t) { if (popEl && !e.target.closest(".pop")) closePop(); return; }
  if (t.tagName === "A") return;
  if (t.disabled) return;
  e.preventDefault();
  const f = ACT[t.dataset.act]; if (f) f(t.dataset.arg, t, e);
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closePop(); const m = $("#mbg"); if (m) m.remove(); }
  if (e.target.matches && e.target.matches(".wd") && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); wordPop(e.target.dataset.arg, e.target); }
  if (UI.view === "vocab" && (UI.vtab || "review") === "review" && UI.rev && !e.target.matches("input,textarea")) {
    if (e.key === " ") { e.preventDefault(); ACT.flip(); }
    if (UI.rev.flip && ["1","2","3"].includes(e.key)) grade(+e.key - 1);
  }
  if (e.target.id === "teacherIn" && e.key === "Enter" && !e.shiftKey) { e.preventDefault(); const v = e.target.value; e.target.value = ""; sendTeacher(v); }
  if (e.target.id === "speakIn" && e.key === "Enter" && !e.shiftKey) { e.preventDefault(); const v = e.target.value.trim(); if (v && !UI.speak.busy) { e.target.value = ""; speakTurn(v); } }
});
document.addEventListener("input", e => {
  if (e.target.id === "vsearch") { UI.vq = e.target.value; const pos = e.target.selectionStart; render(); const s = $("#vsearch"); if (s) { s.focus(); s.setSelectionRange(pos, pos); } }
  if (e.target.tagName === "TEXTAREA") { e.target.style.height = "auto"; e.target.style.height = Math.min(160, e.target.scrollHeight) + "px"; }
});
document.addEventListener("change", e => {
  if (e.target.id === "importFile" && e.target.files[0]) {
    const fr = new FileReader();
    fr.onload = () => {
      let data; try { data = JSON.parse(fr.result); } catch { toast("Файл не схожий на резервну копію Speakwise."); return; }
      if (!data || data.v !== 1 || !data.stats) { toast("Файл не схожий на резервну копію Speakwise."); return; }
      confirmBox("Відновити прогрес з копії?", "Поточний прогрес у цьому браузері буде замінено даними з файлу.", "Відновити", () => { state = mergeState(data); save(); applyTheme(); toast("Прогрес відновлено"); go(state.profile && state.profile.level ? "dashboard" : "home"); });
    };
    fr.readAsText(e.target.files[0]); e.target.value = "";
  }
  if (e.target.id === "ttsToggle" || e.target.id === "prefTts") { state.prefs.tts = e.target.checked; if (!e.target.checked) speechStop(); save(); }
});
document.addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target;
  if (f.id === "authForm") { submitAuth(); return; }
  if (f.id === "regForm") {
    const name = $("#regName").value.trim(); if (!name) { toast("Введіть ім'я."); return; }
    state.profile = { name, goal: UI.reg.goal, minutes: UI.reg.minutes, interests: UI.reg.interests.slice(), level: null, difficulty: "normal", created: today() };
    markDayActive(); save(); UI.test = null; go("test");
  }
  if (f.id === "teacherForm") { const v = $("#teacherIn").value; $("#teacherIn").value = ""; sendTeacher(v); }
  if (f.id === "speakForm") { const v = $("#speakIn").value.trim(); if (v && !UI.speak.busy) { $("#speakIn").value = ""; speakTurn(v); } }
  if (f.id === "customScen") { const t = $("#customTopic").value.trim(); if (!t) return; UI.speak = { scenario: { id: "custom", cat: "Своя тема", t, role: "a friendly English-speaking conversation partner", goal: t }, turns: [], busy: false }; speakTurn(null); }
  if (f.id === "addWordForm") {
    const w = $("#nwW").value.trim(), t = $("#nwT").value.trim();
    if (!w || !t) { toast("Заповніть слово і переклад."); return; }
    if (state.vocab.some(v => norm(v.w) === norm(w))) { toast("Це слово вже є у словнику."); return; }
    state.vocab.push(newWord(w, t, $("#nwI").value.trim(), $("#nwE").value.trim(), "Власне")); UI.newWord = null; xp(2); save(); toast("Додано: " + w); render();
  }
  if (f.classList.contains("gapForm")) { const [k, i] = f.dataset.k.split(":"); const v = f.querySelector("input").value.trim(); if (!v) return; answerEx(k, +i, v); }
  if (f.id === "codeForm" || f.id === "codeForm2") {
    const c = (f.querySelector("input").value || "").trim(); setCode(c);
    initHttpAI().then(s => { ENV.sample = s; toast(s ? "AI підключено" : HTTP_AI.needsCode ? "Код невірний" : "AI недоступний"); render(); });
  }
  if (f.id === "profileForm") { const p = state.profile; p.name = $("#pfName").value.trim() || p.name; p.goal = $("#pfGoal").value; p.minutes = +$("#pfMin").value; save(); toast("Профіль збережено"); render(); }
});

boot();
