// ── SETTINGS ── fill in once.
const SETTINGS = {
  googleApiKey: 'PASTE-YOUR-GOOGLE-PLACES-API-KEY',
  supabaseUrl: 'https://YOUR-PROJECT.supabase.co',
  supabaseSecretKey: 'PASTE-YOUR-SUPABASE-SECRET-KEY',

  // Ollama model — must match the name in: docker exec -it ollama ollama list
  // (the Ollama address is set once in the Ollama credential inside n8n)
  model: 'llama3.1',

  // Who you are — used in the drafted messages
  senderName: 'Axit Patel',
  companyName: 'Ether Consulting',
  bookingLink: 'https://cal.com/your-handle/30min',
  outputDir: '/home/node/.n8n-files', // run reports go here (= n8n/leads on your computer)
};

for (const [k, v] of Object.entries(SETTINGS)) {
  if (typeof v === 'string' && (v.startsWith('PASTE') || v.includes('YOUR-PROJECT'))) throw new Error(`Fill in "${k}" in the Settings step first.`);
}
const search = $('What to search').first().json;
const headers = { apikey: SETTINGS.supabaseSecretKey, 'Content-Type': 'application/json' };
if (SETTINGS.supabaseSecretKey.startsWith('eyJ')) headers.Authorization = `Bearer ${SETTINGS.supabaseSecretKey}`;

return [{ json: { ...SETTINGS, search, supabaseHeaders: headers, prospectsUrl: `${SETTINGS.supabaseUrl.replace(/\/$/, '')}/rest/v1/prospects` } }];
