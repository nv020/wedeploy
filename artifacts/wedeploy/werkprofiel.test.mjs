import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { Script } from 'node:vm';
import ts from 'typescript';

const source = readFileSync(new URL('../../api/werkprofiel-test.ts', import.meta.url), 'utf8');
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
const { default: handler } = await import('data:text/javascript;base64,' + Buffer.from(js).toString('base64'));

test('work profile demo is protected, private and has a complete questionnaire', () => {
  const previous = process.env.WEDEPLOY_WERKPROFIEL_HASH;
  const password = 'fictional-test-only';
  const auth = 'Basic ' + Buffer.from('wedeploy:' + password).toString('base64');
  process.env.WEDEPLOY_WERKPROFIEL_HASH = createHash('sha256').update(password).digest('hex');
  function request(method, authorization) {
    const result = { headers: {}, code: 0, body: '' };
    const res = {
      setHeader(k,v) { result.headers[k] = v; return this; },
      status(code) { result.code=code; return this; },
      send(body) { result.body=body; return this; },
      end() { return this; }
    };
    handler({ method, headers: { authorization } }, res);
    return result;
  }
  try {
    assert.equal(request('GET').code, 401);
    assert.equal(request('GET','Basic '+Buffer.from('wedeploy:wrong').toString('base64')).code,401);
    assert.equal(request('POST',auth).code,405);
    assert.equal(request('HEAD',auth).code,200);
    const good = request('GET',auth);
    assert.equal(good.code,200);
    assert.match(good.headers['Cache-Control'],/no-store/);
    assert.match(good.headers['X-Robots-Tag'],/noindex/);
    assert.match(good.headers['Content-Security-Policy'],/frame-ancestors 'none'/);
    assert.ok(!good.body.includes(password));
    const script = good.body.match(/<script nonce="[^"]+">([\s\S]*)<\/script>/)[1];
    new Script(script);
    const groups = JSON.parse(script.slice('const groups='.length,script.indexOf(';let groupIndex')));
    assert.equal(groups.length,5);
    assert.equal(groups.flatMap(g=>g.questions).length,30);
    assert.doesNotMatch(good.body,/googletagmanager|clarity\.ms|localStorage|sessionStorage/);
    process.env.WEDEPLOY_WERKPROFIEL_HASH='invalid';
    assert.equal(request('GET',auth).code,503);
  } finally {
    if (previous === undefined) delete process.env.WEDEPLOY_WERKPROFIEL_HASH;
    else process.env.WEDEPLOY_WERKPROFIEL_HASH=previous;
  }
});
