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
        { typ: "raster", frage: "Welche Vorsilbe passt?", kopf: ["Deutsch", "Verb"], zeilen: [["abschreiben", ["переписа́ть"]], ["unterschreiben", ["подписа́ть"]], ["beschreiben", ["описа́ть"]]], erklaerung: "пере- = neu / ab-, под- = unter, о- = be-." }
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
        { typ: "input", satz: "Отда́й мне кни́гу!", frage: "Übersetze ins Deutsche.", antworten: ["Gib mir das Buch zurück", "Gib mir das Buch wieder"], erklaerung: "от- = zurück: отда́ть." }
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
        { typ: "input", satz: "Я ___ кни́гу и пошёл спать.", frage: "„Ich habe das Buch zu Ende gelesen und bin schlafen gegangen.“", antworten: ["дочита́л"], erklaerung: "Ergebnis, nacheinander: perfektiv дочита́л." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "luecken", frage: "„Ich rufe dich zurück, schreib meine Nummer auf.“", text: "Я тебе́ {1}, {2} мой но́мер.", luecken: [["перезвоню́"], ["запиши́"]], erklaerung: "пере- = zurück-, за- = auf-." }
    ]
  },
  wiederholung: [
    { lektion: "28b", typ: "input", satz: "Он ___ домо́й в шесть.", frage: "„Er ist um sechs nach Hause gekommen.“ (прийти́)", antworten: ["пришёл"], erklaerung: "при- = an-, her-: пришёл." },
    { lektion: "25", typ: "mc", frage: "„Ich habe den ganzen Tag gelesen.“", optionen: ["Я чита́л весь день.", "Я прочита́л весь день."], richtig: 0, erklaerung: "Dauer: imperfektiv." },
    { lektion: "34", typ: "input", wort: "учи́тель", frage: "Was bedeutet das?", antworten: ["Lehrer"], erklaerung: "-тель = Person." }
  ]
});
