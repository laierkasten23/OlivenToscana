/**
 * Zentrale Konfiguration für eure Olivenöl-Website & das interne Familien-Portal.
 *
 * Hier könnt ihr:
 *  1) Euren finalen Markennamen festlegen (wird automatisch auf der gesamten Website übernommen)
 *  2) Eure Haupt-E-Mail und optionale weitere E-Mail-Adressen (CC) für Anfragen eintragen
 *  3) Kanistergrößen & Texte anpassen (mehrsprachig: de, it, en – einfache Strings funktionieren ebenfalls)
 *  4) Firebase aktivieren (für echtes Familien-Login & Live-Sync über alle Geräte)
 */
export const SITE_CONFIG = {
  brand: {
    // Platzhalter-Name bis ihr euren Wunschnamen gewählt habt – einfach hier ändern:
    name: 'Olio di Famiglia',
    subtitle: {
      de: 'Olio Extravergine di Oliva · Casentino',
      it: 'Olio Extravergine di Oliva · Casentino',
      en: 'Extra Virgin Olive Oil · Casentino'
    },
    region: {
      de: 'Pieve Pontenano · Casentino, Toskana',
      it: 'Pieve Pontenano · Casentino, Toscana',
      en: 'Pieve Pontenano · Casentino, Tuscany'
    },
    tagline: {
      de: 'Erste Familienernte 2026',
      it: 'Prima raccolta di famiglia 2026',
      en: 'First family harvest 2026'
    },
    footerNote: {
      de: 'Kaltgepresstes Familien-Olivenöl aus unseren eigenen Bäumen in Pieve Pontenano (Casentino).',
      it: 'Olio extravergine di famiglia spremuto a freddo dai nostri ulivi a Pieve Pontenano (Casentino).',
      en: 'Cold-pressed family olive oil from our own trees in Pieve Pontenano (Casentino, Tuscany).'
    }
  },

  contact: {
    // Hauptadresse für eingehende Kanister-Anfragen:
    primaryEmail: 'lia.schmid98@gmail.com',

    // Optionale weitere Empfänger (CC). Auf `enabled: true` setzen, um sie automatisch in jede Anfrage einzuschließen:
    additionalEmails: [
      { label: 'Familie (CC)', email: 'familie@beispiel.de', enabled: false },
      { label: 'Mit-Organisator (CC)', email: 'kontakt2@beispiel.de', enabled: false },
      { label: 'Valerie (CC)', email: 'valerieeberhard@yahoo.de', enabled: true }
    ],

    defaultSubjectPrefix: {
      de: 'Anfrage Olivenöl EVO',
      it: 'Richiesta Olio EVO',
      en: 'Extra Virgin Olive Oil Request'
    }
  },

  canisters: [
    {
      sizeL: 1,
      badgeKey: null,
      title: {
        de: '1 Liter Kanister',
        it: 'Lattina da 1 Litro',
        en: '1 Liter Tin'
      },
      badge: null,
      tagline: {
        de: 'Zum Kennenlernen & Verschenken',
        it: 'Per assaggiare & regalare',
        en: 'For tasting & gifting'
      },
      description: {
        de: 'Lichtgeschützter Kanister für frischen Genuss in der eigenen Küche oder als besonderes Mitbringsel.',
        it: 'Lattina protetta dalla luce per un consumo fresco in cucina o come dono speciale.',
        en: 'Light-protected tin for fresh everyday use in your kitchen or as a thoughtful gift.'
      }
    },
    {
      sizeL: 2,
      badgeKey: 'popular',
      title: {
        de: '2 Liter Kanister',
        it: 'Lattina da 2 Litri',
        en: '2 Liter Tin'
      },
      badge: {
        de: 'Beliebt',
        it: 'Richiesto',
        en: 'Popular'
      },
      tagline: {
        de: 'Ideal für die Alltagsküche',
        it: 'Ideale per la cucina quotidiana',
        en: 'Ideal for everyday cooking'
      },
      description: {
        de: 'Unsere beliebteste Größe für alle, die täglich mit echtem toskanischem Extra-Vergine kochen und verfeinern.',
        it: 'Il formato più apprezzato da chi cucina e condisce ogni giorno con vero extravergine toscano.',
        en: 'Our most popular size for anyone who cooks and finishes dishes daily with authentic Tuscan extra virgin oil.'
      }
    },
    {
      sizeL: 5,
      badgeKey: 'stock',
      title: {
        de: '5 Liter Kanister',
        it: 'Lattina da 5 Litri',
        en: '5 Liter Tin'
      },
      badge: {
        de: 'Vorrat',
        it: 'Scorta',
        en: 'Family size'
      },
      tagline: {
        de: 'Für Familien & Liebhaber',
        it: 'Per famiglie & appassionati',
        en: 'For families & enthusiasts'
      },
      description: {
        de: 'Unser großes Gebinde für den Jahresvorrat – optimal geschützt vor Licht und Sauerstoff, zum Umfüllen in dunkle Flaschen.',
        it: 'Il grande formato per la scorta annuale – protetto da luce e ossigeno, perfetto per travasare in bottiglie scure.',
        en: 'Our large tin for the year’s supply – shielded from light and oxygen, ready to decant into dark glass bottles.'
      }
    }
  ],

  /**
   * Firebase-Konfiguration (kostenloser Spark-Tarif: Auth + Cloud Firestore, wird bei Inaktivität nicht pausiert).
   * Solange `apiKey`, `authDomain` und `projectId` leer sind, startet das interne Portal automatisch im
   * sofort nutzbaren Lokal-Modus (Speicherung im Browser + JSON-Backup).
   */
  firebase: {
    apiKey: "AIzaSyDOgtrzk7wO9W2cUWX32G0jlRR_oRqrA58",
    authDomain: "olives-b8d8f.firebaseapp.com",
    projectId: "olives-b8d8f",
    appId: "1:149870155047:web:8fe5eb21ce79e526cd0502", 
    storageBucket: "olives-b8d8f.firebasestorage.app",
    messagingSenderId: "149870155047",
    measurementId: "G-CD5EB5FXWV"
  },

  /**
   * Zugang für den sofortigen Lokal-Modus (wird nur genutzt, solange Firebase noch nicht eingetragen ist).
   * Standard-Passwort: "toscana2026"
   * Zum Ändern: Neuen SHA-256-Hash (kleingeschrieben, hex) eintragen.
   * Hinweis: Für echte Multi-Device-Sicherheit im öffentlichen Netz bitte Firebase aktivieren.
   */
  localDemo: {
    passcodeSha256: 'b2f57d73780697d531d3cd434e07ab1b5a8c4dddf636a17b55646da5b4d786a1',
    hint: {
      de: 'Lokal-Modus aktiv (Standard-Passwort: toscana2026). Für Live-Sync auf allen Familiengeräten Firebase in assets/js/config.js eintragen.',
      it: 'Modalità Locale attiva (password predefinita: toscana2026). Per la sincronizzazione live su tutti i dispositivi configura Firebase in assets/js/config.js.',
      en: 'Local Mode active (default password: toscana2026). Add Firebase credentials in assets/js/config.js for live sync across family devices.'
    }
  }
};
