const { test } = require('node:test');
const assert = require('node:assert/strict');
const handler = require('./kandidaatinformatie.ts').default;
const password = 'test-only-password-123';
const auth = 'Basic ' + Buffer.from('kandidaat:' + password).toString('base64');
async function request(headers = {}, query = {}, method = 'GET') {
  const result = { headers: {}, code: 200, body: null };
  const res = { setHeader(k,v){result.headers[k]=v}, status(code){result.code=code;return this}, send(body){result.body=body;return this}, end(){return this} };
  await handler({headers,query,method},res);
  return result;
}
test('candidate page fails closed and protects documents', async () => {
  delete process.env.CANDIDATE_PAGE_PASSWORD;
  assert.equal((await request()).code,503);
  process.env.CANDIDATE_PAGE_PASSWORD=password;
  assert.equal((await request()).code,401);
  assert.equal((await request({authorization:'Basic wrong'},{document:'arbeidsovereenkomst'})).code,401);
  const page=await request({authorization:auth});
  assert.equal(page.code,200);
  assert.match(page.body,/Je eerste werkdag/);
  assert.match(page.body,/noindex,nofollow/);
  assert.equal(page.headers['Cache-Control'],'private, no-store');
  assert.equal((await request({authorization:auth},{document:'unknown'})).code,404);
  assert.equal((await request({authorization:auth},{},'POST')).code,405);
  process.env.CANDIDATE_CONTRACT_URL='https://private.example/contract';
  const original=global.fetch;
  try {
    global.fetch=async()=>new Response('%PDF-test',{headers:{'content-type':'application/pdf'}});
    const pdf=await request({authorization:auth},{document:'arbeidsovereenkomst'});
    assert.equal(pdf.code,200);
    assert.equal(pdf.headers['Content-Type'],'application/pdf');
    assert.match(pdf.headers['Content-Disposition'],/attachment/);
    assert.equal((await request({}, {document:'arbeidsovereenkomst'})).code,401);
  } finally { global.fetch=original; delete process.env.CANDIDATE_CONTRACT_URL; delete process.env.CANDIDATE_PAGE_PASSWORD; }
});
