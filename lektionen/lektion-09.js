// Lektion 9: Fragen und Verneinung. Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 11 (где, куда́, отку́да, когда́, почему́, заче́м, ско́лько, како́й, чей, не, ни, никто́, ничто́, никогда́, ли,
// наоборо́т, расска́зывать, я́сно, сра́зу, поня́тный …) und früher.
// Neu als feste Form eingeführt: ничего́ (nichts, in verneinten Sätzen).
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "9",
  einleitung:
    "<p>Mit den Verben aus Lektion 7 und 8 kannst du jetzt richtige Fragen stellen: wo, wann, warum? " +
    "Außerdem lernst du, Sätze zu <strong>verneinen</strong>. Das geht im Russischen mit einem einzigen Wort, <strong>не</strong>.</p>",
  abschnitte: [
    {
      titel: "Fragewörter",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch", "Beispiel"],
          zeilen: [
            ["кто", "wer", "Кто э́то?"],
            ["что", "was", "Что ты де́лаешь?"],
            ["где", "wo", "Где ты живёшь?"],
            ["когда́", "wann", "Когда́ ты рабо́таешь?"],
            ["как", "wie", "Как дела́?"],
            ["почему́", "warum", "Почему́ ты не спишь?"],
            ["ско́лько", "wie viel", "Ско́лько?"],
            ["куда́", "wohin", "Куда́?"],
            ["отку́да", "woher", "Отку́да ты?"]
          ]
        },
        {
          typ: "text",
          html: "<p>Das Fragewort steht am Anfang, danach bleibt die Wortstellung wie im Aussagesatz: <strong>Где ты живёшь?</strong> (wörtlich „Wo du wohnst?“). " +
            "Anders als im Deutschen musst du Verb und Person nicht tauschen.</p>" +
            "<p>Achte auf где (wo) und куда́ (wohin): Russisch unterscheidet das wie das Deutsche. Antworten auf куда́ und отку́да kommen in späteren Lektionen.</p>"
        }
      ],
      merke: [
        "Fragewort vorn, dann normale Wortstellung: Где ты живёшь?",
        "где = wo, куда́ = wohin, отку́да = woher.",
        "когда́ = wann, почему́ = warum, ско́лько = wie viel."
      ],
      links: [{ typ: "detail", ziel: "fragen", text: "Ausführlich erklärt: како́й, чей und Fragen mit ли" }],
      aufgaben: [
        { typ: "mc", wort: "когда́", frage: "Was bedeutet das?", optionen: ["wann", "wo", "warum", "wie"], richtig: 0, erklaerung: "когда́ = wann." },
        { typ: "mc", wort: "почему́", frage: "Was bedeutet das?", optionen: ["warum", "wann", "wohin", "wie viel"], richtig: 0, erklaerung: "почему́ = warum." },
        { typ: "mc", wort: "куда́", frage: "Was bedeutet das?", optionen: ["wohin", "wo", "woher", "wann"], richtig: 0, erklaerung: "куда́ = wohin. где = wo." },
        { typ: "mc", satz: "___ ты живёшь? – Здесь.", frage: "Welches Fragewort passt?", optionen: ["Где", "Куда́", "Когда́", "Кто"], richtig: 0, erklaerung: "Antwort „hier“: gefragt ist „wo“, also где." },
        { typ: "mc", satz: "___ ты рабо́таешь? – Сего́дня.", frage: "Welches Fragewort passt?", optionen: ["Когда́", "Где", "Как", "Почему́"], richtig: 0, erklaerung: "Antwort „heute“: gefragt ist „wann“, also когда́." },
        { typ: "mc", satz: "___ дела́? – Хорошо́.", frage: "Welches Fragewort passt?", optionen: ["Как", "Что", "Где", "Ско́лько"], richtig: 0, erklaerung: "Как дела́? = Wie geht's?" },
        { typ: "input", satz: "Когда́ ты рабо́таешь?", frage: "Übersetze ins Deutsche.", antworten: ["Wann arbeitest du"], erklaerung: "Fragewort vorn, sonst normale Wortstellung." },
        { typ: "input", wort: "отку́да", frage: "Was bedeutet das? (auf Deutsch)", antworten: ["woher"], erklaerung: "отку́да = woher." },
        { typ: "reihenfolge", frage: "Bilde die Frage: „Wo wohnst du?“", teile: ["Где", "ты", "живёшь?"], erklaerung: "Где ты живёшь? Wörtlich „Wo du wohnst?“." },
        { typ: "reihenfolge", frage: "Bilde die Frage: „Was macht Oma?“", teile: ["Что", "де́лает", "ба́бушка?"], erklaerung: "Что де́лает ба́бушка? Bei Nomen steht das Verb oft vor dem Subjekt, Что ба́бушка де́лает? geht aber auch." }
      ]
    },
    {
      titel: "Verneinung mit не",
      erklaerung: [
        {
          typ: "text",
          html: "<p><strong>не</strong> (nicht) steht direkt <strong>vor dem Wort</strong>, das verneint wird, meist vor dem Verb. " +
            "Das unbetonte е klingt fast wie i: „ni“.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Я не зна́ю.", "Ich weiß (es) nicht."],
            ["Он не рабо́тает.", "Er arbeitet nicht."],
            ["Я не понима́ю.", "Ich verstehe nicht."],
            ["Э́то не чай, э́то сок.", "Das ist kein Tee, das ist Saft."],
            ["Нет, я не хочу́.", "Nein, ich will nicht."]
          ]
        },
        {
          typ: "text",
          html: "<p>Russisch hat kein eigenes Wort für „kein“ vor Nomen. Э́то не чай heißt „Das ist <em>kein</em> Tee“. " +
            "<strong>нет</strong> ist das Wort für „nein“ als Antwort, <strong>не</strong> verneint im Satz. Oft kommt beides: Нет, я не зна́ю.</p>"
        }
      ],
      merke: [
        "не direkt vor das verneinte Wort: Я не зна́ю.",
        "Э́то не чай. = Das ist kein Tee.",
        "нет = nein (Antwort), не = nicht (im Satz)."
      ],
      aufgaben: [
        { typ: "reihenfolge", frage: "Bilde: „Ich verstehe nicht.“", teile: ["Я", "не", "понима́ю."], erklaerung: "не steht direkt vor dem Verb." },
        { typ: "reihenfolge", frage: "Bilde: „Papa arbeitet heute nicht.“", teile: ["Па́па", "сего́дня", "не", "рабо́тает."], erklaerung: "не vor рабо́тает, weil das Arbeiten verneint wird. Auch Сего́дня па́па не рабо́тает. ist möglich." },
        { typ: "input", satz: "Я не зна́ю.", frage: "Übersetze ins Deutsche.", antworten: ["Ich weiß nicht", "Ich weiß es nicht", "Ich weiss nicht", "Ich weiss es nicht", "Keine Ahnung"], erklaerung: "не = nicht." },
        { typ: "input", satz: "Э́то не чай.", frage: "Übersetze ins Deutsche.", antworten: ["Das ist kein Tee", "Das ist nicht Tee", "Das ist nicht der Tee"], erklaerung: "не vor einem Nomen heißt auf Deutsch oft „kein“." },
        { typ: "mc", satz: "Ты понима́ешь? – ___, я не понима́ю.", frage: "Was gehört in die Lücke?", optionen: ["Нет", "Не", "Да"], richtig: 0, erklaerung: "Als Antwort „nein“: нет. не steht dann im Satz." },
        { typ: "mc", satz: "Почему́ ты не спишь?", frage: "Was bedeutet das?", optionen: ["Warum schläfst du nicht?", "Warum schläfst du?", "Wann schläfst du?"], richtig: 0, erklaerung: "почему́ = warum, не спишь = schläfst nicht." },
        { typ: "mc", frage: "Fehler finden: In welchem Satz steht не an der falschen Stelle?", optionen: ["Я зна́ю не.", "Я не зна́ю.", "Он не рабо́тает.", "Мы не спим."], richtig: 0, erklaerung: "не steht vor dem Verb: Я не зна́ю." },
        { typ: "mc", satz: "Э́то не кни́га, э́то письмо́.", frage: "Was bedeutet das?", optionen: ["Das ist kein Buch, das ist ein Brief.", "Das ist ein Buch und ein Brief.", "Das ist nicht hier, das ist dort."], richtig: 0, erklaerung: "не кни́га = kein Buch. письмо́ = Brief." }
      ]
    },
    {
      titel: "Niemand, nie, nichts",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Wörter mit <strong>ни-</strong> bedeuten „niemand, nie, nichts“. Anders als im Deutschen braucht der Satz <strong>trotzdem не</strong> vor dem Verb. " +
            "Diese doppelte Verneinung ist im Russischen ganz normal und richtig.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Wort", "Beispiel", "Deutsch"],
          zeilen: [
            ["никто́ (niemand)", "Никто́ не зна́ет.", "Niemand weiß es."],
            ["никогда́ (nie)", "Ба́бушка никогда́ не отдыха́ет.", "Oma ruht sich nie aus."],
            ["ничего́ (nichts)", "Я ничего́ не понима́ю.", "Ich verstehe nichts."]
          ]
        },
        {
          typ: "text",
          html: "<p>Im Wörterbuch steht für „nichts“ ничто́. Im verneinten Satz brauchst du aber fast immer die Form <strong>ничего́</strong>, gesprochen „nitschewo“ (г wie w). " +
            "Ничего́! allein heißt im Alltag auch „Macht nichts!“ oder „Geht so.“</p>"
        }
      ],
      merke: [
        "ни-Wort + не: Никто́ не зна́ет. Я никогда́ не сплю.",
        "nichts im Satz: ничего́ (sprich „nitschewo“).",
        "Ничего́! = Macht nichts! / Geht so."
      ],
      aufgaben: [
        { typ: "mc", satz: "Никто́ ___ зна́ет.", frage: "„Niemand weiß es.“ Was fehlt?", optionen: ["не", "нет", "ни", "nichts, der Satz ist fertig"], richtig: 0, erklaerung: "Doppelte Verneinung: никто́ + не." },
        { typ: "mc", satz: "Я ничего́ не понима́ю.", frage: "Was bedeutet das?", optionen: ["Ich verstehe nichts.", "Ich verstehe alles.", "Ich verstehe nicht immer."], richtig: 0, erklaerung: "ничего́ не = nichts." },
        { typ: "mc", wort: "никогда́", frage: "Was bedeutet das?", optionen: ["nie", "niemand", "nichts", "nicht jetzt"], richtig: 0, erklaerung: "никогда́ = nie, niemals (когда́ = wann)." },
        { typ: "mc", wort: "ничего́", frage: "Wie spricht man das aus?", optionen: ["nitschewo", "nitschego", "nitscheko"], richtig: 0, erklaerung: "Das г klingt hier wie w, wie bei его́ und сего́дня." },
        { typ: "reihenfolge", frage: "Bilde: „Oma ruht sich nie aus.“", teile: ["Ба́бушка", "никогда́", "не", "отдыха́ет."], erklaerung: "никогда́ + не vor dem Verb." },
        { typ: "input", satz: "Никто́ не зна́ет.", frage: "Übersetze ins Deutsche.", antworten: ["Niemand weiß es", "Niemand weiß", "Keiner weiß es", "Keiner weiß", "Niemand weiss es", "Niemand weiss", "Keiner weiss es", "Keiner weiss"], erklaerung: "Im Deutschen nur eine Verneinung: „Niemand weiß es.“" },
        { typ: "input", satz: "Он никогда́ не звони́т.", frage: "Übersetze ins Deutsche.", antworten: ["Er ruft nie an", "Er ruft niemals an", "Er telefoniert nie", "Er telefoniert niemals"], erklaerung: "никогда́ не = nie." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz ist falsch?", optionen: ["Никто́ зна́ет.", "Никто́ не зна́ет.", "Я ничего́ не зна́ю.", "Я никогда́ не зна́ю."], richtig: 0, erklaerung: "Es fehlt не: Никто́ не зна́ет." }
      ]
    },
    {
      titel: "Kurz antworten",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch", "wann?"],
          zeilen: [
            ["Да. / Нет.", "Ja. / Nein.", "einfache Antwort"],
            ["Я́сно.", "Klar. / Verstanden.", "man hat etwas verstanden"],
            ["Наоборо́т!", "Im Gegenteil!", "man widerspricht"],
            ["Не зна́ю.", "Weiß nicht.", "kurz, ohne я"],
            ["Ничего́.", "Macht nichts. / Geht so.", "als Trost oder auf Как дела́?"]
          ]
        }
      ],
      merke: ["Я́сно = klar, verstanden. Наоборо́т = im Gegenteil."],
      aufgaben: [
        { typ: "mc", satz: "Ты не понима́ешь? – ___ , я всё понима́ю!", frage: "„Im Gegenteil, ich verstehe alles!“ Was passt?", optionen: ["Наоборо́т", "Я́сно", "Ничего́"], richtig: 0, erklaerung: "наоборо́т = im Gegenteil. всё = alles." },
        { typ: "mc", satz: "Как дела́? – Ничего́.", frage: "Was heißt die Antwort hier?", optionen: ["Geht so.", "Nichts.", "Sehr gut!"], richtig: 0, erklaerung: "Auf Как дела́? heißt Ничего́ etwa „geht so, ganz okay“." },
        { typ: "input", wort: "я́сно", frage: "Was bedeutet das? (auf Deutsch)", antworten: ["klar", "verstanden", "alles klar", "verständlich"], erklaerung: "я́сно = klar, verstanden." },
        { typ: "reihenfolge", frage: "Bring den Mini-Dialog in die richtige Reihenfolge.", teile: ["Где ма́ма?", "Не зна́ю.", "Я́сно."], erklaerung: "Frage, kurze Antwort ohne я, Reaktion." }
      ]
    }
  ],
  details: {
    fragen: {
      titel: "како́й, чей und Fragen mit ли",
      erklaerung: [
        {
          typ: "text",
          html: "<p><strong>како́й</strong> (welcher, was für ein) und <strong>чей</strong> (wessen) passen ihre Endung an das Nomen an, wie мой aus Lektion 6. Die Formen lernst du später, zum Wiedererkennen:</p>"
        },
        {
          typ: "tabelle",
          kopf: ["", "männlich", "weiblich", "sächlich", "Mehrzahl"],
          zeilen: [
            ["welcher", "како́й", "кака́я", "како́е", "каки́е"],
            ["wessen", "чей", "чья", "чьё", "чьи"]
          ]
        },
        {
          typ: "text",
          html: "<p>Beispiel: <strong>Чей э́то телефо́н?</strong> (Wessen Telefon ist das?) – <strong>Мой.</strong></p>" +
            "<p>Das Wörtchen <strong>ли</strong> macht aus einem Satz eine Ja-Nein-Frage, vor allem in „ob“-Sätzen und in Texten: Я не зна́ю, до́ма ли он. (Ich weiß nicht, ob er zu Hause ist.) " +
            "Im Gespräch reicht für Ja-Nein-Fragen die Stimme.</p>"
        }
      ],
      merke: [
        "како́й und чей richten sich nach dem Nomen wie мой.",
        "ли = ob, im Alltag selten nötig."
      ]
    }
  },
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", satz: "___ ты не рабо́таешь? – Я сего́дня отдыха́ю.", frage: "Welches Fragewort passt?", optionen: ["Почему́", "Где", "Кто", "Ско́лько"], richtig: 0, erklaerung: "Die Antwort nennt einen Grund: почему́ = warum." },
      { typ: "input", satz: "Где ты живёшь? – Я не зна́ю!", frage: "Übersetze die Antwort ins Deutsche.", antworten: ["Ich weiß nicht", "Ich weiß es nicht", "Ich weiss nicht", "Ich weiss es nicht", "Keine Ahnung"], erklaerung: "не зна́ю = weiß nicht." }
    ]
  },
  wiederholung: [
    { lektion: "8", typ: "mc", satz: "Я ___ по-ру́сски.", frage: "„Ich spreche Russisch.“ Welche Form passt?", optionen: ["говорю́", "говори́т", "говори́шь", "говоря́т"], richtig: 0, erklaerung: "я → говорю́." },
    { lektion: "8", typ: "mc", satz: "Он ___ чай.", frage: "„Er trinkt Tee.“ Welche Form passt?", optionen: ["пьёт", "пит", "пьёшь", "пьют"], richtig: 0, erklaerung: "пить → он пьёт." },
    { lektion: "7", typ: "mc", satz: "Мы ___ .", frage: "„Wir warten.“ Welche Form passt?", optionen: ["ждём", "ждут", "жду", "ждёте"], richtig: 0, erklaerung: "мы ждём." },
    { lektion: "D2", typ: "mc", wort: "иногда́", frage: "Was bedeutet das?", optionen: ["manchmal", "immer", "zusammen", "jetzt"], richtig: 0, erklaerung: "иногда́ = manchmal." }
  ]
});
