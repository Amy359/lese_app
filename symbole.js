/* Symbole für Knöpfe und Karten, damit auch Kinder, die noch nicht lesen,
   die App bedienen können. Alles ist hier gezeichnet, nichts wird nachgeladen. */
window.Symbole = (function () {
  "use strict";

  const PFADE = {
    buch: "M3 5.5c3-1.2 6-1 9 1 3-2 6-2.2 9-1v13c-3-1.2-6-1-9 1-3-2-6-2.2-9-1z M12 6.5v13",
    lautsprecher: "M4 9.5h3.5L12 5.5v13l-4.5-4H4z M15.5 9a4 4 0 0 1 0 6 M18.5 6a8 8 0 0 1 0 12",
    mikrofon: "M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z M5.5 11.5a6.5 6.5 0 0 0 13 0 M12 18v3 M9 21h6",
    frage: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M9.4 9.3a2.7 2.7 0 1 1 3.8 2.5c-.8.4-1.2 1-1.2 1.8v.6 M12 17.3v.2",
    bausteine: "M3.5 13.5h7.5V21H3.5z M13 13.5h7.5V21H13z M8.2 3.5h7.5V11H8.2z",
    start: "M7 4.5l12 7.5-12 7.5z",
    pause: "M7 4.5h3.5v15H7z M13.5 4.5H17v15h-3.5z",
    schnecke: "M3 18h15.5a2.5 2.5 0 0 0 2.5-2.5V11 M21 11l-1.5-4 M21 11l1-4 M5.5 18a6 6 0 1 1 10.5-4 3.5 3.5 0 1 1-6-2.5",
    vonvorn: "M4.5 12a7.5 7.5 0 1 0 2.4-5.5 M4.5 3.5v5h5",
    weiter: "M4 12h15 M13 6l6 6-6 6",
    tipp: "M9.5 18h5 M10.5 21h3 M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z",
    text: "M6 3h8.5L19 7.5V21H6z M14 3v5h5 M9 12h7 M9 16h7",
    andere: "M3 7h3.5l11 10H21 M3 17h3.5l11-10H21 M18.5 4.5 21 7l-2.5 2.5 M18.5 14.5 21 17l-2.5 2.5",
    haken: "M4 12.5l5 5L20 6.5",
    brille: "M2.5 14a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0 M14.5 14a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0 M9.5 13.5c1.5-1.2 3.5-1.2 5 0 M2.8 13 5 6.5h2 M21.2 13 19 6.5h-2",
    zeilen: "M4 6h16 M4 12h16 M4 18h10",
    stift: "M4 20l1-5L16 4l4 4L9 19z M14 6l4 4"
  };
  const VOLL = new Set(["start", "pause"]);

  function bild(name, klasse) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("class", "symbol" + (klasse ? " " + klasse : ""));
    const pfad = document.createElementNS(ns, "path");
    pfad.setAttribute("d", PFADE[name]);
    if (VOLL.has(name)) pfad.setAttribute("fill", "currentColor");
    svg.append(pfad);
    return svg;
  }

  // Welcher Knopf welches Bild bekommt
  const ZU_TEXT = {
    "Vorlesen starten": "start", "Weiter vorlesen": "start", "Anhalten": "pause", "Langsamer": "schnecke", "Von vorn": "vonvorn",
    "Weiter": "weiter", "Tipp": "tipp", "Text zeigen": "text", "Text ausblenden": "text", "Andere Frage": "andere",
    "Ich lese vor": "mikrofon", "Noch mal lesen": "mikrofon", "Selbst sagen": "mikrofon", "Noch mal sagen": "mikrofon",
    "Fertig": "haken", "Passt schon": "haken", "Fertig gelesen": "haken",
    "Satz anhören": "lautsprecher", "Anhören": "lautsprecher", "Probe hören": "lautsprecher",
    "Wort bauen": "bausteine", "Neue Fragen": "frage", "Fragen zum Text": "frage", "Selbst lesen": "buch",
    "Text noch mal lesen": "buch", "Noch mal mitlesen": "lautsprecher", "Noch mal üben": "bausteine"
  };

  // Setzt Bild und Wort in einen Knopf. Das Wort bleibt für Vorleseprogramme erhalten.
  function beschriften(knopf, wort) {
    const name = ZU_TEXT[wort];
    if (name) knopf.replaceChildren(bild(name), document.createTextNode(wort));
    else knopf.textContent = wort;
  }

  return { bild, beschriften, ZU_TEXT };
})();
