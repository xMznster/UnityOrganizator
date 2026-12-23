// Falter – schickt die Erinnerungen als Web-Push. Läuft in GitHub Actions, ohne Abhängigkeiten.
// Verschlüsselung nach RFC 8291 (aes128gcm), Anmeldung nach RFC 8292 (VAPID). Gibt niemals Schlüssel oder Adressen aus.
import crypto from "node:crypto";
import { pathToFileURL } from "node:url";

const un = (s) => Buffer.from(s, "base64url"), b64 = (b) => Buffer.from(b).toString("base64url");
const hkdf = (ikm, salt, info, n) => Buffer.from(crypto.hkdfSync("sha256", ikm, salt, info, n));

/** Verschlüsselt einen kurzen Text für ein Gerät. salt und priv nur für Tests. */
export function encrypt(text, p256dh, auth, { salt = crypto.randomBytes(16), priv } = {}) {
  const ec = crypto.createECDH("prime256v1"); priv ? ec.setPrivateKey(priv) : ec.generateKeys();
  const pub = ec.getPublicKey(), ua = un(p256dh);
  const ikm = hkdf(ec.computeSecret(ua), un(auth), Buffer.concat([Buffer.from("WebPush: info\0"), ua, pub]), 32);
  const key = hkdf(ikm, salt, Buffer.from("Content-Encoding: aes128gcm\0"), 16), nonce = hkdf(ikm, salt, Buffer.from("Content-Encoding: nonce\0"), 12);
  const c = crypto.createCipheriv("aes-128-gcm", key, nonce), body = Buffer.concat([c.update(Buffer.concat([Buffer.from(text), Buffer.from([2])])), c.final(), c.getAuthTag()]);
  const head = Buffer.alloc(5); head.writeUInt32BE(4096, 0); head[4] = pub.length;
  return Buffer.concat([salt, head, pub, body]);
}

/** Anmeldung beim Push-Dienst mit dem Schlüsselpaar aus der App. */
export function vapid(endpoint, keys, subject, now = Date.now()) {
  const p = un(keys.pub), jwk = { kty: "EC", crv: "P-256", x: b64(p.subarray(1, 33)), y: b64(p.subarray(33, 65)), d: keys.priv };
  const body = [{ typ: "JWT", alg: "ES256" }, { aud: new URL(endpoint).origin, exp: Math.floor(now / 1000) + 12 * 3600, sub: subject }].map((o) => b64(JSON.stringify(o))).join(".");
  const sig = crypto.sign("sha256", Buffer.from(body), { key: crypto.createPrivateKey({ key: jwk, format: "jwk" }), dsaEncoding: "ieee-p1363" });
  return `vapid t=${body}.${b64(sig)}, k=${keys.pub}`;
}

/** Welche der Uhrzeiten (Ortszeit) liegen im Zeitraum [von, bis)? Höchstens drei Stunden zurück, damit nichts Altes kommt. */
export function due(times, tz, from, to) {
  const f = new Intl.DateTimeFormat("de-DE", { timeZone: tz, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }), hit = new Set();
  for (let t = Math.ceil(Math.max(from, to - 3 * 36e5) / 6e4) * 6e4; t < to; t += 6e4) { const s = f.format(t); if (times.includes(s)) hit.add(s); }
  return [...hit];
}

/** Prüft den Text aus dem Secret. */
export function config(raw) {
  let c; try { c = JSON.parse(raw); } catch { throw new Error("FALTER_PUSH ist unvollständig. Kopiere den Text in der App noch einmal."); }
  if (c?.v !== 1 || !/^https:\/\//.test(c.sub?.endpoint || "") || !c.sub.p256dh || !c.sub.auth || !c.vapid?.pub || !c.vapid.priv || !Array.isArray(c.times)) throw new Error("FALTER_PUSH passt nicht. Kopiere den Text in der App noch einmal.");
  return c;
}

async function main(env) {
  if (!env.FALTER_PUSH) return console.log("Kein Secret FALTER_PUSH hinterlegt, nichts zu tun.");
  const c = config(env.FALTER_PUSH), manual = env.GITHUB_EVENT_NAME === "workflow_dispatch";
  if (!manual) {
    const api = async (p) => { const r = await fetch(`${env.GITHUB_API_URL}/repos/${env.GITHUB_REPOSITORY}/actions/${p}`, { headers: { authorization: `Bearer ${env.GITHUB_TOKEN}`, accept: "application/vnd.github+json" } }); if (!r.ok) throw new Error(`GitHub antwortet mit ${r.status}.`); return r.json(); };
    // Zeitraum: vom Start des letzten geglückten Laufs bis zum Start dieses Laufs, damit keine Zeit doppelt oder gar nicht zählt.
    const me = await api(`runs/${env.GITHUB_RUN_ID}`), old = await api(`workflows/${me.workflow_id}/runs?event=schedule&status=success&per_page=5`);
    const to = Date.parse(me.created_at), last = old.workflow_runs.map((r) => Date.parse(r.created_at)).filter((t) => t < to).sort((a, b) => b - a)[0] ?? to - 20 * 6e4;
    const hit = due(c.times, c.tz, last, to); if (!hit.length) return console.log("Gerade ist keine Erinnerung fällig."); console.log(`Fällig: ${hit.join(", ")}`);
  }
  const [owner, repo] = env.GITHUB_REPOSITORY.split("/");
  const r = await fetch(c.sub.endpoint, { method: "POST", headers: { authorization: vapid(c.sub.endpoint, c.vapid, `https://${owner.toLowerCase()}.github.io/${repo}/falter/`), "content-encoding": "aes128gcm", "content-type": "application/octet-stream", ttl: "10800", urgency: "high", topic: "falter" }, body: encrypt("{}", c.sub.p256dh, c.sub.auth) });
  if (r.status === 404 || r.status === 410) throw new Error("Die Anmeldung ist abgelaufen. Erzeuge den Text in der App neu und ersetze das Secret.");
  if (!r.ok) throw new Error(`Der Push-Dienst antwortet mit ${r.status}.`);
  console.log("Nachricht verschickt.");
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main(process.env).catch((e) => { console.error(`::error::${e.message}`); process.exit(1); });
