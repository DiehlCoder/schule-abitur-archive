# Cold War Interactive – Interaktive Abitur-Lernplattform (Hessen 2027)

Eine vollständig offline-fähige, interaktive Lernwebsite zum Kalten Krieg (1945–1991), maßgeschneidert auf deine Prüfungsunterlagen (*Buchners Kolleg Geschichte*, *Kursbuch Geschichte Hessen Cornelsen*, deine 5 Prüfungskarikaturen und deine Fieberkurve).

## Enthaltene Module (9 Bereiche)
1. **Dashboard:** Fortschrittsanzeige nach Phasen, XP & Lernstufen, offene Pflichtereignisse, letzte Quiz-Ergebnisse und Schnellstart-Buttons.
2. **Interaktiver Zeitstrahl (1945–1991):** Horizontal scrollbar, 6 historische Phasen, Kategorie- & Prüfungsfilter, chronologische Lernreise, kompakte Ereigniskarten (Ebene 1 + aufklappbares Zusatzwissen, Glossar-Pop-ups, Mini-Wissenstest).
3. **Historische Ereignisse:** Durchsuchbare Übersicht aller 20 Kernereignisse.
4. **Themenwelten:** Systemvergleich USA vs. UdSSR (mit kritischer Differenzierung), Ursache-Wirkungs-Diagramme, 7 schematische Offline-Geschichtskarten und Schnell-Glossar.
5. **Quiz & Challenges:** 5 Modi (Multiple Choice, Chronologie-Quiz, Ursache & Folge, Richtig/Falsch, Historische Entscheidungen) mit Schwierigkeitsstufen & Erklärungen.
6. **Karteikarten:** 30 Prüfungs-Karteikarten zum Umdrehen mit 3-stufiger Selbsteinschätzung.
7. **Karikaturen:** Alle 5 Originalbilder aus `Geschichte-Karikaturen.docx` mit Symbol-Legende, interaktivem 7-Schritte-Analyse-Trainer, Beispielvorträgen und Prüferfragen.
8. **Interaktive Fieberkurve:** Recharts-Vergleich deiner Original-Kurve (11 Punkte) vs. verbesserte Kurve (16 Punkte), klickbare Begründungen und Original-Plakat-Ansicht.
9. **Prüfungssimulation:** Mündliches Prüfungsgespräch Frage für Frage (inkl. Rückfragen, Musterantworten, Pflichtbegriff-Checkliste, 5-Kriterien-Selbsteinschätzung) sowie spontane **3-aus-5-Karikaturen-Auslosung**.

---

## Lokaler Start (isoliert im Projektordner – nichts wird global installiert!)

> **Hinweis zu Dependencies:** `npm install` installiert alle Pakete **ausschließlich lokal** in den Projektordner `cold-war-interactive\node_modules` (und mit `--cache ./.npm-cache` bleibt sogar der Cache komplett in diesem Ordner). Auf dem Betriebssystem wird nichts global installiert. Wenn du den Ordner später löschst, ist alles rückstandslos weg.

### Schritt 1: PowerShell im Projektordner öffnen
```powershell
cd "c:\Users\KiraD\Desktop\Geschichte\cold-war-interactive"
```

### Schritt 2: Abhängigkeiten lokal installieren (nur einmal nötig)
```powershell
npm install --cache "./.npm-cache"
```

### Schritt 3: Entwicklungsserver starten
```powershell
npm run dev
```

Öffne danach die angezeigte Adresse (in der Regel `http://localhost:5173`) in deinem Browser.

### Optional: Produktions-Build erstellen
```powershell
npm run build
npm run preview
```

## Datenschutz & Offline-Betrieb
- **Keine KI-API, kein Server, keine Kosten.**
- Alle historischen Bilder (deine 5 Karikaturen + dein Fieberkurven-Plakat) sowie alle 7 schematischen Karten liegen lokal in `public/images/` bzw. als SVG-Komponenten vor.
- Dein gesamter Lernfortschritt (XP, erledigte Ereignisse, Karteikarten-Status, Quiz-Ergebnisse) wird automatisch im `localStorage` deines Browsers gespeichert.
