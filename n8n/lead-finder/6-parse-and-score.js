// Turn the LLM answer into a clean database row. Mode: "Run Once for Each Item".
const p = $('Build LLM request').item.json;  // this company's data (before the Ollama step)
const s = $('Settings').first().json;
const raw = String($input.item.json.content ?? ''); // answer from the Ollama step

let a = {};
try { a = JSON.parse(raw); } catch {
  const m = raw.match(/\{[\s\S]*\}/);           // model wrapped the JSON in text → take the {...} part
  try { a = m ? JSON.parse(m[0]) : {}; } catch { a = {}; }
}
const str = (v, n = 2000) => (typeof v === 'string' && v.trim() && v.trim().toLowerCase() !== 'null' ? v.trim().slice(0, n) : null);
const arr = (v) => (Array.isArray(v) ? v.map((x) => str(String(x), 300)).filter(Boolean).slice(0, 6) : []);
const SERVICES = ['automation', 'rag', 'chatbot', 'integration', 'none'];

let score = Number.isFinite(Number(a.fit_score)) ? Math.round(Number(a.fit_score)) : null;
if (score != null) score = Math.max(0, Math.min(100, score));
if (score != null && !p.website_ok) score = Math.min(score, 40);   // can't judge well without a website
const llmOk = Object.keys(a).length > 0;

return {
  json: {
    place_id: p.place_id, name: p.name, address: p.address, website: p.website, phone: p.phone, maps_url: p.maps_url,
    rating: p.rating, review_count: p.review_count, categories: p.categories,
    search_niche: s.search.niche, search_location: s.search.location, language: s.search.language === 'de' ? 'de' : 'en',
    website_ok: p.website_ok, emails: p.emails,
    contact_name: str(a.contact_name, 200), contact_role: str(a.contact_role, 200),
    summary: str(a.summary), pain_points: arr(a.pain_points),
    recommended_service: SERVICES.includes(a.recommended_service) ? a.recommended_service : null,
    fit_score: score, fit_reason: str(a.fit_reason),
    personal_hook: str(a.personal_hook, 500),
    email_subject: str(a.email_subject, 200), email_body: str(a.email_body, 3000),
    linkedin_note: str(a.linkedin_note, 300), call_opener: str(a.call_opener, 500),
    status: 'new',
    notes: llmOk ? null : 'LLM answer could not be read — research again or fill in by hand.',
  },
};
