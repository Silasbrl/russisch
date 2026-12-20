// Dialog 9: Feste und Glückwünsche. Ergänzungslektion ohne eigenen Wortblock.
// Titel, Ziel und Niveau stehen in index.js. Grammatik aus Lektion 1 bis 32 (с + Instrumental, Dativ, Genitiv).
// Als feste Wendungen eingeführt: С … !, Поздравля́ю (тебя́ / вас) с …, Жела́ю (тебе́ / вам) + Genitiv, За … ! (Trinkspruch), Всего́ хоро́шего!
// Neue Wörter: пра́здник, Навру́з, пода́рок, сча́стье, успе́х, жела́ть, поздравля́ть, встре́ча. Personen und Namen sind erfunden.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "D9",
  einleitung:
    "<p>Geburtstage, Neujahr, Навру́з im Frühling, der 8. März: In der Familie wird viel gefeiert und viel gewünscht. " +
    "Hier lernst du die festen Glückwünsche, wie man etwas wünscht und wie ein Trinkspruch am Tisch geht.</p>",
  abschnitte: [
    {
      titel: "Glückwünsche: С …!",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch", "Wann?"],
          zeilen: [
            ["С днём рожде́ния!", "Alles Gute zum Geburtstag!", "Geburtstag"],
            ["С Но́вым го́дом!", "Frohes neues Jahr!", "Neujahr"],
            ["С Навру́зом!", "Frohes Nouruz!", "21. März, Frühlingsfest"],
            ["С Восьмы́м ма́рта!", "Alles Gute zum Frauentag!", "8. März"],
            ["С пра́здником!", "Frohes Fest!", "jedes Fest"]
          ]
        },
        {
          typ: "text",
          html: "<p>Hinter allen Wünschen steckt <strong>с</strong> + Instrumental: с днём (день), с Но́вым го́дом (Но́вый год), с пра́здником (пра́здник). " +
            "Ausführlich sagt man <strong>Поздравля́ю тебя́ / вас с …!</strong> = Ich gratuliere dir / Ihnen zu …, als Familie <strong>Поздравля́ем!</strong></p>" +
            "<p>Навру́з ist in Usbekistan ein großes Frühlingsfest am 21. März mit Besuchen bei Verwandten. Der 8. März ist dort wie in Russland ein wichtiger Feiertag: Man gratuliert allen Frauen in der Familie.</p>"
        }
      ],
      merke: [
        "С днём рожде́ния! С Но́вым го́дом! С пра́здником!",
        "с + Instrumental: пра́здник → с пра́здник<b>ом</b>.",
        "Поздравля́ю тебя́ / вас с … ! = Ich gratuliere dir / Ihnen zu …"
      ],
      aufgaben: [
        { typ: "input", frage: "Deine Tante hat Geburtstag. Gratuliere ihr kurz (drei Wörter).", antworten: ["С днём рожде́ния"], erklaerung: "С днём рожде́ния! (день → днём, Instrumental)." },
        { typ: "mc", frage: "Am 1. Januar sagst du:", optionen: ["С Но́вым го́дом!", "С днём рожде́ния!", "Всего́ хоро́шего!"], richtig: 0, erklaerung: "Но́вый год → с Но́вым го́дом." },
        { typ: "input", satz: "С ___ !", frage: "„Frohes Fest!“ Ergänze пра́здник im Instrumental.", antworten: ["пра́здником"], erklaerung: "с + Instrumental: пра́здник → пра́здником." },
        { typ: "luecken", frage: "„Ich gratuliere Ihnen zum Nouruz!“", text: "Поздравля́ю {1} с {2}!", luecken: [["вас"], ["Навру́зом"]], erklaerung: "поздравля́ть кого́ (Akkusativ): вас. с + Instrumental: Навру́зом." },
        { typ: "mc", satz: "Поздравля́ем ___ с Восьмы́м ма́рта!", frage: "„Wir gratulieren dir zum 8. März!“ Was passt?", optionen: ["тебя́", "тебе́", "ты"], richtig: 0, erklaerung: "поздравля́ть + Akkusativ: тебя́." },
        { typ: "input", satz: "С Восьмы́м ма́рта!", frage: "Übersetze ins Deutsche.", antworten: ["Alles Gute zum Frauentag", "Alles Gute zum 8. März", "Alles Gute zum achten März", "Herzlichen Glückwunsch zum Frauentag", "Herzlichen Glückwunsch zum 8. März", "Alles Gute zum Weltfrauentag"], erklaerung: "Am 8. März gratuliert man allen Frauen." }
      ]
    },
    {
      titel: "Wünschen: Жела́ю …",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Grundform", "Жела́ю тебе́ … (Genitiv)", "Deutsch"],
          zeilen: [
            ["здоро́вье", "здоро́вь<b>я</b>", "Gesundheit"],
            ["сча́стье", "сча́сть<b>я</b>", "Glück"],
            ["любо́вь", "любв<b>и́</b>", "Liebe"],
            ["успе́хи (Pl.)", "успе́х<b>ов</b>", "Erfolg"],
            ["всё хоро́шее", "всег<b>о́</b> хоро́ш<b>его</b>", "alles Gute"]
          ]
        },
        {
          typ: "text",
          html: "<p><strong>жела́ть</strong>: wem im Dativ, was im Genitiv: <strong>Жела́ю тебе́ здоро́вья!</strong> = Ich wünsche dir Gesundheit. " +
            "Mehrere Wünsche kommen einfach hintereinander: <i>Жела́ю вам здоро́вья, сча́стья и успе́хов!</i> " +
            "<strong>Всего́ хоро́шего!</strong> ist außerdem ein freundlicher Abschiedsgruß.</p>"
        }
      ],
      merke: [
        "Жела́ю + wem (Dativ) + was (Genitiv).",
        "Жела́ю тебе́ здоро́вья, сча́стья и любви́!",
        "Всего́ хоро́шего! = Alles Gute! (auch zum Abschied)"
      ],
      aufgaben: [
        { typ: "raster", frage: "Setze in den Genitiv: Жела́ю тебе́ …", kopf: ["Grundform", "Genitiv"], zeilen: [["здоро́вье", ["здоро́вья"]], ["сча́стье", ["сча́стья"]], ["успе́хи", ["успе́хов"]]], erklaerung: "Sächlich -е → -я, Plural -и → -ов." },
        { typ: "input", satz: "Жела́ю ___ здоро́вья!", frage: "„Ich wünsche Ihnen Gesundheit!“ Ergänze вы im Dativ.", antworten: ["вам"], erklaerung: "жела́ть кому́: вы → вам." },
        { typ: "mc", satz: "Жела́ю тебе́ ___ !", frage: "„Ich wünsche dir Glück!“ Was passt?", optionen: ["сча́стья", "сча́стье", "сча́стьем"], richtig: 0, erklaerung: "Nach жела́ть steht der Genitiv: сча́стья." },
        { typ: "luecken", frage: "„Ich wünsche dir Gesundheit und Liebe!“", text: "Жела́ю {1} здоро́вья и {2}!", luecken: [["тебе́"], ["любви́"]], erklaerung: "тебе́ (Dativ), любо́вь → любви́ (Genitiv)." },
        { typ: "input", satz: "Всего́ хоро́шего!", frage: "Übersetze ins Deutsche.", antworten: ["Alles Gute", "Alles Gute!"], erklaerung: "Wunsch und Abschiedsgruß zugleich." },
        { typ: "reihenfolge", frage: "Bilde: „Wir wünschen euch Glück!“", teile: ["Жела́ем", "вам", "сча́стья!"], erklaerung: "мы жела́ем, вам (Dativ), сча́стья (Genitiv)." }
      ]
    },
    {
      titel: "Am festlichen Tisch",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["", "Russisch", "Deutsch"],
          zeilen: [
            ["Max", "Э́то тебе́. С днём рожде́ния!", "Das ist für dich. Alles Gute zum Geburtstag!"],
            ["Lola", "Ой, како́й краси́вый пода́рок! Спаси́бо!", "Oh, was für ein schönes Geschenk! Danke!"],
            ["Onkel Rustam", "Дороги́е го́сти! Я хочу́ сказа́ть тост.", "Liebe Gäste! Ich möchte einen Trinkspruch sagen."],
            ["Onkel Rustam", "Жела́ю Ло́ле здоро́вья и сча́стья. За Ло́лу!", "Ich wünsche Lola Gesundheit und Glück. Auf Lola!"],
            ["Alle", "За Ло́лу!", "Auf Lola!"],
            ["Max", "Я не пью. Мо́жно сок?", "Ich trinke nicht. Geht auch Saft?"],
            ["Oma", "Коне́чно! Сок то́же мо́жно.", "Natürlich! Saft geht auch."]
          ]
        },
        {
          typ: "text",
          html: "<p>Ein Trinkspruch endet mit <strong>За</strong> + Akkusativ: <strong>За здоро́вье!</strong>, <strong>За ва́ше здоро́вье!</strong>, <strong>За роди́телей!</strong>, <strong>За встре́чу!</strong> (Auf unser Wiedersehen!). " +
            "In vielen usbekischen Familien sind Trinksprüche lang und feierlich, oft spricht zuerst der Älteste. Mit Tee oder Saft anzustoßen ist völlig in Ordnung.</p>" +
            "<p><strong>Э́то тебе́ / вам.</strong> = Das ist für dich / Sie (beim Schenken). <strong>Спаси́бо за пода́рок!</strong> = Danke für das Geschenk.</p>"
        }
      ],
      merke: [
        "За + Akkusativ: За здоро́вье! За роди́телей! За встре́чу!",
        "Э́то тебе́. = Das ist für dich. Спаси́бо за пода́рок!",
        "Я не пью. Мо́жно сок? = höflich ablehnen."
      ],
      aufgaben: [
        { typ: "input", satz: "За ___ !", frage: "„Auf Mama!“ Ergänze ма́ма im Akkusativ.", antworten: ["ма́му"], erklaerung: "За + Akkusativ: ма́ма → ма́му." },
        { typ: "mc", frage: "Du überreichst ein Geschenk. Was sagst du?", optionen: ["Э́то тебе́.", "Э́то твой.", "Спаси́бо за пода́рок."], richtig: 0, erklaerung: "Э́то тебе́ = Das ist für dich." },
        { typ: "input", satz: "За встре́чу!", frage: "Übersetze ins Deutsche.", antworten: ["Auf unser Wiedersehen", "Auf das Wiedersehen", "Auf unser Treffen", "Auf das Treffen", "Auf die Begegnung", "Auf unsere Begegnung"], erklaerung: "встре́ча = Treffen, Wiedersehen. За + Akkusativ." },
        { typ: "luecken", frage: "„Danke für das Geschenk!“ und „Auf eure Gesundheit!“", text: "Спаси́бо за {1}! – За {2} здоро́вье!", luecken: [["пода́рок"], ["ва́ше"]], erklaerung: "за пода́рок (Akkusativ = Nominativ), ва́ше здоро́вье (sächlich)." },
        { typ: "mc", frage: "Du trinkst keinen Alkohol. Was sagst du höflich?", optionen: ["Я не пью. Мо́жно сок?", "Я не ем. Мо́жно сок?", "Нет, не хочу́ тост."], richtig: 0, erklaerung: "Я не пью = Ich trinke nicht (Alkohol)." },
        { typ: "reihenfolge", frage: "Bilde: „Auf eure Gesundheit!“", teile: ["За", "ва́ше", "здоро́вье!"], erklaerung: "За + Akkusativ, здоро́вье ist sächlich: ва́ше." },
        { typ: "frei", frage: "Gratuliere deinem Onkel zum Geburtstag und wünsch ihm etwas.", muster: ["Дя́дя, с днём рожде́ния! Жела́ю тебе́ здоро́вья и сча́стья!"], pruefliste: ["С днём рожде́ния!", "Жела́ю + Genitiv"], erklaerung: "Was man wünscht, steht im Genitiv." },
        { typ: "frei", frage: "Sprich einen kurzen Trinkspruch auf die Familie.", muster: ["За семью́!", "Дава́йте вы́пьем за на́шу семью́!"], pruefliste: ["за + Akkusativ"], erklaerung: "Trinkspruch: за + Akkusativ." }
      ]
    }
  ],
  festigung: {
    runde: 10,
    aufgaben: [
      { typ: "luecken", frage: "„Alles Gute zum Geburtstag! Ich wünsche dir Glück!“", text: "С {1} рожде́ния! Жела́ю тебе́ {2}!", luecken: [["днём"], ["сча́стья"]], erklaerung: "с днём (Instrumental), сча́стья (Genitiv nach жела́ть)." },
      { typ: "mc", frage: "Fehler finden: Welcher Satz ist falsch?", optionen: ["Жела́ю тебе́ здоро́вье!", "Жела́ю тебе́ здоро́вья!", "С Но́вым го́дом!", "За роди́телей!"], richtig: 0, erklaerung: "Nach жела́ть steht der Genitiv: здоро́вья." },
      { typ: "input", satz: "С ___ го́дом!", frage: "„Frohes neues Jahr!“ Ergänze.", antworten: ["Но́вым"], erklaerung: "с + Instrumental: Но́вый год → с Но́вым го́дом." },
      { typ: "raster", frage: "Ergänze den Trinkspruch (За + Akkusativ).", kopf: ["Grundform", "За …!"], zeilen: [["ба́бушка", ["ба́бушку"]], ["роди́тели", ["роди́телей"]], ["па́па", ["па́пу"]]], erklaerung: "-а → -у, auch bei па́па; роди́тели (Personen, Plural) → роди́телей." },
      { typ: "mc", satz: "Поздравля́ю вас ___ пра́здником!", frage: "Was passt?", optionen: ["с", "за", "на"], richtig: 0, erklaerung: "поздравля́ть с + Instrumental." },
      { typ: "input", satz: "Жела́ю вам здоро́вья и успе́хов!", frage: "Übersetze ins Deutsche.", antworten: ["Ich wünsche Ihnen Gesundheit und Erfolg", "Ich wünsche euch Gesundheit und Erfolg", "Ich wünsche Ihnen Gesundheit und viel Erfolg", "Ich wünsche euch Gesundheit und viel Erfolg"], erklaerung: "успе́хи = Erfolg (meist Plural)." },
      { typ: "reihenfolge", frage: "Bilde: „Wir gratulieren dir zum Feiertag!“", teile: ["Поздравля́ем", "тебя́", "с", "пра́здником!"], erklaerung: "поздравля́ть кого́ с чем." }
    ]
  },
  wiederholung: [
    { lektion: "23", typ: "input", satz: "Я иду́ в кино́ с ___ .", frage: "„Ich gehe mit Papa ins Kino.“ Ergänze па́па im Instrumental.", antworten: ["па́пой"], erklaerung: "с + Instrumental: па́па → па́пой." },
    { lektion: "20", typ: "mc", satz: "Я звоню́ ___ .", frage: "„Ich rufe Oma an.“ Was passt?", optionen: ["ба́бушке", "ба́бушку", "ба́бушки"], richtig: 0, erklaerung: "звони́ть кому́: Dativ ба́бушке." },
    { lektion: "15", typ: "input", satz: "У меня́ нет ___ .", frage: "„Ich habe keinen Bruder.“ Ergänze брат im Genitiv.", antworten: ["бра́та"], erklaerung: "нет + Genitiv: брат → бра́та." },
    { lektion: "D8", typ: "mc", frage: "Jemand ist krank. Was wünschst du?", optionen: ["Выздора́вливай!", "С пра́здником!", "За здоро́вье!"], richtig: 0, erklaerung: "Выздора́вливай! = Gute Besserung!" }
  ]
});
