// Add-on „Schreiben“: Buchstaben und Wörter auf einer Zeichenfläche nachziehen
// (Apple Pencil oder Finger). Die Bewertung ist nur grob: Sie vergleicht, wie viel
// der Vorlage überdeckt wurde und wie viel daneben ging. Keine Handschrifterkennung.
// app.js ruft RusSchreiben.ansicht(hilfen) auf; hilfen = { el, btn, icon, zurueckKnopf, ladeStand, speichereStand }.
// Fortschritt: stand.schreiben = { "druck:А а": { beste: "gut"|"fast", zuletzt: ISO }, … }
(function (root) {
  "use strict";

  const BUCHSTABEN = ["А а", "Б б", "В в", "Г г", "Д д", "Е е", "Ё ё", "Ж ж", "З з", "И и", "Й й",
    "К к", "Л л", "М м", "Н н", "О о", "П п", "Р р", "С с", "Т т", "У у", "Ф ф", "Х х", "Ц ц",
    "Ч ч", "Ш ш", "Щ щ", "ъ", "ы", "ь", "Э э", "Ю ю", "Я я"];
  // Anzeige mit Betonungszeichen, Vorlage ohne (von Hand schreibt man keine Betonung).
  const WOERTER = ["ма́ма", "па́па", "дом", "чай", "сын", "дочь", "брат", "сестра́", "хлеб", "вода́",
    "друг", "семья́", "Приве́т", "Спаси́бо", "Пока́"];

  const STUFEN = [
    { id: "druck", titel: "Druckschrift", liste: BUCHSTABEN, schrift: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif' },
    { id: "schrift", titel: "Schreibschrift", liste: BUCHSTABEN, schrift: '"Bad Script", cursive' },
    { id: "woerter", titel: "Wörter", liste: WOERTER, schrift: '"Bad Script", cursive' }
  ];

  const MASSSTAB = 0.5;   // Auflösung der Prüfmasken im Verhältnis zur Fläche
  const zustand = { stufe: 0, index: 0, ohneVorlage: false };

  function ohneBetonung(t) { return t.normalize("NFD").replace(/́/g, "").normalize("NFC"); }

  // Grobe Bewertung aus Überdeckung (Vorlage getroffen) und Genauigkeit (Striche auf der Vorlage)
  function bewerte(ueberdeckung, genauigkeit) {
    if (ueberdeckung >= 0.75 && genauigkeit >= 0.8) return "gut";
    if (ueberdeckung >= 0.5 && genauigkeit >= 0.6) return "fast";
    return "nochmal";
  }

  function ansicht(h) {
    const el = h.el;
    const stufe = STUFEN[zustand.stufe];
    if (zustand.index >= stufe.liste.length) zustand.index = 0;
    const text = stufe.liste[zustand.index];
    const schluessel = function (st, t) { return st.id + ":" + t; };
    const fortschritt = function () { return h.ladeStand().schreiben || {}; };

    // ---------- Stufenwahl und Auswahl ----------
    const fs = fortschritt();
    const stufenKnoepfe = el("div", { class: "schreib-stufen", role: "tablist" }, STUFEN.map(function (st, i) {
      const gut = st.liste.filter(function (t) { return (fs[schluessel(st, t)] || {}).beste === "gut"; }).length;
      return el("button", { role: "tab", "aria-selected": String(i === zustand.stufe), onclick: function () {
        zustand.stufe = i; zustand.index = 0; h.neuZeichnen();
      } }, el("b", {}, st.titel), el("small", {}, gut + " von " + st.liste.length));
    }));
    const auswahl = el("div", { class: "schreib-wahl" + (stufe.id === "druck" ? "" : " kursiv") }, stufe.liste.map(function (t, i) {
      const b = (fs[schluessel(stufe, t)] || {}).beste;
      return el("button", { class: b || "", "aria-pressed": String(i === zustand.index), title: t,
        onclick: function () { zustand.index = i; h.neuZeichnen(); } }, stufe.id === "woerter" ? ohneBetonung(t) : t.replace(" ", ""));
    }));

    // ---------- Zeichenfläche ----------
    const flaeche = el("canvas", { class: "schreib-flaeche", "aria-label": "Zeichenfläche: " + text + " nachziehen" });
    const ergebnis = el("p", { class: "schreib-ergebnis", role: "status" });
    const striche = [];      // [{ punkte: [{x,y} normiert 0..1] }]
    let breite = 0, hoehe = 0, mass = null, stiftGesehen = false, aktiv = null;

    function farben() {
      const s = getComputedStyle(document.documentElement);
      return { text: s.getPropertyValue("--text").trim() || "#17181a", leise: s.getPropertyValue("--leise").trim() || "#888", rand: s.getPropertyValue("--rand").trim() || "#ddd" };
    }
    // Schriftgröße, Grundlinie und Hilfslinien passend zur Flächengröße
    function berechne(ctx) {
      const vorlage = ohneBetonung(text);
      let groesse = hoehe * 0.56;
      ctx.font = groesse + "px " + stufe.schrift;
      const w = ctx.measureText(vorlage).width;
      if (w > breite * 0.86) groesse *= breite * 0.86 / w;
      ctx.font = groesse + "px " + stufe.schrift;
      const grund = hoehe * 0.68;
      const hoch = ctx.measureText("Н").actualBoundingBoxAscent || groesse * 0.7;
      const mitte = ctx.measureText("н").actualBoundingBoxAscent || groesse * 0.5;
      return { vorlage: vorlage, groesse: groesse, grund: grund, oben: grund - hoch, mitte: grund - mitte,
        stift: Math.max(5, Math.min(14, groesse * 0.08)), toleranz: Math.max(5, groesse * 0.045) };
    }
    function zeichneVorlage(ctx, m, dicke) {
      ctx.font = m.groesse + "px " + stufe.schrift;
      ctx.textAlign = "center";
      ctx.textBaseline = "alphabetic";
      ctx.fillText(m.vorlage, breite / 2, m.grund);
      if (dicke) { ctx.lineWidth = dicke; ctx.lineJoin = "round"; ctx.strokeText(m.vorlage, breite / 2, m.grund); }
    }
    function zeichneStrich(ctx, s, dicke) {
      const p = s.punkte;
      ctx.lineWidth = dicke; ctx.lineCap = "round"; ctx.lineJoin = "round";
      if (p.length === 1) {
        ctx.beginPath(); ctx.arc(p[0].x * breite, p[0].y * hoehe, dicke / 2, 0, Math.PI * 2); ctx.fill(); return;
      }
      ctx.beginPath(); ctx.moveTo(p[0].x * breite, p[0].y * hoehe);
      for (let i = 1; i < p.length; i++) ctx.lineTo(p[i].x * breite, p[i].y * hoehe);
      ctx.stroke();
    }
    function allesZeichnen() {
      const ctx = flaeche.getContext("2d");
      const dpr = window.devicePixelRatio || 1;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, breite, hoehe);
      mass = berechne(ctx);
      const f = farben();
      // Hilfslinien wie im Schreibheft
      ctx.strokeStyle = f.rand; ctx.lineWidth = 1.5; ctx.setLineDash([]);
      [m(mass.oben), m(mass.grund)].forEach(linie);
      ctx.setLineDash([6, 6]); linie(m(mass.mitte)); ctx.setLineDash([]);
      function m(y) { return Math.round(y) + 0.5; }
      function linie(y) { ctx.beginPath(); ctx.moveTo(8, y); ctx.lineTo(breite - 8, y); ctx.stroke(); }
      if (!zustand.ohneVorlage) {
        ctx.globalAlpha = 0.22; ctx.fillStyle = f.leise; zeichneVorlage(ctx, mass, 0); ctx.globalAlpha = 1;
      }
      ctx.strokeStyle = f.text; ctx.fillStyle = f.text;
      striche.forEach(function (s) { zeichneStrich(ctx, s, mass.stift); });
    }
    function groesseAnpassen() {
      const w = Math.round(flaeche.clientWidth);
      if (!w || w === breite) return;
      breite = w;
      hoehe = Math.round(Math.min(breite * (stufe.id === "woerter" ? 0.45 : 0.6), 400));
      const dpr = window.devicePixelRatio || 1;
      flaeche.style.height = hoehe + "px";
      flaeche.width = Math.round(breite * dpr);
      flaeche.height = Math.round(hoehe * dpr);
      allesZeichnen();
    }

    // ---------- Stift und Finger ----------
    function punkt(e) {
      const r = flaeche.getBoundingClientRect();
      return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
    }
    flaeche.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "pen") stiftGesehen = true;
      // Mit Pencil zählt nur der Stift, der Handballen auf dem Glas wird übergangen.
      if (stiftGesehen && e.pointerType === "touch") return;
      if (aktiv !== null) return;
      e.preventDefault();
      aktiv = e.pointerId;
      try { flaeche.setPointerCapture(e.pointerId); } catch (x) { /* egal */ }
      striche.push({ punkte: [punkt(e)] });
      ergebnis.textContent = ""; ergebnis.className = "schreib-ergebnis";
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
    function ende(e) { if (e.pointerId === aktiv) aktiv = null; }
    flaeche.addEventListener("pointerup", ende);
    flaeche.addEventListener("pointercancel", ende);

    // ---------- Grobe Prüfung ----------
    function maske(zeichner) {
      const w = Math.max(1, Math.round(breite * MASSSTAB)), hh = Math.max(1, Math.round(hoehe * MASSSTAB));
      const c = document.createElement("canvas");
      c.width = w; c.height = hh;
      const ctx = c.getContext("2d");
      ctx.scale(MASSSTAB, MASSSTAB);
      ctx.fillStyle = "#000"; ctx.strokeStyle = "#000";
      zeichner(ctx);
      return ctx.getImageData(0, 0, w, hh).data;
    }
    function pruefen() {
      if (!striche.length) { ergebnis.textContent = "Schreib zuerst etwas auf die Fläche."; return; }
      const t = mass.toleranz;
      const V = maske(function (c) { zeichneVorlage(c, mass, 0); });
      // Ein Strich zählt als „auf der Vorlage“, wenn seine Mitte höchstens t neben der Vorlage liegt.
      const Vbreit = maske(function (c) { zeichneVorlage(c, mass, 2 * t + mass.stift); });
      const S = maske(function (c) { striche.forEach(function (s) { zeichneStrich(c, s, mass.stift); }); });
      const Sbreit = maske(function (c) { striche.forEach(function (s) { zeichneStrich(c, s, mass.stift + 2 * t); }); });
      let v = 0, vGetroffen = 0, s = 0, sDrauf = 0;
      for (let i = 3; i < V.length; i += 4) {
        if (V[i] > 60) { v++; if (Sbreit[i] > 60) vGetroffen++; }
        if (S[i] > 60) { s++; if (Vbreit[i] > 60) sDrauf++; }
      }
      const ueber = v ? vGetroffen / v : 0, genau = s ? sDrauf / s : 0;
      const urteil = bewerte(ueber, genau);
      const prozent = function (x) { return Math.round(x * 100) + " %"; };
      ergebnis.className = "schreib-ergebnis " + urteil;
      ergebnis.textContent = { gut: "Gut getroffen!", fast: "Fast. Zieh die Vorlage noch genauer nach.", nochmal: "Noch einmal versuchen." }[urteil] +
        " Vorlage zu " + prozent(ueber) + " abgedeckt, " + prozent(genau) + " deiner Striche auf der Vorlage.";
      if (urteil !== "nochmal") {
        const st = h.ladeStand();
        st.schreiben = Object.assign({}, st.schreiben);
        const k = schluessel(stufe, text), alt = st.schreiben[k] || {};
        st.schreiben[k] = { beste: alt.beste === "gut" || urteil === "gut" ? "gut" : "fast", zuletzt: new Date().toISOString() };
        h.speichereStand(st);
        const knopf = auswahl.children[zustand.index];
        if (knopf) knopf.className = st.schreiben[k].beste;
      }
    }

    const vorlageSchalter = el("label", { class: "schreib-schalter" },
      el("input", { type: "checkbox", checked: zustand.ohneVorlage ? "checked" : false, onchange: function (e) {
        zustand.ohneVorlage = e.target.checked; allesZeichnen();
      } }), " Ohne Vorlage (Prüfung läuft trotzdem)");

    // Größe erst setzen, wenn die Fläche im Dokument steht; bei Drehen oder Fenstergröße neu
    requestAnimationFrame(groesseAnpassen);
    if (document.fonts && document.fonts.load) {
      document.fonts.load("40px " + stufe.schrift, ohneBetonung(text)).then(function () { if (breite) allesZeichnen(); }, function () {});
    }
    function beimAendern() {
      if (!flaeche.isConnected) { window.removeEventListener("resize", beimAendern); return; }
      groesseAnpassen();
    }
    window.addEventListener("resize", beimAendern);

    const weiter = function () { zustand.index = (zustand.index + 1) % stufe.liste.length; h.neuZeichnen(); };
    return [
      h.zurueckKnopf("Mehr", "mehr"),
      el("h1", {}, "Schreiben"),
      el("p", { class: "leise" }, "Zieh die blasse Vorlage mit dem Apple Pencil oder dem Finger nach. " +
        "Die App prüft nur grob, wie viel der Vorlage du getroffen hast. Das ist keine Handschrifterkennung. " +
        "Betonungszeichen schreibt man von Hand nicht mit."),
      stufenKnoepfe,
      el("div", { class: "karte" },
        el("div", { class: "kopfzeile", style: "margin-bottom:8px" },
          el("h2", { class: "schreib-titel" + (stufe.id === "druck" ? "" : " kursiv") }, text),
          el("span", { class: "leise" }, (zustand.index + 1) + " von " + stufe.liste.length)),
        flaeche,
        el("div", { class: "knoepfe schreib-knoepfe" },
          h.btn("Rückgängig", function () { striche.pop(); ergebnis.textContent = ""; allesZeichnen(); }, "klein"),
          h.btn("Löschen", function () { striche.length = 0; ergebnis.textContent = ""; allesZeichnen(); }, "klein"),
          h.btn("Prüfen", pruefen, "klein haupt-klein"),
          h.btn("Weiter", weiter, "klein")),
        ergebnis,
        vorlageSchalter),
      el("div", { class: "karte" }, el("h3", {}, stufe.titel + ": alle Zeichen"), auswahl),
      el("p", { class: "leise klein-text" }, "Schreibschrift-Vorlage: Schrift „Bad Script“ (SIL Open Font License, siehe fonts/OFL.txt). " +
        "Sie ähnelt der russischen Schulschrift, ist aber nicht in jedem Detail gleich.")
    ];
  }

  root.RusSchreiben = { ansicht: ansicht, bewerte: bewerte, STUFEN: STUFEN };
})(typeof window !== "undefined" ? window : globalThis);
