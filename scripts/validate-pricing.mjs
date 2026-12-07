#!/usr/bin/env node
// Checks pricing.json before it goes live. Every branchdiff version, old ones included, reads this file, so a
// broken push breaks prices everywhere at once. Rules match how clients read it:
// - "v" must be major 1 (clients show only a page link for any other major);
// - each plan needs id, name and at least one price with a bdt or usd string;
// - every link must be https. An unfinished "<...>" part (a form not made yet) is allowed but reported,
//   because clients hide that button until it is filled in.
// Usage: node scripts/validate-pricing.mjs [pricing.json]   |   node scripts/validate-pricing.mjs --self-test
import { readFileSync } from 'node:fs';

export function validatePricing(data) {
  const errors = [];
  const warnings = [];
  if (!data || typeof data !== 'object' || Array.isArray(data)) return { errors: ['not a JSON object'], warnings };
  if (typeof data.v !== 'number' || Math.floor(data.v) !== 1) errors.push(`"v" must be 1 (got ${JSON.stringify(data.v)})`);
  if (!Array.isArray(data.plans) || data.plans.length === 0) errors.push('"plans" must be a non-empty list');
  for (const [i, p] of (Array.isArray(data.plans) ? data.plans : []).entries()) {
    const at = `plans[${i}]${p && p.id ? ` (${p.id})` : ''}`;
    if (!p || typeof p !== 'object') { errors.push(`${at} is not an object`); continue; }
    if (typeof p.id !== 'string' || !p.id) errors.push(`${at}: missing "id"`);
    if (typeof p.name !== 'string' || !p.name) errors.push(`${at}: missing "name"`);
    const prices = p.prices && typeof p.prices === 'object' ? Object.values(p.prices) : [];
    if (!prices.some((t) => t && (typeof t.bdt === 'string' || typeof t.usd === 'string'))) errors.push(`${at}: needs a price with "bdt" or "usd" text`);
    for (const t of prices) {
      for (const k of ['bdt', 'usd']) if (t && k in t && typeof t[k] !== 'string') errors.push(`${at}: "${k}" must be text like "৳299", not a number`);
    }
  }
  const walk = (v, path) => {
    if (Array.isArray(v)) return v.forEach((x, i) => walk(x, `${path}[${i}]`));
    if (v && typeof v === 'object') return Object.entries(v).forEach(([k, x]) => walk(x, path ? `${path}.${k}` : k));
    if (typeof v !== 'string' || !/(^|\.)(url|\w+Url)$/.test(path)) return;
    if (/<[^>]*>/.test(v)) { warnings.push(`${path} is unfinished (${v.match(/<[^>]*>/)[0]}); its button stays hidden`); return; }
    let ok = false;
    try { ok = new URL(v).protocol === 'https:'; } catch { /* not a URL */ }
    if (!ok) errors.push(`${path} must be an https link (got ${v})`);
  };
  walk(data, '');
  return { errors, warnings };
}

function selfTest() {
  const good = { v: 1, plans: [{ id: 'pro', name: 'Pro', prices: { month: { bdt: '৳299' } } }], request: { issueUrl: 'https://x.dev/i?a={account}' } };
  const cases = [
    [good, 0],
    [{ ...good, v: 2 }, 1],
    [{ ...good, plans: [{ id: 'pro', prices: { month: { bdt: 299 } } }] }, 3],
    [{ ...good, request: { issueUrl: 'javascript:alert(1)' } }, 1],
    [{ ...good, refund: { url: 'http://x.dev' } }, 1],
    [{ ...good, request: { formUrl: 'https://docs.google.com/forms/d/e/<id>/viewform' } }, 0],
  ];
  let failed = 0;
  for (const [data, want] of cases) {
    const got = validatePricing(data).errors.length;
    if (got !== want) { failed++; console.error(`self-test: expected ${want} errors, got ${got} for ${JSON.stringify(data)}`); }
  }
  console.log(failed ? `self-test: ${failed} failed` : `self-test: ${cases.length} cases ok`);
  return failed ? 1 : 0;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  if (process.argv[2] === '--self-test') process.exit(selfTest());
  const file = process.argv[2] ?? 'pricing.json';
  let data;
  try { data = JSON.parse(readFileSync(file, 'utf8')); } catch (e) { console.error(`${file}: ${e.message}`); process.exit(1); }
  const { errors, warnings } = validatePricing(data);
  for (const w of warnings) console.warn(`warning: ${w}`);
  for (const e of errors) console.error(`error: ${e}`);
  console.log(errors.length ? `${file}: ${errors.length} error(s)` : `${file}: ok`);
  process.exit(errors.length ? 1 : 0);
}
