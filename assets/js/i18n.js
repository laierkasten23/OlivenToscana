const LANG_STORAGE_KEY = 'oliven_toscana_lang';

export const SUPPORTED_LANGS = ['de', 'it', 'en'];

const LOCALES = {
  de: 'de-DE',
  it: 'it-IT',
  en: 'en-GB'
};

export const TRANSLATIONS = {
  de: {
    'lang.label': 'Sprache wählen',
    'nav.homeAria': 'Zur Startseite',
    'nav.mainAria': 'Hauptnavigation',
    'nav.openMenu': 'Navigation öffnen',
    'nav.story': 'Geschichte',
    'nav.canisters': 'Unser Öl & Kanister',
    'nav.lab': 'Laborwerte',
    'nav.inquiry': 'Anfrage',
    'nav.intern': 'Intern',

    'meta.titleSuffix': 'Olivenöl EVO aus dem Casentino · Toskana',
    'meta.description':
      'Olio Barone & Brigante – unser erstes kaltgepresstes Familien-Olivenöl Extra Vergine aus Pieve Pontenano im Casentino (Toskana). Erste Ernte 2026: ca. 110 Liter im 1-, 2- und 5-Liter-Kanister auf Anfrage.',

    'hero.imageAlt': 'Unser Olivenhain in Pieve Pontenano vor den bewaldeten Hügeln des Casentino',
    'hero.title': 'Reines Olivenöl aus unseren eigenen Bäumen.',
    'hero.lead':
      'Aus unseren neu übernommenen Familien-Olivenbäumen in Pieve Pontenano im Casentino (Toskana) haben wir in diesem Herbst zum ersten Mal eigenes Olio Extravergine di Oliva gewonnen – direkt nach der Ernte kaltgepresst und in kleiner Menge abgefüllt.',
    'hero.ctaRequest': 'Kanister anfragen',
    'hero.ctaLab': 'Laborwerte entdecken',
    'hero.factsAria': 'Eckdaten der Ernte',
    'hero.fact1Value': '95 kg · ca. 110 L',
    'hero.fact1Label': 'Erste Gesamternte 2026',
    'hero.fact2Value': '0,10 % Säure',
    'hero.fact2Label': '8× unter dem EU-EVO-Limit',
    'hero.fact3Value': '385,9 mg/kg',
    'hero.fact3Label': 'Natürliche Polyphenole',
    'hero.fact4Value': '1 · 2 · 5 Liter',
    'hero.fact4Label': 'Lichtgeschützte Kanister',

    'story.imageAlt': 'Frisch geerntete grüne und dunkle Oliven in unserer Holzkiste aus dem Casentino',
    'story.eyebrow': 'Unsere Geschichte',
    'story.title': 'Ein langgehegter Familientraum wird flüssiges Gold.',
    'story.p1':
      'Vor kurzem haben wir innerhalb der Familie eigene Olivenbäume in den grünen Hügeln von Pieve Pontenano im Casentino übernommen – einem ruhigen, bewaldeten Tal der östlichen Toskana. Zwischen alten Terrassen und Bergwald wachsen dort traditionelle Sorten unter viel Sonne und kühlen Nächten.',
    'story.p2':
      'Im Herbst 2026 war es endlich so weit: Unsere allererste eigene Ernte. Jede Olive wurde behutsam geerntet und direkt im Anschluss am Frantoio in Castelfranco di Sopra kaltgepresst. Das Ergebnis dieser ersten Saison sind rund 95 Kilogramm – etwa 110 Liter – unverfälschtes Extra-Vergine-Öl, das wir nun auch in kleinem Kreis auf Anfrage weitergeben.',
    'story.pillar1Title': 'Eigene Bäume',
    'story.pillar1Sub': 'Familienhain in Pieve Pontenano (Casentino) ohne Zukauf',
    'story.pillar2Title': 'Sofortige Pressung',
    'story.pillar2Sub': 'Kaltgepresst am Frantoio (Castelfranco di Sopra)',
    'story.pillar3Title': 'Limitierte Menge',
    'story.pillar3Sub': 'Nur ca. 110 Liter aus Ernte 2026',

    'gallery.eyebrow': 'Aus unserem Olivenhain · Casentino',
    'gallery.title': 'Eindrücke von unserer ersten Ernte 2026.',
    'gallery.lead':
      'Echte Aufnahmen aus unseren Terrassen in Pieve Pontenano, zwischen silbrigen Zweigen, Erntenetzen und den bewaldeten Höhenzügen des Casentino.',
    'gallery.cap1': 'Sonnige Hänge in Pieve Pontenano vor den bewaldeten Casentino-Hügeln.',
    'gallery.alt1': 'Sonnige Olivenbaumreihe an einem Hang im Casentino vor bewaldeten Hügeln',
    'gallery.cap2': 'Erntetag mit Netzen unter den alten Bäumen – natürlich mit tierischer Unterstützung.',
    'gallery.alt2': 'Olivenbaum mit ausgebreiteten grünen Erntenetzen und Hund bei der Olivenernte',
    'gallery.cap3': 'Frisch gepflückte grüne und tiefviolette Oliven direkt in der Kiste.',
    'gallery.alt3': 'Grüne Erntekiste voller frisch geernteter toskanischer Oliven und Blätter',
    'gallery.cap4': 'Reife Früchte am Zweig – kurz bevor sie in die Netze fallen.',
    'gallery.alt4': 'Nahaufnahme reifer dunkler Oliven zwischen silbrig-grünen Blättern am Baum',
    'gallery.cap5': 'Der Blick von unseren Hängen über die Berglandschaft rund um Pieve Pontenano.',
    'gallery.alt5': 'Blick über die bewaldeten Berge des Casentino nahe Pieve Pontenano',

    'oil.eyebrow': 'Unser Öl & Abfüllung',
    'oil.title': 'Fruchtig, lebendig und lichtgeschützt im Kanister abgefüllt.',
    'oil.lead':
      'Frisch gepresstes toskanisches Olivenöl lebt von seinen Aromen nach grünem Gras, Artischocke und einem feinen, pfeffrigen Abgang. Damit diese Qualität über Monate erhalten bleibt, füllen wir ausschließlich in blickdichte Weißblechkanister ab.',
    'oil.card1Title': 'Charakter & Küche',
    'oil.card1Text':
      'Mit 385,9 mg/kg Polyphenolen und 461 mg/kg Vitamin E bringt unser Öl nicht nur Kraft für rohes Verfeinern (Fettunta, Burrata, gegrilltes Gemüse), sondern bleibt dank 75,9 % Ölsäure auch beim sanften Braten bemerkenswert stabil.',
    'oil.card1Alt': 'Gold-smaragdfarbenes Extra-Vergine-Olivenöl beim Einschenken in eine Keramikschale neben toskanischem Brot',
    'oil.card2Title': 'Warum Kanister?',
    'oil.card2Text':
      'Licht und Sauerstoff sind die größten Feinde von gutem Olivenöl. Unsere 1-, 2- und 5-Liter-Kanister schützen das Öl vollständig vor UV-Strahlung. Tipp: Zuhause einfach eine kleine dunkle Glasflasche für den Alltag nachfüllen und den Kanister kühl und dunkel lagern.',
    'oil.card2Alt': 'Dunkelgrüne Olivenöl-Kanister von Olio Barone & Brigante in 5 Liter, 2 Liter und 1 Liter Größe auf einem toskanischen Steintisch',
    'oil.canistersAria': 'Verfügbare Kanistergrößen',
    'oil.onRequest': 'Auf Anfrage',
    'oil.selectBtn': 'Auswählen & Anfragen',
    'oil.addedToast': '{size} Liter Kanister zur Anfrage hinzugefügt.',
    'oil.sizeUnit': 'Liter',

    'label.eyebrow': 'Unser Etikett · Ernte 2026',
    'label.title': 'Krone, Olivenzweig und volle Transparenz.',
    'label.text':
      'Jeder Kanister trägt unser klassisches Jahrgangsetikett von Olio Barone & Brigante – mit Herkunft Pieve Pontenano, dem Frantoio Borgo Ricasoli und den wichtigsten Laborwerten der Ernte 2026 direkt auf einen Blick.',
    'label.meta': 'Raccolta 2026 · Pievepontenano · Acidità 0,10 % · Polifenoli 386 mg/kg',
    'label.imageAlt': 'Etikett Olio Barone & Brigante – Raccolta 2026, Pieve Pontenano, Toscana',

    'lab.eyebrow': 'Geprüfte Qualität',
    'lab.title': 'Unsere Laborwerte – verständlich erklärt.',
    'lab.lead':
      'Jeder Jahrgang wird direkt nach der Pressung im Labor analysiert. Hier teilen wir transparent alle gemessenen Qualitätswerte und erklären, was sie für Geschmack, Frische und Gesundheit bedeuten.',
    'lab.tabsAria': 'Erntejahrgänge',
    'lab.metaDate': 'Analysedatum',
    'lab.metaMill': 'Ölmühle & Region',
    'lab.metaClass': 'Klassifizierung',
    'lab.metaMethod': 'Prüfverfahren · Charge',
    'lab.refFallback': 'Richtwert',
    'lab.accordionTrigger': 'Alle {count} Laborparameter der Analyse {year} im Detail ansehen',
    'lab.thParam': 'Parameter',
    'lab.thValue': 'Messwert',
    'lab.thUnit': 'Einheit',
    'lab.thLimit': 'Referenz / Limit',
    'lab.thNote': 'Einordnung',
    'lab.privacyNote':
      'Hinweis: Alle Werte stammen direkt aus der offiziellen Laboruntersuchung ({method}, {date}, {location}). Zum Schutz privater Daten wird das Originaldokument nicht öffentlich hochgeladen.',

    'inquiry.eyebrow': 'Direkte Anfrage',
    'inquiry.title': 'Kanister reservieren oder einfach schreiben.',
    'inquiry.lead':
      'Da wir nur eine kleine Familienernte haben, vergeben wir unser Olivenöl direkt auf persönliche Anfrage. Wähle hier deine Wunschmengen aus – mit einem Klick öffnet sich deine E-Mail-App mit allen Angaben.',
    'inquiry.steppersAria': 'Kanistermengen auswählen',
    'inquiry.canisterLabel': '{size} Liter Kanister',
    'inquiry.decAria': '{size} Liter verringern',
    'inquiry.incAria': '{size} Liter erhöhen',
    'inquiry.totalLabel': 'Deine aktuelle Auswahl',
    'inquiry.noneSelected': 'Noch kein Kanister ausgewählt',
    'inquiry.summaryFormat': '{parts} (gesamt {total} Liter)',
    'inquiry.nameLabel': 'Dein Name *',
    'inquiry.namePlaceholder': 'z. B. Maria Muster',
    'inquiry.locationLabel': 'Ort / Telefon (optional)',
    'inquiry.locationPlaceholder': 'z. B. Zürich / +41 ...',
    'inquiry.messageLabel': 'Nachricht oder Wunsch zur Übergabe',
    'inquiry.messagePlaceholder': 'Hast du Fragen zur Ernte, Abholung oder Versand?',
    'inquiry.submitBtn': 'E-Mail-Programm öffnen & Anfrage senden',
    'inquiry.asideAria': 'E-Mail-Empfänger und Vorschau',
    'inquiry.asideTitle': 'Direkt an unsere Familie',
    'inquiry.asideDesc':
      'Deine Anfrage geht automatisch an unsere Hauptadresse sowie alle aktivierten Familien-Adressen in Kopie (CC).',
    'inquiry.previewLabel': 'Vorschau der E-Mail-Nachricht',
    'inquiry.copyRecipients': 'Empfänger kopieren',
    'inquiry.copyMessage': 'Text kopieren (Webmail)',
    'inquiry.tagTo': 'An',
    'inquiry.previewSubjectPrefix': 'Betreff:',
    'inquiry.mailGreeting': 'Hallo zusammen,',
    'inquiry.mailIntro': 'ich interessiere mich für euer toskanisches Olivenöl ({brand}, Ernte 2026).',
    'inquiry.mailSelectedHeader': 'Gewünschte Kanister:',
    'inquiry.mailLine': '- {qty}× {size} Liter Kanister ({sub} L)',
    'inquiry.mailTotalLine': 'Gesamtmenge: {total} Liter',
    'inquiry.mailGeneral': 'Ich möchte mich vorab allgemein nach Verfügbarkeit und Preisen erkundigen.',
    'inquiry.mailNoteHeader': 'Nachricht:',
    'inquiry.mailNameLine': 'Name: {name}',
    'inquiry.mailNameMissing': '(bitte ergänzen)',
    'inquiry.mailLocationLine': 'Ort / Telefon: {location}',
    'inquiry.mailClosing': 'Herzliche Grüße',
    'inquiry.toastNameRequired': 'Bitte gib kurz deinen Namen an.',
    'inquiry.toastOpeningMail': 'E-Mail-Programm wird geöffnet …',
    'inquiry.toastRecipientsCopied': 'Empfängeradresse(n) kopiert.',
    'inquiry.toastRecipientsFallback': 'Empfänger: {all}',
    'inquiry.toastMessageCopied': 'Anfragetext in die Zwischenablage kopiert.',
    'inquiry.toastCopyFailed': 'Kopieren fehlgeschlagen – bitte Text aus der Vorschau markieren.',

    'footer.story': 'Geschichte',
    'footer.canisters': 'Kanister',
    'footer.lab': 'Laborwerte',
    'footer.contact': 'Kontakt',
    'footer.intern': 'Familien-Login (Intern)',
    'footer.vintage': 'Olio Extravergine di Oliva · Jahrgang 2026',

    /* Internal Portal */
    'portal.pageTitlePrefix': 'Intern',
    'portal.backToSite': '← Zurück zur öffentlichen Website',
    'portal.eyebrow': 'Interner Bereich',
    'portal.loginSubtitle': 'Familien-Buchhaltung für Verkäufe, Kanistermengen, Kosten und Ernte-Resa.',
    'portal.emailLabel': 'E-Mail-Adresse',
    'portal.emailPlaceholder': 'familie@beispiel.de',
    'portal.passwordLabel': 'Passwort',
    'portal.passwordPlaceholder': 'Passwort eingeben',
    'portal.loginBtn': 'Anmelden',
    'portal.loginFailed': 'Anmeldung fehlgeschlagen.',
    'portal.cloudBanner': 'Firebase Live-Sync aktiv: Melde dich mit deiner Familien-E-Mail und deinem Passwort an.',
    'portal.wrongPasscode': 'Passwort stimmt nicht. Standard im Lokal-Modus ist "toscana2026".',
    'portal.unknownTable': 'Unbekannte Tabelle: {table}',

    'portal.headerSub': 'Internes Familien-Portal',
    'portal.modeLocal': 'Lokal-Modus',
    'portal.modeLocalBadge': 'Lokal-Modus (Browser)',
    'portal.modeLiveBadge': 'Live-Sync ({email})',
    'portal.yearFilterAria': 'Erntejahr filtern',
    'portal.allYears': 'Alle Erntejahre',
    'portal.yearOption': 'Ernte {year}',
    'portal.websiteBtn': 'Website',
    'portal.logoutBtn': 'Abmelden',
    'portal.kpiAria': 'Kennzahlen',
    'portal.tabsAria': 'Bereiche',
    'portal.tabSales': 'Verkäufe & Mengen',
    'portal.tabExpenses': 'Kosten & Ausgaben',
    'portal.tabHarvests': 'Ernte & Resa',
    'portal.tabSettings': 'E-Mail & Backup',

    'portal.kpiHarvest': 'Ernte gesamt',
    'portal.kpiHarvestSub': '{kg} kg Öl · Ø Resa: {resa}',
    'portal.kpiResaOpen': 'offen',
    'portal.kpiSold': 'Verkauft / Vergeben',
    'portal.kpiRemaining': 'Restbestand: {liters} L',
    'portal.kpiRevenue': 'Einnahmen',
    'portal.kpiRevenueSub': 'Bezahlt: {paid} · Offen: {open} · Ø {avg} €/L',
    'portal.kpiCosts': 'Kosten gesamt',
    'portal.kpiCostsSub': 'Selbstkosten: {costPerL}',
    'portal.kpiBalance': 'Saldo / Gewinn',
    'portal.kpiBalanceSub': 'Einnahmen minus Kosten',

    'portal.saleFormTitleNew': 'Neuen Verkauf eintragen',
    'portal.saleFormTitleEdit': 'Verkauf bearbeiten',
    'portal.yearLabel': 'Erntejahr',
    'portal.dateLabel': 'Datum',
    'portal.buyerLabel': 'Käufer / Empfänger *',
    'portal.buyerPlaceholder': 'z. B. Familie Müller',
    'portal.containerLabel': 'Gebinde',
    'portal.sizeOption': '{size} Liter Kanister',
    'portal.sizeOther': 'Sonstige Liter',
    'portal.qtyLabel': 'Anzahl',
    'portal.customLitersLabel': 'Liter pro Einheit',
    'portal.unitPriceLabel': 'Preis je Einheit (€)',
    'portal.totalPriceLabel': 'Gesamtpreis (€)',
    'portal.calcPreview': 'Gesamt: {liters} L · {price}',
    'portal.statusLabel': 'Status',
    'portal.notesLabel': 'Notiz (optional)',
    'portal.saleNotesPlaceholder': 'z. B. Übergabe Weihnachten, Eigenbedarf ...',
    'portal.saveBtn': 'Speichern',
    'portal.cancelBtn': 'Abbrechen',
    'portal.salesListTitle': 'Verkaufsliste',
    'portal.salesSearchPlaceholder': 'Name oder Notiz suchen …',
    'portal.csvExport': 'CSV Export',
    'portal.salesEmpty': 'Noch keine Verkäufe in dieser Ansicht erfasst.',
    'portal.thDate': 'Datum',
    'portal.thBuyer': 'Käufer',
    'portal.thAmount': 'Menge',
    'portal.thTotal': 'Gesamt',
    'portal.thStatus': 'Status',
    'portal.thActions': 'Aktionen',
    'portal.toggleStatusTitle': 'Klicken zum Umschalten auf Bezahlt/Offen',
    'portal.editBtn': 'Bearbeiten',
    'portal.deleteBtn': 'Löschen',
    'portal.status.angefragt': 'Angefragt',
    'portal.status.reserviert': 'Reserviert',
    'portal.status.offen': 'Offen',
    'portal.status.offenOption': 'Offen (übergeben, Zahlung offen)',
    'portal.status.bezahlt': 'Bezahlt',
    'portal.statusChangedToast': 'Status auf "{status}" geändert.',
    'portal.saleSavedToast': 'Verkauf gespeichert.',
    'portal.saleDeletedToast': 'Verkauf gelöscht.',
    'portal.confirmDeleteSale': 'Diesen Verkaufseintrag wirklich löschen?',

    'portal.expenseFormTitleNew': 'Neue Kosten eintragen',
    'portal.expenseFormTitleEdit': 'Kosten bearbeiten',
    'portal.categoryLabel': 'Kategorie',
    'portal.descLabel': 'Beschreibung *',
    'portal.descPlaceholder': 'z. B. 25× 5L Weißblechkanister',
    'portal.amountLabel': 'Betrag (€) *',
    'portal.paidByLabel': 'Bezahlt von',
    'portal.paidByPlaceholder': 'z. B. Lia / Gemeinsam',
    'portal.expensesListTitle': 'Kostenübersicht',
    'portal.expensesEmpty': 'Noch keine Kosten in dieser Ansicht erfasst.',
    'portal.thCategoryDesc': 'Kategorie & Beschreibung',
    'portal.thPaidBy': 'Bezahlt von',
    'portal.thAmountEur': 'Betrag',
    'portal.expenseSavedToast': 'Kosteneintrag gespeichert.',
    'portal.expenseDeletedToast': 'Kosteneintrag gelöscht.',
    'portal.confirmDeleteExpense': 'Diesen Kosteneintrag wirklich löschen?',
    'portal.expCat.Ölmühle / Pressung': 'Ölmühle / Pressung',
    'portal.expCat.Kanister & Abfüllung': 'Kanister & Abfüllung',
    'portal.expCat.Baumpflege & Schnitt': 'Baumpflege & Schnitt',
    'portal.expCat.Erntehelfer & Werkzeug': 'Erntehelfer & Werkzeug',
    'portal.expCat.Labor & Zertifikat': 'Labor & Zertifikat',
    'portal.expCat.Transport & Versand': 'Transport & Versand',
    'portal.expCat.Sonstiges': 'Sonstiges',

    'portal.harvestFormTitleNew': 'Ernte & Resa erfassen',
    'portal.harvestFormTitleEdit': 'Ernteprotokoll bearbeiten',
    'portal.harvestYearLabel': 'Erntejahr *',
    'portal.pressDateLabel': 'Pressdatum',
    'portal.millLabel': 'Ölmühle (Frantoio)',
    'portal.millPlaceholder': 'z. B. Frantoio Borgo Ricasoli',
    'portal.olivesKgLabel': 'Oliven (kg)',
    'portal.oilKgLabel': 'Gewonnenes Öl (kg) *',
    'portal.oilLitersLabel': 'Öl (Liter) *',
    'portal.resaLabel': 'Resa / Ausbeute (%)',
    'portal.resaPlaceholder': 'auto',
    'portal.harvestTipDefault':
      'Tipp: Oliven (kg) + Öl (kg) eingeben, um die Resa (%) automatisch zu berechnen (1 kg Öl ≈ 1,09 L).',
    'portal.harvestTipCalc': 'Berechnete Resa: {resa} % ({oilKg} kg Öl aus {olivesKg} kg Oliven)',
    'portal.treesLabel': 'Anzahl geernteter Bäume (optional)',
    'portal.harvestNotesLabel': 'Notiz (Wetter, Reifegrad, Parzelle …)',
    'portal.harvestListTitle': 'Ernte- & Pressprotokolle',
    'portal.harvestsEmpty': 'Noch keine Ernteprotokolle vorhanden.',
    'portal.thYearDate': 'Jahr / Datum',
    'portal.thMill': 'Ölmühle',
    'portal.thOlives': 'Oliven',
    'portal.thOil': 'Öl (kg / L)',
    'portal.thResa': 'Resa',
    'portal.treesCount': '{count} Bäume',
    'portal.harvestSavedToast': 'Ernteprotokoll gespeichert.',
    'portal.harvestDeletedToast': 'Ernteprotokoll gelöscht.',
    'portal.confirmDeleteHarvest': 'Dieses Ernteprotokoll wirklich löschen?',

    'portal.settingsRecipientsTitle': 'Aktive E-Mail-Empfänger',
    'portal.settingsRecipientsDesc': 'Anfragen über das öffentliche Formular gehen an folgende Adressen (konfiguriert in assets/js/config.js):',
    'portal.settingsRecipientsHint':
      'Um weitere Familienmitglieder hinzuzufügen oder zu aktivieren, in assets/js/config.js unter contact.additionalEmails auf enabled: true setzen.',
    'portal.tagPrimary': 'Hauptadresse',
    'portal.tagActiveCc': 'Aktiv (CC)',
    'portal.tagInactive': 'Inaktiv',
    'portal.settingsBackupTitle': 'Datensicherung & Export',
    'portal.settingsBackupDesc':
      'Lade alle Verkäufe, Kosten und Ernte-Protokolle als JSON-Sicherung herunter oder spiele ein Backup ein.',
    'portal.exportJsonBtn': 'Komplett-Backup (.json)',
    'portal.importJsonBtn': 'Backup importieren',
    'portal.storageCloud': 'Speicherort: Firebase Cloud Firestore (Live-Sync für alle eingeloggten Familiengeräte).',
    'portal.storageLocal':
      'Speicherort: Lokal im Browser (LocalStorage). Für Live-Sync auf allen Geräten Firebase einrichten oder regelmäßig JSON-Backup exportieren.',

    'portal.dbGuideTitle': 'Datenbank einrichten (Firebase Live-Sync)',
    'portal.dbGuideIntro':
      'Aktuell läuft das Portal im Lokal-Modus (Daten bleiben nur in diesem Browser). Firebase (kostenloser Spark-Tarif) wird bei Inaktivität nicht pausiert. So verbindest du die Familien-Datenbank in 5 Minuten:',
    'portal.dbGuideStep1': 'Auf console.firebase.google.com ein kostenloses Projekt im Spark-Tarif (ohne Kreditkarte) erstellen.',
    'portal.dbGuideStep2': 'Unter Authentication → Sign-in method „E-Mail/Passwort“ aktivieren und unter Users die Familienkonten anlegen.',
    'portal.dbGuideStep3': 'Unter Firestore Database eine Datenbank (z. B. eur3 / Frankfurt) anlegen und im Tab „Rules“ den Inhalt von firebase/firestore.rules (mit euren E-Mail-Adressen) veröffentlichen.',
    'portal.dbGuideStep4': 'Unter Projekteinstellungen → Meine Apps → Web (</>) eine Web-App registrieren und apiKey, authDomain, projectId, appId in assets/js/config.js eintragen.',
    'portal.dbGuideNote': 'Danach hier über „Backup importieren“ die Datei Backups/olivenoel-backup-2026-12-02.json hochladen.',

    'portal.jsonExportToast': 'JSON-Backup heruntergeladen.',
    'portal.confirmReplaceBackup': 'Vorhandene Einträge durch das Backup ERSETZEN? (Abbrechen = Zusammenführen)',
    'portal.importSuccessToast': 'Backup erfolgreich importiert.',
    'portal.importFailedToast': 'Import fehlgeschlagen: {error}',
    'portal.saveFailedToast': 'Speichern fehlgeschlagen: {error}',
    'portal.loadFailedToast': 'Daten konnten nicht geladen werden: {error}',
    'portal.csvSalesHeaders': ['Jahr', 'Datum', 'Käufer', 'Kanister (L)', 'Anzahl', 'Liter gesamt', 'Einzelpreis (€)', 'Gesamtpreis (€)', 'Status', 'Notiz'],
    'portal.csvExpensesHeaders': ['Jahr', 'Datum', 'Kategorie', 'Beschreibung', 'Betrag (€)', 'Bezahlt von', 'Notiz']
  },

  it: {
    'lang.label': 'Scegli lingua',
    'nav.homeAria': 'Torna alla home',
    'nav.mainAria': 'Navigazione principale',
    'nav.openMenu': 'Apri menu',
    'nav.story': 'Storia',
    'nav.canisters': 'Olio & Lattine',
    'nav.lab': 'Analisi',
    'nav.inquiry': 'Richiesta',
    'nav.intern': 'Area Famiglia',

    'meta.titleSuffix': 'Olio EVO dal Casentino · Toscana',
    'meta.description':
      'Olio Barone & Brigante – il nostro primo Olio Extravergine di Oliva di famiglia spremuto a freddo a Pieve Pontenano nel Casentino (Toscana). Prima raccolta 2026: ca. 110 litri in lattine da 1, 2 e 5 litri su richiesta.',

    'hero.imageAlt': 'Il nostro uliveto a Pieve Pontenano davanti alle colline boscose del Casentino',
    'hero.title': 'Olio puro dai nostri ulivi di famiglia.',
    'hero.lead':
      'Dai nostri ulivi di famiglia a Pieve Pontenano, nel cuore verde del Casentino (Toscana), questo autunno abbiamo ottenuto per la prima volta il nostro Olio Extravergine di Oliva – spremuto a freddo subito dopo la raccolta e imbottigliato in piccola quantità.',
    'hero.ctaRequest': 'Richiedi lattine',
    'hero.ctaLab': 'Scopri le analisi',
    'hero.factsAria': 'Dati della raccolta',
    'hero.fact1Value': '95 kg · ca. 110 L',
    'hero.fact1Label': 'Prima raccolta 2026',
    'hero.fact2Value': '0,10 % acidità',
    'hero.fact2Label': '8× sotto il limite UE EVO',
    'hero.fact3Value': '385,9 mg/kg',
    'hero.fact3Label': 'Polifenoli naturali',
    'hero.fact4Value': '1 · 2 · 5 Litri',
    'hero.fact4Label': 'Lattine protette dalla luce',

    'story.imageAlt': 'Olive verdi e violacee appena raccolte nella nostra cassa di legno nel Casentino',
    'story.eyebrow': 'La nostra storia',
    'story.title': 'Un sogno di famiglia diventa oro liquido.',
    'story.p1':
      'Di recente abbiamo preso in gestione in famiglia i nostri ulivi sulle colline di Pieve Pontenano, nel Casentino – una valle verde e silenziosa della Toscana orientale. Tra antichi terrazzamenti e boschi di montagna, le nostre piante crescono tra giornate soleggiate e notti fresche.',
    'story.p2':
      'Nell’autunno 2026 è arrivato il momento tanto atteso: la nostra primissima raccolta. Ogni oliva è stata raccolta con cura e portata subito al frantoio di Castelfranco di Sopra per la spremitura a freddo. Il risultato di questa prima stagione sono circa 95 chilogrammi – attorno a 110 litri – di Olio Extravergine autentico, che condividiamo in piccola cerchia su richiesta.',
    'story.pillar1Title': 'Ulivi propri',
    'story.pillar1Sub': 'Uliveto di famiglia a Pieve Pontenano (Casentino)',
    'story.pillar2Title': 'Molitura immediata',
    'story.pillar2Sub': 'Spremuto a freddo al Frantoio (Castelfranco di Sopra)',
    'story.pillar3Title': 'Quantità limitata',
    'story.pillar3Sub': 'Solo ca. 110 litri dalla raccolta 2026',

    'gallery.eyebrow': 'Dal nostro uliveto · Casentino',
    'gallery.title': 'Momenti della nostra prima raccolta 2026.',
    'gallery.lead':
      'Scatti autentici dai nostri terrazzamenti a Pieve Pontenano, tra rami argentati, reti da raccolta e i profili boscosi del Casentino.',
    'gallery.cap1': 'Pendii soleggiati a Pieve Pontenano davanti alle colline del Casentino.',
    'gallery.alt1': 'Filare soleggiato di ulivi su un pendio del Casentino davanti alle colline boscose',
    'gallery.cap2': 'Giornata di raccolta con le reti sotto i vecchi ulivi – con un fedele aiutante a quattro zampe.',
    'gallery.alt2': 'Ulivo con reti verdi stese a terra e cane durante la raccolta delle olive',
    'gallery.cap3': 'Olive verdi e viola scuro appena raccolte direttamente in cassetta.',
    'gallery.alt3': 'Cassetta verde piena di olive toscane appena raccolte e foglie',
    'gallery.cap4': 'Frutti maturi sul ramo – poco prima di cadere sulle reti.',
    'gallery.alt4': 'Primo piano di olive mature scure tra foglie verde-argento sull’albero',
    'gallery.cap5': 'La vista dai nostri terreni sulle montagne boscose attorno a Pieve Pontenano.',
    'gallery.alt5': 'Panorama sulle montagne boscose del Casentino vicino a Pieve Pontenano',

    'oil.eyebrow': 'Il nostro olio & confezionamento',
    'oil.title': 'Fruttato, vivo e protetto dalla luce in lattina.',
    'oil.lead':
      'L’olio toscano appena spremuto vive dei suoi profumi di erba verde, carciofo e di un finale piacevolmente pepato. Per preservare intatta questa freschezza per mesi, confezioniamo esclusivamente in lattine di banda stagnata opache.',
    'oil.card1Title': 'Carattere & Cucina',
    'oil.card1Text':
      'Con 385,9 mg/kg di polifenoli e 461 mg/kg di vitamina E, il nostro olio dona carattere a crudo (fettunta, burrata, verdure alla griglia) e resta molto stabile anche in cottura delicata grazie al 75,9 % di acido oleico.',
    'oil.card1Alt': 'Olio extravergine verde-oro versato in una ciotola di ceramica accanto a pane toscano',
    'oil.card2Title': 'Perché la lattina?',
    'oil.card2Text':
      'Luce e ossigeno sono i principali nemici dell’olio buono. Le nostre lattine da 1, 2 e 5 litri proteggono completamente dai raggi UV. Consiglio: a casa basta travasare in una piccola bottiglia di vetro scuro per l’uso quotidiano e conservare la lattina al fresco e al buio.',
    'oil.card2Alt': 'Lattine verde scuro di Olio Barone & Brigante da 5 litri, 2 litri e 1 litro su un tavolo in pietra toscana',
    'oil.canistersAria': 'Formati disponibili',
    'oil.onRequest': 'Su richiesta',
    'oil.selectBtn': 'Seleziona & Richiedi',
    'oil.addedToast': 'Lattina da {size} L aggiunta alla richiesta.',
    'oil.sizeUnit': 'Litri',

    'label.eyebrow': 'La nostra etichetta · Raccolta 2026',
    'label.title': 'Corona, ramo d’ulivo e piena trasparenza.',
    'label.text':
      'Ogni lattina porta la nostra etichetta classica Olio Barone & Brigante – con origine Pieve Pontenano, molitura al Frantoio Borgo Ricasoli e i principali valori di laboratorio della raccolta 2026 a colpo d’occhio.',
    'label.meta': 'Raccolta 2026 · Pievepontenano · Acidità 0,10 % · Polifenoli 386 mg/kg',
    'label.imageAlt': 'Etichetta Olio Barone & Brigante – Raccolta 2026, Pieve Pontenano, Toscana',

    'lab.eyebrow': 'Qualità certificata',
    'lab.title': 'I nostri valori di laboratorio – spiegati in modo chiaro.',
    'lab.lead':
      'Ogni annata viene analizzata in laboratorio subito dopo la spremitura. Qui condividiamo con trasparenza tutti i parametri misurati e cosa significano per gusto, freschezza e salute.',
    'lab.tabsAria': 'Annate di raccolta',
    'lab.metaDate': 'Data analisi',
    'lab.metaMill': 'Frantoio & Zona',
    'lab.metaClass': 'Classificazione',
    'lab.metaMethod': 'Metodo · Lotto',
    'lab.refFallback': 'Valore di rif.',
    'lab.accordionTrigger': 'Vedi tutti i {count} parametri dell’analisi {year} nel dettaglio',
    'lab.thParam': 'Parametro',
    'lab.thValue': 'Valore',
    'lab.thUnit': 'Unità',
    'lab.thLimit': 'Riferimento / Limite',
    'lab.thNote': 'Valutazione',
    'lab.privacyNote':
      'Nota: Tutti i valori provengono direttamente dall’analisi ufficiale di laboratorio ({method}, {date}, {location}). Per tutelare la privacy familiare il documento originale non viene pubblicato.',

    'inquiry.eyebrow': 'Richiesta diretta',
    'inquiry.title': 'Prenota le tue lattine o scrivici.',
    'inquiry.lead':
      'Avendo solo una piccola produzione di famiglia, assegniamo il nostro olio direttamente su richiesta personale. Scegli qui i formati desiderati: con un clic si aprirà la tua app e-mail con tutti i dettagli.',
    'inquiry.steppersAria': 'Seleziona quantità lattine',
    'inquiry.canisterLabel': 'Lattina da {size} L',
    'inquiry.decAria': 'Riduci {size} litri',
    'inquiry.incAria': 'Aumenta {size} litri',
    'inquiry.totalLabel': 'La tua selezione attuale',
    'inquiry.noneSelected': 'Nessuna lattina selezionata',
    'inquiry.summaryFormat': '{parts} (totale {total} litri)',
    'inquiry.nameLabel': 'Il tuo nome *',
    'inquiry.namePlaceholder': 'es. Maria Rossi',
    'inquiry.locationLabel': 'Città / Telefono (opzionale)',
    'inquiry.locationPlaceholder': 'es. Firenze / +39 ...',
    'inquiry.messageLabel': 'Messaggio o preferenze per la consegna',
    'inquiry.messagePlaceholder': 'Hai domande sulla raccolta, sul ritiro o sulla spedizione?',
    'inquiry.submitBtn': 'Apri programma e-mail & invia richiesta',
    'inquiry.asideAria': 'Destinatari e anteprima e-mail',
    'inquiry.asideTitle': 'Direttamente alla nostra famiglia',
    'inquiry.asideDesc':
      'La richiesta viene inviata al nostro indirizzo principale e a tutti gli indirizzi familiari attivi in copia (CC).',
    'inquiry.previewLabel': 'Anteprima del messaggio e-mail',
    'inquiry.copyRecipients': 'Copia destinatari',
    'inquiry.copyMessage': 'Copia testo (Webmail)',
    'inquiry.tagTo': 'A',
    'inquiry.previewSubjectPrefix': 'Oggetto:',
    'inquiry.mailGreeting': 'Ciao a tutti,',
    'inquiry.mailIntro': 'sono interessato al vostro olio extravergine toscano ({brand}, raccolta 2026).',
    'inquiry.mailSelectedHeader': 'Lattine desiderate:',
    'inquiry.mailLine': '- {qty}× lattina da {size} litri ({sub} L)',
    'inquiry.mailTotalLine': 'Quantità totale: {total} litri',
    'inquiry.mailGeneral': 'Vorrei ricevere informazioni generali su disponibilità e prezzi.',
    'inquiry.mailNoteHeader': 'Messaggio:',
    'inquiry.mailNameLine': 'Nome: {name}',
    'inquiry.mailNameMissing': '(da completare)',
    'inquiry.mailLocationLine': 'Città / Telefono: {location}',
    'inquiry.mailClosing': 'Un caro saluto',
    'inquiry.toastNameRequired': 'Inserisci brevemente il tuo nome.',
    'inquiry.toastOpeningMail': 'Apertura del programma e-mail …',
    'inquiry.toastRecipientsCopied': 'Indirizzi destinatari copiati.',
    'inquiry.toastRecipientsFallback': 'Destinatari: {all}',
    'inquiry.toastMessageCopied': 'Testo della richiesta copiato negli appunti.',
    'inquiry.toastCopyFailed': 'Copia non riuscita – seleziona il testo dall’anteprima.',

    'footer.story': 'Storia',
    'footer.canisters': 'Lattine',
    'footer.lab': 'Analisi',
    'footer.contact': 'Contatti',
    'footer.intern': 'Accesso Famiglia (Interno)',
    'footer.vintage': 'Olio Extravergine di Oliva · Annata 2026',

    /* Internal Portal */
    'portal.pageTitlePrefix': 'Interno',
    'portal.backToSite': '← Torna al sito pubblico',
    'portal.eyebrow': 'Area riservata',
    'portal.loginSubtitle': 'Contabilità familiare per vendite, lattine, spese e resa della raccolta.',
    'portal.emailLabel': 'Indirizzo e-mail',
    'portal.emailPlaceholder': 'famiglia@esempio.it',
    'portal.passwordLabel': 'Password',
    'portal.passwordPlaceholder': 'Inserisci password',
    'portal.loginBtn': 'Accedi',
    'portal.loginFailed': 'Accesso non riuscito.',
    'portal.cloudBanner': 'Firebase Live-Sync attivo: accedi con la tua e-mail e password di famiglia.',
    'portal.wrongPasscode': 'Password errata. In modalità locale la password predefinita è "toscana2026".',
    'portal.unknownTable': 'Tabella sconosciuta: {table}',

    'portal.headerSub': 'Portale Interno di Famiglia',
    'portal.modeLocal': 'Modalità Locale',
    'portal.modeLocalBadge': 'Modalità Locale (Browser)',
    'portal.modeLiveBadge': 'Live-Sync ({email})',
    'portal.yearFilterAria': 'Filtra anno di raccolta',
    'portal.allYears': 'Tutte le annate',
    'portal.yearOption': 'Raccolta {year}',
    'portal.websiteBtn': 'Sito web',
    'portal.logoutBtn': 'Esci',
    'portal.kpiAria': 'Indicatori principali',
    'portal.tabsAria': 'Sezioni',
    'portal.tabSales': 'Vendite & Quantità',
    'portal.tabExpenses': 'Spese & Costi',
    'portal.tabHarvests': 'Raccolta & Resa',
    'portal.tabSettings': 'E-mail & Backup',

    'portal.kpiHarvest': 'Raccolta totale',
    'portal.kpiHarvestSub': '{kg} kg olio · Ø Resa: {resa}',
    'portal.kpiResaOpen': 'da inserire',
    'portal.kpiSold': 'Venduto / Assegnato',
    'portal.kpiRemaining': 'Rimanenza: {liters} L',
    'portal.kpiRevenue': 'Entrate',
    'portal.kpiRevenueSub': 'Pagato: {paid} · Aperto: {open} · Ø {avg} €/L',
    'portal.kpiCosts': 'Spese totali',
    'portal.kpiCostsSub': 'Costo al litro: {costPerL}',
    'portal.kpiBalance': 'Saldo / Margine',
    'portal.kpiBalanceSub': 'Entrate meno spese',

    'portal.saleFormTitleNew': 'Nuova vendita',
    'portal.saleFormTitleEdit': 'Modifica vendita',
    'portal.yearLabel': 'Annata',
    'portal.dateLabel': 'Data',
    'portal.buyerLabel': 'Acquirente / Destinatario *',
    'portal.buyerPlaceholder': 'es. Famiglia Rossi',
    'portal.containerLabel': 'Formato',
    'portal.sizeOption': 'Lattina da {size} Litri',
    'portal.sizeOther': 'Altri litri',
    'portal.qtyLabel': 'Quantità',
    'portal.customLitersLabel': 'Litri per unità',
    'portal.unitPriceLabel': 'Prezzo unitario (€)',
    'portal.totalPriceLabel': 'Prezzo totale (€)',
    'portal.calcPreview': 'Totale: {liters} L · {price}',
    'portal.statusLabel': 'Stato',
    'portal.notesLabel': 'Note (opzionale)',
    'portal.saleNotesPlaceholder': 'es. Consegna Natale, uso familiare ...',
    'portal.saveBtn': 'Salva',
    'portal.cancelBtn': 'Annulla',
    'portal.salesListTitle': 'Elenco vendite',
    'portal.salesSearchPlaceholder': 'Cerca nome o nota …',
    'portal.csvExport': 'Esporta CSV',
    'portal.salesEmpty': 'Nessuna vendita registrata in questa vista.',
    'portal.thDate': 'Data',
    'portal.thBuyer': 'Acquirente',
    'portal.thAmount': 'Quantità',
    'portal.thTotal': 'Totale',
    'portal.thStatus': 'Stato',
    'portal.thActions': 'Azioni',
    'portal.toggleStatusTitle': 'Clicca per alternare Pagato/Aperto',
    'portal.editBtn': 'Modifica',
    'portal.deleteBtn': 'Elimina',
    'portal.status.angefragt': 'Richiesto',
    'portal.status.reserviert': 'Riservato',
    'portal.status.offen': 'Aperto',
    'portal.status.offenOption': 'Aperto (consegnato, da pagare)',
    'portal.status.bezahlt': 'Pagato',
    'portal.statusChangedToast': 'Stato aggiornato a "{status}".',
    'portal.saleSavedToast': 'Vendita salvata.',
    'portal.saleDeletedToast': 'Vendita eliminata.',
    'portal.confirmDeleteSale': 'Eliminare davvero questa vendita?',

    'portal.expenseFormTitleNew': 'Nuova spesa',
    'portal.expenseFormTitleEdit': 'Modifica spesa',
    'portal.categoryLabel': 'Categoria',
    'portal.descLabel': 'Descrizione *',
    'portal.descPlaceholder': 'es. 25× lattine da 5L',
    'portal.amountLabel': 'Importo (€) *',
    'portal.paidByLabel': 'Pagato da',
    'portal.paidByPlaceholder': 'es. Lia / Comune',
    'portal.expensesListTitle': 'Riepilogo spese',
    'portal.expensesEmpty': 'Nessuna spesa registrata in questa vista.',
    'portal.thCategoryDesc': 'Categoria & Descrizione',
    'portal.thPaidBy': 'Pagato da',
    'portal.thAmountEur': 'Importo',
    'portal.expenseSavedToast': 'Spesa salvata.',
    'portal.expenseDeletedToast': 'Spesa eliminata.',
    'portal.confirmDeleteExpense': 'Eliminare davvero questa spesa?',
    'portal.expCat.Ölmühle / Pressung': 'Frantoio / Molitura',
    'portal.expCat.Kanister & Abfüllung': 'Lattine & Imbottigliamento',
    'portal.expCat.Baumpflege & Schnitt': 'Potatura & Cura ulivi',
    'portal.expCat.Erntehelfer & Werkzeug': 'Raccolta & Attrezzi',
    'portal.expCat.Labor & Zertifikat': 'Laboratorio & Analisi',
    'portal.expCat.Transport & Versand': 'Trasporto & Spedizione',
    'portal.expCat.Sonstiges': 'Altro',

    'portal.harvestFormTitleNew': 'Registra raccolta & resa',
    'portal.harvestFormTitleEdit': 'Modifica registro raccolta',
    'portal.harvestYearLabel': 'Annata *',
    'portal.pressDateLabel': 'Data molitura',
    'portal.millLabel': 'Frantoio',
    'portal.millPlaceholder': 'es. Frantoio Borgo Ricasoli',
    'portal.olivesKgLabel': 'Olive (kg)',
    'portal.oilKgLabel': 'Olio ottenuto (kg) *',
    'portal.oilLitersLabel': 'Olio (Litri) *',
    'portal.resaLabel': 'Resa (%)',
    'portal.resaPlaceholder': 'auto',
    'portal.harvestTipDefault':
      'Consiglio: inserendo Olive (kg) + Olio (kg) la resa (%) viene calcolata in automatico (1 kg olio ≈ 1,09 L).',
    'portal.harvestTipCalc': 'Resa calcolata: {resa} % ({oilKg} kg olio da {olivesKg} kg olive)',
    'portal.treesLabel': 'Numero alberi raccolti (opzionale)',
    'portal.harvestNotesLabel': 'Note (meteo, maturazione, particella …)',
    'portal.harvestListTitle': 'Registri raccolta & molitura',
    'portal.harvestsEmpty': 'Nessun registro di raccolta presente.',
    'portal.thYearDate': 'Anno / Data',
    'portal.thMill': 'Frantoio',
    'portal.thOlives': 'Olive',
    'portal.thOil': 'Olio (kg / L)',
    'portal.thResa': 'Resa',
    'portal.treesCount': '{count} ulivi',
    'portal.harvestSavedToast': 'Registro raccolta salvato.',
    'portal.harvestDeletedToast': 'Registro raccolta eliminato.',
    'portal.confirmDeleteHarvest': 'Eliminare davvero questo registro di raccolta?',

    'portal.settingsRecipientsTitle': 'Destinatari e-mail attivi',
    'portal.settingsRecipientsDesc': 'Le richieste dal modulo pubblico vengono inviate a questi indirizzi (configurati in assets/js/config.js):',
    'portal.settingsRecipientsHint':
      'Per aggiungere o attivare altri familiari, imposta enabled: true in assets/js/config.js sotto contact.additionalEmails.',
    'portal.tagPrimary': 'Principale',
    'portal.tagActiveCc': 'Attivo (CC)',
    'portal.tagInactive': 'Inattivo',
    'portal.settingsBackupTitle': 'Backup & Esportazione',
    'portal.settingsBackupDesc':
      'Scarica tutte le vendite, spese e raccolte in formato JSON oppure importa un backup esistente.',
    'portal.exportJsonBtn': 'Backup completo (.json)',
    'portal.importJsonBtn': 'Importa backup',
    'portal.storageCloud': 'Archivio: Firebase Cloud Firestore (sincronizzazione live per tutti i dispositivi familiari).',
    'portal.storageLocal':
      'Archivio: Locale nel browser (LocalStorage). Per sincronizzare tutti i dispositivi configura Firebase o esporta regolarmente il backup JSON.',

    'portal.dbGuideTitle': 'Configura il database condiviso (Firebase Live-Sync)',
    'portal.dbGuideIntro':
      'Il portale è attualmente in modalità locale (i dati restano solo su questo browser). Firebase (piano gratuito Spark) non va in pausa per inattività. Ecco come collegarlo in 5 minuti:',
    'portal.dbGuideStep1': 'Crea un progetto gratuito su console.firebase.google.com (piano Spark, nessuna carta richiesta).',
    'portal.dbGuideStep2': 'In Authentication → Sign-in method attiva "Email/Password" e aggiungi gli account di famiglia nella scheda Users.',
    'portal.dbGuideStep3': 'In Firestore Database crea il database (es. eur3) e nella scheda "Rules" pubblica il contenuto di firebase/firestore.rules (con le e-mail di famiglia).',
    'portal.dbGuideStep4': 'In Impostazioni progetto → Le tue app → Web (</>) registra un’app web e copia apiKey, authDomain, projectId e appId in assets/js/config.js.',
    'portal.dbGuideNote': 'Poi clicca qui sopra su "Importa backup" e carica il file Backups/olivenoel-backup-2026-12-02.json.',

    'portal.jsonExportToast': 'Backup JSON scaricato.',
    'portal.confirmReplaceBackup': 'SOSTITUIRE i dati esistenti con il backup? (Annulla = Unisci)',
    'portal.importSuccessToast': 'Backup importato con successo.',
    'portal.importFailedToast': 'Importazione non riuscita: {error}',
    'portal.saveFailedToast': 'Salvataggio non riuscito: {error}',
    'portal.loadFailedToast': 'Impossibile caricare i dati: {error}',
    'portal.csvSalesHeaders': ['Anno', 'Data', 'Acquirente', 'Lattina (L)', 'Quantità', 'Litri totali', 'Prezzo unitario (€)', 'Prezzo totale (€)', 'Stato', 'Note'],
    'portal.csvExpensesHeaders': ['Anno', 'Data', 'Categoria', 'Descrizione', 'Importo (€)', 'Pagato da', 'Note']
  },

  en: {
    'lang.label': 'Choose language',
    'nav.homeAria': 'Back to top',
    'nav.mainAria': 'Main navigation',
    'nav.openMenu': 'Open menu',
    'nav.story': 'Story',
    'nav.canisters': 'Our Oil & Tins',
    'nav.lab': 'Lab Results',
    'nav.inquiry': 'Request',
    'nav.intern': 'Family Area',

    'meta.titleSuffix': 'Extra Virgin Olive Oil from Casentino · Tuscany',
    'meta.description':
      'Olio Barone & Brigante – our first cold-pressed family Extra Virgin Olive Oil from Pieve Pontenano in Casentino (Tuscany). First harvest 2026: approx. 110 liters in 1, 2, and 5 liter tins on request.',

    'hero.imageAlt': 'Our olive grove in Pieve Pontenano overlooking the wooded hills of Casentino',
    'hero.title': 'Pure olive oil from our own family trees.',
    'hero.lead':
      'From our newly entrusted family olive trees in Pieve Pontenano in Casentino (Tuscany), we harvested our very first Olio Extravergine di Oliva this autumn – cold-pressed immediately after picking and filled in small batches.',
    'hero.ctaRequest': 'Request olive oil',
    'hero.ctaLab': 'Explore lab results',
    'hero.factsAria': 'Harvest highlights',
    'hero.fact1Value': '95 kg · approx. 110 L',
    'hero.fact1Label': 'First total harvest 2026',
    'hero.fact2Value': '0.10% acidity',
    'hero.fact2Label': '8× below EU EVO limit',
    'hero.fact3Value': '385.9 mg/kg',
    'hero.fact3Label': 'Natural polyphenols',
    'hero.fact4Value': '1 · 2 · 5 Liters',
    'hero.fact4Label': 'Light-protected tins',

    'story.imageAlt': 'Freshly harvested green and dark olives in our wooden crate in Casentino',
    'story.eyebrow': 'Our story',
    'story.title': 'A long-held family dream turns into liquid gold.',
    'story.p1':
      'Recently, we took over our own family olive grove on the hills of Pieve Pontenano in Casentino – a quiet, forested valley in eastern Tuscany. Among traditional stone terraces and mountain woods, our trees thrive under generous sun and cool mountain nights.',
    'story.p2':
      'In autumn 2026, the moment finally arrived: our very first harvest. Every olive was picked with care and cold-pressed straight away at the frantoio in Castelfranco di Sopra. This first season yielded around 95 kilograms – roughly 110 liters – of pure Extra Virgin oil, which we now share in small circles upon request.',
    'story.pillar1Title': 'Our own trees',
    'story.pillar1Sub': 'Family grove in Pieve Pontenano (Casentino)',
    'story.pillar2Title': 'Immediate pressing',
    'story.pillar2Sub': 'Cold-pressed at the Frantoio (Castelfranco di Sopra)',
    'story.pillar3Title': 'Limited batch',
    'story.pillar3Sub': 'Only approx. 110 liters from 2026 harvest',

    'gallery.eyebrow': 'From our grove · Casentino',
    'gallery.title': 'Scenes from our first 2026 harvest.',
    'gallery.lead':
      'Real photographs from our terraces in Pieve Pontenano, between silvery branches, harvest nets, and the wooded ridges of Casentino.',
    'gallery.cap1': 'Sunny slopes in Pieve Pontenano facing the wooded Casentino hills.',
    'gallery.alt1': 'Sunny row of olive trees on a slope in Casentino facing the wooded hills',
    'gallery.cap2': 'Harvest day with nets spread beneath the old trees – with four-legged company.',
    'gallery.alt2': 'Olive tree with green harvest nets and family dog during the olive harvest',
    'gallery.cap3': 'Freshly picked green and deep purple olives straight in the crate.',
    'gallery.alt3': 'Green harvest crate filled with freshly picked Tuscan olives and leaves',
    'gallery.cap4': 'Ripe fruit on the branch – moments before dropping onto the nets.',
    'gallery.alt4': 'Close-up of ripe dark olives among silvery-green leaves on the tree',
    'gallery.cap5': 'The view from our terraces across the mountain landscape around Pieve Pontenano.',
    'gallery.alt5': 'View over the wooded Casentino mountains near Pieve Pontenano',

    'oil.eyebrow': 'Our oil & filling',
    'oil.title': 'Fruity, vibrant, and sealed in light-proof tins.',
    'oil.lead':
      'Freshly pressed Tuscan olive oil shines with aromas of green grass, artichoke, and a lively peppery finish. To preserve this quality for months, we fill exclusively into opaque tinplate canisters.',
    'oil.card1Title': 'Character & Kitchen',
    'oil.card1Text':
      'With 385.9 mg/kg polyphenols and 461 mg/kg vitamin E, our oil brings bold vibrancy when drizzled raw (fettunta, burrata, grilled vegetables) while remaining remarkably stable for gentle cooking thanks to 75.9% oleic acid.',
    'oil.card1Alt': 'Golden-emerald extra virgin olive oil being poured into a ceramic bowl beside Tuscan bread',
    'oil.card2Title': 'Why tins?',
    'oil.card2Text':
      'Light and oxygen are the biggest enemies of great olive oil. Our 1, 2, and 5 liter tins completely block UV radiation. Tip: decant into a small dark glass bottle for daily kitchen use and keep the tin in a cool, dark cupboard.',
    'oil.card2Alt': 'Dark green Olio Barone & Brigante olive oil tins in 5 liter, 2 liter, and 1 liter sizes on a Tuscan stone table',
    'oil.canistersAria': 'Available tin sizes',
    'oil.onRequest': 'On request',
    'oil.selectBtn': 'Select & Request',
    'oil.addedToast': '{size} liter tin added to your request.',
    'oil.sizeUnit': 'Liters',

    'label.eyebrow': 'Our label · 2026 Harvest',
    'label.title': 'Crown, olive branch, and full transparency.',
    'label.text':
      'Every tin carries our classic Olio Barone & Brigante vintage label – showing its Pieve Pontenano origin, Frantoio Borgo Ricasoli pressing, and key 2026 laboratory metrics at a glance.',
    'label.meta': 'Raccolta 2026 · Pievepontenano · Acidità 0,10 % · Polifenoli 386 mg/kg',
    'label.imageAlt': 'Olio Barone & Brigante label – Raccolta 2026, Pieve Pontenano, Toscana',

    'lab.eyebrow': 'Certified quality',
    'lab.title': 'Our lab results – clearly explained.',
    'lab.lead':
      'Every harvest is laboratory-tested right after pressing. Here we transparently share all measured quality metrics and explain what they mean for flavor, freshness, and health.',
    'lab.tabsAria': 'Harvest vintages',
    'lab.metaDate': 'Analysis date',
    'lab.metaMill': 'Mill & Region',
    'lab.metaClass': 'Classification',
    'lab.metaMethod': 'Method · Batch',
    'lab.refFallback': 'Reference',
    'lab.accordionTrigger': 'View all {count} lab parameters from the {year} analysis in detail',
    'lab.thParam': 'Parameter',
    'lab.thValue': 'Measured',
    'lab.thUnit': 'Unit',
    'lab.thLimit': 'Reference / Limit',
    'lab.thNote': 'Assessment',
    'lab.privacyNote':
      'Note: All figures come directly from the official laboratory analysis ({method}, {date}, {location}). To protect private family data, the original certificate file is not published online.',

    'inquiry.eyebrow': 'Direct request',
    'inquiry.title': 'Reserve tins or write to us directly.',
    'inquiry.lead':
      'Because our harvest is small, we share our olive oil exclusively via personal request. Choose your desired sizes below – one click opens your email app with everything prefilled.',
    'inquiry.steppersAria': 'Select tin quantities',
    'inquiry.canisterLabel': '{size} Liter Tin',
    'inquiry.decAria': 'Decrease {size} liters',
    'inquiry.incAria': 'Increase {size} liters',
    'inquiry.totalLabel': 'Your current selection',
    'inquiry.noneSelected': 'No tin selected yet',
    'inquiry.summaryFormat': '{parts} (total {total} liters)',
    'inquiry.nameLabel': 'Your name *',
    'inquiry.namePlaceholder': 'e.g. Jane Doe',
    'inquiry.locationLabel': 'City / Phone (optional)',
    'inquiry.locationPlaceholder': 'e.g. Zurich / +41 ...',
    'inquiry.messageLabel': 'Message or handover preference',
    'inquiry.messagePlaceholder': 'Questions about the harvest, pickup, or shipping?',
    'inquiry.submitBtn': 'Open email app & send request',
    'inquiry.asideAria': 'Email recipients and preview',
    'inquiry.asideTitle': 'Directly to our family',
    'inquiry.asideDesc':
      'Your request is addressed to our primary email and automatically copied (CC) to any enabled family addresses.',
    'inquiry.previewLabel': 'Email message preview',
    'inquiry.copyRecipients': 'Copy recipients',
    'inquiry.copyMessage': 'Copy text (Webmail)',
    'inquiry.tagTo': 'To',
    'inquiry.previewSubjectPrefix': 'Subject:',
    'inquiry.mailGreeting': 'Hello everyone,',
    'inquiry.mailIntro': 'I am interested in your Tuscan extra virgin olive oil ({brand}, 2026 harvest).',
    'inquiry.mailSelectedHeader': 'Requested tins:',
    'inquiry.mailLine': '- {qty}× {size} liter tin ({sub} L)',
    'inquiry.mailTotalLine': 'Total quantity: {total} liters',
    'inquiry.mailGeneral': 'I would like to inquire generally about availability and pricing.',
    'inquiry.mailNoteHeader': 'Message:',
    'inquiry.mailNameLine': 'Name: {name}',
    'inquiry.mailNameMissing': '(please fill in)',
    'inquiry.mailLocationLine': 'City / Phone: {location}',
    'inquiry.mailClosing': 'Best regards',
    'inquiry.toastNameRequired': 'Please enter your name.',
    'inquiry.toastOpeningMail': 'Opening your email app …',
    'inquiry.toastRecipientsCopied': 'Recipient email(s) copied.',
    'inquiry.toastRecipientsFallback': 'Recipients: {all}',
    'inquiry.toastMessageCopied': 'Request text copied to clipboard.',
    'inquiry.toastCopyFailed': 'Copy failed – please select the text from the preview.',

    'footer.story': 'Story',
    'footer.canisters': 'Tins',
    'footer.lab': 'Lab Results',
    'footer.contact': 'Contact',
    'footer.intern': 'Family Login (Internal)',
    'footer.vintage': 'Olio Extravergine di Oliva · Vintage 2026',

    /* Internal Portal */
    'portal.pageTitlePrefix': 'Internal',
    'portal.backToSite': '← Back to public website',
    'portal.eyebrow': 'Internal area',
    'portal.loginSubtitle': 'Family ledger for sales, tin quantities, expenses, and harvest yield (resa).',
    'portal.emailLabel': 'Email address',
    'portal.emailPlaceholder': 'family@example.com',
    'portal.passwordLabel': 'Password',
    'portal.passwordPlaceholder': 'Enter password',
    'portal.loginBtn': 'Sign in',
    'portal.loginFailed': 'Sign in failed.',
    'portal.cloudBanner': 'Firebase Live-Sync active: sign in with your family email and password.',
    'portal.wrongPasscode': 'Incorrect password. Default in Local Mode is "toscana2026".',
    'portal.unknownTable': 'Unknown table: {table}',

    'portal.headerSub': 'Internal Family Portal',
    'portal.modeLocal': 'Local Mode',
    'portal.modeLocalBadge': 'Local Mode (Browser)',
    'portal.modeLiveBadge': 'Live-Sync ({email})',
    'portal.yearFilterAria': 'Filter harvest year',
    'portal.allYears': 'All harvests',
    'portal.yearOption': 'Harvest {year}',
    'portal.websiteBtn': 'Website',
    'portal.logoutBtn': 'Sign out',
    'portal.kpiAria': 'Key metrics',
    'portal.tabsAria': 'Sections',
    'portal.tabSales': 'Sales & Quantities',
    'portal.tabExpenses': 'Costs & Expenses',
    'portal.tabHarvests': 'Harvest & Yield',
    'portal.tabSettings': 'Email & Backup',

    'portal.kpiHarvest': 'Total harvest',
    'portal.kpiHarvestSub': '{kg} kg oil · Avg yield: {resa}',
    'portal.kpiResaOpen': 'pending',
    'portal.kpiSold': 'Sold / Allocated',
    'portal.kpiRemaining': 'Remaining: {liters} L',
    'portal.kpiRevenue': 'Revenue',
    'portal.kpiRevenueSub': 'Paid: {paid} · Open: {open} · Avg {avg} €/L',
    'portal.kpiCosts': 'Total costs',
    'portal.kpiCostsSub': 'Cost per liter: {costPerL}',
    'portal.kpiBalance': 'Balance / Profit',
    'portal.kpiBalanceSub': 'Revenue minus costs',

    'portal.saleFormTitleNew': 'Add new sale',
    'portal.saleFormTitleEdit': 'Edit sale',
    'portal.yearLabel': 'Harvest year',
    'portal.dateLabel': 'Date',
    'portal.buyerLabel': 'Buyer / Recipient *',
    'portal.buyerPlaceholder': 'e.g. Smith Family',
    'portal.containerLabel': 'Container',
    'portal.sizeOption': '{size} Liter Tin',
    'portal.sizeOther': 'Custom liters',
    'portal.qtyLabel': 'Quantity',
    'portal.customLitersLabel': 'Liters per unit',
    'portal.unitPriceLabel': 'Unit price (€)',
    'portal.totalPriceLabel': 'Total price (€)',
    'portal.calcPreview': 'Total: {liters} L · {price}',
    'portal.statusLabel': 'Status',
    'portal.notesLabel': 'Notes (optional)',
    'portal.saleNotesPlaceholder': 'e.g. Christmas handover, family use ...',
    'portal.saveBtn': 'Save',
    'portal.cancelBtn': 'Cancel',
    'portal.salesListTitle': 'Sales ledger',
    'portal.salesSearchPlaceholder': 'Search name or note …',
    'portal.csvExport': 'CSV Export',
    'portal.salesEmpty': 'No sales recorded in this view yet.',
    'portal.thDate': 'Date',
    'portal.thBuyer': 'Buyer',
    'portal.thAmount': 'Quantity',
    'portal.thTotal': 'Total',
    'portal.thStatus': 'Status',
    'portal.thActions': 'Actions',
    'portal.toggleStatusTitle': 'Click to toggle Paid/Open',
    'portal.editBtn': 'Edit',
    'portal.deleteBtn': 'Delete',
    'portal.status.angefragt': 'Requested',
    'portal.status.reserviert': 'Reserved',
    'portal.status.offen': 'Open',
    'portal.status.offenOption': 'Open (delivered, unpaid)',
    'portal.status.bezahlt': 'Paid',
    'portal.statusChangedToast': 'Status updated to "{status}".',
    'portal.saleSavedToast': 'Sale saved.',
    'portal.saleDeletedToast': 'Sale deleted.',
    'portal.confirmDeleteSale': 'Really delete this sale entry?',

    'portal.expenseFormTitleNew': 'Add new expense',
    'portal.expenseFormTitleEdit': 'Edit expense',
    'portal.categoryLabel': 'Category',
    'portal.descLabel': 'Description *',
    'portal.descPlaceholder': 'e.g. 25× 5L tin canisters',
    'portal.amountLabel': 'Amount (€) *',
    'portal.paidByLabel': 'Paid by',
    'portal.paidByPlaceholder': 'e.g. Lia / Shared',
    'portal.expensesListTitle': 'Expenses overview',
    'portal.expensesEmpty': 'No expenses recorded in this view yet.',
    'portal.thCategoryDesc': 'Category & Description',
    'portal.thPaidBy': 'Paid by',
    'portal.thAmountEur': 'Amount',
    'portal.expenseSavedToast': 'Expense saved.',
    'portal.expenseDeletedToast': 'Expense deleted.',
    'portal.confirmDeleteExpense': 'Really delete this expense entry?',
    'portal.expCat.Ölmühle / Pressung': 'Olive Mill / Pressing',
    'portal.expCat.Kanister & Abfüllung': 'Tins & Bottling',
    'portal.expCat.Baumpflege & Schnitt': 'Tree Care & Pruning',
    'portal.expCat.Erntehelfer & Werkzeug': 'Harvest Help & Tools',
    'portal.expCat.Labor & Zertifikat': 'Lab & Certificate',
    'portal.expCat.Transport & Versand': 'Transport & Shipping',
    'portal.expCat.Sonstiges': 'Other',

    'portal.harvestFormTitleNew': 'Log harvest & yield',
    'portal.harvestFormTitleEdit': 'Edit harvest log',
    'portal.harvestYearLabel': 'Harvest year *',
    'portal.pressDateLabel': 'Pressing date',
    'portal.millLabel': 'Olive mill (Frantoio)',
    'portal.millPlaceholder': 'e.g. Frantoio Borgo Ricasoli',
    'portal.olivesKgLabel': 'Olives (kg)',
    'portal.oilKgLabel': 'Oil pressed (kg) *',
    'portal.oilLitersLabel': 'Oil (Liters) *',
    'portal.resaLabel': 'Yield / Resa (%)',
    'portal.resaPlaceholder': 'auto',
    'portal.harvestTipDefault':
      'Tip: Enter olives (kg) + oil (kg) to calculate yield (%) automatically (1 kg oil ≈ 1.09 L).',
    'portal.harvestTipCalc': 'Calculated yield: {resa}% ({oilKg} kg oil from {olivesKg} kg olives)',
    'portal.treesLabel': 'Number of trees harvested (optional)',
    'portal.harvestNotesLabel': 'Notes (weather, ripeness, plot …)',
    'portal.harvestListTitle': 'Harvest & pressing logs',
    'portal.harvestsEmpty': 'No harvest logs recorded yet.',
    'portal.thYearDate': 'Year / Date',
    'portal.thMill': 'Mill',
    'portal.thOlives': 'Olives',
    'portal.thOil': 'Oil (kg / L)',
    'portal.thResa': 'Yield',
    'portal.treesCount': '{count} trees',
    'portal.harvestSavedToast': 'Harvest log saved.',
    'portal.harvestDeletedToast': 'Harvest log deleted.',
    'portal.confirmDeleteHarvest': 'Really delete this harvest log?',

    'portal.settingsRecipientsTitle': 'Active email recipients',
    'portal.settingsRecipientsDesc': 'Public inquiry emails are sent to these addresses (configured in assets/js/config.js):',
    'portal.settingsRecipientsHint':
      'To add or enable additional family members, set enabled: true under contact.additionalEmails in assets/js/config.js.',
    'portal.tagPrimary': 'Primary',
    'portal.tagActiveCc': 'Active (CC)',
    'portal.tagInactive': 'Inactive',
    'portal.settingsBackupTitle': 'Backup & Export',
    'portal.settingsBackupDesc':
      'Download all sales, expenses, and harvest logs as a JSON backup or restore an existing backup file.',
    'portal.exportJsonBtn': 'Full backup (.json)',
    'portal.importJsonBtn': 'Import backup',
    'portal.storageCloud': 'Storage: Firebase Cloud Firestore (live sync across all logged-in family devices).',
    'portal.storageLocal':
      'Storage: Local in browser (LocalStorage). Set up Firebase for multi-device live sync, or export JSON backups regularly.',

    'portal.dbGuideTitle': 'Set up shared database (Firebase Live-Sync)',
    'portal.dbGuideIntro':
      'The portal is currently running in Local Mode (data stays in this browser only). Firebase (free Spark plan) never pauses for inactivity. Follow these 4 steps to enable family sync:',
    'portal.dbGuideStep1': 'Create a free project at console.firebase.google.com (Spark plan, no credit card needed).',
    'portal.dbGuideStep2': 'Under Authentication → Sign-in method enable Email/Password, then add your family accounts under Users.',
    'portal.dbGuideStep3': 'Under Firestore Database create a database (e.g., eur3) and in the Rules tab publish the rules from firebase/firestore.rules (listing your family emails).',
    'portal.dbGuideStep4': 'Under Project Settings → Your apps → Web (</>) register a web app and copy apiKey, authDomain, projectId, and appId into assets/js/config.js.',
    'portal.dbGuideNote': 'Then use "Import backup" above to upload Backups/olivenoel-backup-2026-12-02.json.',

    'portal.jsonExportToast': 'JSON backup downloaded.',
    'portal.confirmReplaceBackup': 'REPLACE existing entries with the backup? (Cancel = Merge)',
    'portal.importSuccessToast': 'Backup imported successfully.',
    'portal.importFailedToast': 'Import failed: {error}',
    'portal.saveFailedToast': 'Save failed: {error}',
    'portal.loadFailedToast': 'Could not load records: {error}',
    'portal.csvSalesHeaders': ['Year', 'Date', 'Buyer', 'Tin (L)', 'Qty', 'Total Liters', 'Unit Price (€)', 'Total Price (€)', 'Status', 'Notes'],
    'portal.csvExpensesHeaders': ['Year', 'Date', 'Category', 'Description', 'Amount (€)', 'Paid By', 'Notes']
  }
};

