// =============================================================================
// CAGED-Formen als SVG-Griffbrettdiagramme (statt Bilder)
// =============================================================================
// Jede Form ist durch ihren offenen Griff in der "eigenen" Tonart beschrieben
// (C-Form in C, A-Form in A …) und durch ein Bundfenster rund um diesen Griff.
// Für einen gewürfelten Akkord wird das Fenster verschoben; gezeigt werden alle
// Akkordtöne (und auf Wunsch alle Tonleitertöne), die in diesem Fenster liegen.
// So stimmen die Diagramme für jede Tonart automatisch.
//
// Diagramm wie die Akkorde der 1. Lage: hohe e-Saite oben, tiefe E-Saite unten.

// «Tonklasse»: die 12 Halbtöne als Zahl, C = 0, C# = 1 … B (deutsch H) = 11. Die Oktave
// spielt keine Rolle. «% 12» (Rest bei Division durch 12) springt nach 11 wieder zu 0.
var CAGED_FORMEN = {
    // name: { grund: Tonklasse der eigenen Tonart, moll, von/bis: Bundfenster (offener Griff) }
    "C-Form":  { grund: 0,  moll: false, von: 0,  bis: 3 },
    "A-Form":  { grund: 9,  moll: false, von: -1, bis: 3 },
    "G-Form":  { grund: 7,  moll: false, von: -1, bis: 3 },
    "E-Form":  { grund: 4,  moll: false, von: -1, bis: 2 },
    "F-Form":  { grund: 4,  moll: false, von: -1, bis: 2, hinweis: "E-Form als Barré" },
    "D-Form":  { grund: 2,  moll: false, von: -1, bis: 3 },
    "Am-Form": { grund: 9,  moll: true,  von: 0,  bis: 3 },
    "Em-Form": { grund: 4,  moll: true,  von: -1, bis: 3 },
    "Dm-Form": { grund: 2,  moll: true,  von: 0,  bis: 3 }
};

var SAITEN = [4, 9, 2, 7, 11, 4];             // leere Saiten tief E … hoch e als Tonklasse
var STAMM = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11, H: 11 };

// Intervalle der Tonleiter ab Grundton (Halbtöne) und ihre Beschriftung
var DUR_STUFEN  = [[0, "1"], [2, "2"], [4, "3"], [5, "4"], [7, "5"], [9, "6"], [11, "7"]];
var MOLL_STUFEN = [[0, "1"], [2, "2"], [3, "b3"], [5, "4"], [7, "5"], [8, "b6"], [10, "b7"]];
// Moll mit Dur-Zahlen: gezählt ab der parallelen Dur-Tonleiter (Moll-Grundton = 6)
var MOLL_DURZAHLEN = [[0, "6"], [2, "7"], [3, "1"], [5, "2"], [7, "3"], [8, "4"], [10, "5"]];

// "F#", "Bb", "E" … → Tonklasse 0–11
function tonklasse(name) {
    var t = STAMM[name.charAt(0).toUpperCase()];
    for (var i = 1; i < name.length; i++) {
        if (name.charAt(i) === "#") t++;
        if (name.charAt(i) === "b") t--;
    }
    return (t + 12) % 12;
}

