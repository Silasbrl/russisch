// Add-on „Schreiben“ (eigener Reiter): Buchstaben und Wörter auf einer Zeichenfläche schreiben
// (Apple Pencil oder Finger). Die Bewertung ist nur grob: Sie schiebt das Geschriebene auf die
// Vorlage, passt Breite und Höhe an und vergleicht dann, wie viel der Vorlage überdeckt wurde und
// wie viel daneben ging. Lage und Größe spielen keine Rolle. Keine Handschrifterkennung.
// app.js ruft RusSchreiben.ansicht(hilfen) auf;
// hilfen = { el, btn, icon, ladeStand, speichereStand, neuZeichnen, tagEintragen }.
// Fortschritt: stand.schreiben = { "druck:А а": { beste: "gut"|"fast", zuletzt: ISO }, … }
(function (root) {
  "use strict";

  const BUCHSTABEN = ["А а", "Б б", "В в", "Г г", "Д д", "Е е", "Ё ё", "Ж ж", "З з", "И и", "Й й",
    "К к", "Л л", "М м", "Н н", "О о", "П п", "Р р", "С с", "Т т", "У у", "Ф ф", "Х х", "Ц ц",
    "Ч ч", "Ш ш", "Щ щ", "ъ", "ы", "ь", "Э э", "Ю ю", "Я я"];
  // Anzeige mit Betonungszeichen, Vorlage ohne (von Hand schreibt man keine Betonung).
  const WOERTER = [
    "ма́ма", "па́па", "сын", "дочь", "брат", "сестра́", "ба́бушка", "де́душка", "семья́", "тётя", "дя́дя", "муж", "жена́", "де́ти",
    "Приве́т", "Пока́", "Спаси́бо", "Пожа́луйста", "Здра́вствуйте", "да", "нет", "хорошо́",
    "чай", "хлеб", "вода́", "суп", "ры́ба", "мя́со", "молоко́", "сыр", "сок", "плов", "ко́фе", "я́блоко",
    "дом", "ко́мната", "кни́га", "стол", "окно́", "ко́шка", "соба́ка",
    "оди́н", "два", "три", "четы́ре", "пять",
    "друг", "го́род", "Москва́", "Ташке́нт", "у́тро", "ве́чер", "ночь", "рабо́та"];

  const DRUCK = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  const KURSIV = '"Bad Script", cursive';
  const STUFEN = [
    { id: "druck", titel: "Druckschrift", text: "Groß- und Kleinbuchstaben", beispiel: "А ɑ", liste: BUCHSTABEN, schrift: DRUCK },
    { id: "schrift", titel: "Schreibschrift", text: "Die Schrift, in der man in Russland von Hand schreibt", beispiel: "Аа", liste: BUCHSTABEN, schrift: KURSIV },
    { id: "woerter", titel: "Wörter", text: WOERTER.length + " Alltagswörter in Schreibschrift", beispiel: "мама", liste: WOERTER, schrift: KURSIV }
  ];

  const RUNDE = 10;
  const MASSSTAB = 0.5;     // Auflösung der Prüfmasken im Verhältnis zur Fläche
  const WARTEN = 800;       // ms nach dem Absetzen bis zur stillen Prüfung
  const zustand = { modus: "start", stufe: 0, index: 0, ohneVorlage: false, runde: null };

  // Kleine eigene Linien-Icons für die Schreibleiste
  const SYMBOLE = {
    zu: '<path d="M6 6l12 12M18 6L6 18"/>',
    rueck: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
    leer: '<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/>',
    links: '<path d="M15 5l-7 7 7 7"/>',
    rechts: '<path d="M9 5l7 7-7 7"/>'
  };
  function symbol(name) {
    const s = document.createElement("span");
    s.className = "ico"; s.setAttribute("aria-hidden", "true");
    s.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="display:block">' + SYMBOLE[name] + "</svg>";
    return s;
  }
  function symbolKnopf(h, name, titel, klick) {
    return h.el("button", { class: "schreib-symbol", "aria-label": titel, title: titel, onclick: klick }, symbol(name));
  }

  function ohneBetonung(t) { return t.normalize("NFD").replace(/́/g, "").normalize("NFC"); }
  // Von Hand schreibt man das kleine а einstöckig (wie ɑ), nicht wie auf der Tastatur.
  function vorlageText(stufe, t) {
    const v = ohneBetonung(t);
    return stufe.id === "druck" ? v.replace(/а/g, "ɑ") : v;
  }
  function schluessel(stufe, t) { return stufe.id + ":" + t; }

  function bewerte(ueberdeckung, genauigkeit) {
    if (ueberdeckung >= 0.7 && genauigkeit >= 0.75) return "gut";
    if (ueberdeckung >= 0.5 && genauigkeit >= 0.55) return "fast";
    return "nochmal";
  }

  function mische(liste) {
    const a = liste.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function speichereErgebnis(h, stufe, text, urteil) {
    if (urteil === "nochmal") return;
    const st = h.ladeStand();
    st.schreiben = Object.assign({}, st.schreiben);
    const k = schluessel(stufe, text), alt = st.schreiben[k] || {};
    st.schreiben[k] = { beste: alt.beste === "gut" || urteil === "gut" ? "gut" : "fast", zuletzt: new Date().toISOString() };
    h.speichereStand(st);
  }

  // ======================================================================
  // Zeichenfläche (Heftblatt) mit Prüfung. beiGut() wird nach einem „gut“ aufgerufen.
  // Gibt { knoten, rueckgaengig, loeschen, pruefen } zurück.
  // ======================================================================
  function zeichenflaeche(h, stufe, text, beiGut) {
    const el = h.el;
    const flaeche = el("canvas", { class: "schreib-flaeche", "aria-label": "Zeichenfläche: " + text + " schreiben" });
    const meldung = el("div", { class: "schreib-meldung", role: "status", hidden: "hidden" });
    const huelle = el("div", { class: "schreib-blatt" }, flaeche, meldung);
    const striche = [];   // [{ punkte: [{x,y} normiert 0..1] }]
    let breite = 0, hoehe = 0, mass = null, stiftGesehen = false, aktiv = null, uhr = null, fertig = false;

    function farben() {
      const s = getComputedStyle(document.documentElement);
      return { text: s.getPropertyValue("--text").trim() || "#17181a", leise: s.getPropertyValue("--leise").trim() || "#888",
        rand: s.getPropertyValue("--rand").trim() || "#ddd", gut: s.getPropertyValue("--gut").trim() || "#1e7a46" };
    }
    function berechne(ctx) {
      const vorlage = vorlageText(stufe, text);
      ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
      let groesse = hoehe * 0.5;
      ctx.font = groesse + "px " + stufe.schrift;
      const w = ctx.measureText(vorlage).width;
      if (w > breite * 0.8) groesse *= breite * 0.8 / w;
      ctx.font = groesse + "px " + stufe.schrift;
      const grund = hoehe * 0.66;
      const hoch = ctx.measureText("Н").actualBoundingBoxAscent || groesse * 0.7;
      const mitte = ctx.measureText("н").actualBoundingBoxAscent || groesse * 0.5;
      return { vorlage: vorlage, groesse: groesse, grund: grund, oben: grund - hoch, mitte: grund - mitte,
        stift: Math.max(5, Math.min(12, groesse * 0.07)) };
    }
    function zeichneVorlage(ctx, m, dicke) {
      ctx.font = m.groesse + "px " + stufe.schrift;
      ctx.textAlign = "center";
      ctx.textBaseline = "alphabetic";
      ctx.fillText(m.vorlage, breite / 2, m.grund);
      if (dicke) { ctx.lineWidth = dicke; ctx.lineJoin = "round"; ctx.strokeText(m.vorlage, breite / 2, m.grund); }
    }
    // abb: optionale Abbildung (Punkt in px → Punkt in px), für die lageunabhängige Prüfung
    function zeichneStrich(ctx, s, dicke, abb) {
      const p = s.punkte.map(function (q) { const r = { x: q.x * breite, y: q.y * hoehe }; return abb ? abb(r) : r; });
      ctx.lineWidth = dicke; ctx.lineCap = "round"; ctx.lineJoin = "round";
      if (p.length === 1) { ctx.beginPath(); ctx.arc(p[0].x, p[0].y, dicke / 2, 0, Math.PI * 2); ctx.fill(); return; }
      ctx.beginPath(); ctx.moveTo(p[0].x, p[0].y);
      for (let i = 1; i < p.length; i++) ctx.lineTo(p[i].x, p[i].y);
      ctx.stroke();
    }
    function allesZeichnen() {
      if (!breite) return;
      const ctx = flaeche.getContext("2d");
      const dpr = window.devicePixelRatio || 1;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, breite, hoehe);
      mass = berechne(ctx);
      const f = farben();
      // Heftlinien über die ganze Breite: Oberlinie, Mittellinie (gestrichelt), Grundlinie
      const y = function (v) { return Math.round(v) + 0.5; };
      const linie = function (v) { ctx.beginPath(); ctx.moveTo(0, v); ctx.lineTo(breite, v); ctx.stroke(); };
      ctx.strokeStyle = f.rand; ctx.lineWidth = 1.5; ctx.setLineDash([]);
      linie(y(mass.oben)); linie(y(mass.grund));
      ctx.setLineDash([6, 6]); linie(y(mass.mitte)); ctx.setLineDash([]);
      if (!zustand.ohneVorlage) {
        ctx.globalAlpha = 0.2; ctx.fillStyle = f.leise; zeichneVorlage(ctx, mass, 0); ctx.globalAlpha = 1;
      }
      const farbe = fertig ? f.gut : f.text;
      ctx.strokeStyle = farbe; ctx.fillStyle = farbe;
      striche.forEach(function (s) { zeichneStrich(ctx, s, mass.stift); });
    }
    function groesseAnpassen() {
      const w = Math.round(flaeche.clientWidth);
      if (!w || w === breite) return;
      breite = w;
      hoehe = Math.round(Math.max(220, Math.min(breite * (stufe.id === "woerter" ? 0.45 : 0.58), 420)));
      const dpr = window.devicePixelRatio || 1;
      flaeche.style.height = hoehe + "px";
      flaeche.width = Math.round(breite * dpr);
      flaeche.height = Math.round(hoehe * dpr);
      allesZeichnen();
    }

    // ---------- Grobe Prüfung, unabhängig von Lage und Größe ----------
    function maske(zeichner) {
      const w = Math.max(1, Math.round(breite * MASSSTAB)), hh = Math.max(1, Math.round(hoehe * MASSSTAB));
      const c = document.createElement("canvas");
      c.width = w; c.height = hh;
      const ctx = c.getContext("2d");
      ctx.scale(MASSSTAB, MASSSTAB);
      ctx.fillStyle = "#000"; ctx.strokeStyle = "#000";
      zeichner(ctx);
      return { d: ctx.getImageData(0, 0, w, hh).data, w: w };
    }
    function messen() {
      const V = maske(function (c) { zeichneVorlage(c, mass, 0); });
      // Umriss der Vorlage aus der Maske
      let vx0 = Infinity, vy0 = Infinity, vx1 = -Infinity, vy1 = -Infinity;
      for (let i = 3, n = 0; i < V.d.length; i += 4, n++) {
        if (V.d[i] > 60) { const x = n % V.w, yy = Math.floor(n / V.w); if (x < vx0) vx0 = x; if (x > vx1) vx1 = x; if (yy < vy0) vy0 = yy; if (yy > vy1) vy1 = yy; }
      }
      vx0 /= MASSSTAB; vx1 /= MASSSTAB; vy0 /= MASSSTAB; vy1 /= MASSSTAB;
      // Umriss des Geschriebenen (Strichmitten)
      let ux0 = Infinity, uy0 = Infinity, ux1 = -Infinity, uy1 = -Infinity;
      striche.forEach(function (s) { s.punkte.forEach(function (q) {
        const x = q.x * breite, yy = q.y * hoehe;
        if (x < ux0) ux0 = x; if (x > ux1) ux1 = x; if (yy < uy0) uy0 = yy; if (yy > uy1) uy1 = yy;
      }); });
      // Vorlage-Umriss ebenfalls auf Strichmitten beziehen (halbe Strichdicke abziehen)
      const halb = mass.groesse * 0.04;
      const vw = Math.max(1, vx1 - vx0 - 2 * halb), vh = Math.max(1, vy1 - vy0 - 2 * halb);
      const uw = Math.max(1, ux1 - ux0), uh = Math.max(1, uy1 - uy0);
      // Breite und Höhe getrennt anpassen, Verzerrung aber höchstens 1,6-fach
      let sx = vw / uw, sy = vh / uh;
      if (uw < vw * 0.08) sx = sy;            // fast nur senkrechte Striche
      if (uh < vh * 0.08) sy = sx;            // fast nur waagerechte Striche
      const mittel = Math.sqrt(sx * sy), verzerr = Math.max(1 / 1.6, Math.min(1.6, Math.sqrt(sx / sy)));
      sx = Math.max(0.2, Math.min(5, mittel * verzerr)); sy = Math.max(0.2, Math.min(5, mittel / verzerr));
      const ucx = (ux0 + ux1) / 2, ucy = (uy0 + uy1) / 2, vcx = (vx0 + vx1) / 2, vcy = (vy0 + vy1) / 2;
      const abb = function (p) { return { x: (p.x - ucx) * sx + vcx, y: (p.y - ucy) * sy + vcy }; };
      // Spielraum: etwa so groß wie die Strichdicke der Vorlage
      const t = Math.max(4, mass.groesse * 0.035);
      const Vbreit = maske(function (c) { zeichneVorlage(c, mass, 2 * t + mass.stift); });
      const S = maske(function (c) { striche.forEach(function (s) { zeichneStrich(c, s, mass.stift, abb); }); });
      const Sbreit = maske(function (c) { striche.forEach(function (s) { zeichneStrich(c, s, mass.stift + 2 * t, abb); }); });
      let v = 0, vGetroffen = 0, s = 0, sDrauf = 0;
      for (let i = 3; i < V.d.length; i += 4) {
        if (V.d[i] > 60) { v++; if (Sbreit.d[i] > 60) vGetroffen++; }
        if (S.d[i] > 60) { s++; if (Vbreit.d[i] > 60) sDrauf++; }
      }
      const ueber = v ? vGetroffen / v : 0, genau = s ? sDrauf / s : 0;
      return { ueber: ueber, genau: genau, urteil: bewerte(ueber, genau) };
    }
    function melde(art, text) {
      meldung.className = "schreib-meldung " + art;
      meldung.textContent = text;
      meldung.hidden = false;
    }
    function verstecke() { meldung.hidden = true; }
    function zeigeUrteil(m) {
      meldung.dataset.werte = Math.round(m.ueber * 100) + "/" + Math.round(m.genau * 100);   // für Tests
      melde(m.urteil, { gut: "Gut!", fast: "Fast. Schreib es noch etwas genauer.", nochmal: "Noch nicht. Versuch es noch einmal." }[m.urteil]);
    }
    function pruefen(still) {
      if (fertig) return;
      if (!striche.length) { if (!still) melde("hinweis", "Schreib zuerst etwas auf die Fläche."); return; }
      const m = messen();
      if (m.urteil === "gut") {
        fertig = true;
        zeigeUrteil(m);
        allesZeichnen();
        speichereErgebnis(h, stufe, text, "gut");
        setTimeout(function () { if (flaeche.isConnected) beiGut(); }, 900);
        return;
      }
      if (still) return;   // automatisch nur bei Erfolg melden, sonst in Ruhe weiterschreiben lassen
      zeigeUrteil(m);
      speichereErgebnis(h, stufe, text, m.urteil);
    }

    // ---------- Stift und Finger ----------
    function punkt(e) {
      const r = flaeche.getBoundingClientRect();
      return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
    }
    flaeche.addEventListener("pointerdown", function (e) {
      if (fertig) return;
      if (e.pointerType === "pen") stiftGesehen = true;
      // Mit Pencil zählt nur der Stift, der Handballen auf dem Glas wird übergangen.
      if (stiftGesehen && e.pointerType === "touch") return;
      if (aktiv !== null) return;
      e.preventDefault();
      clearTimeout(uhr);
      aktiv = e.pointerId;
      try { flaeche.setPointerCapture(e.pointerId); } catch (x) { /* egal */ }
      striche.push({ punkte: [punkt(e)] });
      verstecke();
      allesZeichnen();
    });
    flaeche.addEventListener("pointermove", function (e) {
      if (e.pointerId !== aktiv) return;
      e.preventDefault();
      const s = striche[striche.length - 1];
      const neu = (e.getCoalescedEvents ? e.getCoalescedEvents() : null) || [];
      (neu.length ? neu : [e]).forEach(function (c) { s.punkte.push(punkt(c)); });
      const ctx = flaeche.getContext("2d");
      const f = farben();
      ctx.strokeStyle = f.text; ctx.fillStyle = f.text;
      const p = s.punkte, n = neu.length || 1;
      zeichneStrich(ctx, { punkte: p.slice(Math.max(0, p.length - n - 1)) }, mass.stift);
    });
    function ende(e) {
      if (e.pointerId !== aktiv) return;
      aktiv = null;
      clearTimeout(uhr);
      uhr = setTimeout(function () { if (flaeche.isConnected && aktiv === null) pruefen(true); }, WARTEN);
    }
    flaeche.addEventListener("pointerup", ende);
    flaeche.addEventListener("pointercancel", ende);

    requestAnimationFrame(groesseAnpassen);
    if (document.fonts && document.fonts.load) {
      document.fonts.load("40px " + stufe.schrift, vorlageText(stufe, text)).then(function () { allesZeichnen(); }, function () {});
    }
    function beimAendern() {
      if (!flaeche.isConnected) { window.removeEventListener("resize", beimAendern); return; }
      groesseAnpassen();
    }
    window.addEventListener("resize", beimAendern);

    return {
      knoten: huelle,
      rueckgaengig: function () { if (fertig) return; striche.pop(); verstecke(); allesZeichnen(); },
      loeschen: function () { if (fertig) return; striche.length = 0; verstecke(); allesZeichnen(); },
      pruefen: function () { pruefen(false); }
    };
  }

  // ======================================================================
  // Bildschirme
  // ======================================================================
  function vorlageWahl(h) {
    const el = h.el;
    const knopf = function (ohne, text) {
      return el("button", { "aria-pressed": String(zustand.ohneVorlage === ohne), onclick: function () {
        zustand.ohneVorlage = ohne; h.neuZeichnen();
      } }, text);
    };
    return el("div", { class: "schreib-umschalter", role: "group", "aria-label": "Vorlage" },
      knopf(false, "Mit Vorlage"), knopf(true, "Ohne Vorlage"));
  }
  function gutZahl(fs, stufe) {
    return stufe.liste.filter(function (t) { return (fs[schluessel(stufe, t)] || {}).beste === "gut"; }).length;
  }
  function neueRunde(st) {
    zustand.runde = { liste: mische(st.liste).slice(0, RUNDE), pos: 0, ergebnisse: [], eingetragen: false };
    zustand.modus = "runde";
  }
  function schriftStil(st) { return "font-family:" + st.schrift.replace(/"/g, "'"); }
  function anzeige(st, t) { return st.id === "woerter" ? vorlageText(st, t) : vorlageText(st, t).replace(" ", ""); }

  // Aufgabe über dem Blatt: Zielzeichen groß in der richtigen Schrift
  function ziel(h, st, text) {
    return h.el("div", { class: "schreib-ziel" },
      h.el("span", { class: "leise" }, "Schreibe"),
      h.el("span", { class: "schreib-zielzeichen", lang: "ru", style: schriftStil(st) }, vorlageText(st, text)),
      st.id === "woerter" && text !== ohneBetonung(text) ? h.el("span", { class: "leise klein-text" }, "(" + text + ")") : null);
  }
  function hinweis(h) {
    return h.el("p", { class: "leise klein-text schreib-fuss" }, zustand.ohneVorlage
      ? "Schreib irgendwo auf das Blatt, Größe und Lage sind egal."
      : "Zieh die blasse Vorlage nach oder schreib daneben, Größe und Lage sind egal.");
  }

  function ansichtStart(h) {
    const el = h.el, fs = h.ladeStand().schreiben || {};
    return [
      el("h1", { style: "margin-bottom:6px" }, "Schreiben"),
      el("p", { class: "leise" }, "Schreib mit dem Apple Pencil oder dem Finger. Wenn du absetzt und es passt, geht es von selbst weiter. " +
        "Geprüft wird nur grob die Form, das ist keine Handschrifterkennung."),
      vorlageWahl(h),
      el("div", { class: "schreib-kacheln" }, STUFEN.map(function (st, i) {
        const g = gutZahl(fs, st);
        return el("div", { class: "schreib-kachel" },
          el("button", { class: "schreib-kachel-haupt", onclick: function () { zustand.stufe = i; neueRunde(st); h.neuZeichnen(true); } },
            el("span", { class: "schreib-beispiel", lang: "ru", style: schriftStil(st) }, st.beispiel),
            el("b", {}, st.titel),
            el("small", {}, st.text),
            el("span", { class: "balken" }, el("i", { style: "width:" + Math.round(100 * g / st.liste.length) + "%" })),
            el("small", {}, g + " von " + st.liste.length + " gut · Runde mit " + RUNDE + " starten")),
          el("button", { class: "schreib-kachel-neben", onclick: function () { zustand.stufe = i; zustand.index = 0; zustand.modus = "einzeln"; h.neuZeichnen(true); } },
            "Einzeln üben"));
      })),
      el("p", { class: "leise klein-text" }, "Betonungszeichen schreibt man von Hand nicht mit. Das kleine а schreibt man von Hand rund (ɑ). " +
        "Schreibschrift-Vorlage: Schrift „Bad Script“ (SIL Open Font License, siehe fonts/OFL.txt), ähnlich der russischen Schulschrift.")
    ];
  }

  function ansichtRunde(h) {
    const el = h.el, st = STUFEN[zustand.stufe], r = zustand.runde;
    const text = r.liste[r.pos];
    const naechste = function (geschafft) {
      if (r.liste[r.pos] !== text) return;   // schon weiter
      r.ergebnisse.push({ text: text, gut: geschafft });
      r.pos++;
      zustand.modus = r.pos >= r.liste.length ? "ergebnis" : "runde";
      h.neuZeichnen(zustand.modus === "ergebnis");
    };
    const f = zeichenflaeche(h, st, text, function () { naechste(true); });
    return [
      el("div", { class: "schreib-leiste" },
        symbolKnopf(h, "zu", "Runde beenden", function () { zustand.modus = "start"; h.neuZeichnen(true); }),
        el("div", { class: "schreib-punkte", role: "img", "aria-label": (r.pos + 1) + " von " + r.liste.length },
          r.liste.map(function (_, i) {
            const e = r.ergebnisse[i];
            return el("i", { class: i === r.pos ? "jetzt" : e ? (e.gut ? "gut" : "weg") : "" });
          })),
        symbolKnopf(h, "rueck", "Rückgängig", f.rueckgaengig),
        symbolKnopf(h, "leer", "Löschen", f.loeschen)),
      ziel(h, st, text),
      f.knoten,
      el("div", { class: "schreib-unten" },
        h.btn("Überspringen", function () { naechste(false); }, "klein"),
        vorlageWahl(h),
        h.btn("Prüfen", f.pruefen, "klein haupt-klein")),
      hinweis(h)
    ];
  }

  function ansichtErgebnis(h) {
    const el = h.el, st = STUFEN[zustand.stufe], r = zustand.runde;
    if (!r.eingetragen) { r.eingetragen = true; h.tagEintragen(); }
    const gut = r.ergebnisse.filter(function (e) { return e.gut; }).length;
    return [
      el("h1", { style: "margin-bottom:6px" }, "Runde geschafft"),
      el("div", { class: "karte" },
        el("h2", {}, gut + " von " + r.ergebnisse.length + " gut geschrieben"),
        el("p", { class: "leise" }, st.titel + ". Die Runde zählt als Übungstag für deine Serie. Grün: gut geschrieben, grau: übersprungen."),
        el("div", { class: "schreib-wahl" }, r.ergebnisse.map(function (e) {
          return el("span", { class: "schreib-marke" + (e.gut ? " gut" : ""), style: schriftStil(st) }, anzeige(st, e.text));
        })),
        el("div", { class: "knoepfe" },
          h.btn("Neue Runde", function () { neueRunde(st); h.neuZeichnen(true); }, "haupt"),
          h.btn("Zur Übersicht", function () { zustand.modus = "start"; h.neuZeichnen(true); })))
    ];
  }

  function ansichtEinzeln(h) {
    const el = h.el, st = STUFEN[zustand.stufe];
    if (zustand.index >= st.liste.length) zustand.index = 0;
    const text = st.liste[zustand.index];
    const fs = h.ladeStand().schreiben || {};
    const gehe = function (schritt) {
      if (st.liste[zustand.index] !== text) return;
      zustand.index = (zustand.index + schritt + st.liste.length) % st.liste.length; h.neuZeichnen();
    };
    const f = zeichenflaeche(h, st, text, function () { gehe(1); });
    return [
      el("div", { class: "schreib-leiste" },
        symbolKnopf(h, "zu", "Zurück zur Übersicht", function () { zustand.modus = "start"; h.neuZeichnen(true); }),
        el("div", { class: "schreib-blaettern" },
          symbolKnopf(h, "links", "Vorheriges Zeichen", function () { gehe(-1); }),
          el("span", {}, st.titel + " · " + (zustand.index + 1) + " von " + st.liste.length),
          symbolKnopf(h, "rechts", "Nächstes Zeichen", function () { gehe(1); })),
        symbolKnopf(h, "rueck", "Rückgängig", f.rueckgaengig),
        symbolKnopf(h, "leer", "Löschen", f.loeschen)),
      ziel(h, st, text),
      f.knoten,
      el("div", { class: "schreib-unten" },
        h.btn("Weiter", function () { gehe(1); }, "klein"),
        vorlageWahl(h),
        h.btn("Prüfen", f.pruefen, "klein haupt-klein")),
      hinweis(h),
      el("div", { class: "karte" }, el("h3", {}, "Alle Zeichen"),
        el("div", { class: "schreib-wahl" }, st.liste.map(function (t, i) {
          const b = (fs[schluessel(st, t)] || {}).beste;
          return el("button", { class: b || "", "aria-pressed": String(i === zustand.index), title: t, style: schriftStil(st),
            onclick: function () { zustand.index = i; h.neuZeichnen(); } }, anzeige(st, t));
        })))
    ];
  }

  function ansicht(h) {
    if (zustand.modus === "runde" && zustand.runde) return ansichtRunde(h);
    if (zustand.modus === "ergebnis" && zustand.runde) return ansichtErgebnis(h);
    if (zustand.modus === "einzeln") return ansichtEinzeln(h);
    return ansichtStart(h);
  }

  root.RusSchreiben = { ansicht: ansicht, bewerte: bewerte, STUFEN: STUFEN, vorlageText: vorlageText };
})(typeof window !== "undefined" ? window : globalThis);
