import { test } from "node:test";
import assert from "node:assert/strict";
import { generateKeyPairSync, sign } from "node:crypto";
import { createDagstartHandler } from "../../api/dagstart.ts";

const {privateKey, publicKey} = generateKeyPairSync("ed25519");
const key = publicKey.export({format:"der",type:"spki"}).toString("base64");
const env = { DAGSTART_PUBLIC_KEY: key, RESEND_API_KEY_WEDEPLOY: "mock-only", DAGSTART_DAILY_ENABLED: "true", DAGSTART_RECIPIENT: "recipient@wedeploy.nl" };
const date = "2027-01-01";
const report = { mode:"daily", date, sections:[{ title:"Belangrijk vandaag",items:[{text:"Test <script>alert('x')</script> & meer", url:"https://example.com/a?q=1&b=2"}]}] };

function fixture(overrides = {}) {
  const calls = [];
  const handler = createDagstartHandler({
    env: { ...env, ...overrides.env },
    now: () => new Date(overrides.now ?? "2027-01-01T07:00:00Z"),
    fetch: async (url, opts) => {
      calls.push({url, opts, mail: JSON.parse(opts.body)});
      if (overrides.throw) throw new Error("transport timeout");
      return new Response(JSON.stringify(overrides.response ?? { id:"mock-id" }), {status: overrides.status ?? 200});
    },
  });
  async function submit(body, opts = {}) {
    const result = { statusCode:0, body:null, headers:{} };
    const timestamp = opts.timestamp ?? String(Math.floor(new Date(overrides.now ?? "2027-01-01T07:00:00Z").getTime()/1000));
    const serialized = typeof body === "string" ? body : JSON.stringify(body);
    const signature = opts.auth ?? sign(null, Buffer.from(`wedeploy-dagstart/v2\n${timestamp}\n${serialized}`,"utf8"), privateKey).toString("base64");
    await handler({method:opts.method ?? "POST", headers:{"content-type":opts.contentType ?? "application/json", "x-dagstart-signed-at":timestamp, "x-dagstart-signature":signature}, body}, {
      setHeader(k,v){ result.headers[k]=v; }, status(c){ result.statusCode=c; return this; }, json(b){ result.body=b; return this; },
    });
    return result;
  }
  return { calls, submit };
}

test("test email uses existing key, exact sender/recipient and inline HTML, never real data", async () => {
  const f=fixture(); const r=await f.submit({mode:"test"});
  assert.equal(r.statusCode,200); assert.equal(r.body.status,"accepted");
  assert.equal(f.calls[0].mail.from,"Wedeploy Dagstart <dagstart@wedeploy.nl>");
  assert.deepEqual(f.calls[0].mail.to,["recipient@wedeploy.nl"]);
  assert.match(f.calls[0].mail.html, /background/); assert.match(f.calls[0].mail.subject,/^TEST/);
  assert.equal(f.calls[0].opts.headers.Authorization,"Bearer mock-only");
  assert.equal(f.calls[0].opts.headers["Idempotency-Key"],"wedeploy-dagstart/test/2027-01-01");
});
test("daily report escapes untrusted HTML, renders sections and keeps fixed recipient", async () => {
  const f=fixture(); assert.equal((await f.submit(report)).statusCode,200);
  const c=f.calls[0]; assert.match(c.mail.html,/&lt;script&gt;/);
  assert.doesNotMatch(c.mail.html,/<script>/); assert.match(c.mail.html,/q=1&amp;b=2/);
  assert.match(c.mail.text,/Belangrijk vandaag/); assert.match(c.mail.subject,/01-01-2027/);
  assert.equal(c.opts.headers["Idempotency-Key"],"wedeploy-dagstart/daily/2027-01-01");
});
test("disabled or wrong authorization never sends", async () => {
  for (const [e, auth, code] of [[{DAGSTART_PUBLIC_KEY:""}, undefined,503],[{}, "invalid-signature",401],[{DAGSTART_PUBLIC_KEY:"short"},undefined,503],[{RESEND_API_KEY_WEDEPLOY:""},undefined,503],[{DAGSTART_RECIPIENT:""},undefined,503],[{DAGSTART_RECIPIENT:"recipient@wedeploy.nl,other@example.com"},undefined,503]]) {
    const f=fixture({env:e}); assert.equal((await f.submit({mode:"test"},{auth})).statusCode,code); assert.equal(f.calls.length,0);
  }
});
test("GET, non-JSON, recipient override and attachments are rejected", async () => {
  const f=fixture(); assert.equal((await f.submit({mode:"test"},{method:"GET"})).statusCode,405);
  assert.equal((await f.submit({mode:"test"},{contentType:"text/plain"})).statusCode,415);
  for (const p of [{mode:"test",to:"other@example.com"},{...report,cc:["other@example.com"]},{...report,attachments:[]},{...report,sections:[{title:"x",items:[{text:"x",url:"javascript:alert(1)"}]}]}, "{", {...report, sections:[{title:"x",items:[{text:"a".repeat(50000)}]}]}]) {
    assert.equal((await f.submit(p)).statusCode,400);
  }
  assert.equal(f.calls.length,0);
});
test("daily is opt-in and limited to Amsterdam date & delivery window", async () => {
  const f=fixture({env:{DAGSTART_DAILY_ENABLED:"false"}}); assert.equal((await f.submit(report)).statusCode,503);
  assert.equal((await f.submit({mode:"test"})).statusCode,200);
  for (const t of ["2026-12-31T23:59:59Z","2027-01-01T12:00:00Z","2027-01-02T07:00:00Z"]) {
    const x=fixture({now:t}); assert.equal((await x.submit(report)).statusCode,409); assert.equal(x.calls.length,0);
  }
  const summer = fixture({now:"2027-06-01T06:00:00Z"});
  assert.equal((await summer.submit({...report,date:"2027-06-01"})).statusCode,200);
});
test("same day and payload reuse idempotency key and test key is separate", async () => {
  const f=fixture(); await f.submit(report); await f.submit(report); await f.submit({mode:"test"});
  assert.equal(f.calls[0].opts.headers["Idempotency-Key"], f.calls[1].opts.headers["Idempotency-Key"]);
  assert.equal(f.calls[0].opts.body, f.calls[1].opts.body);
  assert.notEqual(f.calls[1].opts.headers["Idempotency-Key"], f.calls[2].opts.headers["Idempotency-Key"]);
});
test("provider rejection, conflict and ambiguous acceptance do not claim delivery", async () => {
  for (const [overrides, code, error] of [[{status:400},502,"resend_rejected"],[{status:409},409,"resend_rejected"],[{throw:true},502,"acceptance_unknown"],[{response:{}},502,"acceptance_unknown"]]) {
    const f=fixture(overrides); const r=await f.submit({mode:"test"}); assert.equal(r.statusCode,code); assert.equal(r.body.error,error);
  }
});

test("signatures bind the body and time; altered payload or expired signature never sends", async () => {
  const f=fixture();
  const timestamp=String(Math.floor(new Date("2027-01-01T07:00:00Z").getTime()/1000));
  const signature=sign(null,Buffer.from(`wedeploy-dagstart/v2\n${timestamp}\n${JSON.stringify({mode:"test"})}`),privateKey).toString("base64");
  assert.equal((await f.submit(report,{auth:signature,timestamp})).statusCode,401);
  assert.equal((await f.submit({mode:"test"},{timestamp:String(Number(timestamp)-301)})).statusCode,401);
  assert.equal(f.calls.length,0);
});
