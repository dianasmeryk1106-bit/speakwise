// Speakwise: сайт + акаунти + проксі до Claude API. Без залежностей, Node 18+.
const http = require("http"), fs = require("fs"), path = require("path"), crypto = require("crypto");
const PORT = process.env.PORT || 3000;
const KEY = process.env.ANTHROPIC_API_KEY || "";
const MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-5-5";
const LIMIT = +(process.env.RATE_LIMIT_PER_HOUR || 60);   // AI-запитів на користувача за годину
const MAX_USERS = +(process.env.MAX_USERS || 5000);
const DATA = process.env.DATA_DIR || path.join(__dirname, "data");
const ROOT = path.join(__dirname, "public");
fs.mkdirSync(DATA, { recursive: true });
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon" };

/* ---- сховище користувачів (JSON-файл; для великого трафіку замініть на БД) ---- */
const UF = path.join(DATA, "users.json");
let users = {}; try { users = JSON.parse(fs.readFileSync(UF, "utf8")); } catch {}
const byEmail = new Map(Object.values(users).map(u => [u.email, u.id]));
let writing = Promise.resolve();
function persist() { writing = writing.then(() => fs.promises.writeFile(UF + ".tmp", JSON.stringify(users)).then(() => fs.promises.rename(UF + ".tmp", UF))).catch(e => console.error("persist", e)); return writing; }
let SECRET = process.env.SESSION_SECRET;
if (!SECRET) { const sf = path.join(DATA, "secret"); try { SECRET = fs.readFileSync(sf, "utf8"); } catch { SECRET = crypto.randomBytes(32).toString("hex"); fs.writeFileSync(sf, SECRET, { mode: 0o600 }); } }
const scrypt = (pw, salt) => new Promise((res, rej) => crypto.scrypt(pw, salt, 64, (e, k) => e ? rej(e) : res(k.toString("hex"))));
const b64 = b => Buffer.from(b).toString("base64url");
const mac = s => crypto.createHmac("sha256", SECRET).update(s).digest("base64url");
const sign = uid => { const p = uid + "." + (Date.now() + 30 * 864e5); return p + "." + mac(p); };
function userFrom(req) {
  const m = (req.headers.cookie || "").match(/(?:^|;\s*)sw=([^;]+)/); if (!m) return null;
  const [uid, exp, sig] = m[1].split("."); if (!sig) return null;
  const good = mac(uid + "." + exp), a = Buffer.from(sig), b = Buffer.from(good);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b) || +exp < Date.now()) return null;
  return users[uid] || null;
}
function setCookie(req, res, val, maxAge) {
  const secure = req.headers["x-forwarded-proto"] === "https" || req.socket.encrypted;
  res.setHeader("set-cookie", `sw=${val}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${maxAge}${secure ? "; Secure" : ""}`);
}

/* ---- ліміти ---- */
const buckets = new Map();
function hit(key, max, windowMs) { const t = Date.now() - windowMs, a = (buckets.get(key) || []).filter(x => x > t); if (a.length >= max) { buckets.set(key, a); return true; } a.push(Date.now()); buckets.set(key, a); return false; }
setInterval(() => { const t = Date.now() - 36e5; for (const [k, v] of buckets) { const a = v.filter(x => x > t); a.length ? buckets.set(k, a) : buckets.delete(k); } }, 6e5).unref();
const ipOf = r => (r.headers["x-forwarded-for"] || "").split(",")[0].trim() || r.socket.remoteAddress;

const send = (res, s, obj) => { res.writeHead(s, { "content-type": "application/json", "cache-control": "no-store" }); res.end(JSON.stringify(obj)); };
async function readBody(req, max) { let b = ""; for await (const c of req) { b += c; if (b.length > max) throw Object.assign(new Error("big"), { big: true }); } return b; }
const pub = u => ({ id: u.id, name: u.name, email: u.email });
const isJson = r => /application\/json/.test(r.headers["content-type"] || "");

