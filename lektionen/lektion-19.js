// Lektion 19: Präteritum. Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 23 (вчера́, давно́, неда́вно, ра́ньше, янва́рь … дека́брь, посмотре́ть, открыва́ть, повторя́ть, узнава́ть …) und früher.
// Neu eingeführt: Vergangenheitsformen, в + Monat (Präpositiv), не́ было, шёл дождь (feste Wendung).
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "19",
  einleitung:
    "<p>Die russische Vergangenheit ist erfreulich einfach: <strong>eine</strong> Form für „ich arbeitete, ich habe gearbeitet, ich hatte gearbeitet“. " +
    "Statt nach der Person richtet sie sich nach dem <strong>Geschlecht</strong>, genau wie ein Adjektiv.</p>",
  abschnitte: [
    {
      titel: "Die Formen: -л, -ла, -ло, -ли",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Nimm die Grundform, streiche <strong>-ть</strong> und hänge <strong>-л</strong> an. Dann kommt die Endung für das Geschlecht:</p>"
        },
        {
          typ: "tabelle",
          titel: "рабо́тать (arbeiten)",
          kopf: ["Wer?", "Form", "Endung"],
          zeilen: [
            ["он, я/ты (Mann)", "рабо́та<b>л</b>", "-л"],
            ["она́, я/ты (Frau)", "рабо́та<b>ла</b>", "-ла"],
            ["оно́", "рабо́та<b>ло</b>", "-ло"],
            ["мы, вы, они́", "рабо́та<b>ли</b>", "-ли"]
          ]
        },
        {
          typ: "text",
          html: "<p>Ein Mann sagt <strong>Я рабо́тал</strong>, eine Frau <strong>Я рабо́тала</strong>. Bei вы steht immer -ли, auch wenn man eine Person siezt: Вы рабо́тали?</p>" +
            "<p>Das funktioniert bei fast allen Verben, egal ob е- oder и-Konjugation: говори́ть → говори́л, чита́ть → чита́л, смотре́ть → смотре́л.</p>"
        }
      ],
      merke: [
        "-ть weg, dann -л (Mann), -ла (Frau), -ло (sächlich), -ли (Mehrzahl, вы).",
        "Я рабо́тал (Mann), я рабо́тала (Frau).",
        "Eine Form für alle Vergangenheiten."
      ],
      aufgaben: [
        { typ: "input", satz: "Вчера́ па́па ___ .", frage: "„Gestern hat Papa gearbeitet.“ Ergänze рабо́тать in der Vergangenheit.", antworten: ["рабо́тал"], erklaerung: "па́па = он: -л." },
        { typ: "input", satz: "Вчера́ ма́ма ___ .", frage: "„Gestern hat Mama gelesen.“ Ergänze чита́ть in der Vergangenheit.", antworten: ["чита́ла"], erklaerung: "ма́ма = она́: -ла." },
        { typ: "input", satz: "Мы ___ по-ру́сски.", frage: "„Wir haben Russisch gesprochen.“ Ergänze говори́ть in der Vergangenheit.", antworten: ["говори́ли"], erklaerung: "мы: -ли." },
        { typ: "raster", frage: "„Ich habe einen Film geschaut.“ Ergänze смотре́ть in der Vergangenheit.", kopf: ["Wer spricht?", "", "Form", ""], zeilen: [["Макс", "Я", ["смотре́л"], "фильм."], ["Ле́на", "Я", ["смотре́ла"], "фильм."], ["Макс и Ле́на", "Мы", ["смотре́ли"], "фильм."]], erklaerung: "Mann: -л, Frau: -ла, мы: -ли." },
        { typ: "input", satz: "Ната́лья Ива́новна, вы ___ ?", frage: "„Natalja Iwanowna, haben Sie angerufen?“ Ergänze звони́ть in der Vergangenheit.", antworten: ["звони́ли"], erklaerung: "Bei вы immer -ли, auch wenn man eine Frau siezt." },
        { typ: "reihenfolge", frage: "Bilde „sie (Frau) hat gedacht“ aus Stamm und Endung.", teile: ["она́", "ду́ма", "ла"], erklaerung: "ду́мать → ду́ма- + ла." },
        { typ: "input", satz: "Вчера́ я рабо́тал.", frage: "Übersetze ins Deutsche.", antworten: ["Gestern habe ich gearbeitet", "Ich habe gestern gearbeitet", "Gestern arbeitete ich", "Ich arbeitete gestern"], erklaerung: "вчера́ = gestern, рабо́тал = (ich, Mann) habe gearbeitet." },
        { typ: "input", satz: "Что вы де́лали?", frage: "Übersetze ins Deutsche.", antworten: ["Was habt ihr gemacht", "Was haben Sie gemacht", "Was machtet ihr", "Was habt ihr getan", "Was haben Sie getan"], erklaerung: "де́лали = (ihr / Sie) habt gemacht." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz ist falsch?", optionen: ["Ма́ма рабо́тал.", "Ма́ма рабо́тала.", "Па́па рабо́тал.", "Они́ рабо́тали."], richtig: 0, erklaerung: "ма́ма ist weiblich: рабо́тала." }
      ]
    },
    {
      titel: "был, была́, бы́ло, бы́ли",
      erklaerung: [
        {
          typ: "text",
          html: "<p>In der Gegenwart fällt „sein“ weg. In der Vergangenheit ist es da: <strong>быть</strong> → был, была́, бы́ло, бы́ли. Achte auf die Betonung.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Я был до́ма.", "Ich (Mann) war zu Hause."],
            ["Она́ была́ в Ташке́нте.", "Sie war in Taschkent."],
            ["Вчера́ бы́ло хо́лодно.", "Gestern war es kalt."],
            ["Мы бы́ли на ры́нке.", "Wir waren auf dem Markt."],
            ["У меня́ была́ соба́ка.", "Ich hatte einen Hund."],
            ["У меня́ не́ было вре́мени.", "Ich hatte keine Zeit."]
          ]
        },
        {
          typ: "text",
          html: "<p>Bei у меня́ есть richtet sich die Form nach dem Ding, das man hatte: был брат, была́ соба́ка, бы́ло вре́мя. " +
            "Bei „nicht haben“ und „nicht da sein“ heißt es meist <strong>не́ было</strong> + Genitiv: Вчера́ не́ было дождя́. Его́ не́ было до́ма. Mit Subjekt im Nominativ: Я не́ был до́ма.</p>"
        }
      ],
      merke: [
        "был, была́, бы́ло, бы́ли.",
        "Вчера́ бы́ло хо́лодно. = Gestern war es kalt.",
        "У меня́ была́ соба́ка. – У меня́ не́ было вре́мени."
      ],
      aufgaben: [
        { typ: "input", satz: "Она́ ___ в Ташке́нте.", frage: "„Sie war in Taschkent.“ Ergänze быть in der Vergangenheit.", antworten: ["была́"], erklaerung: "она́: была́." },
        { typ: "luecken", frage: "„Gestern war es heiß, und wir waren auf dem Markt.“ Ergänze быть.", text: "Вчера́ {1} жа́рко, и мы {2} на ры́нке.", luecken: [["бы́ло"], ["бы́ли"]], erklaerung: "„es war“ = бы́ло (sächlich), мы: бы́ли." },
        { typ: "mc", satz: "У меня́ ___ соба́ка.", frage: "„Ich hatte einen Hund.“ Was passt?", optionen: ["была́", "был", "бы́ло"], richtig: 0, erklaerung: "соба́ка ist weiblich: была́." },
        { typ: "mc", satz: "У меня́ не́ было ___ .", frage: "„Ich hatte keine Zeit.“ Welche Form passt?", optionen: ["вре́мени", "вре́мя", "вре́мю"], richtig: 0, erklaerung: "не́ было + Genitiv." },
        { typ: "input", satz: "Вчера́ бы́ло хо́лодно.", frage: "Übersetze ins Deutsche.", antworten: ["Gestern war es kalt", "Es war gestern kalt"], erklaerung: "бы́ло = es war." },
        { typ: "input", satz: "Где ты был?", frage: "Übersetze ins Deutsche.", antworten: ["Wo warst du", "Wo bist du gewesen"], erklaerung: "был: gefragt wird ein Mann." },
        { typ: "reihenfolge", frage: "Bilde: „Ich hatte einen Bruder.“", teile: ["У", "меня́", "был", "брат."], erklaerung: "брат ist männlich: был." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz mit „sein“ ist falsch?", optionen: ["Вчера́ был хо́лодно.", "Вчера́ бы́ло хо́лодно.", "Она́ была́ до́ма.", "Мы бы́ли там."], richtig: 0, erklaerung: "„es war kalt“: бы́ло хо́лодно." }
      ]
    },
    {
      titel: "Besondere Formen",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Grundform", "er", "sie", "sie (Mehrzahl)"],
          zeilen: [
            ["мочь (können)", "мог", "мог<b>ла́</b>", "мог<b>ли́</b>"],
            ["есть (essen)", "е<b>л</b>", "е́<b>ла</b>", "е́<b>ли</b>"],
            ["жить (wohnen)", "жи<b>л</b>", "жи<b>ла́</b>", "жи́<b>ли</b>"],
            ["спать (schlafen)", "спа<b>л</b>", "спа<b>ла́</b>", "спа́<b>ли</b>"],
            ["ждать (warten)", "жда<b>л</b>", "жда<b>ла́</b>", "жда́<b>ли</b>"],
            ["пить (trinken)", "пи<b>л</b>", "пи<b>ла́</b>", "пи́<b>ли</b>"]
          ]
        },
        {
          typ: "text",
          html: "<p>Die meisten Formen sind regelmäßig, nur die Betonung springt bei kurzen Verben oft auf die Endung -ла́. мочь und есть sind unregelmäßig.</p>" +
            "<p>Verben auf -ся bekommen nach -л ein <strong>-ся</strong> und nach -ла/-ли ein <strong>-сь</strong>: он станови́лся, она́ станови́лась.</p>" +
            "<p>Wetter: <strong>Вчера́ шёл дождь.</strong> (Gestern hat es geregnet.) шёл ist die Vergangenheit von идёт, lerne es als feste Wendung.</p>"
        }
      ],
      merke: [
        "мочь → мог, могла́. есть → ел, е́ла.",
        "Kurze Verben: Betonung oft auf -ла́ (жила́, спала́).",
        "Вчера́ шёл дождь / снег."
      ],
      aufgaben: [
        { typ: "raster", frage: "„… konnte nicht.“ Ergänze мочь in der Vergangenheit.", kopf: ["Wer?", "Form"], zeilen: [["он не", ["мог"]], ["она́ не", ["могла́"]], ["они́ не", ["могли́"]]], erklaerung: "мочь ist unregelmäßig: мог, могла́, могли́." },
        { typ: "input", satz: "Ба́бушка ра́ньше ___ в дере́вне.", frage: "„Oma hat früher im Dorf gewohnt.“ Ergänze жить in der Vergangenheit.", antworten: ["жила́"], erklaerung: "она́: жила́, betont auf der Endung." },
        { typ: "input", satz: "Что ты ___ на за́втрак?", frage: "„Was hast du zum Frühstück gegessen?“ (Frage an einen Mann) Ergänze есть in der Vergangenheit.", antworten: ["ел"], erklaerung: "есть → ел (unregelmäßig)." },
        { typ: "mc", satz: "Вчера́ ___ дождь.", frage: "„Gestern hat es geregnet.“ Was passt?", optionen: ["шёл", "был идёт", "идёт"], richtig: 0, erklaerung: "Feste Wendung: шёл дождь." },
        { typ: "input", satz: "Мы до́лго жда́ли.", frage: "Übersetze ins Deutsche.", antworten: ["Wir haben lange gewartet", "Wir warteten lange"], erklaerung: "до́лго = lange (neu), жда́ли = haben gewartet." },
        { typ: "input", satz: "Ра́ньше я жил в Москве́.", frage: "Übersetze ins Deutsche.", antworten: ["Früher habe ich in Moskau gewohnt", "Früher wohnte ich in Moskau", "Früher lebte ich in Moskau", "Früher habe ich in Moskau gelebt", "Ich habe früher in Moskau gewohnt", "Ich wohnte früher in Moskau"], erklaerung: "ра́ньше = früher." },
        { typ: "mc", frage: "Fehler finden: Welche Form von мочь ist falsch?", optionen: ["он мочл", "он мог", "она́ могла́", "они́ могли́"], richtig: 0, erklaerung: "мочь ist unregelmäßig: он мог." }
      ]
    },
    {
      titel: "Wann war das? Zeitwörter und Monate",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["вчера́", "gestern"],
            ["неда́вно", "vor kurzem"],
            ["давно́", "vor langer Zeit, seit langem"],
            ["ра́ньше", "früher"]
          ]
        },
        {
          typ: "tabelle",
          titel: "Monate: im … = в + Präpositiv",
          kopf: ["Monat", "im …", "Monat", "im …"],
          zeilen: [
            ["янва́рь", "в январ<b>е́</b>", "ию́ль", "в ию́л<b>е</b>"],
            ["февра́ль", "в феврал<b>е́</b>", "а́вгуст", "в а́вгуст<b>е</b>"],
            ["март", "в ма́рт<b>е</b>", "сентя́брь", "в сентябр<b>е́</b>"],
            ["апре́ль", "в апре́л<b>е</b>", "октя́брь", "в октябр<b>е́</b>"],
            ["май", "в ма́<b>е</b>", "ноя́брь", "в ноябр<b>е́</b>"],
            ["ию́нь", "в ию́н<b>е</b>", "дека́брь", "в декабр<b>е́</b>"]
          ]
        },
        {
          typ: "text",
          html: "<p>Monate sind alle männlich und werden kleingeschrieben. „Im Mai“ heißt <strong>в ма́е</strong>, also в + Präpositiv wie in Lektion 11. " +
            "Bei янва́рь, февра́ль und den Monaten auf -брь springt die Betonung auf die Endung: в сентябре́.</p>"
        }
      ],
      merke: [
        "вчера́, неда́вно, давно́, ра́ньше.",
        "im Monat: в + Präpositiv (в ма́е, в январе́).",
        "-брь-Monate: в сентябре́, в октябре́ … (Betonung hinten)."
      ],
      aufgaben: [
        { typ: "mc", wort: "неда́вно", frage: "Was bedeutet das?", optionen: ["vor kurzem", "vor langer Zeit", "gestern", "später"], richtig: 0, erklaerung: "неда́вно = vor kurzem, давно́ = vor langer Zeit." },
        { typ: "input", satz: "Мы бы́ли в Ташке́нте в ___ .", frage: "„im Mai“: Ergänze май in der richtigen Form.", antworten: ["ма́е"], erklaerung: "в + Präpositiv: й → е, в ма́е." },
        { typ: "input", satz: "в ___", frage: "„im September“: Ergänze сентя́брь in der richtigen Form.", antworten: ["сентябре́"], erklaerung: "-ь → -е, Betonung auf der Endung: в сентябре́." },
        { typ: "mc", wort: "а́вгуст", frage: "Welcher Monat ist das?", optionen: ["August", "April", "Oktober", "Juni"], richtig: 0, erklaerung: "а́вгуст = August." },
        { typ: "input", satz: "Я давно́ не́ был до́ма.", frage: "Übersetze ins Deutsche.", antworten: ["Ich war lange nicht zu Hause", "Ich war schon lange nicht zu Hause", "Ich bin lange nicht zu Hause gewesen", "Ich war lange nicht daheim"], erklaerung: "давно́ + Verneinung = schon lange nicht." },
        { typ: "input", wort: "в декабре́", frage: "Was bedeutet das? (auf Deutsch)", antworten: ["im Dezember"], erklaerung: "в + Präpositiv = im …" },
        { typ: "reihenfolge", frage: "Bilde: „Im Januar war es kalt.“", teile: ["В", "январе́", "бы́ло", "хо́лодно."], erklaerung: "в январе́ = im Januar, бы́ло хо́лодно = es war kalt." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Lena erzählt: „Gestern war ich zu Hause und habe gelesen.“ Was sagt sie?", optionen: ["Вчера́ я была́ до́ма и чита́ла.", "Вчера́ я был до́ма и чита́л.", "Вчера́ я бы́ли до́ма и чита́ли."], richtig: 0, erklaerung: "Lena ist eine Frau: была́, чита́ла." },
      { typ: "input", satz: "Вчера́ шёл снег.", frage: "Übersetze ins Deutsche.", antworten: ["Gestern hat es geschneit", "Gestern schneite es", "Es hat gestern geschneit"], erklaerung: "шёл снег = es hat geschneit." }
    ]
  },
  wiederholung: [
    { lektion: "18", typ: "mc", satz: "Сейча́с три ___ .", frage: "„Es ist drei Uhr.“ Was passt?", optionen: ["часа́", "час", "часо́в"], richtig: 0, erklaerung: "2–4: часа́." },
    { lektion: "18", typ: "mc", satz: "Мы отдыха́ем в ___ .", frage: "„Wir ruhen uns am Samstag aus.“ Welche Form passt?", optionen: ["суббо́ту", "суббо́та", "суббо́те", "суббо́ты"], richtig: 0, erklaerung: "в + Akkusativ: суббо́ту." },
    { lektion: "17", typ: "mc", satz: "В Ташке́нте ___ жа́рко.", frage: "„In Taschkent ist es im Sommer heiß.“ Was passt?", optionen: ["ле́том", "в ле́те", "ле́то", "ле́та"], richtig: 0, erklaerung: "im Sommer = ле́том." },
    { lektion: "D4", typ: "mc", wort: "дёшево", frage: "Was bedeutet das?", optionen: ["billig", "teuer", "frisch", "lecker"], richtig: 0, erklaerung: "дёшево = billig, до́рого = teuer." }
  ]
});
