(function (root) {
  "use strict";

  // ======================================================================
  // Teil 1: Logik ohne Oberfläche (wird auch per Node getestet)
  // ======================================================================

  // Vergleichsform für Eingaben: Betonungszeichen, Groß/Klein, ё/е und
  // Satzzeichen spielen keine Rolle.
  function normalisiere(s) {
    return String(s == null ? "" : s)
      .normalize("NFD")
      .replace(/́/g, "")
      .normalize("NFC")
      .toLowerCase()
      .replace(/ё/g, "е").replace(/ß/g, "ss")
      .replace(/[.!?,;:"„“”'’«»()…]/g, "")
      .replace(/[-‐–—]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  // Deutsche Artikel am Anfang zählen nicht: „die Bank“ = „Bank“.
  const ARTIKEL = /^(der|die|das|den|dem|des|ein|eine|einen|einem|einer|eines)\s+/;
  function vergleichsform(s) {
    return normalisiere(s).replace(ARTIKEL, "");
  }

  // Reihenfolge-Aufgaben: richtige Lösung(en) als Text
  function reihenfolgeLoesungen(a) {
    const trenner = a.trenner == null ? " " : a.trenner;
    return [a.teile].concat(a.alternativ || []).map(function (t) { return t.join(trenner); });
  }

  // mc: eingabe ist der Index der gewählten Option. input: Text.
  // reihenfolge: Liste der Teile in der gewählten Reihenfolge.
  // frei: eingabe ist die Selbstbewertung nach dem Vergleich mit der Musterantwort (true = passt).
  function pruefe(aufgabe, eingabe) {
    if (aufgabe.typ === "frei") return eingabe === true;
    if (aufgabe.typ === "mc") return Number(eingabe) === aufgabe.richtig;
    if (aufgabe.typ === "luecken" || aufgabe.typ === "raster") {
      const felder = felderVon(aufgabe);
      return felder.length > 0 && pruefeFelder(aufgabe, eingabe).every(Boolean);
    }
    if (aufgabe.typ === "reihenfolge") {
      const trenner = aufgabe.trenner == null ? " " : aufgabe.trenner;
      const gegeben = normalisiere((eingabe || []).join(trenner));
      return reihenfolgeLoesungen(aufgabe).some(function (l) { return normalisiere(l) === gegeben; });
    }
    const gegeben = vergleichsform(eingabe);
    if (!gegeben) return false;
    return aufgabe.antworten.some(function (a) {
      const soll = vergleichsform(a);
      return soll === gegeben || (KYR_BUCHSTABE.test(soll) && soll === kyrillischeDoppelgaenger(gegeben));
    });
  }

  // Lateinische Buchstaben, die wie kyrillische aussehen (deutsche Tastatur am iPad)
  const KYR_BUCHSTABE = /[а-яё]/i;
  const DOPPELGAENGER = { a: "а", e: "е", o: "о", p: "р", c: "с", x: "х", y: "у", k: "к", m: "м", t: "т", h: "н", b: "в" };
  function kyrillischeDoppelgaenger(s) {
    return String(s).replace(/[aeopcxykmthb]/g, function (z) { return DOPPELGAENGER[z]; });
  }
  // Lücken- und Raster-Aufgaben: Liste der Felder, jedes Feld = Liste richtiger Antworten
  // luecken: { text: "Я ви́жу {1} и {2}.", luecken: [["ма́му"], ["па́пу"]] }
  // raster:  { kopf: ["", "Form"], zeilen: [["я", ["чита́ю"]], ["ты", ["чита́ешь"]]] } (Liste = Eingabefeld)
  function felderVon(a) {
    if (a.typ === "luecken") return a.luecken || [];
    if (a.typ === "raster") {
      const f = [];
      (a.zeilen || []).forEach(function (z) { z.forEach(function (zelle) { if (Array.isArray(zelle)) f.push(zelle); }); });
      return f;
    }
    return [];
  }
  function pruefeFelder(a, eingaben) {
    return felderVon(a).map(function (antworten, i) {
      return pruefe({ typ: "input", antworten: antworten }, (eingaben || [])[i] || "");
    });
  }
  // Lösung als Text: Lücken ausgefüllt bzw. Raster zeilenweise
  function felderText(a, werte) {
    if (a.typ === "luecken") {
      return String(a.text).replace(/\{(\d+)\}/g, function (_, n) { return werte[Number(n) - 1] || "…"; });
    }
    let i = 0;
    return (a.zeilen || []).map(function (z) {
      return z.map(function (zelle) { return Array.isArray(zelle) ? (werte[i++] || "…") : zelle; }).filter(Boolean).join(" ");
    }).join("; ");
  }

  // true, wenn die Lösung russisch ist, die Eingabe aber gar keine kyrillischen Buchstaben enthält
  function nurLatein(antworten, eingabe) {
    if (!/[a-z]/i.test(eingabe) || KYR_BUCHSTABE.test(eingabe)) return false;
    return (antworten || []).some(function (a) { return KYR_BUCHSTABE.test(a); });
  }
  function falscheTastatur(aufgabe, eingabe) {
    if (aufgabe.typ === "input") return nurLatein(aufgabe.antworten, eingabe);
    if (aufgabe.typ === "luecken" || aufgabe.typ === "raster") {
      return felderVon(aufgabe).some(function (antworten, i) { return nurLatein(antworten, (eingabe || [])[i] || ""); });
    }
    return false;
  }

  // Weitere richtige Lösungen (ohne die erste und ohne Doppelte nach Vergleichsform), höchstens max
  function weitereLoesungen(a, max) {
    const liste = a.typ === "input" ? a.antworten : a.typ === "reihenfolge" ? reihenfolgeLoesungen(a) : [];
    const gesehen = new Set();
    return liste.filter(function (x) {
      const k = vergleichsform(x);
      if (gesehen.has(k)) return false;
      gesehen.add(k);
      return true;
    }).slice(1, 1 + (max || 3));
  }

  // Zeichen samt Betonungszeichen als Einheiten, verglichen ohne Betonung und Großschreibung
  function einheiten(s) {
    const roh = String(s).normalize("NFD").match(/.[\u0300-\u036f]*/gu) || [];
    return roh.map(function (r) {
      return { roh: r.normalize("NFC"), k: r.replace(/[\u0300-\u036f]/g, "").toLowerCase().replace("ё", "е") };
    });
  }
  // Welcher Teil der richtigen Antwort weicht von der Eingabe ab? Liefert {vor, mitte, nach} oder null,
  // wenn die Antworten zu verschieden sind, um sinnvoll etwas hervorzuheben.
  function abweichung(gegeben, richtig) {
    const g = einheiten(kyrillischeDoppelgaenger(String(gegeben).toLowerCase())), r = einheiten(richtig);
    let p = 0;
    while (p < g.length && p < r.length && g[p].k === r[p].k) p++;
    let s = 0;
    while (s < g.length - p && s < r.length - p && g[g.length - 1 - s].k === r[r.length - 1 - s].k) s++;
    if (p + s === 0 || p + s < r.length / 3 || p + s >= r.length) return null;
    const text = function (teil) { return teil.map(function (e) { return e.roh; }).join(""); };
    return { vor: text(r.slice(0, p)), mitte: text(r.slice(p, r.length - s)), nach: text(r.slice(r.length - s)) };
  }
  // Die richtige Antwort, die der Eingabe am nächsten kommt (meiste gleiche Zeichen am Anfang und Ende)
  function naechsteLoesung(a, gegeben) {
    let beste = a.antworten[0], wert = -1;
    a.antworten.forEach(function (x) {
      const d = abweichung(gegeben, x);
      const w = d ? d.vor.length + d.nach.length : 0;
      if (w > wert) { wert = w; beste = x; }
    });
    return beste;
  }

  function mische(liste, zufall) {
    const z = zufall || Math.random;
    const a = liste.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(z() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function mischeOptionen(aufgabe, zufall) {
    const reihenfolge = mische(aufgabe.optionen.map(function (_, i) { return i; }), zufall);
    return Object.assign({}, aufgabe, {
      optionen: reihenfolge.map(function (i) { return aufgabe.optionen[i]; }),
      richtig: reihenfolge.indexOf(aufgabe.richtig)
    });
  }

  // Teile durcheinanderbringen, aber nie schon in richtiger Reihenfolge anbieten
  function mischeTeile(aufgabe, zufall) {
    let gemischt = mische(aufgabe.teile, zufall);
    for (let versuch = 0; versuch < 10 && aufgabe.teile.length > 1 &&
         gemischt.join("\u0000") === aufgabe.teile.join("\u0000"); versuch++) {
      gemischt = mische(aufgabe.teile, zufall);
    }
    if (aufgabe.teile.length > 1 && gemischt.join("\u0000") === aufgabe.teile.join("\u0000")) {
      gemischt = aufgabe.teile.slice(1).concat(aufgabe.teile[0]);
    }
    return Object.assign({}, aufgabe, { gemischt: gemischt });
  }

  function bereiteAufgabe(a, zufall) {
    if (a.typ === "mc") return mischeOptionen(a, zufall);
    if (a.typ === "reihenfolge") return mischeTeile(a, zufall);
    return a;
  }

  // Aufgaben einer Runde: art = "abschnitt" (mit Index), "festigung" oder "wiederholung"
  function aufgabenPool(lektion, art, index) {
    const abschnitte = lektion.abschnitte || [];
    if (art === "abschnitt") return (abschnitte[index] || {}).aufgaben || [];
    if (art === "wiederholung") return lektion.wiederholung || [];
    const alle = [];
    abschnitte.forEach(function (ab) { alle.push.apply(alle, ab.aufgaben || []); });
    return alle.concat((lektion.festigung || {}).aufgaben || []);
  }

  function rundenGroesse(lektion, art, pool) {
    const n = art === "festigung" ? ((lektion.festigung || {}).runde || 12) : pool.length;
    return Math.min(n, pool.length);
  }

  function bereiteRunde(lektion, art, index, zufall) {
    const pool = aufgabenPool(lektion, art, index);
    return mische(pool, zufall).slice(0, rundenGroesse(lektion, art, pool)).map(function (a) {
      return bereiteAufgabe(a, zufall);
    });
  }

  function richtigeAntwort(a) {
    if (a.typ === "mc") return a.optionen[a.richtig];
    if (a.typ === "frei") return a.muster[0];
    if (a.typ === "reihenfolge") return reihenfolgeLoesungen(a)[0];
    if (a.typ === "luecken" || a.typ === "raster") return felderText(a, felderVon(a).map(function (f) { return f[0]; }));
    return a.antworten[0];
  }

  // Lehrplan-Einträge mit Inhalt verbinden. status: "fertig" oder "geplant".
  function verbindeLehrplan(lehrplan, inhalte) {
    const nachId = {};
    (inhalte || []).forEach(function (l) { nachId[String(l.id)] = l; });
    return ((lehrplan || {}).lektionen || []).map(function (e, pos) {
      const inhalt = nachId[e.id] || null;
      return Object.assign({}, e, {
        position: pos,
        inhalt: inhalt,
        status: inhalt && e.status !== "geplant" ? "fertig" : "geplant"
      });
    });
  }

  function anzeigeName(eintrag) {
    return eintrag.id.charAt(0) === "D" ? "Dialog " + eintrag.id.slice(1) : "Lektion " + eintrag.id;
  }

  // Text, der eine Aufgabe neben der Frage kennzeichnet (für Fehlerliste und Zuordnung)
  function kennText(a) {
    if (a.wort || a.satz) return a.wort || a.satz;
    if (a.text) return a.text.replace(/\{\d+\}/g, "___");
    if (a.zeilen) return a.zeilen.map(function (z) { return typeof z[0] === "string" ? z[0] : "___"; }).join(", ");
    return "";
  }

  function fehlerEintrag(lektionId, aufgabe, gegeben, jetzt) {
    const richtig = richtigeAntwort(aufgabe);
    const vorne = (aufgabe.wort ? aufgabe.wort + "\n" : "") + (aufgabe.satz ? aufgabe.satz + "\n" : "") + (aufgabe.text ? aufgabe.text.replace(/\{\d+\}/g, "___") + "\n" : "") + aufgabe.frage;
    const hinten = richtig + (aufgabe.erklaerung ? "\n\n" + aufgabe.erklaerung : "");
    return {
      lektion: String(lektionId),
      typ: aufgabe.typ,
      frage: aufgabe.frage,
      wort: kennText(aufgabe),
      gegeben: String(gegeben),
      richtig: richtig,
      erklaerung: aufgabe.erklaerung || "",
      vorne: vorne,
      hinten: hinten,
      zeit: (jetzt || new Date()).toISOString()
    };
  }

  function fehlerSchluessel(f) { return f.lektion + "|" + f.wort + "|" + f.frage; }

  // Pro Frage nur der letzte Fehler, damit Anki keine Dubletten bekommt.
  function eindeutigeFehler(liste) {
    const karte = new Map();
    (liste || []).forEach(function (f) { karte.set(fehlerSchluessel(f), f); });
    return Array.from(karte.values());
  }

  // Noch nicht behobene Fehler. Ein Fehler gilt als behoben, wenn er in der
  // Fehler-Runde richtig beantwortet wurde; ein neuer Fehler öffnet ihn wieder.
  function offeneFehler(liste) {
    return eindeutigeFehler(liste).filter(function (f) { return !f.behoben; });
  }

  function markiereBehoben(liste, schluessel) {
    return (liste || []).map(function (f) {
      return fehlerSchluessel(f) === schluessel ? Object.assign({}, f, { behoben: true }) : f;
    });
  }

  // Alle Aufgaben einer Lektion, auch Festigung und Wiederholung
  function alleAufgaben(lektion) {
    return aufgabenPool(lektion, "festigung").concat(lektion.wiederholung || []);
  }

  // Zu einem gespeicherten Fehler die ursprüngliche Aufgabe suchen.
  // Wurde sie geändert oder gelöscht, entsteht eine einfache Eingabe-Aufgabe.
  function aufgabeZuFehler(inhalte, f) {
    const lektion = (inhalte || []).find(function (l) { return String(l.id) === String(f.lektion); });
    const treffer = lektion && alleAufgaben(lektion).find(function (a) {
      return a.typ === f.typ && a.frage === f.frage && kennText(a) === (f.wort || "");
    });
    if (treffer) return treffer;
    return { typ: "input", frage: f.frage, wort: f.wort || undefined, antworten: [f.richtig], erklaerung: f.erklaerung || "" };
  }

  // Fehler-Runde: höchstens max offene Fehler, gemischt, jede Aufgabe weiß,
  // aus welcher Lektion sie stammt und welcher Fehler zu ihr gehört.
  function bereiteFehlerRunde(inhalte, liste, max, zufall) {
    return mische(offeneFehler(liste), zufall).slice(0, max || 12).map(function (f) {
      return Object.assign(bereiteAufgabe(aufgabeZuFehler(inhalte, f), zufall),
        { herkunft: String(f.lektion), fehlerSchluessel: fehlerSchluessel(f) });
    });
  }

  // ---------- Speichermodell (Version 2) ----------
  // stand = { version: 2, lektionen: { id: { erledigt, beste, von, zuletzt } },
  //           tage: ["JJJJ-MM-TT", …] (Tage mit abgeschlossener Runde), laengste, blockGelernt }
  function leererStand() { return { version: 2, lektionen: {}, tage: [], laengste: 0, blockGelernt: 0 }; }

  // Übernimmt den alten Fortschritt (rus.fortschritt: { id: { beste, von, zuletzt } }).
  function migriere(stand, alt) {
    const s = Object.assign(leererStand(), stand || {});
    s.lektionen = Object.assign({}, s.lektionen);
    s.tage = (s.tage || []).slice();
    Object.keys(alt || {}).forEach(function (id) {
      const a = alt[id];
      if (!a || typeof a !== "object") return;
      const l = Object.assign({}, s.lektionen[id]);
      if (a.beste != null && (l.beste == null || a.beste > l.beste)) { l.beste = a.beste; l.von = a.von; }
      if (a.zuletzt) {
        l.zuletzt = l.zuletzt && l.zuletzt > a.zuletzt ? l.zuletzt : a.zuletzt;
        const tag = tagVon(new Date(a.zuletzt));
        if (s.tage.indexOf(tag) < 0) s.tage.push(tag);
      }
      s.lektionen[id] = l;
    });
    s.tage.sort();
    return s;
  }

  // Lokales Datum als JJJJ-MM-TT (nicht UTC, sonst springt der Tag abends um)
  function tagVon(d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function tagPlus(tag, n) {
    const t = tag.split("-").map(Number);
    return tagVon(new Date(t[0], t[1] - 1, t[2] + n));
  }

  // Streak: Tage in Folge bis heute. Ist heute noch nichts geübt, zählt die Serie bis gestern weiter.
  function streak(tage, heute) {
    const menge = new Set(tage || []);
    let tag = menge.has(heute) ? heute : tagPlus(heute, -1);
    let aktuell = 0;
    while (menge.has(tag)) { aktuell++; tag = tagPlus(tag, -1); }
    let laengste = 0, lauf = 0, vorher = null;
    Array.from(menge).sort().forEach(function (t) {
      lauf = vorher && tagPlus(vorher, 1) === t ? lauf + 1 : 1;
      laengste = Math.max(laengste, lauf);
      vorher = t;
    });
    return { aktuell: aktuell, laengste: laengste };
  }

  // Eine abgeschlossene Runde eintragen: Tag merken, bei Festigung den Bestwert.
  function rundeEintragen(stand, lektionId, art, richtige, von, jetzt) {
    const s = migriere(stand, null);
    const tag = tagVon(jetzt);
    if (s.tage.indexOf(tag) < 0) { s.tage.push(tag); s.tage.sort(); }
    s.tage = s.tage.slice(-800);
    s.laengste = Math.max(s.laengste || 0, streak(s.tage, tag).laengste);
    if (lektionId != null && art === "festigung") {
      const l = Object.assign({}, s.lektionen[lektionId]);
      if (l.beste == null || richtige >= l.beste) { l.beste = richtige; l.von = von; }
      l.zuletzt = jetzt.toISOString();
      s.lektionen[lektionId] = l;
    }
    return s;
  }

  function setzeErledigt(stand, lektionId, erledigt, jetzt) {
    const s = migriere(stand, null);
    const l = Object.assign({}, s.lektionen[lektionId]);
    l.erledigt = erledigt ? (jetzt || new Date()).toISOString() : null;
    l.wdh = 0;   // Auffrischungen beginnen nach erneutem Abhaken von vorn
    s.lektionen[lektionId] = l;
    return s;
  }

  function istErledigt(stand, id) { return !!(stand && stand.lektionen && stand.lektionen[id] && stand.lektionen[id].erledigt); }

  // Abschnitt einer Lektion als geübt merken (lektionen[id].geuebt = [Index, …])
  function abschnittGeuebt(stand, id, index) {
    const s = migriere(stand, null);
    const l = Object.assign({}, s.lektionen[id]);
    const g = (l.geuebt || []).slice();
    if (g.indexOf(index) < 0) g.push(index);
    l.geuebt = g.sort(function (a, b) { return a - b; });
    s.lektionen[id] = l;
    return s;
  }

  // ---------- Wiederholung nach Wochen ----------
  // Erledigte Lektionen sind 3, 10 und 30 Tage nach dem Abhaken zur Auffrischung fällig.
  // lektionen[id].wdh = Zahl der erledigten Auffrischungen (fehlt in alten Sicherungen = 0).
  const WDH_TAGE = [3, 10, 30];
  function tageSeit(iso, jetzt) {
    const von = tagVon(new Date(iso)).split("-").map(Number), bis = tagVon(jetzt).split("-").map(Number);
    return Math.round((new Date(bis[0], bis[1] - 1, bis[2]) - new Date(von[0], von[1] - 1, von[2])) / 86400000);
  }
  // Nächster Termin einer Lektion oder null (nicht erledigt oder alle Stufen geschafft)
  function wdhTermin(stand, id) {
    const l = stand && stand.lektionen && stand.lektionen[id];
    if (!l || !l.erledigt || isNaN(new Date(l.erledigt))) return null;
    const stufe = Math.max(0, l.wdh || 0);
    if (stufe >= WDH_TAGE.length) return null;
    return { id: id, stufe: stufe, tag: tagPlus(tagVon(new Date(l.erledigt)), WDH_TAGE[stufe]) };
  }
  // Alle Termine, nach Datum sortiert; faellig: true, wenn der Tag erreicht ist
  function wdhTermine(stand, jetzt) {
    const heuteTag = tagVon(jetzt || new Date());
    return Object.keys((stand && stand.lektionen) || {}).map(function (id) { return wdhTermin(stand, id); })
      .filter(Boolean)
      .map(function (t) { return Object.assign(t, { faellig: t.tag <= heuteTag }); })
      .sort(function (a, b) { return a.tag < b.tag ? -1 : a.tag > b.tag ? 1 : 0; });
  }
  // Nach einer Auffrischung: alle bis heute verpassten Stufen gelten als erledigt (kein Stapel).
  function wdhEintragen(stand, id, jetzt) {
    const s = migriere(stand, null);
    const l = Object.assign({}, s.lektionen[id]);
    if (!l.erledigt) return s;
    const tage = tageSeit(l.erledigt, jetzt);
    const erreicht = WDH_TAGE.filter(function (n) { return n <= tage; }).length;
    l.wdh = Math.min(WDH_TAGE.length, Math.max((l.wdh || 0) + 1, erreicht));
    l.wdhZuletzt = jetzt.toISOString();
    s.lektionen[id] = l;
    return s;
  }
  // Aufgaben der Auffrischung: offene Fehler aus der Lektion zuerst, dann zufällige Aufgaben
  function bereiteWdhRunde(lektion, fehlerListe, anzahl, zufall) {
    const n = anzahl || 6;
    const id = String(lektion.id);
    const fehler = mische(offeneFehler(fehlerListe).filter(function (f) { return String(f.lektion) === id; }), zufall)
      .slice(0, n).map(function (f) {
        return Object.assign({}, aufgabeZuFehler([lektion], f), { fehlerSchluessel: fehlerSchluessel(f) });
      });
    const schon = fehler.map(function (a) { return a.frage + "|" + kennText(a); });
    const rest = mische(aufgabenPool(lektion, "festigung"), zufall).filter(function (a) {
      return schon.indexOf(a.frage + "|" + kennText(a)) < 0;
    });
    return fehler.concat(rest).slice(0, n).map(function (a) {
      return Object.assign(bereiteAufgabe(a, zufall), { herkunft: id, fehlerSchluessel: a.fehlerSchluessel });
    });
  }

  // Geschätztes Niveau: Eine Stufe ist erreicht, wenn mindestens 80 % ihrer Lektionen
  // erledigt sind und die vorige Stufe erreicht ist. status: erreicht, jetzt, offen, leer (keine Lektionen).
  function niveau(niveaus, eintraege, stand) {
    let weiter = true;
    let geschaetzt = null;
    let jetztGesetzt = false;
    const stufen = niveaus.map(function (name) {
      const eigene = eintraege.filter(function (e) { return e.niveau === name; });
      if (!eigene.length) return { name: name, status: "leer", erledigt: 0, gesamt: 0 };
      const erledigt = eigene.filter(function (e) { return istErledigt(stand, e.id); }).length;
      const erreicht = weiter && erledigt / eigene.length >= 0.8;
      if (erreicht) geschaetzt = name; else weiter = false;
      let status = erreicht ? "erreicht" : "offen";
      if (!erreicht && !jetztGesetzt) { status = "jetzt"; jetztGesetzt = true; }
      return { name: name, status: status, erledigt: erledigt, gesamt: eigene.length };
    });
    // Ohne erreichte Stufe ist man am Anfang der ersten Stufe
    return { stufen: stufen, geschaetzt: geschaetzt || niveaus[0], erreicht: !!geschaetzt };
  }

  // Sicherung: alles in einer Datei. Prüft beim Einlesen grob die Form.
  function sicherung(stand, fehler, jetzt, meldungen) {
    return { app: "russisch-arbeitsheft", version: 2, exportiert: (jetzt || new Date()).toISOString(), stand: stand, fehler: fehler || [], meldungen: meldungen || [] };
  }
  function liesSicherung(text) {
    let d;
    try { d = JSON.parse(text); } catch (e) { return { fehler: "Die Datei ist kein gültiges JSON." }; }
    if (!d || d.app !== "russisch-arbeitsheft" || !d.stand || typeof d.stand.lektionen !== "object" || !Array.isArray(d.stand.tage)) {
      return { fehler: "Das ist keine Sicherung dieser App." };
    }
    // meldungen_liste ist null bei alten Sicherungen ohne Meldungen (dann bleiben die vorhandenen stehen)
    const nurObjekte = function (l) { return l.filter(function (x) { return x && typeof x === "object"; }); };
    return { stand: migriere(d.stand, null), fehler_liste: Array.isArray(d.fehler) ? nurObjekte(d.fehler) : [],
      meldungen_liste: Array.isArray(d.meldungen) ? nurObjekte(d.meldungen) : null };
  }

  // ---------- Sicherung zusammenführen (zweites Gerät) ----------
  // Nichts geht verloren: erledigt bleibt erledigt, Bestwerte und Zähler nehmen das Maximum,
  // Übungstage und Listen werden vereinigt. Ein auf einem Gerät zurückgenommenes „erledigt“
  // kommt dabei vom anderen Gerät zurück (lässt sich danach wieder zurücknehmen).
  function spaeter(a, b) { return !a ? b : !b ? a : (a > b ? a : b); }
  function frueher(a, b) { return !a ? b : !b ? a : (a < b ? a : b); }
  function fuehreLektionZusammen(a, b) {
    if (!a) return Object.assign({}, b);
    if (!b) return Object.assign({}, a);
    const l = Object.assign({}, a, b);
    l.erledigt = frueher(a.erledigt, b.erledigt) || null;
    if (a.erledigt && b.erledigt && a.erledigt !== b.erledigt) {
      // Die Auffrischungen zählen ab dem früheren Abhaken; die weiter fortgeschrittene Stufe gewinnt.
      l.wdh = Math.max(a.wdh || 0, b.wdh || 0);
    } else if (a.wdh != null || b.wdh != null) l.wdh = Math.max(a.wdh || 0, b.wdh || 0);
    const qa = a.beste != null && a.von ? a.beste / a.von : -1, qb = b.beste != null && b.von ? b.beste / b.von : -1;
    if (qa >= 0 || qb >= 0) { const x = qa >= qb ? a : b; l.beste = x.beste; l.von = x.von; }
    l.zuletzt = spaeter(a.zuletzt, b.zuletzt);
    l.wdhZuletzt = spaeter(a.wdhZuletzt, b.wdhZuletzt);
    if (a.geuebt || b.geuebt) l.geuebt = Array.from(new Set((a.geuebt || []).concat(b.geuebt || []))).sort(function (x, y) { return x - y; });
    Object.keys(l).forEach(function (k) { if (l[k] === undefined) delete l[k]; });
    return l;
  }
  function fuehreStandZusammen(hier, dort) {
    const a = migriere(hier, null), b = migriere(dort, null);
    const s = Object.assign({}, b, a);
    s.lektionen = {};
    Object.keys(Object.assign({}, a.lektionen, b.lektionen)).forEach(function (id) {
      s.lektionen[id] = fuehreLektionZusammen(a.lektionen[id], b.lektionen[id]);
    });
    s.tage = Array.from(new Set(a.tage.concat(b.tage))).sort().slice(-800);
    s.laengste = Math.max(a.laengste || 0, b.laengste || 0, s.tage.length ? streak(s.tage, s.tage[s.tage.length - 1]).laengste : 0);
    s.blockGelernt = Math.max(a.blockGelernt || 0, b.blockGelernt || 0);
    if (a.schreiben || b.schreiben) {
      s.schreiben = {};
      const sa = a.schreiben || {}, sb = b.schreiben || {};
      Object.keys(Object.assign({}, sa, sb)).forEach(function (k) {
        const x = sa[k] || {}, y = sb[k] || {};
        s.schreiben[k] = { beste: x.beste === "gut" || y.beste === "gut" ? "gut" : (x.beste || y.beste), zuletzt: spaeter(x.zuletzt, y.zuletzt) };
      });
    }
    return s;
  }
  // Listen ohne Doppelte vereinigen, nach Zeit sortiert. Fehler: „behoben“ gilt, wenn es auf einem Gerät behoben ist.
  function fuehreListenZusammen(a, b, schluessel) {
    const karte = new Map();
    (a || []).concat(b || []).forEach(function (x) {
      const k = schluessel(x);
      const alt = karte.get(k);
      karte.set(k, alt ? Object.assign({}, alt, x, (alt.behoben || x.behoben) ? { behoben: true } : {}) : x);
    });
    return Array.from(karte.values()).sort(function (x, y) { return (x.zeit || "") < (y.zeit || "") ? -1 : (x.zeit || "") > (y.zeit || "") ? 1 : 0; });
  }
  function fuehreFehlerZusammen(a, b) {
    return fuehreListenZusammen(a, b, function (f) { return fehlerSchluessel(f) + "|" + (f.zeit || "") + "|" + (f.gegeben || ""); }).slice(-500);
  }
  function fuehreMeldungenZusammen(a, b) {
    return fuehreListenZusammen(a, b, function (m) { return (m.zeit || "") + "|" + m.lektion + "|" + (m.frage || m.titel || ""); }).slice(-300);
  }

  // ---------- Meldungen („Aufgabe vermutlich falsch“), Format siehe design/meldungen.md ----------
  const MELDE_GRUENDE = ["Lösung ist falsch", "Meine Antwort sollte auch gelten", "Erklärung unklar oder falsch",
    "Russisch fehlerhaft (Betonung, Form)", "Sonstiges"];
  function meldungEintrag(daten, grund, kommentar, jetzt) {
    return Object.assign({ zeit: (jetzt || new Date()).toISOString() }, daten, { grund: grund, kommentar: kommentar || "" });
  }
  function meldungenExport(meldungen, jetzt) {
    return { app: "russisch-arbeitsheft", art: "meldungen", version: 1, exportiert: (jetzt || new Date()).toISOString(), meldungen: meldungen || [] };
  }

  // ---------- Anki-Stand (app/daten/anki_stand.json, vom PC geschrieben) ----------
  function ankiBlock(anki, nr) {
    const b = anki && anki.bloecke && anki.bloecke[String(nr)];
    return b && b.gesamt ? b : null;
  }
  // Ein Block gilt als gelernt, wenn ihn der Nutzer abgehakt hat oder in Anki
  // mindestens 80 % seiner Karten gelernt sind. Gezählt wird lückenlos von Block 1 an.
  function gelernteBloecke(stand, anki) {
    const manuell = (stand && stand.blockGelernt) || 0;
    let nr = 0;
    for (;;) {
      const b = ankiBlock(anki, nr + 1);
      if (nr + 1 <= manuell || (b && b.gelernt / b.gesamt >= 0.8)) nr++; else break;
    }
    return nr;
  }
  function vorTagen(iso, jetzt) {
    const d = new Date(iso);
    if (isNaN(d)) return "unbekannt";
    const tage = Math.round((new Date(tagVon(jetzt) + "T00:00:00") - new Date(tagVon(d) + "T00:00:00")) / 86400000);
    return tage <= 0 ? "heute" : tage === 1 ? "gestern" : "vor " + tage + " Tagen";
  }

  const logik = {
    normalisiere: normalisiere, vergleichsform: vergleichsform, pruefe: pruefe, mische: mische,
    mischeOptionen: mischeOptionen, mischeTeile: mischeTeile, aufgabenPool: aufgabenPool,
    bereiteRunde: bereiteRunde, richtigeAntwort: richtigeAntwort, verbindeLehrplan: verbindeLehrplan,
    anzeigeName: anzeigeName, fehlerEintrag: fehlerEintrag, eindeutigeFehler: eindeutigeFehler,
    fehlerSchluessel: fehlerSchluessel, offeneFehler: offeneFehler, markiereBehoben: markiereBehoben,
    aufgabeZuFehler: aufgabeZuFehler, bereiteFehlerRunde: bereiteFehlerRunde,
    leererStand: leererStand, migriere: migriere, tagVon: tagVon, tagPlus: tagPlus, streak: streak,
    rundeEintragen: rundeEintragen, setzeErledigt: setzeErledigt, istErledigt: istErledigt,
    niveau: niveau, sicherung: sicherung, liesSicherung: liesSicherung,
    ankiBlock: ankiBlock, gelernteBloecke: gelernteBloecke, vorTagen: vorTagen,
    falscheTastatur: falscheTastatur, felderVon: felderVon, pruefeFelder: pruefeFelder, felderText: felderText, weitereLoesungen: weitereLoesungen, abweichung: abweichung, naechsteLoesung: naechsteLoesung,
    fuehreStandZusammen: fuehreStandZusammen, fuehreFehlerZusammen: fuehreFehlerZusammen, fuehreMeldungenZusammen: fuehreMeldungenZusammen,
    MELDE_GRUENDE: MELDE_GRUENDE, meldungEintrag: meldungEintrag, meldungenExport: meldungenExport,
    abschnittGeuebt: abschnittGeuebt, WDH_TAGE: WDH_TAGE, wdhTermin: wdhTermin, wdhTermine: wdhTermine, wdhEintragen: wdhEintragen, bereiteWdhRunde: bereiteWdhRunde
  };
  root.RusLogik = logik;
  if (typeof module !== "undefined" && module.exports) module.exports = logik;

  if (typeof document === "undefined") return;

  // ======================================================================
  // Teil 2: Oberfläche
  // ======================================================================

  const SCHLUESSEL_FORTSCHRITT = "rus.fortschritt"; // alt (bis 4c), wird nur noch gelesen
  const SCHLUESSEL_STAND = "rus.stand";
  const SCHLUESSEL_FEHLER = "rus.fehler";
  const SCHLUESSEL_MELDUNGEN = "rus.meldungen";

  // Der Browserspeicher kann leer sein oder Fehler werfen (privates Fenster,
  // gelöschte Websitedaten). Die App muss trotzdem laufen.
  function laden(schluessel, vorgabe) {
    try {
      const v = localStorage.getItem(schluessel);
      return v ? JSON.parse(v) : vorgabe;
    } catch (e) { return vorgabe; }
  }
  function speichern(schluessel, wert) {
    try { localStorage.setItem(schluessel, JSON.stringify(wert)); return true; }
    catch (e) { return false; }
  }

  const KYRILLISCH = /[Ѐ-ӿ́]+/g;

  // Kyrillische Teile bekommen lang="ru", damit Vorlesefunktionen des Geräts
  // sie richtig aussprechen.
  function textKnoten(text) {
    const teile = [];
    let ende = 0;
    String(text).replace(KYRILLISCH, function (treffer, pos) {
      if (pos > ende) teile.push(document.createTextNode(text.slice(ende, pos)));
      const s = document.createElement("span");
      s.lang = "ru";
      s.textContent = treffer;
      teile.push(s);
      ende = pos + treffer.length;
      return treffer;
    });
    if (ende < text.length) teile.push(document.createTextNode(text.slice(ende)));
    return teile;
  }

  function el(tag, attrs) {
    const n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      const v = attrs[k];
      if (k === "class") n.className = v;
      else if (k === "html") n.innerHTML = v;
      else if (k.indexOf("on") === 0) n.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) n.setAttribute(k, v);
    });
    Array.prototype.slice.call(arguments, 2).flat().forEach(function (kind) {
      if (kind == null || kind === false) return;
      if (kind.nodeType) n.append(kind);
      else n.append.apply(n, textKnoten(String(kind)));
    });
    return n;
  }

  // ---------- Icons (eigene Linien-Icons, Stärke 1,8, currentColor) ----------
  const ICONS = {
    lernen: '<path d="M3 5.5C5 4.5 8 4.5 12 6c4-1.5 7-1.5 9-.5V19c-2-1-5-1-9 .5-4-1.5-7-1.5-9-.5z"/><path d="M12 6v13.5"/>',
    wiederholen: '<path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12"/><path d="M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/>',
    fortschritt: '<path d="M4 20V4"/><path d="M4 20h16"/><path d="M8 15l4-4 3 3 5-6"/>',
    mehr: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
    flamme: '<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"/>',
    haken: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    pfeil: '<path d="M9 5l7 7-7 7"/>',
    zurueck: '<path d="M15 5l-7 7 7 7"/>',
    schreiben: '<path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/><path d="M14.5 6.5l3 3"/>',
    schloss: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'
  };
  function icon(name, groesse) {
    const g = groesse || 24;
    return el("span", { class: "ico", "aria-hidden": "true", html:
      '<svg viewBox="0 0 24 24" width="' + g + '" height="' + g + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="display:block">' + ICONS[name] + "</svg>" });
  }

  const lehrplan = root.LEHRPLAN || { lektionen: [], module: [] };
  const eintraege = verbindeLehrplan(lehrplan, root.LEKTIONEN);
  const zustand = { ansicht: "lernen", eintrag: null, detail: null, runde: null, meldung: "", anki: null, offeneModule: null };

  // Welcher Reiter leuchtet bei welcher Ansicht
  const REITER = [
    { id: "lernen", text: "Lernen" },
    { id: "schreiben", text: "Schreiben" },
    { id: "wiederholen", text: "Wiederholen" },
    { id: "fortschritt", text: "Fortschritt" },
    { id: "mehr", text: "Mehr" }
  ];
  const REITER_VON = { lernen: "lernen", geplant: "lernen", lektion: "lernen", detail: "lernen", uebung: "lernen", ergebnis: "lernen", wiederholen: "wiederholen", fortschritt: "fortschritt", mehr: "mehr", schreiben: "schreiben" };

  function zeichneNav() {
    const nav = document.getElementById("nav");
    if (!nav) return;
    const inFehlerRunde = zustand.runde && /^(fehler|wochen)$/.test(zustand.runde.art) && /^(uebung|ergebnis)$/.test(zustand.ansicht);
    const aktiv = inFehlerRunde ? "wiederholen" : REITER_VON[zustand.ansicht];
    nav.replaceChildren.apply(nav, [el("div", { class: "marke" }, "Russisch")].concat(
      REITER.map(function (r) {
        return el("button", { "aria-current": String(r.id === aktiv), onclick: function () { gehe(r.id); } },
          icon(r.id), r.text);
      })));
  }

  function gehe(ansicht, daten) {
    zustand.ansicht = ansicht;
    if (daten) Object.assign(zustand, daten);
    zeichne(true);
  }

  function zeichne(nachOben) {
    const app = document.getElementById("app");
    const knoten = ansichten[zustand.ansicht]().flat(Infinity).filter(Boolean);
    app.replaceChildren.apply(app, knoten);
    zeichneNav();
    if (nachOben) {
      window.scrollTo(0, 0);
      // Bildschirmleser: nach einem Seitenwechsel auf die Überschrift springen
      const h1 = app.querySelector("h1");
      if (h1) { h1.setAttribute("tabindex", "-1"); h1.focus({ preventScroll: true }); }
    }
  }

  function oeffne(eintrag) {
    gehe(eintrag.status === "fertig" ? "lektion" : "geplant", { eintrag: eintrag });
  }

  function zurueckKnopf(text, ziel) {
    return el("button", { class: "zurueck", onclick: function () { gehe(ziel); } }, icon("zurueck", 18), text);
  }

  function btn(text, klick, klasse, aus) {
    return el("button", { class: "btn" + (klasse ? " " + klasse : ""), disabled: aus ? "disabled" : false, onclick: klick }, text);
  }

  // ---------- Stand (Fortschritt, Streak, erledigt, Wortblock) ----------
  // Beim ersten Start nach dem Umbau wird rus.fortschritt übernommen (der alte Schlüssel bleibt liegen).
  function ladeStand() {
    const s = laden(SCHLUESSEL_STAND, null);
    if (s && s.version === 2) return migriere(s, null);
    const neu = migriere(null, laden(SCHLUESSEL_FORTSCHRITT, {}));
    speichern(SCHLUESSEL_STAND, neu);
    return neu;
  }
  function speichereStand(s) { return speichern(SCHLUESSEL_STAND, s); }
  function heute() { return tagVon(new Date()); }

  function tageText(n) { return n + (n === 1 ? " Tag" : " Tage"); }
  function blockName(nr) { return "Russisch::Block " + String(nr).padStart(2, "0"); }
  function blockInfo(nr) { return (root.BLOECKE || {})[nr] || { woerter: 0, beispiele: [] }; }
  function blockTitel(nr) {
    const e = eintraege.find(function (x) { return x.block === nr; });
    return e ? e.titel : "";
  }

  function streakPille(stand) {
    const st = streak(stand.tage, heute());
    return el("span", { class: "pille streak", title: "Tage in Folge mit mindestens einer Übungsrunde" },
      icon("flamme", 16), tageText(st.aktuell));
  }
  function niveauPille(stand) {
    return el("span", { class: "pille" }, "Geschätzt: " + niveau(lehrplan.niveaus || [], eintraege, stand).geschaetzt);
  }

  function erledigtKnopf(e) {
    const stand = ladeStand();
    const fertig = istErledigt(stand, e.id);
    return el("div", { class: "knoepfe" },
      btn(fertig ? "Erledigt (zurücknehmen)" : "Als erledigt markieren", function () {
        speichereStand(setzeErledigt(ladeStand(), e.id, !fertig));
        zeichne(false);
      }, fertig ? "klein erledigt-knopf" : "klein"));
  }

  function ankiStandText() {
    return zustand.anki ? "Stand von Anki: " + vorTagen(zustand.anki.erstellt, new Date()) : "";
  }

  // Weicher Hinweis zum Wortstand, nie eine Sperre
  function wortHinweis(e, stand) {
    if (!e.block || e.block <= gelernteBloecke(stand, zustand.anki)) return null;
    const b = ankiBlock(zustand.anki, e.block);
    const info = blockInfo(e.block);
    const k = stand.blockGelernt || 0;
    const text = b
      ? "Für diese Lektion sind " + b.gesamt + " Wörter vorgesehen (Wortblock " + e.block + "), " + b.gelernt +
        " hast du in Anki gelernt (" + ankiStandText().replace("Stand von Anki: ", "Stand: ") + "). Du kannst trotzdem weitermachen."
      : "Die Wörter dieser Lektion sind Wortblock " + e.block + (info.woerter ? " (" + info.woerter + " Wörter, Anki-Deck „" + blockName(e.block) + "“)" : "") +
        ". " + (k ? "Abgehakt hast du bis Block " + k + "." : "Noch kein Block abgehakt.") + " Du kannst trotzdem weitermachen.";
    return el("div", { class: "hinweis" }, el("span", {}, text));
  }

  // ---------- Lernen ----------
  // „Heute“: was neben der nächsten Lektion ansteht (Auffrischung, Fehler, Anki)
  function heuteZeilen(stand) {
    const faellig = wdhTermine(stand, new Date()).filter(function (t) {
      return t.faellig && eintraege.some(function (e) { return e.id === t.id && e.status === "fertig"; });
    }).length;
    const fehler = offeneFehler(laden(SCHLUESSEL_FEHLER, [])).length;
    const zeile = function (text, ziel) {
      return el("button", { class: "heute-zeile", onclick: function () { gehe(ziel); } }, el("span", {}, text), icon("pfeil", 18));
    };
    return el("div", { class: "heute" },
      el("p", { class: "leise klein-text", style: "margin:12px 0 4px" }, "Heute außerdem"),
      faellig ? zeile(faellig + (faellig === 1 ? " Lektion" : " Lektionen") + " zur Auffrischung fällig", "wiederholen") : null,
      fehler ? zeile(fehler + (fehler === 1 ? " offener Fehler" : " offene Fehler") + " zum Wiederholen", "wiederholen") : null,
      el("p", { class: "leise klein-text", style: "margin:4px 0 0" }, "Anki: 10 bis 15 neue Karten und die fälligen Wiederholungen."));
  }

  function ansichtLernen() {
    const stand = ladeStand();
    const fertige = eintraege.filter(function (e) { return e.status === "fertig"; });
    const naechste = fertige.find(function (e) { return !istErledigt(stand, e.id); });
    const k = gelernteBloecke(stand, zustand.anki);
    const blockJetzt = k + 1;
    const info = blockInfo(blockJetzt);
    const ab = ankiBlock(zustand.anki, blockJetzt);
    return [
      el("div", { class: "kopfzeile" },
        el("h1", {}, "Lernen"),
        el("div", { class: "pillen" }, streakPille(stand), niveauPille(stand))),
      naechste ? el("div", { class: "karte" },
        el("h3", {}, "Weiter mit " + anzeigeName(naechste)),
        el("p", { class: "leise" }, naechste.titel),
        btn("Weitermachen", function () { oeffne(naechste); }, "haupt"),
        heuteZeilen(stand))
        : el("div", { class: "karte" },
          el("h3", {}, "Alle fertigen Lektionen sind erledigt"),
          el("p", { class: "leise" }, "Neue Lektionen kommen nach und nach. Bis dahin: Fehler wiederholen oder Wörter in Anki lernen.")),
      info.woerter ? el("details", { class: "karte block-karte" },
        el("summary", {},
          el("span", { class: "zeile-oben", style: "margin-top:0" },
            el("b", {}, "Wortblock " + blockJetzt + " · " + blockTitel(blockJetzt)),
            el("span", { class: "leise" }, ab ? ab.gelernt + " von " + ab.gesamt : info.woerter + " Wörter")),
          ab ? el("span", { class: "balken" }, el("i", { style: "width:" + Math.round(100 * ab.gelernt / ab.gesamt) + "%" })) : null),
        el("p", { class: "leise" }, info.woerter + " Wörter, z. B. " + info.beispiele.slice(0, 3).join(", ") +
          ". In Anki steht er im Deck „" + blockName(blockJetzt) + "“. Ab etwa 80 % gilt er als gelernt" + (zustand.anki ? "." : ", dann hake ihn hier ab.")),
        ab ? el("div", {},
          el("div", { class: "zeile-oben" }, el("span", {}, "In Anki: " + ab.gelernt + " von " + ab.gesamt + " gelernt"), el("span", { class: "leise" }, ab.gesehen + " gesehen")),
          el("p", { class: "leise klein-text" }, ankiStandText() + " · Stand am PC mit tools/anki_stand.py aktualisieren")) : null,
        btn("Block " + blockJetzt + " ist gelernt", function () {
          const s = ladeStand(); s.blockGelernt = blockJetzt; speichereStand(s); zeichne(false);
        })) : null,
      (lehrplan.module || []).map(function (m) {
        const imModul = eintraege.filter(function (e) { return e.modul === m.id; });
        const erl = imModul.filter(function (e) { return istErledigt(stand, e.id); }).length;
        // Zuerst ist nur das Modul mit der nächsten Lektion offen
        if (!zustand.offeneModule) zustand.offeneModule = [naechste ? naechste.modul : m.id];
        const offen = zustand.offeneModule.indexOf(m.id) >= 0;
        return [
          el("button", { class: "modul-kopf", "aria-expanded": String(offen), onclick: function () {
            const o = zustand.offeneModule;
            if (offen) o.splice(o.indexOf(m.id), 1); else o.push(m.id);
            zeichne(false);
          } },
            el("span", { class: "modul-titel" }, el("b", {}, m.titel), el("small", {}, erl + " von " + imModul.length + " erledigt")),
            el("span", { class: "balken" }, el("i", { style: "width:" + Math.round(100 * erl / Math.max(1, imModul.length)) + "%" })),
            el("span", { class: "pfeil" }, icon("pfeil", 20))),
          offen ? el("div", { class: "liste" },
            imModul.map(function (e) {
              const geplant = e.status === "geplant";
              const erledigt = istErledigt(stand, e.id);
              const l = stand.lektionen[e.id] || {};
              const b = ankiBlock(zustand.anki, e.block);
              let zeile = geplant ? "Geplant" : !e.block ? "Ergänzung, Wörter früherer Blöcke" : b ? "Wörter: " + b.gelernt + " von " + b.gesamt + " gelernt" : "Wortblock " + e.block + (e.block <= k ? " gelernt" : "");
              if (erledigt) zeile = "Erledigt" + (l.beste != null ? " · Festigung " + l.beste + " von " + l.von : "");
              return el("button", { class: "lek" + (geplant ? " geplant" : "") + (erledigt ? " erledigt" : ""), onclick: function () { oeffne(e); } },
                el("span", { class: "nr" }, erledigt ? icon("haken", 22) : e.id),
                el("span", { class: "t" }, el("b", {}, e.titel), el("small", {}, zeile)),
                el("span", { class: "pfeil" }, icon("pfeil", 20)));
            })) : null
        ];
      })
    ];
  }

  // ---------- Geplante Lektion ----------
  function ansichtGeplant() {
    const e = zustand.eintrag;
    return [
      zurueckKnopf("Lektionen", "lernen"),
      el("h1", {}, e.titel),
      el("p", { class: "leise" }, anzeigeName(e) + " · Ziel: " + (e.ziel || "")),
      el("div", { class: "karte" },
        el("h3", {}, "Geplant"),
        el("p", {}, "Diese Lektion wird noch gebaut."),
        el("p", { class: "leise klein-text" }, "Niveau (geschätzt): " + e.niveau + " · Wortblock " + e.block + " (Anki-Deck „" + blockName(e.block) + "“)")),
      el("p", { class: "leise klein-text" }, "Kannst du das schon? Dann markiere die Lektion als erledigt, sie zählt dann für das geschätzte Niveau."),
      erledigtKnopf(e)
    ];
  }

  // ---------- Erklärblöcke ----------
  // Tabellenzellen und Merke-Zeilen sind Text; nur <b>…</b> wird als Fettdruck (z. B. Endungen) umgesetzt
  function fett(s) {
    return String(s).split(/<b>(.*?)<\/b>/).map(function (teil, i) { return i % 2 ? el("b", {}, teil) : teil; });
  }

  function zeigeBloecke(bloecke) {
    return (bloecke || []).map(function (b) {
      if (b.typ === "tabelle") {
        return el("div", { class: "tabelle" },
          b.titel ? el("h3", {}, b.titel) : null,
          el("table", {},
            b.kopf ? el("thead", {}, el("tr", {}, b.kopf.map(function (k) { return el("th", {}, fett(k)); }))) : null,
            el("tbody", {}, b.zeilen.map(function (z) {
              return el("tr", {}, z.map(function (c) { return el("td", {}, fett(c)); }));
            }))));
      }
      if (b.typ === "merke") return zeigeMerke(b.zeilen);
      if (b.typ === "lesetext") return zeigeLesetext(b);
      return el("div", { class: "text", html: b.html });
    });
  }

  // Lesetext: Sätze mit einblendbarer Übersetzung, schwierige Wörter (b.woerter) zum Antippen
  function zeigeLesetext(b) {
    const glossar = {};
    Object.keys(b.woerter || {}).forEach(function (w) { glossar[vergleichsform(w)] = b.woerter[w]; });
    return el("div", { class: "lesetext" },
      // Längere Texte: ein Block je Absatz (b.absatz, gleicher titel), Titel und Hinweis nur bei Absatz 1
      b.titel && (b.absatz || 1) === 1 ? el("h3", {}, b.titel) : null,
      (b.absatz || 1) === 1 ? el("p", { class: "leise klein-text" }, "Unterstrichene Wörter antippen für die Bedeutung, „DE“ zeigt die Übersetzung des Satzes.") : null,
      b.absatz ? el("h4", { class: "leise", style: "margin:12px 0 4px" }, "Absatz " + b.absatz) : null,
      (b.saetze || []).map(function (s) {
        const de = el("p", { class: "lese-de", hidden: "" }, s[1]);
        const woerter = s[0].split(/([А-Яа-яЁё\u0301-]+)/).map(function (teil, i) {
          const bedeutung = i % 2 ? glossar[vergleichsform(teil)] : null;
          if (!bedeutung) return teil;
          const hinweis = el("span", { class: "lese-gloss", hidden: "" }, " (" + bedeutung + ")");
          return [el("button", { class: "lese-wort", "aria-expanded": "false", onclick: function () {
            const auf = hinweis.hidden; hinweis.hidden = !auf; this.setAttribute("aria-expanded", String(auf));
          } }, teil), hinweis];
        });
        return el("div", { class: "lese-satz" },
          el("p", { class: "lese-ru" }, woerter.flat()),
          el("button", { class: "lese-de-knopf", "aria-label": "Übersetzung zeigen", onclick: function () { de.hidden = !de.hidden; } }, "DE"),
          de);
      }));
  }

  function zeigeMerke(zeilen) {
    if (!zeilen || !zeilen.length) return null;
    return el("div", { class: "merke" }, el("strong", {}, "Merke"),
      el("ul", {}, zeilen.map(function (z) { return el("li", {}, fett(z)); })));
  }

  function zeigeLinks(links, lektion) {
    if (!links || !links.length) return null;
    return el("div", { class: "links" }, links.map(function (lk) {
      return el("button", { class: "lnk", onclick: function () {
        if (lk.typ === "detail") {
          gehe("detail", { detail: lektion.details[lk.ziel] });
        } else {
          const ziel = eintraege.find(function (e) { return e.id === String(lk.ziel); });
          if (ziel) oeffne(ziel);
        }
      } }, lk.text + " ›");
    }));
  }

  // ---------- Lektion ----------
  // Kleiner Knopf „Melden“, der darunter eine Auswahl mit Grund und Kommentar öffnet
  function meldeKnopf(text, daten) {
    const platz = el("div", { class: "melden" });
    function formular() {
      let grund = null;
      const speichernKnopf = btn("Meldung speichern", function () {
        const liste = laden(SCHLUESSEL_MELDUNGEN, []);
        liste.push(meldungEintrag(daten, grund, kommentar.value.trim()));
        speichern(SCHLUESSEL_MELDUNGEN, liste.slice(-300));
        platz.replaceChildren(el("p", { class: "leise klein-text", role: "status" }, "Gemeldet, danke. Du findest die Meldung unter „Mehr“."));
      }, "klein haupt-klein", true);
      const gruende = el("div", { class: "melden-gruende", role: "group", "aria-label": "Grund" }, MELDE_GRUENDE.map(function (g) {
        return el("button", { class: "melden-grund", "aria-pressed": "false", onclick: function (ev) {
          grund = g;
          Array.prototype.forEach.call(gruende.children, function (k) { k.setAttribute("aria-pressed", String(k === ev.currentTarget)); });
          speichernKnopf.disabled = false;
        } }, g);
      }));
      const kommentar = el("textarea", { class: "melden-text", rows: "2", placeholder: "Kommentar (optional), z. B. was richtig wäre" });
      platz.replaceChildren(
        el("p", { class: "klein-text", style: "margin:8px 0 6px" }, el("b", {}, "Was stimmt hier vermutlich nicht?")),
        gruende, kommentar,
        el("div", { class: "melden-knoepfe" }, speichernKnopf,
          el("button", { class: "melden-link", onclick: function () { platz.replaceChildren(start); } }, "Abbrechen")));
    }
    const start = el("button", { class: "melden-link", onclick: formular }, text);
    platz.append(start);
    return platz;
  }

  // Inhalt der Lektion mit Häkchen für geübte Abschnitte; Tipp springt zum Abschnitt
  function inhaltsUebersicht(e, l) {
    const abschnitte = l.abschnitte || [];
    if (abschnitte.length < 2) return null;
    const geuebt = (ladeStand().lektionen[e.id] || {}).geuebt || [];
    // Eingeklappt, damit die Übersicht am Handy nicht die Erklärung verdrängt
    return el("details", { class: "karte inhalt" },
      el("summary", {}, el("b", {}, "Inhalt"), el("span", { class: "leise klein-text" }, " · " + geuebt.length + " von " + abschnitte.length + " Abschnitten geübt")),
      el("ol", {}, abschnitte.map(function (ab, i) {
        const fertig = geuebt.indexOf(i) >= 0;
        return el("li", {}, el("button", { class: "inhalt-link" + (fertig ? " fertig" : ""), onclick: function () {
          this.closest("details").open = false;
          const ziel = document.getElementById("abschnitt-" + i);
          if (ziel) ziel.scrollIntoView({ behavior: "smooth", block: "start" });
        } }, el("span", { class: "inhalt-haken", "aria-label": fertig ? "geübt" : "noch nicht geübt" }, fertig ? icon("haken", 16) : null), el("span", {}, ab.titel)));
      })));
  }

  function ansichtLektion() {
    const e = zustand.eintrag;
    const l = e.inhalt;
    const festigung = bereiteRunde(l, "festigung").length;
    const wiederholung = (l.wiederholung || []).length;
    return [
      zurueckKnopf("Lektionen", "lernen"),
      el("p", { class: "leise", style: "margin:4px 0 0" }, anzeigeName(e)),
      el("h1", {}, e.titel),
      e.ziel ? el("p", { class: "leise" }, "Ziel: " + e.ziel) : null,
      wortHinweis(e, ladeStand()),
      l.einleitung ? el("div", { class: "text", style: "margin-top:16px", html: l.einleitung }) : null,
      inhaltsUebersicht(e, l),
      (l.abschnitte || []).map(function (ab, i) {
        const n = (ab.aufgaben || []).length;
        const geuebt = ((ladeStand().lektionen[e.id] || {}).geuebt || []).indexOf(i) >= 0;
        return el("section", { class: "abschnitt", id: "abschnitt-" + i },
          el("h2", {}, (i + 1) + ". " + ab.titel, geuebt ? el("span", { class: "geuebt-marke" }, icon("haken", 16), "geübt") : null),
          zeigeBloecke(ab.erklaerung),
          zeigeMerke(ab.merke),
          zeigeLinks(ab.links, l),
          meldeKnopf("Erklärung melden", { art: "erklaerung", lektion: e.id, abschnitt: i + 1, titel: ab.titel }),
          n ? btn("Aufgaben zu diesem Abschnitt (" + n + ")", function () { starteRunde("abschnitt", i); }, "haupt") : null);
      }),
      (festigung || wiederholung) ? el("section", { class: "abschnitt" },
        el("h2", {}, "Festigung und Wiederholung"),
        el("p", { class: "leise" }, "Die Festigungsrunde mischt Aufgaben aus allen Abschnitten."),
        el("div", { class: "knoepfe" },
          festigung ? btn("Festigungsrunde (" + festigung + " Aufgaben)", function () { starteRunde("festigung"); }, "haupt") : null,
          wiederholung ? btn("Wiederholung früherer Lektionen (" + wiederholung + ")", function () { starteRunde("wiederholung"); }) : null)) : null,
      el("section", { class: "abschnitt" }, erledigtKnopf(e))
    ];
  }

  // ---------- Ausführliche Erklärung ----------
  function ansichtDetail() {
    const d = zustand.detail;
    return [
      zurueckKnopf("Zurück zur Lektion", "lektion"),
      el("h1", {}, d.titel),
      el("p", { class: "leise" }, "Ausführliche Erklärung"),
      el("div", { style: "margin-top:16px" }, zeigeBloecke(d.erklaerung)),
      zeigeMerke(d.merke),
      btn("Zurück zur Lektion", function () { gehe("lektion"); }, "haupt")
    ];
  }

  const RUNDEN_NAME = { abschnitt: "Abschnitt", festigung: "Festigungsrunde", wiederholung: "Wiederholung", fehler: "Fehler-Runde", wochen: "Auffrischung" };
  // Fehler-Runde und Auffrischung gehören zum Reiter „Wiederholen“
  function rundenZiel(art) { return art === "fehler" || art === "wochen" ? "wiederholen" : "lektion"; }

  // art: "abschnitt" (mit index), "festigung", "wiederholung", "fehler" oder "wochen" (Auffrischung, zustand.eintrag gesetzt)
  function starteRunde(art, index) {
    const fragen = art === "fehler"
      ? bereiteFehlerRunde(root.LEKTIONEN, laden(SCHLUESSEL_FEHLER, []), 12)
      : art === "wochen"
        ? bereiteWdhRunde(zustand.eintrag.inhalt, laden(SCHLUESSEL_FEHLER, []), 6)
        : bereiteRunde(zustand.eintrag.inhalt, art, index);
    if (!fragen.length) { gehe(rundenZiel(art)); return; }
    zustand.runde = { art: art, abschnitt: index, fragen: fragen, index: 0, richtige: 0, falsche: [] };
    gehe("uebung");
  }

  function rundenTitel(r) {
    if (r.art === "fehler") return RUNDEN_NAME.fehler;
    return anzeigeName(zustand.eintrag) + " · " + (r.art === "abschnitt" ? "Abschnitt " + (r.abschnitt + 1) : RUNDEN_NAME[r.art]);
  }

  // ---------- Übung ----------
  // „Richtig wäre: …“, bei Eingaben mit hervorgehobener Abweichung zur eigenen Antwort
  function zeigeLoesung(a, gegeben) {
    if (a.typ === "luecken" || a.typ === "raster") {
      const werte = Array.isArray(gegeben) ? gegeben : [];
      const ok = pruefeFelder(a, werte);
      const beschriftung = feldBeschriftungen(a);
      return el("div", {}, felderVon(a).map(function (antworten, i) {
        if (ok[i]) return null;
        const loesung = naechsteLoesung({ antworten: antworten }, werte[i] || "");
        const d = abweichung(werte[i] || "", loesung);
        return el("p", {}, beschriftung[i] + ": richtig wäre ", d ? [d.vor, el("mark", { class: "abweichung" }, d.mitte), d.nach] : loesung);
      }));
    }
    if (a.typ !== "input") return el("p", {}, "Richtig wäre: " + richtigeAntwort(a));
    const loesung = naechsteLoesung(a, gegeben);
    const d = abweichung(gegeben, loesung);
    return el("p", {}, "Richtig wäre: ", d ? [d.vor, el("mark", { class: "abweichung" }, d.mitte), d.nach] : loesung);
  }

  // Beschriftung je Feld für die Rückmeldung: „Lücke 2“ bzw. erste Zelle der Rasterzeile
  function feldBeschriftungen(a) {
    if (a.typ === "luecken") return felderVon(a).map(function (_, i) { return "Lücke " + (i + 1); });
    const b = [];
    (a.zeilen || []).forEach(function (z) {
      z.forEach(function (zelle, s) {
        if (Array.isArray(zelle)) b.push((typeof z[0] === "string" && z[0] ? z[0] : "Zeile " + (b.length + 1)) + (a.kopf && a.kopf[s] ? " (" + a.kopf[s] + ")" : ""));
      });
    });
    return b;
  }

  // Eingabefeld für Lücken und Raster
  function feldEingabe(antworten) {
    const laenge = Math.max.apply(null, antworten.map(function (x) { return x.replace(/\u0301/g, "").length; }));
    return el("input", { type: "text", class: "luecke", size: String(Math.max(3, laenge + 1)), autocomplete: "off",
      autocapitalize: "none", autocorrect: "off", spellcheck: "false", enterkeyhint: "next", "aria-label": "Lücke" });
  }

  function ansichtUebung() {
    const e = zustand.eintrag;
    const r = zustand.runde;
    const a = r.fragen[r.index];
    const rueck = el("div");
    let beantwortet = false;

    function beantworte(eingabe, angezeigt) {
      if (beantwortet) return false;
      beantwortet = true;
      const ok = pruefe(a, eingabe);
      if (ok) {
        r.richtige++;
        if (a.fehlerSchluessel) speichern(SCHLUESSEL_FEHLER, markiereBehoben(laden(SCHLUESSEL_FEHLER, []), a.fehlerSchluessel));
      } else {
        // Herkunft: bei Fehler-Runde und Wiederholung die Lektion, aus der die Aufgabe stammt
        const eintrag = fehlerEintrag(a.herkunft || a.lektion || e.id, a, angezeigt);
        r.falsche.push(eintrag);
        const alle = laden(SCHLUESSEL_FEHLER, []);
        alle.push(eintrag);
        speichern(SCHLUESSEL_FEHLER, alle.slice(-500));
      }
      const letzte = r.index === r.fragen.length - 1;
      const weiter = btn(letzte ? "Ergebnis ansehen" : "Weiter", function () {
        if (letzte) beendeRunde(); else { r.index++; zeichne(true); }
      }, "haupt");
      rueck.append(
        el("div", { class: "rueck " + (ok ? "gut" : "schlecht"), role: "status" },
          el("strong", {}, ok ? "Richtig." : "Nicht ganz."),
          ok || a.typ === "frei" ? null : zeigeLoesung(a, Array.isArray(eingabe) ? eingabe : angezeigt),
          weitereLoesungen(a, 3).length ? el("p", { class: "klein-text" }, (ok ? "Auch richtig: " : "Ebenfalls richtig: ") + weitereLoesungen(a, 3).join(" · ")) : null,
          a.erklaerung ? el("p", {}, a.erklaerung) : null),
        meldeKnopf("Aufgabe melden", { art: "aufgabe", lektion: String(a.herkunft || a.lektion || (e && e.id) || ""), runde: r.art,
          typ: a.typ, frage: a.frage, wort: a.wort || "", satz: a.satz || (a.text ? kennText(a) : ""), optionen: a.optionen || null,
          erwartet: richtigeAntwort(a), gegeben: String(angezeigt), richtig: ok }),
        el("div", { class: "knoepfe" }, weiter));
      setTimeout(function () { weiter.focus(); }, 60);
      return ok;
    }

    const bedienung = [];
    if (a.typ === "mc") {
      bedienung.push(el("div", { class: "opts" }, a.optionen.map(function (text, i) {
        const knopf = el("button", { class: "opt", onclick: function () {
          const ok = beantworte(i, text);
          Array.prototype.forEach.call(knopf.parentNode.children, function (k, j) {
            k.disabled = true;
            if (j === a.richtig) k.classList.add("richtig");
          });
          if (!ok) knopf.classList.add("falsch");
        } }, text);
        return knopf;
      })));
    } else if (a.typ === "luecken" || a.typ === "raster") {
      const felder = felderVon(a).map(feldEingabe);
      let flaeche;
      if (a.typ === "luecken") {
        flaeche = el("p", { class: "satz luecken-text" }, String(a.text).split(/(\{\d+\})/).map(function (teil) {
          const m = /^\{(\d+)\}$/.exec(teil);
          return m ? felder[Number(m[1]) - 1] : teil;
        }));
      } else {
        let i = 0;
        flaeche = el("div", { class: "tabelle raster" }, el("table", {},
          a.kopf ? el("thead", {}, el("tr", {}, a.kopf.map(function (k) { return el("th", {}, fett(k)); }))) : null,
          el("tbody", {}, a.zeilen.map(function (z) {
            return el("tr", {}, z.map(function (zelle) { return el("td", {}, Array.isArray(zelle) ? felder[i++] : fett(zelle)); }));
          }))));
      }
      const hinweis = el("p", { class: "leise klein-text", role: "status" });
      const pruefen = btn("Prüfen", abschicken, "haupt");
      function abschicken() {
        if (beantwortet) return;
        const werte = felder.map(function (f) { return f.value.trim(); });
        if (werte.some(function (w) { return !w; })) { hinweis.textContent = "Bitte alle Felder ausfüllen."; return; }
        if (falscheTastatur(a, werte)) {
          hinweis.textContent = "Die Antwort ist russisch. Bitte mit russischer Tastatur schreiben (am iPad: Globus-Taste). Es zählt nicht als Fehler.";
          return;
        }
        hinweis.textContent = "";
        const einzeln = pruefeFelder(a, werte);
        felder.forEach(function (f, i) { f.disabled = true; f.classList.add(einzeln[i] ? "richtig" : "falsch"); });
        pruefen.disabled = true;
        beantworte(werte, felderText(a, werte));
      }
      felder.forEach(function (f, i) {
        f.addEventListener("keydown", function (ev) {
          if (ev.key !== "Enter") return;
          ev.preventDefault();
          if (i < felder.length - 1) felder[i + 1].focus(); else abschicken();
        });
      });
      bedienung.push(flaeche, hinweis, el("div", { class: "knoepfe" }, pruefen));
      setTimeout(function () { if (felder[0]) felder[0].focus(); }, 0);
    } else if (a.typ === "frei") {
      // Freie Antwort: kann nicht automatisch geprüft werden, also Musterantwort zeigen und selbst bewerten
      const feld = el("textarea", { class: "melden-text", rows: "4", autocapitalize: "sentences", autocorrect: "off",
        spellcheck: "false", "aria-label": "Deine Antwort" });
      const hinweis = el("p", { class: "leise klein-text", role: "status" });
      const vergleich = el("div");
      const zeigen = btn("Mit Musterantwort vergleichen", function () {
        if (!feld.value.trim()) { hinweis.textContent = "Schreib zuerst deine eigene Antwort."; feld.focus(); return; }
        hinweis.textContent = "";
        feld.disabled = true;
        zeigen.disabled = true;
        const knoepfe = el("div", { class: "knoepfe" });
        function bewerte(ok) {
          Array.prototype.forEach.call(knoepfe.children, function (k) { k.disabled = true; });
          beantworte(ok, feld.value.trim());
        }
        knoepfe.append(btn("Noch nicht", function () { bewerte(false); }), btn("Passt", function () { bewerte(true); }, "haupt"));
        vergleich.append(
          el("div", { class: "merke" }, el("strong", {}, a.muster.length > 1 ? "Musterantworten" : "Musterantwort"),
            a.muster.map(function (m) { return el("p", { style: "margin:4px 0" }, m); }),
            a.pruefliste ? el("p", { class: "klein-text", style: "margin:8px 0 0" }, "Achte auf: " + a.pruefliste.join(" · ")) : null),
          el("p", { class: "leise klein-text" }, "Deine Antwort muss nicht gleich sein. Passen Inhalt und Grammatik?"),
          knoepfe);
      }, "haupt");
      bedienung.push(feld, hinweis, el("div", { class: "knoepfe" }, zeigen), vergleich);
      setTimeout(function () { feld.focus(); }, 0);
    } else if (a.typ === "reihenfolge") {
      const trenner = a.trenner == null ? " " : a.trenner;
      const gewaehlt = [];
      const zeile = el("div", { class: "antwortzeile", "aria-label": "Deine Reihenfolge" });
      const vorrat = el("div", { class: "teile" });
      const pruefen = btn("Prüfen", function () {
        if (beantwortet) return;
        const text = gewaehlt.map(function (g) { return g.text; });
        const ok = beantworte(text, text.join(trenner));
        Array.prototype.forEach.call(vorrat.children, function (k) { k.disabled = true; });
        zurueck.disabled = true;
        pruefen.disabled = true;
        zeile.classList.add(ok ? "richtig" : "falsch");
      }, "haupt", true);
      const zurueck = btn("Letztes zurück", function () {
        if (beantwortet || !gewaehlt.length) return;
        const g = gewaehlt.pop();
        g.knopf.disabled = false;
        zeichneZeile();
      });
      function zeichneZeile() {
        zeile.textContent = gewaehlt.length ? gewaehlt.map(function (g) { return g.text; }).join(trenner) : "…";
        pruefen.disabled = gewaehlt.length !== a.gemischt.length;
      }
      a.gemischt.forEach(function (text) {
        const knopf = el("button", { class: "teil", onclick: function () {
          if (beantwortet) return;
          knopf.disabled = true;
          gewaehlt.push({ text: text, knopf: knopf });
          zeichneZeile();
        } }, text);
        vorrat.append(knopf);
      });
      zeichneZeile();
      bedienung.push(zeile, vorrat, el("div", { class: "knoepfe", style: "grid-template-columns:1fr 2fr" }, zurueck, pruefen));
    } else {
      const feld = el("input", {
        type: "text", autocomplete: "off", autocapitalize: "none", autocorrect: "off",
        spellcheck: "false", enterkeyhint: "done", "aria-label": "Deine Antwort"
      });
      const pruefen = btn("Prüfen", abschicken, "haupt");
      const tastaturHinweis = el("p", { class: "leise klein-text", role: "status" });
      function abschicken() {
        if (beantwortet || !feld.value.trim()) return;
        if (falscheTastatur(a, feld.value)) {
          tastaturHinweis.textContent = "Die Antwort ist russisch. Bitte mit russischer Tastatur schreiben (am iPad: Globus-Taste). Es zählt nicht als Fehler.";
          feld.focus();
          return;
        }
        tastaturHinweis.textContent = "";
        const ok = beantworte(feld.value, feld.value.trim());
        feld.disabled = true;
        pruefen.disabled = true;
        feld.classList.add(ok ? "richtig" : "falsch");
      }
      // preventDefault: sonst löst derselbe Tastendruck gleich den "Weiter"-Knopf aus
      feld.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter") { ev.preventDefault(); abschicken(); }
      });
      bedienung.push(feld, tastaturHinweis, el("div", { class: "knoepfe" }, pruefen));
      setTimeout(function () { feld.focus(); }, 0);
    }

    const prozent = Math.round((r.index / r.fragen.length) * 100);
    const abbrechen = el("button", { class: "zurueck", onclick: function () {
      const schonGeuebt = r.index > 0 || beantwortet;
      if (schonGeuebt && !window.confirm("Runde abbrechen? Bisher gemerkte Fehler bleiben gespeichert.")) return;
      gehe(rundenZiel(r.art));
    } }, icon("zurueck", 18), "Abbrechen");
    return [
      abbrechen,
      el("p", { class: "leise klein-text", style: "margin:0" }, rundenTitel(r)),
      el("div", { class: "aufgaben-bar", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(r.fragen.length), "aria-valuenow": String(r.index) },
        el("i", { style: "width:" + prozent + "%" })),
      el("p", { class: "leise", style: "margin:0" }, "Aufgabe " + (r.index + 1) + " von " + r.fragen.length),
      el("p", { class: "frage" }, a.frage),
      a.wort ? el("div", { class: "wort" }, a.wort) : null,
      a.satz ? el("p", { class: "satz" }, a.satz) : null,
      bedienung,
      rueck
    ];
  }

  function beendeRunde() {
    const r = zustand.runde;
    const id = r.art === "fehler" ? null : zustand.eintrag.id;
    const jetzt = new Date();
    let s = rundeEintragen(ladeStand(), id, r.art, r.richtige, r.fragen.length, jetzt);
    if (r.art === "wochen") s = wdhEintragen(s, id, jetzt);
    if (r.art === "abschnitt") s = abschnittGeuebt(s, id, r.abschnitt);
    speichereStand(s);
    gehe("ergebnis");
  }

  // ---------- Ergebnis ----------
  function ansichtErgebnis() {
    const r = zustand.runde;
    const quote = r.richtige / r.fragen.length;
    const offen = offeneFehler(laden(SCHLUESSEL_FEHLER, [])).length;
    const urteil = quote === 1 ? "Perfekt." : quote >= 0.75 ? "Gut gemacht." : quote >= 0.5 ? "Ordentlich, eine Wiederholung lohnt sich." : "Noch wackelig, schau dir die Erklärung nochmal an.";
    return [
      el("p", { class: "leise klein-text", style: "margin:0" }, rundenTitel(r)),
      el("h1", {}, "Runde geschafft"),
      el("p", { class: "leise" }, urteil),
      el("div", { class: "zahlen" },
        el("div", { class: "karte" }, el("b", {}, r.richtige + " / " + r.fragen.length), el("span", { class: "leise" }, "richtig")),
        el("div", { class: "karte" }, el("b", {}, String(r.falsche.length)), el("span", { class: "leise" }, "Fehler gemerkt")),
        el("div", { class: "karte" }, el("b", { class: "streak-zahl" }, icon("flamme", 24), String(streak(ladeStand().tage, heute()).aktuell)), el("span", { class: "leise" }, "Tage in Folge"))),
      r.falsche.length ? el("div", { class: "tabelle" },
        el("h3", {}, "Das solltest du wiederholen"),
        el("table", {}, el("tbody", {}, r.falsche.map(function (f) {
          return el("tr", {},
            el("td", {}, (f.wort ? f.wort + ": " : "") + f.frage),
            el("td", {}, f.richtig));
        })))) : null,
      r.art === "wochen" ? el("div", { class: "knoepfe" },
        btn("Zurück zu Wiederholen", function () { gehe("wiederholen"); }, "haupt"),
        offen ? btn("Fehler jetzt wiederholen (" + offen + ")", function () { starteRunde("fehler"); }) : null,
        btn("Zur Lektion", function () { gehe("lektion"); }))
      : el("div", { class: "knoepfe" },
        r.art === "fehler"
          ? (offen ? btn("Weitere Fehler üben (" + offen + " offen)", function () { starteRunde("fehler"); }, "haupt") : null)
          : btn("Nochmal üben", function () { starteRunde(r.art, r.abschnitt); }, "haupt"),
        r.art !== "fehler" && offen ? btn("Fehler jetzt wiederholen (" + offen + ")", function () { starteRunde("fehler"); }) : null,
        r.art === "fehler"
          ? btn("Zurück zu Wiederholen", function () { gehe("wiederholen"); }, offen ? "" : "haupt")
          : btn("Zur Lektion", function () { gehe("lektion"); }),
        btn("Zur Lektionsliste", function () { gehe("lernen"); }))
    ];
  }

  // ---------- Wiederholen (Fehler) ----------
  function exportJson() {
    const fehler = eindeutigeFehler(laden(SCHLUESSEL_FEHLER, []));
    return JSON.stringify({ version: 1, exportiert: new Date().toISOString(), fehler: fehler }, null, 2);
  }

  // Karte „Fällig heute“: Auffrischung erledigter Lektionen nach 3, 10 und 30 Tagen
  function datumKurz(tag) { const t = tag.split("-"); return Number(t[2]) + "." + Number(t[1]) + "."; }
  function karteFaellig() {
    const termine = wdhTermine(ladeStand(), new Date()).filter(function (t) {
      return eintraege.some(function (e) { return e.id === t.id && e.status === "fertig"; });
    });
    const faellig = termine.filter(function (t) { return t.faellig; });
    const naechster = termine.find(function (t) { return !t.faellig; });
    const eintragVon = function (id) { return eintraege.find(function (e) { return e.id === id; }); };
    return el("div", { class: "karte" },
      el("h3", {}, "Fällig heute"),
      faellig.length
        ? el("div", { class: "liste", style: "margin-top:10px" }, faellig.map(function (t) {
          const e = eintragVon(t.id);
          return el("button", { class: "lek", onclick: function () { zustand.eintrag = e; starteRunde("wochen"); } },
            el("span", { class: "nr" }, e.id),
            el("span", { class: "t" }, el("b", {}, e.titel),
              el("small", {}, (t.stufe + 1) + ". Auffrischung · " + WDH_TAGE[t.stufe] + " Tage nach dem Abhaken · 6 Aufgaben")),
            el("span", { class: "pfeil" }, icon("pfeil", 20)));
        }))
        : el("p", { class: "leise" }, termine.length ? "Heute ist nichts fällig." : "Erledigte Lektionen kommen nach 3, 10 und 30 Tagen zur kurzen Auffrischung wieder."),
      naechster ? el("p", { class: "leise klein-text" }, "Als Nächstes: " + anzeigeName(eintragVon(naechster.id)) + " am " + datumKurz(naechster.tag)) : null,
      faellig.length ? el("p", { class: "leise klein-text" }, "Freiwillig: Was du heute nicht schaffst, bleibt einfach stehen.") : null);
  }

  function ansichtWiederholen() {
    const gespeichert = laden(SCHLUESSEL_FEHLER, []);
    const anzahl = eindeutigeFehler(gespeichert).length;
    const offen = offeneFehler(gespeichert);
    const lektionen = Array.from(new Set(offen.map(function (f) { return f.lektion; })));
    const namen = lektionen.map(function (id) {
      const e = eintraege.find(function (x) { return x.id === id; });
      return e ? anzeigeName(e) : "Lektion " + id;
    });
    const platz = el("div");

    function zeigeTextfeld(json) {
      platz.replaceChildren(
        el("p", { class: "leise klein-text" }, "Text lang antippen, alles auswählen und kopieren:"),
        el("textarea", { readonly: "readonly", rows: "10" }, json));
    }
    function melde(text) { zustand.meldung = text; meldungBox.textContent = text; }
    const meldungBox = el("p", { class: "leise klein-text", role: "status" }, zustand.meldung);

    function alsDatei() {
      try {
        const blob = new Blob([exportJson()], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const link = el("a", { href: url, download: "fehler.json" });
        document.body.append(link);
        link.click();
        link.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
        melde("Datei fehler.json wurde angeboten. Wenn nichts passiert, nimm „Kopieren“.");
      } catch (e) {
        zeigeTextfeld(exportJson());
      }
    }
    function kopieren() {
      const json = exportJson();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(json).then(
          function () { melde("In die Zwischenablage kopiert."); },
          function () { zeigeTextfeld(json); });
      } else {
        zeigeTextfeld(json);
      }
    }
    function leeren() {
      if (!window.confirm("Fehlerliste wirklich leeren? Das geht nicht rückgängig.")) return;
      speichern(SCHLUESSEL_FEHLER, []);
      gehe("wiederholen", { meldung: "Fehlerliste geleert." });
    }

    return [
      el("h1", { style: "margin-bottom:16px" }, "Wiederholen"),
      karteFaellig(),
      el("div", { class: "karte" },
        el("h3", {}, "Deine Fehler"),
        el("p", { class: "leise" }, offen.length === 0
          ? (anzahl === 0 ? "Noch keine Fehler gesammelt." : "Alle Fehler sind behoben. Gut gemacht.")
          : offen.length + (offen.length === 1 ? " Aufgabe wartet" : " Aufgaben warten") + ", aus " + namen.join(", ") + "."),
        el("p", { class: "leise klein-text" }, "Eine Runde hat bis zu 12 Aufgaben. Richtig beantwortete Fehler verschwinden aus der Runde, für den Anki-Export bleiben sie gespeichert."),
        btn("Fehler-Runde starten", function () { starteRunde("fehler"); }, "haupt", offen.length === 0)),
      el("div", { class: "karte" },
        el("h3", {}, "Als Anki-Karten speichern"),
        el("p", { class: "leise" }, "Exportiert die Fehler als Datei. Am PC kommt sie in den Ordner fehler/, dann legt fehler_zu_anki.py daraus Karten an. Erst nach erfolgreichem Import die Liste leeren."),
        el("div", { class: "knoepfe" },
          btn("Fehler als Datei speichern", alsDatei, "haupt", anzahl === 0),
          btn("Kopieren", kopieren, "", anzahl === 0)),
        meldungBox,
        platz),
      el("div", { class: "knoepfe" }, btn("Fehlerliste leeren", leeren, "klein", anzahl === 0))
    ];
  }

  // ---------- Datei anbieten (Export), mit Textfeld als Rückfall ----------
  function bieteDatei(name, text, melde, platz) {
    try {
      const blob = new Blob([text], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = el("a", { href: url, download: name });
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
      melde("Datei " + name + " wurde angeboten. Auf dem iPad: „In Dateien sichern“ wählen.");
    } catch (e) {
      platz.replaceChildren(
        el("p", { class: "leise klein-text" }, "Text lang antippen, alles auswählen und kopieren:"),
        el("textarea", { readonly: "readonly", rows: "8" }, text));
    }
  }

  // ---------- Fortschritt ----------
  const WOCHENTAGE = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];

  function ansichtFortschritt() {
    const stand = ladeStand();
    const nv = niveau(lehrplan.niveaus || [], eintraege, stand);
    const st = streak(stand.tage, heute());
    const laengste = Math.max(st.laengste, stand.laengste || 0);
    const erledigt = eintraege.filter(function (e) { return istErledigt(stand, e.id); }).length;
    const k = gelernteBloecke(stand, zustand.anki);
    const anki = zustand.anki;
    const ankiSumme = anki ? Object.keys(anki.bloecke || {}).reduce(function (s, nr) { return s + (anki.bloecke[nr].gelernt || 0); }, 0) : 0;
    const bloeckeGesamt = Object.keys(root.BLOECKE || {}).length || eintraege.length;
    const woerterGelernt = Array.from({ length: k }, function (_, i) { return blockInfo(i + 1).woerter; }).reduce(function (x, y) { return x + y; }, 0);
    // Woche ab Montag
    const jetzt = new Date();
    const montag = tagPlus(heute(), -((jetzt.getDay() + 6) % 7));
    const tage = new Set(stand.tage);
    const ohne = nv.stufen.filter(function (s) { return s.status === "leer"; }).map(function (s) { return s.name; });
    return [
      el("h1", { style: "margin-bottom:16px" }, "Fortschritt"),
      el("div", { class: "karte" },
        el("h3", {}, "Geschätztes Niveau: " + nv.geschaetzt + (nv.erreicht ? "" : " (am Anfang)")),
        el("div", { class: "stufen", role: "list", "aria-label": "Niveauskala" }, nv.stufen.map(function (s) {
          return el("span", { role: "listitem", class: s.status, title: s.gesamt ? s.erledigt + " von " + s.gesamt + " Lektionen erledigt" : "noch keine Lektionen" }, s.name);
        })),
        el("p", { class: "leise klein-text" }, nv.stufen.filter(function (s) { return s.gesamt; }).map(function (s) {
          return s.name + ": " + s.erledigt + " von " + s.gesamt + " erledigt";
        }).join(" · ")),
        el("p", { class: "leise klein-text" }, "Grobe Schätzung aus den als erledigt markierten Lektionen (eine Stufe zählt ab 80 %), kein offizielles Niveau. " +
          (ohne.length ? ohne[0] + " bis " + ohne[ohne.length - 1] + " haben noch keine Lektionen." : ""))),
      el("div", { class: "zahlen" },
        el("div", { class: "karte" }, el("b", { class: "streak-zahl" }, icon("flamme", 24), String(st.aktuell)), el("span", { class: "leise" }, "Tage in Folge")),
        el("div", { class: "karte" }, el("b", {}, String(laengste)), el("span", { class: "leise" }, "längste Serie")),
        el("div", { class: "karte" }, el("b", {}, erledigt + " / " + eintraege.length), el("span", { class: "leise" }, "Lektionen erledigt")),
        anki ? el("div", { class: "karte" }, el("b", {}, String(ankiSumme)), el("span", { class: "leise" }, "Wörter in Anki gelernt")) : null),
      el("div", { class: "karte" },
        el("h3", {}, "Diese Woche"),
        el("div", { class: "woche" }, WOCHENTAGE.map(function (name, i) {
          const tag = tagPlus(montag, i);
          return el("span", { class: (tage.has(tag) ? "an" : "") + (tag === heute() ? " heute" : ""), title: tag }, name);
        })),
        el("p", { class: "leise klein-text" }, "Ein Tag zählt, sobald du eine Übungsrunde abgeschlossen hast. Eine Lücke ist kein Problem, es geht einfach neu los.")),
      el("div", { class: "karte" },
        el("h3", {}, "Wortblöcke"),
        el("div", { class: "zeile-oben" }, el("span", {}, "Gelernt: " + k + " von " + bloeckeGesamt + " Blöcken"), el("span", { class: "leise" }, "etwa " + woerterGelernt + " Wörter")),
        el("div", { class: "balken" }, el("i", { style: "width:" + Math.round(100 * k / bloeckeGesamt) + "%" })),
        // Einzelne Blöcke: die gelernten und die nächsten zwei
        anki ? Array.from({ length: Math.min(bloeckeGesamt, k + 2) }, function (_, i) { return i + 1; }).map(function (nr) {
          const b = ankiBlock(anki, nr);
          if (!b) return null;
          return el("div", { style: "margin-top:12px" },
            el("div", { class: "zeile-oben" }, el("span", {}, "Block " + nr + " · " + blockTitel(nr)), el("span", { class: "leise" }, b.gelernt + " / " + b.gesamt)),
            el("div", { class: "balken" }, el("i", { style: "width:" + Math.round(100 * b.gelernt / b.gesamt) + "%" })));
        }) : null,
        el("p", { class: "leise klein-text" }, anki
          ? ankiStandText() + " (Karte gelernt ab " + anki.min_ivl + " Tagen Intervall). Von Hand abgehakte Blöcke zählen auch."
          : "Stand: von dir in der App abgehakt. Für die Zahlen aus Anki am PC tools/anki_stand.py ausführen und die App neu veröffentlichen."))
    ];
  }

  // ---------- Mehr ----------
  // Karte „Gemeldete Aufgaben“ unter „Mehr“
  function karteMeldungen() {
    const liste = laden(SCHLUESSEL_MELDUNGEN, []);
    const box = el("p", { class: "leise klein-text", role: "status" });
    const platz = el("div");
    const melde = function (text) { box.textContent = text; };
    const json = function () { return JSON.stringify(meldungenExport(laden(SCHLUESSEL_MELDUNGEN, [])), null, 2); };
    const name = function (id) { const x = eintraege.find(function (e) { return e.id === id; }); return x ? anzeigeName(x) : "Lektion " + id; };
    function kopieren() {
      const text = json();
      const textfeld = function () { platz.replaceChildren(el("p", { class: "leise klein-text" }, "Text lang antippen, alles auswählen und kopieren:"), el("textarea", { readonly: "readonly", rows: "8" }, text)); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { melde("In die Zwischenablage kopiert."); }, textfeld);
      else textfeld();
    }
    return el("div", { class: "karte" },
      el("h3", {}, "Gemeldete Aufgaben"),
      el("p", { class: "leise" }, liste.length
        ? liste.length + (liste.length === 1 ? " Meldung" : " Meldungen") + ". Am PC die Datei melden.json in den Ordner meldungen/ legen und Claude sagen: „Lies die Meldungen.“ Claude schlägt dann Korrekturen vor."
        : "Noch nichts gemeldet. Nach jeder Antwort und unter jeder Erklärung gibt es „Melden“, wenn dir etwas falsch vorkommt."),
      liste.length ? el("ul", { class: "melde-liste" }, liste.slice(-3).reverse().map(function (m) {
        return el("li", {}, el("b", {}, name(m.lektion) + ": "), (m.art === "erklaerung" ? "Erklärung „" + m.titel + "“" : (m.wort || m.satz ? (m.wort || m.satz) + " · " : "") + m.frage) + " – " + m.grund);
      })) : null,
      el("div", { class: "knoepfe" },
        btn("Als Datei speichern", function () { bieteDatei("melden.json", json(), melde, platz); }, "haupt", !liste.length),
        btn("Kopieren", kopieren, "", !liste.length)),
      box, platz,
      liste.length ? el("div", { class: "knoepfe" }, btn("Meldungen leeren", function () {
        if (!window.confirm("Alle " + liste.length + " Meldungen löschen? Erst leeren, wenn sie am PC angekommen sind.")) return;
        speichern(SCHLUESSEL_MELDUNGEN, []);
        zeichne(false);
      }, "klein")) : null);
  }

  function ansichtMehr() {
    const stand = ladeStand();
    const k = stand.blockGelernt || 0;
    const platz = el("div");
    const meldungBox = el("p", { class: "leise klein-text", role: "status" }, zustand.meldung);
    function melde(text) { zustand.meldung = text; meldungBox.textContent = text; }

    function setzeBlock(n) {
      const s = ladeStand(); s.blockGelernt = Math.max(0, Math.min(n, Object.keys(root.BLOECKE || {}).length || 99));
      speichereStand(s); zustand.meldung = ""; zeichne(false);
    }
    function exportieren() {
      const text = JSON.stringify(sicherung(ladeStand(), laden(SCHLUESSEL_FEHLER, []), new Date(), laden(SCHLUESSEL_MELDUNGEN, [])), null, 2);
      const name = "russisch-sicherung-" + heute() + ".json";
      // iPad/iPhone: Teilen-Menü (iCloud Drive, AirDrop); sonst Download
      let datei = null;
      try { datei = new File([text], name, { type: "application/json" }); } catch (e) { datei = null; }
      // Nur auf Touch-Geräten (iPad, iPhone); am PC bleibt es beim Download
      if (datei && navigator.maxTouchPoints > 1 && navigator.canShare && navigator.share && navigator.canShare({ files: [datei] })) {
        navigator.share({ files: [datei], title: "Russisch-Sicherung" }).then(function () {
          melde("Sicherung geteilt. Auf dem anderen Gerät: „Sicherung einspielen“, dann „Zusammenführen“.");
        }, function (e) {
          if (e && e.name === "AbortError") melde("Teilen abgebrochen.");
          else bieteDatei(name, text, melde, platz);
        });
      } else bieteDatei(name, text, melde, platz);
    }
    // Nach dem Lesen der Datei: Wahl zwischen Zusammenführen (Standard) und Ersetzen
    function zahlWort(n, eins, mehr) { return n + " " + (n === 1 ? eins : mehr); }
    function einspielenWahl(d) {
      const erl = Object.keys(d.stand.lektionen).filter(function (id) { return d.stand.lektionen[id].erledigt; }).length;
      const fertig = function (text) { gehe("mehr", { meldung: text }); };
      platz.replaceChildren(el("div", { class: "einspielen-wahl" },
        el("p", {}, el("b", {}, "Sicherung gelesen: "), zahlWort(erl, "Lektion", "Lektionen") + " erledigt, " + zahlWort(d.stand.tage.length, "Übungstag", "Übungstage") + ", " +
          zahlWort(d.fehler_liste.length, "Fehlereintrag", "Fehlereinträge") + (d.meldungen_liste ? ", " + zahlWort(d.meldungen_liste.length, "Meldung", "Meldungen") : "") + "."),
        el("div", { class: "knoepfe" },
          btn("Zusammenführen", function () {
            speichereStand(fuehreStandZusammen(ladeStand(), d.stand));
            speichern(SCHLUESSEL_FEHLER, fuehreFehlerZusammen(laden(SCHLUESSEL_FEHLER, []), d.fehler_liste));
            if (d.meldungen_liste) speichern(SCHLUESSEL_MELDUNGEN, fuehreMeldungenZusammen(laden(SCHLUESSEL_MELDUNGEN, []), d.meldungen_liste));
            fertig("Zusammengeführt. Der Stand beider Geräte ist jetzt hier.");
          }, "haupt"),
          btn("Ersetzen", function () {
            if (!window.confirm("Den jetzigen Stand auf diesem Gerät komplett durch die Sicherung ersetzen?")) return;
            speichereStand(d.stand);
            speichern(SCHLUESSEL_FEHLER, d.fehler_liste);
            if (d.meldungen_liste) speichern(SCHLUESSEL_MELDUNGEN, d.meldungen_liste);
            fertig("Sicherung eingespielt, der vorige Stand ist ersetzt.");
          }),
          btn("Abbrechen", function () { platz.replaceChildren(); }, "klein")),
        el("p", { class: "leise klein-text" }, "Zusammenführen behält alles von beiden Geräten: erledigte Lektionen, Bestwerte, Übungstage, Fehler und Meldungen. Ersetzen übernimmt nur die Datei.")));
    }
    const dateiFeld = el("input", { type: "file", accept: ".json,application/json", hidden: "hidden", onchange: function () {
      const datei = dateiFeld.files && dateiFeld.files[0];
      if (!datei) return;
      const leser = new FileReader();
      leser.onload = function () {
        const d = liesSicherung(String(leser.result));
        dateiFeld.value = "";
        if (d.fehler) { melde(d.fehler); return; }
        melde("");
        einspielenWahl(d);
      };
      leser.onerror = function () { melde("Die Datei ließ sich nicht lesen."); };
      leser.readAsText(datei);
    } });

    const zeile = function (text, rechts) { return el("div", { class: "zeile" }, el("span", {}, text), rechts); };
    return [
      el("h1", { style: "margin-bottom:16px" }, "Mehr"),
      el("div", { class: "karte" },
        el("h3", {}, "Wortblöcke"),
        el("p", { class: "leise" }, k ? "Abgehakt bis Block " + k + " (" + blockTitel(k) + ")." : "Noch kein Block abgehakt."),
        el("div", { class: "knoepfe", style: "grid-template-columns:1fr 1fr" },
          btn("Letzten Haken zurück", function () { setzeBlock(k - 1); }, "klein", k === 0),
          btn("Block " + (k + 1) + " abhaken", function () { setzeBlock(k + 1); }, "klein", !blockInfo(k + 1).woerter))),
      el("div", { class: "karte" },
        el("h3", {}, "Sicherung"),
        el("p", { class: "leise" }, "Der Browser kann gespeicherte Daten löschen. Sichere ab und zu erledigte Lektionen, Streak, Wortblöcke und Fehler als Datei."),
        el("p", { class: "leise klein-text" }, "Zweites Gerät: hier sichern (iCloud Drive oder AirDrop), dort „Sicherung einspielen“ und „Zusammenführen“ wählen. So geht auf keinem Gerät etwas verloren."),
        el("div", { class: "knoepfe" },
          btn("Fortschritt sichern", exportieren, "haupt"),
          btn("Sicherung einspielen", function () { dateiFeld.click(); })),
        dateiFeld, meldungBox, platz),
      karteMeldungen(),
      el("div", { class: "karte" },
        zeile("Darstellung", el("span", { class: "leise" }, "automatisch hell/dunkel")))
    ];
  }

  // ---------- Schreiben (Add-on in schreiben.js) ----------
  function ansichtSchreiben() {
    if (!root.RusSchreiben) return [el("h1", {}, "Schreiben"), el("p", {}, "Die Schreibseite ließ sich nicht laden.")];
    return root.RusSchreiben.ansicht({ el: el, btn: btn, icon: icon, ladeStand: ladeStand, speichereStand: speichereStand,
      neuZeichnen: function (nachOben) { zeichne(!!nachOben); },
      tagEintragen: function () { speichereStand(rundeEintragen(ladeStand(), null, "schreiben", 0, 0, new Date())); } });
  }

  const ansichten = {
    lernen: ansichtLernen, geplant: ansichtGeplant, lektion: ansichtLektion, detail: ansichtDetail,
    uebung: ansichtUebung, ergebnis: ansichtErgebnis, wiederholen: ansichtWiederholen,
    fortschritt: ansichtFortschritt, mehr: ansichtMehr, schreiben: ansichtSchreiben
  };


  // Tastatur (PC, iPad mit Tastatur): Ziffer 1 bis 9 wählt bei Auswahlaufgaben die Antwort
  document.addEventListener("keydown", function (ev) {
    if (zustand.ansicht !== "uebung" || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if (ev.target && /^(INPUT|TEXTAREA)$/.test(ev.target.tagName)) return;
    const n = Number(ev.key);
    if (!n) return;
    const opts = document.querySelectorAll("#app .opt");
    if (opts[n - 1] && !opts[n - 1].disabled) { ev.preventDefault(); opts[n - 1].click(); }
  });

  zeichne(false);

  // Anki-Stand nachladen (fehlt die Datei oder ist man offline, bleibt es beim Abhaken von Hand)
  if (typeof fetch === "function" && /^https?:$/.test(location.protocol)) {
    fetch("daten/anki_stand.json", { cache: "no-cache" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (d && d.bloecke && d.erstellt) { zustand.anki = d; if (zustand.ansicht !== "uebung") zeichne(false); }
      })
      .catch(function () { /* kein Stand vorhanden */ });
  }

  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register("sw.js").catch(function () { /* offline-Betrieb optional */ });
  }
})(typeof window !== "undefined" ? window : globalThis);
