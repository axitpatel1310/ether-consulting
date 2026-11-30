// Build the prompt for the "Ollama" step: research the company and draft a first message. Mode: "Run Once for Each Item".
const p = $input.item.json;
const s = $('Settings').first().json;
const lang = s.search.language === 'de' ? 'German (formal "Sie")' : 'English';

const SYSTEM = `You research potential clients for ${s.companyName}, a small AI consultancy (a strategy consultant with 9 years of consulting experience and an AI engineer).
We build: automation workflows, RAG (AI that answers from a company's own documents), MCP/tool integrations, and chatbot systems.
Our approach: understand the business first, then recommend what it actually needs. First step is always a free 30-minute diagnosis call.

Analyse the PROSPECT below using ONLY the given data. Never invent facts, numbers, names or clients. If something is unknown, say so or use null.
Return ONLY a JSON object with exactly these keys:
{
  "summary": "2 sentences: what the business does and for whom",
  "contact_name": "person's name if clearly stated (e.g. owner/Geschäftsführer in the Impressum), else null",
  "contact_role": "their role, else null",
  "pain_points": ["2-4 likely time-consuming tasks, each grounded in something on their website"],
  "recommended_service": "automation | rag | chatbot | integration | none",
  "fit_score": 0-100,
  "fit_reason": "1-2 sentences why this score",
  "personal_hook": "one specific, true observation from their website to open with",
  "email_subject": "short, specific, no clickbait",
  "email_body": "max 110 words",
  "linkedin_note": "max 280 characters",
  "call_opener": "1-2 sentences to open a phone call"
}

Scoring guide: 70-100 = clear repetitive/document/customer-question work we can automate and a business big enough to pay;
40-69 = possible fit, unclear; 0-39 = poor fit (very small, no website, or nothing we can help with).

Writing rules for email_body, linkedin_note and call_opener:
- Language: ${lang}. Address the contact by name if known, otherwise a neutral greeting.
- Start with the personal_hook, then ONE concrete idea of how AI could save them time, then offer a free 30-minute diagnosis: ${s.bookingLink}
- Friendly, peer-to-peer, no hype words ("revolutionary", "game-changer"), no fake familiarity, no claims about results we cannot prove.
- Sign as ${s.senderName}, ${s.companyName}.
- In the email, end with one short line saying they can simply reply "no" and we won't contact them again.`;

const prospect = {
  name: p.name, address: p.address, website: p.website, rating: p.rating, review_count: p.review_count,
  categories: p.categories, website_found: p.website_ok, emails_on_website: p.emails,
  website_text: p.website_ok ? p.website_text : '(no website or it could not be read)',
};

return {
  json: {
    ...p,
    model: s.model,
    systemPrompt: SYSTEM,
    userPrompt: `PROSPECT:\n${JSON.stringify(prospect, null, 2)}`,
  },
};
