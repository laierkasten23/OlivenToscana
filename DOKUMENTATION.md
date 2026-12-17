# Technische Dokumentation & Wartungshandbuch

Dieses Dokument beschreibt den technischen Aufbau der Familien-Olivenöl-Website (**Pieve Pontenano, Toskana**): von der Architektur und dem Design-System über die GitHub-Pages-Deployment-Pipeline und das Sicherheitskonzept bis hin zur Datenbank und Schritt-für-Schritt-Anleitungen für Erweiterungen.

---

## 1. Systemübersicht & Architektur

Die Anwendung ist bewusst als **Zero-Build Static Web App** umgesetzt. Es gibt keinen Paketmanager (`npm`), keinen Bundler (`vite`/`webpack`) und keinen eigenen Backend-Server. Der Browser lädt standardisiertes HTML5, CSS3 und native JavaScript-ES-Module (`<script type="module">`) direkt von GitHub Pages.

### Daten- und Modulfluss

```mermaid
flowchart LR
  User["Besucher / Familie"] -->|"Öffentliche Seite"| Index["index.html"]
  User -->|"Internes Portal"| Intern["intern.html"]

  Index --> MainJS["assets/js/main.js"]
  MainJS --> ConfigJS["assets/js/config.js"]
  MainJS --> HarvestsJS["assets/js/harvests.js"]
  MainJS -->|"mailto:-Link"| MailApp["E-Mail-Programm (Primary + CC)"]

  Intern --> InternJS["assets/js/intern.js"]
  InternJS --> ConfigJS
  InternJS --> StorageJS["assets/js/storage.js"]

  StorageJS -->|"supabase.url leer"| LocalStore["Browser LocalStorage + SessionStorage"]
  StorageJS -->|"supabase.url gesetzt"| Supabase["Supabase Auth & PostgreSQL (RLS)"]
```

### Projektstruktur

| Pfad | Zweck | Öffentlich auf GitHub Pages? |
| --- | --- | --- |
| `index.html` | Öffentliche Marketing-Website (Hero, Geschichte, Kanister, Laborwerte, Anfrage) | Ja |
| `intern.html` | Login-geschütztes internes Familien-Portal (`noindex, nofollow`) | Ja |
| `assets/css/style.css` | Globales Design-System, Farb-Tokens, Typografie & Public-Layout | Ja |
| `assets/css/intern.css` | Zusätzliche Styles für Login, KPI-Karten, Formulare & Tabellen | Ja |
| `assets/js/config.js` | Zentrale Konfiguration (Markenname, E-Mail-Verteiler, Kanister, Supabase, Lokal-Passwort) | Ja |
| `assets/js/harvests.js` | Strukturierte Labor- & Erntewerte pro Jahrgang (2026: 6 Highlights, 21 Parameter) | Ja |
| `assets/js/main.js` | Rendering & Interaktionen für `index.html` (Tabs, Akkordeon, Stepper, `mailto:`) | Ja |
| `assets/js/storage.js` | Datenzugriffsschicht (schaltet automatisch zwischen Lokal-Modus und Supabase um) | Ja |
| `assets/js/intern.js` | Portal-Logik (Login-Gate, KPI-Berechnung, Formulare, Resa-Rechner, CSV/JSON-Export) | Ja |
| `assets/images/*.png` | Vier redaktionelle Bilder (`hero-tuscany`, `harvest-olives`, `oil-pour`, `canisters`) | Ja |
| `supabase/schema.sql` | SQL-Setup für Tabellen & Row Level Security in Supabase | Nein |
| `.github/workflows/deploy-pages.yml` | GitHub-Actions-Pipeline für den sauberen Build nach `_site/` | Nein |
| `.gitignore` | Schließt lokale & sensible Ordner von Git aus | Nein |
| `Zertifikate/` | Private Original-Laborzertifikate (Bilder/PDFs) | **Nein** (in `.gitignore` & nicht in `_site/`) |
| `Backups/` & `CSV/` | Lokale Ablage für exportierte JSON-Backups & CSV-Tabellen | **Nein** (in `.gitignore` & nicht in `_site/`) |
| `README.md` & `DOKUMENTATION.md` | Anleitungen & technische Dokumentation | Nein |

