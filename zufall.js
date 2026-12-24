// =============================================================================
// Würfel: das Programm hinter der Seite
// =============================================================================
// Reihenfolge in dieser Datei:
//   1. Listen: woraus gewürfelt wird (Töne, Akkorde, Formen, Chaos-Karten)
//   2. Die fünf Würfel
//   3. Übersichten (mehrere Bilder wählen, alle CAGED-Formen)
//   4. Lernstand, Übemappe, Übersicht der Akkorde
// Die Zeichnungen machen andere Dateien: akkorde.js, caged.js, noten.js.
//
// Diese Datei benutzt «jQuery», eine Bibliothek, die das Arbeiten mit der Seite verkürzt:
//   $("#name")            das Element mit id="name"
//   .on("click", …)       wenn geklickt wird, tu dies
//   .text(…)  .html(…)    Inhalt setzen (.empty() leert)
//   .prop("hidden", …)    verstecken oder zeigen
//   .data("x", …)         sich etwas beim Element merken
// Ein «$» vorne an einem eigenen Namen ($akkL1, $cagedZeichnen) ist nur Gewohnheit
// und hat keine besondere Wirkung.
// Eine Übersicht über alle Dateien steht in AUFBAU.md.

// Alle Stammtöne von E-e''
// «var» gibt einem Wert einen Namen. [ … ] ist eine Liste, { … } ein Eintrag mit Feldern.
// Gebraucht wird «name»; «url» ist ein Überbleibsel und wird nirgends gelesen.
var $stTone = [
    {   name: "E",
        url: "#"  },
    {   name: "F",
        url: "#" },
    {   name: "G",
        url: "#" },
    {   name: "A",
        url: "#" },
    {   name: "B",
        url: "#" },
    {   name: "c",
        url: "#" },
    {   name: "d",
        url: "#" },
    {   name: "e",
        url: "#" },
    {   name: "f",
        url: "#" },
    {   name: "g", 
        url: "#" },
    {   name: "a",
        url: "#" },
    {   name: "b", 
        url: "#" },
    {   name: "c'",
        url: "#" },
    {   name: "d'",
        url: "#" },
    {   name: "e'",
        url: "#" },
    {   name: "f'",
        url: "#" },
    {   name: "g'",
        url: "#" },
    {   name: "a'",
        url: "#" },
    {   name: "b'",
        url: "#" },
    {   name: "c''",
        url: "#" },
    {   name: "d''",
        url: "#" },
    {   name: "e''",
        url: "#"}
    ];

// Chromatik von E-e''
var $chTone = [
    {   name: "E",
        url: "#"  },
    {   name: "E#",
        url: "#" },
    {   name: "Fb", 
        url: "#" },
    {   name: "F",
        url: "#" },
    {   name: "F#", 
        url: "#" },
    {   name: "Gb",
        url: "#" },
    {   name: "G",
        url: "#" },
    {   name: "G#",
        url: "#" },
    {   name: "Ab",
        url: "#" },
    {   name: "A",
        url: "#" },
    {   name: "A#",
        url: "#" },
    {   name: "Bb",
        url: "#" },
    {   name: "B",
        url: "#" },
    {   name: "B#",
        url: "#" },
    {   name: "cb",
        url: "#" },
    {   name: "c",
        url: "#" },
    {   name: "c#",
        url: "#" },
    {   name: "db",
        url: "#" },
    {   name: "d",
        url: "#" },
    {   name: "d#",
        url: "#" },
    {   name: "eb",
        url: "#" },
    {   name: "e",
        url: "#" },
    {   name: "e#",
        url: "#" },
    {   name: "fb",
        url: "#" },
    {   name: "f",
        url: "#" },
    {   name: "f#",
        url: "#" },
    {   name: "gb",
        url: "#" },
    {   name: "g", 
        url: "#" },
    {   name: "g#",
        url: "#" },
    {   name: "ab",
        url: "#" },
    {   name: "a",
        url: "#" },
    {   name: "a#",
        url: "#" },
    {   name: "bb",
        url: "#" },
    {   name: "b", 
        url: "#" },
    {   name: "b#", 
        url: "#" },
    {   name: "cb'", 
        url: "#" },
    {   name: "c'",
        url: "#" },
    {   name: "c#'", 
        url: "#" },
    {   name: "db'", 
        url: "#" },
    {   name: "d'",
        url: "#" },
    {   name: "d#'", 
        url: "#" },
    {   name: "eb'", 
        url: "#" },
    {   name: "e'",
        url: "#" },
    {   name: "e#'", 
        url: "#" },
    {   name: "fb'", 
        url: "#" },
    {   name: "f'",
        url: "#" },
    {   name: "f#'", 
        url: "#" },
    {   name: "gb'", 
        url: "#" },
    {   name: "g'",
        url: "#" },
    {   name: "g#'", 
        url: "#" },
    {   name: "ab'", 
        url: "#" },
    {   name: "a'",
        url: "#" },
    {   name: "a#'", 
        url: "#" },
    {   name: "bb'", 
        url: "#" },
    {   name: "b'",
        url: "#" },
    {   name: "b#'", 
        url: "#" },
    {   name: "cb''", 
        url: "#" },
    {   name: "c''",
        url: "#" },
    {   name: "c#''", 
        url: "#" },
    {   name: "db''", 
        url: "#" },
    {   name: "d''",
        url: "#" },
    {   name: "d#''", 
        url: "#" },
    {   name: "eb''", 
        url: "#" },
    {   name: "e''",
        url: "#"}
    ];

