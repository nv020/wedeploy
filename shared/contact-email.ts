type Field = readonly [string, string];

interface ContactEmail {
  title: string;
  subtitle: string;
  contact: Field[];
  details: Field[];
  preferences: string[];
  message: string;
  consent?: {
    granted: boolean;
    description: string;
    expiry?: string;
    registration: Field[];
    note: string;
  };
}

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[char] ?? char));
const format = (value: string) => escapeHtml(value).replace(/\r\n|\r|\n/g, "<br>");

function rows(fields: Field[]) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">${fields.map(([label, value]) => `<tr><td valign="top" width="37%" style="padding:10px 12px 10px 0;border-bottom:1px solid #e6e9ed;font-size:13px;font-weight:bold;color:#465469;">${format(label)}</td><td valign="top" style="padding:10px 0;border-bottom:1px solid #e6e9ed;font-size:15px;line-height:1.55;color:#15223b;overflow-wrap:anywhere;word-break:break-word;">${format(value)}</td></tr>`).join("")}</table>`;
}

function section(title: string, content: string) {
  return `<tr><td style="padding:22px 24px 4px;"><h2 style="margin:0 0 8px;font-size:18px;line-height:1.3;color:#15223b;font-weight:bold;">${escapeHtml(title)}</h2>${content}</td></tr>`;
}

export function renderContactEmail(data: ContactEmail): string {
  const preferenceRows: Field[] = data.preferences.map(line => {
    const separator = line.indexOf(": ");
    return separator === -1 ? ["Voorkeur", line] : [line.slice(0, separator), line.slice(separator + 2)];
  });
  const consent = data.consent;
  return `<!doctype html>
<html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escapeHtml(data.title)}</title></head>
<body style="margin:0;padding:0;background:#f5f4f0;font-family:Arial,Helvetica,sans-serif;color:#15223b;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f5f4f0;"><tr><td align="center" style="padding:24px 8px;">
<!--[if mso]><table role="presentation" width="640" cellspacing="0" cellpadding="0"><tr><td><![endif]-->
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;background:#ffffff;border-collapse:separate;border:1px solid #e1e5e9;border-radius:12px;overflow:hidden;">
<tr><td style="padding:24px;background:#15223b;color:#ffffff;border-top:5px solid #239ce0;">
<div style="font-size:29px;font-weight:900;letter-spacing:1px;"><span style="color:#239ce0;">WE</span>DEPLOY</div>
<p style="margin:18px 0 6px;font-size:13px;font-weight:bold;color:#9ad5f6;">Websiteformulier</p>
<h1 style="margin:0;font-size:27px;line-height:1.2;color:#ffffff;">${format(data.title)}</h1>
<p style="margin:10px 0 0;font-size:16px;line-height:1.5;color:#e5edf5;">${format(data.subtitle)}</p>
</td></tr>
${data.message ? section("Bericht", `<div style="background:#edf5fa;border-left:4px solid #239ce0;padding:16px;font-size:15px;line-height:1.65;overflow-wrap:anywhere;word-break:break-word;">${format(data.message)}</div>`) : ""}
${section("Contactgegevens", rows(data.contact))}
${section("Aanvraag", rows(data.details))}
${preferenceRows.length ? section("Werkvoorkeuren", rows(preferenceRows)) : ""}
${consent ? section("Kandidatenpool", `<div style="background:#edf5fa;padding:14px 16px;font-size:14px;line-height:1.6;"><strong style="color:#15223b;">${consent.granted ? "Toestemming gegeven" : "Geen toestemming"}</strong><br>${format(consent.description)}${consent.expiry ? `<br><strong>Geldig tot (UTC):</strong> ${format(consent.expiry)}` : ""}</div>`) : ""}
${consent ? section("Registratiegegevens", rows(consent.registration) + `<p style="font-size:12px;line-height:1.55;color:#465469;">${format(consent.note)}</p>`) : ""}
<tr><td style="padding:24px;font-size:14px;line-height:1.5;color:#465469;">Je kunt rechtstreeks op deze e-mail antwoorden.</td></tr>
<tr><td style="padding:18px 24px;background:#15223b;color:#dce8f3;font-size:12px;line-height:1.5;">Wedeploy &middot; Automatisch verzonden via wedeploy.nl</td></tr>
</table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table>
</body></html>`;
}
