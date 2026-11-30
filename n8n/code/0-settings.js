// ── Settings ── fill these in once (Supabase → Project Settings → API).
// SECRET_KEY: the "secret" key (sb_secret_…) or the legacy "service_role" key.
// Never put this key in the website — it can read and change all rows.
const SUPABASE_URL = 'https://YOUR-PROJECT.supabase.co';
const SECRET_KEY = 'PASTE-YOUR-SECRET-OR-SERVICE-ROLE-KEY';
const BATCH_SIZE = 20; // max leads per run

const base = SUPABASE_URL.replace(/\/$/, '');
if (SECRET_KEY.startsWith('PASTE') || base.includes('YOUR-PROJECT')) {
  throw new Error('Fill in SUPABASE_URL and SECRET_KEY in the "Settings" step first.');
}
// Legacy keys are JWTs ("eyJ…") and also go in the Authorization header; new sb_secret_ keys only in apikey.
const headers = { apikey: SECRET_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' };
if (SECRET_KEY.startsWith('eyJ')) headers.Authorization = `Bearer ${SECRET_KEY}`;

return [{
  json: {
    tableUrl: `${base}/rest/v1/consultation_requests`,
    headers,
    batchSize: BATCH_SIZE,
  },
}];
