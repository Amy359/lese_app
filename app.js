(function () {
  "use strict";

  /* ---------- Einstellungen ---------- */

  // Buchfarbe, Schriftfarbe darauf, heller Hintergrund
  const FARBEN = {
    1: ["#ffcb2e", "#24384f", "#fff8de"],
    2: ["#ff9466", "#24384f", "#fff1ea"],
    3: ["#d63f6c", "#ffffff", "#fdeef3"],
    4: ["#7d52c7", "#ffffff", "#f3eefb"],
    5: ["#2f6fd0", "#ffffff", "#eaf2fc"],
    6: ["#0f7f8c", "#ffffff", "#e6f5f6"],
    7: ["#2f6f5e", "#ffffff", "#f3f5f5"],
    8: ["#35597d", "#ffffff", "#f3f5f7"],
    9: ["#5a4a78", "#ffffff", "#f5f4f7"],
    10: ["#2c3340", "#ffffff", "#f4f5f6"]
  };
  const FRAGEN_PRO_RUNDE = 5;
  const ARTEN = ["wahl", "luecken", "ordnen", "stellen"];

  const GUT = ["Genau, das passt!", "Ja, so steht es im Text!", "Das hast du gut gefunden!", "Stimmt, schön entdeckt!"];
  const GUT_SCHLICHT = ["Genau, das passt.", "Ja, so steht es im Text.", "Stimmt."];
  const NOCHMAL = ["Schau noch mal in den Text.", "Lies die Stelle ruhig noch mal nach.", "Noch nicht ganz. Du darfst so oft probieren, wie du magst."];

  /* ---------- Speicher: nur in diesem Browser ---------- */

  const STANDARD = { groesse: 1, abstand: 1, silben: false, stimme: "" };
  let speicher = { klasse: null, gesehen: {}, eigene: [], wurm: [], hilfen: { ...STANDARD } };
  try {
    const alt = JSON.parse(localStorage.getItem("leseapp"));
    if (alt && typeof alt === "object") {
      if (FARBEN[alt.klasse]) speicher.klasse = alt.klasse;
      if (alt.gesehen && typeof alt.gesehen === "object") speicher.gesehen = alt.gesehen;
      if (Array.isArray(alt.wurm)) speicher.wurm = alt.wurm.filter(k => FARBEN[k]).slice(-120);
      if (alt.hilfen && typeof alt.hilfen === "object") {
        if ([0, 1, 2, 3, 4].includes(alt.hilfen.groesse)) speicher.hilfen.groesse = alt.hilfen.groesse;
        if ([0, 1, 2, 3].includes(alt.hilfen.abstand)) speicher.hilfen.abstand = alt.hilfen.abstand;
        speicher.hilfen.silben = alt.hilfen.silben === true;
        if (typeof alt.hilfen.stimme === "string") speicher.hilfen.stimme = alt.hilfen.stimme.slice(0, 200);
      }
      if (Array.isArray(alt.eigene)) speicher.eigene = alt.eigene.filter(t => t && typeof t.id === "string" && FARBEN[t.klasse] && Array.isArray(t.absaetze));
    }
  } catch (e) { /* ohne Speicher läuft die App trotzdem */ }

  function sichern() {
    try { localStorage.setItem("leseapp", JSON.stringify(speicher)); return true; } catch (e) { return false; }
  }

  /* ---------- Kleine Helfer ---------- */

  const seite = document.getElementById("seite");
  const klasseKnopf = document.getElementById("klasse-knopf");

  function el(name, eigenschaften, ...kinder) {
    const knoten = document.createElement(name);
    for (const [k, wert] of Object.entries(eigenschaften || {})) {
      if (k === "onclick") knoten.addEventListener("click", wert);
      else if (k === "class") knoten.className = wert;
      else if (wert === true) knoten.setAttribute(k, "");
      else if (wert !== false && wert != null) knoten.setAttribute(k, wert);
    }
    knoten.append(...kinder.filter(k => k != null));
    if (/\bknopf\b/.test(knoten.className) && kinder.length === 1 && typeof kinder[0] === "string") Symbole.beschriften(knoten, kinder[0]);
    return knoten;
  }

  function mischen(liste) {
    const neu = liste.slice();
    for (let i = neu.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [neu[i], neu[j]] = [neu[j], neu[i]];
    }
    return neu;
  }
  const eins = liste => liste[Math.floor(Math.random() * liste.length)];
  const istSchlicht = () => speicher.klasse >= 7;

  // Teilt einen Absatz in Sätze. Abkürzungen und Zahlen wie "3." beenden keinen Satz.
  const ABKUERZUNG = /^[„"(]*(z\.|B\.|d\.|h\.|u\.|a\.|usw\.|bzw\.|ca\.|Dr\.|Prof\.|Nr\.|St\.|Mio\.|\d{1,2}\.)$/;
  function saetze(absatz) {
    const worte = absatz.trim().split(/\s+/);
    const fertig = [];
    let satz = [];
    worte.forEach((wort, i) => {
      satz.push(wort);
      const naechstes = worte[i + 1];
      const ende = /[.!?…][“”"»«)]*$/.test(wort) && !ABKUERZUNG.test(wort);
      if (!naechstes || (ende && /^[„"»«(]*[A-ZÄÖÜ0-9]/.test(naechstes))) {
        fertig.push(satz.join(" "));
        satz = [];
      }
    });
    return fertig;
  }

  function textBlock(text, jederSatz) {
    const block = el("div", { class: "lesetext" + (text.klasse <= 2 ? " anfang" : "") });
    text.absaetze.forEach(absatz => {
      const p = el("p");
      saetze(absatz).forEach((satz, i) => {
        const span = el("span", { class: "satz" });
        span.append(...satz.split(" ").flatMap((w, j) => {
          const wort = wortSchreiben(el("span", { class: "lw" }), w);
          return j ? [" ", wort] : [wort];
        }));
        if (jederSatz) jederSatz(span, satz);
        if (i) p.append(" ");
        p.append(span);
      });
      block.append(p);
    });
    if (!jederSatz && Sprache.kannSprechen) {
      block.classList.add("hoerbar");
      block.addEventListener("click", e => { const wort = e.target.closest(".lw"); if (wort) wortAnhoeren(wort); });
    }
    return block;
  }

  function zeigen(...inhalt) {
    Sprache.stopp(); // beim Seitenwechsel nie weiter sprechen oder zuhören
    seite.replaceChildren(...inhalt);
    window.scrollTo(0, 0);
    hilfenZeigen(false);
    kurz.textContent = "";
    const titel = seite.querySelector("h1");
    if (titel) {
      titel.tabIndex = -1;
      titel.focus({ preventScroll: true });
      document.title = titel.textContent + " – Lese-App";
    }
  }
  const zurueck = (ziel, wort) => el("a", { class: "zurueck", href: ziel }, "‹ " + wort);

  function klasseAnwenden(klasse) {
    const [akzent, auf, grund] = FARBEN[klasse] || ["#24384f", "#ffffff", "#eaf4fb"];
    const stil = document.documentElement.style;
    stil.setProperty("--akzent", akzent);
    stil.setProperty("--auf-akzent", auf);
    stil.setProperty("--grund", grund);
    document.body.classList.toggle("schlicht", klasse >= 7);
    klasseKnopf.hidden = hilfenKnopf.hidden = !klasse;
    if (klasse) {
      klasseKnopf.textContent = "Klasse " + klasse;
      klasseKnopf.setAttribute("aria-label", "Klasse " + klasse + ", hier ändern");
    }
  }

  /* ---------- Seiten ---------- */

  function seiteKlassen() {
    klasseAnwenden(null);
    const regal = el("ul", { class: "regal" });
    for (let k = 1; k <= 10; k++) {
      const [farbe, schrift] = FARBEN[k];
      const buch = el("button", {
        class: "buch", "aria-label": "Klasse " + k,
        style: "--b:" + farbe + ";--t:" + schrift + ";height:" + (136 + ((k * 37) % 5) * 9 + k * 4) + "px",
        onclick() { speicher.klasse = k; sichern(); location.hash = "#/texte"; }
      }, el("span", {}, String(k)));
      regal.append(el("li", {}, buch));
    }
    zeigen(
      el("h1", {}, "In welche Klasse gehst du?"),
      el("p", { class: "unterzeile" }, "Nimm ein Buch aus dem Regal. Du kannst jederzeit wechseln."),
      regal,
      speicher.wurm.length || speicher.eigene.length ? neuAnfangen() : ""
    );
  }

  function seiteTexte() {
    if (!speicher.klasse) { location.replace("#/"); return; }
    klasseAnwenden(speicher.klasse);
    const karten = el("div", { class: "karten" });
    alleTexte().filter(t => t.klasse === speicher.klasse).forEach(t => {
      karten.append(el("a", { class: "karte", href: "#/text/" + t.id },
        t.bild ? el("span", { class: "bild", "aria-hidden": "true" }, t.bild) : null,
        el("small", {}, t.eigen ? "Eigener Text" : t.art),
        el("strong", {}, t.titel)
      ));
    });
    karten.append(el("a", { class: "karte neu", href: "#/neu" }, el("strong", {}, "Eigener Text"), el("small", {}, "Einfügen oder als Datei öffnen")));
    zeigen(zurueck("#/", "Andere Klasse"), el("h1", {}, "Was möchtest du lesen?"), karten,
      el("div", { class: "wurm-feld" }, wurmBild(false), el("p", {}, speicher.wurm.length ? "Dein Bücherwurm" : "Dein Bücherwurm wächst jedes Mal, wenn du etwas machst.")));
  }

  function seiteText(text) {
    const nachricht = hinweis;
    hinweis = "";
    const hatFragen = Object.values(vorrat(text)).some(liste => liste.length);
    const moeglichkeiten = [
      ["lesen", "Selbst lesen", "In deinem Tempo", "buch"],
      ["mitlesen", "Mitlesen", "Die App liest vor", "lautsprecher"],
      ["vorlesen", "Vorlesen", Sprache.kannZuhoeren ? "Die App hört dir zu" : "Satz für Satz", "mikrofon"],
      ["fragen", "Fragen zum Text", "Jedes Mal andere", "frage"],
      ["woerter", "Wörter üben", "Anhören, sagen, bauen", "bausteine"]
    ].filter(([ziel]) => ziel !== "fragen" || hatFragen);
    zeigen(
      zurueck("#/texte", "Andere Texte"),
      el("h1", {}, text.titel),
      nachricht ? el("p", { class: "meldung gut", role: "status" }, nachricht) : "",
      el("p", { class: "unterzeile" }, "Was möchtest du machen?"),
      el("div", { class: "karten moeglich" }, ...moeglichkeiten.map(([ziel, name, info, bild]) =>
        el("a", { class: "karte", href: "#/" + ziel + "/" + text.id },
          el("span", { class: "kreis" }, Symbole.bild(bild)), el("strong", {}, name), el("small", {}, info)))),
      hatFragen ? "" : el("p", { class: "unterzeile" }, "Für Fragen ist der Text noch zu kurz."),
      text.eigen ? erwachsenenBereich(text) : ""
    );
  }

  function seiteLesen(text) {
    zeigen(
      zurueck("#/text/" + text.id, "Zurück"),
      el("h1", {}, text.titel),
      el("article", { class: "blatt" }, textBlock(text)),
      el("div", { class: "reihe" },
        el("button", {
          class: "knopf haupt", onclick: () => geschafft("Schön, dass du „" + text.titel + "“ gelesen hast.", [
            el("a", { class: "knopf haupt", href: "#/fragen/" + text.id }, "Fragen zum Text"),
            el("a", { class: "knopf", href: "#/texte" }, "Anderen Text aussuchen")])
        }, "Fertig gelesen"))
    );
  }

  /* ---------- Lesehilfen ---------- */

  const GROESSEN = [0.85, 1, 1.2, 1.45, 1.75];
  const ABSTAENDE = [0.85, 1, 1.25, 1.5];
  const hilfenKnopf = document.getElementById("hilfen-knopf");
  const hilfenFeld = document.getElementById("hilfen");

  // Schreibt ein Wort in ein Element, auf Wunsch mit farbigen Silben.
  function wortSchreiben(knoten, wort) {
    knoten.dataset.wort = wort;
    if (speicher.hilfen.silben) {
      knoten.replaceChildren(...Silben.trennen(wort).map((s, i) => el("span", { class: i % 2 ? "silbe-b" : "silbe-a" }, s)));
    } else knoten.textContent = wort;
    return knoten;
  }

  function hilfenAnwenden() {
    const stil = document.documentElement.style;
    stil.setProperty("--groesse", GROESSEN[speicher.hilfen.groesse]);
    stil.setProperty("--abstand", ABSTAENDE[speicher.hilfen.abstand]);
    document.querySelectorAll("[data-wort]").forEach(k => wortSchreiben(k, k.dataset.wort));
  }

  function hilfenZeigen(offen) {
    hilfenFeld.hidden = !offen;
    hilfenKnopf.setAttribute("aria-expanded", String(offen));
    if (!offen) return;
    const h = speicher.hilfen;
    const regler = (titel, feld, max, weniger, mehr) => {
      const knopf = (schritt, zeichen, wort) => el("button", {
        class: "knopf", "aria-label": wort, disabled: schritt < 0 ? h[feld] === 0 : h[feld] === max,
        onclick() { h[feld] += schritt; sichern(); hilfenAnwenden(); hilfenZeigen(true); (hilfenFeld.querySelector('[aria-label="' + wort + '"]:not(:disabled)') || hilfenKnopf).focus(); }
      }, zeichen);
      return el("div", { class: "regler" }, el("span", { class: "regler-name" }, titel), knopf(-1, "–", weniger), knopf(1, "+", mehr));
    };
    const silben = el("button", {
      class: "knopf", "aria-pressed": String(h.silben),
      onclick() { h.silben = !h.silben; sichern(); hilfenAnwenden(); silben.setAttribute("aria-pressed", String(h.silben)); }
    }, el("span", { class: "silbe-a" }, "Sil"), el("span", { class: "silbe-b" }, "ben"), "\u00a0farbig");
    hilfenFeld.replaceChildren(
      regler(el("span", { class: "schrift-bild", "aria-hidden": "true" }, "A", el("small", {}, "A")), "groesse", GROESSEN.length - 1, "Schrift kleiner", "Schrift größer"),
      regler(Symbole.bild("zeilen"), "abstand", ABSTAENDE.length - 1, "Zeilen enger", "Zeilen weiter"),
      silben,
      stimmenWahl(),
      el("p", {}, Sprache.kannSprechen ? "Tippe beim Lesen ein Wort an, dann hörst du es." : ""));
  }
  hilfenKnopf.prepend(Symbole.bild("brille"));
  hilfenKnopf.addEventListener("click", () => hilfenZeigen(hilfenFeld.hidden));

  function stimmenWahl() {
    const liste = Sprache.kannSprechen ? Sprache.stimmenListe() : [];
    if (liste.length < 2) return "";
    const auswahl = el("select", { class: "feld", id: "stimme", "aria-label": "Stimme" });
    liste.forEach(s => auswahl.append(el("option", { value: s.name, selected: s.name === speicher.hilfen.stimme },
      s.kurz + (s.natuerlich ? " (natürlich)" : ""))));
    auswahl.addEventListener("change", () => {
      speicher.hilfen.stimme = auswahl.value;
      Sprache.stimmeWaehlen(auswahl.value);
      sichern();
      Sprache.sprechen("Hallo! So klinge ich.", { tempo: grundTempo(), beiFehler: kurzSagen });
    });
    return el("div", { class: "regler" }, el("span", { class: "regler-name", "aria-hidden": "true" }, Symbole.bild("lautsprecher")), auswahl);
  }
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !hilfenFeld.hidden) { hilfenZeigen(false); hilfenKnopf.focus(); } });

  // Kurze Nachricht am unteren Rand
  const kurz = document.getElementById("kurz");
  let kurzUhr = 0;
  function kurzSagen(satz) {
    kurz.textContent = satz;
    clearTimeout(kurzUhr);
    kurzUhr = setTimeout(() => { kurz.textContent = ""; }, 6000);
  }

  function wortAnhoeren(knoten) {
    document.querySelectorAll(".klingt").forEach(k => k.classList.remove("klingt"));
    const wort = ohneZeichen(knoten.dataset.wort);
    if (!wort) return;
    const fertig = () => knoten.classList.remove("klingt");
    knoten.classList.add("klingt");
    Sprache.sprechen(wort, { tempo: 0.8, beiEnde: fertig, beiFehler(s) { fertig(); kurzSagen(s); } });
  }
  const ohneZeichen = wort => wort.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");

  /* ---------- Bücherwurm ---------- */

  // Jede Aktivität hängt ein Stück in der Farbe der Klasse an, egal wie es lief.
  const WURM_MAX = 120;
  function wurmWaechst() {
    if (speicher.wurm.length >= WURM_MAX) speicher.wurm.shift();
    speicher.wurm.push(speicher.klasse);
    sichern();
  }

  function svg(name, werte, ...kinder) {
    const k = document.createElementNS("http://www.w3.org/2000/svg", name);
    Object.entries(werte).forEach(([a, w]) => k.setAttribute(a, w));
    k.append(...kinder);
    return k;
  }

  function wurmBild(neu) {
    const schlicht = istSchlicht();
    const proReihe = 14, abstand = 24, hoehe = 66;
    const anzahl = speicher.wurm.length + 1; // der Kopf ist immer da
    const reihen = Math.ceil(anzahl / proReihe);
    // Der Schwanz beginnt oben, der Kopf ist am Ende. Jede zweite Reihe läuft zurück.
    const ort = i => {
      const reihe = Math.floor(i / proReihe), spalte = i % proReihe;
      const x = reihe % 2 ? proReihe - 1 - spalte : spalte;
      return [26 + x * abstand, 36 + reihe * hoehe + (schlicht ? 0 : Math.sin(i * 0.9) * 7)];
    };
    const breite = 52 + (proReihe - 1) * abstand;
    const bild = svg("svg", { viewBox: "0 0 " + breite + " " + (reihen * hoehe + 14), class: "wurm" + (neu ? " waechst" : ""), role: "img", "aria-label": "Dein Bücherwurm" });
    if (schlicht) {
      bild.append(svg("polyline", { points: Array.from({ length: anzahl }, (_, i) => ort(i).join(",")).join(" "), fill: "none", stroke: "#24384f", "stroke-width": 3, "stroke-linejoin": "round" }));
    }
    speicher.wurm.forEach((klasse, i) => {
      const [x, y] = ort(i);
      bild.append(svg("circle", {
        cx: x, cy: y, r: schlicht ? 7 : 15, fill: (FARBEN[klasse] || FARBEN[1])[0], stroke: "#ffffff", "stroke-width": 2,
        class: i === speicher.wurm.length - 1 ? "neuestes" : ""
      }));
    });
    const [kx, ky] = ort(anzahl - 1);
    if (schlicht) {
      bild.append(svg("circle", { cx: kx, cy: ky, r: 10, fill: "#24384f" }));
      return bild;
    }
    const kopf = svg("g", { transform: "translate(" + kx + " " + (ky - 3) + ")" },
      svg("path", { d: "M-6 -15 Q-10 -26 -15 -27 M6 -15 Q10 -26 15 -27", fill: "none", stroke: "#24384f", "stroke-width": 2.5, "stroke-linecap": "round" }),
      svg("circle", { r: 18, fill: "#8ccf4d", stroke: "#24384f", "stroke-width": 2.5 }),
      svg("circle", { cx: -7, cy: -3, r: 5.5, fill: "#ffffff", stroke: "#24384f", "stroke-width": 2 }),
      svg("circle", { cx: 7, cy: -3, r: 5.5, fill: "#ffffff", stroke: "#24384f", "stroke-width": 2 }),
      svg("path", { d: "M-1.5 -3 H1.5", stroke: "#24384f", "stroke-width": 2 }),
      svg("circle", { cx: -6, cy: -2.5, r: 2, fill: "#24384f" }),
      svg("circle", { cx: 8, cy: -2.5, r: 2, fill: "#24384f" }),
      svg("path", { d: "M-6 7 Q0 13 6 7", fill: "none", stroke: "#24384f", "stroke-width": 2.5, "stroke-linecap": "round" }));
    bild.append(kopf);
    return bild;
  }

  // Gemeinsamer Abschluss für jede Aktivität
  function geschafft(satz, knoepfe, dazwischen) {
    wurmWaechst();
    zeigen(
      el("h1", {}, "Geschafft!"),
      el("p", { class: "unterzeile" }, satz),
      el("div", { class: "wurm-feld" }, wurmBild(true), el("p", {}, "Dein Bücherwurm ist ein Stück gewachsen.")),
      ...(dazwischen || []),
      el("div", { class: "reihe" }, ...knoepfe));
  }

  /* ---------- Schwierige Wörter üben ---------- */

  const gemerkt = new Map(); // beim Vorlesen angetippte Wörter, bleiben nur bis zum Schließen

  function uebungsWoerter(text) {
    const eigene = [...(gemerkt.get(text.id) || [])];
    const bewertet = new Map();
    text.absaetze.flatMap(saetze).forEach(satz => satz.split(/\s+/).forEach(roh => {
      const wort = ohneZeichen(roh);
      const silben = Silben.trennen(wort).length;
      if (/^[\p{L}]+$/u.test(wort) && silben > 1 && !bewertet.has(wort.toLowerCase())) bewertet.set(wort.toLowerCase(), { wort, schwere: silben * 2 + wort.length });
    }));
    const schwere = [...bewertet.values()].sort((a, b) => b.schwere - a.schwere).slice(0, 8).map(w => w.wort);
    return eigene.concat(mischen(schwere.filter(w => !eigene.includes(w)))).slice(0, Math.max(6, Math.min(10, eigene.length)));
  }

  function seiteWoerter(text) {
    const woerter = uebungsWoerter(text);
    if (!woerter.length) { location.replace("#/text/" + text.id); return; }
    let nr = 0;

    function weiter() {
      nr++;
      if (nr < woerter.length) wortZeigen(); else geschafft("Schön, dass du schwierige Wörter geübt hast.", [
        el("button", { class: "knopf haupt", onclick: () => seiteWoerter(text) }, "Noch mal üben"),
        el("a", { class: "knopf", href: "#/text/" + text.id }, "Zurück zum Text")]);
    }

    function wortZeigen() {
      const wort = woerter[nr];
      const silben = Silben.trennen(wort);
      const meldung = el("p", { class: "meldung", role: "status" });
      const melden = (t, gut) => { meldung.textContent = t; meldung.classList.toggle("gut", Boolean(gut)); };
      const gross = el("p", { class: "grosswort" });
      const steine = el("div", { class: "steine" });
      const zeigeWort = () => {
        gross.replaceChildren(...silben.map((s, i) => el("span", { class: i % 2 ? "silbe-b" : "silbe-a" }, s)));
        steine.replaceChildren();
      };
      const anhoeren = () => { sagKnopf.disabled = false; Sprache.sprechen(wort, { tempo: 0.7, beiFehler: s => melden(s) }); };

      function bauen() {
        let gelegt = [];
        let offen = mischen(silben.map((s, i) => ({ s, i })));
        while (offen.length > 1 && offen.every((o, i) => silben[o.i] === silben[i])) offen = mischen(offen);
        melden("Tippe die Silben der Reihe nach an.");
        const malen = () => {
          gross.replaceChildren(...silben.map((s, i) => gelegt[i]
            ? el("span", { class: i % 2 ? "silbe-b" : "silbe-a" }, gelegt[i].s) : el("span", { class: "platz" }, "\u00a0")));
          steine.replaceChildren(...offen.map(o => el("button", {
            class: "knopf stein", onclick() {
              if (o.s !== silben[gelegt.length]) { melden("Probier eine andere Silbe. Du kannst das Wort auch anhören."); return; }
              gelegt.push(o);
              offen = offen.filter(x => x !== o);
              malen();
              if (!offen.length) { zeigeWort(); melden(istSchlicht() ? "Das Wort ist fertig." : "Das Wort ist fertig gebaut!", true); }
              else steine.querySelector("button").focus({ preventScroll: true });
            }
          }, o.s)));
        };
        malen();
      }

      function sagen() {
        mitZustimmung("#/text/" + text.id, () => { if (!meldung.isConnected) wortZeigen(); else hoeren(); }, wortZeigen);
      }
      function hoeren() {
        sagKnopf.disabled = true;
        melden("Ich höre zu. Sag das Wort.");
        Sprache.zuhoeren({
          einzeln: true,
          beiEnde(abschnitte) {
            sagKnopf.disabled = false;
            const e = Sprache.vergleichen(wort, abschnitte);
            if (e.leer) melden("Ich habe nichts gehört. Probier es gern noch mal.");
            else if (e.anteil === 1) melden(istSchlicht() ? "Verstanden." : "Das habe ich gut verstanden!", true);
            else melden("Ich bin mir nicht sicher. Vielleicht habe ich mich verhört.");
          },
          beiFehler(grund) { sagKnopf.disabled = false; melden(grund); }
        });
      }
      const sagKnopf = el("button", { class: "knopf", onclick: sagen }, "Selbst sagen");

      zeigeWort();
      zeigen(
        zurueck("#/text/" + text.id, "Aufhören"),
        el("section", { class: "frage" },
          el("p", { class: "schritt" }, "Wort " + (nr + 1) + " von " + woerter.length),
          el("h1", {}, "Lies das Wort in Ruhe."),
          el("div", { class: "blatt wortkarte" }, gross, steine)),
        el("div", { class: "leiste" }, meldung, el("div", { class: "reihe" }, ...[
          el("button", { class: "knopf haupt", onclick: weiter }, "Weiter"),
          Sprache.kannSprechen ? el("button", { class: "knopf", onclick: anhoeren }, "Anhören") : null,
          silben.length > 1 ? el("button", { class: "knopf", onclick: bauen }, "Wort bauen") : null,
          Sprache.kannZuhoeren ? sagKnopf : null].filter(Boolean))));
    }
    wortZeigen();
  }

  /* ---------- Neu anfangen ---------- */

  function neuAnfangen() {
    const knopf = el("button", {
      class: "knopf", onclick() {
        const leeren = auchTexte => {
          speicher = { klasse: null, gesehen: {}, eigene: auchTexte ? [] : speicher.eigene, wurm: [], hilfen: { ...STANDARD } };
          gemerkt.clear();
          mikrofonOk = false;
          try { sessionStorage.removeItem("leseapp-mikrofon"); } catch (e) { /* egal */ }
          sichern();
          hilfenAnwenden();
          seiteKlassen();
          kurzSagen("Alles ist bereit für einen neuen Anfang.");
        };
        feld.replaceChildren(
          el("p", {}, "Der Bücherwurm fängt dann wieder klein an, und die Lesehilfen werden zurückgestellt."),
          el("div", { class: "reihe" },
            el("button", { class: "knopf haupt", onclick: () => leeren(false) }, "Ja, neu anfangen"),
            speicher.eigene.length ? el("button", { class: "knopf", onclick: () => leeren(true) }, "Auch eigene Texte löschen") : "",
            el("button", { class: "knopf", onclick: seiteKlassen }, "Abbrechen")));
      }
    }, "Neu anfangen");
    const feld = el("section", { class: "erwachsene" }, el("p", {}, "Liest jetzt jemand anderes auf diesem Gerät?"), el("div", { class: "reihe" }, knopf));
    return feld;
  }

  /* ---------- Fragen auswählen ---------- */

  // Eigene Texte sehen für den Rest der App genauso aus wie die mitgelieferten.
  function alleTexte() {
    speicher.eigene.forEach(t => { if (!t.eigen) Object.defineProperty(t, "eigen", { value: true }); });
    return window.TEXTE.concat(speicher.eigene);
  }

  // Fragen zu einem Text. Bei eigenen Texten kommen sie von Claude;
  // was dort fehlt, ergänzen die automatischen Übungen.
  const vorratMerker = new WeakMap();
  function vorrat(text) {
    if (!text.eigen) return { wahl: text.wahl, luecken: text.luecken, ordnen: text.ordnen, stellen: text.stellen };
    if (!vorratMerker.has(text)) {
      const fragen = Eigene.uebungen(text.absaetze.map(saetze), text.klasse);
      ARTEN.forEach(art => { if (text.fragen && Array.isArray(text.fragen[art]) && text.fragen[art].length) fragen[art] = text.fragen[art]; });
      vorratMerker.set(text, fragen);
    }
    return vorratMerker.get(text);
  }

  // Jede Frage hat einen Schlüssel wie "wahl3". Schon gezeigte Fragen kommen erst
  // wieder dran, wenn alle anderen derselben Art einmal da waren.
  function ziehen(text, art, tabu) {
    const alle = vorrat(text)[art].map((_, i) => art + i).filter(s => !tabu.includes(s));
    if (!alle.length) return null;
    const gesehen = speicher.gesehen[text.id] || [];
    let neu = alle.filter(s => !gesehen.includes(s));
    if (!neu.length) {
      speicher.gesehen[text.id] = gesehen.filter(s => !s.startsWith(art));
      neu = alle;
    }
    return eins(neu);
  }

  function rundeBauen(text) {
    const runde = [];
    ARTEN.forEach(art => { const s = ziehen(text, art, runde); if (s) runde.push(s); });
    while (runde.length < FRAGEN_PRO_RUNDE) {
      const s = ziehen(text, "wahl", runde) || ziehen(text, "luecken", runde) || ziehen(text, "stellen", runde);
      if (!s) break;
      runde.push(s);
    }
    return mischen(runde);
  }

  function alsGesehen(text, schluessel) {
    const liste = speicher.gesehen[text.id] || (speicher.gesehen[text.id] = []);
    if (!liste.includes(schluessel)) liste.push(schluessel);
    sichern();
  }

  /* ---------- Fragen anzeigen ---------- */

  function seiteFragen(text) {
    const runde = rundeBauen(text);
    if (!runde.length) { location.replace("#/text/" + text.id); return; }
    const benutzt = runde.slice();
    let nummer = 0;

    function naechste() {
      nummer++;
      if (nummer < runde.length) frageZeigen(); else ende();
    }

    function ende() {
      geschafft("Schön, dass du dich mit „" + text.titel + "“ beschäftigt hast.", [
        el("button", { class: "knopf haupt", onclick: () => seiteFragen(text) }, "Neue Fragen"),
        el("a", { class: "knopf", href: "#/lesen/" + text.id }, "Text noch mal lesen"),
        el("a", { class: "knopf", href: "#/texte" }, "Anderen Text aussuchen")]);
    }

    function andereFrage() {
      const ersatz = mischen(ARTEN).map(art => ziehen(text, art, benutzt)).find(Boolean)
        || mischen(ARTEN).map(art => ziehen(text, art, [runde[nummer]])).find(Boolean);
      if (!ersatz) { naechste(); return; }
      runde[nummer] = ersatz;
      benutzt.push(ersatz);
      frageZeigen();
    }

    function frageZeigen() {
      const schluessel = runde[nummer];
      const art = schluessel.replace(/\d+$/, "");
      const daten = vorrat(text)[art][Number(schluessel.slice(art.length))];
      alsGesehen(text, schluessel);

      const meldung = el("p", { class: "meldung", role: "status" });
      const tippKnopf = el("button", {
        class: "knopf", onclick() { melden("Tipp: " + daten[daten.length - 1]); }
      }, "Tipp");
      const andereKnopf = el("button", { class: "knopf", onclick: andereFrage }, "Andere Frage");
      const weiterKnopf = el("button", { class: "knopf haupt", hidden: true, onclick: naechste }, "Weiter");

      function melden(satz, gut) {
        meldung.textContent = satz;
        meldung.classList.toggle("gut", Boolean(gut));
      }
      const spiel = {
        nochmal(satz) { melden(satz || eins(NOCHMAL)); },
        geschafft() {
          melden(eins(istSchlicht() ? GUT_SCHLICHT : GUT), true);
          tippKnopf.hidden = andereKnopf.hidden = true;
          weiterKnopf.hidden = false;
          weiterKnopf.focus({ preventScroll: true });
        }
      };

      const aufgabe = { wahl: frageWahl, luecken: frageLuecke, ordnen: frageOrdnen, stellen: frageStelle }[art](daten, text, spiel);

      let textKnopf = null, textBlatt = null;
      if (art !== "stellen") {
        textBlatt = el("div", { class: "blatt", id: "textblatt", hidden: true }, textBlock(text));
        textKnopf = el("button", {
          class: "knopf", "aria-expanded": "false", "aria-controls": "textblatt",
          onclick() {
            textBlatt.hidden = !textBlatt.hidden;
            Symbole.beschriften(textKnopf, textBlatt.hidden ? "Text zeigen" : "Text ausblenden");
            textKnopf.setAttribute("aria-expanded", String(!textBlatt.hidden));
            if (!textBlatt.hidden) textBlatt.scrollIntoView({ block: "start" });
          }
        }, "Text zeigen");
      }

      zeigen(
        zurueck("#/text/" + text.id, "Aufhören"),
        el("section", { class: "frage" },
          el("p", { class: "schritt" }, "Frage " + (nummer + 1) + " von " + runde.length),
          el("h1", {}, aufgabe.frage),
          ...aufgabe.inhalt),
        ...(textBlatt ? [textBlatt] : []),
        el("div", { class: "leiste" }, meldung,
          el("div", { class: "reihe" }, weiterKnopf, tippKnopf, textKnopf, andereKnopf))
      );
    }

    frageZeigen();
  }

  // Gemeinsame Auswahl für Auswahlfragen und Lückentexte
  function auswahl(passend, andere, spiel, beiErfolg) {
    const knoepfe = mischen([passend, ...andere]).map(wort =>
      el("button", {
        class: "antwort", onclick(e) {
          if (wort !== passend) {
            e.currentTarget.classList.add("probiert");
            spiel.nochmal();
            return;
          }
          knoepfe.forEach(k => { k.disabled = true; });
          e.currentTarget.classList.remove("probiert");
          e.currentTarget.classList.add("passt");
          if (beiErfolg) beiErfolg();
          spiel.geschafft();
        }
      }, wort));
    return el("div", { class: "antworten" }, ...knoepfe);
  }

  function frageWahl(daten, text, spiel) {
    const [frage, passend, ...rest] = daten;
    return { frage, inhalt: [auswahl(passend, rest.slice(0, -1), spiel)] };
  }

  function frageLuecke(daten, text, spiel) {
    const [satz, ...rest] = daten;
    const [, vorher, wort, nachher] = satz.match(/^([^{]*)\{([^}]+)\}(.*)$/);
    const luecke = el("span", { class: "luecke" }, "\u00a0");
    luecke.setAttribute("aria-label", "Lücke");
    return {
      frage: text.eigen ? "Welches Wort steht hier im Text?" : "Welches Wort passt in die Lücke?",
      inhalt: [
        el("p", { class: "lueckensatz" }, vorher, luecke, nachher),
        auswahl(wort, rest.slice(0, -1), spiel, () => {
          luecke.textContent = wort;
          luecke.removeAttribute("aria-label");
          luecke.classList.add("voll");
        })
      ]
    };
  }

  function frageOrdnen(daten, text, spiel) {
    const ziel = daten[0];
    let offen = mischen(ziel);
    while (offen.every((s, i) => s === ziel[i])) offen = mischen(ziel);
    let gelegt = [];
    let fertig = false;

    const folge = el("ol", { class: "folge" });
    const titel = el("p", { class: "auswahl-titel" }, "Tippe an, was als Nächstes kommt:");
    const vorrat = el("div", { class: "antworten" });

    function malen() {
      // gelegte Sätze und ein freier Platz für den nächsten
      folge.replaceChildren(...ziel.slice(0, gelegt.length + 1).map((_, i) => {
        const satz = gelegt[i];
        return el("li", {}, String(i + 1) + ".", satz
          ? el("button", {
              class: "antwort" + (fertig ? " passt" : ""), disabled: fertig,
              "aria-label": fertig ? null : satz + " – zurücklegen",
              onclick() { gelegt.splice(i, 1); offen.push(satz); malen(); }
            }, satz)
          : el("div", { class: "frei" }));
      }));
      vorrat.replaceChildren(...offen.map(satz => el("button", {
        class: "antwort", onclick() {
          offen = offen.filter(s => s !== satz);
          gelegt.push(satz);
          if (!offen.length) pruefen();
          malen();
          const naechster = vorrat.querySelector("button");
          if (naechster) naechster.focus({ preventScroll: true });
        }
      }, satz)));
      titel.hidden = !offen.length;
    }

    function pruefen() {
      let passt = 0;
      while (passt < ziel.length && gelegt[passt] === ziel[passt]) passt++;
      if (passt === ziel.length) { fertig = true; spiel.geschafft(); return; }
      offen = mischen(gelegt.slice(passt));
      gelegt = gelegt.slice(0, passt);
      spiel.nochmal(passt ? "Der Anfang passt schon! Schau für den Rest noch mal in den Text." : "Schau noch mal in den Text: Womit fängt es an?");
    }

    malen();
    return { frage: "Was kommt zuerst, was danach?", inhalt: [folge, titel, vorrat] };
  }

  function frageStelle(daten, text, spiel) {
    const [frage, anfang] = daten;
    let fertig = false;
    const block = textBlock(text, (span, satz) => {
      span.classList.add("tippbar");
      span.tabIndex = 0;
      span.setAttribute("role", "button");
      const tippen = () => {
        if (fertig) return;
        if (!satz.startsWith(anfang)) { span.classList.add("probiert"); spiel.nochmal(); return; }
        fertig = true;
        block.querySelectorAll(".satz").forEach(s => {
          s.classList.remove("tippbar", "probiert");
          s.removeAttribute("role");
          s.removeAttribute("tabindex");
        });
        span.classList.add("passt");
        spiel.geschafft();
      };
      span.addEventListener("click", tippen);
      span.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tippen(); }
      });
    });
    return {
      frage,
      inhalt: [el("p", { class: "unterzeile" }, "Tippe den passenden Satz an."), el("div", { class: "blatt" }, block)]
    };
  }

  /* ---------- Mitlesen: Die App liest vor ---------- */

  // Zerlegt einen Satz in Wörter und merkt sich, an welcher Stelle jedes beginnt.
  function wortStellen(satz) {
    const liste = [];
    satz.replace(/\S+/g, (wort, stelle) => { liste.push({ wort, stelle }); return wort; });
    return liste;
  }

  const grundTempo = () => (speicher.klasse <= 2 ? 0.75 : speicher.klasse <= 4 ? 0.85 : 0.95);

  function seiteMitlesen(text) {
    const liste = []; // { satz, span, worte: [{ span, stelle }] }
    const block = textBlock(text, (span, satz) => {
      const nr = liste.length;
      const worte = wortStellen(satz).map(w => ({ stelle: w.stelle, span: wortSchreiben(el("span", { class: "lesewort" }), w.wort) }));
      span.replaceChildren(...worte.flatMap((w, i) => (i ? [" ", w.span] : [w.span])));
      span.addEventListener("click", () => abspielen(nr));
      liste.push({ satz, span, worte });
    });
    let nr = 0, laeuft = false, langsam = false;

    const meldung = el("p", { class: "meldung", role: "status" });
    const start = el("button", { class: "knopf haupt", onclick: () => (laeuft ? anhalten() : abspielen(nr)) }, "Vorlesen starten");
    const tempo = el("button", {
      class: "knopf", "aria-pressed": "false", onclick() {
        langsam = !langsam;
        tempo.setAttribute("aria-pressed", String(langsam));
        if (laeuft) abspielen(nr);
      }
    }, "Langsamer");
    const vonVorn = el("button", { class: "knopf", onclick: () => abspielen(0) }, "Von vorn");

    function markieren(satz, wort) {
      block.querySelectorAll(".jetzt").forEach(k => k.classList.remove("jetzt"));
      if (satz) satz.span.classList.add("jetzt");
      if (wort) wort.span.classList.add("jetzt");
    }
    function anhalten() {
      laeuft = false;
      Sprache.stimmeStopp();
      Symbole.beschriften(start, "Weiter vorlesen");
    }
    function abspielen(neueNr) {
      nr = neueNr;
      laeuft = true;
      meldung.textContent = "";
      Symbole.beschriften(start, "Anhalten");
      const satz = liste[nr];
      markieren(satz);
      satz.span.scrollIntoView({ block: "nearest" });
      Sprache.sprechen(satz.satz, {
        tempo: grundTempo() * (langsam ? 0.75 : 1),
        beiWort(stelle) {
          const wort = satz.worte.filter(w => w.stelle <= stelle).pop();
          markieren(satz, wort);
          if (wort) wort.span.scrollIntoView({ block: "nearest" });
        },
        beiEnde() {
          if (nr + 1 < liste.length) { abspielen(nr + 1); return; }
          geschafft("Das war der ganze Text. Magst du ihn jetzt selbst lesen?", [
            el("a", { class: "knopf haupt", href: "#/lesen/" + text.id }, "Selbst lesen"),
            el("button", { class: "knopf", onclick: () => seiteMitlesen(text) }, "Noch mal mitlesen"),
            el("a", { class: "knopf", href: "#/texte" }, "Anderen Text aussuchen")]);
        },
        beiFehler(satzText) { anhalten(); meldung.textContent = satzText; }
      });
    }

    zeigen(
      zurueck("#/text/" + text.id, "Zurück"),
      el("h1", {}, text.titel),
      el("p", { class: "unterzeile" }, "Lies mit. Du kannst auch einen Satz antippen."),
      el("article", { class: "blatt mitlesen" }, block),
      el("div", { class: "leiste" }, meldung, el("div", { class: "reihe" }, start, tempo, vonVorn))
    );
  }

  /* ---------- Vorlesen: Die App hört zu ---------- */

  // Die Zustimmung gilt nur, bis der Browser-Tab geschlossen wird,
  // weil sich mehrere Kinder ein Gerät teilen können.
  let mikrofonOk = false;
  try { mikrofonOk = sessionStorage.getItem("leseapp-mikrofon") === "ja"; } catch (e) { /* dann eben jedes Mal fragen */ }

  function seiteVorlesen(text) {
    if (!Sprache.kannZuhoeren) return satzFuerSatz(text, false);
    mitZustimmung("#/text/" + text.id, () => satzFuerSatz(text, true), () => satzFuerSatz(text, false));
  }

  // Erklärt vor dem ersten Zuhören, wohin die Stimme gehen kann.
  function mitZustimmung(ziel, ja, nein) {
    if (mikrofonOk) { ja(); return; }
    zeigen(
      zurueck(ziel, "Zurück"),
      el("h1", {}, "Darf die App dir zuhören?"),
      el("div", { class: "blatt erklaerung" },
        el("p", {}, "Du liest vor, und die App hört über das Mikrofon zu."),
        el("p", {}, "Dein Browser kann deine Stimme dafür an seinen Anbieter schicken, zum Beispiel an Google, Microsoft oder Apple. Dort wird sie in Wörter verwandelt."),
        el("p", {}, "Die Lese-App nimmt nichts auf und speichert nichts. Bist du unsicher? Dann frag zuerst eine erwachsene Person.")),
      el("div", { class: "reihe" },
        el("button", {
          class: "knopf haupt", onclick() {
            mikrofonOk = true;
            try { sessionStorage.setItem("leseapp-mikrofon", "ja"); } catch (e) { /* egal */ }
            ja();
          }
        }, "Ja, hör mir zu"),
        el("button", { class: "knopf", onclick: nein }, "Lieber ohne Mikrofon"))
    );
  }

  function satzFuerSatz(text, mitMikrofon) {
    const alleSaetze = text.absaetze.flatMap(saetze);
    const schwierig = []; // nur für die Übersicht am Ende, wird nicht gespeichert
    let nr = 0;

    function merken(wort) {
      const sauber = wort.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
      if (!sauber || schwierig.includes(sauber)) return;
      schwierig.push(sauber);
      if (!gemerkt.has(text.id)) gemerkt.set(text.id, new Set());
      gemerkt.get(text.id).add(sauber);
    }
    function weiter() {
      nr++;
      if (nr < alleSaetze.length) satzZeigen(); else ende();
    }

    function ende() {
      const meldung = el("p", { class: "meldung", role: "status" });
      geschafft("Schön, dass du „" + text.titel + "“ vorgelesen hast.", [
        el("a", { class: "knopf haupt", href: "#/fragen/" + text.id }, "Fragen zum Text"),
        el("a", { class: "knopf", href: "#/texte" }, "Anderen Text aussuchen")],
        (schwierig.length && Sprache.kannSprechen ? [
          el("p", { class: "auswahl-titel" }, "Diese Wörter kannst du noch mal anhören:"),
          el("div", { class: "reihe" }, ...schwierig.map(w => el("button", {
            class: "knopf", onclick() { meldung.textContent = ""; Sprache.sprechen(w, { tempo: 0.8, beiFehler(s) { meldung.textContent = s; } }); }
          }, w))),
          meldung] : []));
    }

    function satzZeigen() {
      const satz = alleSaetze[nr];
      const worte = satz.split(/\s+/).map(wort => ({ wort, status: "", gehoert: "" }));
      let phase = "bereit"; // bereit, hoert, ergebnis
      let sitzung = null, offen = null;

      const meldung = el("p", { class: "meldung", role: "status" });
      const wortFeld = el("div", { class: "wortfeld", hidden: true });
      const reihe = el("div", { class: "reihe" });

      worte.forEach((w, i) => {
        w.knopf = el("button", { class: "wort", onclick: () => wortAntippen(i) });
        wortSchreiben(w.knopf, w.wort);
      });

      const melden = (t, gut) => { meldung.textContent = t; meldung.classList.toggle("gut", Boolean(gut)); };
      const unklar = () => worte.filter(w => w.status === "anders" || w.status === "ausgelassen" || w.status === "schwierig");

      function wortMalen(w) {
        w.knopf.className = "wort" + (w.status ? " " + w.status : "");
        const info = { anders: "anders verstanden", ausgelassen: "nicht gehört", schwierig: "schwierig" }[w.status];
        if (info) w.knopf.setAttribute("aria-label", w.wort + ", " + info); else w.knopf.removeAttribute("aria-label");
        w.knopf.disabled = phase === "hoert";
      }

      function malen() {
        worte.forEach(wortMalen);
        const weiterKnopf = haupt => el("button", { class: "knopf" + (haupt ? " haupt" : ""), onclick: weiter }, "Weiter");
        const anhoeren = Sprache.kannSprechen
          ? el("button", { class: "knopf", onclick() { sprich(satz); } }, "Satz anhören") : null;
        const lesen = wort => el("button", { class: "knopf" + (phase === "bereit" ? " haupt" : ""), onclick: hoerZu }, wort);
        const knoepfe = !mitMikrofon ? [weiterKnopf(true), anhoeren]
          : phase === "hoert" ? [el("button", { class: "knopf haupt", onclick: () => sitzung.fertig() }, "Fertig")]
          : phase === "ergebnis" ? [weiterKnopf(true), lesen("Noch mal lesen"), anhoeren]
          : [lesen("Ich lese vor"), anhoeren, weiterKnopf(false)];
        reihe.replaceChildren(...knoepfe.filter(Boolean));
      }

      function sprich(t) {
        Sprache.sprechen(t, { tempo: grundTempo(), beiFehler: s => melden(s) });
      }

      function ohneMikrofon() { mitMikrofon = false; satzZeigen(); }
      function mikrofonFehler(grund) {
        phase = "bereit";
        malen();
        melden(grund + " Du kannst auch ohne Mikrofon weitermachen.");
        reihe.append(el("button", { class: "knopf", onclick: ohneMikrofon }, "Ohne Mikrofon"));
      }

      function hoerZu() {
        wortFeldZu();
        worte.forEach(w => { w.status = ""; w.gehoert = ""; });
        phase = "hoert";
        melden("Ich höre dir zu. Lies in Ruhe.");
        malen();
        sitzung = Sprache.zuhoeren({
          beiZwischen(abschnitte) {
            const stand = Sprache.vergleichen(satz, abschnitte);
            stand.worte.forEach((s, i) => { worte[i].status = s.status === "erkannt" ? "erkannt" : ""; wortMalen(worte[i]); });
            if (stand.anteil === 1) sitzung.fertig();
          },
          beiEnde(abschnitte) { auswerten(Sprache.vergleichen(satz, abschnitte)); },
          beiFehler: mikrofonFehler
        });
      }

      function auswerten(ergebnis) {
        // Wenn fast nichts ankam, lag es eher am Mikrofon. Dann wird nichts markiert.
        if (ergebnis.leer || ergebnis.anteil < 0.3) {
          phase = "bereit";
          worte.forEach(w => { w.status = ""; });
          malen();
          melden(ergebnis.leer ? "Ich habe dich nicht gehört. Magst du es noch mal probieren?"
            : "Das habe ich nicht gut verstanden. Magst du den Satz noch mal lesen?");
          return;
        }
        phase = "ergebnis";
        ergebnis.worte.forEach((e, i) => { worte[i].status = e.status; worte[i].gehoert = e.gehoert; });
        malen();
        abschluss();
      }

      function abschluss() {
        const anzahl = unklar().length;
        if (!anzahl) melden(istSchlicht() ? "Alles verstanden." : "Ich habe alles verstanden!", true);
        else melden((anzahl === 1 ? "Ein Wort habe" : anzahl + " Wörter habe") + " ich nicht sicher verstanden. Tippe darauf.");
      }

      function wortFeldZu() {
        wortFeld.hidden = true;
        if (offen) offen.knopf.classList.remove("offen");
        offen = null;
      }

      function wortAntippen(i) {
        const w = worte[i];
        const schonOffen = offen === w;
        wortFeldZu();
        if (schonOffen) return;
        if (!mitMikrofon) { w.status = "schwierig"; wortMalen(w); merken(w.wort); }
        else if (w.status === "anders" || w.status === "ausgelassen") merken(w.wort);
        offen = w;
        w.knopf.classList.add("offen");
        const markiert = w.status === "anders" || w.status === "ausgelassen" || w.status === "schwierig";
        const erklaerung = el("p", { role: "status" }, {
          anders: "Ich habe „" + w.gehoert + "“ verstanden. Vielleicht habe ich mich verhört.",
          ausgelassen: "Dieses Wort habe ich nicht gehört."
        }[w.status] || (Sprache.kannSprechen ? "Hör es dir an." : "Lies es in Ruhe noch mal."));

        const nochmal = el("button", {
          class: "knopf", onclick() {
            erklaerung.textContent = "Ich höre zu. Sag das Wort.";
            nochmal.disabled = true;
            const unsicher = "Ich bin mir nicht sicher. Wenn du es gut gelesen hast, tippe auf „Passt schon“.";
            Sprache.zuhoeren({
              einzeln: true,
              beiEnde(abschnitte) {
                nochmal.disabled = false;
                const e = Sprache.vergleichen(w.wort, abschnitte);
                if (e.leer) erklaerung.textContent = "Ich habe nichts gehört. Probier es gern noch mal.";
                else if (e.anteil === 1) passtSchon();
                else erklaerung.textContent = unsicher;
              },
              beiFehler(grund) { nochmal.disabled = false; erklaerung.textContent = grund; }
            });
          }
        }, "Noch mal sagen");

        function passtSchon() {
          Sprache.stopp();
          w.status = mitMikrofon ? "erkannt" : "";
          wortMalen(w);
          wortFeldZu();
          if (mitMikrofon) abschluss();
          w.knopf.focus({ preventScroll: true });
        }

        wortFeld.replaceChildren(
          el("strong", {}, w.wort.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "")), erklaerung,
          el("div", { class: "reihe" }, ...[
            Sprache.kannSprechen ? el("button", {
              class: "knopf", onclick() {
                Sprache.stopp();
                nochmal.disabled = false;
                Sprache.sprechen(w.wort, { tempo: 0.8, beiFehler(s) { erklaerung.textContent = s; } });
              }
            }, "Anhören") : null,
            mitMikrofon && markiert ? nochmal : null,
            markiert ? el("button", { class: "knopf", onclick: passtSchon }, "Passt schon") : null
          ].filter(Boolean)));
        wortFeld.hidden = false;
        wortFeld.scrollIntoView({ block: "nearest" });
      }

      zeigen(
        zurueck("#/text/" + text.id, "Aufhören"),
        el("section", { class: "frage" },
          el("p", { class: "schritt" }, "Satz " + (nr + 1) + " von " + alleSaetze.length),
          el("h1", {}, "Lies den Satz laut vor."),
          mitMikrofon ? null : el("p", { class: "unterzeile" }, "Tippe Wörter an, die schwierig sind."),
          el("div", { class: "blatt" },
            el("p", { class: "vorlesesatz" }, ...worte.flatMap((w, i) => (i ? [" ", w.knopf] : [w.knopf]))))),
        wortFeld,
        el("div", { class: "leiste" }, meldung, reihe)
      );
      malen();
    }

    satzZeigen();
  }

  /* ---------- Eigene Texte ---------- */

  function dateiLesen(datei, fertig, problem) {
    if (datei.size > 500000) { problem("Die Datei ist zu groß. Nimm bitte einen kürzeren Text."); return; }
    const leser = new FileReader();
    leser.onerror = () => problem("Die Datei lässt sich nicht öffnen.");
    leser.onload = () => {
      const bytes = new Uint8Array(leser.result);
      const art = bytes[0] === 0xff && bytes[1] === 0xfe ? "utf-16le" : "utf-8";
      let inhalt;
      // Ältere Windows-Dateien sind nicht in UTF-8 gespeichert, sonst wären die Umlaute kaputt.
      try { inhalt = new TextDecoder(art, { fatal: true }).decode(bytes); }
      catch (e) { inhalt = new TextDecoder("windows-1252").decode(bytes); }
      if (/[\u0000-\u0008]/.test(inhalt)) { problem("Das ist keine einfache Textdatei. In Word geht es so: Speichern unter, dann „Nur Text (.txt)“."); return; }
      fertig(inhalt);
    };
    leser.readAsArrayBuffer(datei);
  }

  function seiteNeu() {
    if (!speicher.klasse) { location.replace("#/"); return; }
    klasseAnwenden(speicher.klasse);
    const meldung = el("p", { class: "meldung", role: "alert" });
    const titel = el("input", { class: "feld", id: "neu-titel", type: "text", maxlength: "80", autocomplete: "off" });
    const inhalt = el("textarea", { class: "feld", id: "neu-text", rows: "9" });
    const klasse = el("select", { class: "feld", id: "neu-klasse" });
    for (let k = 1; k <= 10; k++) klasse.append(el("option", { value: String(k), selected: k === speicher.klasse }, "Klasse " + k));
    const datei = el("input", { type: "file", id: "neu-datei", class: "unsichtbar", accept: ".txt,.json,text/plain,application/json" });
    datei.addEventListener("change", () => {
      const f = datei.files[0];
      if (!f) return;
      meldung.textContent = "";
      dateiLesen(f, text => {
        if (/\.json$/i.test(f.name) || /^\s*\{\s*"app"\s*:\s*"lese-app"/.test(text)) { ausDateiUebernehmen(text, satz => { meldung.textContent = satz; }); return; }
        inhalt.value = text;
        if (!titel.value) titel.value = f.name.replace(/\.[^.]*$/, "").replace(/_/g, " ").slice(0, 80);
      }, satz => { meldung.textContent = satz; });
      datei.value = "";
    });

    function anlegen() {
      const roh = inhalt.value;
      if (roh.length > Eigene.MAX_ZEICHEN) {
        meldung.textContent = "Der Text ist sehr lang. Teile ihn bitte in mehrere Texte auf, jeder mit höchstens " + Eigene.MAX_ZEICHEN.toLocaleString("de-DE") + " Zeichen.";
        return;
      }
      const neu = Eigene.aufraeumen(roh, titel.value);
      if (!neu.absaetze.length || !/\p{L}/u.test(neu.absaetze.join(""))) { meldung.textContent = "Hier fehlt noch dein Text."; inhalt.focus(); return; }
      const text = { id: "eigen-" + Date.now().toString(36), klasse: Number(klasse.value), titel: neu.titel, absaetze: neu.absaetze, fragen: null };
      speicher.eigene.push(text);
      speicher.klasse = text.klasse;
      if (!sichern()) hinweis = "Der Browser kann gerade nichts speichern. Der Text bleibt nur da, bis du die App schließt.";
      location.hash = "#/text/" + text.id;
    }

    zeigen(
      zurueck("#/texte", "Andere Texte"),
      el("h1", {}, "Eigener Text"),
      el("p", { class: "unterzeile" }, "Füge einen Text ein oder öffne eine Datei (.txt oder aus der Lese-App gesichert). Alles bleibt nur in diesem Browser."),
      el("div", { class: "blatt formular" },
        el("label", { for: "neu-titel" }, "Überschrift (wenn du magst)"), titel,
        el("label", { for: "neu-text" }, "Text"), inhalt,
        datei, el("label", { class: "knopf", for: "neu-datei" }, "Datei öffnen"),
        el("label", { for: "neu-klasse" }, "Für welche Klasse?"), klasse,
        meldung),
      el("div", { class: "reihe" }, el("button", { class: "knopf haupt", onclick: anlegen }, "Text benutzen"))
    );
  }

  let hinweis = ""; // einmalige Nachricht für die nächste Textseite

  function erwachsenenBereich(text) {
    const loeschen = el("button", {
      class: "knopf", onclick() {
        loeschen.replaceWith(
          el("button", {
            class: "knopf", onclick() {
              speicher.eigene = speicher.eigene.filter(t => t !== text);
              delete speicher.gesehen[text.id];
              sichern();
              location.hash = "#/texte";
            }
          }, "Ja, diesen Text löschen"),
          el("button", { class: "knopf", onclick: () => seiteText(text) }, "Behalten"));
      }
    }, "Text löschen");
    return el("section", { class: "erwachsene" },
      el("h2", {}, "Für Erwachsene"),
      el("div", { class: "reihe" }, el("a", { class: "knopf", href: "#/claude/" + text.id }, "Bessere Fragen mit Claude"),
        el("button", { class: "knopf", onclick: () => dateiSichern(text) }, "Als Datei sichern"), loeschen),
      el("p", { class: "klein-info" }, "Die Datei enthält Text und Fragen. Auf einem anderen Gerät öffnest du sie in der App unter „Eigener Text“."));
  }

  function dateiSichern(text) {
    const name = text.titel.replace(/[^\p{L}\p{N} -]/gu, "").trim().replace(/\s+/g, "-").slice(0, 50) || "Text";
    const adresse = URL.createObjectURL(new Blob([Eigene.alsDatei([text])], { type: "application/json" }));
    const link = el("a", { href: adresse, download: "Lese-App-" + name + ".json" });
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(adresse), 60000);
    kurzSagen("Die Datei liegt jetzt bei deinen Downloads.");
  }

  function ausDateiUebernehmen(inhalt, problem) {
    const e = Eigene.ausDatei(inhalt, saetze);
    if (e.fehler) { problem(e.fehler); return; }
    let letzter = null;
    e.texte.forEach((t, i) => {
      // Gibt es den Text schon, werden nur seine Fragen erneuert.
      const da = speicher.eigene.find(x => x.titel === t.titel && x.klasse === t.klasse && x.absaetze.join("\n") === t.absaetze.join("\n"));
      if (da) { da.fragen = t.fragen; vorratMerker.delete(da); delete speicher.gesehen[da.id]; letzter = da; return; }
      letzter = { id: "eigen-" + Date.now().toString(36) + i, ...t };
      speicher.eigene.push(letzter);
    });
    speicher.klasse = letzter.klasse;
    hinweis = sichern() ? "Der Text ist da." : "Der Text ist da, bleibt aber nur, bis du die App schließt.";
    location.hash = "#/text/" + letzter.id;
  }

  // Kopiert Text. Klappt das nicht, wird er zum Kopieren von Hand markiert.
  async function kopieren(feld) {
    try { await navigator.clipboard.writeText(feld.value); return true; } catch (e) { /* zweiter Weg */ }
    const klappe = feld.closest("details");
    if (klappe) klappe.open = true;
    feld.focus();
    feld.select();
    feld.setSelectionRange(0, feld.value.length);
    try { return document.execCommand("copy"); } catch (e) { return false; }
  }

  function kopierTeil(beschriftung, inhalt, danach) {
    const feld = el("textarea", { class: "feld klein", rows: "7", readonly: true, "aria-label": "Prompt" });
    feld.value = inhalt;
    const stand = el("p", { class: "meldung", role: "status" });
    return el("div", {},
      el("div", { class: "reihe" }, el("button", {
        class: "knopf haupt", async onclick() {
          const ok = await kopieren(feld);
          stand.textContent = ok ? danach : "Das Kopieren klappt hier nicht von selbst. Kopiere den markierten Prompt bitte von Hand.";
          stand.classList.toggle("gut", ok);
        }
      }, beschriftung)),
      stand,
      el("details", {}, el("summary", {}, "Prompt ansehen"), feld));
  }

  function seiteClaude(text) {
    if (!text.eigen) { seiteText(text); return; }
    const alleSaetze = text.absaetze.flatMap(saetze);
    const antwort = el("textarea", { class: "feld klein", id: "antwort", rows: "8", spellcheck: "false" });
    const ergebnis = el("div", { class: "ergebnis", role: "status" });

    function problemListe(liste) {
      return el("ul", {}, ...liste.map(p => el("li", {}, p)));
    }
    function pruefen() {
      const e = Eigene.pruefen(antwort.value, alleSaetze);
      const probleme = e.probleme || [];
      const teile = [];
      if (e.fehler) teile.push(el("p", { class: "meldung" }, e.fehler));
      else {
        teile.push(el("p", { class: "meldung gut" }, e.anzahl === 1 ? "Eine Frage passt." : e.anzahl + " Fragen passen."));
        teile.push(el("div", { class: "reihe" }, el("button", {
          class: "knopf haupt", onclick() {
            text.fragen = e.fragen;
            vorratMerker.delete(text);
            delete speicher.gesehen[text.id];
            hinweis = sichern() ? "Die neuen Fragen sind da." : "Die neuen Fragen sind da. Der Browser kann sie aber nicht speichern, sie bleiben nur bis zum Schließen.";
            location.hash = "#/text/" + text.id;
          }
        }, e.anzahl === 1 ? "Diese Frage benutzen" : "Diese " + e.anzahl + " Fragen benutzen")));
      }
      if (probleme.length) teile.push(el("p", { class: "auswahl-titel" }, e.fehler ? "Das ist aufgefallen:" : "Diese Fragen lasse ich weg:"), problemListe(probleme));
      const fuerClaude = probleme.length ? probleme : e.fehler && antwort.value.includes("{") ? [e.fehler.replace(/\s+/g, " ")] : [];
      if (fuerClaude.length) teile.push(
        el("p", {}, "Claude kann das selbst verbessern. Füge diese Bitte im selben Chat ein:"),
        kopierTeil("Bitte um Korrektur kopieren", Eigene.korrekturPrompt(fuerClaude), "Kopiert. Füge es im selben Chat bei Claude ein."));
      ergebnis.replaceChildren(...teile);
      ergebnis.scrollIntoView({ block: "nearest" });
    }

    zeigen(
      zurueck("#/text/" + text.id, "Zurück"),
      el("h1", {}, "Bessere Fragen mit Claude"),
      el("p", { class: "unterzeile" }, "Dieser Bereich ist für Erwachsene. Claude ist ab 18 Jahren."),
      el("div", { class: "blatt schritte" },
        el("h2", {}, "1. Prompt kopieren"),
        el("p", {}, "Darin stecken der Text „" + text.titel + "“ und Klasse " + text.klasse + ". Der Text geht an Claude, sobald du ihn dort einfügst. Er sollte also nichts Privates über Kinder enthalten."),
        kopierTeil("Prompt kopieren", Eigene.prompt(text, alleSaetze), "Kopiert. Füge den Prompt jetzt bei Claude ein."),
        el("h2", {}, "2. Bei Claude einfügen"),
        el("p", {}, "Öffne ", el("a", { href: "https://claude.ai", target: "_blank", rel: "noopener noreferrer" }, "claude.ai"), ", füge den Prompt ein und schick ihn ab. Kopiere danach die ganze Antwort."),
        el("h2", {}, "3. Antwort hier einfügen"),
        el("label", { for: "antwort" }, "Antwort von Claude"), antwort,
        el("div", { class: "reihe" }, el("button", { class: "knopf haupt", onclick: pruefen }, "Antwort prüfen")),
        ergebnis)
    );
  }

  /* ---------- Wegweiser ---------- */

  function wegweiser() {
    const [, name, id] = location.hash.split("/");
    if (name === "texte") return seiteTexte();
    if (name === "neu") return seiteNeu();
    const text = alleTexte().find(t => t.id === id);
    const ziel = { text: seiteText, lesen: seiteLesen, mitlesen: seiteMitlesen, vorlesen: seiteVorlesen, fragen: seiteFragen, woerter: seiteWoerter, claude: seiteClaude }[name];
    if (!text || !ziel) return seiteKlassen();
    if (!speicher.klasse) speicher.klasse = text.klasse;
    klasseAnwenden(speicher.klasse);
    ziel(text);
  }

  window.LeseApp = { saetze }; // wird von der Prüfung der Texte benutzt
  window.addEventListener("hashchange", wegweiser);
  window.addEventListener("pagehide", Sprache.stopp);
  Sprache.stimmeWaehlen(speicher.hilfen.stimme);
  // Die Liste der Stimmen kommt bei manchen Browsern erst etwas später.
  if (window.speechSynthesis && speechSynthesis.addEventListener) {
    speechSynthesis.addEventListener("voiceschanged", () => { if (!hilfenFeld.hidden) hilfenZeigen(true); });
  }
  hilfenAnwenden();
  wegweiser();
})();
