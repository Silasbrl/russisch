// Dialog 7: Unterwegs, Verkehr, Wege. Titel, Ziel, Niveau und Block stehen in index.js.
// Nur Grammatik aus Lektion 1 bis 28. Wörter: Block 1 bis 35 (neu aus Block 35: авто́бус, метро́, такси́, по́езд, вокза́л, аэропо́рт, остано́вка, биле́т, спра́ва, па́спорт …).
// Als feste Wendungen eingeführt: Как пройти́ к …?, пря́мо, напра́во, нале́во, пешко́м, на авто́бусе, Останови́те здесь.
// Personen und Namen sind erfunden.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "D7",
  einleitung:
    "<p>Max ist allein in Taschkent unterwegs. Er fragt nach dem Weg, nimmt den Bus und fährt mit dem Taxi zum Flughafen. " +
    "Du brauchst die Bewegungsverben aus Lektion 28 und die höflichen Bitten aus Lektion 27.</p>",
  abschnitte: [
    {
      titel: "Nach dem Weg fragen",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["", "Russisch", "Deutsch"],
          zeilen: [
            ["Max", "Извини́те, как пройти́ к вокза́лу?", "Entschuldigung, wie komme ich zum Bahnhof?"],
            ["Frau", "Иди́те пря́мо, пото́м нале́во.", "Gehen Sie geradeaus, dann links."],
            ["Max", "Э́то далеко́?", "Ist das weit?"],
            ["Frau", "Нет, бли́зко. Де́сять мину́т пешко́м.", "Nein, nah. Zehn Minuten zu Fuß."],
            ["Max", "А где остано́вка авто́буса?", "Und wo ist die Bushaltestelle?"],
            ["Frau", "Вон там, спра́ва.", "Dort drüben, rechts."],
            ["Max", "Спаси́бо большо́е!", "Vielen Dank!"]
          ]
        },
        {
          typ: "text",
          html: "<p><strong>Как пройти́ к …?</strong> (wie komme ich zu Fuß zu …?) steht mit к + Dativ: к вокза́лу, к метро́. " +
            "Richtungen: <strong>пря́мо</strong> (geradeaus), <strong>нале́во</strong> (nach links), <strong>напра́во</strong> (nach rechts). " +
            "<strong>спра́ва / сле́ва</strong> heißt „rechts / links“ als Ort. <strong>пешко́м</strong> = zu Fuß.</p>"
        }
      ],
      merke: [
        "Как пройти́ к …? = Wie komme ich zu …? (к + Dativ)",
        "пря́мо, нале́во, напра́во = geradeaus, nach links, nach rechts.",
        "Э́то далеко́? – Нет, бли́зко."
      ],
      links: [{ typ: "lektion", ziel: "28", text: "Siehe auch: Lektion 28 · Bewegungsverben" }],
      aufgaben: [
        { typ: "input", satz: "Как пройти́ к ___ ?", frage: "„Wie komme ich zum Bahnhof?“ Setze вокза́л in der richtigen Form ein.", antworten: ["вокза́лу"], erklaerung: "к + Dativ: вокза́лу." },
        { typ: "input", satz: "Иди́те ___ .", frage: "„Gehen Sie geradeaus.“ Ergänze.", antworten: ["пря́мо"], erklaerung: "пря́мо = geradeaus (нале́во = nach links, напра́во = nach rechts)." },
        { typ: "mc", wort: "нале́во", frage: "Was bedeutet das?", optionen: ["nach links", "nach rechts", "geradeaus", "zurück"], richtig: 0, erklaerung: "нале́во = nach links." },
        { typ: "mc", satz: "Де́сять мину́т пешко́м.", frage: "Was sagt die Frau?", optionen: ["Zehn Minuten zu Fuß.", "Zehn Minuten mit dem Bus.", "In zehn Minuten fährt der Bus."], richtig: 0, erklaerung: "пешко́м = zu Fuß." },
        { typ: "luecken", text: "Э́то {1}? – Нет, {2}.", frage: "„Ist das weit? – Nein, nah.“ Ergänze.", luecken: [["далеко́"], ["бли́зко"]], erklaerung: "далеко́ = weit, бли́зко = nah." },
        { typ: "input", satz: "Нет, бли́зко.", frage: "Übersetze ins Deutsche.", antworten: ["Nein, nah", "Nein, in der Nähe", "Nein, es ist nah", "Nein, nicht weit", "Nein, ganz nah"], erklaerung: "бли́зко = nah." },
        { typ: "input", satz: "Иди́те пря́мо, пото́м напра́во.", frage: "Übersetze ins Deutsche.", antworten: ["Gehen Sie geradeaus, dann rechts", "Gehen Sie geradeaus und dann rechts", "Gehen Sie geradeaus, dann nach rechts", "Geht geradeaus, dann rechts"], erklaerung: "напра́во = nach rechts." },
        { typ: "reihenfolge", frage: "Bilde: „Entschuldigung, wie komme ich zur Metro?“", teile: ["Извини́те,", "как", "пройти́", "к", "метро́?"], erklaerung: "метро́ bleibt unverändert." },
        { typ: "mc", frage: "Fehler finden: Welche Wegfrage ist falsch?", optionen: ["Как пройти́ к вокза́л?", "Как пройти́ к вокза́лу?", "Как пройти́ к метро́?", "Где остано́вка?"], richtig: 0, erklaerung: "к + Dativ: к вокза́лу." }
      ]
    },
    {
      titel: "Bus und Taxi",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["", "Russisch", "Deutsch"],
          zeilen: [
            ["Max", "Како́й авто́бус идёт до аэропо́рта?", "Welcher Bus fährt zum Flughafen?"],
            ["Mann", "Никако́й. Лу́чше е́хать на такси́.", "Keiner. Fahren Sie besser mit dem Taxi."],
            ["Fahrer", "Куда́ е́дем?", "Wohin fahren wir?"],
            ["Max", "В аэропо́рт, пожа́луйста. Ско́лько сто́ит?", "Zum Flughafen, bitte. Was kostet das?"],
            ["Fahrer", "Пятьдеся́т ты́сяч сумо́в.", "Fünfzigtausend Sum."],
            ["Max", "Хорошо́. Я спешу́, у меня́ самолёт че́рез два часа́.", "Gut. Ich habe es eilig, mein Flug geht in zwei Stunden."],
            ["Max", "Останови́те здесь, пожа́луйста.", "Halten Sie bitte hier."]
          ]
        },
        {
          typ: "text",
          html: "<p>Busse, Züge und Bahnen „gehen“: <strong>Авто́бус идёт</strong> (der Bus fährt). Mit einem Verkehrsmittel fahren: <strong>на</strong> + Präpositiv: на авто́бусе, на по́езде, на такси́, на метро́. " +
            "<strong>до</strong> + Genitiv = bis zu: до аэропо́рта. Сум ist die Währung in Usbekistan; der Preis ist erfunden.</p>"
        }
      ],
      merke: [
        "Како́й авто́бус идёт до …? = Welcher Bus fährt nach …?",
        "е́хать на авто́бусе / на такси́ = mit dem Bus / Taxi fahren.",
        "Останови́те здесь, пожа́луйста. = Halten Sie bitte hier."
      ],
      aufgaben: [
        { typ: "mc", satz: "Како́й авто́бус ___ до вокза́ла?", frage: "„Welcher Bus fährt zum Bahnhof?“ Was passt?", optionen: ["идёт", "лета́ет", "бежи́т"], richtig: 0, erklaerung: "Verkehrsmittel „gehen“: авто́бус идёт (auch хо́дит für regelmäßige Linien)." },
        { typ: "raster", frage: "Womit fährst du? Ergänze на + Präpositiv.", kopf: ["Verkehrsmittel", "Я е́ду …"], zeilen: [["авто́бус", ["на авто́бусе"]], ["по́езд", ["на по́езде"]], ["такси́", ["на такси́"]], ["метро́", ["на метро́"]]], erklaerung: "на + Präpositiv: -е; такси́ und метро́ bleiben unverändert." },
        { typ: "input", satz: "До ___ , пожа́луйста.", frage: "„Bis zum Flughafen, bitte.“ Setze аэропо́рт in der richtigen Form ein.", antworten: ["аэропо́рта"], erklaerung: "до + Genitiv: аэропо́рта." },
        { typ: "mc", frage: "Du willst, dass das Taxi hier hält. Was sagst du?", optionen: ["Останови́те здесь, пожа́луйста.", "Иди́те пря́мо, пожа́луйста.", "Куда́ е́дем?"], richtig: 0, erklaerung: "Останови́те = halten Sie an." },
        { typ: "mc", satz: "Куда́ е́дем?", frage: "Was fragt der Taxifahrer?", optionen: ["Wohin fahren wir?", "Woher kommen Sie?", "Wie viel zahlen Sie?"], richtig: 0, erklaerung: "куда́ = wohin, е́дем = wir fahren." },
        { typ: "input", satz: "У меня́ самолёт че́рез два часа́.", frage: "Übersetze ins Deutsche.", antworten: ["Mein Flug geht in zwei Stunden", "Ich habe in zwei Stunden einen Flug", "Mein Flugzeug geht in zwei Stunden", "Mein Flieger geht in zwei Stunden", "Ich habe in zwei Stunden ein Flugzeug"], erklaerung: "че́рез два часа́ = in zwei Stunden." },
        { typ: "reihenfolge", frage: "Bilde: „Zum Bahnhof, bitte.“", teile: ["На", "вокза́л,", "пожа́луйста."], erklaerung: "Wohin? на + Akkusativ: на вокза́л." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz über Verkehrsmittel ist falsch?", optionen: ["Я е́ду на авто́бус.", "Я е́ду на авто́бусе.", "Я е́ду на такси́.", "Я е́ду на по́езде."], richtig: 0, erklaerung: "Mit dem Bus: на + Präpositiv, на авто́бусе." },
        { typ: "frei", frage: "Frag einen Passanten höflich nach dem Weg zur Apotheke.", muster: ["Извини́те, где апте́ка?", "Извини́те, как пройти́ к апте́ке?"], pruefliste: ["Извини́те (höflich)"], erklaerung: "Fremde spricht man mit Извини́те an." },
        { typ: "frei", frage: "Sag dem Taxifahrer, wohin du willst, und frag nach dem Preis.", muster: ["Мне на вокза́л, пожа́луйста. Ско́лько э́то бу́дет сто́ить?", "На вокза́л, пожа́луйста. Ско́лько сто́ит?"], pruefliste: ["на + Akkusativ = wohin"], erklaerung: "Ziel mit на / в + Akkusativ." }
      ]
    }
  ],
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Du suchst die Haltestelle. Was fragst du?", optionen: ["Скажи́те, пожа́луйста, где остано́вка?", "Куда́ остано́вка?", "Останови́те остано́вку!"], richtig: 0, erklaerung: "Wo = где." },
      { typ: "input", satz: "Лу́чше е́хать на метро́.", frage: "Übersetze ins Deutsche.", antworten: ["Besser mit der Metro fahren", "Es ist besser, mit der Metro zu fahren", "Fahr besser mit der U-Bahn", "Besser mit der U-Bahn fahren", "Es ist besser, mit der U-Bahn zu fahren", "Fahren Sie besser mit der Metro", "Fahren Sie besser mit der U-Bahn"], erklaerung: "лу́чше = besser." }
    ]
  },
  wiederholung: [
    { lektion: "28", typ: "mc", satz: "Сейча́с я ___ домо́й.", frage: "„Ich gehe gerade nach Hause.“ Was passt?", optionen: ["иду́", "хожу́"], richtig: 0, erklaerung: "Jetzt, eine Richtung: идти́." },
    { lektion: "28", typ: "mc", satz: "Ка́ждое ле́то мы ___ в Ташке́нт.", frage: "„Jeden Sommer fahren wir nach Taschkent.“ Was passt?", optionen: ["е́здим", "е́дем"], richtig: 0, erklaerung: "Regelmäßig: е́здить." },
    { lektion: "27", typ: "mc", frage: "Welche Bitte ist am höflichsten?", optionen: ["Вы не могли́ бы помо́чь?", "Помоги́те!", "Помоги́!"], richtig: 0, erklaerung: "Вы не могли́ бы …? ist sehr höflich." },
    { lektion: "D4", typ: "mc", satz: "Ско́лько сто́ит арбу́з?", frage: "Was fragt Max?", optionen: ["Was kostet die Wassermelone?", "Wie viele Melonen gibt es?", "Ist die Melone frisch?"], richtig: 0, erklaerung: "сто́ить = kosten." }
  ]
});
