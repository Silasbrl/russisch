// Lektion 10: Wortstellung, и/а/но/или. Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 12 (но, и́ли, потому́ что, поэ́тому, е́сли, что́бы, тогда́, ещё, уже́, то́лько, сосе́д, пи́во, настрое́ние …) und früher.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "10",
  einleitung:
    "<p>Bisher waren deine Sätze kurz. Jetzt verbindest du sie: und, aber, oder, weil, deshalb. " +
    "Außerdem siehst du, warum die Wortstellung im Russischen so frei ist und was trotzdem zählt.</p>",
  abschnitte: [
    {
      titel: "и und и́ли",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Wort", "Bedeutung", "Beispiel"],
          zeilen: [
            ["и", "und", "Ма́ма и па́па до́ма."],
            ["и́ли", "oder", "Чай и́ли сок?"],
            ["и … и …", "sowohl … als auch", "И ма́ма, и па́па рабо́тают."]
          ]
        },
        {
          typ: "text",
          html: "<p>и verbindet einfach zwei Dinge oder zwei Sätze. Vor и steht kein Komma, wenn es zwei Satzteile verbindet. " +
            "Mit и́ли fragt man nach einer Auswahl: <strong>Ты рабо́таешь и́ли отдыха́ешь?</strong> (Arbeitest du oder ruhst du dich aus?)</p>"
        }
      ],
      merke: [
        "и = und, и́ли = oder.",
        "Чай и́ли сок? – Чай, пожа́луйста."
      ],
      aufgaben: [
        { typ: "mc", wort: "и́ли", frage: "Was bedeutet das?", optionen: ["oder", "und", "aber", "weil"], richtig: 0, erklaerung: "и́ли = oder." },
        { typ: "mc", satz: "Чай ___ сок?", frage: "„Tee oder Saft?“ Was passt?", optionen: ["и́ли", "и", "но"], richtig: 0, erklaerung: "Auswahl: и́ли." },
        { typ: "mc", satz: "Брат ___ сестра́ живу́т здесь.", frage: "„Bruder und Schwester wohnen hier.“ Was passt?", optionen: ["и", "и́ли", "но"], richtig: 0, erklaerung: "Beides zusammen: и." },
        { typ: "input", satz: "Ты рабо́таешь и́ли отдыха́ешь?", frage: "Übersetze ins Deutsche.", antworten: ["Arbeitest du oder ruhst du dich aus", "Arbeitest du oder entspannst du", "Arbeitest du oder erholst du dich", "Arbeitest du oder ruhst du"], erklaerung: "и́ли = oder." },
        { typ: "reihenfolge", frage: "Bilde: „Sowohl Mama als auch Papa arbeiten.“", teile: ["И", "ма́ма,", "и", "па́па", "рабо́тают."], erklaerung: "и …, и … = sowohl … als auch." },
        { typ: "input", satz: "Чай и́ли сок?", frage: "Übersetze ins Deutsche.", antworten: ["Tee oder Saft"], erklaerung: "и́ли = oder." }
      ]
    },
    {
      titel: "а oder но?",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Beide werden oft mit „aber“ übersetzt, sind aber verschieden:</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Wort", "Idee", "Beispiel"],
          zeilen: [
            ["а", "Gegenüberstellung: das eine, das andere dagegen", "Я рабо́таю, а он отдыха́ет. (Ich arbeite, und er ruht sich aus.)"],
            ["но", "Widerspruch: trotzdem, entgegen der Erwartung", "Я понима́ю, но не говорю́. (Ich verstehe, aber spreche nicht.)"]
          ]
        },
        {
          typ: "text",
          html: "<p>Faustregel: Werden zwei <strong>verschiedene</strong> Personen oder Dinge verglichen, nimm <strong>а</strong>. " +
            "Passt „trotzdem“ in den Satz, nimm <strong>но</strong>. Auch die Rückfrage А ты? (Und du?) benutzt а.</p>" +
            "<p>Mitten im Satz steht vor а und но immer ein <strong>Komma</strong> (nicht am Satzanfang: А ты?).</p>"
        }
      ],
      merke: [
        "а = Gegenüberstellung (ich – er): Я рабо́таю, а он отдыха́ет.",
        "но = aber, trotzdem: Я понима́ю, но не говорю́.",
        "Komma vor а und но."
      ],
      links: [{ typ: "detail", ziel: "ano", text: "Ausführlich erklärt: а, но und и im Vergleich" }],
      aufgaben: [
        { typ: "mc", satz: "Я рабо́таю, ___ брат отдыха́ет.", frage: "Was passt?", optionen: ["а", "но", "и́ли"], richtig: 0, erklaerung: "Zwei Personen werden gegenübergestellt: а." },
        { typ: "mc", satz: "Я понима́ю, ___ не говорю́.", frage: "Was passt?", optionen: ["но", "а", "и́ли"], richtig: 0, erklaerung: "„Ich verstehe, spreche aber trotzdem nicht“: но." },
        { typ: "mc", satz: "Он хо́чет спать, ___ рабо́тает.", frage: "Was passt?", optionen: ["но", "а", "и́ли"], richtig: 0, erklaerung: "Er will schlafen, arbeitet aber trotzdem: но." },
        { typ: "mc", satz: "Ма́ма гото́вит, ___ па́па чита́ет.", frage: "Was passt?", optionen: ["а", "но", "и́ли"], richtig: 0, erklaerung: "Zwei Personen, jede macht etwas anderes: а." },
        { typ: "mc", satz: "Хорошо́, спаси́бо. ___ ты?", frage: "„Gut, danke. Und du?“ Was passt?", optionen: ["А", "Но", "И́ли"], richtig: 0, erklaerung: "Die Rückfrage geht immer mit а: А ты?" },
        { typ: "input", satz: "Я понима́ю, но не говорю́.", frage: "Übersetze ins Deutsche.", antworten: ["Ich verstehe, aber ich spreche nicht", "Ich verstehe, aber spreche nicht", "Ich verstehe es, aber ich spreche nicht", "Ich verstehe, spreche aber nicht", "Ich verstehe aber spreche nicht", "Ich verstehe aber ich spreche nicht"], erklaerung: "но = aber (trotzdem)." },
        { typ: "reihenfolge", frage: "Bilde: „Ich arbeite, und er ruht sich aus.“", teile: ["Я", "рабо́таю,", "а", "он", "отдыха́ет."], erklaerung: "Gegenüberstellung: а." },
        { typ: "mc", frage: "Fehler finden: In welchem Satz passt das Bindewort nicht?", optionen: ["Он хо́чет спать, и́ли рабо́тает.", "Он хо́чет спать, но рабо́тает.", "Я рабо́таю, а он спит.", "Я понима́ю, но не говорю́."], richtig: 0, erklaerung: "Er will schlafen, arbeitet aber trotzdem: Hier braucht es но." }
      ]
    },
    {
      titel: "потому́ что und поэ́тому",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Wort", "Bedeutung", "Beispiel"],
          zeilen: [
            ["потому́ что", "weil", "Я не сплю, потому́ что рабо́таю."],
            ["поэ́тому", "deshalb", "Я рабо́таю, поэ́тому не сплю."]
          ]
        },
        {
          typ: "text",
          html: "<p>Auf die Frage <strong>Почему́?</strong> antwortet man mit <strong>Потому́ что …</strong> " +
            "Die Wortstellung bleibt nach потому́ что ganz normal. Das Verb wandert nicht ans Ende wie im Deutschen nach „weil“.</p>" +
            "<p>Bei потому́ что spricht man das ч wie sch: „patamu schto“.</p>"
        }
      ],
      merke: [
        "потому́ что = weil (Grund), поэ́тому = deshalb (Folge).",
        "Почему́? – Потому́ что …",
        "Nach потому́ что normale Wortstellung."
      ],
      aufgaben: [
        { typ: "mc", satz: "Я не сплю, ___ рабо́таю.", frage: "„Ich schlafe nicht, weil ich arbeite.“ Was passt?", optionen: ["потому́ что", "поэ́тому", "но"], richtig: 0, erklaerung: "Grund: потому́ что = weil." },
        { typ: "mc", satz: "Я рабо́таю, ___ не сплю.", frage: "„Ich arbeite, deshalb schlafe ich nicht.“ Was passt?", optionen: ["поэ́тому", "потому́ что", "и́ли"], richtig: 0, erklaerung: "Folge: поэ́тому = deshalb." },
        { typ: "mc", satz: "Почему́ ты до́ма? – ___ я отдыха́ю.", frage: "Was passt?", optionen: ["Потому́ что", "Поэ́тому", "И́ли"], richtig: 0, erklaerung: "Antwort auf почему́: потому́ что." },
        { typ: "input", satz: "Я до́ма, потому́ что я отдыха́ю.", frage: "Übersetze ins Deutsche.", antworten: ["Ich bin zu Hause, weil ich mich ausruhe", "Ich bin zuhause, weil ich mich ausruhe", "Ich bin zu Hause, weil ich mich erhole", "Ich bin zu Hause, weil ich entspanne", "Ich bin daheim, weil ich mich ausruhe"], erklaerung: "Im Deutschen wandert das Verb nach „weil“ ans Ende, im Russischen nicht." },
        { typ: "reihenfolge", frage: "Bilde: „Er arbeitet, deshalb schläft er nicht.“", teile: ["Он", "рабо́тает,", "поэ́тому", "не", "спит."], erklaerung: "поэ́тому leitet die Folge ein." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz ergibt keinen Sinn?", optionen: ["Я хочу́ спать, поэ́тому я рабо́таю.", "Я хочу́ спать, но я рабо́таю.", "Я не сплю, потому́ что рабо́таю.", "Я рабо́таю, поэ́тому не сплю."], richtig: 0, erklaerung: "„Ich will schlafen, deshalb arbeite ich“ passt nicht. Richtig wäre но (aber)." }
      ]
    },
    {
      titel: "Freie Wortstellung, aber das Neue kommt ans Ende",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Weil die Endungen zeigen, wer was tut, ist die Wortstellung im Russischen ziemlich frei. Grundregel: Die <strong>neue, wichtige Information steht am Ende</strong>.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Frage", "Antwort", "Was ist neu?"],
          zeilen: [
            ["Где ма́ма?", "Ма́ма до́ма.", "wo: до́ма"],
            ["Кто до́ма?", "До́ма ма́ма.", "wer: ма́ма"]
          ]
        },
        {
          typ: "text",
          html: "<p>Kleine Wörter wie <strong>уже́</strong> (schon), <strong>ещё</strong> (noch) und <strong>то́лько</strong> (nur) stehen direkt vor dem Wort, auf das sie sich beziehen: " +
            "Он уже́ спит. (Er schläft schon.) Я ещё рабо́таю. (Ich arbeite noch.) Я то́лько чита́ю. (Ich lese nur.)</p>"
        }
      ],
      merke: [
        "Neue Information ans Satzende: Кто до́ма? – До́ма ма́ма.",
        "уже́ = schon, ещё = noch, то́лько = nur, direkt vor dem Bezugswort."
      ],
      aufgaben: [
        { typ: "mc", satz: "Кто до́ма?", frage: "Welche Antwort klingt am natürlichsten?", optionen: ["До́ма ма́ма.", "Ма́ма до́ма.", "Ма́ма и до́ма."], richtig: 0, erklaerung: "Gefragt ist „wer“, also kommt ма́ма als neue Information ans Ende." },
        { typ: "mc", satz: "Где па́па?", frage: "Welche Antwort klingt am natürlichsten?", optionen: ["Па́па на рабо́те.", "На рабо́те па́па.", "Па́па и́ли рабо́та."], richtig: 0, erklaerung: "Gefragt ist „wo“, also kommt der Ort ans Ende. на рабо́те = bei der Arbeit (mehr in Lektion 11)." },
        { typ: "mc", wort: "уже́", frage: "Was bedeutet das?", optionen: ["schon", "noch", "nur", "dann"], richtig: 0, erklaerung: "уже́ = schon." },
        { typ: "input", satz: "Он уже́ спит.", frage: "Übersetze ins Deutsche.", antworten: ["Er schläft schon", "Er schläft bereits"], erklaerung: "уже́ = schon." },
        { typ: "input", satz: "Я ещё рабо́таю.", frage: "Übersetze ins Deutsche.", antworten: ["Ich arbeite noch", "Ich arbeite immer noch"], erklaerung: "ещё = noch." },
        { typ: "reihenfolge", frage: "Bilde: „Ich lese nur.“", teile: ["Я", "то́лько", "чита́ю."], erklaerung: "то́лько steht vor dem Verb, auf das es sich bezieht." }
      ]
    }
  ],
  details: {
    ano: {
      titel: "а, но und и im Vergleich",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Satz", "Wort", "Warum?"],
          zeilen: [
            ["Ма́ма гото́вит, и па́па то́же гото́вит.", "и", "beide tun dasselbe"],
            ["Ма́ма гото́вит, а па́па чита́ет.", "а", "zwei Personen, verschiedene Dinge"],
            ["Ма́ма уста́ла, но гото́вит.", "но", "trotz Müdigkeit"]
          ]
        },
        {
          typ: "text",
          html: "<p>уста́ла heißt „ist müde“ (von einer Frau), das Wort kommt später. " +
            "а ist im Russischen sehr häufig, auch am Satzanfang bei Fragen: А где па́па? (Und wo ist Papa?). Es leitet dann einen Themenwechsel ein.</p>"
        }
      ],
      merke: [
        "и = gleich, а = anders, но = trotzdem.",
        "А где …? = Und wo ist …?"
      ]
    }
  },
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", satz: "Сосе́д ча́сто звони́т, ___ я не отвеча́ю.", frage: "„Der Nachbar ruft oft an, aber ich gehe nicht ran.“ Was passt?", optionen: ["но", "и́ли", "поэ́тому"], richtig: 0, erklaerung: "Widerspruch: но. сосе́д = Nachbar, отвеча́ть = antworten." },
      { typ: "mc", satz: "Ты хо́чешь чай ___ пи́во?", frage: "Was passt?", optionen: ["и́ли", "а", "потому́ что"], richtig: 0, erklaerung: "Auswahl: и́ли. пи́во = Bier." }
    ]
  },
  wiederholung: [
    { lektion: "9", typ: "mc", satz: "___ ты живёшь? – Здесь.", frage: "Welches Fragewort passt?", optionen: ["Где", "Куда́", "Когда́", "Кто"], richtig: 0, erklaerung: "Antwort „hier“: gefragt ist „wo“, also где." },
    { lektion: "9", typ: "mc", frage: "Fehler finden: Welcher Satz ist falsch?", optionen: ["Никто́ зна́ет.", "Никто́ не зна́ет.", "Я ничего́ не зна́ю.", "Я никогда́ не зна́ю."], richtig: 0, erklaerung: "Es fehlt не: Никто́ не зна́ет." },
    { lektion: "8", typ: "mc", satz: "Я ___ .", frage: "„Ich sehe.“ Welche Form passt?", optionen: ["ви́жу", "ви́дю", "ви́дит", "ви́дишь"], richtig: 0, erklaerung: "д → ж in der я-Form: ви́жу." },
    { lektion: "7", typ: "mc", satz: "Что ты ___ ?", frage: "„Was machst du?“ Welche Form passt?", optionen: ["де́лаешь", "де́лаю", "де́лает", "де́лают"], richtig: 0, erklaerung: "ты → де́лаешь." }
  ]
});
