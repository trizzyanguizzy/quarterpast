import assert from 'node:assert'; import { fit, month } from './src/plan.mjs'; import { SNACKS, PRESETS, byId } from './src/snacks.mjs';
// Fixed numbers on purpose, so changing site.config.mjs never breaks publishing.
const P = { tooFew: 15, free: 40, two: 150, smallFee: 79, waive: 350, share: .1, shareFrom: 400, tax: .07 };
assert.equal(fit(P, 14).kind, 'no'); assert.equal(fit(P, 15).kind, 'small'); assert.equal(fit(P, 39).kind, 'small'); assert.equal(fit(P, 40).kind, 'free'); assert.equal(fit(P, 150).machines, 2);
assert.equal(month(P, 20, 349).fee, 79); assert.equal(month(P, 20, 350).fee, 0); assert.equal(month(P, 60, 100).fee, 0);
assert.equal(month(P, 60, 399).share, 0); assert.equal(month(P, 60, 535).share, 50); assert.equal(month(P, 60, 535).tax, 35);
assert.equal(new Set(SNACKS.map(s => s.id)).size, SNACKS.length);
for (const [n, ids] of Object.values(PRESETS)) { assert.equal(ids.length, 20, n); ids.forEach((id, i) => assert.equal(byId[id]?.kind, i < 12 ? 's' : 'd', n + ' ' + id)); }
const water = byId.water.price; assert(SNACKS.filter(s => s.kind === 'd').every(s => s.price >= water), 'water must be the cheapest drink');
console.log('tests pass');
