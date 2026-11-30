#!/usr/bin/env node
/**
 * Tests the form → Supabase connection step by step.
 *
 *   node test-form.mjs                     (website checks + one test submission)
 *   node test-form.mjs YOUR_SECRET_KEY     (also checks n8n's access and marks the test row)
 *
 * Run it from the ai-consulting folder. Reads website/src/config.ts — no .env needed.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const secret = process.argv[2] || '';
const green = (s) => `\x1b[32m${s}\x1b[0m`, red = (s) => `\x1b[31m${s}\x1b[0m`, dim = (s) => `\x1b[2m${s}\x1b[0m`;
let failed = false;
const pass = (m) => console.log(green('  ✔ ') + m);
const fail = (m, fix) => { failed = true; console.log(red('  ✘ ') + m); if (fix) console.log(dim('    → ' + fix)); };
const done = () => { console.log(failed ? red('\nFix the first ✘ and run again.\n') : green('\nAll checks passed — the website form will work.\n')); process.exit(failed ? 1 : 0); };

// ── 1. Read website/src/config.ts ───────────────────────────────────────────
console.log('\n1. Website settings (website/src/config.ts)');
const cfgPath = path.join(here, 'website', 'src', 'config.ts');
if (!fs.existsSync(cfgPath)) { fail('website/src/config.ts not found', 'Run this from the ai-consulting folder'); done(); }
const cfg = fs.readFileSync(cfgPath, 'utf8');
const get = (k) => (cfg.match(new RegExp(`${k}:\\s*['"\`]([^'"\`]+)['"\`]`)) || [])[1] || '';
const url = get('supabaseUrl').replace(/\/$/, '');
const key = get('supabaseKey');
if (!url || url.includes('YOUR-PROJECT')) fail('supabaseUrl is not set', 'Supabase → Project Settings → API → Project URL');
else pass(`supabaseUrl: ${url}`);
if (!key || key.startsWith('PASTE')) fail('supabaseKey is not set', 'Supabase → Project Settings → API Keys → publishable key (or legacy "anon" key)');
else if (key.startsWith('sb_secret_') || /service_role/.test(Buffer.from(key.split('.')[1] || '', 'base64').toString())) {
  fail('supabaseKey is a SECRET key — never put that in the website!', 'Use the publishable / anon key in config.ts. The secret key belongs only in n8n.');
} else pass(`supabaseKey: ${key.slice(0, 14)}…`);
if (failed) done();

const table = `${url}/rest/v1/consultation_requests`;
async function call(method, u, apikey, body) {
  const headers = { apikey, 'Content-Type': 'application/json', Prefer: 'return=minimal' };
  if (apikey.startsWith('eyJ')) headers.Authorization = `Bearer ${apikey}`;
  try {
    const res = await fetch(u, { method, headers, body: body ? JSON.stringify(body) : undefined });
    const text = await res.text();
    let json; try { json = JSON.parse(text); } catch {}
    return { status: res.status, json, text };
  } catch (e) { return { error: e.cause?.code || e.message }; }
}
const why = (r) => r.error ? `could not connect (${r.error})` : `HTTP ${r.status} ${(r.json?.message || r.text || '').slice(0, 160)}`;

// ── 2. Is the table there and locked down? ──────────────────────────────────
console.log('\n2. Database table & security');
const read = await call('GET', `${table}?select=id&limit=1`, key);
if (read.error) fail(`Supabase not reachable: ${read.error}`, 'Check supabaseUrl (https://<project>.supabase.co) and your internet');
else if (read.status === 404 || read.json?.code === '42P01' || read.json?.code === 'PGRST205') fail('Table consultation_requests does not exist', 'Run supabase/schema.sql in Supabase → SQL Editor');
else if (read.status === 401 && /api key/i.test(read.text)) fail('Supabase rejected the key', 'Copy the publishable/anon key again into config.ts');
else if (read.status === 401 || read.status === 403 || read.json?.code === '42501') pass('Table exists, and the public key cannot read it (correct)');
else if (read.status === 200) fail('The public key can READ the table — anyone could see your leads!', 'Run supabase/schema.sql again (it revokes read access)');
else fail(`Unexpected: ${why(read)}`);

// ── 3. Validation ───────────────────────────────────────────────────────────
console.log('\n3. Validation');
const bad = await call('POST', table, key, { name: 'connection test', consent: true });
if (bad.status === 400) pass('Incomplete submission rejected by the database');
else if (bad.status === 201) fail('Incomplete submission was ACCEPTED', 'Run supabase/schema.sql again (it adds the required-field rules)');
else fail(`Unexpected: ${why(bad)}`);

// ── 4. Real test submission ─────────────────────────────────────────────────
console.log('\n4. Test submission (adds one row)');
const stamp = new Date().toISOString();
const sample = {
  name: 'TEST – delete me', email: 'test@example.com', company: `Form Test ${stamp.slice(11, 19)}`, role: 'Tester',
  website: null, industry: 'Testing', country: 'Germany', size: '1-10',
  business: 'Automated connection test from test-form.mjs', tools: null,
  pain: 'This is a test submission. We copy data from emails into Excel manually every day.',
  want_type: 'automation', want: null, goal: null, budget: 'unsure', timeline: 'exploring',
  language: 'en', site_language: 'en', page: 'test-form.mjs', consent: true,
};
const ok = await call('POST', table, key, sample);
if (ok.status === 201) pass(`Saved → Supabase → Table Editor → consultation_requests ("${sample.company}")`);
else fail(`Submission refused: ${why(ok)}`, ok.json?.code === '42501' ? 'Run supabase/schema.sql again (it grants insert to the public key)' : undefined);

// ── 5. n8n access ───────────────────────────────────────────────────────────
console.log('\n5. n8n access (secret key)');
if (!secret) {
  console.log(dim('  – skipped (run  node test-form.mjs YOUR_SECRET_KEY  to test the key you put in n8n)'));
} else {
  const list = await call('GET', `${table}?status=eq.new&order=created_at.asc&select=id,company`, secret);
  if (list.status === 200 && Array.isArray(list.json)) {
    const mine = list.json.find((r) => r.company === sample.company);
    pass(`Secret key works — ${list.json.length} new request(s)${ok.status === 201 ? (mine ? ', test row found' : ', test row NOT found') : ''}`);
    if (mine) {
      const m = await call('PATCH', `${table}?id=eq.${mine.id}`, secret, { status: 'invalid', notes: 'test row from test-form.mjs' });
      if (m.status === 204 || m.status === 200) pass('Test row marked "invalid" so n8n skips it (you can delete it in the Table Editor)');
      else fail(`Could not update the test row: ${why(m)}`);
    }
  } else fail(`Secret key rejected: ${why(list)}`, 'Use the secret (sb_secret_…) or legacy service_role key from Project Settings → API');
}
done();