---

## 2. Implementierung im Detail

### 2.1 Design-System (`assets/css/style.css` & `assets/css/intern.css`)

- **Farb-Tokens (`:root`)**:
  - Hintergrund & Flächen: `--bg: #FAF8F3` (warmer Kalkstein), `--surface: #F2EDE3`, `--card: #FFFFFF`
  - Primär- & Akzentfarben: `--olive-deep: #2C3E2D`, `--olive-sage: #5C6F56`, `--terracotta: #A65D3B`, `--gold: #C59B27`
  - Text & Rahmen: `--ink: #1E201E`, `--ink-muted: #5A5D57`, `--border: rgba(44, 62, 45, 0.13)`
- **Typografie**: Google Fonts `Cormorant Garamond` für Überschriften und Kennzahlen (`--font-serif`) sowie `Plus Jakarta Sans` für Fließtext und Formulare (`--font-sans`).
- **Wichtige globale Regel (`[hidden]`)**:
  ```css
  [hidden] {
    display: none !important;
  }
  ```
  Da Klassen wie `.auth-wrapper { display: grid; }` oder `.portal-field { display: flex; }` eine höhere Spezifität als das Browser-Standard-Stylesheet haben, erzwingt diese Regel, dass per JavaScript gesetzte `element.hidden = true`-Zustände (z. B. Ausblenden der Login-Maske nach dem Login) zuverlässig greifen.
- **Responsive Breakpoints**:
  - `index.html` (`style.css`): `980px` (2-spaltige Layouts auf 1 Spalte, 4-er Grids auf 2 Spalten) und `720px` (mobiles Hamburger-Menü, 1-spaltige Karten).
  - `intern.html` (`intern.css`): `1100px` (KPI-Grid 5 → 3 Spalten, Formular/Tabelle untereinander) und `700px` (1-spaltig für Mobilgeräte).
- **Scroll-Animationen**: `main.js` setzt `js-ready` auf `<html>` und beobachtet `.reveal`-Elemente per `IntersectionObserver`. Nutzer mit `prefers-reduced-motion: reduce` sehen Inhalte direkt ohne Animation.

### 2.2 Zentrale Konfiguration (`assets/js/config.js`)

`SITE_CONFIG` bündelt alle veränderbaren Eckdaten an einer Stelle:
- `brand`: `name`, `subtitle`, `region`, `tagline`, `footerNote` – werden beim Laden sowohl auf `index.html` (via `data-brand-name`, `data-brand-subtitle`, `data-brand-region`) als auch auf `intern.html` eingespielt.
- `contact`: `primaryEmail`, `additionalEmails` (Array aus `{ label, email, enabled }`) und `defaultSubjectPrefix`.
- `canisters`: Array der angebotenen Gebinde (`1`, `2`, `5` Liter) inkl. `badge`, `tagline`, `description`.
- `supabase`: `url` und `anonKey`. Sind beide leer, arbeitet das Portal im Lokal-Modus.
- `localDemo`: `passcodeSha256` (SHA-256-Hash in Kleinbuchstaben) und Hinweistext.

### 2.3 Öffentliche Website (`index.html`, `assets/js/main.js`, `assets/js/harvests.js`)

- **Kanister-Auswahl (`renderCanisters`)**: Rendert die Karten aus `SITE_CONFIG.canisters`. Ein Klick auf *„Auswählen & Anfragen“* erhöht die gewünschte Anzahl im Anfrageformular (`state.quantities[sizeL]`), aktualisiert die E-Mail-Vorschau und scrollt weich zu `#anfrage`.
- **Laborwerte (`renderYearTabs`, `renderHarvestLab`)**:
  - Liest das Array `HARVESTS` aus `harvests.js` und erzeugt oben automatisch einen Jahres-Umschalter (`Ernte 2026`, später `Ernte 2027`, …).
  - Zeigt 4 Metadaten-Felder (Datum, Ölmühle, Klassifizierung, Prüfverfahren/Charge), 6 visuell aufbereitete Qualitätskarten mit Vergleichsbalken gegen EU-Grenzwerte und darunter ein aufklappbares Akkordeon (`<button aria-expanded>`), das alle 21 Laborparameter nach Kategorien gruppiert auflistet.
