// Lektion 7: Präsens I (е-Konjugation). Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 8 (де́лать, знать, чита́ть, рабо́тать, понима́ть, ду́мать, гуля́ть, отдыха́ть, слу́шать, игра́ть,
// жить, ждать, писа́ть, пра́вильно, наприме́р, споко́йно, почти́ …) und früher.
// Neu eingeführt: die Präsensformen.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "7",
  einleitung:
    "<p>Jetzt kommen die <strong>Verben</strong>. Im Präsens (Gegenwart) bekommt das Verb eine Endung, die zur Person passt, wie im Deutschen „ich lese, du liest“. " +
    "Es gibt zwei große Gruppen. Diese Lektion zeigt die erste, die <strong>е-Konjugation</strong>, zu der fast alle Verben auf <strong>-ать</strong> und <strong>-ять</strong> gehören.</p>" +
    "<p>Das russische Präsens deckt „ich lese“, „ich lese gerade“ und „ich lese oft“ ab. Eine Verlaufsform wie im Englischen gibt es nicht.</p>",
  abschnitte: [
    {
      titel: "Das Grundmuster",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Nimm die Grundform, streiche <strong>-ть</strong> und hänge die Endung an: чита́ть → чита́- → чита́ю.</p>"
        },
        {
          typ: "tabelle",
          titel: "чита́ть (lesen)",
          kopf: ["Person", "Form", "Endung"],
          zeilen: [
            ["я", "чита́<b>ю</b>", "-ю"],
            ["ты", "чита́<b>ешь</b>", "-ешь"],
            ["он / она́", "чита́<b>ет</b>", "-ет"],
            ["мы", "чита́<b>ем</b>", "-ем"],
            ["вы", "чита́<b>ете</b>", "-ете"],
            ["они́", "чита́<b>ют</b>", "-ют"]
          ]
        },
        {
          typ: "text",
          html: "<p>Die Betonung bleibt bei diesen Verben immer auf derselben Silbe. Die ты-Form endet immer auf <strong>-шь</strong> mit ь, das spricht man aber nicht mit.</p>"
        }
      ],
      merke: [
        "-ть weg, dann: -ю, -ешь, -ет, -ем, -ете, -ют.",
        "ты-Form immer mit -шь: чита́ешь.",
        "Ein Präsens für „ich lese“ und „ich lese gerade“."
      ],
      aufgaben: [
        { typ: "input", satz: "Я ___ .", frage: "„Ich lese.“ Schreib die passende Form von чита́ть.", antworten: ["чита́ю"], erklaerung: "я → Endung -ю: чита́ю." },
        { typ: "mc", satz: "Ты ___ ?", frage: "„Liest du?“ Welche Form passt?", optionen: ["чита́ешь", "чита́ю", "чита́ет", "чита́ете"], richtig: 0, erklaerung: "ты → Endung -ешь: чита́ешь." },
        { typ: "input", satz: "Она́ ___ .", frage: "„Sie liest.“ Schreib die passende Form von чита́ть.", antworten: ["чита́ет"], erklaerung: "он/она́ → Endung -ет: чита́ет." },
        { typ: "raster", frage: "Ergänze die Formen von рабо́тать (arbeiten).", kopf: ["Person", "Form"], zeilen: [["я", ["рабо́таю"]], ["ты", ["рабо́таешь"]], ["мы", ["рабо́таем"]], ["вы", ["рабо́таете"]], ["они́", ["рабо́тают"]]], erklaerung: "Stamm рабо́та- + -ю, -ешь, -ем, -ете, -ют." },
        { typ: "mc", satz: "Они́ ___ .", frage: "„Sie lesen.“ Welche Form passt?", optionen: ["чита́ют", "чита́ет", "чита́ем", "чита́ете"], richtig: 0, erklaerung: "они́ → Endung -ют: чита́ют." },
        { typ: "reihenfolge", frage: "Bilde „ihr lest“ aus Stamm und Endung.", teile: ["чита́", "ете"], erklaerung: "вы чита́ете: Stamm чита́- + Endung -ете." },
        { typ: "reihenfolge", frage: "Bilde „ich arbeite“ aus Stamm und Endung.", teile: ["рабо́та", "ю"], erklaerung: "я рабо́таю: Stamm рабо́та- + Endung -ю." },
        { typ: "input", satz: "Я чита́ю.", frage: "Übersetze ins Deutsche.", antworten: ["Ich lese", "Ich lese gerade"], erklaerung: "чита́ю = ich lese, auch „ich lese gerade“." },
        { typ: "mc", frage: "Fehler finden: Welche Form ist falsch geschrieben?", optionen: ["ты чита́еш", "он чита́ет", "мы чита́ем", "они́ чита́ют"], richtig: 0, erklaerung: "Die ты-Form endet immer auf -шь mit ь: чита́ешь." }
      ]
    },
    {
      titel: "Mehr Verben nach diesem Muster",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Grundform", "Deutsch", "я", "он / она́"],
          zeilen: [
            ["де́лать", "machen", "де́ла<b>ю</b>", "де́ла<b>ет</b>"],
            ["рабо́тать", "arbeiten", "рабо́та<b>ю</b>", "рабо́та<b>ет</b>"],
            ["знать", "wissen", "зна́<b>ю</b>", "зна́<b>ет</b>"],
            ["понима́ть", "verstehen", "понима́<b>ю</b>", "понима́<b>ет</b>"],
            ["ду́мать", "denken", "ду́ма<b>ю</b>", "ду́ма<b>ет</b>"],
            ["слу́шать", "zuhören", "слу́ша<b>ю</b>", "слу́ша<b>ет</b>"],
            ["игра́ть", "spielen", "игра́<b>ю</b>", "игра́<b>ет</b>"],
            ["отдыха́ть", "sich ausruhen", "отдыха́<b>ю</b>", "отдыха́<b>ет</b>"],
            ["гуля́ть", "spazieren gehen", "гуля́<b>ю</b>", "гуля́<b>ет</b>"]
          ]
        },
        {
          typ: "text",
          html: "<p>гуля́ть endet auf -ять und geht genauso: гуля́ю, гуля́ешь … гуля́ют.</p>" +
            "<p>Die wichtigste Frage dazu: <strong>Что ты де́лаешь?</strong> (Was machst du?) – <strong>Я отдыха́ю.</strong> (Ich ruhe mich aus.)</p>"
        }
      ],
      merke: [
        "Fast alle Verben auf -ать/-ять gehen wie чита́ть.",
        "Что ты де́лаешь? – Я рабо́таю / отдыха́ю / гуля́ю."
      ],
      aufgaben: [
        { typ: "input", satz: "Что ты ___ ?", frage: "„Was machst du?“ Schreib die passende Form von де́лать.", antworten: ["де́лаешь"], erklaerung: "ты → Endung -ешь: де́лаешь." },
        { typ: "input", satz: "Он ___ .", frage: "„Er arbeitet.“ Schreib die passende Form von рабо́тать.", antworten: ["рабо́тает"], erklaerung: "он → Endung -ет: рабо́тает." },
        { typ: "mc", satz: "Мы ___ .", frage: "„Wir gehen spazieren.“ Welche Form passt?", optionen: ["гуля́ем", "гуля́ют", "гуля́ете", "гуля́ю"], richtig: 0, erklaerung: "мы → гуля́ем." },
        { typ: "input", satz: "Де́ти ___ .", frage: "„Die Kinder spielen.“ Schreib die passende Form von игра́ть.", antworten: ["игра́ют"], erklaerung: "де́ти = они́ → Endung -ют: игра́ют." },
        { typ: "mc", satz: "Вы ___ ?", frage: "„Verstehen Sie?“ Welche Form passt?", optionen: ["понима́ете", "понима́ем", "понима́ет", "понима́ю"], richtig: 0, erklaerung: "вы → понима́ете." },
        { typ: "input", satz: "Я зна́ю.", frage: "Übersetze ins Deutsche.", antworten: ["Ich weiß", "Ich weiss"], erklaerung: "знать = wissen, я зна́ю = ich weiß." },
        { typ: "input", satz: "Ба́бушка отдыха́ет.", frage: "Übersetze ins Deutsche.", antworten: ["Oma ruht sich aus", "Die Oma ruht sich aus", "Großmutter ruht sich aus", "Die Großmutter ruht sich aus", "Oma entspannt", "Die Oma entspannt", "Oma erholt sich", "Die Oma erholt sich", "Oma entspannt sich", "Die Oma entspannt sich", "Die Großmutter entspannt sich", "Großmutter entspannt sich"], erklaerung: "отдыха́ть = sich ausruhen, entspannen." },
        { typ: "input", satz: "Что ты де́лаешь?", frage: "Übersetze ins Deutsche.", antworten: ["Was machst du", "Was tust du", "Was machst du gerade", "Was machst du da"], erklaerung: "что = was, де́лаешь = machst (du)." },
        { typ: "reihenfolge", frage: "Bilde: „Papa und Mama arbeiten.“", teile: ["Па́па", "и", "ма́ма", "рабо́тают."], erklaerung: "Zwei Personen = они́, also рабо́тают." }
      ]
    },
    {
      titel: "Verben mit verändertem Stamm",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Einige häufige Verben verändern im Präsens ihren Stamm. Die Endungen sind fast dieselben, nur heißen sie nach einem Konsonanten " +
            "<strong>-у</strong> und <strong>-ут</strong> statt -ю und -ют. Ist die Endung betont, wird е zu <strong>ё</strong>.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["", "жить (wohnen, leben)", "ждать (warten)", "писа́ть (schreiben)"],
          zeilen: [
            ["я", "жив<b>у́</b>", "жд<b>у</b>", "пиш<b>у́</b>"],
            ["ты", "жив<b>ёшь</b>", "жд<b>ёшь</b>", "пи́ш<b>ешь</b>"],
            ["он / она́", "жив<b>ёт</b>", "жд<b>ёт</b>", "пи́ш<b>ет</b>"],
            ["мы", "жив<b>ём</b>", "жд<b>ём</b>", "пи́ш<b>ем</b>"],
            ["вы", "жив<b>ёте</b>", "жд<b>ёте</b>", "пи́ш<b>ете</b>"],
            ["они́", "жив<b>у́т</b>", "жд<b>ут</b>", "пи́ш<b>ут</b>"]
          ]
        },
        {
          typ: "text",
          html: "<p>Bei писа́ть wird с zu ш und die Betonung springt ab der ты-Form nach vorn: пишу́, aber пи́шешь. Solche Verben lernst du am besten mit den Formen я und ты.</p>"
        }
      ],
      merke: [
        "Nach Konsonant: -у und -ут (живу́, живу́т).",
        "Betonte Endung: ё statt е (живёшь, ждёт).",
        "Merkformen: живу́/живёшь, жду/ждёшь, пишу́/пи́шешь."
      ],
      links: [{ typ: "detail", ziel: "formen", text: "Ausführlich erklärt: warum manche Verben anders aussehen" }],
      aufgaben: [
        { typ: "input", satz: "Я ___ здесь.", frage: "„Ich wohne hier.“ Schreib die passende Form von жить.", antworten: ["живу́"], erklaerung: "я живу́: der Stamm wird zu жив-, Endung -у." },
        { typ: "mc", satz: "Где ты ___ ?", frage: "„Wo wohnst du?“ Welche Form passt?", optionen: ["живёшь", "живу́", "живёт", "живу́т"], richtig: 0, erklaerung: "ты живёшь: betonte Endung, deshalb ё." },
        { typ: "input", satz: "Мы ___ .", frage: "„Wir warten.“ Schreib die passende Form von ждать.", antworten: ["ждём"], erklaerung: "мы → betonte Endung -ём: ждём." },
        { typ: "mc", satz: "Он ___ письмо́.", frage: "„Er schreibt einen Brief.“ Welche Form passt?", optionen: ["пи́шет", "писа́ет", "пишу́", "пи́шут"], richtig: 0, erklaerung: "писа́ть → пи́шет. Nicht писа́ет: der Stamm ändert sich." },
        { typ: "raster", frage: "Ergänze die Formen von писа́ть (schreiben).", kopf: ["Person", "Form"], zeilen: [["я", ["пишу́"]], ["ты", ["пи́шешь"]], ["он / она́", ["пи́шет"]], ["они́", ["пи́шут"]]], erklaerung: "с wird zu ш: пишу́, пи́шешь, пи́шет, пи́шут (nach Konsonant -у/-ут)." },
        { typ: "input", satz: "Я жду.", frage: "Übersetze ins Deutsche.", antworten: ["Ich warte", "Ich warte gerade"], erklaerung: "ждать = warten, я жду." },
        { typ: "input", satz: "Где ты живёшь?", frage: "Übersetze ins Deutsche.", antworten: ["Wo wohnst du", "Wo lebst du"], erklaerung: "где = wo, живёшь = wohnst (du)." },
        { typ: "mc", frage: "Fehler finden: Welche Form ist falsch?", optionen: ["я писа́ю", "я пишу́", "ты пи́шешь", "они́ пи́шут"], richtig: 0, erklaerung: "писа́ть ändert den Stamm: richtig ist я пишу́." },
        { typ: "reihenfolge", frage: "Bilde: „Wir wohnen hier.“", teile: ["Мы", "живём", "здесь."], alternativ: [["Мы", "здесь", "живём."]], erklaerung: "Мы живём здесь. Auch Мы здесь живём. ist richtig." }
      ]
    },
    {
      titel: "Kurze Gespräche mit Verben",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Что вы де́лаете?", "Was machen Sie? / Was macht ihr?"],
            ["Мы гуля́ем.", "Wir gehen spazieren."],
            ["Ты понима́ешь?", "Verstehst du?"],
            ["Да, понима́ю.", "Ja, ich verstehe."],
            ["Ты зна́ешь?", "Weißt du (es)?"],
            ["Пра́вильно!", "Richtig!"]
          ]
        },
        {
          typ: "text",
          html: "<p>In kurzen Antworten kann man я weglassen, weil die Endung schon zeigt, wer gemeint ist: Да, понима́ю. In ganzen Sätzen steht das Pronomen meist dabei.</p>"
        }
      ],
      merke: [
        "Die Endung zeigt die Person, in kurzen Antworten fällt я oft weg.",
        "Ja-Nein-Frage: gleicher Satz. Die Stimme geht auf dem erfragten Wort deutlich hoch und danach wieder runter. Ты понима́ешь?"
      ],
      aufgaben: [
        { typ: "mc", satz: "Ты понима́ешь?", frage: "Welche Antwort passt?", optionen: ["Да, понима́ю.", "Да, понима́ет.", "Да, понима́ешь."], richtig: 0, erklaerung: "Du antwortest über dich selbst: (я) понима́ю." },
        { typ: "mc", satz: "Что вы де́лаете?", frage: "Welche Antwort passt?", optionen: ["Мы отдыха́ем.", "Мы отдыха́ют.", "Мы отдыха́ешь."], richtig: 0, erklaerung: "мы → отдыха́ем." },
        { typ: "input", satz: "Мы гуля́ем.", frage: "Übersetze ins Deutsche.", antworten: ["Wir gehen spazieren", "Wir spazieren", "Wir machen einen Spaziergang", "Wir bummeln"], erklaerung: "гуля́ть = spazieren gehen." },
        { typ: "input", wort: "пра́вильно", frage: "Was bedeutet das? (auf Deutsch)", antworten: ["richtig", "korrekt", "stimmt"], erklaerung: "пра́вильно = richtig." },
        { typ: "reihenfolge", frage: "Bring den Mini-Dialog in die richtige Reihenfolge.", teile: ["Что ты де́лаешь?", "Я чита́ю. А ты?", "Я отдыха́ю."], erklaerung: "Frage, Antwort mit Rückfrage, Antwort." },
        { typ: "input", satz: "Ма́ма слу́шает, а па́па ___ .", frage: "„Mama hört zu, und Papa denkt nach.“ Schreib die passende Form von ду́мать.", antworten: ["ду́мает"], erklaerung: "па́па = он → Endung -ет: ду́мает." }
      ]
    },
    {
      titel: "Verben auf -овать: рисова́ть → рису́ю",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Verben auf <strong>-овать</strong> (und -евать) haben ein eigenes Muster: In der Gegenwart wird <strong>-ова-</strong> zu <strong>-у-</strong>, danach kommen die normalen Endungen.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["", "рисова́ть (malen)", "сове́товать (raten)"],
          zeilen: [
            ["я", "рис<b>у́</b>ю", "сове́т<b>у</b>ю"],
            ["ты", "рис<b>у́</b>ешь", "сове́т<b>у</b>ешь"],
            ["он / она́", "рис<b>у́</b>ет", "сове́т<b>у</b>ет"],
            ["мы", "рис<b>у́</b>ем", "сове́т<b>у</b>ем"],
            ["вы", "рис<b>у́</b>ете", "сове́т<b>у</b>ете"],
            ["они́", "рис<b>у́</b>ют", "сове́т<b>у</b>ют"]
          ]
        },
        {
          typ: "text",
          html: "<p>Ebenso: <strong>танцева́ть → танцу́ю</strong> (tanzen), <strong>путеше́ствовать → путеше́ствую</strong> (reisen). " +
            "Achtung: Verben auf <strong>-авать</strong> sind eine andere Gruppe: дава́ть → даю́, встава́ть → встаю́.</p>"
        }
      ],
      merke: [
        "-овать / -евать: -ова- wird zu -у-: рисова́ть → рису́ю, рису́ешь … рису́ют.",
        "танцева́ть → танцу́ю, путеше́ствовать → путеше́ствую.",
        "-авать ist anders: дава́ть → даю́."
      ],
      aufgaben: [
        { typ: "raster", frage: "Konjugiere танцева́ть (tanzen).", kopf: ["Person", "Form"], zeilen: [["я", ["танцу́ю"]], ["ты", ["танцу́ешь"]], ["он", ["танцу́ет"]], ["они́", ["танцу́ют"]]], erklaerung: "-ева- wird zu -у-: танцу́ю." },
        { typ: "input", satz: "Ты ___ ?", frage: "„Malst du?“ Setze рисова́ть ein.", antworten: ["рису́ешь"], erklaerung: "рисова́ть → рису́ешь." },
        { typ: "input", satz: "Мы ча́сто ___ .", frage: "„Wir reisen oft.“ Setze путеше́ствовать ein.", antworten: ["путеше́ствуем"], erklaerung: "-ова- → -у-: путеше́ствуем." },
        { typ: "mc", wort: "рисова́ть", frage: "Fehler finden: Welche Form ist falsch?", optionen: ["я рисова́ю", "я рису́ю", "они́ рису́ют"], richtig: 0, erklaerung: "-ова- verschwindet in der Gegenwart: рису́ю." },
        { typ: "input", satz: "Что ты сове́туешь?", frage: "Übersetze ins Deutsche.", antworten: ["Was rätst du", "Was empfiehlst du", "Was rätst du mir", "Was schlägst du vor"], erklaerung: "сове́товать = raten, empfehlen." },
        { typ: "input", satz: "Она́ хорошо́ танцу́ет.", frage: "Übersetze ins Deutsche.", antworten: ["Sie tanzt gut"], erklaerung: "танцева́ть → она́ танцу́ет." }
      ]
    }
  ],
  details: {
    formen: {
      titel: "Warum manche Verben anders aussehen",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Bei den meisten Verben auf -ать siehst du den Präsensstamm schon in der Grundform. Bei einigen alten, sehr häufigen Verben hat sich der Stamm im Lauf der Zeit verändert. " +
            "Darum gilt: Bei neuen Verben in Anki immer auch auf die я- und ты-Form achten. Aus diesen beiden kannst du alle anderen Formen ableiten.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Aus …", "folgt …"],
          zeilen: [
            ["я пишу́", "они́ пи́шут (gleicher Konsonant, -ут)"],
            ["ты пи́шешь", "он пи́шет, мы пи́шем, вы пи́шете (gleicher Stamm und Betonung)"]
          ]
        }
      ],
      merke: ["Mit der я- und ты-Form kennst du das ganze Verb."]
    }
  },
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Welche Reihe ist richtig?", optionen: ["я зна́ю, ты зна́ешь, они́ зна́ют", "я зна́ю, ты зна́еш, они́ зна́ет", "я зна́ет, ты зна́ю, они́ зна́ем"], richtig: 0, erklaerung: "-ю, -ешь, -ют." },
      { typ: "luecken", frage: "„Lena schreibt einen Brief, und wir warten.“ Ergänze die Verben.", text: "Ле́на {1} письмо́, а мы {2}.", luecken: [["пи́шет"], ["ждём"]], erklaerung: "писа́ть → она́ пи́шет (Stamm пиш-), ждать → мы ждём (betonte Endung mit ё)." },
      { typ: "input", satz: "Они́ живу́т здесь.", frage: "Übersetze ins Deutsche.", antworten: ["Sie wohnen hier", "Sie leben hier"], erklaerung: "живу́т = (sie) wohnen." }
    ]
  },
  wiederholung: [
    { lektion: "6", typ: "mc", satz: "___ сестра́", frage: "„meine Schwester“: Was passt?", optionen: ["моя́", "мой", "моё", "мои́"], richtig: 0, erklaerung: "сестра́ ist weiblich: моя́." },
    { lektion: "6", typ: "mc", satz: "Где телефо́н? – Вот ___.", frage: "Welches Pronomen passt?", optionen: ["он", "она́", "оно́", "они́"], richtig: 0, erklaerung: "телефо́н ist männlich, also он. Auf Deutsch „es“, auf Russisch „er“." },
    { lektion: "5", typ: "mc", wort: "кни́га", frage: "Wie lautet die Mehrzahl?", optionen: ["кни́ги", "кни́гы", "кни́га", "кни́гов"], richtig: 0, erklaerung: "Nach г steht nie ы, deshalb кни́ги." },
    { lektion: "4", typ: "mc", frage: "Du sprichst mit der Ärztin. Was sagst du?", optionen: ["вы", "ты"], richtig: 0, erklaerung: "Fremde und Menschen im Beruf spricht man mit вы an." }
  ]
});