// Akkorde der 1. Lage CAGEFD AmEmDm C7A7G7E7D7 Am7Em7Dm7 B7 Bm7
// Gebraucht wird «name». «urlGriff» und «urlNoten» sind Adressen früherer Bilder und
// werden nicht mehr gelesen: Die Griffe zeichnet heute akkorde.js.
var $akkL1 = [
    {
        name: "C",
        urlGriff: "https://marcscheidegger.ch/MarcBuch/Content/Re157AkEl1.jpg",
        urlNoten: "https://marcscheidegger.ch/MarcBuch/Content/Re42AkEl1.png"
    },
    {
        name: "A",
        urlGriff: "https://marcscheidegger.ch/MarcBuch/Content/Re153AkEl2.jpg",
        urlNoten: "#"
    },
    {
        name: "G",
        urlGriff: "https://marcscheidegger.ch/MarcBuch/Content/Re167AkEl3.jpg",
        urlNoten: "#"
    },
    {
        name: "E",
        urlGriff: "https://marcscheidegger.ch/MarcBuch/Content/Re163AkEl4.jpg",
        urlNoten: "#"
    },
    {
        name: "F",
        urlGriff: "https://marcscheidegger.ch/MarcBuch/Content/Re169AkEl64.jpg",
        urlNoten: "#"
    },
    {
        name: "D",
        urlGriff: "https://marcscheidegger.ch/MarcBuch/Content/Re159AkEl5.jpg",
        urlNoten: "#"
    },
    {
        name: "Am",
        urlGriff: "https://marcscheidegger.ch/MarcBuch/Content/Re155AkEl7.jpg",
        urlNoten: "#"

    },
    {
        name: "Em",
        urlGriff: "https://marcscheidegger.ch/MarcBuch/Content/Re165AkEl9.jpg",
        urlNoten: "#"
    },
    {
        name: "Dm",
        urlGriff: "https://marcscheidegger.ch/MarcBuch/Content/Re161AkEl10.jpg",
        urlNoten: "#"
    },
    {
        name: "C7",
        urlGriff: "https://marcscheidegger.ch/MarcBuch/Content/Re158AkEl11.jpg",
        urlNoten: "#"
    },
    {
        name: "A7",
        urlGriff: "https://marcscheidegger.ch/MarcBuch/Content/Re154AkEl12.jpg",
        urlNoten: "#"
    },
    {
        name: "G7",
        urlGriff: "https://marcscheidegger.ch/MarcBuch/Content/Re168AkEl13.jpg",
        urlNoten: "#"
    },
    {
        name: "E7",
        urlGriff: "https://marcscheidegger.ch/MarcBuch/Content/Re164AkEl14.jpg",
        urlNoten: "#"
    },
    {
        name: "D7",
        urlGriff: "https://marcscheidegger.ch/MarcBuch/Content/Re160AkEl15.jpg",
        urlNoten: "#"
    },
    {
        name: "B7",
        urlGriff: "https://marcscheidegger.ch/MarcBuch/Content/Re170AkEl58.jpg",
        urlNoten: "#"
    },
    {
        name: "Am7",
        urlGriff: "https://marcscheidegger.ch/MarcBuch/Content/Re156AkEl22.jpg",
        urlNoten: "#"
    },
    {
        name: "Em7",
        urlGriff: "https://marcscheidegger.ch/MarcBuch/Content/Re166AkEl24.jpg",
        urlNoten: "#"
    },
    {
        name: "Dm7",
        urlGriff: "https://marcscheidegger.ch/MarcBuch/Content/Re162AkEl25.jpg",
        urlNoten: "#"
    },
    {
        name: "Bm7",
        urlGriff: "https://marcscheidegger.ch/MarcBuch/Content/Re171AkEl66.jpg",
        urlNoten: "#"
    }
];

// CAGED Akkorde Chromatik Moll Dur Moll7 Dur7
// Bausteine für den CAGED-Würfel: Stammton + Vorzeichen + Art ("" = Dur, "m" = Moll) + Form.
// Auch hier werden die «url»-Adressen der Formen nicht mehr gelesen (caged.js zeichnet).
var $tonleiter = [
    {
        name: "C"
    },
    {
        name: "D"
    },
    {
        name: "E"
    },
    {
        name: "F"
    },
    {
        name: "G"
    },
    {
        name: "A"
    },
    {
        name: "B"
    }
];
// Vorzeichen
var $vorzeichen = [
    {
        name: "#"
    },
    {
        name: "b"
    },
    {
        name: ""
    }
];
// Akkordart
var $akkArt = [
    {
        name: ""
    },
    {
        name: "m"
    }
];
// Akkord-Form Dur
var $akkFormDur = [
    {
        name: "C-Form",
        url: "https://marcscheidegger.ch/MarcBuch/Content/8DAE3791-8E2F-452F-A4A7-125CA0126917.png"
    },
    {
        name: "A-Form",
        url: "https://marcscheidegger.ch/MarcBuch/Content/B9AE24B1-ED9E-4A40-9394-4B8E4BF6140E.png"
    },
    {
        name: "G-Form",
        url: "https://marcscheidegger.ch/MarcBuch/Content/E019C07D-EAF7-4EB7-A5A1-9BD37E83C2EC.png"
    },
    {
        name: "E-Form",
        url: "https://marcscheidegger.ch/MarcBuch/Content/0B6DA3ED-2C5B-4F8F-9070-8E2122A4DF5B.png"
    },
    {
        name: "F-Form",
        url: "https://marcscheidegger.ch/MarcBuch/Content/0B6DA3ED-2C5B-4F8F-9070-8E2122A4DF5B.png"
    },
    {
        name: "D-Form",
        url: "https://marcscheidegger.ch/MarcBuch/Content/02C4E3EE-7A50-4413-BF2A-7E83EA162EB8.png"
    }
];
// Akkrod-Form Moll
var $akkFormMoll = [
    {
        name: "Am-Form",
        url: "https://marcscheidegger.ch/MarcBuch/Content/09C63466-026C-4471-BBA9-4FE60CCBEE85.png"
    },
    {
        name: "Em-Form",
        url: "https://marcscheidegger.ch/MarcBuch/Content/6720C5C5-237B-4CE8-93E9-5F04DC25CBB2.png"
    },
    {
        name: "Dm-Form",
        url: "https://marcscheidegger.ch/MarcBuch/Content/E2C97907-5AD2-45A3-9CBC-3A52C5673D7D.png"
    }
];
// Aufgaben-Karten
var $aufgaben = [
    {   name: "Darvida zwischen Daumen und Hals" },
    {   name: "Gummibärli zwischen den Fingern" },
    {   name: "Fussposition verändern (Schneidersitz, kreuzen, auf Zehenspitzen, Damensitz)" },
    {   name: "Kaugummi kauen" },
    {   name: "Stehen statt Sitzen" },
    {   name: "Schaukeln" },
    {   name: "Sonnenbrille" },
    {   name: "Verkleidung" },
    {   name: "Notenständer Position ändern" },
    {   name: "Tür ab-auf" },
    {   name: "Falsche Haltung" },
    {   name: "Sandsäckli auf Körper platzieren" },
    {   name: "Ballon unter dem Arm, Pingpong Ball unter Handballen" },
    {   name: "Schnur (Marionetten, Puppenspieler)" },
    {   name: "Raum verdunkeln" },
    {   name: "Rauschen im Hintergrund (White Noise)" },
    {   name: "Gitarre spielen (Cello)" },
    {   name: "Halbton tiefer stimmen" },
    {   name: "Körper bewegen" },
    {   name: "Schulter hoch ziehen" },
    {   name: "Mit Schwamm unter Saiten" },
    {   name: "Etwas in den Mund" },
    {   name: "Hand hinter dem Rücken" },
    {   name: "Blind spielen, und Kopf hoch" },
    {   name: "TV schauen" },
    {   name: "Grimassen machen" },
    {   name: "Essen" },
    {   name: "Eine Geschichte erzählen" }
];
// beim drücke des Knopfes: Zufällige Auswahl von 5 Stammtönen

