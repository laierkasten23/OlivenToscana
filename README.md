# Familien-Olivenöl Toskana — Website & Internes Portal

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

## 3. Eigene Fotos austauschen

Die aktuellen Bilder liegen in **`assets/images/`**:
- `hero-tuscany.png` (Hero-Panorama)
- `harvest-olives.png` (Ernte-Geschichte)
- `oil-pour.png` (Öl-Präsentation)
- `canisters.png` (Kanister-Übersicht)

Du kannst jedes dieser Bilder einfach durch eigene Fotos mit demselben Dateinamen ersetzen.

---

## 4. Internes Portal: Lokal-Modus vs. Supabase Live-Sync

Standardmäßig läuft `intern.html` sofort im **Lokal-Modus** (Browser-Speicher + JSON-Backup; Standard-Passwort `toscana2026`). Damit die gesamte Familie von verschiedenen Handys/Computern gleichzeitig auf denselben Datenstand zugreifen kann, empfiehlt sich **Supabase** (kostenloser Tarif):

1. Auf [supabase.com](https://supabase.com) ein kostenloses Projekt anlegen.
2. Im Supabase Dashboard unter **SQL Editor** den gesamten Inhalt von **[supabase/schema.sql](./supabase/schema.sql)** ausführen (legt `harvest_logs`, `sales`, `expenses` inkl. Row Level Security nur für eingeloggte Nutzer an).
3. Unter **Authentication → Users → Add user** die E-Mail-Adressen + Passwörter der Familienmitglieder anlegen.
4. Unter **Project Settings → API** die `Project URL` und den `anon public` Key kopieren und in **[assets/js/config.js](./assets/js/config.js)** unter `supabase.url` und `supabase.anonKey` eintragen.

---

## 5. Auf GitHub Pages veröffentlichen

1. Dieses Projekt in ein GitHub-Repository (Branch `main`) pushen.
   *(Tipp: Wenn das Repo öffentlich sein soll, das `#` vor `Zertifikate/` in `.gitignore` entfernen, damit die Original-Zertifikate nur lokal bleiben.)*
2. Auf GitHub unter **Settings → Pages → Build and deployment → Source** auf **GitHub Actions** stellen.
3. Der Workflow **[.github/workflows/deploy-pages.yml](./.github/workflows/deploy-pages.yml)** baut automatisch ein sauberes `_site/`-Paket (nur `index.html`, `intern.html` und `assets/`) und veröffentlicht die Seite.