- **Direkte E-Mail-Anfrage (`buildMailPayload`, `setupInquiryForm`)**:
  - Baut einen RFC-konformen `mailto:`-Link: `mailto:<primaryEmail>?cc=<aktive_CCs>&subject=...&body=...`.
  - Alle aktivierten Einträge aus `SITE_CONFIG.contact.additionalEmails` (`enabled: true`) werden automatisch als `cc=` angehängt und im rechten Empfänger-Kasten angezeigt.
  - Falls ein Besucher im Browser kein Standard-E-Mail-Programm verknüpft hat (z. B. reine Webmail-Nutzung im Browser), stehen Buttons zum Kopieren der Empfängeradressen und des vollständigen Anfragetextes bereit.

### 2.4 Internes Familien-Portal (`intern.html`, `assets/js/intern.js`)

Nach erfolgreicher Anmeldung berechnet `renderKpis()` live aus den gefilterten Datensätzen (einzelnes Erntejahr oder *Alle Erntejahre*):
1. **Ernte gesamt**: Summe `oil_liters`, Summe `oil_kg` und gewichtete Durchschnitts-Resa (`(totalOilKg / totalOlivesKg) * 100`, mit Fallback auf den Mittelwert manuell eingetragener `resa_percent`-Werte).
2. **Verkauft / Vergeben**: Summe `total_liters`, Restbestand (`Math.max(0, totalLiters - soldLiters)`) und Fortschrittsbalken.
3. **Einnahmen**: Gesamtsumme `total_price_eur`, aufgeschlüsselt nach Status `bezahlt` vs. offen, plus Durchschnittspreis je Liter.
4. **Kosten gesamt**: Summe `amount_eur` aus `expenses` und Selbstkosten pro geerntetem Liter.
5. **Saldo / Gewinn**: `Einnahmen − Kosten` mit grüner bzw. roter Kennzeichnung.

Darunter arbeiten vier Tabs:
- **Verkäufe & Mengen**: Formular mit automatischer Liter- und Preisberechnung (beidseitig: Änderung des Einzelpreises berechnet den Gesamtpreis und umgekehrt), Schnell-Umschalten des Status per Klick auf das Status-Badge in der Tabelle (`bezahlt` ↔ `offen`), Live-Suche und CSV-Export.
- **Kosten & Ausgaben**: Erfassung nach Kategorie mit dynamischer Balkenauswertung pro Kategorie und CSV-Export.
- **Ernte & Resa**: Erfassung einzelner Pressungen; bei Eingabe von `Oliven (kg)` und `Öl (kg)` wird die `Resa (%)` automatisch berechnet (`(oil_kg / olives_kg) * 100`) und beim Ölgewicht automatisch ein Liter-Richtwert (`oil_kg / 0.916`) vorgeschlagen, solange das Liter-Feld nicht manuell überschrieben wurde.
- **E-Mail & Backup**: Zeigt die aktuell aktiven Empfänger aus `config.js` und bietet Komplett-Export/Import als `.json`.

---

## 3. Deployment-Pipeline (Git → GitHub Actions → GitHub Pages)

Die Veröffentlichung auf GitHub Pages läuft automatisch über den Workflow `.github/workflows/deploy-pages.yml`:

```mermaid
flowchart LR
  Local["Lokales Repo (git push main)"] -->|"Trigger on push / manual"| Checkout["1. actions/checkout@v4"]
  Checkout --> Stage["2. Staging in _site/ (Whitelist)"]
  Stage --> ConfigPages["3. actions/configure-pages@v5"]
  ConfigPages --> Upload["4. actions/upload-pages-artifact@v3"]
  Upload --> Deploy["5. actions/deploy-pages@v4"]
  Deploy --> Live["Live unter *.github.io"]
```

### Warum sensible & private Dateien nicht online landen

