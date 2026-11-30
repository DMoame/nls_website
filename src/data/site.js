export const showNews = false
export const showSubpageSummaries = false
export const showPortfolioOnInvestments = true

export const navLinks = [
  {
    label: 'Über uns',
    to: '/ueber-uns',
    children: [{ label: 'Ansatz', to: '/ansatz' }],
  },
  { label: 'Für Unternehmer', to: '/fuer-unternehmer' },
  {
    label: 'Investments',
    to: '/investments',
    children: [{ label: 'Portfolio', to: '/portfolio' }],
  },
  { label: 'Karriere', to: '/karriere' },
  { label: 'News', to: '/news' },
]

export const visibleNavLinks = navLinks.filter((link) => showNews || link.to !== '/news')

export const aboutIndexLinks = [
  { id: 'team', label: 'Team' },
  { id: 'anders', label: 'Was die NLS Holding anders macht?' },
  { id: 'prinzip', label: 'Das Prinzip der NLS Holding' },
  { id: 'flexibilitaet', label: 'Flexibilität als Vorteil' },
  {
    id: 'vision',
    label: 'Unsere Vision: Ein wachsendes Wirkungs- und Wirtschaftssystem',
  },
]

export const legalLinks = [
  { label: 'Impressum', to: '/impressum' },
  { label: 'Datenschutz', to: '/datenschutz' },
]

export const contactEmail = 'Torsten.Duerr@NewLifeSolution.eu'

export const principle = [
  {
    number: '01',
    title: 'Beteiligung',
    text: 'Bestehende Unternehmen übernehmen, neue Unternehmen gründen und weitere Akquisitionen vorbereiten.',
  },
  {
    number: '02',
    title: 'Entwicklung',
    text: 'Unternehmen weiterentwickeln und zentrale Kompetenzen innerhalb der Gruppe bündeln.',
  },
  {
    number: '03',
    title: 'Wachstum',
    text: 'Netzwerk und Synergien nutzen, um aus einzelnen Unternehmen eine starke Plattform zu formen.',
  },
]

export const differentiators = [
  {
    title: 'Unternehmertum',
    text: 'Verantwortung übernehmen, Entscheidungen treffen und aus Ideen tragfähige Geschäftsmodelle machen.',
  },
  {
    title: 'Menschen',
    text: 'Stärken statt Lücken: Menschen werden nicht nur nach Lebensläufen beurteilt, sondern nach Fähigkeiten, Erfahrung und Persönlichkeit.',
  },
  {
    title: 'Kapital',
    text: 'Investitionen werden nicht als Einzelwette verstanden, sondern als Aufbau einer langfristig wachsenden Unternehmensplattform.',
  },
  {
    title: 'Wirkung',
    text: 'Wirtschaftlicher Erfolg ist kein Selbstzweck. Er ermöglicht Befähigung und langfristige gesellschaftliche Wirkung.',
  },
]

export const strengthPoints = [
  'Formale Qualifikation bleibt wichtig, wo sie erforderlich ist.',
  'Darüber hinaus zählen tatsächliche Fähigkeiten, Talente und Persönlichkeit.',
  'Menschen werden dort eingesetzt, wo sie den größten Beitrag leisten können.',
  'Kompetenzen werden verbunden, nicht gegeneinander gestellt.',
]

export const companyBenefits = [
  'Schneller Zugang zu Kompetenzen',
  'Weniger Doppelstrukturen',
  'Bessere Auslastung',
  'Wissenstransfer innerhalb der Gruppe',
]

export const employeeBenefits = [
  'Neue Erfahrungen',
  'Abwechslungsreichere Aufgaben',
  'Entwicklungsmöglichkeiten',
  'Einblick in verschiedene Geschäftsmodelle',
  'Größere Gestaltungsmöglichkeiten',
]

