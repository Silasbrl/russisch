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
        { typ: "luecken", frage: "„Einerseits ist es teuer, andererseits ist es schön.“", text: "С одно́й {1} э́то до́рого, с {2} стороны́ – краси́во.", luecken: [["стороны́"], ["друго́й"]], erklaerung: "С одно́й стороны́ …, с друго́й стороны́ …" },
        { typ: "input", frage: "Ein Mann sagt: „Ich sehe das anders.“ (nicht einverstanden)", antworten: ["Я не согла́сен"], erklaerung: "Mann: согла́сен." },
        { typ: "input", satz: "Я счита́ю, что он прав.", frage: "Übersetze ins Deutsche.", antworten: ["Ich finde, dass er recht hat", "Ich finde, er hat recht", "Ich bin der Meinung, dass er recht hat", "Ich denke, dass er recht hat", "Ich denke, er hat recht", "Ich glaube, dass er recht hat"], erklaerung: "Я счита́ю = ich finde." },
        { typ: "input", satz: "___ , э́то сли́шком до́рого.", frage: "„Meiner Meinung nach ist das zu teuer.“", antworten: ["По-мо́ему"], erklaerung: "по-мо́ему mit Bindestrich." },
        { typ: "input", frage: "Du sagst zu deinem Bruder: „Du hast recht.“", antworten: ["Ты прав"], erklaerung: "Zu einem Mann: прав." }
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
        { typ: "reihenfolge", frage: "Bilde: „Erstens ist es billig, zweitens schön.“", teile: ["Во-пе́рвых,", "э́то", "дёшево,", "во-вторы́х,", "краси́во."], erklaerung: "во-пе́рвых …, во-вторы́х …" },
        { typ: "input", satz: "Я люблю́ фру́кты, ___ , я́блоки.", frage: "„Ich mag Obst, zum Beispiel Äpfel.“", antworten: ["наприме́р"], erklaerung: "наприме́р = zum Beispiel." },
        { typ: "input", satz: "___ , у меня́ нет вре́мени, во-вторы́х, нет де́нег.", frage: "„Erstens habe ich keine Zeit, zweitens kein Geld.“", antworten: ["Во-пе́рвых"], erklaerung: "во-пе́рвых = erstens." },
        { typ: "input", satz: "Кро́ме того́, он хорошо́ гото́вит.", frage: "Übersetze ins Deutsche.", antworten: ["Außerdem kocht er gut", "Außerdem kann er gut kochen", "Darüber hinaus kocht er gut"], erklaerung: "кро́ме того́ = außerdem." },
        { typ: "luecken", frage: "„Es hat geregnet, aber wir sind trotzdem spazieren gegangen.“", text: "Шёл дождь, но мы {1} пошли́ гуля́ть.", luecken: [["всё-таки"]], erklaerung: "всё-таки = trotzdem." },
        { typ: "mc", frage: "„Das Hotel ist alt, dafür liegt es am Meer.“", optionen: ["Гости́ница ста́рая, зато́ у мо́ря.", "Гости́ница ста́рая, наприме́р, у мо́ря.", "Гости́ница ста́рая, во-пе́рвых, у мо́ря."], richtig: 0, erklaerung: "dafür = зато́." }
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
        { typ: "input", frage: "Welches Wort im Text heißt „dafür“?", antworten: ["зато́"], erklaerung: "Зато́ тепе́рь я понима́ю почти́ всё." },
        { typ: "mc", frage: "Was war am Anfang schwer für Max?", optionen: ["Fälle, Aspekte, Bewegungsverben", "die Aussprache", "die Schrift"], richtig: 0, erklaerung: "шесть падеже́й, аспе́кты, глаго́лы движе́ния." },
        { typ: "input", frage: "Welches Wort im Text heißt „fast“?", antworten: ["почти́"], erklaerung: "почти́ всё = fast alles." }
      ]
    },
    {
      titel: "Erzählen, was jemand gesagt hat",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Im Deutschen verschiebt man in der indirekten Rede oft die Zeit oder nimmt den Konjunktiv: Er sagte, er <em>sei</em> müde. Im Russischen bleibt die <strong>Zeit der direkten Rede</strong> stehen.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["direkte Rede", "indirekte Rede", "Deutsch"],
          zeilen: [
            ["„Я рабо́таю.“", "Он сказа́л, что <b>рабо́тает</b>.", "Er sagte, er arbeite (gerade)."],
            ["„Я позвоню́.“", "Она́ сказа́ла, что <b>позвони́т</b>.", "Sie sagte, sie werde anrufen."],
            ["„Я уста́л.“", "Он сказа́л, что <b>уста́л</b>.", "Er sagte, er sei müde."],
            ["„Ты придёшь?“", "Он спроси́л, <b>приду́ ли</b> я.", "Er fragte, ob ich komme."],
            ["„Позвони́!“", "Ма́ма сказа́ла, <b>что́бы</b> я позвони́л.", "Mama sagte, ich solle anrufen."]
          ]
        }
      ],
      merke: [
        "Die Zeit bleibt wie in der direkten Rede: Он сказа́л, что рабо́тает.",
        "Ja-Nein-Frage: Verb + ли: Он спроси́л, приду́ ли я.",
        "Aufforderung: что́бы + -л-Form: сказа́ла, что́бы я позвони́л."
      ],
      aufgaben: [
        { typ: "input", satz: "Он сказа́л, что ___ до́ма.", frage: "Er sagte: „Я сижу́ до́ма.“ Setze das Verb ein.", antworten: ["сиди́т"], erklaerung: "Die Gegenwart bleibt: сиди́т." },
        { typ: "mc", frage: "Sie sagte: „Я приду́ за́втра.“ Wie gibst du das wieder?", optionen: ["Она́ сказа́ла, что придёт за́втра.", "Она́ сказа́ла, что пришла́ за́втра.", "Она́ сказа́ла, что прихо́дит за́втра."], richtig: 0, erklaerung: "Die Zukunft bleibt: придёт." },
        { typ: "input", satz: "Ба́бушка спроси́ла, голо́дный ___ я.", frage: "Oma fragte: „Ты голо́дный?“", antworten: ["ли"], erklaerung: "ob = ли nach dem betonten Wort." },
        { typ: "input", satz: "Па́па сказа́л, ___ я купи́л хлеб.", frage: "Papa sagte: „Купи́ хлеб!“", antworten: ["что́бы"], erklaerung: "Aufforderung: что́бы + -л-Form." },
        { typ: "input", satz: "Он сказа́л, что рабо́тает.", frage: "Übersetze ins Deutsche.", antworten: ["Er sagte, dass er arbeitet", "Er sagte, er arbeite", "Er sagte, er arbeitet", "Er hat gesagt, dass er arbeitet", "Er hat gesagt, er arbeitet", "Er sagte, dass er arbeite"], erklaerung: "Russisch Gegenwart, deutsch oft Konjunktiv." },
        { typ: "luecken", frage: "Mama fragte: „Ты пое́л?“ Dann sagte sie: „Позвони́ ба́бушке!“", text: "Ма́ма спроси́ла, пое́л {1} я, и сказа́ла, {2} я позвони́л ба́бушке.", luecken: [["ли"], ["что́бы"]], erklaerung: "Frage: ли, Aufforderung: что́бы." }
      ]
    },
    {
      titel: "Frei schreiben",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Hier schreibst du eigene Sätze. Die App kann sie nicht prüfen: Vergleiche mit der Musterantwort und entscheide selbst, ob deine Antwort passt. Andere Wörter sind erlaubt, solange Fälle und Formen stimmen.</p>"
        }
      ],
      aufgaben: [
        { typ: "frei", frage: "Ist Russisch schwer? Sag deine Meinung und begründe mit во-пе́рвых, во-вторы́х.", muster: ["По-мо́ему, ру́сский язы́к тру́дный. Во-пе́рвых, в нём шесть падеже́й, во-вторы́х, есть аспе́кты. Зато́ он о́чень краси́вый."], pruefliste: ["по-мо́ему / я счита́ю", "во-пе́рвых, во-вторы́х", "зато́"], erklaerung: "Meinung, Gründe, Ausgleich: so klingt eine B1-Antwort." },
        { typ: "frei", frage: "Erzähl in 3 bis 4 Sätzen von deinem Wochenende.", muster: ["В суббо́ту я был у ба́бушки. Мы вме́сте гото́вили плов. В воскресе́нье я отдыха́л до́ма. В о́бщем, выходны́е бы́ли хоро́шие.", "В суббо́ту я была́ у ба́бушки. Мы вме́сте гото́вили плов. В воскресе́нье я отдыха́ла до́ма. В о́бщем, выходны́е бы́ли хоро́шие."], pruefliste: ["Vergangenheit -л / -ла", "в суббо́ту, в воскресе́нье", "в о́бщем zum Schluss"], erklaerung: "Wochentage mit в + Akkusativ." },
        { typ: "frei", frage: "Mama sagte am Telefon: „Я пригото́вила плов. Приходи́те в шесть!“ Erzähl es deinem Bruder.", muster: ["Ма́ма сказа́ла, что пригото́вила плов, и что́бы мы пришли́ в шесть."], pruefliste: ["Zeit bleibt: пригото́вила", "Aufforderung: что́бы + -л-Form"], erklaerung: "Indirekte Rede: Zeit bleibt, Aufforderung mit что́бы." },
        { typ: "frei", frage: "Wohnung A ist klein, aber billig. Wohnung B ist groß, aber teuer. Welche nimmst du? Begründe.", muster: ["С одно́й стороны́, кварти́ра Б больша́я, с друго́й стороны́, она́ дорога́я. Я счита́ю, что кварти́ра А лу́чше: она́ ма́ленькая, зато́ дешёвая."], pruefliste: ["с одно́й стороны́ … с друго́й стороны́", "зато́"], erklaerung: "Abwägen und entscheiden." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 15,
    aufgaben: [
      { typ: "luecken", frage: "„Ich finde, du hast recht (zu einem Mann). Außerdem ist es billig.“", text: "Я {1}, что ты {2}. Кро́ме {3}, э́то дёшево.", luecken: [["счита́ю"], ["прав"], ["того́"]], erklaerung: "Я счита́ю, что …; прав (Mann); кро́ме того́." },
      { typ: "input", frage: "„Meiner Meinung nach hast du recht.“ (zu einer Frau) Schreib es auf Russisch.", antworten: ["По-мо́ему, ты права́", "По-мо́ему ты права́"], erklaerung: "по-мо́ему; Frau: права́." },
      { typ: "input", satz: "Он сказа́л, что ___ за́втра.", frage: "Er sagte: „Я уезжа́ю за́втра.“", antworten: ["уезжа́ет"], erklaerung: "Die Zeit bleibt: Gegenwart." },
      { typ: "reihenfolge", frage: "Bilde: „Einerseits ist es weit, andererseits ist es billig.“", teile: ["С одно́й стороны́,", "э́то", "далеко́,", "с друго́й стороны́,", "дёшево."], erklaerung: "С одно́й стороны́ …, с друго́й стороны́ …" },
      { typ: "mc", wort: "зато́", frage: "„Es ist teuer, dafür gut.“", optionen: ["Э́то до́рого, зато́ хорошо́.", "Э́то до́рого, наприме́р, хорошо́.", "Э́то до́рого, во-пе́рвых, хорошо́."], richtig: 0, erklaerung: "dafür = зато́." },
      { typ: "input", satz: "В о́бщем, я согла́сна.", frage: "Übersetze ins Deutsche.", antworten: ["Im Großen und Ganzen bin ich einverstanden", "Alles in allem bin ich einverstanden", "Insgesamt bin ich einverstanden", "Alles in allem stimme ich zu", "Im Großen und Ganzen stimme ich zu"], erklaerung: "в о́бщем = alles in allem." },
      { typ: "input", satz: "Она́ спроси́ла, зна́ю ___ я Ташке́нт.", frage: "Sie fragte: „Ты зна́ешь Ташке́нт?“", antworten: ["ли"], erklaerung: "Frage ohne Fragewort: ли nach dem Verb." }
    ]
  },
  wiederholung: [
    { lektion: "33", typ: "input", satz: "Я хочу́, что́бы ты ___ .", frage: "„Ich will, dass du kommst.“ (zu einem Mann, прийти́)", antworten: ["пришёл"], erklaerung: "что́бы + -л-Form." },
    { lektion: "36", typ: "input", satz: "Я жду ___ .", frage: "„Ich warte auf den Bruder.“", antworten: ["бра́та"], erklaerung: "ждать + Akkusativ ohne Präposition." },
    { lektion: "D6b", typ: "input", satz: "Да ла́дно!", frage: "Übersetze ins Deutsche.", antworten: ["Ach komm", "Echt jetzt", "Echt", "Wirklich", "Im Ernst"], erklaerung: "Überraschung." }
  ]
});