// Stammton-Würfel: fünfmal eine Zufallszahl ziehen. «Math.random()» liefert 0 bis knapp 1;
// mal Länge der Liste und abgerundet («floor») ergibt das eine Position in der Liste.
var $tone = [];
//var $text = $("<h4>");
$("#stammButtonW").on("click", function() {
    $("#stTone").empty();
    for (var i = 0; i < 5; i++) {
       $tone.push(Math.floor(Math.random()*$stTone.length));
         //$text.appendTo("#stammtonW");
         $("#stTone").append($stTone[$tone[i]].name + " ");
        }
        $notenZeichnen("st", $tone.map(function (n) { return $stTone[n].name; }));
        $tone.length = 0;
       
});

// beim drücken des Knopfes Zufällige Anzeige 5 chromatischer Töne
var $toneCh = [];

$("#chromButtonW").on("click", function() {
    $("#chTone").empty();
    for (var j = 0; j < 5; j++) {
        $toneCh.push(Math.floor(Math.random()*$chTone.length));
        //$text.appendTo("#chromatikW");
        $("#chTone").append($chTone[$toneCh[j]].name + " ");
    }
    $notenZeichnen("ch", $toneCh.map(function (n) { return $chTone[n].name; }));
    $toneCh.length = 0;
});

// ---------- Aufdecken: Namen und Notenbild der Ton-Würfel (noten.js) ----------
// Nach jedem Wurf ist zuerst nichts zu sehen. Mit "Namen zeigen" bzw. "Noten zeigen"
// deckt man auf, was man zuerst sehen will – und kann so Noten lesen oder Töne finden üben.
// Zeichnet die Töne ins Notenfeld des Würfels ("st" = Stammton, "ch" = Chromatik) und verdeckt alles
function $notenZeichnen(wuerfel, toene) {
    var feld = $("#" + wuerfel + "Noten");
    feld.data("toene", toene);
    feld.find(".griff-svg").html(notenSvg(toene, { namen: false }));   // ohne Namen, sonst wäre alles verraten
    $("#" + wuerfel + "Aufdecken").prop("hidden", false);
    $aufdecken(wuerfel, "Namen", false);
    $aufdecken(wuerfel, "Noten", false);
}
// Namen (p.ergebnis) bzw. Noten (Notenfeld) zeigen oder verdecken; Knopf beschriften
function $aufdecken(wuerfel, was, an) {
    var ziel = was === "Namen" ? $("#" + wuerfel + "Tone") : $("#" + wuerfel + "Noten");
    ziel.prop("hidden", !an);
    $("#" + wuerfel + was + "Knopf").attr("aria-pressed", an).text((an ? was + " verdecken" : was + " zeigen"));
}
// Frühere Einstellung "Noten immer zeigen" wird nicht mehr gebraucht
try { localStorage.removeItem("wuerfel-noten-anzeige"); } catch (e) {}
// Die Knöpfe beider Ton-Würfel verbinden: derselbe Code für "st" und "ch".
["st", "ch"].forEach(function (wuerfel) {
    var feld = $("#" + wuerfel + "Noten");
    var datei = (wuerfel === "st" ? "Stammtoene" : "Chromatik") + "-Noten.png";
    ["Namen", "Noten"].forEach(function (was) {
        $("#" + wuerfel + was + "Knopf").on("click", function () {
            $aufdecken(wuerfel, was, this.getAttribute("aria-pressed") !== "true");
        });
    });
    feld.find("[data-noten]").on("click", function () {
        var svg = notenSvg(feld.data("toene") || []);       // Bild für Notiz-App: mit Namen als Lösung
        var art = this.dataset.noten;
        if (art === "speichern") bildSpeichern(svg, datei);
        if (art === "kopieren") bildKopieren(svg, datei, this);
        if (art === "teilen") bildTeilen(svg, datei, "Noten");
    });
    if (akkordTeilenMoeglich()) feld.find('[data-noten="teilen"]').prop("hidden", false);
});
     