function detectInitialLang() {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = (params.get('lang') || '').toLowerCase();
    if (SUPPORTED_LANGS.includes(paramLang)) {
      localStorage.setItem(LANG_STORAGE_KEY, paramLang);
      return paramLang;
    }
  } catch {
    // ignore URL/storage issues
  }

  try {
    const saved = (localStorage.getItem(LANG_STORAGE_KEY) || '').toLowerCase();
    if (SUPPORTED_LANGS.includes(saved)) return saved;
  } catch {
    // ignore storage issues
  }

  const navLang = (typeof navigator !== 'undefined' ? navigator.language || 'de' : 'de').toLowerCase();
  if (navLang.startsWith('it')) return 'it';
  if (navLang.startsWith('en')) return 'en';
  return 'de';
}

let currentLang = detectInitialLang();
if (typeof document !== 'undefined') {
  document.documentElement.lang = currentLang;
}

export function getLang() {
  return currentLang;
}

export function getLocale(lang = currentLang) {
  return LOCALES[lang] || 'de-DE';
}

export function setLang(lang) {
  const next = SUPPORTED_LANGS.includes(lang) ? lang : 'de';
  currentLang = next;
  if (typeof document !== 'undefined') {
    document.documentElement.lang = next;
  }
  try {
    localStorage.setItem(LANG_STORAGE_KEY, next);
  } catch {
    // ignore
  }
  return next;
}