// Farbschema nach Marcs Unterricht, in Tönen passend zur Website:
//   Akkordtöne in der Farbe des Modus: ionisch und äolisch blau, lydisch grün, mixolydisch rot
//   Leitton immer rot, Gleitton immer grün (nur sichtbar mit "Tonleiter zeigen")
//   Grundton: Farbe des Modus mit dickem dunklem Ring
var MODUS_FARBE = {
    ionisch:     { fuell: "#2f6fde", text: "#ffffff" },
    aeolisch:    { fuell: "#2f6fde", text: "#ffffff" },
    lydisch:     { fuell: "#3fae6a", text: "#ffffff" },
    mixolydisch: { fuell: "#d9483b", text: "#ffffff" }
};
var LEITTON_FARBE = { fuell: "#d9483b", text: "#ffffff" };
var GLEITTON_FARBE = { fuell: "#3fae6a", text: "#ffffff" };
// Pentatonik-Töne, die nicht zum Akkord gehören: hellblau
var PENTA_FARBE = { fuell: "#9fd0f7", text: "#0b1220" };
// Leitton und Gleitton als Halbtonabstand vom Akkordgrundton.
// Gezählt wie in der Dur-Tonleiter: Leitton = 7 (Halbton unter der 1), Gleitton = 4 (Halbton über der 3).
// In Äolisch entspricht das den Tönen 2 (→ b3) und b6 (→ 5), also Stufe 7 und 4 der parallelen Dur-Tonleiter.
var LEIT_GLEIT = {
    ionisch:  { leit: 11, gleit: 5 },
    aeolisch: { leit: 2,  gleit: 8 }
};
var CAGED_FARBE = {
    linie: "#0b1220", leiter: "#ffffff", leiterText: "#0b1220", leiterRand: "#8fa8dc", papier: "#ffffff", grau: "#5a6785"
};

// Lage einer Form für einen Akkord: Fenster so tief wie möglich, aber nicht unter dem Sattel
// (Teile unter Bund 0 werden abgeschnitten = offene Lage). Gibt { erster, bis } zurück.
function cagedLage(grundName, formName) {
    var f = CAGED_FORMEN[formName];
    // schieb: Um so viele Bünde wird die Form nach oben verschoben.
    var schieb = (tonklasse(grundName) - f.grund + 12) % 12;
    var von = f.von + schieb, bis = f.bis + schieb;
    if (bis < 1) { von += 12; bis += 12; }
    return { erster: Math.max(0, von), bis: bis };
}

// Verbundene Fingersätze (nur in der Übersicht "Alle Formen"): benachbarte Formen,
// die man mit Finger 1 und 3 verbindet. Reihenfolge = aufsteigend auf dem Griffbrett.
// In Moll gibt es nur Am-, Em- und Dm-Form, darum dort je zwei Formen.
var CAGED_VERBUNDEN = {
    dur:  [["D-Form", "C-Form", "A-Form"], ["A-Form", "G-Form", "E-Form"]],
    moll: [["Dm-Form", "Am-Form"], ["Am-Form", "Em-Form"]]
};

// Bundfenster über mehrere Formen: die erste Form wie cagedLage (bzw. eine Oktave tiefer,
// Teile unter dem Sattel abgeschnitten), jede weitere in der Oktave direkt darüber.
// tiefer = true: die tiefere Oktave (null, wenn von der ersten Form nichts übrig bleibt).
function cagedVerbundenFenster(grundName, formen, tiefer) {
    var vorher = null, von = Infinity, bis = -Infinity, ok = true;
    formen.forEach(function (n, i) {
        var f = CAGED_FORMEN[n];
        var schieb = (tonklasse(grundName) - f.grund + 12) % 12;
        var v = f.von + schieb, b = f.bis + schieb;
        if (i === 0) {
            if (b < 1) { v += 12; b += 12; }
            if (tiefer) { v -= 12; b -= 12; if (b < 1) ok = false; }
        } else while (v < vorher) { v += 12; b += 12; }
        vorher = v;
        von = Math.min(von, v); bis = Math.max(bis, b);
    });
    return ok ? { erster: Math.max(0, von), bis: bis } : null;
}

