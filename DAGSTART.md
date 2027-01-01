# Private daily-report email transport

This endpoint adds **one** separate Vercel function. It does not change the site's contact or applicant forms. It reuses the already provisioned project's existing Resend sending credential; no new Resend domain or mailbox is required if the domain is verified.

## Deployment and configuration

The function is disabled by default (including previews). Set these variables only in the trusted deployment environment, never in code, browser client, prompt, or logs:

- `RESEND_API_KEY_WEDEPLOY`: already used by the existing form. Do not copy, rotate or expose it.
- `DAGSTART_PUBLIC_KEY`: base64 DER-encoded Ed25519 SPKI verification key. Generate a dedicated keypair in the private caller; only configure the PUBLIC key here. The private key never leaves the caller and is not committed or logged.
- `DAGSTART_RECIPIENT`: a single authorized Wedeploy mailbox address. The caller cannot set or override it.
- `DAGSTART_DAILY_ENABLED`: defaults to disabled; set to `true` only after a successful test, an approved daily sender, and disabling the superseded email path.

Never send a real report from a public preview, commit report bodies or CVs to GitHub, or include their contents in logs. The endpoint accepts signed POST requests with JSON over HTTPS. Sign the UTF-8 bytes of `wedeploy-dagstart/v2\n<TIMESTAMP>\n<JSON.stringify(payload)>` using Ed25519. Send the Unix timestamp in seconds as `x-dagstart-signed-at` and base64 signature as `x-dagstart-signature`; the server verifies the exact serialized body and a five-minute timestamp window restricted to the same Amsterdam calendar date. No public form or browser JavaScript may call it.

## Test

```sh
node --test scripts/tests/dagstart.test.mjs
```

These tests replace the Resend transport: no emails are sent. For an authorized live integration test, POST the fixed synthetic payload `{"mode":"test"}` to `/api/dagstart` with the private caller generating these signed headers. The result `accepted` indicates provider acceptance only. Check actual delivery in the recipient mailbox and visual HTML rendering before enabling daily delivery. Do not resend a test with an unknown outcome.

## Daily usage

POST `{"mode":"daily","date":"YYYY-MM-DD","sections":[{"title":"Belangrijkste punten","items":[{"text":"Example only","url":"https://example.com/"}]}]}` during 07:00–12:59 Europe/Amsterdam of the report date. Keep the report concise and put priorities first. All text is escaped and only HTTPS URLs are accepted. There is no ability to change sender, recipients, subject, attachment, or HTML via caller parameters.

The production caller must maintain its own private send ledger per Amsterdam date (payload digest, status, message ID). Use the same immutable payload on a retry. The endpoint adds a date/mode idempotency key and restricts daily attempts to a six-hour window, entirely within Resend's 24-hour deduplication period even on DST days. Never backfill or retry an ambiguous outcome outside the gate. The test key is separate. There is no persistent database in this stateless Vercel function; the durable ledger and scheduling belong to the private reporting system, not to the public website repo. Do not send duplicate emails or automatically share personal content with other recipients.

The existing form route and its key remain untouched.
