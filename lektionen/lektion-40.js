// Lektion 40 (Modul 3, B1): Meinung sagen und zusammenhängend erzählen. Ergänzung ohne Wortblock.
// Personen sind erfunden.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "40",
  einleitung:
    "<p>Auf B1 sagst du nicht mehr nur einzelne Sätze, sondern erzählst und begründest. Dafür brauchst du Wendungen für die eigene Meinung und Wörter, die Sätze verbinden.</p>",
  abschnitte: [
    {
      titel: "Meinung sagen: по-мо́ему, я счита́ю",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["По-мо́ему, …", "Meiner Meinung nach …"],
            ["Я счита́ю, что …", "Ich finde, dass … / Ich bin der Meinung …"],
            ["Мне ка́жется, что …", "Ich glaube, … (vorsichtiger)"],
            ["Я согла́сен / согла́сна.", "Ich bin einverstanden. (Mann / Frau)"],
            ["Я не согла́сен / не согла́сна.", "Ich sehe das anders."],
            ["Ты прав / права́.", "Du hast recht. (zu Mann / Frau)"],
            ["С одно́й стороны́ …, с друго́й стороны́ …", "Einerseits …, andererseits …"]
          ]
        }
      ],
      merke: [
        "По-мо́ему, … / Я счита́ю, что … / Мне ка́жется, что …",
        "Я (не) согла́сен / согла́сна. Ты прав / права́.",
        "С одно́й стороны́ …, с друго́й стороны́ …"
      ],
      aufgaben: [
        { typ: "input", frage: "Eine Frau sagt: „Ich bin einverstanden.“", antworten: ["Я согла́сна"], erklaerung: "Frau: согла́сна." },
        { typ: "input", satz: "По-мо́ему, э́то хоро́шая иде́я.", frage: "Übersetze ins Deutsche.", antworten: ["Meiner Meinung nach ist das eine gute Idee", "Ich finde, das ist eine gute Idee", "Meiner Meinung nach ist es eine gute Idee"], erklaerung: "по-мо́ему = meiner Meinung nach." },
        { typ: "mc", frage: "Du sagst zu deiner Tante: „Du hast recht.“", optionen: ["Ты права́.", "Ты прав.", "Ты пра́вда."], richtig: 0, erklaerung: "Zu einer Frau: права́. пра́вда = Wahrheit." },
        { typ: "luecken", frage: "„Einerseits ist es teuer, andererseits ist es schön.“", text: "С одно́й {1} э́то до́рого, с {2} стороны́ – краси́во.", luecken: [["стороны́"], ["друго́й"]], erklaerung: "С одно́й стороны́ …, с друго́й стороны́ …" }
      ]
    },
    {
      titel: "Sätze verbinden: во-пе́рвых, кро́ме того́, зато́",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Wort", "Deutsch", "Beispiel"],
          zeilen: [
            ["во-пе́рвых, во-вторы́х", "erstens, zweitens", "Во-пе́рвых, я люблю́ семью́, во-вторы́х, …"],
            ["кро́ме того́", "außerdem", "Кро́ме того́, э́то поле́зно."],
            ["наприме́р", "zum Beispiel", "Я люблю́ узбе́кскую ку́хню, наприме́р, плов."],
            ["зато́", "dafür (Ausgleich)", "Кварти́ра ма́ленькая, зато́ в це́нтре."],
            ["всё-таки", "trotzdem, doch", "Бы́ло тру́дно, но я всё-таки поня́л."],
            ["в о́бщем", "im Großen und Ganzen, kurz", "В о́бщем, всё бы́ло хорошо́."]
          ]
        }
      ],
      merke: [
        "во-пе́рвых, во-вторы́х = erstens, zweitens; кро́ме того́ = außerdem.",
        "зато́ = dafür, всё-таки = trotzdem, в о́бщем = alles in allem."
      ],
      aufgaben: [
        { typ: "input", satz: "Кварти́ра ма́ленькая, ___ дешёвая.", frage: "„Die Wohnung ist klein, dafür billig.“", antworten: ["зато́"], erklaerung: "зато́ = dafür (Ausgleich)." },
        { typ: "input", satz: "В о́бщем, всё бы́ло хорошо́.", frage: "Übersetze ins Deutsche.", antworten: ["Im Großen und Ganzen war alles gut", "Alles in allem war alles gut", "Kurz gesagt, alles war gut", "Insgesamt war alles gut"], erklaerung: "в о́бщем = alles in allem." },
        { typ: "mc", frage: "„Es war schwer, aber ich habe es trotzdem verstanden.“", optionen: ["Бы́ло тру́дно, но я всё-таки по́нял.", "Бы́ло тру́дно, зато́ я по́нял.", "Бы́ло тру́дно, наприме́р, я по́нял."], richtig: 0, erklaerung: "trotzdem = всё-таки." },
        { typ: "reihenfolge", frage: "Bilde: „Erstens ist es billig, zweitens schön.“", teile: ["Во-пе́рвых,", "э́то", "дёшево,", "во-вторы́х,", "краси́во."], erklaerung: "во-пе́рвых …, во-вторы́х …" }
      ]
    },
    {
      titel: "Lesetext: Почему́ я учу́ ру́сский",
      erklaerung: [
        {
          typ: "lesetext",
          titel: "Почему́ я учу́ ру́сский",
          saetze: [
            ["Меня́ зову́т Макс, я из Герма́нии.", "Ich heiße Max, ich komme aus Deutschland."],
            ["Семья́ мое́й жены́ из Ташке́нта, и до́ма у них говоря́т по-ру́сски.", "Die Familie meiner Frau kommt aus Taschkent, und zu Hause spricht man dort Russisch."],
            ["Во-пе́рвых, я хочу́ понима́ть, о чём говоря́т за столо́м.", "Erstens will ich verstehen, worüber am Tisch gesprochen wird."],
            ["Во-вторы́х, ба́бушка почти́ не говори́т по-неме́цки.", "Zweitens spricht Oma fast kein Deutsch."],
            ["Снача́ла бы́ло тру́дно: шесть падеже́й, аспе́кты, глаго́лы движе́ния.", "Am Anfang war es schwer: sechs Fälle, Aspekte, Bewegungsverben."],
            ["Зато́ тепе́рь я понима́ю почти́ всё, а ба́бушка мной горди́тся.", "Dafür verstehe ich jetzt fast alles, und Oma ist stolz auf mich."],
            ["По-мо́ему, язы́к – э́то лу́чший пода́рок для семьи́.", "Meiner Meinung nach ist die Sprache das beste Geschenk für die Familie."]
          ],
          woerter: {
            "говоря́т": "man spricht",
            "почти́": "fast",
            "снача́ла": "am Anfang, zuerst",
            "падеже́й": "Fälle (Genitiv Mehrzahl von паде́ж)",
            "глаго́лы": "Verben",
            "движе́ния": "der Bewegung",
            "зато́": "dafür",
            "горди́тся": "ist stolz (+ Instrumental)",
            "лу́чший": "der beste"
          }
        }
      ],
      merke: [
        "за столо́м = am Tisch, почти́ = fast, снача́ла = am Anfang."
      ],
      aufgaben: [
        { typ: "mc", frage: "Woher kommt die Familie der Frau von Max?", optionen: ["aus Taschkent", "aus Moskau", "aus Deutschland"], richtig: 0, erklaerung: "Семья́ мое́й жены́ из Ташке́нта." },
        { typ: "mc", frage: "Warum lernt Max Russisch? (zweiter Grund)", optionen: ["Oma spricht fast kein Deutsch.", "Er arbeitet in Russland.", "Er mag russische Filme."], richtig: 0, erklaerung: "Во-вторы́х, ба́бушка почти́ не говори́т по-неме́цки." },
        { typ: "input", satz: "Ба́бушка мной горди́тся.", frage: "Übersetze ins Deutsche.", antworten: ["Oma ist stolz auf mich", "Die Oma ist stolz auf mich", "Großmutter ist stolz auf mich"], erklaerung: "горди́ться + Instrumental: мной." },
        { typ: "input", frage: "Welches Wort im Text heißt „dafür“?", antworten: ["зато́"], erklaerung: "Зато́ тепе́рь я понима́ю почти́ всё." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "luecken", frage: "„Ich finde, du hast recht (zu einem Mann). Außerdem ist es billig.“", text: "Я {1}, что ты {2}. Кро́ме {3}, э́то дёшево.", luecken: [["счита́ю"], ["прав"], ["того́"]], erklaerung: "Я счита́ю, что …; прав (Mann); кро́ме того́." }
    ]
  },
  wiederholung: [
    { lektion: "33", typ: "input", satz: "Я хочу́, что́бы ты ___ .", frage: "„Ich will, dass du kommst.“ (zu einem Mann, прийти́)", antworten: ["пришёл"], erklaerung: "что́бы + -л-Form." },
    { lektion: "36", typ: "input", satz: "Я жду ___ .", frage: "„Ich warte auf den Bruder.“", antworten: ["бра́та"], erklaerung: "ждать + Akkusativ ohne Präposition." },
    { lektion: "D6b", typ: "input", satz: "Да ла́дно!", frage: "Übersetze ins Deutsche.", antworten: ["Ach komm", "Echt jetzt", "Echt", "Wirklich", "Im Ernst"], erklaerung: "Überraschung." }
  ]
});
