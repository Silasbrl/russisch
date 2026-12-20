// Lektion 37 (Modul 3, B1): Vorsilben verändern Verben. Ergänzung ohne Wortblock, Titel und Ziel in index.js.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "37",
  einleitung:
    "<p>Mit Vorsilben macht das Russische aus einem Verb viele neue, wie im Deutschen: schreiben, abschreiben, unterschreiben. Wer die Vorsilben kennt, versteht viele neue Verben sofort.</p>",
  abschnitte: [
    {
      titel: "Eine Wurzel, viele Verben: писа́ть",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Verb", "Bedeutung", "Beispiel"],
          zeilen: [
            ["<b>на</b>писа́ть", "schreiben (fertig)", "Я написа́л письмо́."],
            ["<b>пере</b>писа́ть", "abschreiben, neu schreiben", "Перепиши́ текст!"],
            ["<b>до</b>писа́ть", "zu Ende schreiben", "Я дописа́л письмо́."],
            ["<b>за</b>писа́ть", "aufschreiben, notieren", "Запиши́ мой но́мер."],
            ["<b>под</b>писа́ть", "unterschreiben", "Подпиши́те здесь."],
            ["<b>о</b>писа́ть", "beschreiben", "Опиши́ свой дом."]
          ]
        }
      ],
      merke: [
        "Vorsilbe + писа́ть: написа́ть, переписа́ть, дописа́ть, записа́ть, подписа́ть, описа́ть.",
        "Запиши́ мой но́мер. = Schreib meine Nummer auf."
      ],
      aufgaben: [
        { typ: "input", frage: "„Unterschreiben Sie hier.“ Schreib es auf Russisch.", antworten: ["Подпиши́те здесь"], erklaerung: "под- = unter: подписа́ть." },
        { typ: "input", satz: "___ мой телефо́н!", frage: "„Schreib meine Telefonnummer auf!“ (ты)", antworten: ["Запиши́"], erklaerung: "за- = auf-, notieren: записа́ть." },
        { typ: "mc", frage: "„Er hat den Brief zu Ende geschrieben.“", optionen: ["Он дописа́л письмо́.", "Он подписа́л письмо́.", "Он описа́л письмо́."], richtig: 0, erklaerung: "до- = bis zum Ende." },
        { typ: "input", satz: "Опиши́ свою́ семью́.", frage: "Übersetze ins Deutsche.", antworten: ["Beschreibe deine Familie", "Beschreib deine Familie"], erklaerung: "о- + писа́ть = beschreiben." },
        { typ: "raster", frage: "Welche Vorsilbe passt?", kopf: ["Deutsch", "Verb"], zeilen: [["abschreiben", ["переписа́ть"]], ["unterschreiben", ["подписа́ть"]], ["beschreiben", ["описа́ть"]]], erklaerung: "пере- = neu / ab-, под- = unter, о- = be-." },
        { typ: "input", satz: "Я ___ письмо́ и пошла́ на по́чту.", frage: "„Ich habe den Brief zu Ende geschrieben und bin zur Post gegangen.“ (Frau)", antworten: ["дописа́ла"], erklaerung: "до- = zu Ende: дописа́ла." },
        { typ: "input", satz: "Перепиши́ упражне́ние.", frage: "Übersetze ins Deutsche.", antworten: ["Schreib die Übung ab", "Schreibe die Übung ab", "Schreib die Übung neu", "Schreib die Übung noch einmal", "Schreibe die Übung noch einmal"], erklaerung: "пере- = noch einmal, ab-." },
        { typ: "input", satz: "Где на́до ___ ?", frage: "„Wo muss man unterschreiben?“", antworten: ["подписа́ть"], erklaerung: "под- = unter: подписа́ть." },
        { typ: "mc", wort: "описа́ть", frage: "Was bedeutet das Verb?", optionen: ["beschreiben", "unterschreiben", "aufschreiben"], richtig: 0, erklaerung: "о- + писа́ть = beschreiben." }
      ]
    },
    {
      titel: "Was die Vorsilben bedeuten",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Vorsilbe", "Bedeutung", "Beispiele"],
          zeilen: [
            ["пере-", "noch einmal, um-, über-", "переде́лать (umarbeiten), перезвони́ть (zurückrufen), перее́хать (umziehen)"],
            ["до-", "bis zu Ende, bis hin", "дочита́ть (zu Ende lesen), дое́хать (hinkommen)"],
            ["за-", "beginnen, kurz", "заболе́ть (krank werden), засну́ть (einschlafen), зайти́ (vorbeischauen)"],
            ["про-", "durch, vorbei, verpassen", "проспа́ть (verschlafen), пропусти́ть (verpassen, auslassen)"],
            ["у-", "weg", "убра́ть (aufräumen, wegräumen), уйти́ (weggehen)"],
            ["от-", "ab, zurück", "отда́ть (zurückgeben), отдохну́ть (sich erholen)"]
          ]
        }
      ],
      merke: [
        "пере- = noch einmal / um-, до- = zu Ende, за- = anfangen.",
        "про- = vorbei, verpassen, у- = weg, от- = zurück, ab."
      ],
      aufgaben: [
        { typ: "input", satz: "Я ___ и опозда́л на рабо́ту.", frage: "„Ich habe verschlafen und kam zu spät zur Arbeit.“ (Mann)", antworten: ["проспа́л"], erklaerung: "про- = vorbei: проспа́ть." },
        { typ: "input", satz: "Мы ___ в но́вую кварти́ру.", frage: "„Wir sind in eine neue Wohnung umgezogen.“", antworten: ["перее́хали"], erklaerung: "пере- = um-: перее́хать." },
        { typ: "mc", frage: "„Das Kind ist krank geworden.“", optionen: ["Ребёнок заболе́л.", "Ребёнок переболе́л.", "Ребёнок боле́л."], richtig: 0, erklaerung: "за- = Beginn: заболе́ть = krank werden. боле́л = war krank." },
        { typ: "input", satz: "___ , пожа́луйста, свою́ ко́мнату!", frage: "„Räum bitte dein Zimmer auf!“ (ты, убра́ть)", antworten: ["Убери́"], erklaerung: "убра́ть → Imperativ убери́." },
        { typ: "input", satz: "Отда́й мне кни́гу!", frage: "Übersetze ins Deutsche.", antworten: ["Gib mir das Buch zurück", "Gib mir das Buch wieder"], erklaerung: "от- = zurück: отда́ть." },
        { typ: "input", satz: "Я тебе́ ___ ве́чером.", frage: "„Ich rufe dich abends zurück.“ (перезвони́ть)", antworten: ["перезвоню́"], erklaerung: "пере- = zurück-: перезвоню́." },
        { typ: "input", satz: "Ребёнок бы́стро ___ .", frage: "„Das Kind ist schnell eingeschlafen.“ (засну́ть)", antworten: ["засну́л"], erklaerung: "за- = Beginn: засну́ть." },
        { typ: "input", satz: "Мы ___ до до́ма за час.", frage: "„Wir sind in einer Stunde zu Hause angekommen.“ (дое́хать)", antworten: ["дое́хали"], erklaerung: "до- = bis hin: дое́хать до." },
        { typ: "input", satz: "Он пропусти́л уро́к.", frage: "Übersetze ins Deutsche.", antworten: ["Er hat die Stunde verpasst", "Er hat den Unterricht verpasst", "Er hat die Stunde versäumt", "Er hat den Unterricht versäumt"], erklaerung: "про- = vorbei, verpassen." },
        { typ: "input", satz: "Мы хорошо́ ___ на мо́ре.", frage: "„Wir haben uns am Meer gut erholt.“ (отдохну́ть)", antworten: ["отдохну́ли"], erklaerung: "от- + дохну́ть: sich erholen." },
        { typ: "raster", frage: "Was bedeutet das Verb?", kopf: ["Verb", "Deutsch"], zeilen: [["перезвони́ть", ["zurückrufen"]], ["засну́ть", ["einschlafen"]], ["отдохну́ть", ["sich erholen", "erholen", "sich ausruhen", "ausruhen"]]], erklaerung: "пере- = zurück, за- = Beginn, от- = ab." }
      ]
    },
    {
      titel: "Vorsilbe macht perfektiv",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Ein einfaches Verb mit Vorsilbe wird <strong>perfektiv</strong> und bekommt oft eine neue Bedeutung. Das passende imperfektive Verb bildet man meist mit <strong>-ыва- / -ива-</strong> oder <strong>-ва-</strong>.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["perfektiv", "imperfektiv", "Bedeutung"],
          zeilen: [
            ["переписа́ть", "перепи́с<b>ыва</b>ть", "abschreiben"],
            ["записа́ть", "запи́с<b>ыва</b>ть", "aufschreiben"],
            ["дочита́ть", "дочи́т<b>ыва</b>ть", "zu Ende lesen"],
            ["заболе́ть", "заболе<b>ва́</b>ть", "krank werden"],
            ["отда́ть", "отда<b>ва́</b>ть", "zurückgeben"]
          ]
        }
      ],
      merke: [
        "Vorsilbe + Verb = perfektiv mit neuer Bedeutung: записа́ть.",
        "Imperfektiv mit -ыва- / -ива- / -ва-: запи́сывать, отдава́ть."
      ],
      aufgaben: [
        { typ: "mc", wort: "записа́ть", frage: "Welcher Aspekt?", optionen: ["perfektiv", "imperfektiv"], richtig: 0, erklaerung: "Vorsilbe + einfaches Verb = perfektiv." },
        { typ: "input", frage: "Bilde das imperfektive Gegenstück zu переписа́ть.", antworten: ["перепи́сывать"], erklaerung: "-ыва-: перепи́сывать." },
        { typ: "input", satz: "Я всегда́ ___ слова́ в тетра́дь.", frage: "„Ich schreibe die Wörter immer ins Heft.“ (immer: imperfektiv, записывать)", antworten: ["запи́сываю"], erklaerung: "Wiederholung: imperfektiv, я запи́сываю." },
        { typ: "input", satz: "Я ___ кни́гу и пошёл спать.", frage: "„Ich habe das Buch zu Ende gelesen und bin schlafen gegangen.“", antworten: ["дочита́л"], erklaerung: "Ergebnis, nacheinander: perfektiv дочита́л." },
        { typ: "input", frage: "Bilde das imperfektive Gegenstück zu отда́ть.", antworten: ["отдава́ть"], erklaerung: "-ва-: отдава́ть." },
        { typ: "input", frage: "Bilde das imperfektive Gegenstück zu записа́ть.", antworten: ["запи́сывать"], erklaerung: "-ыва-: запи́сывать." },
        { typ: "mc", wort: "переде́лывать", frage: "Welcher Aspekt?", optionen: ["imperfektiv", "perfektiv"], richtig: 0, erklaerung: "-ыва- zeigt das imperfektive Gegenstück zu переде́лать." },
        { typ: "input", satz: "Ка́ждую зи́му он ___ .", frage: "„Jeden Winter wird er krank.“ (заболева́ть / заболе́ть)", antworten: ["заболева́ет"], erklaerung: "Wiederholung: imperfektiv заболева́ет." }
      ]
    },
    {
      titel: "Frei schreiben",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Hier schreibst du eigene Sätze. Die App kann sie nicht prüfen: Vergleiche mit der Musterantwort und entscheide selbst, ob deine Antwort passt. Andere Wörter sind erlaubt, solange Fälle und Formen stimmen.</p>"
        }
      ],
      aufgaben: [
        { typ: "frei", frage: "Deine Cousine hat gerade keine Zeit. Was sagt sie dir am Telefon? (zurückrufen)", muster: ["Извини́, я сейча́с не могу́. Я тебе́ перезвоню́ ве́чером."], pruefliste: ["перезвони́ть: perfektive Zukunft перезвоню́"], erklaerung: "пере- = zurück-: перезвони́ть." },
        { typ: "frei", frage: "Erzähl von heute Morgen: verschlafen, schnell aufgeräumt, neue Wörter aufgeschrieben. 2 bis 3 Sätze.", muster: ["Сего́дня я проспа́л. Пото́м я бы́стро убра́л ко́мнату и записа́л но́вые слова́.", "Сего́дня я проспала́. Пото́м я бы́стро убрала́ ко́мнату и записа́ла но́вые слова́."], pruefliste: ["проспа́ть, убра́ть, записа́ть: perfektiv", "Mann -л, Frau -ла"], erklaerung: "Einmalige, abgeschlossene Handlungen nacheinander: perfektiv." },
        { typ: "frei", frage: "Bitte deinen Bruder, dir das Buch zurückzugeben und deine Nummer aufzuschreiben.", muster: ["Отда́й мне, пожа́луйста, кни́гу и запиши́ мой но́мер."], pruefliste: ["Imperativ: отда́й, запиши́"], erklaerung: "от- = zurück, за- = auf-." },
        { typ: "frei", frage: "Erzähl vom Umzug deiner Familie: wann, wohin, wie war es? 2 bis 3 Sätze.", muster: ["В про́шлом году́ мы перее́хали в но́вую кварти́ру. Снача́ла бы́ло тру́дно, но тепе́рь нам нра́вится."], pruefliste: ["перее́хать в + Akkusativ", "в про́шлом году́"], erklaerung: "пере- = um-: перее́хать." }
      ]
    },
    {
      titel: "Lesetext: Ein chaotischer Montag",
      erklaerung: [
        {
          typ: "lesetext",
          titel: "Тру́дный понеде́льник",
          saetze: [
            ["В понеде́льник я проспа́л.", "Am Montag habe ich verschlafen."],
            ["Я бы́стро оде́лся, вы́шел из до́ма и опозда́л на авто́бус.", "Ich habe mich schnell angezogen, bin aus dem Haus gegangen und habe den Bus verpasst."],
            ["На рабо́те я до́лго переде́лывал отчёт.", "Bei der Arbeit habe ich lange den Bericht überarbeitet."],
            ["Ве́чером позвони́ла сестра́, но я не успе́л отве́тить.", "Abends hat meine Schwester angerufen, aber ich bin nicht rechtzeitig rangegangen."],
            ["Я ей перезвони́л, и она́ сказа́ла, что они́ переезжа́ют.", "Ich habe sie zurückgerufen, und sie hat gesagt, dass sie umziehen."],
            ["Я записа́л но́вый а́дрес и обеща́л помо́чь.", "Ich habe die neue Adresse aufgeschrieben und versprochen zu helfen."],
            ["По́здно но́чью я наконе́ц засну́л.", "Spät in der Nacht bin ich endlich eingeschlafen."]
          ],
          woerter: {"оде́лся": "habe mich angezogen", "опозда́л": "bin zu spät gekommen (опозда́ть на авто́бус = den Bus verpassen)", "переде́лывал": "habe überarbeitet", "отчёт": "Bericht", "успе́л": "habe es rechtzeitig geschafft", "обеща́л": "habe versprochen", "наконе́ц": "endlich"}
        }
      ],
      merke: ["про- = verpassen, пере- = noch einmal / zurück / um-, за- = auf- / Beginn."],
      aufgaben: [
        { typ: "mc", frage: "Warum begann der Montag schlecht?", optionen: ["Er hat verschlafen.", "Er war krank.", "Der Bus fiel aus."], richtig: 0, erklaerung: "В понеде́льник я проспа́л." },
        { typ: "input", frage: "Was macht die Familie der Schwester? (deutsch)", antworten: ["Sie ziehen um", "umziehen", "Sie zieht um", "Umzug"], erklaerung: "они́ переезжа́ют = sie ziehen um." },
        { typ: "input", satz: "Я ей ___ .", frage: "„Ich habe sie zurückgerufen.“ Ergänze aus dem Text.", antworten: ["перезвони́л"], erklaerung: "пере- = zurück-: перезвони́ть." },
        { typ: "raster", frage: "Welche Vorsilbe steckt im Verb?", kopf: ["Verb", "Vorsilbe"], zeilen: [["проспа́л", ["про", "про-"]], ["записа́л", ["за", "за-"]], ["перезвони́л", ["пере", "пере-"]]], erklaerung: "про- = verpassen, за- = auf-, пере- = zurück-." },
        { typ: "input", satz: "По́здно но́чью я наконе́ц засну́л.", frage: "Übersetze ins Deutsche.", antworten: ["Spät in der Nacht bin ich endlich eingeschlafen", "Spät nachts bin ich endlich eingeschlafen", "Spät in der Nacht schlief ich endlich ein"], erklaerung: "за- = Beginn: засну́ть = einschlafen." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 15,
    aufgaben: [
      { typ: "luecken", frage: "„Ich rufe dich zurück, schreib meine Nummer auf.“", text: "Я тебе́ {1}, {2} мой но́мер.", luecken: [["перезвоню́"], ["запиши́"]], erklaerung: "пере- = zurück-, за- = auf-." },
      { typ: "luecken", frage: "„Räum das Zimmer auf und ruh dich dann aus.“", text: "{1} ко́мнату, пото́м {2}.", luecken: [["Убери́"], ["отдохни́"]], erklaerung: "убра́ть → убери́, отдохну́ть → отдохни́." },
      { typ: "input", satz: "Я вчера́ ___ и не пошёл на рабо́ту.", frage: "„Ich bin gestern krank geworden und nicht zur Arbeit gegangen.“", antworten: ["заболе́л"], erklaerung: "за- = Beginn: заболе́л." },
      { typ: "input", frage: "„Schreib die Adresse auf!“ (ты) Schreib es auf Russisch.", antworten: ["Запиши́ а́дрес"], erklaerung: "записа́ть → запиши́." },
      { typ: "raster", frage: "Ordne zu.", kopf: ["Deutsch", "Russisch (perfektiv)"], zeilen: [["umziehen", ["перее́хать"]], ["verschlafen", ["проспа́ть"]], ["unterschreiben", ["подписа́ть"]], ["zurückgeben", ["отда́ть"]]], erklaerung: "пере-, про-, под-, от-." },
      { typ: "mc", wort: "проспа́ть", frage: "„Er hat verschlafen.“", optionen: ["Он проспа́л.", "Он заспа́л.", "Он переспа́л."], richtig: 0, erklaerung: "проспа́ть = verschlafen. переспа́ть bedeutet etwas anderes." },
      { typ: "reihenfolge", frage: "Bilde: „Gib mir bitte das Geld zurück.“", teile: ["Отда́й", "мне,", "пожа́луйста,", "де́ньги."], erklaerung: "от- = zurück: отда́ть." }
    ]
  },
  wiederholung: [
    { lektion: "28b", typ: "input", satz: "Он ___ домо́й в шесть.", frage: "„Er ist um sechs nach Hause gekommen.“ (прийти́)", antworten: ["пришёл"], erklaerung: "при- = an-, her-: пришёл." },
    { lektion: "25", typ: "mc", frage: "„Ich habe den ganzen Tag gelesen.“", optionen: ["Я чита́л весь день.", "Я прочита́л весь день."], richtig: 0, erklaerung: "Dauer: imperfektiv." },
    { lektion: "34", typ: "input", wort: "учи́тель", frage: "Was bedeutet das?", antworten: ["Lehrer"], erklaerung: "-тель = Person." }
  ]
});
