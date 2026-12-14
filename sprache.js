/* Alles rund um Stimme und Mikrofon:
   1. Wortvergleich (Text gegen Gehörtes)
   2. Vorlesen mit der Stimme des Geräts
   3. Zuhören mit der Spracherkennung des Browsers
   Es wird nichts aufgenommen und nichts gespeichert. */
window.Sprache = (function () {
  "use strict";

  /* ---------- 1. Wortvergleich ---------- */

  const EINER = ["null", "ein", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf",
    "dreizehn", "vierzehn", "fünfzehn", "sechzehn", "siebzehn", "achtzehn", "neunzehn"];
  const ZEHNER = ["", "", "zwanzig", "dreißig", "vierzig", "fünfzig", "sechzig", "siebzig", "achtzig", "neunzig"];

  function zahlwort(n) {
    if (n < 20) return EINER[n];
    if (n < 100) return (n % 10 ? EINER[n % 10] + "und" : "") + ZEHNER[Math.floor(n / 10)];
    const rest = teil => (n % teil ? zahlwort(n % teil) : "");
    if (n < 1000) return (n >= 200 ? EINER[Math.floor(n / 100)] : "") + "hundert" + rest(100);
    if (n >= 1100 && n < 2000) return EINER[Math.floor(n / 100)] + "hundert" + rest(100); // 1974, 1200
    if (n < 1e6) return (n >= 2000 ? zahlwort(Math.floor(n / 1000)) : "") + "tausend" + rest(1000);
    return String(n).split("").map(z => EINER[z]).join("");
  }

  function ordnungsStamm(n) {
    const besonders = { 1: "erst", 3: "dritt", 7: "siebt", 8: "acht" };
    return besonders[n] || zahlwort(n) + (n < 20 ? "t" : "st");
  }

  const KURZ = { "z.b.": "zumbeispiel", "z.": "zum", "b.": "beispiel", "d.h.": "dasheißt", "dr.": "doktor", "nr.": "nummer",
    "usw.": "undsoweiter", "bzw.": "beziehungsweise", "ca.": "circa", "%": "prozent", "€": "euro", "&": "und" };

  // Macht aus einem Wort eine Vergleichsform ohne Satzzeichen, Großschreibung und Ziffern.
  function einheit(roh, istLetztes) {
    const klein = roh.toLowerCase();
    const e = { roh, form: "", uhrzeit: false, ordnung: false, eins: false };
    if (KURZ[klein]) { e.form = KURZ[klein]; return e; }
    const ohneRand = klein.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}%€.]+$/gu, "");
    const uhr = ohneRand.match(/^(\d{1,2})[:.](\d{2})\.?$/);
    if (uhr && klein.includes(":")) {
      e.uhrzeit = true;
      e.form = zahlwort(+uhr[1]) + "uhr" + (+uhr[2] ? zahlwort(+uhr[2]) : "");
      return e;
    }
    const ordnung = ohneRand.match(/^(\d{1,2})\.$/);
    if (ordnung && !istLetztes) {
      e.ordnung = true;
      e.form = ordnungsStamm(+ordnung[1]);
      e.zahl = zahlwort(+ordnung[1]);
      return e;
    }
    e.eins = ohneRand.replace(".", "") === "1";
    e.form = ohneRand
      .replace(/(\d)\.(?=\d{3}(\D|$))/g, "$1")               // 126.000
      .replace(/(\d),(\d)/g, "$1komma$2")                     // 3,5
      .replace(/\d+/g, z => zahlwort(Number(z)))
      .replace(/%/g, "prozent").replace(/€/g, "euro")
      .replace(/[éèê]/g, "e").replace(/[áàâ]/g, "a")
      .replace(/[^\p{L}]/gu, "");
    return e;
  }

  function einheiten(satz, gehoert) {
    const worte = (gehoert ? satz.replace(/(\d{1,3})[ \u00a0\u202f](?=000(\D|$))/g, "$1") : satz).trim().split(/\s+/).filter(Boolean);
    const liste = worte.map((w, i) => einheit(w, i === worte.length - 1));
    // "22:14 Uhr" steht schon komplett in der Uhrzeit, "Uhr" danach zählt nicht extra
    liste.forEach((e, i) => { if (i && liste[i - 1].uhrzeit && e.form === "uhr") e.form = ""; });
    return liste;
  }

  const HUNDERTER = { "": "elf", zwei: "zwölf", drei: "dreizehn", vier: "vierzehn", fünf: "fünfzehn", sechs: "sechzehn", sieben: "siebzehn", acht: "achtzehn", neun: "neunzehn" };

  // Wörter, die gleich klingen, sollen gleich sein: das/dass, mehr/Meer, viel/fiel
  function klang(wort) {
    return wort
      .replace(/einhundert/g, "hundert").replace(/eintausend/g, "tausend")
      .replace(/^tausend(zwei|drei|vier|fünf|sechs|sieben|acht|neun|)hundert/, (_, z) => HUNDERTER[z] + "hundert")
      .replace(/(^|hundert|tausend)eins$/, "$1ein")
      .replace(/ph/g, "f").replace(/th/g, "t").replace(/ck/g, "k").replace(/tz/g, "z").replace(/dt$/, "t")
      .replace(/c(?!h)/g, "k").replace(/v/g, "f").replace(/y/g, "i")
      .replace(/äu/g, "eu").replace(/ai/g, "ei").replace(/ä/g, "e")
      .replace(/([aeiouöü])h/g, "$1").replace(/ie/g, "i").replace(/([aeo])\1/g, "$1")
      .replace(/ß/g, "s").replace(/([^aeiouöü])\1$/, "$1")
      .replace(/d$/, "t").replace(/b$/, "p").replace(/g$/, "k");
  }

  const ohneEndung = wort => wort.replace(/e[nrsm]?$/, "");

  function gleich(a, b) {
    if (klang(a.form) === klang(b.form)) return true;
    if (a.ordnung !== b.ordnung) {
      const [ord, anders] = a.ordnung ? [a, b] : [b, a];
      return klang(ord.form) === klang(ohneEndung(anders.form)) || klang(ord.zahl) === klang(anders.form);
    }
    return (b.eins && /^ein(e[nrsm]?|s)?$/.test(a.form)) || (a.eins && /^ein(e[nrsm]?|s)?$/.test(b.form));
  }

  function abstand(a, b) {
    let zeile = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const neu = [i];
      for (let j = 1; j <= b.length; j++) {
        neu[j] = Math.min(zeile[j] + 1, neu[j - 1] + 1, zeile[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      zeile = neu;
    }
    return zeile[b.length];
  }

  const MAX_TEILE = 6;

  /* Legt Text und Gehörtes so günstig wie möglich übereinander.
     Ergebnis: pro Wort im Text { wort, status, gehoert }
     status: "erkannt", "ausgelassen" oder "anders" */
  function ausrichten(satz, gehoertText) {
    const alle = einheiten(satz);
    const ziel = alle.filter(e => e.form);
    const gehoert = einheiten(gehoertText, true).filter(e => e.form);
    const n = ziel.length, m = gehoert.length;
    const kosten = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(Infinity));
    const weg = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(null));
    const formen = (liste, von, bis) => klang(liste.slice(von, bis).map(e => e.form).join(""));
    kosten[0][0] = 0;

    for (let i = 0; i <= n; i++) {
      for (let j = 0; j <= m; j++) {
        const hier = kosten[i][j];
        const pruefe = (di, dj, preis, art) => {
          if (i + di > n || j + dj > m || hier + preis >= kosten[i + di][j + dj]) return;
          kosten[i + di][j + dj] = hier + preis;
          weg[i + di][j + dj] = [di, dj, art];
        };
        if (i < n && j < m) {
          const a = ziel[i], b = gehoert[j];
          if (gleich(a, b)) pruefe(1, 1, 0, "erkannt");
          else pruefe(1, 1, 1 + 0.5 * abstand(a.form, b.form) / Math.max(a.form.length, b.form.length), "anders");
          // getrennt oder zusammen erkannte Wörter: "Regen Wurm" und "Regenwurm"
          for (let k = 2; k <= MAX_TEILE && j + k <= m; k++) if (formen(gehoert, j, j + k) === klang(a.form)) pruefe(1, k, 0, "erkannt");
          for (let k = 2; k <= MAX_TEILE && i + k <= n; k++) if (formen(ziel, i, i + k) === klang(b.form)) pruefe(k, 1, 0, "erkannt");
        }
        if (i < n) pruefe(1, 0, 0.95, "ausgelassen");
        if (j < m) pruefe(0, 1, 0.6, "zusatz"); // Wiederholungen und Extra-Wörter stören nicht
      }
    }

    for (let i = n, j = m; i || j;) {
      const [di, dj, art] = weg[i][j];
      for (let k = 1; k <= di; k++) {
        ziel[i - k].status = art;
        if (art === "anders") ziel[i - k].gehoert = gehoert[j - 1].roh;
      }
      i -= di; j -= dj;
    }
    return {
      kosten: kosten[n][m],
      worte: alle.map(e => ({ wort: e.roh, status: e.form ? e.status : "erkannt", gehoert: e.gehoert || "" })),
      anteil: n ? ziel.filter(e => e.status === "erkannt").length / n : 1
    };
  }

  // abschnitte: Liste von Abschnitten, jeder mit mehreren Vorschlägen der Spracherkennung
  function vergleichen(satz, abschnitte) {
    const gewaehlt = abschnitte.map(a => a[0] || "");
    let bestes = ausrichten(satz, gewaehlt.join(" "));
    abschnitte.forEach((vorschlaege, i) => {
      vorschlaege.slice(1).forEach(v => {
        const vorher = gewaehlt[i];
        gewaehlt[i] = v;
        const versuch = ausrichten(satz, gewaehlt.join(" "));
        if (versuch.kosten < bestes.kosten) bestes = versuch; else gewaehlt[i] = vorher;
      });
    });
    bestes.leer = !gewaehlt.join("").trim();
    return bestes;
  }

  /* ---------- 2. Vorlesen mit der Stimme des Geräts ---------- */

  const synth = window.speechSynthesis;
  const kannSprechen = Boolean(synth && window.SpeechSynthesisUtterance);
  let stimmen = [];
  let laufend = null; // Verweis behalten, sonst brechen manche Browser mitten im Satz ab

  function stimmenLaden() { stimmen = synth.getVoices(); }
  if (kannSprechen) {
    stimmenLaden();
    if (synth.addEventListener) synth.addEventListener("voiceschanged", stimmenLaden);
  }

  // Natürlich klingende Stimmen gehen vor (Edge: "Natural", Chrome: "Google", Apple: "Premium").
  // Sie brauchen meist Internet. Dabei geht nur der Lesetext an den Anbieter, nie die Stimme des Kindes.
  let gewuenscht = "";
  function klangPunkte(s) {
    return (/natural|neural|online/i.test(s.name) ? 8 : /premium|enhanced|erweitert/i.test(s.name) ? 7 : /google/i.test(s.name) ? 6 : 0)
      + (/^de[-_]de/i.test(s.lang) ? 2 : 0) + (s.localService ? 1 : 0);
  }
  function deutscheStimmen() {
    if (!stimmen.length) stimmenLaden();
    return stimmen.filter(s => /^de([-_]|$)/i.test(s.lang)).sort((a, b) => klangPunkte(b) - klangPunkte(a));
  }
  function deutscheStimme() {
    const alle = deutscheStimmen();
    return alle.find(s => s.name === gewuenscht) || alle[0] || null;
  }
  function stimmeWaehlen(name) { gewuenscht = name || ""; }
  function stimmenListe() {
    return deutscheStimmen().map(s => ({
      name: s.name,
      // "Microsoft Katja Online (Natural) - German (Germany)" wird zu "Katja"
      kurz: s.name.replace(/^(Microsoft|Google|Apple)\s+/i, "").replace(/\s*(Online|[-–(]).*$/i, "").trim() + ({ "de-AT": " (Österreich)", "de-CH": " (Schweiz)" }[s.lang.replace("_", "-")] || "") || s.name,
      natuerlich: klangPunkte(s) >= 6
    }));
  }

  function stimmeStopp() {
    laufend = null;
    if (kannSprechen && (synth.speaking || synth.pending)) synth.cancel();
  }

  function sprechen(text, { tempo = 1, beiWort, beiEnde, beiFehler } = {}, ersatz) {
    const fehler = satz => { if (beiFehler) beiFehler(satz); };
    if (!kannSprechen) { fehler("Dieser Browser kann leider nicht vorlesen."); return; }
    const stimme = ersatz || deutscheStimme();
    if (stimmen.length && !stimme) { fehler("Auf diesem Gerät fehlt eine deutsche Stimme."); return; }
    const lief = synth.speaking || synth.pending;
    stimmeStopp();
    const aussage = new SpeechSynthesisUtterance(text);
    aussage.lang = "de-DE";
    if (stimme) aussage.voice = stimme;
    aussage.rate = tempo;
    let begonnen = false, gemeldet = false, uhr = 0;
    // Manche Stimmen (z. B. Google) melden nicht, bei welchem Wort sie sind.
    // Dann schätzt die App die Stelle aus der Länge der Wörter.
    function schaetzen() {
      const anfang = Date.now();
      const plan = [];
      let zeit = 0;
      text.replace(/\S+/g, (wort, stelle) => {
        plan.push([zeit, stelle]);
        zeit += (wort.length * 62 + (/[.!?…]["“”»]?$/.test(wort) ? 380 : /[,;:–]$/.test(wort) ? 220 : 70)) / tempo;
        return wort;
      });
      let zuletzt = -1;
      uhr = setInterval(() => {
        if (laufend !== aussage || gemeldet) { clearInterval(uhr); return; }
        const vergangen = Date.now() - anfang + 250;
        let i = zuletzt;
        while (i + 1 < plan.length && plan[i + 1][0] <= vergangen) i++;
        if (i !== zuletzt) { zuletzt = i; beiWort(plan[i][1]); }
      }, 60);
    }
    aussage.onstart = () => {
      begonnen = true;
      if (beiWort) setTimeout(() => { if (laufend === aussage && !gemeldet) schaetzen(); }, 250);
    };
    aussage.onboundary = e => {
      if (laufend === aussage && beiWort && (!e.name || e.name === "word")) { gemeldet = true; beiWort(e.charIndex); }
    };
    aussage.onend = () => { clearInterval(uhr); if (laufend === aussage) { laufend = null; if (beiEnde) beiEnde(); } };
    aussage.onerror = e => {
      clearInterval(uhr);
      if (laufend !== aussage || (e && (e.error === "interrupted" || e.error === "canceled"))) return;
      laufend = null;
      // Online-Stimmen brauchen Internet. Ohne Verbindung springt eine Stimme vom Gerät ein.
      const vomGeraet = !begonnen && stimme && !stimme.localService && deutscheStimmen().find(s => s.localService);
      if (vomGeraet) sprechen(text, { tempo, beiWort, beiEnde, beiFehler }, vomGeraet);
      else fehler("Die Stimme macht gerade Pause. Probier es gleich noch mal.");
    };
    laufend = aussage;
    const los = () => { if (laufend === aussage) synth.speak(aussage); };
    if (lief) setTimeout(los, 80); else los(); // direkt nach einem Abbruch brauchen manche Browser einen Moment
    setTimeout(() => {
      if (laufend === aussage && !begonnen && !synth.speaking) { laufend = null; fehler("Die Stimme startet nicht. Ist der Ton an?"); }
    }, 5000);
  }

  /* ---------- 3. Zuhören mit der Spracherkennung ---------- */

  const Erkennung = window.SpeechRecognition || window.webkitSpeechRecognition;
  let ohr = null;

  const FEHLER = {
    "not-allowed": "Das Mikrofon ist nicht freigegeben.",
    "service-not-allowed": "Auf diesem Gerät darf der Browser nicht zuhören.",
    "language-not-supported": "Der Browser kann hier kein Deutsch verstehen.",
    "audio-capture": "Ich finde kein Mikrofon.",
    "network": "Das Zuhören klappt gerade nicht. Dafür braucht der Browser Internet."
  };

  /* Hört zu, bis fertig() gerufen wird oder es still bleibt.
     Macht der Browser nach einer Lesepause Schluss, geht es automatisch weiter,
     solange vorher etwas zu hören war. So gibt es kein Zeitlimit beim Lesen. */
  function zuhoeren({ einzeln = false, beiZwischen, beiEnde, beiFehler }) {
    ohrStopp();
    stimmeStopp();
    let aktiv = true, willEnde = false, teile = [], jetzt = [], rec = null;

    function schluss(fehler) {
      if (!aktiv) return;
      aktiv = false;
      if (ohr === sitzung) ohr = null;
      try { rec.abort(); } catch (e) { /* war schon zu Ende */ }
      if (fehler) beiFehler(fehler); else beiEnde(teile.concat(jetzt));
    }

    function starten() {
      jetzt = [];
      rec = new Erkennung();
      rec.lang = "de-DE";
      rec.continuous = !einzeln;
      rec.interimResults = true;
      rec.maxAlternatives = 5;
      rec.onresult = e => {
        if (!aktiv) return;
        jetzt = Array.from(e.results, r => Array.from(r, v => v.transcript));
        if (beiZwischen) beiZwischen(teile.concat(jetzt));
      };
      rec.onerror = e => {
        if (e.error === "no-speech" || e.error === "aborted") return; // danach kommt onend
        schluss(FEHLER[e.error] || "Das Zuhören klappt gerade nicht.");
      };
      rec.onend = () => {
        if (!aktiv) return;
        const etwasGehoert = jetzt.length > 0;
        if (willEnde || einzeln || !etwasGehoert) { schluss(); return; }
        teile = teile.concat(jetzt);
        starten();
      };
      try { rec.start(); } catch (e) { schluss("Das Zuhören klappt gerade nicht."); }
    }

    const sitzung = {
      fertig() {
        if (!aktiv || willEnde) return;
        willEnde = true;
        try { rec.stop(); } catch (e) { /* war schon zu Ende */ }
        setTimeout(schluss, 2500);
      },
      abbrechen() {
        aktiv = false;
        try { rec.abort(); } catch (e) { /* war schon zu Ende */ }
      }
    };
    ohr = sitzung;
    starten();
    return sitzung;
  }

  function ohrStopp() { if (ohr) { ohr.abbrechen(); ohr = null; } }
  function stopp() { ohrStopp(); stimmeStopp(); }

  return { vergleichen, sprechen, stimmenListe, stimmeWaehlen, stimmeStopp, zuhoeren, stopp, kannSprechen, kannZuhoeren: Boolean(Erkennung) };
})();
