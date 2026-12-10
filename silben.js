/* Teilt Wörter in Sprechsilben.
   Zuerst zählt die Liste AUSNAHMEN (von Hand geprüft für die mitgelieferten Texte),
   sonst gelten einfache Regeln. Bei eigenen Texten können die Regeln danebenliegen.
   Stimmt ein Wort nicht, trage es unten mit Strichen ein, zum Beispiel: Haus-auf-ga-be */
window.Silben = (function () {
  "use strict";

  const AUSNAHMEN = `
    Ab-ge-stor-be-ne Ak-kor-de-on-spie-ler auf-rich-tig Bahn-steig Bak-te-ri-en Be-die-nungs-an-lei-tung Bei-spiel
    Blei-stift Blü-ten-staub Bus-fahr-plä-ne Des-in-fek-tions-mit-tel ein-an-der ein-ge-schlos-sen ein-ge-stuft Eye
    Fa-mi-li-en Fe-ri-en Fe-ri-en-la-ger Funk-stil-le Gum-mi-stie-feln Gum-mi-stie-fel Hal-te-stel-le Hal-te-stel-len
    Heck-klap-pe Hör-spiel in-ein-an-der Kreuz-wort-rät-sel Kuh-glo-cke Me-lo-di-en mit-ein-an-der mit-ge-spielt
    Move-ment Mu-se-um Mu-se-en o-ben-auf O-ber-flä-che Pa-ral-lel-klas-se Rich-tig-stel-lung Rück-spie-gel See-blick Team
    Tief-schlaf ü-ber-all un-ver-än-dert voll-stän-dig Wan-der-ur-laub Was-ser-ei-mer wei-ter-er-zählt weit-rei-chen-de
    Wo-chen-en-de Zeu-gen-aus-sa-gen Zu-stand Zu-stim-mung
    Haus-auf-ga-be Haus-auf-ga-ben Haus-tür Baum-stamm Spiel-platz Spiel-plät-ze Li-ni-e Li-ni-en Ge-burts-tag
    Schul-hof Re-gen-schirm Schmet-ter-ling Don-ners-tag Diens-tag Sams-tag Weih-nach-ten Früh-stück Fahr-rad Fahr-rä-der
    Ad-ler I-de-e I-de-en The-a-ter E-le-fant Ra-di-er-gum-mi Ge-schwis-ter vor-aus hin-aus her-aus Vor-stel-lung
  `;

  const liste = new Map();
  AUSNAHMEN.trim().split(/\s+/).filter(Boolean).forEach(w => {
    liste.set(w.replace(/-/g, "").toLowerCase(), w.split("-").map(t => t.length));
  });

  const ANLAUT = "(?:sch[lmnrw]?|str?|spr?|[bfgkp]l|[bdfgkpt]r|kn|pf|qu|zw)";
  const VORSILBEN = [
    /^(ab|an|auf|aus|ein|mit|nach|vor|zu|um|her|hin|weg|los)(?=ge(?:st|sp|sch)[lmnrw]?[aeiouäöü])/,
    /^(zu)(?=(?:st|sp|sch[lmnrw])r?[aeiouäöü])/,
    new RegExp("^(be|ge)(?=" + ANLAUT + "[aeiouäöüy])(?!st(?:e[nrsm]?|ens|ern|ses)$)"),
    /^(be|ge)(?=(?:ob|ant|acht|arb|end|einfl|eil|eign|öff|ord|übt|änd|ärg)[a-zäöüß]{2})/,
    /^(ver|zer)(?!s[ea]?n?$)(?=[a-zäöüß]{3})/,
    /^(ent)(?=[b-df-hj-np-tv-zß][a-zäöüß]{2})/,
    /^(er)(?=(?:inn|ober|arb|öff|üb|eign|ahn)[a-zäöüß])/,
    new RegExp("^(er|an|ein|um|un|vor|mit|nach|ab|aus|auf|über|unter|hin|her|durch)(?=" + ANLAUT + "[aeiouäöüy])(?!ste[nrsm]?$|stens$|stmals$|sten$)"),
    /^(aus|auf)(?=[aeiouäöü][a-zäöüß]{2})/,
    /^(un)(?=(?:end|an|ab|auf|aus|er|ein|eh|ord|über)[a-zäöüß]{2})/
  ];
  const SELBSTLAUT = /^(?:aa|ee|oo|ie|ei|ai|au|äu|eu|ey|ay|oi|[aeiouäöüy])/;
  const MITLAUT = /^(?:sch[mnrw]|sch|str|spr|ch|ck|ph|th|qu|[bdfgkpt]r|[^aeiouäöüy])/;

  // Arbeitet mit Kleinbuchstaben und liefert die Längen der Silben.
  function regeln(wort) {
    for (const v of VORSILBEN) {
      const m = wort.match(v);
      if (m && /[aeiouäöüy]/.test(wort.slice(m[0].length))) return regeln(m[0]).concat(regeln(wort.slice(m[0].length)));
    }
    const teile = []; // [Text, istSelbstlaut]
    for (let i = 0; i < wort.length;) {
      const rest = wort.slice(i);
      const tion = /^ion/.test(rest) && /[ts]$/.test(wort.slice(0, i)) && i > 2;
      const s = !/^qu/.test(rest) && rest.match(SELBSTLAUT);
      const stueck = tion ? "io" : s ? s[0] : rest.match(MITLAUT)[0];
      teile.push([stueck, Boolean(s)]);
      i += stueck.length;
    }
    const kerne = teile.map((t, i) => (t[1] ? i : -1)).filter(i => i >= 0);
    if (kerne.length < 2) return [wort.length];
    const laengen = [];
    let anfang = 0;
    for (let k = 1; k < kerne.length; k++) {
      // Der letzte Mitlaut vor dem nächsten Selbstlaut gehört schon zur nächsten Silbe.
      const schnitt = kerne[k] - kerne[k - 1] > 1 ? kerne[k] - 1 : kerne[k];
      laengen.push(teile.slice(anfang, schnitt).reduce((n, t) => n + t[0].length, 0));
      anfang = schnitt;
    }
    laengen.push(teile.slice(anfang).reduce((n, t) => n + t[0].length, 0));
    return laengen;
  }

  // Zerlegt ein Wort samt Satzzeichen: „Wackelzahn.“ wird zu ["„Wa", "ckel", "zahn.“"]
  function trennen(roh) {
    const silben = [];
    let vorher = "";
    roh.split(/(\p{L}+)/u).forEach((teil, i) => {
      if (i % 2 === 0) {
        if (silben.length) silben[silben.length - 1] += teil; else vorher = teil;
        return;
      }
      const laengen = liste.get(teil.toLowerCase()) || (/^\p{Lu}{2,}$/u.test(teil) ? [teil.length] : regeln(teil.toLowerCase()));
      let pos = 0;
      laengen.forEach(n => { silben.push(vorher + teil.slice(pos, pos + n)); vorher = ""; pos += n; });
    });
    return silben.length ? silben : [roh];
  }

  return { trennen };
})();