async function handleAuth(req, res, route) {
  if (route === "me" && req.method === "GET") { const u = userFrom(req); return send(res, 200, { auth: true, user: u ? pub(u) : null, state: u ? u.state || null : null }); }
  if (req.method !== "POST" && !(route === "state" && req.method === "PUT")) return send(res, 405, { error: "method" });
  if (!isJson(req)) return send(res, 415, { error: "type" });
  if (route === "logout") { setCookie(req, res, "", 0); return send(res, 200, { ok: true }); }
  if (route === "state") {
    const u = userFrom(req); if (!u) return send(res, 401, { error: "auth" });
    let j; try { j = JSON.parse(await readBody(req, 500000)); } catch (e) { return send(res, e.big ? 413 : 400, { error: "body" }); }
    if (!j || typeof j.state !== "object" || !j.state) return send(res, 400, { error: "state" });
    u.state = j.state; u.updated = Date.now(); persist(); return send(res, 200, { ok: true });
  }
  if (route === "register" || route === "login") {
    if (hit("auth:" + ipOf(req), 15, 15 * 60e3)) return send(res, 429, { error: "rate" });
    let j; try { j = JSON.parse(await readBody(req, 5000)); } catch { return send(res, 400, { error: "body" }); }
    const email = String(j.email || "").trim().toLowerCase(), pw = String(j.password || "");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 120) return send(res, 400, { error: "email" });
    if (route === "register") {
      const name = String(j.name || "").trim().slice(0, 40);
      if (pw.length < 8 || pw.length > 128) return send(res, 400, { error: "weak" });
      if (!name) return send(res, 400, { error: "name" });
      if (byEmail.has(email)) return send(res, 409, { error: "exists" });
      if (Object.keys(users).length >= MAX_USERS) return send(res, 503, { error: "full" });
      const salt = crypto.randomBytes(16).toString("hex"), id = crypto.randomBytes(9).toString("hex");
      users[id] = { id, email, name, salt, hash: await scrypt(pw, salt), created: Date.now(), state: null };
      byEmail.set(email, id); persist();
      setCookie(req, res, sign(id), 2592000); return send(res, 200, { user: pub(users[id]), state: null });
    }
    const u = users[byEmail.get(email)];
    const got = await scrypt(pw, u ? u.salt : "0".repeat(32));
    if (!u || !crypto.timingSafeEqual(Buffer.from(got), Buffer.from(u.hash))) return send(res, 401, { error: "bad" });
    setCookie(req, res, sign(u.id), 2592000); return send(res, 200, { user: pub(u), state: u.state || null });
  }
  if (route === "delete") {
    const u = userFrom(req); if (!u) return send(res, 401, { error: "auth" });
    delete users[u.id]; byEmail.delete(u.email); persist(); setCookie(req, res, "", 0); return send(res, 200, { ok: true });
  }
  return send(res, 404, { error: "route" });
}

async function handleAI(req, res) {
  const u = userFrom(req);
  if (req.method === "GET") return send(res, 200, { ok: !!KEY && !!u, needsCode: false, codeOk: true });
  if (req.method !== "POST") return send(res, 405, { error: "method" });
  if (!KEY) return send(res, 503, { error: "no_key" });
  if (!u) return send(res, 401, { error: "auth" });
  if (hit("ai:" + u.id, LIMIT, 36e5)) return send(res, 429, { error: "rate" });
  let j; try { j = JSON.parse(await readBody(req, 60000)); } catch (e) { return send(res, e.big ? 413 : 400, { error: "body" }); }
  const msgs = Array.isArray(j.messages) ? j.messages.slice(-20).map(m => ({ role: m.role === "assistant" ? "assistant" : "user", content: String(m.content || "").slice(0, 12000) })) : [];
  if (!msgs.length || msgs[0].role !== "user" || msgs[msgs.length - 1].role !== "user") return send(res, 400, { error: "messages" });
  const up = await fetch(process.env.ANTHROPIC_API_URL || "https://api.anthropic.com/v1/messages", {
    method: "POST", headers: { "content-type": "application/json", "x-api-key": KEY, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model: MODEL, max_tokens: j.json ? 2000 : 700, stream: true, messages: msgs })
  }).catch(() => null);
  if (!up || !up.ok) { if (up) console.error("Anthropic", up.status, (await up.text()).slice(0, 300)); return send(res, 502, { error: "upstream" }); }
  res.writeHead(200, { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", "x-accel-buffering": "no" });
  const dec = new TextDecoder(); let buf = "";
  try {
    for await (const chunk of up.body) {
      buf += dec.decode(chunk, { stream: true });
      let i; while ((i = buf.indexOf("\n")) >= 0) {
        const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
        if (!line.startsWith("data:")) continue;
        try { const e = JSON.parse(line.slice(5)); if (e.type === "content_block_delta" && e.delta && e.delta.text) res.write(e.delta.text); } catch {}
      }
    }
  } catch (e) { console.error("stream", e.message); }
  res.end();
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  const fail = e => { console.error(e); if (!res.headersSent) send(res, 500, { error: "server" }); else res.end(); };
  if (url.pathname === "/api/ai") return handleAI(req, res).catch(fail);
  if (url.pathname.startsWith("/api/")) return handleAuth(req, res, url.pathname.slice(5)).catch(fail);
  let p = path.normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[\/\\])+/, "");
  if (p.endsWith("/") || p === ".") p = "index.html";
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (err, data) => {
    if (err) { res.writeHead(404, { "content-type": "text/plain" }); return res.end("Not found"); }
    res.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream", "x-content-type-options": "nosniff", "referrer-policy": "same-origin", "permissions-policy": "microphone=(self)" });
    res.end(data);
  });
}).listen(PORT, () => console.log(`Speakwise: http://localhost:${PORT}  AI: ${KEY ? "увімкнено (" + MODEL + ")" : "вимкнено, немає ANTHROPIC_API_KEY"}  Дані: ${DATA}`));
