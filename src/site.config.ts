/**
 * Single Source of Truth für Identität, Navigation und Kanäle.
 * Alles, was an mehr als einer Stelle auftaucht, wird HIER gepflegt.
 */

/**
 * Livegang-Schalter (docs/DEPLOYMENT.md → „Platzhalter-Modus“).
 * `false`: Der Produktions-Build liefert nur die Visitenkarte (Name + E-Mail)
 * plus Impressum und Datenschutz – alles andere wird gebaut und geprüft, aber
 * nicht ausgeliefert. `npm run dev` zeigt weiterhin die vollständige Seite.
 * `true`: vollständige Seite geht live (nächster Push auf main).
 */
export const LAUNCHED: boolean = false;

export const SITE = {
  url: 'https://dennissteinmann.com',
  name: 'Dennis Steinmann',
  lang: 'de',
  locale: 'de_DE',
  description:
    'Dennis Steinmann ist Unternehmer und Produktentwickler aus Deutschland. Diese Seite bündelt seine Projekte, Explorationen, Medien und Presse an einem Ort.',
  /** Identitätszeile (Startseite & Standard-OG-Bild). Faktisch, kein Pathos. */
  statement: 'Unternehmer und Produktentwickler aus Deutschland.',
  email: 'hello@dennissteinmann.com',
  motto: 'Gradatim Ferociter',
  mottoTranslation: 'Schritt für Schritt, mit Entschlossenheit.',
  startYear: 2026,
} as const;

/**
 * Die Person als Entität (JSON-LD Person, Über, Presse, llms.txt).
 * Expertise wird NICHT hier gepflegt, sondern als Themen-Dateien in
 * src/content/topics/ – jede wird zu einer eigenen Experten-Seite.
 */
export const PERSON = {
  name: 'Dennis Steinmann',
  givenName: 'Dennis',
  familyName: 'Steinmann',
  jobTitle: 'Unternehmer und Produktentwickler',
  description:
    'Dennis Steinmann ist Unternehmer und Produktentwickler aus Deutschland. Er baut Apps, Software und Marken und schreibt über Technologie, Unternehmertum und künstliche Intelligenz.',
  homeLocation: 'Deutschland',
  nationality: 'Deutsch',
};

/**
 * Kanäle (Social Media & Profile). Einzige Quelle für:
 * Footer, Presse-Seite, JSON-LD `sameAs`, Studio-Übersicht.
 * TODO(dennis): URLs eintragen – Einträge ohne URL werden ignoriert.
 */
export type Channel = { id: string; name: string; url?: string; handle?: string };
export const CHANNELS: Channel[] = [
  { id: 'linkedin', name: 'LinkedIn', url: 'https://www.linkedin.com/in/dennissteinmann/', handle: 'dennissteinmann' },
  { id: 'instagram', name: 'Instagram' },
  { id: 'x', name: 'X' },
  { id: 'youtube', name: 'YouTube' },
  { id: 'tiktok', name: 'TikTok' },
  { id: 'github', name: 'GitHub', url: 'https://github.com/dennissteinmann', handle: 'dennissteinmann' },
];
export const activeChannels = () => CHANNELS.filter((c): c is Channel & { url: string } => !!c.url);

export type NavItem = { label: string; href: string; description?: string };

/** Die drei Rubriken der Plattform. `id` = Feld `rubrik` der Beiträge und URL `/<id>/`. */
export const RUBRIKEN = [
  { id: 'aufbau', label: 'Aufbau', lead: 'Wie meine Marken entstehen: Entscheidungen, Zahlen und Fehler.', description: 'Dennis Steinmann berichtet aus dem Aufbau seiner eigenen Marken: welche Entscheidungen anstanden, was sie gekostet haben und was er daraus gelernt hat.' },
  { id: 'alltag', label: 'Alltag', lead: 'Kurze Notizen aus dem Leben als Unternehmer.', description: 'Kurze Notizen von Dennis Steinmann aus dem Alltag als Unternehmer: Arbeitsnächte, Engpässe, Entscheidungen und was an einem Tag wirklich passiert.' },
  { id: 'anderswo', label: 'Anderswo', lead: 'Was andere Unternehmen machen und was sich davon lernen lässt.', description: 'Dennis Steinmann ordnet ein, was bei anderen Unternehmen passiert: Gründungen, Übernahmen und Nachfolge, mit Quellen und eigener Einschätzung.' },
] as const;
export type RubrikId = (typeof RUBRIKEN)[number]['id'];

/** Hauptnavigation – bewusst kurz. */
export const NAV: NavItem[] = [
  ...RUBRIKEN.map((r) => ({ label: r.label, href: `/${r.id}/`, description: r.lead })),
  { label: 'Projekte', href: '/projekte/', description: 'Apps, Software, Unternehmen und Medien' },
  { label: 'Über', href: '/ueber/', description: 'Über Dennis Steinmann' },
];

/** Weitere Bereiche: in der Fußzeile, in Sitemap und llms.txt, nicht in der Kopfzeile. */
export const SECONDARY_NAV: NavItem[] = [
  { label: 'Alle Beiträge', href: '/explorationen/', description: 'Alle Beiträge nach Jahr' },
  { label: 'Themen', href: '/themen/', description: 'Woran ich denke und wofür ich stehe' },
  { label: 'Medien', href: '/medien/', description: 'Bilder, Videos, Auftritte und Dokumente' },
  { label: 'Presse', href: '/presse/', description: 'Bio, Fotos, Fakten und Berichterstattung' },
];

export const FOOTER_NAV: NavItem[] = [
  ...SECONDARY_NAV,
  { label: 'Logbuch', href: '/logbuch/' },
  { label: 'Kontakt', href: '/kontakt/' },
  { label: 'RSS', href: '/rss.xml' },
  { label: 'Impressum', href: '/impressum/' },
  { label: 'Datenschutz', href: '/datenschutz/' },
];