Der entscheidende Schritt ist das **Whitelist-Staging**:
```bash
mkdir -p _site
cp index.html intern.html _site/
cp -r assets _site/assets
touch _site/.nojekyll
```
1. **Strikte Whitelist für die Live-Website**: Es werden *ausschließlich* `index.html`, `intern.html` und `assets/` nach `_site/` kopiert. Alle anderen Ordner (`Zertifikate/`, `Backups/`, `CSV/`, `supabase/`, `.git/`) sowie `README.md` und `DOKUMENTATION.md` landen niemals auf dem Webserver.
2. **`.nojekyll`**: Verhindert, dass GitHub Pages versucht, Dateien über Jekyll zu parsen oder Ordner mit Unterstrichen zu filtern.
3. **Schutz bereits auf Git-Ebene (`.gitignore`)**: Da kostenlose GitHub-Pages-Repositories meist öffentlich (`Public`) sind, ignoriert `.gitignore` zusätzlich `Zertifikate/`, `Backups/`, `CSV/`, `_site/`, `.DS_Store` und `Thumbs.db`. Dadurch verbleiben Original-Zertifikate, JSON-Backups und Verkaufs-CSVs ausschließlich lokal auf eurem Computer und erscheinen nicht in der öffentlichen Git-Historie.
4. **Berechtigungen & Concurrency**: Der Workflow nutzt minimal notwendige Rechte (`contents: read`, `pages: write`, `id-token: write`) und verhindert über `concurrency.group: pages` parallele Kollisionen bei schnellen aufeinanderfolgenden Pushes. Über `workflow_dispatch` lässt sich das Deployment jederzeit auch manuell im GitHub-Tab **Actions** neu starten.

---

## 4. Sicherheit & Datenschutz

Das interne Portal unterstützt zwei Betriebsarten, die sich in ihrem Sicherheitsniveau deutlich unterscheiden:

| Kriterium | Lokal-Modus (Standard out-of-the-box) | Supabase-Modus (Produktiv-Empfehlung) |
| --- | --- | --- |
| **Aktivierung** | Automatisch, wenn `supabase.url` / `anonKey` leer sind | Sobald `url` und `anonKey` in `config.js` eingetragen sind |
| **Authentifizierung** | Clientseitiger Passwort-Vergleich via SHA-256-Hash | Echte serverseitige Anmeldung (E-Mail + Passwort, JWT-Session) |
| **Datenspeicherung** | `localStorage` im jeweiligen Browser (kein Geräte-Sync) | Zentrale PostgreSQL-Datenbank mit Live-Sync auf allen Geräten |
| **Zugriffsschutz** | UI-Sperre im Browser (`sessionStorage`) | PostgreSQL **Row Level Security (RLS)** auf Datenbankebene |
| **Geeignet für** | Sofortiges lokales Testen & Einzelgerät-Nutzung | Gemeinsame Familien-Nutzung über Handys & Computer |

### Wie die Sicherheit im Detail geregelt ist

1. **Lokal-Modus (`storage.js`)**:
   - Prüft das eingegebene Passwort gegen `SITE_CONFIG.localDemo.passcodeSha256` (Standard: `toscana2026`).
   - Nutzt `crypto.subtle.digest('SHA-256', ...)` und schaltet in unverschlüsselten lokalen Testumgebungen (z. B. `http://192.168.x.x` ohne HTTPS) automatisch auf eine reine JavaScript-SHA-256-Implementierung (`sha256FallbackHex`) um.
   - **Wichtige Grenze**: Da alle Dateien auf GitHub Pages statisch sind, ist das JavaScript inklusive Hash öffentlich einsehbar. Echte Daten liegen im Lokal-Modus ohnehin nur im Browser des jeweiligen Nutzers (`localStorage`). Für gemeinsam genutzte, vertrauliche Familien- und Kundendaten sollte daher **Supabase** aktiviert werden.
