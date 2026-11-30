export const en = {
  meta: {
    title: 'AI consulting & engineering — automation, RAG + MCP, chatbots',
    description:
      'Book a free call. We learn how your business runs, recommend the AI solution that will actually make a difference, and build what you choose.',
    keywords: 'AI strategy, AI discovery, AI deployment, workflow automation, ongoing AI support, RAG, MCP, chatbot, AI consulting',
  },
  nav: { process: 'Process', services: 'Services', work: 'Work', team: 'Team', cta: 'Book a free call', language: 'Language' },
  hero: {
    eyebrow: '// diagnose → recommend → build',
    title: 'What you want and what you need are sometimes different.',
    text: 'We start with a free call to understand your business — then recommend the AI solution that will actually make a difference. You choose; we build it.',
    highlight: 'what you need',
    cta: 'Book your free consultation',
  },
  diagnosis: {
    label: 'Example diagnosis',
    askedLabel: 'You asked',
    asked: '“A chatbot for our website.”',
    foundLabel: 'We found',
    found: 'Most customer questions are about order status — data that already lives in your system.',
    recommendLabel: 'We recommend',
    recommend: 'A chatbot connected to your order system, so it answers with real data.',
  },
  process: {
    title: 'How we work',
    stepLabel: 'Step',
    steps: [
      { t: 'Discovery call', d: 'Free. You tell us how your business runs.' },
      { t: 'Analysis', d: 'We map workflows, tools and bottlenecks.' },
      { t: 'Recommendation', d: 'What you asked for vs. what we suggest — and why.', highlight: true },
      { t: 'Build', d: 'We build what you choose.' },
      { t: 'Support', d: 'Monitoring, improvements, team training.' },
    ],
  },
  capabilities: {
    label: 'From first idea to running system:',
    items: ['AI Strategy', 'AI Discovery', 'AI Deployment', 'Workflow Automation', 'Ongoing Support'],
  },
  services: {
    title: 'What we build',
    items: [
      { tag: 'automation/', t: 'Automation workflows', d: 'Hand repetitive tasks to software — invoices, onboarding, data entry, reports.' },
      { tag: 'rag+mcp/', t: 'RAG + MCP', d: 'AI that knows your documents and connects to your CRM, email and tools.' },
      { tag: 'chatbots/', t: 'Chatbot systems', d: 'Answers for customers and staff, 24/7 — on your site or inside your company.' },
    ],
  },
  work: {
    eyebrow: '// proof, not promises',
    title: "What we've built",
    previewLabel: 'Screenshot or demo video',
    link: 'See the demo',
    items: [
      { kind: 'Demo', tag: 'RAG', t: 'Steuer-RAG', d: 'Question-answering over tax-advisor documents — answers with the source passage.', href: '#' },
      { kind: 'Demo', tag: 'Chatbot', t: 'Tool-calling chatbot', d: 'A chatbot that doesn’t just answer — it calls tools and APIs to get things done.', href: '#' },
      { kind: 'Case study', tag: 'Coming soon', t: '[Your first client project]', d: 'Problem, what we recommended, what we built — and the result.', href: '#' },
    ],
  },
  why: {
    title: 'Why work with us',
    items: [
      { t: 'Consultant + engineer', d: 'Strategy and code in one team — the people who analyse your business are the people who build the solution.' },
      { t: 'Personal approach', d: 'You talk to the founders directly. No account managers, no hand-offs.' },
      { t: 'Transparent recommendations', d: 'We explain every suggestion and its trade-offs — and tell you honestly when AI isn’t worth it.' },
    ],
  },
  team: {
    eyebrow: '// the team',
    title: 'A consultant and an engineer on every project.',
    people: [
      {
        role: 'Co-founder · Strategy · Canada',
        name: 'Bhargav Patel',
        bio: '9 years of consulting experience in MNC. Leads discovery and the recommendation — understanding how your business really works.',
        photo: '/team/bhargav.jpg',
      },
      {
        role: 'Co-founder · Automation Expert · Germany',
        name: 'Axit Patel',
        bio: 'Builds the solution — automation workflows, RAG + MCP integrations and chatbot systems.',
        photo: '/team/axit.jpg',
      },
    ],
    timezones: 'Two time zones — Germany and Canada — so your project keeps moving while you sleep.',
    photoAlt: 'Photo of',
  },
  cta: {
    title: 'Start with a free 30-minute diagnosis.',
    text: 'No obligation. You’ll leave the call with a clear idea of where AI fits.',
    button: 'Book your free consultation',
  },
  form: {
    metaTitle: 'Free consultation',
    eyebrow: '// free 30-minute diagnosis',
    title: 'Tell us how your business runs.',
    intro: 'Five minutes of your time helps us prepare. We read every answer before the call, so the 30 minutes are about your business — not small talk.',
    nextTitle: 'What happens next',
    next: [
      'We review your answers and prepare first ideas.',
      'You pick a time for a 30-minute call.',
      'On the call we show you what we would recommend — and why.',
    ],
    sections: { you: 'About you', business: 'Your business', need: 'What you want', practical: 'Practical details' },
    f: {
      name: 'Full name', email: 'Work email', company: 'Company', website: 'Website', role: 'Your role',
      country: 'Country', industry: 'Industry', size: 'Company size',
      business: 'What does your business do?', businessHint: 'Products or services, who your customers are, how work comes in.',
      tools: 'Which tools do you use today?', toolsHint: 'e.g. Excel, HubSpot, SAP, Google Workspace, Slack…',
      pain: 'Where does your team lose the most time?', painHint: 'Describe a task that is repetitive, slow or frustrating.',
      wantType: 'What is closest to what you have in mind?',
      want: 'What would you like to build?', wantHint: 'Your idea in your own words — it is fine if it is rough.',
      goal: 'What would success look like in 6 months?',
      budget: 'Budget range (EUR or USD)', timeline: 'Timeline', language: 'Language for the call',
      consentA: 'I agree that my details are used to prepare and hold the consultation. See our',
      consentLink: 'privacy policy',
      optional: 'optional',
      submit: 'Send and choose a time',
    },
    o: {
      size: [['1-10', '1–10'], ['11-50', '11–50'], ['51-200', '51–200'], ['200+', '200+']],
      wantType: [
        ['automation', 'Automate a workflow'],
        ['rag', 'AI that answers from our documents (RAG)'],
        ['chatbot', 'A chatbot'],
        ['integration', 'Connect AI to our tools (MCP)'],
        ['unsure', 'Not sure yet'],
      ],
      budget: [['under-5k', 'Under 5k'], ['5-15k', '5k – 15k'], ['15-50k', '15k – 50k'], ['50k-plus', '50k+'], ['unsure', 'Not sure yet']],
      timeline: [['asap', 'As soon as possible'], ['1-3m', '1–3 months'], ['3-6m', '3–6 months'], ['exploring', 'Just exploring']],
      language: [['en', 'English'], ['de', 'Deutsch']],
    },
    status: {
      sending: 'Sending…',
      invalid: 'Please fill in the highlighted fields.',
      error: 'Something went wrong. Please try again or email us at',
    },
    success: {
      title: 'Thanks — we’ve got it.',
      text: 'We’ll review your answers before we talk. Now pick a time for your free 30-minute call:',
      button: 'Open the calendar in a new tab',
      loading: 'Loading calendar…',
      booked: 'Booked! You’ll get a confirmation email with the meeting link.',
    },
  },
  footer: { location: 'Berlin & Canada', imprint: 'Imprint', privacy: 'Privacy' },
  legal: {
    imprintTitle: 'Imprint',
    privacyTitle: 'Privacy policy',
    placeholder: 'Content to be added before launch.',
    back: '← Back to home',
  },
};

export type Dict = typeof en;
