import type { Dict } from './en';

export const de: Dict = {
  meta: {
    title: 'KI-Beratung & Entwicklung — Automatisierung, RAG + MCP, Chatbots',
    description:
      'Buchen Sie ein kostenloses Gespräch. Wir verstehen Ihr Unternehmen, empfehlen die KI-Lösung, die wirklich etwas bewirkt, und setzen um, wofür Sie sich entscheiden.',
    keywords: 'KI-Strategie, KI-Potenzialanalyse, KI-Implementierung, Workflow-Automatisierung, KI-Betreuung, RAG, MCP, Chatbot, KI-Beratung',
  },
  nav: { process: 'Ablauf', services: 'Leistungen', work: 'Lösungen', team: 'Team', about: 'Über uns', cta: 'Kostenloses Gespräch', language: 'Sprache' },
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
    prev: 'Zurück',
    next: 'Weiter',
    region: 'Unsere Leistungen',
    items: [
      { tag: 'automation/', t: 'KI-Automatisierung', d: 'Wiederkehrende Arbeit an Software übergeben – Rechnungen, Onboarding, Dateneingabe, Reports – läuft jeden Tag von selbst.' },
      { tag: 'agents/', t: 'KI-Agenten', d: 'Assistenten, die nicht nur antworten, sondern handeln: Sie recherchieren, pflegen Ihre Systeme und erledigen mehrstufige Aufgaben für Team oder Kunden.' },
      { tag: 'rag/', t: 'RAG & Wissenssysteme', d: 'KI, die aus Ihren eigenen Dokumenten, Handbüchern und Richtlinien antwortet – mit Quellenangabe, damit Ihr Team ihr vertrauen kann.' },
      { tag: 'mcp/', t: 'MCP-Integrationen', d: 'KI sicher mit Ihren bestehenden Tools verbinden – CRM, E-Mail, Kalender, Datenbanken –, damit sie mit echten Daten arbeitet.' },
      { tag: 'private/', t: 'Private KI', d: 'KI auf Ihren eigenen Servern oder in der EU. Ihre Daten bleiben unter Ihrer Kontrolle und trainieren nie fremde Modelle.' },
      { tag: 'custom/', t: 'KI-Individualentwicklung', d: 'Wenn nichts von der Stange passt, entwickeln wir KI-Tools genau passend zu den Abläufen Ihres Unternehmens.' },
      { tag: 'data/', t: 'Data Intelligence', d: 'Aus verstreuten Tabellen und Systemen werden klare Dashboards, Prognosen und Antworten, mit denen Sie arbeiten können.' },
      { tag: 'vision/', t: 'Computer Vision', d: 'Software, die sieht: Dokumente und Belege lesen, Qualität prüfen, Bestände zählen oder Abläufe per Bild und Video überwachen.' },
    ],
  },
  work: {
    eyebrow: '// was wir für sie bauen',
    title: 'Lösungen für Ihr Unternehmen',
    intro: 'Praktische KI-Lösungen, die unser Team baut und an die Abläufe Ihres Unternehmens anpasst.',
    link: 'Darüber sprechen',
    prev: 'Vorherige Lösung',
    next: 'Nächste Lösung',
    region: 'Unsere Lösungen',
    items: [
      { cat: "KI-Automatisierung", t: "Rechnungs- & Belegverarbeitung", d: "PDFs und Fotos werden automatisch gelesen und in Ihre Buchhaltung übernommen." },
      { cat: "KI-Agenten", t: "Kundensupport-Assistent rund um die Uhr", d: "Beantwortet Fragen zu Bestellungen, Buchungen und FAQs aus Ihren eigenen Daten." },
      { cat: "RAG & Wissenssysteme", t: "Interner Wissensassistent", d: "Mitarbeitende stellen Fragen und bekommen Antworten aus Ihren Handbüchern, Verträgen und Richtlinien." },
      { cat: "MCP-Integrationen", t: "Lead-Qualifizierung & CRM-Automatisierung", d: "Anfragen über Website und E-Mail werden bewertet, sortiert und ins CRM eingetragen." },
      { cat: "KI-Automatisierung", t: "Termin- & Schichtplanung", d: "Buchungen, Erinnerungen und Dienstpläne – ohne ständiges Hin und Her." },
      { cat: "Data Intelligence", t: "Absatz- & Bestandsprognose", d: "Wissen, was wann nachbestellt werden muss." },
      { cat: "Computer Vision", t: "Qualitätsprüfung per Foto", d: "Fehler erkennen oder Bestände zählen – anhand von Kamerabildern." },
      { cat: "Private KI", t: "Privates Firmen-GPT", d: "Ein KI-Assistent für Ihr Team, der auf Ihren eigenen Servern läuft." },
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
        role: 'Gründer · Strategie · Kanada',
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
  about: {
    metaTitle: 'Über uns',
    metaDescription: 'Ether Consulting macht KI einfach und nützlich für kleine und mittlere Unternehmen – ein Berater und ein Engineer, in Deutschland und Kanada.',
    eyebrow: '// über ether',
    title: 'Wir machen KI einfach – und nützlich.',
    highlight: 'einfach',
    intro: 'Ether Consulting hilft kleinen und mittleren Unternehmen, KI dort einzusetzen, wo sie wirklich Zeit und Geld spart. Kein Hype, kein Fachchinesisch: Wir verstehen, wie Ihr Unternehmen arbeitet, sagen ehrlich, was hilft – und setzen es um.',
    storyTitle: 'Warum wir Ether gegründet haben',
    story: [
      'Unternehmer hören jeden Tag von KI. Was sie selten bekommen: jemanden, der sich mit ihnen hinsetzt, versteht, wie ihre Arbeit wirklich läuft, und in einfachen Worten erklärt, was KI verändern kann – und was nicht.',
      'Zu oft werden Tools verkauft, bevor jemand das eigentliche Problem verstanden hat. Wir wollten es andersherum machen: erst zuhören, klar erklären, empfehlen, was Sie wirklich brauchen – und erst dann bauen.',
      'Deshalb haben wir zwei Stärken zusammengebracht. Einer von uns hat jahrelang internationale Großunternehmen beraten und versteht, wie Unternehmen funktionieren. Der andere baut Automatisierungen und KI-Systeme – und erklärt sie so, dass jeder sie versteht.',
    ],
    quote: 'Wenn wir es nicht einfach erklären können, haben wir es nicht gut genug verstanden, um es zu bauen.',
    peopleTitle: 'Die Menschen hinter Ether',
    valuesTitle: 'Wofür wir stehen',
    values: [
      { t: 'Bedarf vor Tools', d: 'Wir beginnen damit, wie Ihr Unternehmen arbeitet – nicht mit einem Produkt, das wir verkaufen wollen. Manchmal ist die Antwort eine kleine Automatisierung, manchmal gar keine KI.' },
      { t: 'Klare Sprache', d: 'Kein Fachchinesisch. Sie wissen immer, was wir bauen, warum – und was es für Ihr Team verändert.' },
      { t: 'Ihre Daten bleiben Ihre', d: 'Datenschutz von Anfang an, Hosting in der EU, wo immer möglich, und Ihre Unternehmensdaten werden nie zum Training öffentlicher KI-Modelle genutzt.' },
      { t: 'Gebaut, um zu bleiben', d: 'Wir dokumentieren alles, schulen Ihr Team und bleiben für den Support da – damit die Lösung auch nach dem Projekt funktioniert.' },
    ],
    whereTitle: 'Deutschland und Kanada',
    where: 'Mit einem Gründer in Deutschland und einem in Kanada arbeiten wir mit Unternehmen in Europa und Nordamerika – und Ihr Projekt läuft über beide Zeitzonen weiter.',
    ctaTitle: 'Lassen Sie uns über Ihr Unternehmen sprechen.',
    ctaText: 'Ein kostenloses 30-Minuten-Gespräch. Wir hören zuerst zu – und sagen Ihnen dann ehrlich, wo KI passt.',
    ctaButton: 'Kostenloses Beratungsgespräch buchen',
  },
  learn: {
    eyebrow: '// lernen sie mit uns',
    title: 'KI lernen – mit uns',
    intro: 'Wir teilen, was wir lernen – in einfachen Worten, wie alles, was wir tun.',
    substack: { name: 'Blog auf Substack', text: 'Lesen Sie unsere Blogartikel, um KI zu verstehen und zu lernen.', cta: 'Zum Blog' },
    instagram: { name: 'Instagram', text: 'Folgen Sie uns und lernen Sie jeden Tag etwas Neues.', cta: 'Folgen' },
  },
  footer: { location: 'Deutschland & Kanada', about: 'Über uns', imprint: 'Impressum', privacy: 'Datenschutz' },
  legal: {
    imprintTitle: 'Impressum',
    privacyTitle: 'Datenschutzerklärung',
    placeholder: 'Inhalt wird vor dem Launch ergänzt.',
    back: '← Zurück zur Startseite',
    privacy: {
      "updated": "Stand: Dezember 2026",
      "controllerH": "1. Verantwortlicher",
      "controllerP": "Verantwortlich für die Datenverarbeitung auf dieser Website im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:",
      "sections": [
        {
          "h": "2. Ihre Informationen bleiben vertraulich",
          "p": [
            "Alles, was Sie uns mitteilen – Angaben zu Ihrem Unternehmen, Ihre Ideen und Projekte, unsere Analysen und Empfehlungen sowie unsere Gespräche mit Ihnen – behandeln wir vertraulich.",
            "Wir geben nichts davon weiter, veröffentlichen es nicht und nutzen es nicht (zum Beispiel als Fallstudie, Referenz oder Beispiel), ohne dass Sie uns vorher ausdrücklich Ihre Erlaubnis gegeben haben.",
            "Zugriff haben nur die beiden Gründer. Ausnahmen sind nur die unten genannten technischen Dienstleister, die Daten ausschließlich in unserem Auftrag für den Betrieb dieser Website verarbeiten, sowie gesetzliche Offenlegungspflichten."
          ]
        },
        {
          "h": "3. Hosting und Server-Logfiles",
          "p": [
            "Diese Website wird von einem Hosting-Anbieter bereitgestellt. Bei Ihrem Besuch speichert der Server automatisch technische Daten, die Ihr Browser übermittelt: IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Referrer, Browser und Betriebssystem.",
            "Das ist für die sichere Auslieferung der Website und zur Erkennung von Missbrauch erforderlich (Art. 6 Abs. 1 lit. f DSGVO, berechtigtes Interesse). Die Logs werden vom Anbieter nach kurzer Zeit gelöscht und nicht mit anderen Daten zusammengeführt."
          ]
        },
        {
          "h": "4. Formular für das Erstgespräch",
          "p": [
            "Wenn Sie ein kostenloses Erstgespräch anfragen, verarbeiten wir Ihre Angaben: Name, E-Mail, Unternehmen, Website, Position, Land, Branche, Unternehmensgröße, Ihre Herausforderungen, Ziele, genutzte Tools, gewünschte Unterstützung, Budget, Zeitrahmen und bevorzugte Sprache.",
            "Wir nutzen diese Daten nur, um Ihnen zu antworten und das Gespräch vorzubereiten. Rechtsgrundlage ist die Durchführung vorvertraglicher Maßnahmen auf Ihre Anfrage (Art. 6 Abs. 1 lit. b DSGVO).",
            "Ihre Anfrage wird in einer Datenbank der Supabase Inc. gespeichert. Damit wir von neuen Anfragen erfahren, wird eine Kopie per E-Mail über den Dienst FormSubmit an unser Postfach (Google Gmail) gesendet."
          ]
        },
        {
          "h": "5. Wie wir Ihr Gespräch vorbereiten",
          "p": [
            "Zur Vorbereitung nutzen wir ein internes Werkzeug, das auf unserem eigenen Rechner mit einem lokal betriebenen KI-Modell läuft. Ihre Angaben werden dafür nicht an externe KI-Anbieter wie OpenAI übermittelt.",
            "Eine automatisierte Entscheidung im Sinne von Art. 22 DSGVO findet nicht statt: Jede Empfehlung wird von einem von uns geprüft und entschieden."
          ]
        },
        {
          "h": "6. Terminbuchung (Cal.com)",
          "p": [
            "Nach dem Absenden des Formulars wird ein Buchungskalender der Cal.com, Inc. angezeigt, damit Sie einen Termin wählen können. Er wird erst zu diesem Zeitpunkt geladen. Cal.com verarbeitet Ihren Namen, Ihre E-Mail, den gewählten Termin und eventuelle Notizen sowie technische Daten wie Ihre IP-Adresse.",
            "Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO. Für den Dienst gilt die Datenschutzerklärung von Cal.com."
          ]
        },
        {
          "h": "7. Kontakt per E-Mail",
          "p": [
            "Wenn Sie uns schreiben, verarbeiten wir Ihre E-Mail-Adresse und den Inhalt Ihrer Nachricht, um Ihnen zu antworten (Art. 6 Abs. 1 lit. b oder f DSGVO). Unser Postfach wird von Google (Gmail) bereitgestellt."
          ]
        },
        {
          "h": "8. Kein Tracking, lokal eingebundene Schriften",
          "p": [
            "Wir verwenden keine Analyse-, Werbe- oder Tracking-Cookies. Unsere Schriftarten liegen auf unserem eigenen Server, es wird also keine Verbindung zu Google Fonts oder anderen Anbietern aufgebaut.",
            "Links zu Substack und Instagram sind einfache Links. Erst wenn Sie darauf klicken, werden Daten an diese Plattformen übertragen; dann gelten deren Datenschutzerklärungen."
          ]
        },
        {
          "h": "9. Suche nach potenziellen Kunden",
          "p": [
            "Um Unternehmen zu finden, die von unseren Leistungen profitieren könnten, erheben wir öffentlich zugängliche Unternehmensdaten wie Firmenname, Website, Anschrift und veröffentlichte geschäftliche Kontaktdaten.",
            "Rechtsgrundlage ist unser berechtigtes Interesse an der Geschäftsentwicklung (Art. 6 Abs. 1 lit. f DSGVO). Sie können jederzeit per E-Mail widersprechen; wir löschen Ihre Daten dann."
          ]
        },
        {
          "h": "10. Übermittlung in Drittländer",
          "p": [
            "Einige der genannten Anbieter (Supabase, FormSubmit, Cal.com, Google) haben ihren Sitz in den USA oder verarbeiten Daten dort. In diesem Fall erfolgt die Übermittlung auf Grundlage eines Angemessenheitsbeschlusses der EU (EU-U.S. Data Privacy Framework), sofern der Anbieter zertifiziert ist, oder auf Grundlage der Standardvertragsklauseln der EU-Kommission (Art. 46 DSGVO)."
          ]
        },
        {
          "h": "11. Speicherdauer",
          "p": [
            "Anfragen speichern wir, solange sie für die Bearbeitung nötig sind. Kommt kein Projekt zustande, löschen wir sie spätestens 12 Monate nach dem letzten Kontakt.",
            "Arbeiten wir zusammen, speichern wir Daten für die Dauer des Vertrags und gemäß den gesetzlichen Aufbewahrungsfristen (zum Beispiel bis zu 10 Jahre für Rechnungen nach Handels- und Steuerrecht)."
          ]
        },
        {
          "h": "12. Ihre Rechte",
          "p": [
            "Sie haben das Recht auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18) und Datenübertragbarkeit (Art. 20). Eine erteilte Einwilligung können Sie jederzeit mit Wirkung für die Zukunft widerrufen.",
            "Widerspruchsrecht (Art. 21 DSGVO): Verarbeiten wir Daten auf Grundlage eines berechtigten Interesses, können Sie aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen. Gegen Direktwerbung können Sie immer widersprechen.",
            "Schreiben Sie uns dazu einfach eine E-Mail. Außerdem haben Sie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren, insbesondere in dem EU-Mitgliedstaat, in dem Sie leben oder arbeiten."
          ]
        },
        {
          "h": "13. Änderungen",
          "p": [
            "Wir passen diese Erklärung an, wenn sich unsere Leistungen oder die Rechtslage ändern. Die aktuelle Fassung finden Sie immer auf dieser Seite."
          ]
        }
      ]
    },
    imprint: {
      intro: 'Angaben gemäß § 5 DDG',
      provider: 'Anbieter',
      representedBy: 'Vertreten durch',
      contact: 'Kontakt',
      email: 'E-Mail',
      form: 'Kontaktformular',
      formLabel: 'Kostenloses Erstgespräch buchen',
      responsible: 'Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV',
      sameAddress: 'Anschrift wie oben',
    },
  },
};