2. **Supabase-Modus (`supabase/schema.sql` + `storage.js`)**:
   - Alle drei Tabellen (`harvest_logs`, `sales`, `expenses`) haben `enable row level security` aktiviert.
   - Die einzige Policy lautet `to authenticated using (true) with check (true)`. Öffentliche Website-Besucher besitzen lediglich die Rolle `anon` und erhalten von PostgreSQL bei jedem Lese- oder Schreibversuch **0 Zeilen bzw. eine Zugriffsverweigerung**.
   - Genau deshalb ist es unbedenklich, die `supabase.url` und den `anonKey` (der bei Supabase ausdrücklich als öffentlicher Client-Key gedacht ist) in `assets/js/config.js` abzulegen – geschützt wird die Datenbank nicht durch das Verstecken des Keys, sondern durch das JWT-Login + RLS.
   - In `intern.html` existiert bewusst **keine öffentliche Registrierungsfunktion („Sign up“)**: Neue Familienkonten legt ausschließlich ihr als Admins direkt im Supabase-Dashboard an.
3. **Schutz vor XSS & Suchmaschinen**:
   - Alle vom Nutzer eingegebenen Texte (`buyer_name`, `description`, `notes`, usw.) werden in `intern.js` vor dem Einfügen in HTML-Tabellen konsequent durch `escapeHtml()` maskiert.
   - `intern.html` trägt `<meta name="robots" content="noindex, nofollow">`, damit Suchmaschinen die interne Seite nicht indexieren.
   - Auf der öffentlichen Website werden weder die Bilddateien aus `Zertifikate/` noch der Familienname vom Laborbericht eingebunden.

---

## 5. Datenbank & Datenhaltung (`supabase/schema.sql` & `assets/js/storage.js`)

### Repository-Abstraktion (`assets/js/storage.js`)

Die Oberfläche (`intern.js`) spricht nie direkt mit `localStorage` oder Supabase, sondern ruft ausschließlich die sieben einheitlichen Funktionen von `storage.js` auf:
- `getSession()`, `signIn({ email, password })`, `signOut()`
- `loadAllRecords()` → liefert `{ harvest_logs, sales, expenses }`
- `upsertRecord(table, payload)` → erstellt oder aktualisiert einen Datensatz
- `deleteRecord(table, id)` → löscht einen Datensatz
- `importBackupBundle(bundle, { replace })` → spielt ein JSON-Backup ein (entweder *Zusammenführen* oder *Ersetzen*)

### Datenbankschema

```mermaid
erDiagram
  harvest_logs {
    uuid id PK
    integer year
    date harvest_date
    text mill
    numeric olives_kg
    numeric oil_kg
    numeric oil_liters
    numeric resa_percent
    integer trees_count
    text notes
    timestamptz created_at
  }

  sales {
    uuid id PK
    integer year
    date sale_date
    text buyer_name
    numeric canister_size_l
    integer quantity
    numeric total_liters
    numeric unit_price_eur
    numeric total_price_eur
    text status
    text notes
    timestamptz created_at
  }

  expenses {
    uuid id PK
    integer year
    date expense_date
    text category
    text description
    numeric amount_eur
    text paid_by
    text notes
    timestamptz created_at
  }
```

**Integritätsregeln in PostgreSQL**:
- `sales.quantity`: `check (quantity > 0)`
- `sales.status`: `check (status in ('angefragt', 'reserviert', 'offen', 'bezahlt'))`
- Primärschlüssel nutzen `gen_random_uuid()` (`pgcrypto`).

### Umzug vom Lokal-Modus auf Supabase (ohne Datenverlust)