export function t(key, vars = {}, lang = currentLang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.de;
  let value = dict[key] ?? TRANSLATIONS.de[key] ?? key;
  if (typeof value === 'string' && vars) {
    for (const [k, v] of Object.entries(vars)) {
      value = value.replaceAll(`{${k}}`, String(v ?? ''));
    }
  }
  return value;
}

export function pickLocalized(val, lang = currentLang) {
  if (val == null) return '';
  if (typeof val === 'string') return val;
  if (typeof val === 'object') {
    return val[lang] ?? val.de ?? val.en ?? val.it ?? '';
  }
  return String(val);
}

export function applyStaticTranslations(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });

  root.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key) el.setAttribute('placeholder', t(key));
  });

  root.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    if (key) el.setAttribute('aria-label', t(key));
  });

  root.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    const key = el.getAttribute('data-i18n-alt');
    if (key) el.setAttribute('alt', t(key));
  });
}

export function syncLangSwitchers(root = document) {
  const active = getLang();
  root.querySelectorAll('.lang-switcher').forEach((switcher) => {
    switcher.setAttribute('aria-label', t('lang.label'));
    switcher.querySelectorAll('[data-lang]').forEach((btn) => {
      const isSelected = btn.getAttribute('data-lang') === active;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-pressed', String(isSelected));
    });
  });
}

export function setupLangSwitcher(onChange) {
  syncLangSwitchers();
  document.querySelectorAll('.lang-switcher [data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextLang = btn.getAttribute('data-lang');
      if (!nextLang || nextLang === getLang()) return;
      setLang(nextLang);
      syncLangSwitchers();
      if (typeof onChange === 'function') onChange(nextLang);
    });
  });
}