// Fingersatz mit Finger 1 und 3: pro Saite zwei Töne der Pentatonik im Ganztonabstand
// (2 Bünde), von der tiefen E-Saite zur hohen e-Saite diagonal das Griffbrett hinauf –
// auf jeder Saite das tiefste passende Paar, das nicht tiefer liegt als auf der Saite davor.
// Beginnt das Paar mit 1–2 (Moll: b3–4), kommt der dritte Ton der Ganztonkette dazu:
// die Terz (Moll: die 5), zwei Bünde höher – Finger 3 rutscht hinauf. So fehlt kein Ton der Pentatonik.
// Gibt { tone: { "saite-bund": true, … }, bis: höchster Bund } zurück oder null.
function cagedPfad(grundName, moll, fenster) {
    var grund = tonklasse(grundName);
    var penta = moll ? [0, 3, 5, 7, 10] : [0, 2, 4, 7, 9];
    var kette = moll ? 3 : 0;                     // Anfang der Kette 1–2–3 bzw. b3–4–5
    // Halbtöne vom Grundton bis zum Ton auf Saite i im Bund. «+ 120» verhindert negative Zahlen.
    function abstand(i, bund) { return (SAITEN[i] + bund - grund + 120) % 12; }
    function inPenta(i, bund) { return penta.indexOf(abstand(i, bund)) >= 0; }
    var tone = {}, vorher = fenster.erster, hoechster = fenster.bis;
    for (var i = 0; i < 6; i++) {
        var gefunden = false;
        for (var b = vorher; b + 2 <= fenster.bis; b++) {
            if (inPenta(i, b) && inPenta(i, b + 2)) {
                tone[i + "-" + b] = tone[i + "-" + (b + 2)] = true;
                if (abstand(i, b) === kette) {    // Terz (bzw. 5) dazu, Finger 3 rutscht
                    tone[i + "-" + (b + 4)] = true;
                    hoechster = Math.max(hoechster, b + 4);
                }
                vorher = b; gefunden = true; break;
            }
        }
        if (!gefunden) return null;
    }
    return { tone: tone, bis: hoechster };
}

// Lage und Töne eines verbundenen Fingersatzes: tiefere Oktave, wenn der Fingersatz dort
// ganz aufgeht, sonst die höhere. Gibt { fenster, tone } zurück.
function cagedVerbunden(grundName, moll, formen) {
    var varianten = [cagedVerbundenFenster(grundName, formen, true), cagedVerbundenFenster(grundName, formen, false)];
    // Geht der Fingersatz knapp nicht auf (v. a. in Moll mit nur zwei Formen), darf das Fenster
    // oben um bis zu 3 Bünde länger werden.
    for (var extra = 0; extra <= 3; extra++) {
        for (var v = 0; v < varianten.length; v++) {
            if (!varianten[v]) continue;
            var f = { erster: varianten[v].erster, bis: varianten[v].bis + extra };
            var pfad = cagedPfad(grundName, moll, f);
            if (pfad) return { fenster: { erster: f.erster, bis: Math.max(f.bis, pfad.bis) }, tone: pfad.tone };
        }
    }
    return null;
}
// Wird zurzeit nirgends aufgerufen.
function cagedVerbundenLage(grundName, formen) {   // nur noch für Tests/Übersicht der Lagen
    return cagedVerbundenFenster(grundName, formen, true) || cagedVerbundenFenster(grundName, formen, false);
}

// Titel wie "C: D-, C- und A-Form verbunden" bzw. "Am: Dm- und Am-Form verbunden"
function cagedVerbundenTitel(grundName, moll, formen) {
    var k = formen.map(function (n) { return n.replace("-Form", ""); });
    var liste = k.length > 2 ? k.slice(0, -1).join("-, ") + "- und " + k[k.length - 1] : k[0] + "- und " + k[1];
    return grundName + (moll ? "m" : "") + ": " + liste + "-Form verbunden";
}

// Alle Formen eines Akkords, sortiert nach Lage auf dem Griffbrett (von tief nach hoch).
// Die F-Form fehlt hier, weil sie dieselbe Lage wie die E-Form hat.
function cagedFormenNachLage(grundName, moll) {
    return Object.keys(CAGED_FORMEN)
        .filter(function (n) { return CAGED_FORMEN[n].moll === moll && n !== "F-Form"; })
        .sort(function (a, b) { return cagedLage(grundName, a).erster - cagedLage(grundName, b).erster; });
}