// beim drücken des Knopfes zufällige Anzeige eines Akkordes der 1. Lage - Archetypen
// Akkorde, die zuletzt gewusst wurden (Haken im Lernstand), kommen nicht mehr vor.
// Nach einem Kreuz oder nach "Lernstand löschen" sind sie wieder dabei.
function $offeneAkkorde() {
    var daten = $lernstandLesen();
    return $akkL1.filter(function (a) { return !(daten[a.name] && daten[a.name].zuletzt === "ja"); });
}
// Hinweis unter dem Würfel: wie viele Akkorde noch im Spiel sind
function $akkRestAnzeigen() {
    var offen = $offeneAkkorde().length, alle = $akkL1.length;
    $("#akkRest").text(offen === alle ? "" :
        offen ? "Noch " + offen + " von " + alle + " Akkorden im Würfel – gewusste kommen nicht mehr vor."
              : "Alle " + alle + " Akkorde gewusst! Unter „Alle Akkorde“ kannst du den Lernstand löschen und neu beginnen.");
}
// Der zuletzt gewürfelte Akkord.
var $letzterAkkord = null;
// Würfeln: Namen zeigen, Griff vorbereiten (noch versteckt), Frage «Gewusst?» einblenden.
$("#akkLage1ButtonW").on("click", function() {
    $("#akkLeins").empty();
    $("#imgAkk").hide();
    var offen = $offeneAkkorde();
    $akkRestAnzeigen();
    if (!offen.length) {
        $("#akkLeins").text("Alle gewusst! 🎉");
        $("#gewusst").prop("hidden", true);
        $("#imgAkk").removeData("akkord");
        return;
    }
    // Möglichst nicht zweimal denselben Akkord hintereinander
    var auswahl = offen.length > 1 ? offen.filter(function (a) { return a.name !== $letzterAkkord; }) : offen;
    var name = auswahl[Math.floor(Math.random() * auswahl.length)].name;
    $letzterAkkord = name;
    $("#akkLeins").text(name);
    // Griffdiagramm aus akkorde.js zeichnen (statt Bild von MarcBuch)
    $("#imgAkk .griff-svg").html(akkordSvg(name));
    $("#imgAkk").data("akkord", name);
    // Frage "Gewusst?" für diesen Akkord anzeigen
    $("#gewusst").prop("hidden", false).data("akkord", name);
    $("#gewusst button").prop("disabled", false);
    $("#gewusstMeldung").text("");
});
// Griffbild Akkorde 1. Lage einblenden (erst nach dem ersten Würfeln)
$("#zeigImg").on("click", function(){
    if ($("#imgAkk").data("akkord")) $("#imgAkk").fadeIn(600);
});
// Griffbild als PNG speichern, kopieren oder teilen (Funktionen in akkorde.js)
$("#griffSpeichern").on("click", function () { akkordSpeichern($("#imgAkk").data("akkord")); });
$("#griffKopieren").on("click", function () { akkordKopieren($("#imgAkk").data("akkord"), this); });
$("#griffTeilen").on("click", function () { akkordTeilen($("#imgAkk").data("akkord")); });
if (akkordTeilenMoeglich()) $("#griffTeilen").prop("hidden", false);
// CAGED-Würfel: zufälliger Grundton (mit #, b oder ohne), Dur oder Moll und eine passende Form

$("#cagedButtonW").on("click", function() {
    $("#cagedText").empty();
    $("#imgCaged").hide();
    var grund = $tonleiter[Math.floor(Math.random() * $tonleiter.length)].name +
                $vorzeichen[Math.floor(Math.random() * $vorzeichen.length)].name;
    var moll = $akkArt[Math.floor(Math.random() * $akkArt.length)].name === "m";
    var formen = moll ? $akkFormMoll : $akkFormDur;
    var form = formen[Math.floor(Math.random() * formen.length)].name;
    $("#cagedText").text(grund + (moll ? "m" : "") + ": " + form);
    // Gewürfelten Akkord merken und Diagramm aus caged.js zeichnen (statt Bild von MarcBuch)
    $("#imgCaged").data("caged", { grund: grund, form: form, moll: moll });
    $cagedZeichnen();
    // Ist die Übersicht offen, springt sie zur gewürfelten Tonart
    if (!$("#alleFormen").prop("hidden")) $formenAufGewuerfelt();
});
// Griffbild CAGED Akkord einblenden
$("#zeigImg2").on("click", function(){
    if ($("#imgCaged").data("caged")) $("#imgCaged").fadeIn(600);
});

// ---------- Auswahl in den Übersichten: mehrere Bilder zusammen kopieren ----------
// Reihenfolge im Bild = Reihenfolge des Antippens (die Nummer steht auf dem Knopf). raster: Behälter der Karten,
// wort: ["Akkord", "Akkorde"], datei: Name fürs Speichern, ireal: aus den Schlüsseln einen Link machen (oder weglassen).
function $auswahl(raster, wort, datei, ireal) {
    var wahl = [], karten = {};   // Schlüssel (Akkord- bzw. Formname) → { svg, $karte, $knopf }
    var $leiste = $('<div class="auswahl" role="toolbar" hidden><span aria-live="polite"></span>' +
        '<button type="button" class="btn" data-a="kopieren">Kopieren</button>' +
        '<button type="button" class="btn btn-ghost" data-a="teilen" hidden>Teilen</button>' +
        (ireal ? '<a class="btn btn-ghost" href="#" title="Playalong mit den gewählten Akkorden, je ein Takt">iReal Pro</a>' : "") +
        '<button type="button" class="btn btn-ghost" data-a="alle">Alle</button>' +
        '<button type="button" class="btn btn-ghost" data-a="keine">Aufheben</button></div>').attr("aria-label", "Ausgewählte " + wort[1]);
    $(raster).after($leiste);
    if (akkordTeilenMoeglich()) $leiste.find('[data-a="teilen"]').prop("hidden", false);
    // Die gewählten Diagramme, zu einem Bild zusammengesetzt.
    function bild() { return bilderZusammen(wahl.map(function (n) { return karten[n].svg; })); }
    // Anzeige nachführen: Nummern auf den Knöpfen, Leiste ein oder aus.
    function zeigen() {
        wahl = wahl.filter(function (n) { return karten[n]; });
        Object.keys(karten).forEach(function (n) {
            var nr = wahl.indexOf(n) + 1, k = karten[n];
            k.$karte.toggleClass("gewaehlt", nr > 0);
            k.$knopf.text(nr ? "✓ " + nr : "Auswählen").attr("aria-pressed", nr ? "true" : "false")
                .attr("aria-label", k.titel + (nr ? " ausgewählt, Nummer " + nr : " auswählen"));
        });
        $leiste.prop("hidden", !wahl.length);
        $leiste.find("span").text(wahl.length + " " + wort[wahl.length === 1 ? 0 : 1]);
        if (ireal && wahl.length) $leiste.find("a").attr("href", ireal(wahl));
    }
    $leiste.on("click", "button", function () {
        var a = $(this).data("a");
        if (a === "alle") { wahl = Object.keys(karten); zeigen(); }
        if (a === "keine") { wahl = []; zeigen(); }
        if (a === "kopieren") bildKopieren(bild(), datei + ".png", this);
        if (a === "teilen") bildTeilen(bild(), datei + ".png", datei);
    });
    // Nach aussen gibt $auswahl drei Funktionen, die die Übersichten benutzen.
    return {
        leeren: function () { karten = {}; },   // Karten werden neu gezeichnet, die Wahl bleibt
        dazu: function (name, titel, svg, $karte) {
            var $knopf = $('<button type="button" class="btn btn-ghost waehlen"></button>');
            var um = function () {
                var i = wahl.indexOf(name);
                if (i < 0) wahl.push(name); else wahl.splice(i, 1);
                zeigen();
            };
            $karte.find(".alle-fuss").prepend($knopf.on("click", um));
            $karte.children("svg").on("click", um);   // Bild antippen geht auch
            karten[name] = { titel: titel, svg: svg, $karte: $karte, $knopf: $knopf };
        },
        zeigen: zeigen
    };
}