export const support = [
  {
    title: 'Kapital',
    text: 'Finanzielle Basis für Übernahmen, Wachstum und die Weiterentwicklung des Geschäftsmodells.',
  },
  {
    title: 'Finanzen & Controlling',
    text: 'Strukturen für Planung, Steuerung und Transparenz – von Anfang an belastbar.',
  },
  {
    title: 'IT & Prozesse',
    text: 'Systeme und Abläufe, die mit dem Unternehmen wachsen, statt es auszubremsen.',
  },
  {
    title: 'Marketing',
    text: 'Markenführung, Positionierung und Marktbearbeitung mit klarem Fokus auf Kunden und Umsatz.',
  },
  {
    title: 'HR & Management',
    text: 'Menschen finden, entwickeln und Verantwortung übertragen.',
  },
  {
    title: 'Einkauf & Synergien',
    text: 'Gemeinsame Beschaffung und gruppenübergreifende Ressourcen nutzen.',
  },
  {
    title: 'Netzwerk',
    text: 'Zugang zu Erfahrungen, Menschen und Ressourcen anderer Unternehmen der Gruppe.',
  },
  {
    title: 'Operative Expertise',
    text: 'Praktische Unterstützung dort, wo sie im Alltag den Unterschied macht.',
  },
]

export const comparison = [
  ['Einzelnes Unternehmen', 'Diversifiziertes Portfolio'],
  ['Einzelnes Management', 'Gruppenübergreifendes Know-how'],
  ['Einzelne Infrastruktur', 'Gemeinsame Infrastruktur'],
  ['Einzelnes Risiko', 'Mehrere Unternehmen'],
  ['Begrenzte Synergien', 'Gruppenübergreifende Synergien'],
  ['Einzelner Wachstumspfad', 'Mehrere Wachstumspfade'],
]

export const purposePoints = [
  'Persönliche Begleitung',
  'Bildung',
  'Gemeinschaft',
  'Berufliche Perspektiven',
]

export const loop = [
  'Mehr Unternehmen',
  'Mehr Wertschöpfung',
  'Mehr Kompetenzen',
  'Mehr Arbeits- und Entwicklungsmöglichkeiten',
  'Stärkere Holding',
  'Mehr gesellschaftliche Wirkung',
]

export const homeSummaries = [
  {
    title: 'Über uns',
    to: '/ueber-uns',
    text: 'Wer wir sind, wie wir wirken und wofür New Life Solution steht – inklusive Vision, Purpose und Team.',
  },
  {
    title: 'Ansatz',
    to: '/ansatz',
    text: 'Was die New Life Solution Holding anders macht: Prinzip, stärkenorientiertes Arbeiten und Flexibilität als Vorteil.',
  },
  {
    title: 'Für Unternehmer',
    to: '/fuer-unternehmer',
    text: 'Infrastruktur und Netzwerk für Gründer – damit das Unternehmen wachsen kann.',
  },
  {
    title: 'Investments',
    to: '/investments',
    text: 'Warum mit uns: Beteiligung am Aufbau einer langfristig wachsenden Unternehmensplattform.',
  },
  {
    title: 'Portfolio',
    to: '/portfolio',
    text: 'Einblick in Unternehmen und Geschäftsfelder der Gruppe (im Aufbau).',
  },
  {
    title: 'Karriere',
    to: '/karriere',
    text: 'Warum bei New Life Solution arbeiten und welche Möglichkeiten entstehen.',
  },
  {
    title: 'News',
    to: '/news',
    text: 'Einblicke und Neuigkeiten aus dem Aufbau der Gruppe (folgen).',
  },
  {
    title: 'Kontakt',
    to: '/kontakt',
    text: 'Standorte und Kontaktmöglichkeiten für den direkten Austausch.',
  },
]

export const visibleHomeSummaries = homeSummaries.filter(
  (item) =>
    (showNews || item.to !== '/news') &&
    (showSubpageSummaries || !['/ansatz', '/portfolio'].includes(item.to)),
)

