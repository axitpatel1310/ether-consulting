// Turn the database rows into one item per lead, and double-check them.
const REQUIRED = ['name', 'email', 'company', 'industry', 'country', 'size', 'business', 'pain', 'wantType', 'budget', 'timeline'];

const rows = $input.all().map((i) => i.json).filter((r) => r && r.id); // ignore the empty item n8n gives for "no rows"

return rows.map((r) => {
  const slug = String(r.company || 'lead').toLowerCase().normalize('NFKD').replace(/[^\w]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'lead';
  const lead = {
    dbId: r.id,                                                   // used to mark the row afterwards
    id: `${String(r.created_at).slice(0, 10)}_${slug}_${r.id.slice(0, 4)}`, // used as the plan's filename
    receivedAt: r.created_at,
    name: r.name, email: r.email, company: r.company, role: r.role, website: r.website,
    industry: r.industry, country: r.country, size: r.size,
    business: r.business, tools: r.tools, pain: r.pain,
    wantType: r.want_type, want: r.want, goal: r.goal,
    budget: r.budget, timeline: r.timeline,
    language: r.language || r.site_language || 'en',
  };
  for (const k of Object.keys(lead)) if (lead[k] == null) lead[k] = '';
  const errors = REQUIRED.filter((k) => !lead[k]).map((k) => `missing:${k}`);
  return { json: { valid: errors.length === 0, errors, lead } };
});