// ---------- CAGED-Diagramm: Stufen, Moll-Zahlen, Export ----------
// Einstellungen (Pentatonik, Leit-/Gleitton, Moll-Zahlen) merkt sich der Browser
var CAGED_KEY = "wuerfel-caged-anzeige";
// Gespeicherte Einstellungen lesen. «!!» macht aus jedem Wert true oder false.
function $cagedOptionen() {
    var o = {};
    try { o = JSON.parse(localStorage.getItem(CAGED_KEY)) || {}; } catch (e) {}
    return { pentatonik: !!o.pentatonik, leitGleit: !!o.leitGleit, mollDurZahlen: !!o.mollDurZahlen };
}
// Einstellungen im Browser und in der Übemappe festhalten.
function $cagedOptionenSpeichern(o) {
    try { localStorage.setItem(CAGED_KEY, JSON.stringify(o)); } catch (e) {}
    if (typeof $mappe !== "undefined") { $wuerfelTeil().caged = o; Mappe.merken($mappe); }
}
// Das Diagramm des gewürfelten Akkords als SVG (eine Zeichnung in Textform).
function $cagedSvg() {
    var c = $("#imgCaged").data("caged");
    if (!c) return "";
    var o = $cagedOptionen();
    o.titel = c.grund + (c.moll ? "m" : "") + ": " + c.form;
    return cagedSvg(c.grund, c.form, o);
}
// Schalter nachführen und das Diagramm neu zeichnen.
function $cagedZeichnen() {
    var c = $("#imgCaged").data("caged"), o = $cagedOptionen();
    $formenZeichnen();                                            // Übersicht nutzt dieselben Einstellungen
    $("#cagedPenta").attr("aria-pressed", o.pentatonik ? "true" : "false");
    $("#cagedLeitGleit").attr("aria-pressed", o.leitGleit ? "true" : "false");
    $("#cagedMollZahlen").prop("checked", o.mollDurZahlen);
    $("#cagedMollZahlenFeld").prop("hidden", !(c && c.moll));     // nur bei Moll-Akkorden
    $("#imgCaged .griff-svg").html($cagedSvg());
}
// Dateiname zum Speichern. Aus «#» wird «is», weil «#» in Namen Ärger machen kann.
function $cagedDateiname() {
    var c = $("#imgCaged").data("caged");
    return "CAGED-" + c.grund.replace("#", "is") + (c.moll ? "m" : "") + "-" + c.form + ".png";
}
// Pentatonik und Leit-/Gleitton ein- und ausschalten (Würfel und Übersicht gemeinsam).
$("#cagedPenta, #cagedLeitGleit, #formenPenta, #formenLeitGleit").on("click", function () {
    var o = $cagedOptionen();
    if (/Penta$/.test(this.id)) o.pentatonik = !o.pentatonik; else o.leitGleit = !o.leitGleit;
    $cagedOptionenSpeichern(o);
    $cagedZeichnen();
});
$("#cagedMollZahlen, #formenMollZahlen").on("change", function () {
    var o = $cagedOptionen();
    o.mollDurZahlen = this.checked;
    $cagedOptionenSpeichern(o);
    $cagedZeichnen();
});
// Das Diagramm speichern, kopieren oder teilen.
$("#cagedSpeichern").on("click", function () { bildSpeichern($cagedSvg(), $cagedDateiname()); });
$("#cagedKopieren").on("click", function () { bildKopieren($cagedSvg(), $cagedDateiname(), this); });
$("#cagedTeilen").on("click", function () { bildTeilen($cagedSvg(), $cagedDateiname(), $("#cagedText").text()); });
if (akkordTeilenMoeglich()) $("#cagedTeilen").prop("hidden", false);

