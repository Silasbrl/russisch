// Lektion 38 (Modul 3, B1): Aspekte sicher anwenden. Ergänzung ohne Wortblock, Titel und Ziel in index.js.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "38",
  einleitung:
    "<p>Die Grundregeln der Aspekte kennst du aus den Lektionen 25 und 26. Hier kommen die Fälle, in denen auch Fortgeschrittene stolpern: Verneinung, нельзя́ und „war da, ist wieder weg“.</p>",
  abschnitte: [
    {
      titel: "Verneinung: Не звони́! oder Не упади́!",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Fall", "Aspekt", "Beispiel"],
          zeilen: [
            ["Verbot, Rat: Tu das nicht!", "imperfektiv", "Не звони́ ему́! Не покупа́й хлеб, у нас есть."],
            ["Warnung: Pass auf, dass nicht …!", "perfektiv", "Не упади́! (Fall nicht hin!) Не забу́дь ключ!"],
            ["не на́до / не ну́жно + Infinitiv", "imperfektiv", "Не на́до покупа́ть. (Du musst nicht kaufen.)"]
          ]
        }
      ],
      merke: [
        "Не + imperfektiv = Tu das nicht: Не звони́!",
        "Не + perfektiv = Warnung: Не забу́дь! Не упади́!",
        "не на́до + imperfektiv."
      ],
      aufgaben: [
        { typ: "mc", frage: "„Vergiss den Schlüssel nicht!“ (Warnung)", optionen: ["Не забу́дь ключ!", "Не забыва́й ключ!"], richtig: 0, erklaerung: "Warnung: не + perfektiv." },
        { typ: "mc", frage: "„Kauf kein Brot, wir haben welches.“", optionen: ["Не покупа́й хлеб, у нас есть.", "Не купи́ хлеб, у нас есть."], richtig: 0, erklaerung: "Rat, es nicht zu tun: не + imperfektiv." },
        { typ: "input", satz: "Не на́до ___ , я уже́ всё сде́лал.", frage: "„Du musst nicht helfen, ich habe schon alles gemacht.“ (помога́ть / помо́чь)", antworten: ["помога́ть"], erklaerung: "не на́до + imperfektiv." },
        { typ: "input", satz: "Осторо́жно, не ___ !", frage: "„Vorsicht, fall nicht hin!“ (упа́сть)", antworten: ["упади́"], erklaerung: "Warnung: perfektiv упади́." }
      ]
    },
    {
      titel: "нельзя́: verboten oder unmöglich?",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Satz", "Bedeutung", "Aspekt"],
          zeilen: [
            ["Здесь нельзя́ <b>кури́ть</b>.", "Hier darf man nicht rauchen.", "imperfektiv = verboten"],
            ["Окно́ нельзя́ <b>откры́ть</b>.", "Das Fenster lässt sich nicht öffnen.", "perfektiv = unmöglich"],
            ["Тебе́ нельзя́ <b>есть</b> сла́дкое.", "Du darfst nichts Süßes essen.", "imperfektiv = verboten"]
          ]
        }
      ],
      merke: [
        "нельзя́ + imperfektiv = darf man nicht.",
        "нельзя́ + perfektiv = geht nicht, ist unmöglich."
      ],
      aufgaben: [
        { typ: "mc", frage: "„Hier darf man nicht parken.“", optionen: ["Здесь нельзя́ ста́вить маши́ну.", "Здесь нельзя́ поста́вить маши́ну."], richtig: 0, erklaerung: "Verbot: imperfektiv. поста́вить hieße „es ist kein Platz“." },
        { typ: "input", satz: "Дверь нельзя́ откры́ть.", frage: "Übersetze ins Deutsche.", antworten: ["Die Tür lässt sich nicht öffnen", "Man kann die Tür nicht öffnen", "Die Tür kann man nicht öffnen", "Die Tür geht nicht auf"], erklaerung: "perfektiv: unmöglich." },
        { typ: "input", satz: "Ба́бушке нельзя́ ___ сла́дкое.", frage: "„Oma darf nichts Süßes essen.“ (есть / съесть)", antworten: ["есть"], erklaerung: "Verbot: imperfektiv есть." }
      ]
    },
    {
      titel: "Пришёл oder приходи́л? War da, ist wieder weg",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Imperfektiv in der Vergangenheit kann bedeuten: Es ist passiert, aber das Ergebnis ist <strong>wieder rückgängig</strong>. Perfektiv heißt: Das Ergebnis besteht noch.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["imperfektiv (wieder weg)", "perfektiv (Ergebnis besteht)"],
          zeilen: [
            ["Ко мне приходи́л брат. (Er war da, ist wieder gegangen.)", "Ко мне пришёл брат. (Er ist jetzt da.)"],
            ["Ты открыва́л окно́? (Es ist jetzt wieder zu.)", "Ты откры́л окно́? (Es ist jetzt offen.)"],
            ["Я брал твою́ кни́гу. (habe sie zurückgegeben)", "Я взял твою́ кни́гу. (habe sie noch)"]
          ]
        }
      ],
      merke: [
        "imperfektiv: Es war so, ist aber wieder vorbei: Брат приходи́л.",
        "perfektiv: Das Ergebnis besteht: Брат пришёл (er ist hier)."
      ],
      aufgaben: [
        { typ: "mc", frage: "Der Onkel war gestern zu Besuch und ist wieder gefahren. Was sagst du?", optionen: ["Вчера́ к нам приезжа́л дя́дя.", "Вчера́ к нам прие́хал дя́дя."], richtig: 0, erklaerung: "Er ist wieder weg: imperfektiv приезжа́л." },
        { typ: "mc", frage: "Im Zimmer ist es kalt, das Fenster steht offen. Du fragst:", optionen: ["Кто откры́л окно́?", "Кто открыва́л окно́?"], richtig: 0, erklaerung: "Das Fenster ist noch offen: perfektiv." },
        { typ: "input", satz: "Я брал твою́ кни́гу.", frage: "Übersetze ins Deutsche (du hast sie zurückgegeben).", antworten: ["Ich hatte dein Buch", "Ich habe mir dein Buch geliehen", "Ich hatte mir dein Buch geliehen", "Ich habe dein Buch genommen"], erklaerung: "imperfektiv: Ergebnis rückgängig, das Buch ist zurück." },
        { typ: "input", satz: "Смотри́, к нам ___ ба́бушка!", frage: "„Schau, Oma ist (zu uns) gekommen!“ (sie ist jetzt da)", antworten: ["пришла́"], erklaerung: "Sie ist jetzt hier: perfektiv пришла́." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "luecken", frage: "„Ruf ihn nicht an! Und vergiss das Brot nicht!“", text: "Не {1} ему́! И не {2} хлеб!", luecken: [["звони́"], ["забу́дь"]], erklaerung: "Verbot: imperfektiv, Warnung: perfektiv." }
    ]
  },
  wiederholung: [
    { lektion: "26", typ: "mc", frage: "„Morgen werde ich den Brief schreiben (fertig).“", optionen: ["За́втра я напишу́ письмо́.", "За́втра я бу́ду написа́ть письмо́."], richtig: 0, erklaerung: "Nie бу́ду + perfektiv." },
    { lektion: "27", typ: "mc", frage: "Einladung: „Setzen Sie sich!“", optionen: ["Сади́тесь!", "Ся́дьте!"], richtig: 0, erklaerung: "Einladung: imperfektiv." },
    { lektion: "22", typ: "input", satz: "Здесь ___ кури́ть.", frage: "„Hier darf man nicht rauchen.“", antworten: ["нельзя́"], erklaerung: "нельзя́ = darf man nicht." }
  ]
});
