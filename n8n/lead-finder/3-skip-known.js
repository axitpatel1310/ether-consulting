// Drop businesses already saved in Supabase (from earlier runs), so you never research a company twice.
const s = $('Settings').first().json;
const found = $input.all().map((i) => i.json);
if (!found.length) return [];

const ids = found.map((p) => `"${p.place_id.replace(/"/g, '')}"`).join(',');
let known = [];
try {
  known = await this.helpers.httpRequest({
    method: 'GET', json: true, timeout: 20000,
    url: `${s.prospectsUrl}?select=place_id&place_id=in.(${encodeURIComponent(ids)})`,
    headers: s.supabaseHeaders,
  });
} catch (e) {
  const body = e.response?.body; const msg = body?.message || e.message;
  throw new Error(`Supabase check failed: ${msg} — did you run supabase/prospects.sql and paste the SECRET key in Settings?`);
}
const knownIds = new Set(known.map((r) => r.place_id));
const fresh = found.filter((p) => !knownIds.has(p.place_id));
console.log(`Google found ${found.length}, already known ${knownIds.size}, new ${fresh.length}`);
return fresh.map((p) => ({ json: p }));
