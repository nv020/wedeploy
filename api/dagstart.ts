import type { VercelRequest, VercelResponse } from "@vercel/node";
import { createPublicKey, verify } from "node:crypto";

type Item = { text: string; url?: string };
type Section = { title: string; items: Item[] };
type Report = { mode: "test" } | { mode: "daily"; date: string; sections: Section[] };

const FROM = "Wedeploy Dagstart <dagstart@wedeploy.nl>";
const MAX_BYTES = 48_000;
const dateParts = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/Amsterdam", year: "numeric", month: "2-digit",
  day: "2-digit", hour: "2-digit", hourCycle: "h23",
});

function localTime(now: Date) {
  const values = Object.fromEntries(dateParts.formatToParts(now).map(p => [p.type, p.value]));
  return { date: `${values.year}-${values.month}-${values.day}`, hour: Number(values.hour) };
}

function publicKey(value: string) {
  try {
    if (!/^[A-Za-z0-9+/]{59}=$/.test(value)) return null;
    const key = createPublicKey({ key: Buffer.from(value, "base64"), format: "der", type: "spki" });
    return key.asymmetricKeyType === "ed25519" ? key : null;
  } catch { return null; }
}
function authorized(headers: VercelRequest["headers"], key: NonNullable<ReturnType<typeof publicKey>>, serialized: string, now: Date) {
  const timestamp = headers["x-dagstart-signed-at"];
  const signature = headers["x-dagstart-signature"];
  if (typeof timestamp !== "string" || !/^\d{10}$/.test(timestamp) || typeof signature !== "string" || !/^[A-Za-z0-9+/]{86}==$/.test(signature)) return false;
  const time = new Date(Number(timestamp) * 1000);
  if (Math.abs(now.getTime() - time.getTime()) > 300_000 || localTime(time).date !== localTime(now).date) return false;
  try { return verify(null, Buffer.from(`wedeploy-dagstart/v2\n${timestamp}\n${serialized}`, "utf8"), key, Buffer.from(signature, "base64")); }
  catch { return false; }
}
function object(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function exactKeys(value: Record<string, unknown>, keys: string[]) {
  return Object.keys(value).every(key => keys.includes(key));
}
function validText(value: unknown, max: number): value is string {
  return typeof value === "string" && value.trim().length > 0 && value.length <= max;
}
function safeUrl(value: unknown): value is string {
  if (!validText(value, 2048)) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch { return false; }
}

function parseReport(body: unknown): Report | null {
  let payload: unknown;
  try {
    const serialized = typeof body === "string" ? body : JSON.stringify(body);
    if (!serialized || Buffer.byteLength(serialized, "utf8") > MAX_BYTES) return null;
    payload = JSON.parse(serialized);
  } catch { return null; }
  if (!object(payload)) return null;
  if (payload.mode === "test" && exactKeys(payload, ["mode"])) return { mode: "test" };
  if (payload.mode !== "daily" || !exactKeys(payload, ["mode", "date", "sections"]) ||
      typeof payload.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(payload.date) ||
      !Array.isArray(payload.sections) || payload.sections.length < 1 || payload.sections.length > 8) return null;
  const sections: Section[] = [];
  let total = 0;
  for (const section of payload.sections) {
    if (!object(section) || !exactKeys(section, ["title", "items"]) || !validText(section.title, 100) ||
        !Array.isArray(section.items) || section.items.length < 1 || section.items.length > 8) return null;
    const items: Item[] = [];
    for (const item of section.items) {
      if (!object(item) || !exactKeys(item, ["text", "url"]) || !validText(item.text, 1200) ||
          (item.url !== undefined && !safeUrl(item.url)) || ++total > 30) return null;
      items.push({ text: item.text, ...(typeof item.url === "string" ? { url: item.url } : {}) });
    }
    sections.push({ title: section.title, items });
  }
  return { mode: "daily", date: payload.date, sections };
}

const escape = (s: string) => s.replace(/[&<>"']/g, c => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[c] ?? c));
const formatted = (s: string) => escape(s).replace(/\r?\n/g, "<br/>");

function render(date: string, sections: Section[], isTest: boolean) {
  const subject = isTest ? "TEST | Wedeploy Dagstart – HTML-opmaak" : `Wedeploy | Dagstart | ${date.split("-").reverse().join("-")}`;
  const label = isTest ? "Dit is alleen een opmaaktest; geen echte dagrapportage." : "Jouw dagelijkse overzicht. Belangrijkste zaken eerst.";
  const text = [subject, label, ...sections.flatMap(s => [s.title, ...s.items.map(i => "• " + i.text + (i.url ? "\n" + i.url : ""))])].join("\n\n");
  const blocks = sections.map((s, index) => `<tr><td style="padding:${index === 0 ? 20 : 16}px 22px;background-color:${index === 0 ? "#edf2f7" : "#ffffff"};border-bottom:1px solid #e1e6ec;"><h2 style="margin:0 0 12px;color:#182b43;font-size:17px;">${escape(s.title)}</h2><ul style="padding:0 0 0 20px;margin:0;color:#26364b;font-size:14px;line-height:1.55;">${s.items.map(i => `<li style="margin:0 0 8px;">${formatted(i.text)}${i.url ? ` <a href="${escape(i.url)}" style="color:#275b86;">Bekijk bron</a>` : ""}</li>`).join("")}</ul></td></tr>`).join("");
  const html = `<!DOCTYPE html><html lang="nl"><body style="margin:0;background:#f0f3f6;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#f0f3f6" style="font-family:Arial,sans-serif;"><tr><td align="center" style="padding:24px 12px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:#ffffff;border:1px solid #dfe5ec;"><tr><td bgcolor="#182b43" style="padding:22px; color:#ffffff;"><p style="font-size:12px;letter-spacing:1.5px;margin:0;color:#d4deeb;">WEDEPLOY${isTest ? " · TEST" : ""}</p><h1 style="font-size:27px;margin:8px 0 4px;color:#ffffff;">Dagstart</h1><p style="margin:0;color:#d4deeb;">${escape(date.split("-").reverse().join("-"))}</p></td></tr><tr><td style="padding:18px 22px;font-size:14px;color:#42546b;">${escape(label)}</td></tr>${blocks}<tr><td bgcolor="#e6ebf0" style="padding:14px 22px;color:#536579;font-size:12px;">WeDeploy Intelligence · ${isTest ? "Opmaaktest" : "Dagelijks overzicht"}</td></tr></table></td></tr></table></body></html>`;
  return { subject, text, html };
}

export function createDagstartHandler(deps = {
  env: process.env, now: () => new Date(), fetch: globalThis.fetch,
}) {
  return async function handler(req: VercelRequest, res: VercelResponse) {
    res.setHeader("Cache-Control", "no-store");
    if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).json({ error: "method_not_allowed" }); }
    const verificationKey = publicKey(deps.env.DAGSTART_PUBLIC_KEY ?? "");
    // Disabled by default; never authorize using the form's Resend key.
    if (!verificationKey) return res.status(503).json({ error: "dagstart_not_configured" });
    const contentType = req.headers["content-type"];
    if (typeof contentType !== "string" || contentType.split(";")[0].trim().toLowerCase() !== "application/json")
      return res.status(415).json({ error: "json_required" });
    let serialized: string;
    try { serialized = typeof req.body === "string" ? req.body : JSON.stringify(req.body); }
    catch { return res.status(400).json({ error: "invalid_report" }); }
    if (!serialized || Buffer.byteLength(serialized, "utf8") > MAX_BYTES) return res.status(400).json({ error: "invalid_report" });
    const now = deps.now();
    if (!authorized(req.headers, verificationKey, serialized, now)) return res.status(401).json({ error: "unauthorized" });
    const report = parseReport(serialized);
    if (!report) return res.status(400).json({ error: "invalid_report" });
    const { date, hour } = localTime(now);
    if (report.mode === "daily") {
      if (deps.env.DAGSTART_DAILY_ENABLED !== "true") return res.status(503).json({ error: "daily_disabled" });
      // For each Amsterdam date all attempts happen within the provider's 24-hour
      // deduplication period, even on DST days. Never backfill.
      if (report.date !== date || hour < 7 || hour >= 13) return res.status(409).json({ error: "outside_daily_window" });
    }
    const apiKey = deps.env.RESEND_API_KEY_WEDEPLOY;
    if (!apiKey) return res.status(503).json({ error: "resend_not_configured" });
    const recipient = deps.env.DAGSTART_RECIPIENT;
    if (!recipient || !/^[a-z0-9._%+-]+@wedeploy\.nl$/i.test(recipient))
      return res.status(503).json({ error: "recipient_not_configured" });
    const isTest = report.mode === "test";
    const sections: Section[] = isTest ? [
      { title: "Belangrijkste punten", items: [{ text: "Controle van de achtergrond, koppen en kleurvlakken." }, { text: "Controle van de weergave op mobiel en desktop." }] },
      { title: "Acties en opvolging", items: [{ text: "Geen actiepunten voor deze test." }] },
    ] : report.sections;
    const mail = { from: FROM, to: [recipient], ...render(date, sections, isTest) };
    // Test and daily keys differ. A changed payload for the same key is rejected by Resend.
    const key = `wedeploy-dagstart/${isTest ? "test" : "daily"}/${date}`;
    try {
      const response = await deps.fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json", "Idempotency-Key": key },
        body: JSON.stringify(mail), signal: AbortSignal.timeout(15_000),
      });
      if (!response.ok) return res.status(response.status === 409 ? 409 : 502).json({ error: "resend_rejected", providerStatus: response.status });
      const result: unknown = await response.json();
      if (!object(result) || !validText(result.id, 128)) return res.status(502).json({ error: "acceptance_unknown" });
      return res.status(200).json({ status: "accepted", mode: report.mode, date, messageId: result.id });
    } catch { return res.status(502).json({ error: "acceptance_unknown" }); }
  };
}

export default createDagstartHandler();