// Zeichnet eine Form für einen Akkord.
//   grundName  z. B. "F#" (ohne "m")
//   formName   z. B. "Em-Form"
//   optionen   { pentatonik: true/false, leitGleit: true/false, mollDurZahlen: true/false, titel: "F#m: Em-Form",
//                fenster: { erster, bis } (statt der Lage der Form), hinweis: Text unten links,
//                nurTone: { "saite-bund": true } – nur diese Töne zeigen (verbundener Fingersatz) }
//
// Die Tonleiter wird in Stufen aufgebaut, damit man die Zusammenhänge zeigen kann:
//   Akkordtöne (immer)  +  Pentatonik (2 Töne, hellblau)  +  Leit- und Gleitton (rot / grün)
//   = alle 7 Töne der Tonleiter (ionisch bzw. äolisch)
function cagedSvg(grundName, formName, optionen) {
    optionen = optionen || {};
    var f = CAGED_FORMEN[formName];
    if (!f) return "";
    var grund = tonklasse(grundName);
    var stufen = !f.moll ? DUR_STUFEN : (optionen.mollDurZahlen ? MOLL_DURZAHLEN : MOLL_STUFEN);
    var akkordStufen = f.moll ? [0, 3, 7] : [0, 4, 7];
    var modus = f.moll ? "aeolisch" : "ionisch";
    var farbeModus = MODUS_FARBE[modus], lg = LEIT_GLEIT[modus];

    var lage = optionen.fenster || cagedLage(grundName, formName);   // fenster: für verbundene Formen
    var bis = lage.bis, erster = lage.erster;  // erster gezeigter Bund (0 = leere Saiten)
    var offen = erster === 0;
    var spalten = bis - erster + 1;            // Anzahl gezeigter Bünde (Spalte 0 = leere Saite)

    // Masse
    var x0 = 34, dx = 44, y0 = 50, dy = 22;
    // Immer 5 Bünde breit zeichnen, damit alle Diagramme gleich gross sind
    var nBuende = Math.max(offen ? spalten - 1 : spalten, optionen.fenster ? 9 : 5);   // verbundene Formen: immer 9 Bünde breit
    var breite = x0 + nBuende * dx + 18, hoehe = y0 + 5 * dy + 34 + (optionen.hinweis ? 18 : 0);
    var teile = [];
    teile.push('<rect width="' + breite + '" height="' + hoehe + '" fill="' + CAGED_FARBE.papier + '"/>');
    var schrift = 'font-family="Avenir Next, Helvetica Neue, Arial, sans-serif"';
    teile.push('<text x="16" y="30" ' + schrift + ' font-size="20" font-weight="700" fill="' + CAGED_FARBE.linie + '">' +
        (optionen.titel || (grundName + (f.moll ? "m" : "") + ": " + formName)) + '</text>');
    var hinweis = optionen.hinweis ? null : f.hinweis;   // optionen.hinweis steht unten (siehe Ende)
    if (hinweis) teile.push('<text x="' + (breite - 16) + '" y="30" text-anchor="end" ' + schrift + ' font-size="12" fill="' + CAGED_FARBE.grau + '">' + hinweis + '</text>');

    // Bundlinien: bei offener Lage ist die erste Linie der Sattel, sonst eine normale Linie
    for (var b = 0; b <= nBuende; b++) {
        var x = x0 + b * dx, sattel = offen && b === 0;
        teile.push('<line x1="' + x + '" y1="' + y0 + '" x2="' + x + '" y2="' + (y0 + 5 * dy) + '" stroke="' + CAGED_FARBE.linie + '" stroke-width="' + (sattel ? 6 : 1.4) + '"' + (sattel ? ' stroke-linecap="round"' : '') + '/>');
    }
    for (var s = 0; s < 6; s++) {
        var y = y0 + s * dy;
        teile.push('<line x1="' + x0 + '" y1="' + y + '" x2="' + (x0 + nBuende * dx) + '" y2="' + y + '" stroke="' + CAGED_FARBE.linie + '" stroke-width="1.4"/>');
    }
    // Mitte eines Bundes (bei offener Lage liegt Bund 0 links vom Sattel)
    function bundX(bund) {
        if (offen) return bund === 0 ? x0 - 16 : x0 + (bund - 0.5) * dx;
        return x0 + (bund - erster + 0.5) * dx;
    }
    // Bundzahlen unter dem Diagramm: erster Bund und die üblichen Markierungen
    for (var n = Math.max(1, erster); n <= bis; n++) {
        var bx = bundX(n);
        if ([3, 5, 7, 9, 12, 15].indexOf(n) >= 0 || n === Math.max(1, erster)) {
            teile.push('<text x="' + bx + '" y="' + (y0 + 5 * dy + 22) + '" text-anchor="middle" ' + schrift + ' font-size="12" font-weight="600" fill="' + CAGED_FARBE.grau + '">' + n + '</text>');
        }
    }

    // Töne einzeichnen: für jede Saite jeden Bund im Fenster prüfen
    for (var i = 0; i < 6; i++) {
        var yy = y0 + (5 - i) * dy;                         // i = 0 tief E (unten) … 5 hoch e (oben)
        for (var bund = erster; bund <= bis; bund++) {
            // Der Abstand zum Grundton entscheidet, ob und wie der Ton gezeichnet wird.
            var abstand = (SAITEN[i] + bund - grund + 120) % 12;
            var stufe = null;
            for (var k = 0; k < stufen.length; k++) if (stufen[k][0] === abstand) stufe = stufen[k][1];
            if (stufe === null) continue;
            var istAkkord = akkordStufen.indexOf(abstand) >= 0;
            var istLeit = abstand === lg.leit, istGleit = abstand === lg.gleit;
            var istPenta = !istAkkord && !istLeit && !istGleit;   // die übrigen 2 Töne = Pentatonik
            if (optionen.nurTone) {                               // verbundener Fingersatz: nur diese Töne
                if (!optionen.nurTone[i + "-" + bund]) continue;
            } else {
                if (istPenta && !optionen.pentatonik) continue;
                if ((istLeit || istGleit) && !optionen.leitGleit) continue;
            }
            var cx = bundX(bund);
            var istGrund = abstand === 0;
            var r = istAkkord ? 10 : 8.5;
            var farbe = istAkkord ? farbeModus : (istLeit ? LEITTON_FARBE : (istGleit ? GLEITTON_FARBE : PENTA_FARBE));
            var fuellung = farbe ? farbe.fuell : CAGED_FARBE.leiter;
            var textfarbe = farbe ? farbe.text : CAGED_FARBE.leiterText;
            var rand = istGrund ? CAGED_FARBE.linie : (farbe ? farbe.fuell : CAGED_FARBE.leiterRand);
            teile.push('<circle cx="' + cx + '" cy="' + yy + '" r="' + r + '" fill="' + fuellung + '" stroke="' + rand + '" stroke-width="' + (istGrund ? 3.2 : 1.6) + '"/>');
            teile.push('<text x="' + cx + '" y="' + (yy + 4) + '" text-anchor="middle" ' + schrift + ' font-size="' + (stufe.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + textfarbe + '">' + stufe + '</text>');
        }
    }
    if (optionen.hinweis) teile.push('<text x="16" y="' + (hoehe - 12) + '" ' + schrift + ' font-size="12" fill="' + CAGED_FARBE.grau + '">' + optionen.hinweis + '</text>');
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + breite + ' ' + hoehe + '" width="' + breite + '" height="' + hoehe + '" role="img" aria-label="' +
        (optionen.titel || (grundName + (f.moll ? "m" : "") + " " + formName)) + '">' + teile.join("") + '</svg>';
}
