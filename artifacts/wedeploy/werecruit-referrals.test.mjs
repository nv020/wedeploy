import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getOpenWerecruitReferrals } from './src/data/werecruit-referrals.ts';

const record = {
  slug: 'test-vaste-functie', reference: 'TEST-1', title: 'Testfunctie', sector: 'facility',
  location: 'Amsterdam', contract: 'jaarcontract', summary: 'Test', publishedAt: '2026-12-29T00:00:00+01:00',
  closesAt: '2027-02-01T00:00:00+01:00'
};
test('approved employment cross-listing uses the Werecruit detail route and publication window', () => {
  assert.deepEqual(getOpenWerecruitReferrals(Date.parse('2026-12-28T22:59:59Z'), [record]), []);
  const [job] = getOpenWerecruitReferrals(Date.parse('2026-12-29T13:00:00Z'), [record]);
  assert.equal(job.href, 'https://www.werecruit.nl/vacatures/test-vaste-functie');
  assert.equal(job.reference, 'TEST-1');
  assert.equal(job.sector, 'facility');
  assert.equal(job.contract, 'jaarcontract');
  assert.deepEqual(getOpenWerecruitReferrals(Date.parse('2027-01-31T23:00:00Z'), [record]), []);
});
