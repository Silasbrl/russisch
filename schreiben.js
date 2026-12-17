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
  // Spielraum der Prüfung (Anteil der Schriftgröße) und Schwellen; zum Nachstellen hier ändern
  const EINSTELLUNG = { toleranz: 0.05, gut: [0.65, 0.65], fast: [0.4, 0.45] };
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
    if (ueberdeckung >= EINSTELLUNG.gut[0] && genauigkeit >= EINSTELLUNG.gut[1]) return "gut";
    if (ueberdeckung >= EINSTELLUNG.fast[0] && genauigkeit >= EINSTELLUNG.fast[1]) return "fast";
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
      vorlageDaten = null;
      hoehe = Math.round(Math.max(220, Math.min(breite * (stufe.id === "woerter" ? 0.45 : 0.58), 420)));
      const dpr = window.devicePixelRatio || 1;
      flaeche.style.height = hoehe + "px";
      flaeche.width = Math.round(breite * dpr);
      flaeche.height = Math.round(hoehe * dpr);
      allesZeichnen();
    }

    // ---------- Grobe Prüfung: erst bestmöglich überlagern, dann vergleichen ----------
    // Alles in Maskenpunkten (MASSSTAB der Fläche). Vorlage: Mittellinie (Skelett) und Abstandskarte.
    let vorlageDaten = null;
    function vorlageVorbereiten() {
      if (vorlageDaten) return vorlageDaten;
      const w = Math.max(1, Math.round(breite * MASSSTAB)), hh = Math.max(1, Math.round(hoehe * MASSSTAB));
      const c = document.createElement("canvas");
      c.width = w; c.height = hh;
      const ctx = c.getContext("2d");
      ctx.scale(MASSSTAB, MASSSTAB);
      ctx.fillStyle = "#000";
      zeichneVorlage(ctx, mass, 0);
      const d = ctx.getImageData(0, 0, w, hh).data;
      const tinte = new Uint8Array(w * hh);
      for (let i = 0; i < tinte.length; i++) tinte[i] = d[i * 4 + 3] > 60 ? 1 : 0;
      // Abstandskarte (Chamfer 3-4): Abstand jedes Punkts zur nächsten Tinte
      const ab = new Float32Array(w * hh);
      for (let i = 0; i < ab.length; i++) ab[i] = tinte[i] ? 0 : 1e9;
      for (let y = 0; y < hh; y++) for (let x = 0; x < w; x++) {
        const i = y * w + x; let v = ab[i];
        if (x > 0) v = Math.min(v, ab[i - 1] + 3);
        if (y > 0) { v = Math.min(v, ab[i - w] + 3); if (x > 0) v = Math.min(v, ab[i - w - 1] + 4); if (x < w - 1) v = Math.min(v, ab[i - w + 1] + 4); }
        ab[i] = v;
      }
      for (let y = hh - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) {
        const i = y * w + x; let v = ab[i];
        if (x < w - 1) v = Math.min(v, ab[i + 1] + 3);
        if (y < hh - 1) { v = Math.min(v, ab[i + w] + 3); if (x < w - 1) v = Math.min(v, ab[i + w + 1] + 4); if (x > 0) v = Math.min(v, ab[i + w - 1] + 4); }
        ab[i] = v;
      }
      for (let i = 0; i < ab.length; i++) ab[i] /= 3;
      // Skelett (Zhang-Suen-Verdünnung) = Mittellinie der Vorlage
      const m = tinte.slice();
      const P = function (x, y) { return m[y * w + x]; };
      let geaendert = true;
      while (geaendert) {
        geaendert = false;
        for (let schritt = 0; schritt < 2; schritt++) {
          const weg = [];
          for (let y = 1; y < hh - 1; y++) for (let x = 1; x < w - 1; x++) {
            if (!P(x, y)) continue;
            const n = [P(x, y - 1), P(x + 1, y - 1), P(x + 1, y), P(x + 1, y + 1), P(x, y + 1), P(x - 1, y + 1), P(x - 1, y), P(x - 1, y - 1)];
            const B = n[0] + n[1] + n[2] + n[3] + n[4] + n[5] + n[6] + n[7];
            if (B < 2 || B > 6) continue;
            let A = 0; for (let k = 0; k < 8; k++) if (!n[k] && n[(k + 1) % 8]) A++;
            if (A !== 1) continue;
            if (schritt === 0 ? (n[0] * n[2] * n[4] || n[2] * n[4] * n[6]) : (n[0] * n[2] * n[6] || n[0] * n[4] * n[6])) continue;
            weg.push(y * w + x);
          }
          for (let k = 0; k < weg.length; k++) m[weg[k]] = 0;
          if (weg.length) geaendert = true;
        }
      }
      let skelett = [];
      for (let y = 0; y < hh; y++) for (let x = 0; x < w; x++) if (m[y * w + x]) skelett.push([x, y]);
      if (skelett.length < 5) for (let y = 0; y < hh; y++) for (let x = 0; x < w; x++) if (tinte[y * w + x]) skelett.push([x, y]);
      if (skelett.length > 400) { const k = skelett.length / 400; skelett = skelett.filter(function (_, i) { return Math.floor(i % k) === 0; }); }
      vorlageDaten = { w: w, h: hh, ab: ab, skelett: skelett };
      return vorlageDaten;
    }
    function nutzerPunkte() {
      // Striche gleichmäßig abtasten (etwa alle 1,5 Maskenpunkte)
      const pts = [];
      striche.forEach(function (s) {
        const p = s.punkte.map(function (q) { return [q.x * breite * MASSSTAB, q.y * hoehe * MASSSTAB]; });
        pts.push(p[0]);
        for (let i = 1; i < p.length; i++) {
          const dx = p[i][0] - p[i - 1][0], dy = p[i][1] - p[i - 1][1], n = Math.ceil(Math.hypot(dx, dy) / 1.5);
          for (let k = 1; k <= n; k++) pts.push([p[i - 1][0] + dx * k / n, p[i - 1][1] + dy * k / n]);
        }
      });
      if (pts.length <= 500) return pts;
      const k = pts.length / 500;
      return pts.filter(function (_, i) { return Math.floor(i % k) === 0; });
    }
    function messen() {
      const V = vorlageVorbereiten(), U = nutzerPunkte(), T = V.skelett;
      const tol = Math.max(2.5, mass.groesse * EINSTELLUNG.toleranz * MASSSTAB), tol2 = tol * tol;
      // Umriss ohne die äußersten 2 % der Punkte, damit einzelne Ausreißer nicht stören
      const umriss = function (pts) {
        const xs = pts.map(function (q) { return q[0]; }).sort(function (a, b) { return a - b; });
        const ys = pts.map(function (q) { return q[1]; }).sort(function (a, b) { return a - b; });
        const r = Math.floor(pts.length * 0.02), x0 = xs[r], x1 = xs[pts.length - 1 - r], y0 = ys[r], y1 = ys[pts.length - 1 - r];
        return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, w: Math.max(1, x1 - x0), h: Math.max(1, y1 - y0) };
      };
      const tu = umriss(T), uu = umriss(U);
      // Gitter für die Suche nach nahen Nutzerpunkten
      const zelle = tol, gw = Math.ceil(V.w / zelle) + 2, gh = Math.ceil(V.h / zelle) + 2;
      function bewerteLage(p) {
        const sx = Math.exp(p[2]), sy = Math.exp(p[3]), sh = p[4];
        const gitter = new Map();
        let drauf = 0;
        U.forEach(function (q) {
          const u = q[0] - uu.cx, v = q[1] - uu.cy;
          const X = tu.cx + p[0] + sx * (u - sh * v), Y = tu.cy + p[1] + sy * v;
          const xi = Math.round(X), yi = Math.round(Y);
          if (xi >= 0 && yi >= 0 && xi < V.w && yi < V.h && V.ab[yi * V.w + xi] <= tol) drauf++;
          const gx = Math.floor(X / zelle) + 1, gy = Math.floor(Y / zelle) + 1;
          if (gx >= 0 && gy >= 0 && gx < gw && gy < gh) { const k = gy * gw + gx; const l = gitter.get(k); if (l) l.push(X, Y); else gitter.set(k, [X, Y]); }
        });
        let getroffen = 0;
        for (let i = 0; i < T.length; i++) {
          const tx = T[i][0], ty = T[i][1], gx = Math.floor(tx / zelle) + 1, gy = Math.floor(ty / zelle) + 1;
          let ok = false;
          for (let yy = gy - 1; yy <= gy + 1 && !ok; yy++) for (let xx = gx - 1; xx <= gx + 1 && !ok; xx++) {
            const l = gitter.get(yy * gw + xx);
            if (l) for (let k = 0; k < l.length; k += 2) { const dx = l[k] - tx, dy = l[k + 1] - ty; if (dx * dx + dy * dy <= tol2) { ok = true; break; } }
          }
          if (ok) getroffen++;
        }
        const ueber = T.length ? getroffen / T.length : 0, genau = U.length ? drauf / U.length : 0;
        return { ueber: ueber, genau: genau, wert: Math.min(ueber, genau) + 0.2 * (ueber + genau) };
      }
      // Start: Umriss auf Umriss, dann schrittweise verschieben, strecken und neigen, solange es besser passt
      let sx0 = Math.log(tu.w / uu.w), sy0 = Math.log(tu.h / uu.h);
      if (uu.w < tu.w * 0.1) sx0 = sy0;
      if (uu.h < tu.h * 0.1) sy0 = sx0;
      const grenzen = function (p) {
        p[2] = Math.max(sx0 - 0.7, Math.min(sx0 + 0.7, p[2])); p[3] = Math.max(sy0 - 0.7, Math.min(sy0 + 0.7, p[3]));
        const mitte = (p[2] + p[3]) / 2, diff = Math.max(-0.6, Math.min(0.6, p[2] - p[3]));
        p[2] = mitte + diff / 2; p[3] = mitte - diff / 2;
        p[4] = Math.max(-0.5, Math.min(0.5, p[4]));
        return p;
      };
      function suche(start) {
        let p = grenzen(start);
        let best = bewerteLage(p);
        const schritte = [tu.w * 0.1, tu.h * 0.1, 0.15, 0.15, 0.15];
        for (let runde = 0; runde < 40; runde++) {
          let besser = false;
          for (let k = 0; k < 5; k++) for (const vz of [1, -1]) {
            const q = p.slice(); q[k] += vz * schritte[k]; grenzen(q);
            const e = bewerteLage(q);
            if (e.wert > best.wert + 1e-6) { best = e; p = q; besser = true; }
          }
          if (!besser) { for (let k = 0; k < 5; k++) schritte[k] /= 2; if (schritte[2] < 0.01) break; }
        }
        return best;
      }
      // Mehrere Startneigungen, damit die Suche nicht in einer schlechten Lage hängen bleibt
      let best = null;
      [0, 0.3, -0.3].forEach(function (neigung) {
        const e = suche([0, 0, sx0, sy0, neigung]);
        if (!best || e.wert > best.wert) best = e;
      });
      return { ueber: best.ueber, genau: best.genau, urteil: bewerte(best.ueber, best.genau) };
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
      if (e.pointerType === "pen" && !stiftGesehen) {
        stiftGesehen = true;
        // Striche, die vorher Handballen oder Finger hinterlassen haben, verwerfen
        for (let i = striche.length - 1; i >= 0; i--) if (striche[i].typ === "touch") striche.splice(i, 1);
      }
      // Mit Pencil zählt nur der Stift, der Handballen auf dem Glas wird übergangen.
      if (stiftGesehen && e.pointerType === "touch") return;
      if (aktiv !== null) return;
      e.preventDefault();
      clearTimeout(uhr);
      aktiv = e.pointerId;
      try { flaeche.setPointerCapture(e.pointerId); } catch (x) { /* egal */ }
      striche.push({ punkte: [punkt(e)], typ: e.pointerType });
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
      document.fonts.load("40px " + stufe.schrift, vorlageText(stufe, text)).then(function () { vorlageDaten = null; allesZeichnen(); }, function () {});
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

  root.RusSchreiben = { ansicht: ansicht, bewerte: bewerte, einstellung: EINSTELLUNG, STUFEN: STUFEN, vorlageText: vorlageText };
})(typeof window !== "undefined" ? window : globalThis);
