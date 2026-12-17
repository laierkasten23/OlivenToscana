# Olio Barone & Brigante — Website & Internes Portal

Eine ästhetische, statische Website für **GitHub Pages** ohne Build-Schritt:
- **Öffentliche Seite (`index.html`)**: Geschichte eurer ersten Ernte, Kanister-Auswahl (1 L, 2 L, 5 L), verständlich erklärte Laborwerte aus eurem Zertifikat (ohne das Originaldokument zu veröffentlichen) und direkte E-Mail-Anfrage (`mailto:` mit Hauptadresse + optionalen CC-Adressen).
- **Internes Familien-Portal (`intern.html`)**: Login-geschützter Bereich zum Festhalten von Verkäufen (Mengen, Kanister, Preise, Zahlungsstatus), Ausgaben/Kosten sowie Erntedaten inkl. **Resa-Rechner** (Oliven kg → Öl kg / Liter → Ausbeute %).

---

## 1. Name & E-Mail-Empfänger anpassen

Alle zentralen Einstellungen liegen in **[assets/js/config.js](./assets/js/config.js)**:

1. **Markenname**: Unter `brand.name` euren gewählten Namen eintragen (wird überall automatisch übernommen).
2. **E-Mail-Empfänger**:
   - `contact.primaryEmail`: Deine Haupt-E-Mail-Adresse eintragen.
   - `contact.additionalEmails`: Weitere Familien-Adressen eintragen und bei Bedarf auf `enabled: true` setzen – sie werden dann automatisch als CC in jede Anfrage eingefügt.

---

## 2. Neues Erntejahr & Zertifikatswerte hinzufügen

1. Lege das Original-Zertifikat (Bild oder PDF) wie gewohnt in den Ordner **`Zertifikate/`**.
   *(Der GitHub-Pages-Workflow schließt `Zertifikate/` automatisch von der Veröffentlichung aus.)*
2. Öffne **[assets/js/harvests.js](./assets/js/harvests.js)** und füge am Anfang des `HARVESTS`-Arrays ein neues Objekt für das neue Jahr (z. B. `2027`) hinzu – auf der Website erscheint dann automatisch ein Jahres-Tab zum Umschalten.

---

## 3. Eigene Fotos

Die optimierten Bilder liegen in **`assets/images/`** (u. a. `hero-casentino.jpg`, `harvest-olives-wood.jpg`, `grove-*.jpg`, `oil-pour.png`, `canisters.png`, `emblem.png`, `etikett-2026.png`, `favicon.png`). Unbearbeitete Originalfotos bleiben lokal in `Originale/` (via `.gitignore` ausgeschlossen).

---

## 4. Internes Portal: Lokal-Modus vs. Firebase Live-Sync

Standardmäßig läuft `intern.html` sofort im **Lokal-Modus** (Browser-Speicher + JSON-Backup; Standard-Passwort `toscana2026`). Damit die gesamte Familie von verschiedenen Handys/Computern gleichzeitig auf denselben Datenstand zugreifen kann – und die Datenbank auch nach mehreren Monaten Inaktivität **nicht pausiert** wird –, nutzt das Portal **Firebase (kostenloser Spark-Tarif: Authentication + Cloud Firestore)**:

1. Auf [console.firebase.google.com](https://console.firebase.google.com) ein kostenloses Projekt anlegen (Spark-Tarif, ohne Kreditkarte).
2. Unter **Authentication → Sign-in method** die Methode **E-Mail/Passwort** aktivieren und unter **Users** die E-Mail-Adressen + Passwörter der Familienmitglieder anlegen.
3. Unter **Firestore Database** eine Datenbank (z. B. `eur3` / Europa) anlegen, in den Tab **Rules** wechseln, den Inhalt von **[firebase/firestore.rules](./firebase/firestore.rules)** einfügen (dort alle erlaubten Familien-E-Mails ergänzen) und auf **Publish** klicken.
4. Unter **Project Settings → Your apps → Web (`</>`)** eine Web-App registrieren und `apiKey`, `authDomain`, `projectId` und `appId` in **[assets/js/config.js](./assets/js/config.js)** unter `firebase` eintragen.

---

## 5. Neues Familienmitglied hinzufügen (Step-by-Step)

Damit eine weitere Person sowohl **E-Mail-Anfragen in Kopie (CC)** erhält als auch im **internen Portal (`intern.html`) alle gemeinsamen Daten sieht**, sind immer diese **3 Schritte** nötig:

1. **Firebase Authentication (Login-Konto anlegen)**:
   - In der [Firebase Console](https://console.firebase.google.com) das Projekt **`olives-b8d8f`** öffnen.
   - Links auf **Build → Authentication → Users → Add user** klicken und **E-Mail + Passwort** anlegen.
   - *(Hinweis: Damit kann sich die Person anmelden, sieht aber noch keine Daten – dafür ist Schritt 2 zwingend nötig.)*
2. **Firestore Security Rules (Datenzugriff freischalten)**:
   - In der Firebase Console auf **Build → Firestore Database → Rules** wechseln.
   - In `isFamilyMember()` die E-Mail-Adresse (in **Kleinbuchstaben**, kommagetrennt) ergänzen:
     ```javascript
     && request.auth.token.email in [
       'lia.schmid98@gmail.com',
       'valerieeberhard@yahoo.de'
     ];
     ```
   - Oben auf **Publish** klicken!
   - *(Dieselbe Änderung am besten auch in **[firebase/firestore.rules](./firebase/firestore.rules)** im Repo nachziehen – Git allein veröffentlicht die Rules aber **nicht** automatisch in Firebase.)*
3. **E-Mail-Empfänger (CC) & Anzeige im Portal (`assets/js/config.js`)**:
   - In **[assets/js/config.js](./assets/js/config.js)** unter `contact.additionalEmails` den Eintrag mit `enabled: true` hinzufügen, z. B.:
     ```javascript
     { label: 'Valerie (CC)', email: 'valerieeberhard@yahoo.de', enabled: true }
     ```
   - Änderungen committen und auf `main` pushen; sobald der GitHub-Actions-Deploy durchgelaufen ist, im Browser einen Hard-Reload (`Cmd + Shift + R`) machen.

### Daten in Firebase ansehen & prüfen
- In der Firebase Console unter **Build → Firestore Database → Data** liegen die drei gemeinsamen Collections, auf die alle freigeschalteten Familienmitglieder gemeinsam zugreifen:
  - **`harvest_logs`** (Ernte & Resa)
  - **`sales`** (Verkäufe & Mengen)
  - **`expenses`** (Kosten & Ausgaben)
- Falls die Collections noch leer sind, obwohl du lokal bereits Einträge hattest, wurden diese im **Lokal-Modus** nur in deinem Browser gespeichert: In `intern.html` (wenn oben `Live-Sync (...)` steht) unter **E-Mail & Backup → Backup importieren** dein `.json`-Backup einspielen, um die Daten nach Firebase zu übertragen.

---

## 6. Auf GitHub Pages veröffentlichen

1. Dieses Projekt in ein GitHub-Repository (Branch `main`) pushen.
   *(Tipp: Wenn das Repo öffentlich sein soll, das `#` vor `Zertifikate/` in `.gitignore` entfernen, damit die Original-Zertifikate nur lokal bleiben.)*
2. Auf GitHub unter **Settings → Pages → Build and deployment → Source** auf **GitHub Actions** stellen.
3. Der Workflow **[.github/workflows/deploy-pages.yml](./.github/workflows/deploy-pages.yml)** baut automatisch ein sauberes `_site/`-Paket (nur `index.html`, `intern.html` und `assets/`) und veröffentlicht die Seite.
