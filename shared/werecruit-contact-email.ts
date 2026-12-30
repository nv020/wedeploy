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

export const BRAND_LOGO = {filename: "werecruit-logo.png", content: "iVBORw0KGgoAAAANSUhEUgAAAaUAAABSCAYAAAD0Msu7AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAWLklEQVR4nO1da7BdRZU+BRVFGKDPTcKFPjcxDDphgEUWOIQp5SHUIKg8wphhAEnxyFkEh4EQ0THyhoFAAQM4ogSnQEA0Awwo4gAGS15iISSCPBIQ5KFIEAj37mYI4ZU7tW76xJPjeey9u/feve9dX9X6A7ndq3vvs77d3au/VakIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAYVTCEm6+cjdsZwk8Zwr0MIRrCgaL9EggEAsEYQUQ4xRBeYAgfNYQfGMLhNrbCEN5sCA984UjcoGifBQKBQDDKYAg3NoQLDeG7HYiok/12sI57FO2/QCAQCEYJVtZxsiFclpCMmo1XVPOLHodAIBAISg5D2B8RPu1ASM02t+jxCAQCgaDEiAhv8kRIwxHh6sE6/m3RYxIIBAJBCWEId/NFSE12Q9HjEggEAkEJYdYmNvgmpVWcNFH02AQCgUBQMhjC5zMgJd7G+2TRYxMIBAJByWAI38mIlGYWPTaBQCAQlAiDdfxIFoQkpCQQCASCVDCERrbvBAKBQBAEDOHDGZASbwmqoscmEAgEgpLBEJ6aASnd1dKHNoSHeLK+4mZLIBAIBJnijTpuZQgjn6Q0WMd9m/swhAd4bHsXeSUEAoFgFMMQzvNISj9q076QkkAgEAgSEdOVHjLuHmt3liSkJBAIBIJEMIQbGsIFXeon9bI7DOGEDm3LSkkgEAgEyTFUxz0N4c8TkNEzhpB6EJ6QkkAgEAjSwxCCIfyyrS77sJUjeslu0S2OCM81hPvEqTorpCQQCASCYGBkpSQQCASCUGCElAQCgUAQCoyQksAHapNhnNIwWWnYvqph1wk12IdtfA2m839TGvRom2lDWOWqmXxBj/fLWbAyg4uKU4fq+Alu39qnhuo4bWUdJ79wJI6rlCtba9IbdZw6WMe/a4yHSxbweUREOMX3/OUN+7xgqI5/zwkARftTVpiykJLScGJfDea7WFXDvh79mZfWD6XhBI9+7OUyJ0rDP6bsd4eqhq9UNfygquFRpWG10jDcwyKl4VdKw9V9NTjaF1FxkDaE812Ng0q3fgzhzobwTEP4Uz7EbfMjmOoY0Mje//ilIRyKcc9jtSF8nCt3RoQnG8IdKoEQUES4a0R4uiH8b0P4G0P4dowgssYQPscXKiPCf+eb/obwQ0n7jwg/5+F9+GqPMY6zxHpZRHifIXyjZSxDPt5Jaxs6PAvy5MNBjTZfn42beGjvHJsWflmb/3eNx8u5lycdX2woDTfECHq97KmKB9ivf1dfvNSlr2pY4ujHiXH7UhqgquGbSsPzHsY/YlUNjykNX59Qgy3SzoEhnOPpBZ7epm1lCE8zhL+P8feJSMkQbmm1xJbYgOxjDH+wP8TtK/kT0YyIcJEhXOkrqESEg4bweg4acTK3rC8+gtq7Hdr+a0N4hfWr29+/5TGwbuTwXJZ7eg6LWj6ghkeZJS/JrjTM8BQInb8mlYZLPPhxuqsfEwdgG0cf3lcatowx3s8rDXf5IqIOtrqq4ftKw44hkBJ/oRvCsxLqfMUiJbtddXXM1YOL3WMID6xkiBVH43j7pfliDoFjeUR4eK+VQxakZAj7I8Jr+b/H/HshJRrlpNQ/AB+ualjp4cv8rIoDlIYNlIaXPAThxyuOqGo4zdGHO7u1v8UAbKs0LM6YjFrtA6XhujhkmRUp8SojIlya4u+7khIrFhvCbxjC93P+wd1tCDHBqxVnznn76qQYKwbvFhE+ZQg/nRcpDdVxP0P4csK/F1KiUU5KDKXhvzwEveUpf4cNHz7tMQA7beEpDU+49N9Xg6M6tLuR0nCp0vBezoTUev50eN6kZGjkHGNVyr+f2mNv39u2VgpjOZiLfCRHGMK9fG0LuYwnIjy/3ZmTT1IaquPXU/69kBKNAVLqq8HengLedml/kFUNC30FXl7ppPVD6ZFVjEv/bysNm7Vpd8AmIwwHYtfVJsNH8iCliPAMB0JqS0p8HmAIrwrgR9ew+7leTZp3js907Pla3iu9bsbqAROzICU71rR/L6REY2Ol5Gvr7AyHtOc/eSSlx1JNxNq5OMex/5ta26xq2F1peDUAImq1e7acBJvksFJytaltipVlUanT1V5OkZSxuSG8PQDf2xlnIPY3+eozeyutCSnRGCAlj0kGqc5zlIbPZRBwt03jS1XDMsd+10sF57tFSsObARBQJ7uvEzGFSEr89W4InwzAp062gu8MxXnXIsJNbZr6cMD2BCdd2LkXUvrzeyjZd5Q9KflIx051nmMP4L0G26qGU1L4sZNjv1HzlpjSsLM9wymaeHrN1f/yajl0UuJLtYbwkQD86WrR2jT3rgklfKHVZvENl8BGCsYJKa332xBSooxJyQbRp/M+z7GH/94Dd1XDIynGf4Fjv1c32uofgIlVDSuKJhwXEg+NlCLCOwPwJa4t7nb/xxD+MAAfk9ixQkrrPT8hJcqHlM72ENweTdJnXw1mZhVoOfU64fifdelvfA0+02irquHWookmob1X1bBbqKRk5fuHy2ScYdbuPRuq4wlF+5bC3jSENwbgh5wpjTFScs08a1hsMlAa/ifDQNs2KLSDPftx6etPnLBhx3RcACSTxp5ujCEwUpqRw4XYLOwdQ/jx5vcsIsSSjmU4kLM8ISUaQ6RkA+rSvM5zlIZNlYZVGQbZXycY96WOfV1m21E+LiO3mdMXlYabqxquVBqusPJQztutbYwCJKUHMmiTNdUWW028b9utqYcSKAvEtXUyMnZOk1QTDc1CSFkXUqIxRkosBpoXGSgNszIkpBGbUIOP5ZES3z8Au9q2zvM8Bl5JfqLH6vYqq9jgg/z+0EjWCIiUvJlVlDiQlRPazachnGB185LIIHWzNQ3VB58qzQWZb8JOY0JKNPZWStpqt2VOBn01uCNrUlIa5scY8x6OfTzbSG5QGv7Pk99v9dXgC3GfG5ezUBqGPPU9a5SS0vlxlRcM4dZWhdtHv9fYNp/IaFysaPFdfl6s5G1VwI9kAdmI8I+eiOACq0xe9DMUUqLe8xQRLuDSLM3G8lW+nsNgHWe1tt/OWGi34gN8qTJrMlAa+pSGd3IgpaUxxvttxz7Ose2c6Mnn95qTJuKCV2tWUcI5RbwgUmLJntf5ro9v7Tcu2ZB0PllTLyJ82kP/XG5h7wzmi1dz87rVS7L1lo7iOU1DABHhhQ1lh7yz72wJkRX2nXiz4ZPHPkazSviXSltPqR2UhjkeAtuSHn0cmwMhjdiEGnRka9gGNlQaXvEhr6Q0POjJ5/Mcnt1cD/2/yx8NOZASSw99xxDONIS11rHYr3Mf/TwQtzxDK2xigvO2VQbp7L9N8hX68tEj5TwejNk2B/6LmtUcciIlJiDW3eOV3uYdLhtf6rE/ISUqDylVfaxiuARExquxWMZF93psezmfnzHxKQ1rPPg7NKEGf5X22VmSdUptt3Z4hqQ0ImLKl2G7jcUWpvPR3+5p59P64UNjb7XP4P36bJyUYhyb97h8zB8JF7eSUQ6kxCu+4+IUHrTnfb76FVKikpASQ2m4zTWwja/B1zq0vZWPc6u4VtXwcFYK6eNr8G/cDiuDe/L3ctdnZyvfus7ZxRmRUtStPEIDXJbcU3/LXOfTlmUfDsgOTjuWoTpuYwhNS3ucor4wRoXgLEhpGZ/fxfVfSAnH5vYdQ2k4zENge6hD2/PyIqRuq7atp4wIwb7u0O6a/gGYwm3ZyrE+fD3CrlRdzDVxg+2uDEjpnYgw1lkZB15PfV5p5YlcrM+eaxRNRrwN+CvX33ZE+BXb3qqI8JJekkhZkRInYfDHRxLfhZRw7JLSxAHY2IeQaLvznCJKODRWNG0qv7q0e29TWw/kPaaM7bUMSGnkLlccRITnFk0Agdq6e2Rp8cKRI2U/zuFzpiR/l8FK6ZCkvgsp4dglJYYto+0a3E5ubtPj2Yvzqs2DEOycprZcVlxB2muz8XiPAejtdskMncD3GwIggOAszVmSL3gmpeVpkk+ElHBsk5LSsL+H4PZgc5tVDacWFWSbV20ehGDf1ZNgQlN7RVaTzcSeOmLdNo8PW5zk3bNqC4WTQEjGafKVAuGZlM5K6YMkOtAYJiV75vKaY3DjVdFHfZUadzFWq2jy42DHtn7SIpc0PNpsyaHTTvcYUE9P8u5ZyZ/CiSAwe6Iyekhp7zKTUkT4lKffxaJGm3JPKd8y5fO4LaVhe8d2XLfI1h0SKw2LHNv6YosKxvBos5/PnLbAVwBgpYEiLieOMmubOFRSUlJFk1K3S8cx/HjR0+9iUaNNIaWY8JTJ9UsfunAsu+N4HjWSLWeTOFzkgN5qvktk1SmGR5vdM3PaeR6D0PSEP/pHAyCB0CxxjbBASeldBx98rpQmOvjxhg8fIiGldFAaXnAMcEwkk5WGZxzaWM6+sFKEoy8nKw2HurRR1fCDNhdWc0/eyNoeOGTamR4DwMcT/ujvDoAEQrMXK6ODlF4NhJRi349qxjOzcDNfPkRCSumgNFzoGuCqGq53bONMTxdDWQroFsc2DmwzR8GXPU9qy4/Ar3oMAANJ3rkSVmbNwz5w2XIKiJRSkysXTgzgXGs3Xz5EQkrpoDTsVHSA7B+AqZ5Syte4SChxraT+Afhw6xxVNSwreo4CTwlPREoR4eUBkECItlfFA9KQWwikZAjn+prLoTr+axofIsIzfPkQCSmlh9LwZFHBsVUmiO8cFejLwg7z8z1PfTzIenxFW18N9vZ8eTbpSuloT/2usgKf+xRlEeG1HufRWYbKEO7A6eX2gnJfmUgpIpztkRB+nLR/vlvlSTleSMkVSsPpBX61f7nZF1ZnKNCXPTvMz0me2meF7kTSK1mhYFLa0WPfh2Y3S7HGsr/HsbzpckDf5g5YxGU94pBTCKTEz9IjIbBIblJViy96fJbDOa+U9i8qcSkTsHZcQYf5XFF1PSUApWFSQb78kavUtpufqh6pZeSrn+9VxjgpcTE+j9VfnynyLMaWjVjjcS6/n9YX3rLq0CbP9TndlNsDIaV9PM5jornkd9gQvlZWUooIP+PR78T13jJBEZp1SsPdHXzxVbsoiV2YcZbiOqtqqPt4ZlzavKrhP7kURZlIKYN7Mdcn7b+LX8R1fZL8TUR4n+dgdnIKvw+KURuKCxKe3e4eUQikxDJLPucxbgHIiPBjvi7MFrhS2t1j+6dWQoDHLaokdmwHX04uwJedus1PVcP5Hvti2aJUB7FNc7RL9c9nge9VNfxTyUjJ91fxdS4rJrvi+VGa8x1bL8h3QLuExVVj9L2hVQZPUqyQyemsZnIKgZT4TMeeE3qdS0P4C1tGfqPW8zd+zp4r3hZFSjt4bP+5Incf1kFp2DLPOkj2fGV8B1/y3sJbHmN+tsvApzuVBkz4nHZQGm5q4wvP54wSkRKX8n7JcxDgQ+qDkoiB8hmOLQv+F4EpIvyPmG30WVFa34Ht+aE6ntBO8dvep+FS6I87zNdgg5xCICVGRLg0g3lsGBPes4bwyYzIr0hS2tyz7zd1+iji33ua1XwqcJ2dHIngth6+5FkuIpZ2m9JwYxb9c8ZhVcNZSsNnlYZtmay5dtIWA7D1+BpMt+K5Z7J6Rg9i5HT4/ctASowogxVGIzAawm/YUuw72lUQ104aGKrjNLtKO8kQ3torOEWE58ecT5+lvNvZc3ab8B4r0/S+xwA02KNqbaK5T/MuNM3jxRnPY24W5UhKdu5e9TyG3xnC0yLCGYbwnw2N3G28jWun2fdPV7JGVcMxORLBYaFsJzbuSfUC/zu7IhkO2JiYPl8GUrIJD2XQwTs7xnxOsNtiw2PcXFdK3g7sxyAp3ZnzGE+qZA2lYTOl4e0cAud6+nJdyqp/kIMviap9Kg1XBEA8vWzVxAH4h9BJyfoxM4QAEsNOizGWUwLwM62tDIGU+CyjTUn3UlqUPymdVrZKybHgQaYnsb5cF1/uzyGAJ2L7LSfBJnwGFQDx9LK3lIa9Qicl68t1RQeQOMYyODFWfg8U7WdKuycUDT+uYhzAfJSRlKCAcf5NJWtwFlcOAfOAOL4oDSfmfU8qpl/Aq5GSENMeJSCljbNIyc3IvtZtLBHhFHtGM1wyQro2IFLa2ueZ2VghJYYh/E3OY0xUSy313ZcsBUirGgbb6cu1g61llOUW3s/SzlNfDY4qiXp41D8Au4ZMSk0qD15KBmRsfFH2+B5jOSBhinZhxgRq7wcFkX3XgGf5prFESsfkPM5llTygNFybYZD8TkJf7s2QII9xmSe+BFsWYlIapodMStYnLBExfSmGZE7wX/sR4UjCUWikxKn6hvD1ouenbKT0wpE4LiJ8LOexJrrWkgpKw34ZBshESsh8yTQjP1YrDakqZLb4d3zO97vSktInQyclRkS4awmIaQ3fH+o1lsE6zgqYmJhY5zW9D0GRkn0XDgtgnkpFSoyhOu6Z53vH9/wqWaM2GcYpDa/4Do5VDSu4aF4gl3pv9jVf42uwr9LwWgDk06nM/C6tPodKSk1nClleonQx/rHPiTuWwTruYQhfDsDvVkKa2zLnwZGS9WtBAPNVKlLKoGBir3H+PsmF9dSoavhmBgHykjS+sEaeb1/6ajDT53xZFYo8L/zGMdYz/Gg7f0MmJQbfJjeECz2LnbraijQ1j/iSoSG8PwD/h+1dqr9QVg+VlKxv3815jm7wIT0UFUhKdt7Oz2vO+OOrkjV4uyeDIJlKEl1pOM6zH4YTOjKYsw3sBWTvq8yEtrqqYUG3hJLQSamlEmgIq6ZbOLA4jmWWJbaixvDgUB236eBbsKTUVHwvjw+UhVYCy5SdlBicLZpT0s0VlTygNDznMVA+m9aP/gGYaEVMfflyTSXjS8gs4MqZhjmT0Zqqhlu3mgQ97w6UhZSahDpZvfuZHH5crYGFD4338TUWq1F2Uc4XRH9nC+h13DoPnZQYQ3Xcz2rXZTFHrxjCg5vmY1SQUtOH3ZMZv2Nc9mNcJWvw17bHgNlTqqUbOH3bly9VDftWcsDEAdhYaahXNTySw32kq5SG7eP6ViZSaiYnq/bM+lsfZPgD47YXc19ZjcUKqh6fsczSk7bKb89gUQZSamzr8iVmj+d0kT23mtAyH6OGlBiG8EP8dyzym8F7xpp7p8RRtXeGVcb2FTi3c/Rljic/XuVEjkrO2GJgRGj1xKqG2y2JuBLri1wwsK8GX2DyS+pPGUmpxf/+iPBwrqXkaUuMM/7uYJHYdqrcGY8FbaC913Grhbe3HrVbXdsn9KEUpNTk7zibdv9DW7E36Tyx8sbcdrWlRiMpNcCrZbvidP3dMJnfwivwIMpcCNyw9RQYZ0lqRl8N5ttVzo1WpZ2VwH9d1bDEJk7cZUtVXKI0zGWxVc5IlGewPuwFUFb/Pj5aWyOHD6vvtMraS21JhIdsufDb7L+ZbwNb9lIpCdQtDOHOnA4dEZ5rCBdFhD+OCH9mCJfYcXDSxO0c9Kwa+hxOpY8INy3a/yLAqwCbBv0vEeG3DOFPLMEvtXYXvw9c8C9aq7WYvbp1SbByNm7Hv4GI8Dy+sBytFXVd0vSu/cIQ/tS+h+fZc9HpuWzVCQQCgUAgEAgEAoFAIBAIBAKBQCAQCCpjAf8PCSdLAHelvSYAAAAASUVORK5CYII=", content_type: "image/png", content_id: "brand-logo"};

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
<tr><td style="padding:24px;background:#15223b;color:#ffffff;border-top:5px solid #f26530;">
<div style="background:#ffffff;padding:12px 16px;display:inline-block;border-radius:4px;"><img src="cid:brand-logo" width="216" alt="Werecruit" style="display:block;width:216px;max-width:100%;height:auto;border:0;"></div>
<p style="margin:18px 0 6px;font-size:13px;font-weight:bold;color:#ffc7b1;">Websiteformulier</p>
<h1 style="margin:0;font-size:27px;line-height:1.2;color:#ffffff;">${format(data.title)}</h1>
<p style="margin:10px 0 0;font-size:16px;line-height:1.5;color:#e5edf5;">${format(data.subtitle)}</p>
</td></tr>
${data.message ? section("Bericht", `<div style="background:#fff3ed;border-left:4px solid #f26530;padding:16px;font-size:15px;line-height:1.65;overflow-wrap:anywhere;word-break:break-word;">${format(data.message)}</div>`) : ""}
${section("Contactgegevens", rows(data.contact))}
${section("Aanvraag", rows(data.details))}
${preferenceRows.length ? section("Werkvoorkeuren", rows(preferenceRows)) : ""}
${consent ? section("Kandidatenpool", `<div style="background:#fff3ed;padding:14px 16px;font-size:14px;line-height:1.6;"><strong style="color:#15223b;">${consent.granted ? "Toestemming gegeven" : "Geen toestemming"}</strong><br>${format(consent.description)}${consent.expiry ? `<br><strong>Geldig tot (UTC):</strong> ${format(consent.expiry)}` : ""}</div>`) : ""}
${consent ? section("Registratiegegevens", rows(consent.registration) + `<p style="font-size:12px;line-height:1.55;color:#465469;">${format(consent.note)}</p>`) : ""}
<tr><td style="padding:24px;font-size:14px;line-height:1.5;color:#465469;">Je kunt rechtstreeks op deze e-mail antwoorden.</td></tr>
<tr><td style="padding:18px 24px;background:#15223b;color:#dce8f3;font-size:12px;line-height:1.5;">Werecruit &middot; Automatisch verzonden via werecruit.nl</td></tr>
</table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table>
</body></html>`;
}
