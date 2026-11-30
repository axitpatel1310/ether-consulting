import type { Dict } from './en';

export const de: Dict = {
  meta: {
    title: 'KI-Beratung & Entwicklung — Automatisierung, RAG + MCP, Chatbots',
    description:
      'Buchen Sie ein kostenloses Gespräch. Wir verstehen Ihr Unternehmen, empfehlen die KI-Lösung, die wirklich etwas bewirkt, und setzen um, wofür Sie sich entscheiden.',
    keywords: 'KI-Strategie, KI-Potenzialanalyse, KI-Implementierung, Workflow-Automatisierung, KI-Betreuung, RAG, MCP, Chatbot, KI-Beratung',
  },
  nav: { process: 'Ablauf', services: 'Leistungen', work: 'Projekte', team: 'Team', cta: 'Kostenloses Gespräch', language: 'Sprache' },
  hero: {
    eyebrow: '// analysieren → empfehlen → umsetzen',
    title: 'Was Sie wollen und was Sie brauchen, ist nicht immer dasselbe.',
    text: 'Wir starten mit einem kostenlosen Gespräch, um Ihr Unternehmen zu verstehen – und empfehlen dann die KI-Lösung, die wirklich etwas bewirkt. Sie entscheiden, wir setzen um.',
    highlight: 'was Sie brauchen',
    cta: 'Kostenloses Beratungsgespräch buchen',
  },
  diagnosis: {
    label: 'Beispiel-Analyse',
    askedLabel: 'Ihr Wunsch',
    asked: '„Ein Chatbot für unsere Website.“',
    foundLabel: 'Unsere Analyse',
    found: 'Die meisten Kundenfragen betreffen den Bestellstatus – Daten, die bereits in Ihrem System liegen.',
    recommendLabel: 'Unsere Empfehlung',
    recommend: 'Ein Chatbot, der mit Ihrem Bestellsystem verbunden ist und mit echten Daten antwortet.',
  },
  process: {
    title: 'So arbeiten wir',
    stepLabel: 'Schritt',
    steps: [
      { t: 'Erstgespräch', d: 'Kostenlos. Sie erzählen uns, wie Ihr Unternehmen arbeitet.' },
      { t: 'Analyse', d: 'Wir erfassen Abläufe, Tools und Engpässe.' },
      { t: 'Empfehlung', d: 'Ihr Wunsch und unser Vorschlag – mit Begründung.', highlight: true },
      { t: 'Umsetzung', d: 'Wir bauen, wofür Sie sich entscheiden.' },
      { t: 'Betreuung', d: 'Monitoring, Verbesserungen, Schulung Ihres Teams.' },
    ],
  },
  capabilities: {
    label: 'Von der ersten Idee bis zum laufenden System:',
    items: ['KI-Strategie', 'KI-Potenzialanalyse', 'KI-Implementierung', 'Workflow-Automatisierung', 'Laufende Betreuung'],
  },
  services: {
    title: 'Was wir entwickeln',
    items: [
      { tag: 'automation/', t: 'Automatisierte Workflows', d: 'Wiederkehrende Aufgaben automatisieren – Rechnungen, Onboarding, Dateneingabe, Reports.' },
      { tag: 'rag+mcp/', t: 'RAG + MCP', d: 'KI, die Ihre Dokumente kennt und sich mit CRM, E-Mail und Ihren Tools verbindet.' },
      { tag: 'chatbots/', t: 'Chatbot-Systeme', d: 'Antworten für Kunden und Mitarbeitende, rund um die Uhr – auf Ihrer Website oder intern.' },
    ],
  },
  work: {
    eyebrow: '// Beweise statt Versprechen',
    title: 'Was wir gebaut haben',
    previewLabel: 'Screenshot oder Demo-Video',
    link: 'Demo ansehen',
    items: [
      { kind: 'Demo', tag: 'RAG', t: 'Steuer-RAG', d: 'Fragen und Antworten zu Steuerberater-Dokumenten – mit der passenden Quellstelle.', href: '#' },
      { kind: 'Demo', tag: 'Chatbot', t: 'Chatbot mit Tool-Calling', d: 'Ein Chatbot, der nicht nur antwortet, sondern Tools und APIs aufruft und Aufgaben erledigt.', href: '#' },
      { kind: 'Fallstudie', tag: 'Bald verfügbar', t: '[Ihr erstes Kundenprojekt]', d: 'Problem, unsere Empfehlung, die Umsetzung – und das Ergebnis.', href: '#' },
    ],
  },
  why: {
    title: 'Warum mit uns arbeiten',
    items: [
      { t: 'Berater + Engineer', d: 'Strategie und Code in einem Team – wer Ihr Unternehmen analysiert, baut auch die Lösung.' },
      { t: 'Persönlich', d: 'Sie sprechen direkt mit den Gründern. Keine Account-Manager, keine Übergaben.' },
      { t: 'Transparente Empfehlungen', d: 'Wir begründen jeden Vorschlag mit Vor- und Nachteilen – und sagen ehrlich, wenn sich KI nicht lohnt.' },
    ],
  },
  team: {
    eyebrow: '// das Team',
    title: 'In jedem Projekt: ein Berater und ein Engineer.',
    people: [
      {
        role: 'Mitgründer · Strategie · Kanada',
        name: 'Bhargav Patel',
        bio: '9 Jahre Beratungserfahrung in einem internationalen Konzern. Leitet Analyse und Empfehlung – und versteht, wie Ihr Unternehmen wirklich funktioniert.',
        photo: '/team/bhargav.jpg',
      },
      {
        role: 'Mitgründer · Automatisierungsexperte · Deutschland',
        name: 'Axit Patel',
        bio: 'Entwickelt die Lösung – automatisierte Workflows, RAG- und MCP-Integrationen und Chatbot-Systeme.',
        photo: '/team/axit.jpg',
      },
    ],
    timezones: 'Zwei Zeitzonen – Deutschland und Kanada – so geht Ihr Projekt weiter, während Sie schlafen.',
    photoAlt: 'Foto von',
  },
  cta: {
    title: 'Starten Sie mit einer kostenlosen 30-minütigen Analyse.',
    text: 'Unverbindlich. Nach dem Gespräch wissen Sie, wo KI Ihnen wirklich hilft.',
    button: 'Kostenloses Beratungsgespräch buchen',
  },
  form: {
    metaTitle: 'Kostenlose Beratung',
    eyebrow: '// kostenlose 30-Minuten-Analyse',
    title: 'Erzählen Sie uns, wie Ihr Unternehmen arbeitet.',
    intro: 'Fünf Minuten Ihrer Zeit helfen uns bei der Vorbereitung. Wir lesen jede Antwort vor dem Gespräch – damit es in den 30 Minuten um Ihr Unternehmen geht, nicht um Smalltalk.',
    nextTitle: 'So geht es weiter',
    next: [
      'Wir prüfen Ihre Angaben und bereiten erste Ideen vor.',
      'Sie wählen einen Termin für ein 30-minütiges Gespräch.',
      'Im Gespräch zeigen wir Ihnen, was wir empfehlen – und warum.',
    ],
    sections: { you: 'Über Sie', business: 'Ihr Unternehmen', need: 'Ihr Vorhaben', practical: 'Rahmenbedingungen' },
    f: {
      name: 'Vor- und Nachname', email: 'Geschäftliche E-Mail', company: 'Unternehmen', website: 'Website', role: 'Ihre Rolle',
      country: 'Land', industry: 'Branche', size: 'Unternehmensgröße',
      business: 'Was macht Ihr Unternehmen?', businessHint: 'Produkte oder Leistungen, wer Ihre Kunden sind, wie Aufträge hereinkommen.',
      tools: 'Welche Tools nutzen Sie heute?', toolsHint: 'z. B. Excel, HubSpot, SAP, Google Workspace, Slack …',
      pain: 'Wo verliert Ihr Team die meiste Zeit?', painHint: 'Beschreiben Sie eine Aufgabe, die sich wiederholt, langsam oder frustrierend ist.',
      wantType: 'Was kommt Ihrer Idee am nächsten?',
      want: 'Was möchten Sie umsetzen?', wantHint: 'Ihre Idee in eigenen Worten – gerne auch grob.',
      goal: 'Woran erkennen Sie in 6 Monaten den Erfolg?',
      budget: 'Budgetrahmen (EUR oder USD)', timeline: 'Zeitrahmen', language: 'Sprache für das Gespräch',
      consentA: 'Ich bin einverstanden, dass meine Angaben zur Vorbereitung und Durchführung der Beratung verwendet werden. Siehe',
      consentLink: 'Datenschutzerklärung',
      optional: 'optional',
      submit: 'Absenden und Termin wählen',
    },
    o: {
      size: [['1-10', '1–10'], ['11-50', '11–50'], ['51-200', '51–200'], ['200+', '200+']],
      wantType: [
        ['automation', 'Einen Ablauf automatisieren'],
        ['rag', 'KI, die aus unseren Dokumenten antwortet (RAG)'],
        ['chatbot', 'Einen Chatbot'],
        ['integration', 'KI mit unseren Tools verbinden (MCP)'],
        ['unsure', 'Noch unklar'],
      ],
      budget: [['under-5k', 'Unter 5k'], ['5-15k', '5k – 15k'], ['15-50k', '15k – 50k'], ['50k-plus', '50k+'], ['unsure', 'Noch unklar']],
      timeline: [['asap', 'So bald wie möglich'], ['1-3m', '1–3 Monate'], ['3-6m', '3–6 Monate'], ['exploring', 'Erst einmal informieren']],
      language: [['en', 'English'], ['de', 'Deutsch']],
    },
    status: {
      sending: 'Wird gesendet …',
      invalid: 'Bitte füllen Sie die markierten Felder aus.',
      error: 'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut oder schreiben Sie uns an',
    },
    success: {
      title: 'Danke – Ihre Angaben sind da.',
      text: 'Wir sehen uns Ihre Antworten vor dem Gespräch an. Wählen Sie jetzt einen Termin für Ihr kostenloses 30-Minuten-Gespräch:',
      button: 'Kalender in neuem Tab öffnen',
      loading: 'Kalender wird geladen …',
      booked: 'Gebucht! Sie erhalten eine Bestätigung per E-Mail mit dem Link zum Gespräch.',
    },
  },
  footer: { location: 'Berlin & Kanada', imprint: 'Impressum', privacy: 'Datenschutz' },
  legal: {
    imprintTitle: 'Impressum',
    privacyTitle: 'Datenschutzerklärung',
    placeholder: 'Inhalt wird vor dem Launch ergänzt.',
    back: '← Zurück zur Startseite',
  },
};