export const portfolioPreviewItems = [
  'Unternehmen und Geschäftsfelder',
  'Kompetenzen und Synergien im Verbund',
  'Entwicklung der Plattform',
]

export const portfolioPreviewLink = { label: 'Zur Portfolio-Seite', to: '/portfolio' }

export const contactLocations = [
  {
    name: 'Headquarter Schweiz',
    addressLines: ['[Adresse folgt]', 'Schweiz'],
    email: contactEmail,
    phone: '0043 677 64840655',
  },
]

export const legalPages = {
  impressum: {
    title: 'Impressum',
    intro:
      'Anbieterkennzeichnung und verantwortliche Ansprechpartner für die Website New Life Solution (in Gründung).',
    sections: [
      {
        heading: 'Angaben zur Website',
        paragraphs: [
          'New Life Solution (in Gründung)',
          'Kronbichl 398',
          'A-6232 Münster/Tirol',
          'Österreich',
        ],
      },
      {
        heading: 'Verantwortlicher Anbieter',
        paragraphs: [
          'Torsten Dürr',
          'Kronbichl 398, A-6232 Münster/Tirol, Österreich',
          'E-Mail: Torsten.Duerr@NewLifeSolution.eu',
          'Telefon: 0043 677 64840655',
        ],
      },
      {
        heading: 'Gründungsstatus',
        paragraphs: [
          'Eine juristische Person unter der Bezeichnung New Life Solution besteht derzeit nicht. Angaben zu Registereintrag und Umsatzsteuer-Identifikationsnummer werden nach der Gründung ergänzt.',
        ],
      },
      {
        heading: 'Verantwortlich für den Inhalt',
        paragraphs: [
          'Christopher Tapley',
          'E-Mail: Christopher.Tapley@NewLifeSolution.eu',
        ],
      },
    ],
  },
  datenschutz: {
    title: 'Datenschutz',
    intro:
      'Informationen nach Art. 13 DSGVO und § 165 Abs. 3 TKG 2021 für die Website New Life Solution (in Gründung).',
    sections: [
      {
        heading: 'Verantwortlicher und Geltungsbereich',
        paragraphs: [
          'Verantwortlicher im Sinne von Art. 4 Nr. 7 DSGVO: Torsten Dürr, Kronbichl 398, A-6232 Münster/Tirol, Österreich.',
          'Die Website wird unter der Bezeichnung „New Life Solution“ betrieben. Eine juristische Person mit dieser Bezeichnung existiert derzeit nicht.',
          'Kontakt: Torsten.Duerr@NewLifeSolution.eu, Telefon 0043 677 64840655.',
          'Diese Erklärung gilt für https://newlifesolution.eu/ und den Mirror https://dmoame.github.io/nls_website/. Stand: 27. November 2026.',
        ],
      },
      {
        heading: 'Grundsätze der Verarbeitung',
        paragraphs: [
          'Personenbezogene Daten werden nur verarbeitet, soweit dies für den Betrieb der Website, die Beantwortung von Anfragen oder zur Wahrung berechtigter Interessen erforderlich ist. Dabei gelten Zweckbindung und Datenminimierung nach Art. 5 DSGVO.',
          'Es findet kein Tracking, keine Profilbildung und keine automatisierte Entscheidungsfindung im Sinne des Art. 22 DSGVO statt.',
        ],
      },
      {
        heading: 'Aufruf der Website',
        paragraphs: [
          'Beim Aufruf werden technisch notwendige Verbindungsdaten verarbeitet: IP-Adresse, Datum und Uhrzeit der Anfrage, aufgerufene Seite, HTTP-Status, übertragene Datenmenge, Browser- und Gerätekennung sowie gegebenenfalls die verweisende Seite.',
          'Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Das berechtigte Interesse liegt in der sicheren und störungsfreien Auslieferung. Die Daten werden nur so lange gespeichert, wie sie für Auslieferung und kurzfristige Sicherheitsprüfungen erforderlich sind; danach werden sie gelöscht oder anonymisiert.',
        ],
      },
      {
        heading: 'Hosting und Drittlandübermittlung',
        paragraphs: [
          'Die Hauptseite wird über Cloudflare und einen Cloudflare Tunnel von einem eigenen Server in Österreich ausgeliefert. Cloudflare, Inc. (USA) ist in die Auslieferung eingebunden und verarbeitet dabei Verbindungsdaten. Für Übermittlungen in die USA stützt sich Cloudflare auf den EU-U.S. Data Privacy Framework und die EU-Standardvertragsklauseln im Data Processing Addendum.',
          'Der Mirror wird über GitHub Pages ausgeliefert. GitHub, Inc. (USA) ist in die Auslieferung des Mirrors eingebunden und verarbeitet dabei ebenfalls Verbindungsdaten. Für die Übermittlung in die USA gelten die EU-Standardvertragsklauseln im Data Processing Addendum von GitHub.',
          'Eine darüber hinausgehende Weitergabe an Dritte erfolgt nicht; gesetzliche Offenlegungspflichten bleiben unberührt.',
        ],
      },
      {
        heading: 'Speicherung auf dem Endgerät',
        paragraphs: [
          'Diese Website setzt keine Cookies für Analyse, Werbung oder Personalisierung. Ausschließlich eine technisch notwendige Einstellung wird im lokalen Speicher des Browsers (localStorage) abgelegt, damit der Hinweis auf die Datenschutzerklärung nicht bei jedem Aufruf erneut erscheint.',
          'Rechtsgrundlage sind Art. 6 Abs. 1 lit. f DSGVO und § 165 Abs. 3 TKG 2021. Die Einstellung verbleibt auf dem Gerät, bis Sie die Browserdaten löschen. Eine Einwilligung ist für diese technisch notwendige Speicherung nicht erforderlich.',
        ],
      },
      {
        heading: 'Schriftarten und Inhalte',
        paragraphs: [
          'Schriftarten und Bilddateien werden lokal aus dieser Website ausgeliefert. Es werden keine externen Schriftarten-, Statistik- oder Werbedienste geladen.',
        ],
      },
      {
        heading: 'Kontaktaufnahme',
        paragraphs: [
          'Wenn Sie per E-Mail oder Telefon kontaktieren, werden die übermittelten Kontaktdaten und Inhalte ausschließlich zur Bearbeitung der Anfrage verarbeitet. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO, bei Vertragsanbahnung Art. 6 Abs. 1 lit. b DSGVO.',
          'Das Kontaktformular auf dieser Website öffnet Ihr Mailprogramm mit einer vorbereiteten E-Mail an Torsten Dürr. Die Eingaben werden nicht auf dieser Website gespeichert und erst mit dem Absenden im Mailprogramm versendet.',
          'Für den E-Mail-Verkehr wird ein Postfach bei Microsoft Outlook genutzt; Microsoft verarbeitet Nachrichten transportbedingt. Die Angaben werden gelöscht, sobald der Zweck entfällt und keine gesetzlichen Aufbewahrungsfristen entgegenstehen.',
        ],
      },
      {
        heading: 'Ihre Rechte',
        paragraphs: [
          'Sie haben nach Art. 15 bis 21 DSGVO das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch gegen eine Verarbeitung auf Grundlage berechtigter Interessen.',
          'Eine erteilte Einwilligung können Sie jederzeit mit Wirkung für die Zukunft widerrufen. Bitte richten Sie Anfragen an Torsten.Duerr@NewLifeSolution.eu.',
          'Beschwerden können Sie bei der Österreichischen Datenschutzbehörde einbringen.',
        ],
      },
      {
        heading: 'Änderungen',
        paragraphs: [
          'Änderungen der Rechtslage oder der Website können eine Anpassung dieser Erklärung erforderlich machen. Die jeweils aktuelle Fassung ist auf dieser Seite verfügbar.',
        ],
      },
    ],
  },
}
