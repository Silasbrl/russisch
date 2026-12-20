// Dialog 5: Besuch, Einladung, Gastgeschenk. Titel, Ziel, Niveau und Block stehen in index.js.
// Nur Grammatik aus Lektion 1 bis 21. Wörter: Block 1 bis 26 (neu aus Block 26: гость, хозя́йка, приглаша́ть, цвето́к, торт, пра́здник,
// рожде́ние, поздравля́ть, пиро́г, приходи́ть …).
// Als feste Wendungen eingeführt: Проходи́те!, Сади́тесь!, Угоща́йтесь!, С днём рожде́ния!, Спаси́бо за …, Приходи́те ещё! (Imperativ erst in Lektion 27).
// Personen und Namen sind erfunden.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "D5",
  einleitung:
    "<p>Zu Besuch kommen gehört in usbekisch-russischen Familien zum Wichtigsten. Man bringt etwas mit, wird reich bewirtet und bedankt sich ausgiebig. " +
    "Dieser Dialog nutzt den Dativ (Э́то вам!) und den Instrumental (С днём рожде́ния!) aus den letzten beiden Lektionen.</p>",
  abschnitte: [
    {
      titel: "Ankommen und schenken",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Max und Lena besuchen Tante Gulja zum Geburtstag. Gulja ist die Hausherrin (хозя́йка), Max und Lena sind die Gäste (го́сти).</p>"
        },
        {
          typ: "tabelle",
          kopf: ["", "Russisch", "Deutsch"],
          zeilen: [
            ["Gulja", "Здра́вствуйте! Проходи́те, пожа́луйста!", "Hallo! Kommt bitte herein!"],
            ["Lena", "Тётя Гу́ля, с днём рожде́ния!", "Tante Gulja, alles Gute zum Geburtstag!"],
            ["Max", "Поздравля́ю вас! Э́то вам.", "Herzlichen Glückwunsch! Das ist für Sie."],
            ["Gulja", "Каки́е краси́вые цветы́! Спаси́бо!", "Was für schöne Blumen! Danke!"],
            ["Lena", "И торт. Ма́ма сама́ пекла́.", "Und eine Torte. Mama hat sie selbst gebacken."],
            ["Gulja", "Спаси́бо ма́ме! Сади́тесь за стол!", "Danke an Mama! Setzt euch an den Tisch!"]
          ]
        },
        {
          typ: "text",
          html: "<p><strong>С днём рожде́ния!</strong> ist Instrumental (день → днём): wörtlich „mit dem Tag der Geburt“, ergänze im Kopf „ich gratuliere“. " +
            "<strong>Поздравля́ю!</strong> heißt „Ich gratuliere!“, mit Person im Akkusativ: Поздравля́ю вас / тебя́.</p>" +
            "<p><strong>Э́то вам</strong> (Dativ) ist der übliche Satz zum Geschenk. <strong>Проходи́те!</strong> und <strong>Сади́тесь!</strong> sind Aufforderungen, lerne sie als feste Wendungen. " +
            "пекла́ (hat gebacken) ist eine unregelmäßige Vergangenheit, nur zum Verstehen.</p>"
        }
      ],
      merke: [
        "С днём рожде́ния! = Alles Gute zum Geburtstag!",
        "Поздравля́ю (вас / тебя́)! = Herzlichen Glückwunsch!",
        "Э́то вам / тебе́. = Das ist für Sie / dich.",
        "Проходи́те! Сади́тесь! = Kommt herein! Setzt euch!"
      ],
      links: [{ typ: "lektion", ziel: "21", text: "Siehe auch: Lektion 21 · Instrumental" }],
      aufgaben: [
        { typ: "mc", frage: "Jemand hat Geburtstag. Was sagst du?", optionen: ["С днём рожде́ния!", "Прия́тного аппети́та!", "Всё, спаси́бо."], richtig: 0, erklaerung: "С днём рожде́ния! = Alles Gute zum Geburtstag!" },
        { typ: "raster", frage: "Geschenke und Dank: Ergänze die Dativform.", kopf: ["Wem?", "", "Dativ"], zeilen: [["der Tante (gesiezt)", "Э́то", ["вам"]], ["deinem Cousin", "Э́то", ["тебе́"]], ["Mama (danken)", "Спаси́бо", ["ма́ме"]]], erklaerung: "Wem? Dativ: вам (von вы), тебе́ (von ты), ма́ме (-а → -е)." },
        { typ: "mc", satz: "Проходи́те, пожа́луйста!", frage: "Was sagt die Gastgeberin?", optionen: ["Kommt bitte herein!", "Setzt euch bitte!", "Esst bitte!"], richtig: 0, erklaerung: "Проходи́те = kommt herein, geht durch." },
        { typ: "mc", satz: "Сади́тесь за стол!", frage: "Was bedeutet das?", optionen: ["Setzt euch an den Tisch!", "Deckt den Tisch!", "Steht vom Tisch auf!"], richtig: 0, erklaerung: "Сади́тесь = setzt euch. за стол = an den Tisch (hier mit Akkusativ, weil es eine Richtung ist)." },
        { typ: "input", satz: "Поздравля́ю вас!", frage: "Übersetze ins Deutsche.", antworten: ["Herzlichen Glückwunsch", "Ich gratuliere Ihnen", "Ich gratuliere euch", "Glückwunsch", "Gratuliere"], erklaerung: "поздравля́ть = gratulieren." },
        { typ: "input", satz: "Каки́е краси́вые цветы́!", frage: "Übersetze ins Deutsche.", antworten: ["Was für schöne Blumen", "Welche schönen Blumen", "So schöne Blumen", "Wie schön die Blumen sind"], erklaerung: "Каки́е …! = Was für …!" },
        { typ: "reihenfolge", frage: "Bring die Begrüßung in die richtige Reihenfolge.", teile: ["Здра́вствуйте! Проходи́те, пожа́луйста!", "Тётя Гу́ля, с днём рожде́ния!", "Поздравля́ю вас! Э́то вам."], erklaerung: "Hereinbitten, gratulieren, Geschenk überreichen." }
      ]
    },
    {
      titel: "Am Tisch und Abschied",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["", "Russisch", "Deutsch"],
          zeilen: [
            ["Gulja", "Угоща́йтесь! Вот плов, вот пиро́г.", "Greift zu! Hier ist Plov, hier ist Kuchen."],
            ["Max", "Как вку́сно! Вы о́чень хорошо́ гото́вите.", "Wie lecker! Sie kochen sehr gut."],
            ["Gulja", "Ешь, ешь! Ещё пирога́?", "Iss, iss! Noch etwas Kuchen?"],
            ["Max", "Спаси́бо, я уже́ сыт.", "Danke, ich bin schon satt."],
            ["Lena", "Ну, нам пора́. Спаси́бо за всё!", "Na, wir müssen los. Danke für alles!"],
            ["Gulja", "Спаси́бо, что пришли́! Приходи́те ещё!", "Danke, dass ihr gekommen seid! Kommt wieder!"]
          ]
        },
        {
          typ: "text",
          html: "<p><strong>Угоща́йтесь!</strong> = Bedient euch! / Greift zu! <strong>Ещё пирога́?</strong> steht im Genitiv: „noch (etwas) vom Kuchen“. " +
            "<strong>Нам пора́</strong> (Dativ) heißt „Es ist Zeit für uns, wir müssen los“. Allein: Мне пора́.</p>" +
            "<p><strong>Спаси́бо за</strong> + Akkusativ = Danke für …: Спаси́бо за всё, Спаси́бо за пода́рок (Geschenk). " +
            "Und ein Tipp: In usbekischen Familien wird oft mehrmals nachgelegt. Ein höfliches Спаси́бо, я уже́ сыт (Frau: сыта́) ist völlig in Ordnung.</p>"
        }
      ],
      merke: [
        "Угоща́йтесь! = Greift zu!",
        "Мне / нам пора́. = Ich muss / wir müssen los.",
        "Спаси́бо за всё! = Danke für alles!",
        "Приходи́те ещё! = Kommt wieder!"
      ],
      aufgaben: [
        { typ: "mc", satz: "Угоща́йтесь!", frage: "Was bedeutet das?", optionen: ["Greift zu!", "Kommt herein!", "Auf Wiedersehen!"], richtig: 0, erklaerung: "Угоща́йтесь = bedient euch." },
        { typ: "input", satz: "Ещё ___ ?", frage: "„Noch etwas Kuchen?“ Ergänze пиро́г in der richtigen Form.", antworten: ["пирога́"], erklaerung: "Genitiv: „etwas vom Kuchen“, пиро́г → пирога́." },
        { typ: "mc", frage: "Du willst dich verabschieden, weil du gehen musst. Was sagst du?", optionen: ["Мне пора́.", "Я пора́.", "Меня́ пора́."], richtig: 0, erklaerung: "Мне пора́ – Dativ." },
        { typ: "input", satz: "Спаси́бо, я уже́ ___ .", frage: "Lena (eine Frau) ist satt. Ergänze сыт in der richtigen Form.", antworten: ["сыта́"], erklaerung: "Kurzform nach dem Geschlecht: Mann сыт, Frau сыта́." },
        { typ: "input", satz: "Спаси́бо за ___ !", frage: "„Danke für alles!“ Ergänze das fehlende Wort.", antworten: ["всё"], erklaerung: "спаси́бо за + Akkusativ: всё." },
        { typ: "input", satz: "Как вку́сно!", frage: "Übersetze ins Deutsche.", antworten: ["Wie lecker", "Wie köstlich", "Wie gut das schmeckt", "Lecker", "Das ist lecker", "Wie lecker das ist"], erklaerung: "вку́сно = lecker." },
        { typ: "input", satz: "Приходи́те ещё!", frage: "Übersetze ins Deutsche.", antworten: ["Kommt wieder", "Kommen Sie wieder", "Kommt noch mal", "Kommt mal wieder", "Kommen Sie noch mal"], erklaerung: "Feste Wendung beim Abschied." },
        { typ: "reihenfolge", frage: "Bilde: „Na, wir müssen los. Danke für alles!“", teile: ["Ну,", "нам", "пора́.", "Спаси́бо", "за", "всё!"], erklaerung: "нам пора́ (Dativ), спаси́бо за всё." },
        { typ: "mc", frage: "Fehler finden: Welche Wendung ist falsch?", optionen: ["С день рожде́ния!", "С днём рожде́ния!", "Э́то вам.", "Мне пора́."], richtig: 0, erklaerung: "с + Instrumental: с днём." },
        { typ: "frei", frage: "Du kommst zu Besuch und überreichst ein Geschenk. Was sagst du?", muster: ["Здра́вствуйте! Э́то вам пода́рок.", "Здра́вствуйте! Э́то вам."], pruefliste: ["вам = für Sie / euch"], erklaerung: "Э́то вам. = Das ist für Sie." },
        { typ: "frei", frage: "Verabschiede dich nach dem Abend und bedanke dich.", muster: ["Спаси́бо за ве́чер! Всё бы́ло о́чень вку́сно. До свида́ния!", "Спаси́бо за приглаше́ние! До свида́ния!"], pruefliste: ["спаси́бо за + Akkusativ", "До свида́ния"], erklaerung: "Dank mit за + Akkusativ." }
      ]
    }
  ],
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Was passt zum Abschied bei der Gastgeberin?", optionen: ["Спаси́бо за всё! Всё бы́ло о́чень вку́сно.", "Ско́лько с меня́?", "Э́то до́рого!"], richtig: 0, erklaerung: "Man bedankt sich für alles und lobt das Essen." },
      { typ: "input", satz: "Поздравля́ю тебя́ с днём рожде́ния!", frage: "Übersetze ins Deutsche.", antworten: ["Ich gratuliere dir zum Geburtstag", "Herzlichen Glückwunsch zum Geburtstag", "Alles Gute zum Geburtstag", "Alles Gute zum Geburtstag dir"], erklaerung: "поздравля́ть кого́ (Akkusativ) с чем (Instrumental)." }
    ]
  },
  wiederholung: [
    { lektion: "21", typ: "mc", satz: "Я живу́ с ___ .", frage: "„Ich wohne mit dem Bruder.“ Welche Form passt?", optionen: ["бра́том", "бра́та", "бра́ту", "бра́те"], richtig: 0, erklaerung: "с + Instrumental, männlich: -ом." },
    { lektion: "21", typ: "mc", satz: "Па́па рабо́тает ___ .", frage: "„Papa arbeitet als Fahrer.“ Welche Form passt?", optionen: ["води́телем", "води́тель", "води́теля", "води́телю"], richtig: 0, erklaerung: "рабо́тать + Instrumental." },
    { lektion: "20", typ: "mc", satz: "Я ___ помога́ю.", frage: "„Ich helfe ihm.“ Was passt?", optionen: ["ему́", "его́", "он", "им"], richtig: 0, erklaerung: "ему́ = ihm (Dativ), его́ = ihn (Akkusativ)." },
    { lektion: "D3", typ: "mc", satz: "Ты голо́дный?", frage: "Was bedeutet das?", optionen: ["Hast du Hunger?", "Bist du satt?", "Isst du gern?"], richtig: 0, erklaerung: "голо́дный = hungrig." }
  ]
});