// ---------- Übersicht: alle Formen einer Tonart ----------
// Vorauswahl ist der gewürfelte Akkord; die Tonart lässt sich frei wählen.
function $formenAufGewuerfelt() {
    var c = $("#imgCaged").data("caged");
    if (!c) return;
    // Seltene Namen (z. B. Fb, B#) als Auswahl ergänzen, damit der gewürfelte Name erscheint
    if (!$("#formenGrund option").filter(function () { return this.value === c.grund; }).length) {
        $("#formenGrund").append($("<option>").text(c.grund));
    }
    $("#formenGrund").val(c.grund);
    $("#formenArt").val(c.moll ? "moll" : "dur");
    $formenZeichnen();
}
// Alle Diagramme der Übersicht: die einzelnen Formen nach Lage, danach die verbundenen Fingersätze
function $formenDiagramme(grund, moll, o) {
    var basis = { pentatonik: o.pentatonik, leitGleit: o.leitGleit, mollDurZahlen: o.mollDurZahlen };
    var name = grund + (moll ? "m" : "");
    var liste = cagedFormenNachLage(grund, moll).map(function (form) {
        var titel = name + ": " + form;
        return { titel: titel, datei: form, svg: cagedSvg(grund, form, $.extend({ titel: titel }, basis)) };
    });
    // Verbundene Fingersätze: pro Saite zwei Töne der Pentatonik, gespielt mit Finger 1 und 3
    CAGED_VERBUNDEN[moll ? "moll" : "dur"].forEach(function (formen) {
        var v = cagedVerbunden(grund, moll, formen);
        if (!v) return;
        var titel = cagedVerbundenTitel(grund, moll, formen);
        liste.push({ titel: titel, datei: formen.map(function (n) { return n.replace("-Form", ""); }).join("-") + "-verbunden", verbunden: true,
            svg: cagedSvg(grund, formen[0], $.extend({}, basis, { titel: titel, fenster: v.fenster, nurTone: v.tone,
                hinweis: "Pentatonik mit Finger 1 und 3 – bei " + (moll ? "b3–4–5" : "1–2–3") + " rutscht Finger 3 hinauf" })) });
    });
    return liste;
}
var $formenWahl = $auswahl("#alleFormenRaster", ["Form", "Formen"], "CAGED-Formen");
// Übersicht neu aufbauen: pro Diagramm eine Karte mit Knöpfen.
function $formenZeichnen() {
    if ($("#alleFormen").prop("hidden")) return;
    var grund = $("#formenGrund").val(), moll = $("#formenArt").val() === "moll", o = $cagedOptionen();
    $("#formenPenta").attr("aria-pressed", o.pentatonik ? "true" : "false");
    $("#formenLeitGleit").attr("aria-pressed", o.leitGleit ? "true" : "false");
    $("#formenMollZahlen").prop("checked", o.mollDurZahlen);
    $("#formenMollZahlenFeld").prop("hidden", !moll);
    $("#alleFormenTitel").text("Alle Formen: " + grund + (moll ? "m" : " Dur"));
    var $raster = $("#alleFormenRaster").empty();
    $formenWahl.leeren();
    $formenDiagramme(grund, moll, o).forEach(function (d) {
        var titel = d.titel, svg = d.svg;
        var datei = "CAGED-" + grund.replace("#", "is") + (moll ? "m" : "") + "-" + d.datei + ".png";
        var $karte = $('<div class="alle-griff' + (d.verbunden ? ' verbunden' : '') + '">' + svg + '<div class="alle-fuss">' +
            '<button type="button" class="btn btn-ghost" data-tun="kopieren">Kopieren</button>' +
            '<button type="button" class="btn btn-ghost" data-tun="png">Als PNG</button></div></div>');
        $karte.find('[data-tun="kopieren"]').attr("aria-label", titel + " in die Zwischenablage kopieren")
            .on("click", function () { bildKopieren(svg, datei, this); });
        $karte.find('[data-tun="png"]').attr("aria-label", titel + " als PNG speichern")
            .on("click", function () { bildSpeichern(svg, datei); });
        $formenWahl.dazu(d.datei, titel, svg, $karte);
        $raster.append($karte);
    });
    $formenWahl.zeigen();
}
// Übersicht ein- und ausblenden.
$("#alleFormenButton").on("click", function () {
    var $panel = $("#alleFormen"), offen = $panel.prop("hidden");
    $panel.prop("hidden", !offen);
    $(this).attr("aria-expanded", offen ? "true" : "false");
    if (offen) {
        if ($("#imgCaged").data("caged")) $formenAufGewuerfelt(); else $formenZeichnen();
        $panel[0].scrollIntoView({ behavior: "smooth", block: "start" });
    }
});
$("#alleFormenZu").on("click", function () {
    $("#alleFormen").prop("hidden", true);
    $("#alleFormenButton").attr("aria-expanded", "false");
});
$("#formenGrund, #formenArt").on("change", $formenZeichnen);

// Alle Formen der gewählten Tonart als A4-PDF (zwei Seiten), mit den eingeblendeten Stufen
$("#alleFormenPdf").on("click", function () {
    var grund = $("#formenGrund").val(), moll = $("#formenArt").val() === "moll", o = $cagedOptionen();
    var name = grund + (moll ? "m" : "");
    var stufen = ["Akkordtöne blau, Grundton mit Ring"];
    if (o.pentatonik) stufen.push("Pentatonik hellblau");
    if (o.leitGleit) stufen.push("Leitton rot, Gleitton grün");
    // Seite 1: die einzelnen Formen in zwei Spalten. Seite 2: die verbundenen Fingersätze
    // in voller Breite, damit die Diagonalen nicht verzogen werden.
    var diagramme = $formenDiagramme(grund, moll, o);
    var einzeln = diagramme.filter(function (d) { return !d.verbunden; }).map(function (d) { return d.svg; });
    var verbunden = diagramme.filter(function (d) { return d.verbunden; }).map(function (d) { return d.svg; });
    var titel = (moll ? name : grund + " Dur");
    var zusatz = moll && o.mollDurZahlen ? "Moll mit Dur-Zahlen: Grundton = 6" : null;
    var seiten = [{
        svgs: einzeln, spalten: 2,
        titel: "CAGED-Formen: " + titel,
        untertitel: "Sortiert nach Lage, von tief nach hoch – " + stufen.join(" · "),
        zusatz: zusatz
    }];
    if (verbunden.length) seiten.push({
        svgs: verbunden, spalten: 1,
        titel: "Verbundene Fingersätze: " + titel,
        untertitel: "Pentatonik mit Finger 1 und 3, diagonal durch die Formen – bei " + (moll ? "b3–4–5" : "1–2–3") + " rutscht Finger 3 hinauf",
        zusatz: zusatz
    });
    pdfHerunterladen(function () { return svgPdf({ seiten: seiten }); },
        "CAGED-" + name.replace("#", "is") + (moll ? "" : "-Dur") + ".pdf", this);
});

// beim drücken des Knopfes zufällige Anzeige einer Aufgaben-Karte (nie zweimal dieselbe hintereinander)
var $letzteAufgabe = -1;
$("#aufgabeButtonW").on("click", function() {
    var $neu;
    do {
        $neu = Math.floor(Math.random()*$aufgaben.length);
    } while ($neu === $letzteAufgabe);
    $letzteAufgabe = $neu;
    $("#aufgabeKarte").hide();
    $("#aufgabeText").text($aufgaben[$neu].name);
    $("#aufgabeKarte").fadeIn(600);
});

