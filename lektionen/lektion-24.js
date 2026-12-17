// Lektion 24: Futur. Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 30 (ско́ро, сле́дующий, бы́стро, гото́вый, заплати́ть, подожда́ть, продолжа́ть, зака́зывать, гости́ница, по́чта …) und früher.
// Neu eingeführt: бу́ду … бу́дут + Infinitiv, бу́дет (es wird sein), послеза́втра, че́рез + Akkusativ, на сле́дующей неде́ле als feste Wendung.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "24",
  einleitung:
    "<p>Willkommen auf Stufe <strong>A2</strong>! Zuerst die Zukunft. Die gute Nachricht: Die Grundform ist so einfach wie im Deutschen. " +
    "„Ich werde arbeiten“ heißt <strong>Я бу́ду рабо́тать</strong>: eine Form von бу́ду plus Infinitiv.</p>",
  abschnitte: [
    {
      titel: "бу́ду + Infinitiv",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Person", "Form", "Beispiel"],
          zeilen: [
            ["я", "бу́д<b>у</b>", "Я бу́ду рабо́тать."],
            ["ты", "бу́д<b>ешь</b>", "Ты бу́дешь чай?"],
            ["он, она́", "бу́д<b>ет</b>", "Она́ бу́дет гото́вить."],
            ["мы", "бу́д<b>ем</b>", "Мы бу́дем отдыха́ть."],
            ["вы", "бу́д<b>ете</b>", "Что вы бу́дете де́лать?"],
            ["они́", "бу́д<b>ут</b>", "Они́ бу́дут жить в Москве́."]
          ]
        },
        {
          typ: "text",
          html: "<p>бу́ду geht wie ein е-Verb: бу́ду, бу́дешь … бу́дут. Danach kommt der Infinitiv, genau wie bei „werden“.</p>" +
            "<p>Sehr häufig am Tisch: <strong>Ты бу́дешь чай?</strong> = Möchtest du Tee? (wörtlich „Wirst du Tee?“). Antwort: <strong>Бу́ду!</strong></p>"
        }
      ],
      merke: [
        "бу́ду, бу́дешь, бу́дет, бу́дем, бу́дете, бу́дут + Infinitiv.",
        "Ты бу́дешь чай? = Möchtest du Tee?"
      ],
      aufgaben: [
        { typ: "input", satz: "За́втра я ___ рабо́тать.", frage: "„Morgen werde ich arbeiten.“ Setze die Form von бу́ду ein.", antworten: ["бу́ду"], erklaerung: "я бу́ду + Infinitiv." },
        { typ: "input", satz: "Что вы ___ де́лать?", frage: "„Was werdet ihr machen?“ Setze die Form von бу́ду ein.", antworten: ["бу́дете"], erklaerung: "вы бу́дете, Endung -ете wie bei е-Verben." },
        { typ: "raster", frage: "Ergänze die Formen von бу́ду.", kopf: ["Person", "Form"], zeilen: [["я", "бу́ду"], ["ты", ["бу́дешь"]], ["она́", ["бу́дет"]], ["мы", ["бу́дем"]], ["они́", ["бу́дут"]]], erklaerung: "бу́ду geht wie ein е-Verb: -у, -ешь, -ет, -ем, -ете, -ут." },
        { typ: "input", satz: "Ма́ма бу́дет ___ .", frage: "„Mama wird kochen.“ Schreibe гото́вить in der richtigen Form.", antworten: ["гото́вить"], erklaerung: "Nach бу́ду steht der Infinitiv: гото́вить." },
        { typ: "mc", satz: "Ты бу́дешь чай?", frage: "Was fragt die Gastgeberin?", optionen: ["Möchtest du Tee?", "Hast du Tee getrunken?", "Kochst du Tee?"], richtig: 0, erklaerung: "Feste Wendung am Tisch." },
        { typ: "input", satz: "Мы бу́дем отдыха́ть.", frage: "Übersetze ins Deutsche.", antworten: ["Wir werden uns erholen", "Wir werden uns ausruhen", "Wir werden Urlaub machen"], erklaerung: "бу́дем + Infinitiv." },
        { typ: "reihenfolge", frage: "Bilde: „Ich werde auf dich warten.“", teile: ["Я", "бу́ду", "тебя́", "ждать."], erklaerung: "ждать + Akkusativ: тебя́. Auch „Я бу́ду ждать тебя́.“ ist möglich." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz im Futur ist falsch?", optionen: ["Я бу́ду рабо́таю.", "Я бу́ду рабо́тать.", "Мы бу́дем чита́ть.", "Она́ бу́дет спать."], richtig: 0, erklaerung: "Nach бу́ду steht der Infinitiv: рабо́тать." }
      ]
    },
    {
      titel: "Es wird sein: бу́дет",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Gegenwart", "Vergangenheit", "Zukunft"],
          zeilen: [
            ["Я до́ма.", "Я <b>был</b> до́ма.", "Я <b>бу́ду</b> до́ма."],
            ["Сего́дня хо́лодно.", "Вчера́ <b>бы́ло</b> хо́лодно.", "За́втра <b>бу́дет</b> хо́лодно."],
            ["У меня́ <b>есть</b> вре́мя.", "У меня́ <b>бы́ло</b> вре́мя.", "У меня́ <b>бу́дет</b> вре́мя."],
            ["Мне на́до рабо́тать.", "Мне на́до <b>бы́ло</b> рабо́тать.", "Мне на́до <b>бу́дет</b> рабо́тать."]
          ]
        },
        {
          typ: "text",
          html: "<p>In der Zukunft ist „sein“ wieder da: бу́ду, бу́дешь, бу́дет … Für „es wird“ steht <strong>бу́дет</strong>, für mehrere Dinge <strong>бу́дут</strong>: У нас бу́дут го́сти.</p>"
        }
      ],
      merke: [
        "Я бу́ду до́ма. = Ich werde zu Hause sein.",
        "За́втра бу́дет тепло́. = Morgen wird es warm.",
        "У меня́ бу́дет вре́мя. = Ich werde Zeit haben."
      ],
      aufgaben: [
        { typ: "input", satz: "За́втра ___ дождь.", frage: "„Morgen wird es regnen.“ (Morgen wird Regen sein) Setze die Form von бу́ду ein.", antworten: ["бу́дет"], erklaerung: "Eine Sache (дождь): бу́дет." },
        { typ: "mc", satz: "Ве́чером я ___ до́ма.", frage: "„Am Abend werde ich zu Hause sein.“ Was passt?", optionen: ["бу́ду", "был", "есть", "бу́дет"], richtig: 0, erklaerung: "я бу́ду." },
        { typ: "input", satz: "У нас ___ го́сти.", frage: "„Wir werden Gäste haben.“ Setze die Form von бу́ду ein.", antworten: ["бу́дут"], erklaerung: "Mehrere Gäste (го́сти): бу́дут." },
        { typ: "mc", satz: "За́втра ___ тепло́.", frage: "„Morgen wird es warm.“ Was passt?", optionen: ["бу́дет", "бы́ло", "бу́ду", "есть"], richtig: 0, erklaerung: "„es wird“: бу́дет." },
        { typ: "input", satz: "У меня́ бу́дет вре́мя.", frage: "Übersetze ins Deutsche.", antworten: ["Ich werde Zeit haben"], erklaerung: "у меня́ бу́дет = ich werde haben." },
        { typ: "input", satz: "Ско́ро бу́дет ле́то.", frage: "Übersetze ins Deutsche.", antworten: ["Bald ist Sommer", "Bald wird es Sommer", "Bald wird Sommer sein", "Bald ist es Sommer", "Bald kommt der Sommer"], erklaerung: "ско́ро = bald." },
        { typ: "reihenfolge", frage: "Bilde: „Morgen wird es kalt.“", teile: ["За́втра", "бу́дет", "хо́лодно."], erklaerung: "Zukunft mit бу́дет." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz mit бу́дет ist falsch?", optionen: ["За́втра бу́ду хо́лодно.", "За́втра бу́дет хо́лодно.", "Я бу́ду до́ма.", "У нас бу́дут го́сти."], richtig: 0, erklaerung: "„es wird“ = бу́дет." }
      ]
    },
    {
      titel: "Wann? Zeitangaben für die Zukunft",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["за́втра", "morgen"],
            ["послеза́втра", "übermorgen"],
            ["ско́ро", "bald"],
            ["ве́чером", "am Abend"],
            ["че́рез час", "in einer Stunde"],
            ["че́рез неде́лю", "in einer Woche"],
            ["на сле́дующей неде́ле", "nächste Woche"]
          ]
        },
        {
          typ: "text",
          html: "<p>„In“ einer Zeitspanne heißt <strong>че́рез</strong> + Akkusativ: че́рез час, че́рез неде́лю, че́рез два дня. " +
            "<strong>На сле́дующей неде́ле</strong> (nächste Woche) ist Präpositiv, lerne es als feste Wendung.</p>"
        }
      ],
      merke: [
        "че́рез + Akkusativ = in (Zeit): че́рез неде́лю.",
        "за́втра, послеза́втра, ско́ро.",
        "на сле́дующей неде́ле = nächste Woche."
      ],
      aufgaben: [
        { typ: "mc", wort: "послеза́втра", frage: "Was bedeutet das?", optionen: ["übermorgen", "vorgestern", "morgen früh", "später"], richtig: 0, erklaerung: "по́сле (nach) + за́втра (morgen)." },
        { typ: "input", satz: "Я позвоню́ че́рез ___ .", frage: "„Ich rufe in einer Woche an.“ Schreibe неде́ля in der richtigen Form.", antworten: ["неде́лю"], erklaerung: "че́рез + Akkusativ: неде́ля → неде́лю." },
        { typ: "input", satz: "Он бу́дет до́ма ___ час.", frage: "„Er ist in einer Stunde zu Hause.“ Welches Wort fehlt?", antworten: ["че́рез"], erklaerung: "in (Zeitspanne) = че́рез + Akkusativ." },
        { typ: "input", satz: "Мы бу́дем там че́рез час.", frage: "Übersetze ins Deutsche.", antworten: ["Wir werden in einer Stunde dort sein", "Wir sind in einer Stunde dort", "Wir sind in einer Stunde da", "Wir werden in einer Stunde da sein"], erklaerung: "че́рез час = in einer Stunde." },
        { typ: "input", satz: "На сле́дующей неде́ле я бу́ду в Ташке́нте.", frage: "Übersetze ins Deutsche.", antworten: ["Nächste Woche werde ich in Taschkent sein", "Nächste Woche bin ich in Taschkent", "In der nächsten Woche werde ich in Taschkent sein", "Nächste Woche werde ich in Tashkent sein", "Nächste Woche bin ich in Tashkent"], erklaerung: "на сле́дующей неде́ле = nächste Woche." },
        { typ: "reihenfolge", frage: "Bilde: „Übermorgen werden wir arbeiten.“", teile: ["Послеза́втра", "мы", "бу́дем", "рабо́тать."], erklaerung: "Zeitwort vorn, dann бу́дем + Infinitiv." }
      ]
    },
    {
      titel: "Vorschau: Я позвоню́",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Aus Dialog 6 kennst du <strong>Я тебе́ позвоню́</strong> (Ich rufe dich an). Die Form sieht aus wie Gegenwart, bedeutet aber <strong>Zukunft</strong>. " +
            "Das liegt am Aspekt des Verbs, dem Thema der nächsten zwei Lektionen. Hier nur zum Erkennen:</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Я позвон<b>ю́</b>.", "Ich rufe an (gleich, einmal)."],
            ["Я заплач<b>у́</b>.", "Ich bezahle (gleich)."],
            ["Я подожд<b>у́</b>.", "Ich warte (kurz)."],
            ["Я купл<b>ю́</b> хлеб.", "Ich kaufe Brot (gleich, einmal)."]
          ]
        }
      ],
      merke: ["позвоню́, заплачу́, подожду́, куплю́ = Zukunft, obwohl es wie Gegenwart aussieht."],
      links: [{ typ: "lektion", ziel: "25", text: "Weiter: Lektion 25 · Aspekte I" }],
      aufgaben: [
        { typ: "mc", satz: "Я подожду́.", frage: "Wann findet das Warten statt?", optionen: ["In der Zukunft", "Jetzt gerade, schon lange", "In der Vergangenheit"], richtig: 0, erklaerung: "подожда́ть ist perfektiv: подожду́ = ich werde (kurz) warten." },
        { typ: "mc", frage: "Im Restaurant willst du sagen: „Ich bezahle.“ Was passt?", optionen: ["Я заплачу́.", "Я бу́ду заплати́ть.", "Я заплати́л."], richtig: 0, erklaerung: "заплачу́ = ich werde bezahlen. бу́ду + perfektives Verb gibt es nicht." },
        { typ: "input", satz: "За́втра я тебе́ позвоню́.", frage: "Übersetze ins Deutsche.", antworten: ["Morgen rufe ich dich an", "Ich rufe dich morgen an", "Morgen werde ich dich anrufen", "Ich werde dich morgen anrufen"], erklaerung: "позвоню́ = Zukunft." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Welche Reihe zeigt „sein“ in Gegenwart, Vergangenheit und Zukunft?", optionen: ["я до́ма – я был до́ма – я бу́ду до́ма", "я есть до́ма – я бу́ду до́ма – я был до́ма", "я бу́ду до́ма – я до́ма – я был до́ма"], richtig: 0, erklaerung: "Gegenwart ohne Verb, dann был, dann бу́ду." },
      { typ: "input", satz: "Что ты бу́дешь де́лать за́втра?", frage: "Übersetze ins Deutsche.", antworten: ["Was wirst du morgen machen", "Was machst du morgen", "Was wirst du morgen tun", "Was tust du morgen"], erklaerung: "бу́дешь де́лать = wirst machen." }
    ]
  },
  wiederholung: [
    { lektion: "23", typ: "mc", satz: "У меня́ нет ___ .", frage: "„Ich habe keinen Bruder.“ Welche Form passt?", optionen: ["бра́та", "бра́ту", "бра́том", "бра́те"], richtig: 0, erklaerung: "нет + Genitiv." },
    { lektion: "22", typ: "mc", satz: "Ле́на ___ рабо́тать.", frage: "„Lena muss arbeiten.“ Was passt?", optionen: ["должна́", "до́лжен", "должны́"], richtig: 0, erklaerung: "Frau: должна́." },
    { lektion: "D6", typ: "mc", satz: "Жаль!", frage: "Was bedeutet das?", optionen: ["Schade!", "Toll!", "Wirklich?"], richtig: 0, erklaerung: "жаль = schade." },
    { lektion: "19", typ: "mc", satz: "Вчера́ ма́ма ___ .", frage: "„Gestern hat Mama gelesen.“ Welche Form passt?", optionen: ["чита́ла", "чита́л", "чита́ли", "чита́ет"], richtig: 0, erklaerung: "ма́ма = она́: -ла." }
  ]
});
