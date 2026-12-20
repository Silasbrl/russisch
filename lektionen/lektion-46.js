// Lektion 46 (Modul 4, B2): Präpositionen mit Feinheiten. Ergänzung ohne Wortblock. Personen im Lesetext erfunden.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "46",
  einleitung:
    "<p>Die Grundbedeutungen der Präpositionen kennst du. Auf B2 geht es um die Feinheiten: warum man <em>от ра́дости</em> weint, aber <em>из-за дождя́</em> zu spät kommt, und was по alles heißen kann.</p>",
  abschnitte: [
    {
      titel: "Grund: от, из-за, благодаря́, по",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Präposition", "Wann?", "Beispiel"],
          zeilen: [
            ["от + Genitiv", "körperliche oder gefühlte Reaktion", "пла́кать от ра́дости, дрожа́ть от хо́лода"],
            ["из-за + Genitiv", "negativer äußerer Grund", "опозда́ть из-за дождя́"],
            ["благодаря́ + Dativ", "positiver Grund", "благодаря́ дру́гу"],
            ["по + Dativ", "förmlich, oft bei Versehen und Krankheit", "по оши́бке, по боле́зни"]
          ]
        }
      ],
      merke: [
        "от = Reaktion (vor Freude, vor Kälte); из-за = Störung von außen.",
        "по оши́бке = aus Versehen; по боле́зни = wegen Krankheit (förmlich)."
      ],
      aufgaben: [
        { typ: "input", satz: "Она́ пла́кала от ___ .", frage: "„Sie weinte vor Freude.“ (ра́дость)", antworten: ["ра́дости"], erklaerung: "от + Genitiv: ра́дости." },
        { typ: "input", satz: "Я дрожу́ от ___ .", frage: "„Ich zittere vor Kälte.“ (хо́лод)", antworten: ["хо́лода"], erklaerung: "от + Genitiv: хо́лода." },
        { typ: "input", satz: "Он взял мою́ су́мку по ___ .", frage: "„Er hat aus Versehen meine Tasche genommen.“ (оши́бка)", antworten: ["оши́бке"], erklaerung: "по оши́бке = aus Versehen." },
        { typ: "input", satz: "___ пробле́м с маши́ной мы опозда́ли.", frage: "„Wegen Problemen mit dem Auto kamen wir zu spät.“", antworten: ["Из-за"], erklaerung: "Negativer Grund: из-за." },
        { typ: "input", satz: "___ дру́гу я нашёл рабо́ту.", frage: "„Dank einem Freund habe ich Arbeit gefunden.“", antworten: ["Благодаря́"], erklaerung: "Positiver Grund: благодаря́ + Dativ." },
        { typ: "mc", frage: "„Er konnte vor Angst nichts sagen.“", optionen: ["От стра́ха он ничего́ не мог сказа́ть.", "По стра́ху он ничего́ не мог сказа́ть.", "Благодаря́ стра́ху он ничего́ не мог сказа́ть."], richtig: 0, erklaerung: "Gefühlte Reaktion: от." },
        { typ: "raster", frage: "Wie heißt das auf Russisch?", kopf: ["Deutsch", "Russisch"], zeilen: [["vor Freude", ["от ра́дости"]], ["dank dir", ["благодаря́ тебе́"]], ["wegen des Regens", ["из-за дождя́"]]], erklaerung: "от, благодаря́, из-за." },
        { typ: "input", satz: "Он не пришёл по боле́зни.", frage: "Übersetze ins Deutsche.", antworten: ["Er kam wegen Krankheit nicht", "Er ist wegen Krankheit nicht gekommen", "Er kam krankheitsbedingt nicht", "Er ist krankheitsbedingt nicht gekommen"], erklaerung: "по боле́зни = wegen Krankheit." }
      ]
    },
    {
      titel: "Das vielseitige по",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Bedeutung", "Beispiel", "Deutsch"],
          zeilen: [
            ["entlang, umher", "гуля́ть по го́роду", "durch die Stadt spazieren"],
            ["per, über", "по телефо́ну, по интерне́ту", "am Telefon, im Internet"],
            ["jeweils an (Mehrzahl)", "по суббо́там", "samstags"],
            ["im Fach", "экза́мен по исто́рии", "Prüfung in Geschichte"],
            ["vermissen", "скуча́ть по ма́ме", "Mama vermissen"]
          ]
        }
      ],
      merke: [
        "по + Dativ: по го́роду, по телефо́ну, по суббо́там, по исто́рии, скуча́ть по.",
        "Wochentage mit по stehen in der Mehrzahl: по понеде́льникам."
      ],
      aufgaben: [
        { typ: "input", satz: "Мы гуля́ли по ___ .", frage: "„Wir sind durch die Stadt spaziert.“ (го́род)", antworten: ["го́роду"], erklaerung: "по + Dativ: го́роду." },
        { typ: "input", satz: "По ___ мы е́здим к ба́бушке.", frage: "„Samstags fahren wir zu Oma.“ (суббо́ты, Mehrzahl)", antworten: ["суббо́там"], erklaerung: "по + Dativ Mehrzahl: суббо́там." },
        { typ: "input", satz: "У меня́ за́втра экза́мен по ___ .", frage: "„Morgen habe ich eine Prüfung in Mathe.“ (матема́тика)", antworten: ["матема́тике"], erklaerung: "по + Dativ: Fach." },
        { typ: "input", satz: "Мы говори́ли по телефо́ну.", frage: "Übersetze ins Deutsche.", antworten: ["Wir haben telefoniert", "Wir sprachen am Telefon", "Wir haben am Telefon gesprochen", "Wir haben per Telefon gesprochen"], erklaerung: "по телефо́ну = am Telefon." },
        { typ: "mc", frage: "„Ich vermisse dich.“", optionen: ["Я скуча́ю по тебе́.", "Я скуча́ю о тебе́.", "Я скуча́ю за тебя́."], richtig: 0, erklaerung: "скуча́ть по + Dativ." },
        { typ: "input", satz: "Он хо́дит по ко́мнате.", frage: "Übersetze ins Deutsche.", antworten: ["Er geht im Zimmer umher", "Er läuft im Zimmer hin und her", "Er geht im Zimmer auf und ab", "Er läuft durch das Zimmer", "Er geht im Zimmer hin und her"], erklaerung: "по = umher." },
        { typ: "raster", frage: "Wie heißt das auf Russisch?", kopf: ["Deutsch", "Russisch"], zeilen: [["durch die Stadt", ["по го́роду"]], ["montags", ["по понеде́льникам"]], ["am Telefon", ["по телефо́ну"]]], erklaerung: "Immer по + Dativ." },
        { typ: "input", satz: "Я скуча́ю по ___ .", frage: "„Ich vermisse die Familie.“ (семья́)", antworten: ["семье́"], erklaerung: "скуча́ть по + Dativ: семье́." }
      ]
    },
    {
      titel: "при, ме́жду, среди́, ра́ди, кро́ме, вме́сто",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Präposition", "Fall", "Beispiel"],
          zeilen: [
            ["при", "Präpositiv", "при де́тях (in Gegenwart der Kinder)"],
            ["ме́жду", "Instrumental", "ме́жду ма́мой и па́пой"],
            ["среди́", "Genitiv", "среди́ госте́й (unter den Gästen)"],
            ["ра́ди", "Genitiv", "ра́ди тебя́ (dir zuliebe)"],
            ["кро́ме", "Genitiv", "все, кро́ме бра́та (außer)"],
            ["вме́сто", "Genitiv", "вме́сто ма́мы (statt)"]
          ]
        }
      ],
      merke: [
        "при + Präpositiv; ме́жду + Instrumental.",
        "среди́, ра́ди, кро́ме, вме́сто + Genitiv."
      ],
      aufgaben: [
        { typ: "input", satz: "Не говори́ так при ___ !", frage: "„Sprich nicht so vor den Kindern!“ (де́ти)", antworten: ["де́тях"], erklaerung: "при + Präpositiv." },
        { typ: "input", satz: "Ме́жду ___ и па́пой нет секре́тов.", frage: "„Zwischen Mama und Papa gibt es keine Geheimnisse.“", antworten: ["ма́мой"], erklaerung: "ме́жду + Instrumental." },
        { typ: "input", satz: "Среди́ ___ бы́ло мно́го ру́сских.", frage: "„Unter den Gästen waren viele Russen.“ (го́сти)", antworten: ["госте́й"], erklaerung: "среди́ + Genitiv." },
        { typ: "input", satz: "Я сде́лал э́то ра́ди ___ .", frage: "„Ich habe das dir zuliebe getan.“", antworten: ["тебя́"], erklaerung: "ра́ди + Genitiv." },
        { typ: "input", satz: "Все пришли́, кро́ме ___ .", frage: "„Alle kamen außer dem Bruder.“", antworten: ["бра́та"], erklaerung: "кро́ме + Genitiv." },
        { typ: "input", satz: "Вме́сто ___ пришла́ тётя.", frage: "„Statt Mama kam die Tante.“", antworten: ["ма́мы"], erklaerung: "вме́сто + Genitiv." },
        { typ: "mc", wort: "ме́жду", frage: "Welcher Fall folgt?", optionen: ["Instrumental", "Genitiv", "Präpositiv"], richtig: 0, erklaerung: "ме́жду + Instrumental." },
        { typ: "raster", frage: "Welcher Fall folgt?", kopf: ["Präposition", "Fall"], zeilen: [["при", ["Präpositiv"]], ["среди́", ["Genitiv"]], ["ме́жду", ["Instrumental"]], ["кро́ме", ["Genitiv"]]], erklaerung: "Präposition immer mit Fall lernen." }
      ]
    },
    {
      titel: "Lesetext: Ausflug nach Buchara",
      erklaerung: [
        {
          typ: "lesetext",
          titel: "Пое́здка в Бухару́",
          saetze: [
            ["По суббо́там мы обы́чно сиди́м до́ма, но в э́тот раз пое́хали в Бухару́.", "Samstags bleiben wir meistens zu Hause, aber diesmal sind wir nach Buchara gefahren."],
            ["Из-за пробле́м с маши́ной мы вы́ехали по́здно.", "Wegen Problemen mit dem Auto sind wir spät losgefahren."],
            ["Благодаря́ дя́де, кото́рый хорошо́ зна́ет доро́гу, мы всё-таки прие́хали во́время.", "Dank dem Onkel, der den Weg gut kennt, sind wir trotzdem rechtzeitig angekommen."],
            ["Мы до́лго гуля́ли по ста́рому го́роду.", "Wir sind lange durch die Altstadt spaziert."],
            ["Среди́ тури́стов бы́ло мно́го иностра́нцев.", "Unter den Touristen waren viele Ausländer."],
            ["Ма́ленькая сестра́ пла́кала от уста́лости, но кро́ме неё все бы́ли дово́льны.", "Die kleine Schwester weinte vor Müdigkeit, aber außer ihr waren alle zufrieden."],
            ["Ме́жду на́ми: э́то была́ лу́чшая пое́здка го́да!", "Unter uns: Das war der beste Ausflug des Jahres!"]
          ],
          woerter: { "вы́ехали": "sind losgefahren", "доро́гу": "Weg (Akkusativ)", "во́время": "rechtzeitig", "ста́рому": "alt (по ста́рому го́роду = durch die Altstadt)", "иностра́нцев": "Ausländer (Genitiv Mehrzahl)", "уста́лости": "Müdigkeit (Genitiv)", "дово́льны": "zufrieden" }
        }
      ],
      merke: ["Im Text: по суббо́там, из-за, благодаря́, по ста́рому го́роду, среди́, от уста́лости, кро́ме неё, ме́жду на́ми."],
      aufgaben: [
        { typ: "mc", frage: "Warum sind sie spät losgefahren?", optionen: ["Probleme mit dem Auto", "Regen", "Die Schwester war krank"], richtig: 0, erklaerung: "Из-за пробле́м с маши́ной." },
        { typ: "input", frage: "Wer kennt den Weg gut? (deutsch)", antworten: ["der Onkel", "Onkel", "ihr Onkel", "unser Onkel"], erklaerung: "дя́дя, кото́рый хорошо́ зна́ет доро́гу." },
        { typ: "raster", frage: "Welche Präposition steht im Text?", kopf: ["Deutsch", "im Text"], zeilen: [["wegen", ["из-за"]], ["dank", ["благодаря́"]], ["unter (den Touristen)", ["среди́"]], ["vor (Müdigkeit)", ["от"]]], erklaerung: "Jede mit ihrem Fall." },
        { typ: "input", satz: "Ме́жду на́ми: …", frage: "Was bedeutet Ме́жду на́ми?", antworten: ["Unter uns", "Unter uns gesagt", "Zwischen uns"], erklaerung: "ме́жду на́ми = unter uns (gesagt)." },
        { typ: "input", satz: "Мы до́лго гуля́ли по ста́рому го́роду.", frage: "Übersetze ins Deutsche.", antworten: ["Wir sind lange durch die Altstadt spaziert", "Wir spazierten lange durch die Altstadt", "Wir sind lange durch die alte Stadt spaziert", "Wir sind lange in der Altstadt spazieren gegangen"], erklaerung: "по + Dativ = durch." }
      ]
    },
    {
      titel: "Frei schreiben",
      erklaerung: [
        { typ: "text", html: "<p>Schreib eigene Sätze mit den Präpositionen und vergleiche mit der Musterantwort.</p>" }
      ],
      aufgaben: [
        { typ: "frei", frage: "Was machst du samstags und sonntags normalerweise? (по + Dativ Mehrzahl)", muster: ["По суббо́там я хожу́ на ры́нок, а по воскресе́ньям мы обе́даем у ба́бушки."], pruefliste: ["по суббо́там, по воскресе́ньям"], erklaerung: "jeweils an: по + Dativ Mehrzahl." },
        { typ: "frei", frage: "Wem oder was verdankst du dein Russisch? Satz mit благодаря́.", muster: ["Благодаря́ мое́й семье́ и э́тому приложе́нию я учу́ ру́сский."], pruefliste: ["благодаря́ + Dativ"], erklaerung: "Positiver Grund." },
        { typ: "frei", frage: "Erzähl, wann du zuletzt vor Freude oder vor Müdigkeit etwas getan hast (от + Genitiv).", muster: ["Когда́ я узна́л но́вость, я закрича́л от ра́дости.", "Вчера́ я засну́л от уста́лости пря́мо на дива́не."], pruefliste: ["от + Genitiv"], erklaerung: "Reaktion: от." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 15,
    aufgaben: [
      { typ: "luecken", frage: "„Außer mir haben alle wegen des Regens abgesagt.“", text: "Кро́ме {1} все отказа́лись из-за {2}.", luecken: [["меня́"], ["дождя́"]], erklaerung: "кро́ме und из-за + Genitiv." },
      { typ: "input", satz: "Я скуча́ю по ___ .", frage: "„Ich vermisse dich.“", antworten: ["тебе́"], erklaerung: "скуча́ть по + Dativ." },
      { typ: "mc", frage: "„in Gegenwart der Gäste“", optionen: ["при гостя́х", "при госте́й", "при гостя́м"], richtig: 0, erklaerung: "при + Präpositiv." },
      { typ: "input", satz: "Он покрасне́л от ___ .", frage: "„Er wurde rot vor Scham.“ (стыд)", antworten: ["стыда́"], erklaerung: "Reaktion: от + Genitiv." },
      { typ: "input", satz: "По вечера́м де́душка чита́ет газе́ту.", frage: "Übersetze ins Deutsche.", antworten: ["Abends liest Opa Zeitung", "Abends liest Opa die Zeitung", "An den Abenden liest Opa Zeitung", "Opa liest abends Zeitung"], erklaerung: "по вечера́м = abends (regelmäßig)." }
    ]
  },
  wiederholung: [
    { lektion: "45", typ: "input", satz: "___ на дождь, мы гуля́ли.", frage: "„Trotz des Regens gingen wir spazieren.“", antworten: ["Несмотря́"], erklaerung: "несмотря́ на + Akkusativ." },
    { lektion: "36", typ: "input", satz: "Я звоню́ ___ .", frage: "„Ich rufe den Bruder an.“", antworten: ["бра́ту"], erklaerung: "звони́ть + Dativ." },
    { lektion: "18", typ: "input", satz: "Я живу́ ___ Москве́.", frage: "„Ich wohne in Moskau.“ Ergänze die Präposition.", antworten: ["в"], erklaerung: "в + Präpositiv = wo." }
  ]
});
