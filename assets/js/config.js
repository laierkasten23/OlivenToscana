/**
 * Zentrale Konfiguration für eure Olivenöl-Website & das interne Familien-Portal.
 *
 * Hier könnt ihr:
 *  1) Euren finalen Markennamen festlegen (wird automatisch auf der gesamten Website übernommen)
 *  2) Eure Haupt-E-Mail und optionale weitere E-Mail-Adressen (CC) für Anfragen eintragen
 *  3) Kanistergrößen & Texte anpassen
 *  4) Supabase aktivieren (für echtes Familien-Login & Live-Sync über alle Geräte)
 */
export const SITE_CONFIG = {
  brand: {
    // Platzhalter-Name bis ihr euren Wunschnamen gewählt habt – einfach hier ändern:
    name: 'Olio di Famiglia',
    subtitle: 'Olio Extravergine di Oliva · Toskana',
    region: 'Pieve Pontenano · Toskana',
    tagline: 'Erste Familienernte 2026',
    footerNote: 'Kaltgepresstes Familien-Olivenöl aus unseren eigenen Bäumen in Pieve Pontenano.'
  },

  contact: {
    // Hauptadresse für eingehende Kanister-Anfragen:
    primaryEmail: 'lia.schmid98@gmail.com',

    // Optionale weitere Empfänger (CC). Auf `enabled: true` setzen, um sie automatisch in jede Anfrage einzuschließen:
    additionalEmails: [
      { label: 'Familie (CC)', email: 'familie@beispiel.de', enabled: false },
      { label: 'Mit-Organisator (CC)', email: 'kontakt2@beispiel.de', enabled: false }
    ],

    defaultSubjectPrefix: 'Anfrage Olivenöl EVO'
  },

  canisters: [
    {
      sizeL: 1,
      title: '1 Liter Kanister',
      badge: null,
      tagline: 'Zum Kennenlernen & Verschenken',
      description: 'Lichtgeschützter Kanister für frischen Genuss in der eigenen Küche oder als besonderes Mitbringsel.'
    },
    {
      sizeL: 2,
      title: '2 Liter Kanister',
      badge: 'Beliebt',
      tagline: 'Ideal für die Alltagsküche',
      description: 'Unsere beliebteste Größe für alle, die täglich mit echtem toskanischem Extra-Vergine kochen und verfeinern.'
    },
    {
      sizeL: 5,
      title: '5 Liter Kanister',
      badge: 'Vorrat',
      tagline: 'Für Familien & Liebhaber',
      description: 'Unser großes Gebinde für den Jahresvorrat – optimal geschützt vor Licht und Sauerstoff, zum Umfüllen in dunkle Flaschen.'
    }
  ],

  /**
   * Supabase-Konfiguration (kostenloses Backend für Login & Live-Sync auf allen Geräten).
   * Solange `url` und `anonKey` leer sind, startet das interne Portal automatisch im
   * sofort nutzbaren Lokal-Modus (Speicherung im Browser + JSON-Backup).
   */
  supabase: {
    url: '',
    anonKey: ''
  },

  /**
   * Zugang für den sofortigen Lokal-Modus (wird nur genutzt, solange Supabase noch nicht eingetragen ist).
   * Standard-Passwort: "toscana2026"
   * Zum Ändern: Neuen SHA-256-Hash (kleingeschrieben, hex) eintragen.
   * Hinweis: Für echte Multi-Device-Sicherheit im öffentlichen Netz bitte Supabase aktivieren.
   */
  localDemo: {
    passcodeSha256: 'b2f57d73780697d531d3cd434e07ab1b5a8c4dddf636a17b55646da5b4d786a1',
    hint: 'Lokal-Modus aktiv (Standard-Passwort: toscana2026). Für Live-Sync auf allen Familiengeräten Supabase in assets/js/config.js eintragen.'
  }
};
