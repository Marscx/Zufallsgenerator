## Ton -und Akkordwürfel

Würfel für Stammtöne, Chromatik, Akkorde der 1. Lage, CAGED Barré-Akkorde.

Dazu der Chaos-Würfel zum differenziellen Lernen: Er zieht zufällig eine von 28 Karten mit einer ungewohnten Bedingung (z. B. „Stehen statt Sitzen" oder „Blind spielen, und Kopf hoch"), unter der das Stück gespielt wird.

Online: https://zufall.marcscheidegger.ch/

## Technik

Reines HTML/CSS/JS mit jQuery (lokal, `jquery-3.3.1.min.js`) – es werden keine Dateien von fremden
Servern geladen. Bei Änderungen an `zufall.js`, `akkorde.js`, `caged.js`, `noten.js`, `zufall.css` oder `marke.css` die Versionsnummer
`?v=N` in `index.html` erhöhen.

Gemeinsamer Auftritt mit [marcscheidegger.ch](https://marcscheidegger.ch): `marke.css` enthält
Kopfleiste (Navigation zwischen den Übe-Tools), Fusszeile und Markenfarben. Die Datei ist in allen
Übe-Tools identisch – Änderungen überall gleich übernehmen.

Die Akkorde der 1. Lage werden in `akkorde.js` als SVG gezeichnet (Griffe als Daten, z. B. C = `x32010`,
Grundton blau mit dickem Ring, Farben wie in den Instrumentengrafiken) und lassen sich als PNG speichern, kopieren oder teilen – etwa für Notiz-Apps.
„Alle Akkorde“ zeigt die Übersicht und erstellt per Knopf ein A4-PDF (direkt im Browser, ohne Bibliothek).
Nach dem Würfeln lässt sich angeben, ob man den Griff gewusst hat; der Lernstand (Haken/Kreuz pro Akkord)
wird nur im Browser gespeichert (localStorage) und erscheint in der Übersicht. Gewusste Akkorde (Haken) kommen beim
Würfeln nicht mehr vor; nach einem Kreuz oder „Lernstand löschen“ sind sie wieder dabei.

**Übemappe:** Lernstand (mit Verlauf und Zeitstempeln) und CAGED-Einstellungen lassen sich als Datei teilen,
speichern und wieder öffnen – dieselbe Datei wie im Übe-Timer, nichts auf dem Server. Format: [MAPPE.md](MAPPE.md),
Code: `mappe.js` (in allen Übe-Tools gleich).
Die CAGED-Formen werden in `caged.js` für jeden gewürfelten Akkord berechnet und im richtigen Bund gezeichnet:
Akkordtöne blau (Grundton mit Ring), zuschaltbar Pentatonik (hellblau) sowie Leitton (rot) und Gleitton (grün);
Moll wahlweise ab Moll-Grundton (1 b3 5) oder mit Dur-Zahlen (Grundton = 6). Die Einstellungen merkt sich der Browser.
„Alle Formen“ zeigt alle Formen einer Tonart nach Lage sortiert (Vorauswahl: der gewürfelte Akkord), dazu die verbundenen Fingersätze D–C–A und A–G–E (Moll: Dm–Am, Am–Em): Pentatonik mit Finger 1 und 3 diagonal durch die Formen, bei 1–2–3 (Moll b3–4–5) rutscht Finger 3 zur Terz hinauf;
jede Form lässt sich kopieren oder als PNG speichern, alle zusammen als A4-PDF.
In beiden Übersichten lassen sich mehrere Bilder auswählen und zusammen als ein Bild kopieren (`$auswahl` in `zufall.js`); bei den Akkorden der 1. Lage auch als Playalong für iReal Pro.
Stammton- und Chromatik-Würfel ziehen je 5 Töne. Nach dem Würfeln ist zuerst nichts zu sehen: Mit „Namen zeigen“
oder „Noten zeigen“ deckt man auf, was man zuerst sehen will (Noten lesen bzw. Töne notieren üben). Notenbild (`noten.js`):
Violinschlüssel mit kleiner 8, wie in der Gitarrenliteratur eine Oktave höher notiert, eine Zeile mit 5 ganzen Noten
mit Hilfslinien und Vorzeichen. Das Notenbild lässt sich kopieren oder als PNG speichern (dann mit Tonnamen darunter). Der Violinschlüssel stammt
aus der gemeinfreien Datei „GClef.svg“ von Wikimedia Commons.

## Code verstehen

Wie die Dateien zusammenhängen und wo man beginnt, steht in [AUFBAU.md](AUFBAU.md).

## Licence

Dieses Werk ist lizenziert unter einer Creative Commons Namensnennung - Nicht-kommerziell - Weitergabe unter gleichen Bedingungen 4.0 International Lizenz.