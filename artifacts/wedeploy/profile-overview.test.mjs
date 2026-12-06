import { test } from 'node:test';
import assert from 'node:assert/strict';
import { matchingProfessionals } from './src/data/profileOverview.ts';
import { isProfessionalPublic, validateOpportunities } from './src/data/publication.ts';
import { readFileSync } from 'node:fs';

// Availability and the catalogue change independently of the filter behavior.
const base = { reference: 'TEST-01', status: 'available', approvedForPublication: true, title: 'Test professional', sector: 'projecten', summary: 'Test ervaring', experience: ['Test project'], hours: '32 uur', region: 'Amsterdam', contract: 'Loondienst', preview: 'Test profiel', language: 'nl', engagementTypes: ['loondienst'] };
const profiles = [base,
  { ...base, reference: 'TEST-02', sector: 'facility', engagementTypes: ['zzp'] },
  { ...base, reference: 'TEST-03', engagementTypes: ['loondienst', 'zzp'] },
];
const refs = items => items.map(profile => profile.reference);

test('a professional open to both forms appears in both engagement filters', () => {
  assert.deepEqual(refs(matchingProfessionals(profiles, '', 'loondienst')), ['TEST-01', 'TEST-03']);
  assert.deepEqual(refs(matchingProfessionals(profiles, '', 'zzp')), ['TEST-02', 'TEST-03']);
});
test('combined filters exclude unrelated profiles and permit an empty result', () => {
  assert.deepEqual(refs(matchingProfessionals(profiles, 'projecten', 'zzp')), ['TEST-03']);
  assert.deepEqual(matchingProfessionals(profiles, 'techniek', 'loondienst'), []);
  assert.deepEqual(matchingProfessionals(profiles, '', ''), profiles);
});
test('a larger catalogue keeps all matching content available without truncation', () => {
  const larger = Array.from({ length: 13 }, (_, i) => ({ ...base, reference: 'TEST-' + i }));
  const results = matchingProfessionals(larger, 'projecten', 'loondienst');
  assert.equal(results.length, 13);
  assert.equal(new Set(refs(results)).size, 13);
});
test('public profiles reject empty previews, unknown engagement types and unknown languages', () => {
  assert.doesNotThrow(() => validateOpportunities([], profiles));
  assert.throws(() => validateOpportunities([], [{ ...base, preview: '' }]), /empty preview/);
  assert.throws(() => validateOpportunities([], [{ ...base, engagementTypes: ['unknown'] }]), /engagement type/);
  assert.throws(() => validateOpportunities([], [{ ...base, language: 'unknown' }]), /invalid language/);
  assert.doesNotThrow(() => validateOpportunities([], [{ ...base, language: 'en' }]));
});
test('the maintained catalogue is valid and draft profiles do not become public', () => {
  const { professionals } = JSON.parse(readFileSync(new URL('./src/content/opportunities.json', import.meta.url), 'utf8'));
  assert.doesNotThrow(() => validateOpportunities([], professionals));
  const visible = professionals.filter(isProfessionalPublic);
  for (const profile of professionals.filter(profile => profile.status === 'draft' || !profile.approvedForPublication)) {
    assert(!visible.includes(profile));
  }
  assert.equal(isProfessionalPublic({ ...base, status: 'draft' }), false);
  assert.equal(isProfessionalPublic({ ...base, status: 'unavailable' }), false);
  assert.equal(isProfessionalPublic({ ...base, approvedForPublication: false }), false);
});
