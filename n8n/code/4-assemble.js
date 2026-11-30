// Combine lead data + rules + LLM plan into one Markdown file for the founders to review.
// Mode: "Run Once for Each Item" — so in the loop it always uses the current lead.
// OUTPUT_DIR must be inside n8n's allowed folder (Docker setup below: /home/node/.n8n-files).
const OUTPUT_DIR = '/home/node/.n8n-files'; // = the ./leads folder on your computer (see docker-compose.yml)

const prep = $('Build LLM request').item.json;  // lead + rules of THIS lead
const { lead, rules } = prep;
const api = $input.item.json;
const plan = String(api.content ?? '').trim() || '_Ollama returned no text — check the "Ollama" step._';

const lines = (o) => Object.entries(o).filter(([, v]) => v !== '' && v != null).map(([k, v]) => `| ${k} | ${String(v).replace(/\n/g, ' ').replace(/\|/g, '/')} |`).join('\n');

const md = `---
id: ${lead.id}
status: draft            # draft → reviewed → pitched → won / lost
received: ${lead.receivedAt}
company: "${(lead.company || '').replace(/"/g, "'")}"
contact: "${(lead.name || '').replace(/"/g, "'")} <${lead.email}>"
score: ${rules.score}
tier: ${rules.tier}
call_language: ${lead.language}
reviewed_by:
---

# ${lead.company} — consultation prep

> **Draft generated automatically.** Read it, correct it, then change \`status\` to \`reviewed\` before the call.

## At a glance

| | |
|---|---|
| Contact | ${lead.name}${lead.role ? `, ${lead.role}` : ''} — ${lead.email} |
| Company | ${lead.company} · ${lead.industry} · ${lead.size} people · ${lead.country} |
| Website | ${lead.website || '—'} |
| Asked for | ${rules.askedFor} |
| Our rules suggest | ${rules.signalled.join(', ') || '—'} |
| Budget / timeline | ${lead.budget} / ${lead.timeline} |
| Fit score | **${rules.score}/100 (Tier ${rules.tier})** |

### Flags from the rules
${rules.flags.length ? rules.flags.map((f) => `- ${f}`).join('\n') : '- None'}

---

${plan}

---

## Our edits / notes after review

- 

## Raw form answers

| Field | Answer |
|---|---|
${lines({ business: lead.business, tools: lead.tools, pain: lead.pain, wantType: lead.wantType, want: lead.want, goal: lead.goal, budget: lead.budget, timeline: lead.timeline, language: lead.language })}
`;

const fileName = `${lead.id}.md`;
return {
  json: { id: lead.id, dbId: lead.dbId, fileName, filePath: `${OUTPUT_DIR}/${fileName}`, score: rules.score, tier: rules.tier },
  binary: { data: { data: Buffer.from(md, 'utf8').toString('base64'), mimeType: 'text/markdown', fileName, fileExtension: 'md' } },
};