// Würfel ein- und ausblenden über die Auswahlknöpfe (nav1–nav5 → card1–card5).
// aria-pressed markiert den Knopf als aktiv (farbig gefüllt, siehe zufall.css).
function $wuerfelUmschalten(nr) {
    var $knopf = $("#nav" + nr);
    $knopf.attr("aria-pressed", $knopf.attr("aria-pressed") === "true" ? "false" : "true");
    $("#card" + nr).fadeToggle(400);
}
//Stammton Würfel
$("#nav1").on("click", function() { $wuerfelUmschalten(1); });
//Chromatik Würfel
$("#nav2").on("click", function() { $wuerfelUmschalten(2); });
//Akkord Würfel 1. Lage
$("#nav3").on("click", function() { $wuerfelUmschalten(3); });
// CAGED Akkord Würfel
$("#nav4").on("click", function() { $wuerfelUmschalten(4); });
// Aufgaben Würfel (Chaos)
$("#nav5").on("click", function() { $wuerfelUmschalten(5); });

// ---------- Lernstand ----------
// Pro Akkord: letzte Antwort ("ja"/"nein") und wie oft gewusst / nicht gewusst.
// Gespeichert nur im Browser dieses Geräts (localStorage), nichts geht an einen Server.
var LERNSTAND_KEY = "wuerfel-lernstand-akkorde1";
// Der Lernstand sieht so aus: { "C": { ja: 3, nein: 1, zuletzt: "ja" }, … }.
// «JSON» ist die Textform, in der er gespeichert wird.
function $lernstandLesen() {
    try { return JSON.parse(localStorage.getItem(LERNSTAND_KEY)) || {}; } catch (e) { return {}; }
}
// Im Browser und in der Übemappe speichern.
function $lernstandSchreiben(daten) {
    try { localStorage.setItem(LERNSTAND_KEY, JSON.stringify(daten)); } catch (e) { /* privater Modus: nicht speichern */ }
    $wuerfelTeil().lernstand = daten;
    Mappe.merken($mappe);
}
// Eine Antwort auf «Gewusst?» verbuchen.
function $lernstandEintragen(name, gewusst) {
    var daten = $lernstandLesen();
    var e = daten[name] || { ja: 0, nein: 0 };
    e[gewusst ? "ja" : "nein"]++;
    e.zuletzt = gewusst ? "ja" : "nein";
    daten[name] = e;
    // Verlauf mit Zeitstempel (für die Lektion nachvollziehbar), höchstens 1000 Einträge
    var verlauf = $wuerfelTeil().verlauf;
    verlauf.push({ zeit: new Date().toISOString(), akkord: name, gewusst: gewusst });
    if (verlauf.length > 1000) verlauf.splice(0, verlauf.length - 1000);
    $lernstandSchreiben(daten);
    $lernstandAnzeigen();
    $mappeAnzeigen();
}

// ---------- Übemappe (Datei-Format: mappe.js, MAPPE.md im Übe-Timer) ----------
// Der Teil "wuerfel" enthält den Lernstand der Akkorde, den Verlauf der Antworten und die
// CAGED-Einstellungen. Wer eine Mappe öffnet, arbeitet mit deren Lernstand weiter
// (z. B. mehrere Schüler/innen am selben iPad: jede/r öffnet die eigene Mappe).
var $mappe = Mappe.laden();
// Der Abschnitt der Würfel in der Mappe. Fehlende Teile werden ergänzt.
function $wuerfelTeil() {
    var t = Mappe.teil($mappe, "wuerfel", function () { return { version: 1, lernstand: {}, verlauf: [], caged: {} }; });
    if (!t.lernstand || typeof t.lernstand !== "object") t.lernstand = {};
    if (!Array.isArray(t.verlauf)) t.verlauf = [];
    if (!t.caged || typeof t.caged !== "object") t.caged = {};
    return t;
}
var $teilenMoeglich = Mappe.kannTeilen();
var $fmtTag = function (d) { return new Date(d).toLocaleDateString("de-CH", { weekday: "short", day: "numeric", month: "short", year: "numeric" }); };

