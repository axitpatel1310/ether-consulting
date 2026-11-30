// One Markdown report per run, best leads first — open it, pick who to contact.
const s = $('Settings').first().json;
const rows = $input.all().map((i) => i.json).flat().filter((r) => r && r.place_id)
  .sort((a, b) => (b.fit_score ?? -1) - (a.fit_score ?? -1));
const { niche, location } = s.search;
const date = new Date().toISOString().slice(0, 10);
const slug = `${niche}-${location}`.toLowerCase().normalize('NFKD').replace(/[^\w]+/g, '-').replace(/^-|-$/g, '').slice(0, 50);
const SERVICE = { automation: 'Automation', rag: 'RAG (documents)', chatbot: 'Chatbot', integration: 'MCP / integration', none: '—' };
const cell = (v) => String(v ?? '—').replace(/\|/g, '/').replace(/\n/g, ' ');

const lead = (r, i) => `## ${i + 1}. ${r.name} — ${r.fit_score ?? '?'}/100

| | |
|---|---|
| Website | ${r.website || '—'} |
| Phone | ${r.phone || '—'} |
| Email(s) found | ${r.emails?.length ? r.emails.join(', ') : '—'} |
| Contact | ${r.contact_name ? `${r.contact_name}${r.contact_role ? ` (${r.contact_role})` : ''}` : '—'} |
| Google | ${r.rating ?? '—'} ★ (${r.review_count ?? 0} reviews) · [Maps](${r.maps_url || '#'}) |
| Best fit | ${SERVICE[r.recommended_service] || '—'} |

**What they do:** ${r.summary || '—'}

**Why this score:** ${r.fit_reason || '—'}

**Likely pain points:**
${(r.pain_points || []).map((x) => `- ${x}`).join('\n') || '- —'}

**Opening hook:** ${r.personal_hook || '—'}

<details><summary>Draft email</summary>

**Subject:** ${r.email_subject || '—'}

${r.email_body || '—'}

</details>

<details><summary>LinkedIn note & call opener</summary>

**LinkedIn:** ${r.linkedin_note || '—'}

**Call:** ${r.call_opener || '—'}

</details>
${r.notes ? `\n> ⚠️ ${r.notes}\n` : ''}`;

const md = `# Lead finder — ${niche} in ${location} (${date})

${rows.length} new companies researched. **All text is AI-drafted: check every fact before you send anything.**
Update each lead's \`status\` in Supabase → Table Editor → prospects (reviewed → contacted → replied → meeting).

| # | Company | Score | Best fit | Contact | Email found |
|---|---|---|---|---|---|
${rows.map((r, i) => `| ${i + 1} | ${cell(r.name)} | ${r.fit_score ?? '?'} | ${SERVICE[r.recommended_service] || '—'} | ${cell(r.contact_name)} | ${r.emails?.length ? '✔' : '—'} |`).join('\n')}

---

${rows.map(lead).join('\n---\n\n')}
`;
const fileName = `prospects_${date}_${slug}.md`;
return [{
  json: { fileName, filePath: `${s.outputDir}/${fileName}`, count: rows.length },
  binary: { data: { data: Buffer.from(md, 'utf8').toString('base64'), mimeType: 'text/markdown', fileName, fileExtension: 'md' } },
}];
