// Rules: score the lead, guess which service fits, and flag things to check on the call.
// Edit the tables below to change how leads are scored.

const BUDGET = { 'under-5k': 5, '5-15k': 15, '15-50k': 25, '50k-plus': 30, unsure: 8 };
const TIMELINE = { asap: 20, '1-3m': 18, '3-6m': 10, exploring: 3 };
const SIZE = { '1-10': 8, '11-50': 18, '51-200': 22, '200+': 20 };

// Keywords (EN + DE) that hint at what the business really needs
const SIGNALS = {
  automation: ['manual', 'manually', 'copy', 'paste', 'excel', 'spreadsheet', 'invoice', 'data entry', 'onboarding', 'report', 'repetitive', 'every day', 'every week', 'follow up', 'follow-up', 'email', 'schedule', 'shift', 'approval',
    'manuell', 'rechnung', 'tabelle', 'abtippen', 'eingabe', 'bericht', 'wiederholt', 'jeden tag', 'freigabe', 'schicht'],
  rag: ['document', 'documents', 'pdf', 'contract', 'manual ', 'policy', 'policies', 'knowledge', 'wiki', 'search', 'find information', 'regulation', 'handbook', 'sop',
    'dokument', 'vertrag', 'verträge', 'richtlinie', 'wissen', 'suchen', 'handbuch', 'unterlagen', 'akten'],
  chatbot: ['customer question', 'customers ask', 'support', 'faq', 'chat', 'website visitor', 'ticket', 'inquiries', 'enquiries', 'phone calls', 'same questions', 'whatsapp',
    'kundenfragen', 'anfragen', 'kundenservice', 'telefon', 'gleichen fragen'],
  integration: ['crm', 'erp', 'hubspot', 'salesforce', 'sap', 'pipedrive', 'datev', 'shopify', 'api', 'connect', 'sync', 'between tools', 'notion', 'jira',
    'verbinden', 'schnittstelle', 'abgleich'],
};
const SENSITIVE_INDUSTRY = ['health', 'medical', 'clinic', 'physio', 'therap', 'dental', 'care', 'psych', 'pharma', 'law', 'legal', 'tax', 'finance', 'bank', 'insurance', 'hr', 'recruit',
  'gesundheit', 'arzt', 'praxis', 'pflege', 'zahn', 'klinik', 'kanzlei', 'recht', 'steuer', 'finanz', 'versicherung', 'personal'];

const LABEL = { automation: 'Automation workflow', rag: 'RAG (AI on documents)', chatbot: 'Chatbot system', integration: 'MCP / tool integration', unsure: 'Not sure' };

return $input.all().map((item) => {
  const lead = item.json.lead;
  const text = ` ${[lead.business, lead.pain, lead.want, lead.goal, lead.tools].filter(Boolean).join(' ').toLowerCase()} `;

  // 1. Which needs show up in what they wrote?
  const hits = {};
  for (const [cat, words] of Object.entries(SIGNALS)) {
    hits[cat] = words.filter((w) => text.includes(w));
  }
  const ranked = Object.entries(hits).map(([cat, w]) => [cat, w.length]).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]);
  const signalled = ranked.map(([c]) => c);
  const topSignal = signalled[0] ?? null;

  // 2. Asked vs. signalled — this is where our "what you need" pitch comes from
  const asked = lead.wantType;
  const mismatch = asked !== 'unsure' && topSignal && topSignal !== asked && !signalled.slice(0, 2).includes(asked);

  // 3. Fit score (0–100)
  let score = (BUDGET[lead.budget] ?? 0) + (TIMELINE[lead.timeline] ?? 0) + (SIZE[lead.size] ?? 0);
  if ((lead.pain || '').length > 120) score += 8;   // they described the problem properly
  if (lead.tools) score += 5;                         // we know their stack
  if (lead.website) score += 4;
  if (signalled.length) score += 5;
  score = Math.min(100, score);
  const tier = score >= 65 ? 'A' : score >= 45 ? 'B' : 'C';

  // 4. Flags to check on the call
  const flags = [];
  const industry = (lead.industry || '').toLowerCase();
  if (SENSITIVE_INDUSTRY.some((w) => industry.includes(w))) flags.push('Sensitive data / regulated industry — plan GDPR, EU hosting, no training on client data.');
  if (lead.budget === 'under-5k') flags.push('Small budget — propose a narrow pilot or a fixed-price first step.');
  if (lead.budget === 'unsure') flags.push('Budget unclear — ask for a range on the call.');
  if (lead.timeline === 'exploring') flags.push('Only exploring — focus the call on education and one quick win.');
  if (mismatch) flags.push(`They asked for "${LABEL[asked]}", but their description points to "${LABEL[topSignal]}". Prepare both and explain the difference.`);
  if (!mismatch && topSignal && asked !== 'unsure' && topSignal !== asked) flags.push(`Asked for "${LABEL[asked]}", and their description points even more to "${LABEL[topSignal]}" — consider combining both.`);
  if (asked === 'unsure') flags.push('They are unsure what they need — lead with diagnosis, not a product.');
  if (!lead.tools) flags.push('Current tools unknown — ask about their stack.');
  if ((lead.pain || '').length < 40) flags.push('Problem description is thin — ask for a concrete example of the task.');

  const rules = {
    score, tier,
    askedFor: LABEL[asked] ?? asked,
    signalled: signalled.map((c) => LABEL[c]),
    keywordHits: Object.fromEntries(Object.entries(hits).filter(([, w]) => w.length)),
    mismatch: Boolean(mismatch),
    flags,
  };
  return { json: { ...item.json, rules } };
});
