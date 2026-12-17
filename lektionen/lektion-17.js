// Lektion 17: Wiederholung der Fälle, Wetter. Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 20 (пого́да, хо́лодно, жа́рко, тепло́, дождь, снег, со́лнце, зима́, весна́, ле́то, о́сень, се́рый, телеви́зор …) und früher.
// Neu als feste Wendungen eingeführt: идёт дождь / снег, зимо́й, весно́й, ле́том, о́сенью.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "17",
  einleitung:
    "<p>Du kennst jetzt drei Fälle: <strong>Präpositiv</strong> (Lektion 11), <strong>Akkusativ</strong> (Lektion 12) und <strong>Genitiv</strong> (Lektion 15 und 16). " +
    "Diese Lektion hilft dir, sie auseinanderzuhalten. Zum Üben dient ein Thema, über das man in jeder Familie spricht: <strong>das Wetter</strong>.</p>",
  abschnitte: [
    {
      titel: "Welcher Fall wann?",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Frage", "Fall", "Beispiel"],
          zeilen: [
            ["Где? (wo?), о чём? (worüber?)", "Präpositiv: -е / -и", "в Ташке́нте, о ма́ме"],
            ["Кого́? Что? (wen? was?)", "Akkusativ: -у / -ю, Person + а", "Я ви́жу ма́му, бра́та."],
            ["Отку́да? Чей? Чего́ нет?", "Genitiv: -а / -ы / -и", "из Ташке́нта, дом бра́та, нет вре́мени"]
          ]
        },
        {
          typ: "tabelle",
          titel: "Ein Wort, vier Formen: ма́ма",
          kopf: ["Fall", "Form", "Beispiel"],
          zeilen: [
            ["Nominativ", "ма́ма", "Ма́ма до́ма."],
            ["Genitiv", "ма́мы", "Ма́мы нет до́ма."],
            ["Akkusativ", "ма́му", "Я жду ма́му."],
            ["Präpositiv", "ма́ме", "Я ду́маю о ма́ме."]
          ]
        }
      ],
      merke: [
        "в/на (wo?), о → Präpositiv.",
        "Verb + wen/was? → Akkusativ.",
        "у, нет, из, без, для, мно́го, Zahlen ab 2 → Genitiv."
      ],
      links: [{ typ: "detail", ziel: "faelle", text: "Ausführlich erklärt: drei Fälle in einer Tabelle" }],
      aufgaben: [
        { typ: "mc", satz: "Я живу́ в ___ .", frage: "„Ich wohne in Moskau.“ Welche Form passt?", optionen: ["Москве́", "Москву́", "Москвы́", "Москва́"], richtig: 0, erklaerung: "Wo? в + Präpositiv: Москве́." },
        { typ: "mc", satz: "Я люблю́ ___ .", frage: "„Ich liebe Moskau.“ Welche Form passt?", optionen: ["Москву́", "Москве́", "Москвы́", "Москва́"], richtig: 0, erklaerung: "Wen/was liebe ich? Akkusativ: Москву́." },
        { typ: "mc", satz: "Я из ___ .", frage: "„Ich komme aus Moskau.“ Welche Form passt?", optionen: ["Москвы́", "Москве́", "Москву́", "Москва́"], richtig: 0, erklaerung: "из + Genitiv: Москвы́." },
        { typ: "mc", satz: "Мы говори́м о ___ .", frage: "„Wir sprechen über die Schwester.“ Welche Form passt?", optionen: ["сестре́", "сестру́", "сестры́", "сестра́"], richtig: 0, erklaerung: "о + Präpositiv: сестре́." },
        { typ: "mc", satz: "Я жду ___ .", frage: "„Ich warte auf die Schwester.“ Welche Form passt?", optionen: ["сестру́", "сестре́", "сестры́", "сестра́"], richtig: 0, erklaerung: "ждать + Akkusativ: сестру́." },
        { typ: "mc", satz: "У меня́ нет ___ .", frage: "„Ich habe keine Schwester.“ Welche Form passt?", optionen: ["сестры́", "сестре́", "сестру́", "сестра́"], richtig: 0, erklaerung: "нет + Genitiv: сестры́." },
        { typ: "mc", satz: "Ты ви́дишь ___ ?", frage: "„Siehst du den Bruder?“ Welche Form passt?", optionen: ["бра́та", "брат", "бра́те", "бра́ту"], richtig: 0, erklaerung: "Akkusativ, Person männlich: бра́та." },
        { typ: "mc", satz: "Мы ду́маем о ___ .", frage: "„Wir denken an den Bruder.“ Welche Form passt?", optionen: ["бра́те", "бра́та", "брат", "бра́ту"], richtig: 0, erklaerung: "о + Präpositiv: бра́те." },
        { typ: "mc", frage: "Fehler finden: In welchem Satz ist der Fall falsch?", optionen: ["Я живу́ в Москву́.", "Я люблю́ Москву́.", "Я из Москвы́.", "Я ду́маю о Москве́."], richtig: 0, erklaerung: "Wo? Präpositiv: в Москве́." }
      ]
    },
    {
      titel: "Wie ist das Wetter?",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Кака́я сего́дня пого́да?", "Wie ist heute das Wetter?"],
            ["Сего́дня хо́лодно.", "Heute ist es kalt."],
            ["Сего́дня жа́рко.", "Heute ist es heiß."],
            ["Сего́дня тепло́.", "Heute ist es warm."],
            ["Идёт дождь.", "Es regnet. (wörtlich: Regen geht)"],
            ["Идёт снег.", "Es schneit."],
            ["Сего́дня со́лнечно.", "Heute ist es sonnig."]
          ]
        },
        {
          typ: "text",
          html: "<p>„Es ist kalt“ heißt einfach <strong>хо́лодно</strong>, ohne „es“ und ohne „ist“. Diese Wörter auf -о kennst du schon: хорошо́, пло́хо.</p>" +
            "<p>Regen und Schnee „gehen“ im Russischen: <strong>Идёт дождь.</strong> Lerne идёт als festen Teil der Wendung.</p>" +
            "<p>Und mit Genitiv: <strong>Сего́дня нет дождя́.</strong> (Heute regnet es nicht, wörtlich: kein Regen.)</p>"
        }
      ],
      merke: [
        "хо́лодно, жа́рко, тепло́ = es ist kalt, heiß, warm.",
        "Идёт дождь / снег. = Es regnet / schneit.",
        "Нет дождя́. = Es regnet nicht. (Genitiv)"
      ],
      aufgaben: [
        { typ: "mc", satz: "Сего́дня хо́лодно.", frage: "Was bedeutet das?", optionen: ["Heute ist es kalt.", "Heute ist es heiß.", "Heute regnet es."], richtig: 0, erklaerung: "хо́лодно = es ist kalt." },
        { typ: "mc", satz: "Идёт снег.", frage: "Was bedeutet das?", optionen: ["Es schneit.", "Es regnet.", "Die Sonne scheint."], richtig: 0, erklaerung: "снег = Schnee, идёт снег = es schneit." },
        { typ: "mc", satz: "Сего́дня нет ___ .", frage: "„Heute regnet es nicht.“ Welche Form passt?", optionen: ["дождя́", "дождь", "дожде́", "дождю́"], richtig: 0, erklaerung: "нет + Genitiv: дождя́ (ь → я)." },
        { typ: "mc", frage: "Wie fragt man nach dem Wetter?", optionen: ["Кака́я сего́дня пого́да?", "Како́й сего́дня пого́да?", "Где пого́да?"], richtig: 0, erklaerung: "пого́да ist weiblich: кака́я." },
        { typ: "input", satz: "Идёт дождь.", frage: "Übersetze ins Deutsche.", antworten: ["Es regnet", "Es regnet gerade"], erklaerung: "Wörtlich „Regen geht“." },
        { typ: "input", satz: "Сего́дня жа́рко.", frage: "Übersetze ins Deutsche.", antworten: ["Heute ist es heiß", "Es ist heute heiß", "Heute ist es sehr warm"], erklaerung: "жа́рко = es ist heiß." },
        { typ: "reihenfolge", frage: "Bilde: „Heute ist es warm.“", teile: ["Сего́дня", "тепло́."], erklaerung: "Ohne „es“ und „ist“." },
        { typ: "mc", wort: "со́лнце", frage: "Was ist hier besonders an der Aussprache?", optionen: ["Das л wird nicht gesprochen: „sonze“.", "Das ц wird nicht gesprochen.", "Nichts, alles wird gesprochen."], richtig: 0, erklaerung: "со́лнце spricht man „sonze“, das л ist stumm." }
      ]
    },
    {
      titel: "Jahreszeiten",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Jahreszeit", "im …", "Deutsch"],
          zeilen: [
            ["зима́", "зимо́й", "Winter, im Winter"],
            ["весна́", "весно́й", "Frühling, im Frühling"],
            ["ле́то", "ле́том", "Sommer, im Sommer"],
            ["о́сень", "о́сенью", "Herbst, im Herbst"]
          ]
        },
        {
          typ: "text",
          html: "<p>„Im Winter“ heißt <strong>зимо́й</strong>, ohne в. Das ist eine Instrumental-Form, die du später kennenlernst. Lerne die vier Wörter vorerst als feste Formen.</p>" +
            "<p>Beispiele: <strong>В Ташке́нте ле́том жа́рко.</strong> (In Taschkent ist es im Sommer heiß.) <strong>В Герма́нии зимо́й хо́лодно.</strong></p>"
        }
      ],
      merke: [
        "зима́, весна́, ле́то, о́сень.",
        "im …: зимо́й, весно́й, ле́том, о́сенью (ohne в).",
        "В Ташке́нте ле́том жа́рко."
      ],
      aufgaben: [
        { typ: "mc", wort: "ле́то", frage: "Was bedeutet das?", optionen: ["Sommer", "Winter", "Frühling", "Herbst"], richtig: 0, erklaerung: "ле́то = Sommer." },
        { typ: "mc", wort: "о́сень", frage: "Was bedeutet das?", optionen: ["Herbst", "Frühling", "Winter", "Sommer"], richtig: 0, erklaerung: "о́сень = Herbst." },
        { typ: "mc", satz: "В Герма́нии ___ хо́лодно.", frage: "„In Deutschland ist es im Winter kalt.“ Was passt?", optionen: ["зимо́й", "в зиме́", "зима́", "в зи́му"], richtig: 0, erklaerung: "im Winter = зимо́й, ohne в." },
        { typ: "mc", satz: "В Ташке́нте ___ жа́рко.", frage: "„In Taschkent ist es im Sommer heiß.“ Was passt?", optionen: ["ле́том", "в ле́те", "ле́то", "ле́та"], richtig: 0, erklaerung: "im Sommer = ле́том." },
        { typ: "input", satz: "В Ташке́нте ле́том жа́рко.", frage: "Übersetze ins Deutsche.", antworten: ["In Taschkent ist es im Sommer heiß", "Im Sommer ist es in Taschkent heiß", "In Tashkent ist es im Sommer heiß", "Im Sommer ist es in Tashkent heiß"], erklaerung: "в Ташке́нте = in Taschkent (Präpositiv), ле́том = im Sommer." },
        { typ: "input", wort: "весно́й", frage: "Was bedeutet das? (auf Deutsch)", antworten: ["im Frühling", "im Frühjahr"], erklaerung: "весна́ → весно́й = im Frühling." },
        { typ: "reihenfolge", frage: "Bilde: „Im Winter schneit es oft.“", teile: ["Зимо́й", "ча́сто", "идёт", "снег."], erklaerung: "ча́сто steht vor dem Verb." }
      ]
    },
    {
      titel: "Alles zusammen",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Ein kurzes Telefonat zwischen Lena in Deutschland und ihrer Oma in Taschkent. Achte auf die Fälle:</p>"
        },
        {
          typ: "tabelle",
          kopf: ["", "Russisch", "Deutsch"],
          zeilen: [
            ["Oma", "Ле́на, кака́я у вас пого́да?", "Lena, wie ist bei euch das Wetter?"],
            ["Lena", "Хо́лодно, идёт дождь. А в Ташке́нте?", "Kalt, es regnet. Und in Taschkent?"],
            ["Oma", "У нас тепло́, нет дождя́.", "Bei uns ist es warm, kein Regen."],
            ["Lena", "Я ду́маю о тебе́ и о де́душке!", "Ich denke an dich und an Opa!"],
            ["Oma", "Мы то́же ждём тебя́ ле́том!", "Wir erwarten dich im Sommer!"]
          ]
        },
        {
          typ: "text",
          html: "<p>о тебе́ ist der Präpositiv von ты. у вас / у нас heißt hier „bei euch / bei uns“.</p>"
        }
      ],
      merke: ["у нас / у вас = bei uns / bei euch (auch fürs Wetter)."],
      aufgaben: [
        { typ: "mc", satz: "А в Ташке́нте?", frage: "Welcher Fall steht nach в hier?", optionen: ["Präpositiv (wo?)", "Akkusativ", "Genitiv"], richtig: 0, erklaerung: "в + wo? = Präpositiv: в Ташке́нте." },
        { typ: "mc", satz: "У нас тепло́, нет дождя́.", frage: "Warum heißt es дождя́?", optionen: ["Genitiv nach нет", "Akkusativ nach тепло́", "Mehrzahl"], richtig: 0, erklaerung: "нет + Genitiv." },
        { typ: "mc", satz: "Я ду́маю о ___ .", frage: "„Ich denke an Opa.“ Welche Form passt?", optionen: ["де́душке", "де́душку", "де́душки", "де́душка"], richtig: 0, erklaerung: "о + Präpositiv: -а → -е." },
        { typ: "mc", satz: "Мы ждём ___ ле́том.", frage: "„Wir warten im Sommer auf dich.“ Was passt?", optionen: ["тебя́", "ты", "тебе́", "твой"], richtig: 0, erklaerung: "ждать + Akkusativ: тебя́." },
        { typ: "input", satz: "Кака́я у вас пого́да?", frage: "Übersetze ins Deutsche.", antworten: ["Wie ist bei euch das Wetter", "Wie ist das Wetter bei euch", "Wie ist bei Ihnen das Wetter", "Wie ist das Wetter bei Ihnen"], erklaerung: "у вас = bei euch / bei Ihnen." },
        { typ: "reihenfolge", frage: "Bring das Telefonat in die richtige Reihenfolge.", teile: ["Ле́на, кака́я у вас пого́да?", "Хо́лодно, идёт дождь. А в Ташке́нте?", "У нас тепло́, нет дождя́."], erklaerung: "Frage, Antwort mit Rückfrage, Antwort." }
      ]
    }
  ],
  details: {
    faelle: {
      titel: "Drei Fälle in einer Tabelle",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["", "Präpositiv", "Akkusativ", "Genitiv"],
          zeilen: [
            ["männlich, Ding (стол)", "столе́", "стол", "стола́"],
            ["männlich, Person (брат)", "бра́те", "бра́та", "бра́та"],
            ["sächlich (окно́)", "окне́", "окно́", "окна́"],
            ["weiblich -а (ма́ма)", "ма́ме", "ма́му", "ма́мы"],
            ["weiblich -ия (Росси́я)", "Росси́и", "Росси́ю", "Росси́и"],
            ["weiblich -ь (дверь)", "о две́ри (wo?: на двери́)", "дверь", "две́ри"]
          ]
        },
        {
          typ: "text",
          html: "<p>Du siehst: Bei männlichen Personen sind Akkusativ und Genitiv gleich (бра́та). Bei weiblichen Wörtern auf -ия und -ь sind Präpositiv und Genitiv gleich geschrieben.</p>"
        }
      ],
      merke: [
        "Person männlich: Akkusativ = Genitiv (бра́та).",
        "Präpositiv fast immer -е, außer -ия und weiblich -ь → -и (aber дождь → о дожде́)."
      ]
    }
  },
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Welche Reihe ist richtig?", optionen: ["в Росси́и, люблю́ Росси́ю, из Росси́и", "в Росси́ю, люблю́ Росси́и, из Росси́я", "в Росси́я, люблю́ Росси́я, из Росси́ю"], richtig: 0, erklaerung: "wo: Präpositiv, lieben: Akkusativ, aus: Genitiv." },
      { typ: "input", satz: "Зимо́й в Герма́нии ча́сто идёт дождь.", frage: "Übersetze ins Deutsche.", antworten: ["Im Winter regnet es in Deutschland oft", "In Deutschland regnet es im Winter oft", "Im Winter regnet es oft in Deutschland"], erklaerung: "зимо́й = im Winter, в Герма́нии = in Deutschland, ча́сто = oft." }
    ]
  },
  wiederholung: [
    { lektion: "16", typ: "mc", satz: "У меня́ два ___ .", frage: "„Ich habe zwei Brüder.“ Welche Form passt?", optionen: ["бра́та", "бра́тьев", "брат", "бра́тья"], richtig: 0, erklaerung: "2–4: Genitiv Einzahl: два бра́та." },
    { lektion: "16", typ: "mc", satz: "буты́лка ___", frage: "„eine Flasche Milch“: Welche Form passt?", optionen: ["молока́", "молоко́", "молоку́", "молоке́"], richtig: 0, erklaerung: "Sächlich -о → -а: молока́." },
    { lektion: "13", typ: "mc", satz: "Ма́ма сейча́с ___ .", frage: "„Mama ist gerade beschäftigt.“ Was passt?", optionen: ["занята́", "за́нят", "за́няты"], richtig: 0, erklaerung: "Frau: занята́." },
    { lektion: "8", typ: "mc", satz: "Ты ___ сок?", frage: "„Willst du Saft?“ Welche Form passt?", optionen: ["хо́чешь", "хоти́шь", "хочу́", "хо́чет"], richtig: 0, erklaerung: "Einzahl wie die е-Gruppe: ты хо́чешь." }
  ]
});