// Die Zusammenfassung im Kasten «Übemappe».
function $mappeAnzeigen() {
    var t = $wuerfelTeil(), namen = Object.keys(AKKORDE), gewusst = 0, geuebt = 0;
    namen.forEach(function (n) { var e = t.lernstand[n]; if (e) { geuebt++; if (e.zuletzt === "ja") gewusst++; } });
    var letzte = t.verlauf[t.verlauf.length - 1];
    $("#mappeName").val($mappe.name || "");
    $("#mappeStatus").text(geuebt
        ? "Akkorde 1. Lage: " + gewusst + " von " + namen.length + " zuletzt gewusst · " + geuebt + " geübt" +
          (letzte ? " · zuletzt geübt am " + $fmtTag(letzte.zeit) : "")
        : "Noch nichts geübt – beim Akkord-Würfel mit «Gewusst» / «Nicht gewusst» antworten, dann kommt es in die Mappe.");
}
// Lernstand und Einstellungen aus der Mappe in den Browser übernehmen (nach dem Öffnen)
function $mappeUebernehmen() {
    var t = $wuerfelTeil();
    try { localStorage.setItem(LERNSTAND_KEY, JSON.stringify(t.lernstand)); } catch (e) {}
    try { localStorage.setItem(CAGED_KEY, JSON.stringify(t.caged)); } catch (e) {}
    $letzterAkkord = null;
    $lernstandAnzeigen();
    if ($("#imgCaged").data("caged")) $("#imgCaged .griff-svg").html($cagedSvg());
    $formenZeichnen();
    $mappeAnzeigen();
}
// Mappe teilen (iPad, Handy) oder als Datei speichern (Computer).
$("#mappeTeilenBtn").text($teilenMoeglich ? "↗ Mappe teilen" : "⬇ Mappe speichern").on("click", function () {
    var knopf = this;
    function gespeichert() {
        var alt = knopf.textContent;
        knopf.textContent = "Gespeichert ✓";
        setTimeout(function () { knopf.textContent = alt; }, 1800);
    }
    // Kann der Browser die Datei doch nicht teilen, wird sie heruntergeladen
    if ($teilenMoeglich) { Mappe.teilen($mappe).then(function (r) { if (r === "heruntergeladen") gespeichert(); }); return; }
    Mappe.herunterladen($mappe);
    gespeichert();
});
// Name in der Mappe nachführen.
$("#mappeName").on("input", function () { $mappe.name = this.value.trim(); Mappe.merken($mappe); });
// Mappe öffnen: Ihr Lernstand ersetzt den aktuellen (nach Rückfrage).
$("#mappeDatei").on("change", function () {
    var datei = this.files[0];
    this.value = "";
    if (!datei) return;
    Mappe.oeffnen(datei).then(function (m) {
        var bisher = Object.keys($wuerfelTeil().lernstand).length;
        if (bisher && !confirm("Die geöffnete Mappe ersetzt die aktuelle mit ihrem Lernstand. Weiter?")) return;
        $mappe = m;
        Mappe.merken($mappe);
        $mappeUebernehmen();
        $("#mappeMeldung").text("Mappe" + ($mappe.name ? " von " + $mappe.name : "") + " geöffnet.");
    }).catch(function (err) { $("#mappeMeldung").text(err.message); });
});
// Leere Mappe beginnen, nach Rückfrage.
$("#mappeNeuBtn").on("click", function () {
    var bisher = Object.keys($wuerfelTeil().lernstand).length;
    if (bisher && !confirm("Neue, leere Mappe beginnen? Der Lernstand der aktuellen Mappe wird aus diesem Browser entfernt – speichere oder teile sie vorher, wenn du sie behalten willst.")) return;
    $mappe = Mappe.neu();
    Mappe.merken($mappe);
    $mappeUebernehmen();
    $("#mappeMeldung").text("Neue Mappe begonnen.");
});
// Haken/Kreuz in der Übersicht und Zusammenfassung oben aktualisieren
function $lernstandAnzeigen() {
    var daten = $lernstandLesen(), namen = Object.keys(AKKORDE), gewusst = 0, geuebt = 0;
    $("#alleAkkordeRaster .alle-griff").each(function () {
        var name = $(this).data("akkord"), e = daten[name], $marke = $(this).find(".marke");
        $marke.removeClass("ja nein").text("").attr("title", "Noch nicht geübt");
        $(this).find(".zaehler").text(e ? e.ja + " ✓ · " + e.nein + " ✗" : "noch nicht geübt");
        if (e) {
            geuebt++;
            if (e.zuletzt === "ja") { gewusst++; $marke.addClass("ja").text("✓").attr("title", "Zuletzt gewusst"); }
            else { $marke.addClass("nein").text("✗").attr("title", "Zuletzt nicht gewusst"); }
        }
    });
    $("#lernstand").text(gewusst + " von " + namen.length + " Akkorden zuletzt gewusst · " + geuebt + " geübt");
    $akkRestAnzeigen();
}
// Die Knöpfe «Ja» und «Nein» nach dem Würfeln.
$("#gewusstJa, #gewusstNein").on("click", function () {
    var name = $("#gewusst").data("akkord"), ja = this.id === "gewusstJa";
    $lernstandEintragen(name, ja);
    $("#gewusst button").prop("disabled", true);
    $("#gewusstMeldung").text(ja ? "Super! Kommt nicht mehr vor." : "Gespeichert – kommt wieder.");
});
// Alles vergessen, nach Rückfrage.
$("#lernstandReset").on("click", function () {
    if (!confirm("Lernstand aller Akkorde löschen?")) return;
    $lernstandSchreiben({});
    $lernstandAnzeigen();
    $mappeAnzeigen();
});

var $akkordWahl = $auswahl("#alleAkkordeRaster", ["Akkord", "Akkorde"], "Akkorde-1-Lage", akkordeIreal);
// Übersicht aller Akkorde der 1. Lage ein-/ausblenden; Diagramme werden beim ersten Öffnen gezeichnet
$("#alleAkkordeButton").on("click", function () {
    var $panel = $("#alleAkkorde");
    if ($("#alleAkkordeRaster").is(":empty")) {
        Object.keys(AKKORDE).forEach(function (name) {
            var svg = akkordSvg(name), $karte = $('<div class="alle-griff"><span class="marke" aria-hidden="true"></span>' + svg +
                '<div class="alle-fuss"><button type="button" class="btn btn-ghost">Kopieren</button>' +
                '<span class="zaehler"></span></div></div>').data("akkord", name);
            // Jeder Akkord einzeln als Bild in die Zwischenablage (Funktion in akkorde.js;
            // ohne Zwischenablage-Zugriff wird das PNG stattdessen heruntergeladen)
            $karte.find("button").attr("aria-label", "Akkord " + name + " in die Zwischenablage kopieren")
                .on("click", function () { akkordKopieren(name, this); });
            $akkordWahl.dazu(name, "Akkord " + name, svg, $karte);
            $("#alleAkkordeRaster").append($karte);
        });
        $akkordWahl.zeigen();
    }
    $lernstandAnzeigen();
    var offen = $panel.prop("hidden");
    $panel.prop("hidden", !offen);
    $(this).attr("aria-expanded", offen ? "true" : "false");
    if (offen) $panel[0].scrollIntoView({ behavior: "smooth", block: "start" });
});
$("#alleAkkordeZu").on("click", function () {
    $("#alleAkkorde").prop("hidden", true);
    $("#alleAkkordeButton").attr("aria-expanded", "false");
});
// Alle Akkorde als PDF (A4) herunterladen – erzeugt in akkorde.js
// Mit Lernstand (Haken/Kreuz, Zähler), sobald einer vorhanden ist
$("#alleAkkordePdf").on("click", function () { akkordePdfHerunterladen(this, $lernstandLesen()); });

// Beim Laden anzeigen, wie viele Akkorde noch im Würfel sind
$akkRestAnzeigen();
// Bisherigen Lernstand im Browser in die Mappe übernehmen (auch von vor der Übemappe)
// «(function () { … })()»: Diese Funktion läuft sofort einmal beim Laden.
(function () {
    var t = $wuerfelTeil();
    var lokal = $lernstandLesen();
    if (Object.keys(lokal).length) t.lernstand = lokal;
    else if (Object.keys(t.lernstand).length) $lernstandSchreiben(t.lernstand);
    var o = {};
    try { o = JSON.parse(localStorage.getItem(CAGED_KEY)) || {}; } catch (e) {}
    t.caged = o;
    Mappe.merken($mappe);
    $mappeAnzeigen();
})();
