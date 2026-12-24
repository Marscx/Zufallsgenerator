# Den Code verstehen

Diese Seite erklärt, wie die Würfel gebaut sind. Was sie können, steht in der [README](README.md).

## Die Dateien

| Datei | Aufgabe | eigene Datei? |
|---|---|---|
| `index.html` | **Was** auf der Seite ist: Würfel, Knöpfe, Übersichten | ja |
| `zufall.css` | **Wie** es aussieht | ja |
| `zufall.js` | **Was passiert**: würfeln, anzeigen, merken | ja |
| `akkorde.js` | Griffbilder der 1. Lage, dazu Bilder, PDF, Teilen, iReal Pro | ja |
| `caged.js` | CAGED-Formen berechnen und zeichnen | ja |
| `noten.js` | Notenbilder mit Violinschlüssel | ja |
| `mappe.js`, `marke.css` | Übemappe und gemeinsamer Auftritt | in allen Übe-Tools gleich |
| `jquery-3.3.1.min.js` | fremde Bibliothek «jQuery», nie ändern | |

## Wer braucht wen

```
index.html lädt der Reihe nach:
  jquery  →  akkorde.js  →  caged.js  →  noten.js  →  mappe.js  →  zufall.js
                                                                   (ruft alle anderen auf)
```

## Lesereihenfolge

1. `index.html`: Jeder Würfel ist eine `section` mit eigener `id` (`card1` bis `card5`).
2. `zufall.js`, die Listen ganz oben und der Stammton-Würfel: das einfachste Beispiel.
3. `zufall.js`, die übrigen Würfel und der «Lernstand».
4. `akkorde.js`, `akkordSvg`: Wie wird aus `"x32010"` ein Griffbild?
5. `noten.js`: Wie kommt ein Ton auf die richtige Notenlinie?
6. `caged.js`: der anspruchsvollste Teil, hier wird Gitarrentheorie gerechnet.

## Die zwei Ideen, die sich lohnen

**Gezeichnet statt fotografiert.** Alle Griffbilder und Noten entstehen als SVG: eine Zeichnung,
die als Text geschrieben ist («Linie von hier nach dort, Kreis dort»). Darum sind sie in jeder
Grösse scharf, und eine Änderung an einer Farbe wirkt überall.

**Ein Griff ist eine Zeichenfolge.** `"x32010"` heisst, von der tiefen E-Saite zur hohen:
nicht spielen, 3. Bund, 2. Bund, leer, 1. Bund, leer. Das ist der C-Dur-Akkord.

## Wo wird etwas gespeichert?

| Was | Wo |
|---|---|
| Lernstand, CAGED-Einstellungen | im Browser (`localStorage`) |
| dasselbe plus Verlauf | in der Übemappe, als Datei zum Teilen |

## Wörter, die oft vorkommen

| Im Code | Bedeutet |
|---|---|
| `var` | ein Name für einen Wert |
| `function name(…) {…}` | ein Rezept, das man aufrufen kann |
| `[ … ]`, `{ … }` | Liste, Eintrag mit Feldern |
| `$("#name")` | das Element mit `id="name"` (jQuery) |
| `.on("click", …)` | «wenn geklickt wird, tu dies» |
| `for (…)`, `forEach` | für jeden Eintrag wiederholen |
| `map`, `filter`, `sort` | Liste umwandeln, aussortieren, ordnen |
| `a ? b : c` | wenn a, dann b, sonst c |
| `%` | Rest einer Division |
| `try … catch` | versuchen; bei einem Fehler weitermachen |

## Zum Ausprobieren

Lokal starten:

```
python3 -m http.server 8765
```

Danach http://localhost:8765 öffnen.

| Versuch | Wo |
|---|---|
| Neue Chaos-Karte | eine Zeile in `$aufgaben`, `zufall.js` (und die Zahl 28 in der README) |
| Weniger oder mehr als 5 Töne | `i < 5` beim Stammton-Würfel, `zufall.js` |
| Andere Farbe der Griffpunkte | `FARBE` in `akkorde.js` |
| Andere Farbe eines Würfels | `[data-farbe=…]` in `zufall.css` |

Rückgängig machen geht mit `git checkout -- .`. Achtung: Das verwirft alle Änderungen im
Projekt, die noch nicht mit Git festgehalten (committet) sind.

## Überbleibsel

Diese Teile werden nicht mehr gebraucht und könnten bei Gelegenheit weg: die Felder `url`,
`urlGriff` und `urlNoten` in den Listen von `zufall.js`, die Funktion `akkordPng` in
`akkorde.js` und `cagedVerbundenLage` in `caged.js`.