1. Im Lokal-Modus einloggen → Tab **E-Mail & Backup** → **Komplett-Backup (.json)** herunterladen.
2. Auf [supabase.com](https://supabase.com) ein kostenloses Projekt anlegen.
3. Im Supabase **SQL Editor** den gesamten Inhalt von `supabase/schema.sql` einfügen und ausführen (**Run**).
4. Unter **Authentication → Users → Add user** die gewünschten Familien-Logins (E-Mail + Passwort) anlegen *(Hinweis: Unter Sign In / Providers sollte „Allow new users to sign up“ deaktiviert werden, damit sich keine Fremden registrieren können)*.
5. Unter **Project Settings → API** `Project URL` und `anon public` Key in `assets/js/config.js` bei `supabase.url` und `supabase.anonKey` eintragen und auf GitHub pushen.
6. Auf der Live-Seite `intern.html` mit dem neuen Supabase-Konto anmelden → Tab **E-Mail & Backup** → das zuvor gespeicherte JSON-Backup importieren.

### Exportformate

- **JSON-Backup**: Exportiert ein Bundle `{ exportedAt, harvest_logs, sales, expenses }`. Beim Import kann gewählt werden zwischen *Zusammenführen* (fügt Einträge anhand der `id` zusammen; bei Supabase werden lokale `seed-`/`id-`-IDs automatisch in echte UUIDs umgewandelt) und *Ersetzen*.
- **CSV-Export**: Schreibt Verkäufe bzw. Kosten mit UTF-8-BOM (`\uFEFF`) und Semikolon-Trennzeichen (`;`), sodass Umlaute und Euro-Werte in Excel und Apple Numbers auf Anhieb sauber in Spalten erscheinen.

---

## 6. Erweiterungs- & Wartungsanleitung (How-Tos)

### 6.1 Neuen Abschnitt auf der öffentlichen Website hinzufügen

1. In `index.html` innerhalb von `<main id="top">` (am besten oberhalb von `#anfrage`) einen neuen `<section>`-Block nach dem bestehenden Muster einfügen (für abwechselnde Hintergrundfarben `.section` und `.section--tinted` abwechseln):
   ```html
   <section class="section" id="mein-abschnitt">
     <div class="container">
       <div class="section-header reveal">
         <p class="eyebrow">Kleine Dachzeile</p>
         <h2>Überschrift des neuen Abschnitts</h2>
         <p class="lead">Einleitender Absatz im ruhigen Editorial-Stil.</p>
       </div>

       <!-- Eigener Inhalt, z. B. split-grid oder Karten -->
     </div>
   </section>
   ```
2. Optional den Ankerlink in der Navigation (`<nav class="nav-links">` in `index.html`) und im Footer (`.footer-links`) ergänzen:
   ```html
   <a href="#mein-abschnitt">Mein Abschnitt</a>
   ```
3. Falls neues Styling nötig ist, die Regeln am Ende von `assets/css/style.css` unter Nutzung der vorhandenen CSS-Variablen (`var(--card)`, `var(--border)`, `var(--radius-md)`) ergänzen.

### 6.2 Neues Erntejahr & Zertifikatswerte (z. B. 2027) eintragen

1. Neues Original-Zertifikat im privaten lokalen Ordner `Zertifikate/` ablegen.
2. In `assets/js/harvests.js` ganz oben im Array `HARVESTS` (vor dem Eintrag `2026`) ein neues Jahrgangsobjekt ergänzen:
   ```javascript
   {
     year: 2027,
     label: 'Ernte 2027',
     isFirstHarvest: false,
     analysisDate: '05.11.2027',
     location: 'Castelfranco di Sopra (AR), Toskana',
     mill: 'Frantoio Borgo Ricasoli · Sette Ponti Soc. Coop. Agricola',
     method: 'FOSS Laboranalyse',
     batchRef: '...',
     productClass: 'Olio Extravergine di Oliva (EVO)',
     yieldKg: 120,
     yieldLitersApprox: 135,
     summaryNote: 'Kurze Zusammenfassung der neuen Ernte …',
     highlights: [ /* 6 Highlight-Objekte wie bei 2026 */ ],
     allParameters: [ /* Alle Laborzeilen wie bei 2026 */ ]
   }
   ```
   Die Website zeigt automatisch `Ernte 2027` als Standard-Tab an und lässt Besucher per Klick auf `Ernte 2026` zurückwechseln.

### 6.3 Markenname, E-Mail-Empfänger oder Kanister ändern

Alle Anpassungen für die Website erfolgen in `assets/js/config.js`:
- **Name**: `brand.name` ändern (übernimmt sich automatisch auf der Startseite, im Browser-Tab, im Footer, im E-Mail-Betreff und im internen Portal).
- **Zusätzliche E-Mail-Empfänger (CC)**: Unter `contact.additionalEmails` weitere Adressen eintragen und `enabled: true` setzen (erscheinen dann auf der Startseite im Empfänger-Kasten und im internen Portal unter *E-Mail & Backup → Aktive E-Mail-Empfänger*).
- **Neues Familienmitglied komplett einrichten (3 Schritte)**:
  1. **Firebase Authentication**: In der Firebase Console (`olives-b8d8f`) unter **Build → Authentication → Users → Add user** E-Mail und Passwort anlegen *(ermöglicht nur den Login)*.
  2. **Firestore Security Rules**: Unter **Build → Firestore Database → Rules** die E-Mail in Kleinbuchstaben in `isFamilyMember()` ergänzen und auf **Publish** klicken *(erst dadurch sind die gemeinsamen Collections `harvest_logs`, `sales` und `expenses` les- und schreibbar; `firebase/firestore.rules` im Repo ebenfalls aktuell halten)*.
  3. **CC-Empfänger in `assets/js/config.js`**: Unter `contact.additionalEmails` mit `enabled: true` eintragen, committen und auf `main` pushen (danach ggf. Hard-Reload `Cmd + Shift + R`).
- **Daten in Firebase Console ansehen**: Unter **Build → Firestore Database → Data** sind die drei gemeinsamen Collections `harvest_logs`, `sales` und `expenses` direkt einsehbar (alle freigeschalteten Nutzer greifen auf denselben Datenbestand zu).
- **Passwort im Lokal-Modus ändern**: Im Terminal einen neuen SHA-256-Hash erzeugen und unter `localDemo.passcodeSha256` einfügen:
  ```bash
  python3 -c "import hashlib; print(hashlib.sha256(b'MEIN_NEUES_PASSWORT').hexdigest())"
  ```

### 6.4 Eigene Fotos einbinden

Ersetze die Dateien in `assets/images/` bei gleichem Dateinamen:
- `hero-tuscany.png` (empfohlenes Seitenverhältnis **16:9**, Querformat)
- `harvest-olives.png` (empfohlenes Seitenverhältnis **4:3**, Querformat)
- `oil-pour.png` (empfohlenes Seitenverhältnis **4:3**, Querformat)
- `canisters.png` (empfohlenes Seitenverhältnis **4:3**, Querformat)

*(Hinweis: Wenn du `.jpg` statt `.png` verwenden möchtest, einfach die `src`-Pfade in `index.html` entsprechend von `.png` auf `.jpg` anpassen.)*

### 6.5 Internes Portal erweitern (z. B. neue Kostenkategorie oder Datenfeld)

- **Neue Kostenkategorie**: In `intern.html` im `<select id="expense-category">` eine neue `<option>` hinzufügen. Eine Datenbank-Änderung ist dafür nicht nötig, da `expenses.category` ein freies `text`-Feld ist.
- **Neuer Verkauf-Status oder neues Feld**:
  1. In `supabase/schema.sql` die Spalte bzw. den `CHECK`-Constraint ergänzen und das `ALTER TABLE` im Supabase SQL Editor ausführen.
  2. In `intern.html` das Formularfeld ergänzen.
  3. In `assets/js/intern.js` das Feld beim Speichern (`upsertRecord`), Bearbeiten (`populate*Form`) und in der Tabellen-/CSV-Ausgabe berücksichtigen.

### 6.6 Lokal testen & typische Stolpersteine

- **Immer über einen lokalen Webserver testen, nie per Doppelklick (`file://`)**: Browser blockieren `<script type="module">` bei `file://`-URLs aus Sicherheitsgründen (CORS). Im Projektordner einfach starten:
  ```bash
  python3 -m http.server 8000
  ```
  und im Browser `http://localhost:8000` öffnen.
- **GitHub-Pages-Änderungen werden nicht sichtbar**: Im GitHub-Repository unter **Actions** prüfen, ob der Workflow *Deploy to GitHub Pages* grün abgeschlossen ist, und im Browser ggf. einen Hard-Reload (`Cmd + Shift + R`) durchführen.
