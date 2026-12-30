import type { VercelRequest, VercelResponse } from "@vercel/node";
import { renderContactEmail, BRAND_LOGO } from "../shared/contact-email";
import { renderContactEmail as renderWerecruitEmail, BRAND_LOGO as WERECRUIT_LOGO } from "../shared/werecruit-contact-email";
import formidable, { type File } from "formidable";
import { readFile, rm } from "node:fs/promises";
import { basename, extname } from "node:path";
import { randomUUID } from "node:crypto";
import { TALENTPOOL_RETENTION_MONTHS, PRIVACY_POLICY_URL, talentpoolExpiry, talentpoolPolicy } from "../shared/talentpool-consent";

export const config = { api: { bodyParser: false } };

// Leave room for multipart fields below Vercel's request body limit.
const MAX_CV_BYTES = 3 * 1024 * 1024;
const MIME_TYPES: Record<string, string> = {
  ".pdf": "application/pdf",
  ".doc": "application/msword",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

function candidatePreferenceLines(fields: Record<string, string[] | undefined>) {
  const get = (name: string) => (fields[name]?.[0] ?? "").trim();
  const numeric = (name: string, max: number, step: number) => {
    const raw = get(name);
    if (!/^\d+(?:\.\d{1,2})?$/.test(raw)) return null;
    const value = Number(raw);
    return value >= 1 && value <= max && Math.abs(value / step - Math.round(value / step)) < 1e-8 ? value : null;
  };
  const lines: string[] = [];
  const engagement = get("candidateEngagement");
  if (engagement === "permanent") lines.push("Type werk: Loondienst (vast of detachering)");
  if (engagement === "freelance") lines.push("Type werk: Zzp-opdracht");
  if (engagement === "both") lines.push("Type werk: Loondienst of zzp");
  const availability = get("candidateAvailability");
  if (availability === "now") lines.push("Beschikbaarheid: Per direct");
  if (availability === "discuss") lines.push("Beschikbaarheid: In overleg");
  if (availability === "date") {
    const date = get("candidateStartDate");
    const parsed = /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(date) : null;
    lines.push(parsed && Number.isFinite(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === date
      ? `Beschikbaar vanaf: ${date}` : "Beschikbaarheid: Datum niet ingevuld");
  }
  const hours = numeric("candidateHours", 80, 0.5);
  if (hours !== null) lines.push(`Gewenste uren per week: ${hours}`);
  const selected = new Set((fields.candidateWorkplace ?? []).map(value => value.trim()));
  const workplaces = ([["onsite", "Op locatie"], ["hybrid", "Hybride"], ["remote", "Volledig remote"]] as const)
    .filter(([key]) => selected.has(key)).map(([, label]) => label);
  if (workplaces.length) lines.push(`Werkvorm: ${workplaces.join(", ")}`);
  if (engagement === "permanent" || engagement === "both") {
    const salary = numeric("candidateSalary", 999999, 1);
    const salaryHours = numeric("candidateSalaryHours", 80, 0.5);
    if (get("candidateSalaryLater") === "yes") lines.push("Salarisindicatie: Bespreek ik liever later");
    else if (salary !== null) {
      lines.push(`Salarisindicatie bruto per maand: € ${salary}`);
      if (salaryHours !== null) lines.push(`Salaris gebaseerd op uren per week: ${salaryHours}`);
    }
  }
  if (engagement === "freelance" || engagement === "both") {
    const rate = numeric("candidateRate", 10000, 0.01);
    if (get("candidateRateLater") === "yes") lines.push("Uurtarief: Bespreek ik liever later");
    else if (rate !== null) lines.push(`Uurtarief (all-in, incl. reiskosten, excl. btw): € ${rate}`);
  }
  return lines;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const temporaryFiles: File[] = [];
  try {
    const form = formidable({
      maxFiles: 1,
      maxFileSize: MAX_CV_BYTES,
      maxTotalFileSize: MAX_CV_BYTES,
      maxFields: 32,
      maxFieldsSize: 32 * 1024,
      allowEmptyFiles: false,
    });
    form.on("fileBegin", (_name, file) => temporaryFiles.push(file));
    const [fields, files] = await form.parse(req);
    const get = (key: string) => (fields[key]?.[0] ?? "").trim();

    if (get("_gotcha")) return res.status(200).json({ success: true });

    const naam = get("naam");
    const email = get("email");
    const bericht = get("bericht");
    const isCandidate = get("type") === "kandidaat";
    if (!naam || !email) {
      return res.status(400).json({ error: "Naam en e-mail zijn verplicht." });
    }
    if (!bericht && !(isCandidate && files.cv?.length)) {
      return res.status(400).json({ error: isCandidate ? "Stuur je cv mee of geef kort een toelichting." : "Vul een omschrijving in." });
    }
    if (naam.length > 200 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: "Vul een geldige naam en e-mailadres in." });
    }
    if (Object.keys(files).some((key) => key !== "cv")) {
      return res.status(400).json({ error: "Upload uw bestand via het cv-veld." });
    }

    const consentValue = get("talentpoolConsent");
    const submittedVersion = get("talentpoolConsentVersion");
    const policy = talentpoolPolicy(submittedVersion);
    if (isCandidate && ((fields.talentpoolConsent?.length ?? 0) > 1 || (fields.talentpoolConsentVersion?.length ?? 0) > 1 || !["", "yes", "no"].includes(consentValue))) {
      return res.status(400).json({ error: "De toestemmingskeuze is ongeldig. Kies opnieuw of je toestemming wilt geven." });
    }
    const consentGranted = isCandidate && consentValue === "yes";
    if (consentGranted && !policy) {
      return res.status(400).json({ error: "De toestemmingstekst is bijgewerkt. Vernieuw de pagina en maak jouw keuze opnieuw." });
    }
    const receivedAt = new Date().toISOString();
    const submittedPath = get("sourcePath");
    const sourcePath = /^\/(?!\/)[a-zA-Z0-9/_-]*$/.test(submittedPath) && submittedPath.length <= 300 ? submittedPath : null;
    const legacyWerecruit = sourcePath === "/werecruit/contact";
    const sourceSite = legacyWerecruit ? "werecruit.nl" : "wedeploy.nl";
    const legacyActualPath = get("werecruitSourcePath");
    const actualPath = legacyWerecruit ? (/^\/(?!\/)[a-zA-Z0-9/_-]*$/.test(legacyActualPath) && legacyActualPath.length <= 300 ? legacyActualPath : null) : sourcePath;
    const pageUrl = actualPath ? `https://www.${sourceSite}${actualPath}` : "Niet meegestuurd";
    const campaign = ["utm_source","utm_medium","utm_campaign"].map(key => [key, get(key).slice(0,120)] as const).filter(([, value]) => value);
    let referrer = "";
    try { const url = new URL(get("sourceReferrer")); if (["https:", "http:"].includes(url.protocol)) referrer = url.origin.slice(0,300); } catch { /* optional */ }
    const originFields: Array<readonly [string, string]> = [["Bronwebsite", sourceSite], ["Pagina", pageUrl], ...(referrer ? [["Verwijzende website", referrer] as const] : []), ...campaign];
    const consentRecord = isCandidate ? {
      recordId: randomUUID(),
      receivedAt,
      source: `${sourceSite}/contact-form`,
      sourcePath: actualPath,
      name: naam,
      email,
      purpose: "future_functions_and_assignments",
      choice: consentGranted ? "granted" : "not_granted",
      // Old cached forms without a version do not prove that wording was shown.
      consentVersion: policy ? submittedVersion : null,
      consentText: policy?.text ?? null,
      supportingText: policy?.note ?? null,
      privacyPolicyUrl: legacyWerecruit ? "https://www.werecruit.nl/privacy" : PRIVACY_POLICY_URL,
      retentionMonths: consentGranted ? TALENTPOOL_RETENTION_MONTHS : null,
      expiresAt: consentGranted ? talentpoolExpiry(receivedAt) : null,
    } : null;

    const cv = files.cv?.[0];
    const attachments = [];
    if (cv) {
      const filename = basename((cv.originalFilename ?? "cv").replace(/\\/g, "/"))
        .replace(/[\r\n\x00-\x1f]/g, "").slice(-200);
      const contentType = MIME_TYPES[extname(filename).toLowerCase()];
      if (!contentType) {
        return res.status(400).json({ error: "Upload een cv in PDF- of Word-formaat." });
      }
      attachments.push({ filename, content: await readFile(cv.filepath), contentType });
    }
    if (consentRecord) attachments.push({
      filename: `kandidatenbestand-${consentRecord.recordId}.json`,
      content: Buffer.from(JSON.stringify(consentRecord, null, 2), "utf8"),
      contentType: "application/json",
    });

    const apiKey = process.env.RESEND_API_KEY_WEDEPLOY;
    if (!apiKey) {
      console.error("[contact] E-mail service niet geconfigureerd");
      return res.status(500).json({ error: "E-mail service niet geconfigureerd." });
    }
    const functie = get("functie").replace(/[\r\n]/g, " ").slice(0, 200);
    const referentie = get("vacatureId").slice(0, 100);
    const context = get("onderwerp").replace(/[\r\n]/g, " ").slice(0, 200);
    const openApplication = isCandidate && !functie && !referentie;
    const onderwerp = openApplication ? "Open inschrijving" : context || (isCandidate ? "Professional" : "Opdrachtgever");
    const type = isCandidate ? "Professional" : "Opdrachtgever";
    const preferences = isCandidate ? candidatePreferenceLines(fields) : [];
    const mail = {
      from: legacyWerecruit ? "Werecruit via Wedeploy <leads@wedeploy.nl>" : "Wedeploy <leads@wedeploy.nl>",
      to: legacyWerecruit ? "info@werecruit.nl" : "info@wedeploy.nl",
      reply_to: email,
      subject: functie ? `Nieuwe reactie — ${functie}${isCandidate ? ` (${naam.replace(/[\s\x00-\x1f\x7f]+/g, " ").trim()})` : ""}` : `Nieuwe aanvraag — ${onderwerp}`,
      html: (legacyWerecruit ? renderWerecruitEmail : renderContactEmail)({
        title: functie ? "Nieuwe reactie" : isCandidate ? "Nieuwe inschrijving" : "Nieuwe aanvraag",
        subtitle: functie || onderwerp,
        contact: [
          ["Naam", naam], ["E-mailadres", email], ["Telefoon", get("telefoon") || "Niet ingevuld"],
        ],
        details: [
          ["Type", type],
          ...originFields.map(([key, value]) => [key, value] as const),
          ...(functie ? [["Functie", functie] as const] : []),
          ["Onderwerp / profiel", onderwerp],
          ...(openApplication && context && context !== onderwerp ? [["Context", context] as const] : []),
          ...(referentie ? [["Vacaturereferentie", referentie] as const] : []),
          ["CV", cv ? attachments[0].filename : "Niet meegestuurd"],
        ],
        preferences,
        message: bericht,
        ...(consentRecord ? { consent: {
          granted: consentGranted,
          description: consentGranted
            ? "De kandidaat heeft toestemming gegeven voor 12 maanden bewaren en benaderen voor passende functies en opdrachten."
            : "Geen toestemming geregistreerd voor 12 maanden bewaren. Behandel deze reactie en plan een kennismaking; vraag apart toestemming voor opname in de kandidatenpool.",
          ...(consentRecord.expiresAt ? { expiry: consentRecord.expiresAt } : {}),
          registration: [
            ["Ontvangen op (UTC)", consentRecord.receivedAt] as const,
            ["Registratie", consentRecord.recordId] as const,
            ["Tekstversie", consentRecord.consentVersion ?? "Onbekend (bijvoorbeeld een ouder formulier)"] as const,
            ["Privacyverklaring", consentRecord.privacyPolicyUrl] as const,
          ],
          note: "De getoonde keuzetekst en de vastgelegde uitkomst staan ook in de JSON-bijlage. Bewaking van de bewaartermijn gebeurt niet automatisch via dit formulier.",
        } } : {}),
      }),
      text: [
        `Nieuw bericht via ${sourceSite}`, "",
        `Naam: ${naam}`, `E-mailadres: ${email}`,
        `Telefoon: ${get("telefoon") || "Niet ingevuld"}`, `Type: ${type}`,
        ...originFields.map(([key, value]) => `${key}: ${value}`),
        ...(functie ? [`Functie: ${functie}`] : []),
        `Onderwerp / profiel: ${onderwerp}`,
        ...(openApplication && context && context !== onderwerp ? [`Context: ${context}`] : []),
        ...(referentie ? [`Vacaturereferentie: ${referentie}`] : []),
        `CV: ${cv ? attachments[0].filename : "Niet meegestuurd"}`,
        ...(preferences.length ? ["", "Werkvoorkeuren:", ...preferences] : []),
        ...(consentRecord ? [
          "", `Kandidatenpool: ${consentGranted ? "TOESTEMMING GEGEVEN" : "GEEN TOESTEMMING"}`,
          consentGranted
            ? "De kandidaat heeft toestemming gegeven voor 12 maanden bewaren en benaderen voor passende functies en opdrachten."
            : "Geen toestemming geregistreerd voor 12 maanden bewaren. Behandel deze reactie en plan een kennismaking; vraag apart toestemming voor opname in de kandidatenpool.",
          ...(consentRecord.expiresAt ? [`Geldig tot (UTC): ${consentRecord.expiresAt}`] : []),
        ] : []),
        ...(bericht ? ["", "Bericht:", bericht] : []),
        ...(consentRecord ? [
          "", "--- Registratiegegevens ---",
          `Ontvangen op (UTC): ${consentRecord.receivedAt}`,
          `Registratie: ${consentRecord.recordId}`,
          `Tekstversie: ${consentRecord.consentVersion ?? "Onbekend (bijvoorbeeld een ouder formulier)"}`,
          `Privacyverklaring: ${consentRecord.privacyPolicyUrl}`,
          "De getoonde keuzetekst en de vastgelegde uitkomst staan ook in de JSON-bijlage. Bewaking van de bewaartermijn gebeurt niet automatisch via dit formulier.",
        ] : []),
      ].join("\n"),
      attachments: [...attachments.map(item => ({ filename: item.filename, content: item.content.toString("base64"), content_type: item.contentType })), legacyWerecruit ? WERECRUIT_LOGO : BRAND_LOGO],
    };
    const response = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" }, body: JSON.stringify(mail), signal: AbortSignal.timeout(15000) });
    if (!response.ok) {
      console.error("[contact] Resend error:", response.status);
      return res.status(500).json({ error: "Mail verzenden mislukt. Probeer het later opnieuw." });
    }
    return res.status(200).json({ success: true, ...(consentRecord ? { receiptId: consentRecord.recordId } : {}) });
  } catch (err) {
    const uploadError = err as { code?: number };
    if (uploadError.code && uploadError.code >= 1000 && uploadError.code < 2000) {
      return res.status(400).json({ error: "Upload maximaal één PDF- of Word-bestand van 3 MB." });
    }
    console.error("[contact] Mail verzenden mislukt");
    return res.status(500).json({ error: "Mail verzenden mislukt. Probeer het later opnieuw." });
  } finally {
    await Promise.all(temporaryFiles.map((file) => rm(file.filepath, { force: true }).catch(() => undefined)));
  }
}
