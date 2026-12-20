// Lektion 43 (Modul 4, B2): Adverbialpartizipien bilden (чита́я, прочита́в). Ergänzung ohne Wortblock.
// Personen im Lesetext sind erfunden.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "43",
  einleitung:
    "<p>Adverbialpartizipien verkürzen Nebensätze: <em>Чита́я кни́гу, я засну́л.</em> = Beim Lesen bin ich eingeschlafen. Wichtig: Das Adverbialpartizip und der Hauptsatz haben <strong>dieselbe handelnde Person</strong>.</p>",
  abschnitte: [
    {
      titel: "Gleichzeitig: чита́я, говоря́",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["sie (imperfektiv)", "Adverbialpartizip", "Bedeutung"],
          zeilen: [
            ["чита́<b>ют</b>", "чита́<b>я</b>", "beim Lesen, lesend"],
            ["говор<b>я́т</b>", "говор<b>я́</b>", "beim Sprechen"],
            ["иду́<b>т</b>", "ид<b>я́</b>", "beim Gehen"],
            ["слы́ш<b>ат</b>", "слы́ш<b>а</b>", "beim Hören (nach ж, ш, ч, щ: -а)"],
            ["возвраща́ются", "возвраща́я<b>сь</b>", "beim Zurückkehren (-ся wird -сь)"]
          ]
        },
        {
          typ: "text",
          html: "<p>Regel: „sie“-Form ohne Endung, dazu <strong>-я</strong> (nach ж, ш, ч, щ <strong>-а</strong>). Die Form ändert sich nie. Manche Verben haben keine (ждать, петь, писа́ть): dann nimmt man einen Nebensatz.</p>"
        }
      ],
      merke: [
        "Imperfektiv + -я = gleichzeitig: чита́я, говоря́, идя́.",
        "Dieselbe Person: Чита́я кни́гу, я засну́л. (nicht: … мне ста́ло ску́чно)"
      ],
      aufgaben: [
        { typ: "input", frage: "Bilde das Adverbialpartizip (imperfektiv) von чита́ть.", antworten: ["чита́я"], erklaerung: "чита́ют → чита́я." },
        { typ: "input", frage: "Bilde das Adverbialpartizip (imperfektiv) von говори́ть.", antworten: ["говоря́"], erklaerung: "говоря́т → говоря́." },
        { typ: "input", frage: "Bilde das Adverbialpartizip (imperfektiv) von идти́.", antworten: ["идя́"], erklaerung: "иду́т → идя́." },
        { typ: "input", frage: "Bilde das Adverbialpartizip (imperfektiv) von возвраща́ться.", antworten: ["возвраща́ясь"], erklaerung: "-ся wird zu -сь: возвраща́ясь." },
        { typ: "input", satz: "___ домо́й, я встре́тил сосе́да.", frage: "„Als ich nach Hause ging, traf ich den Nachbarn.“ (идти́)", antworten: ["Идя́"], erklaerung: "Gleichzeitig: идя́." },
        { typ: "input", satz: "Он ест, смотря́ телеви́зор.", frage: "Übersetze ins Deutsche.", antworten: ["Er isst und sieht dabei fern", "Er isst beim Fernsehen", "Er isst, während er fernsieht", "Er isst und schaut dabei fern", "Er isst, während er fern sieht"], erklaerung: "смотря́ = beim Sehen, während er sieht." },
        { typ: "mc", wort: "чита́я", frage: "Fehler finden: Welcher Satz ist falsch?", optionen: ["Чита́я кни́гу, мне ста́ло ску́чно.", "Чита́я кни́гу, я засну́л.", "Слу́шая му́зыку, она́ гото́вит."], richtig: 0, erklaerung: "Im Hauptsatz muss dieselbe Person handeln; мне ста́ло ist unpersönlich." },
        { typ: "raster", frage: "Bilde das Adverbialpartizip (imperfektiv).", kopf: ["Verb", "Adverbialpartizip"], zeilen: [["де́лать", ["де́лая"]], ["стоя́ть", ["стоя́"]], ["улыба́ться", ["улыба́ясь"]]], erklaerung: "-я, bei -ся: -ясь." },
        { typ: "input", satz: "Слу́шая ра́дио, па́па чита́ет газе́ту.", frage: "Übersetze ins Deutsche.", antworten: ["Während Papa Radio hört, liest er Zeitung", "Beim Radiohören liest Papa Zeitung", "Papa hört Radio und liest dabei Zeitung", "Papa liest Zeitung und hört dabei Radio", "Während er Radio hört, liest Papa Zeitung"], erklaerung: "слу́шая = während er hört." }
      ]
    },
    {
      titel: "Vorher: прочита́в, верну́вшись",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["perfektiv (Vergangenheit)", "Adverbialpartizip", "Bedeutung"],
          zeilen: [
            ["прочита́<b>л</b>", "прочита́<b>в</b>", "nachdem er gelesen hatte"],
            ["сде́ла<b>л</b>", "сде́ла<b>в</b>", "nachdem er gemacht hatte"],
            ["уви́де<b>л</b>", "уви́де<b>в</b>", "als er gesehen hatte"],
            ["верну́<b>лся</b>", "верну́<b>вшись</b>", "nach der Rückkehr (-ся: -вшись)"],
            ["пришё<b>л</b>", "<b>придя́</b>", "angekommen (Ausnahme bei -йти: придя́, уйдя́)"]
          ]
        }
      ],
      merke: [
        "Perfektiv + -в = vorher, danach kommt der Hauptsatz: Прочита́в письмо́, она́ запла́кала.",
        "Mit -ся: -вшись (верну́вшись); прийти́ → придя́."
      ],
      aufgaben: [
        { typ: "input", frage: "Bilde das Adverbialpartizip (perfektiv) von прочита́ть.", antworten: ["прочита́в"], erklaerung: "прочита́л → прочита́в." },
        { typ: "input", frage: "Bilde das Adverbialpartizip (perfektiv) von сде́лать.", antworten: ["сде́лав"], erklaerung: "сде́лал → сде́лав." },
        { typ: "input", frage: "Bilde das Adverbialpartizip (perfektiv) von верну́ться.", antworten: ["верну́вшись"], erklaerung: "-ся: -вшись." },
        { typ: "input", frage: "Bilde das Adverbialpartizip (perfektiv) von уви́деть.", antworten: ["уви́дев"], erklaerung: "уви́дел → уви́дев." },
        { typ: "input", satz: "___ письмо́, она́ запла́кала.", frage: "„Nachdem sie den Brief gelesen hatte, weinte sie.“ (прочита́ть)", antworten: ["Прочита́в"], erklaerung: "Vorher: perfektiv прочита́в." },
        { typ: "input", satz: "Верну́вшись домо́й, я сра́зу лёг спать.", frage: "Übersetze ins Deutsche.", antworten: ["Als ich nach Hause zurückgekehrt war, ging ich sofort schlafen", "Nachdem ich nach Hause zurückgekehrt war, ging ich sofort schlafen", "Zu Hause angekommen, ging ich sofort schlafen", "Als ich nach Hause kam, ging ich sofort schlafen", "Nachdem ich nach Hause gekommen war, ging ich sofort schlafen", "Nach Hause zurückgekehrt, legte ich mich sofort schlafen"], erklaerung: "верну́вшись = nach der Rückkehr." },
        { typ: "mc", frage: "Сде́лав уро́ки, он пошёл гуля́ть. Gleichzeitig oder nacheinander?", optionen: ["nacheinander: erst Hausaufgaben, dann spazieren", "gleichzeitig"], richtig: 0, erklaerung: "Perfektives Adverbialpartizip = vorher." },
        { typ: "input", frage: "Bilde das Adverbialpartizip von прийти́ (Ausnahme).", antworten: ["придя́"], erklaerung: "прийти́ → придя́." },
        { typ: "mc", frage: "„Nachdem er gefrühstückt hatte, ging er.“", optionen: ["Поза́втракав, он ушёл.", "За́втракая, он ушёл.", "Поза́втракал, он ушёл."], richtig: 0, erklaerung: "Vorher: perfektiv поза́втракав." }
      ]
    },
    {
      titel: "Umformen: Nebensatz oder Adverbialpartizip",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Nebensatz", "Adverbialpartizip"],
          zeilen: [
            ["Когда́ я гуля́л, я ду́мал о тебе́.", "<b>Гуля́я</b>, я ду́мал о тебе́."],
            ["По́сле того́ как он поза́втракал, он ушёл.", "<b>Поза́втракав</b>, он ушёл."],
            ["Так как она́ не зна́ла а́дреса, она́ позвони́ла.", "<b>Не зна́я</b> а́дреса, она́ позвони́ла."],
            ["Он вы́шел и ничего́ не сказа́л.", "Он вы́шел, <b>ничего́ не сказа́в</b>. (ohne etwas zu sagen)"]
          ]
        }
      ],
      merke: [
        "когда́ / пока́ → imperfektiv -я; по́сле того́ как → perfektiv -в.",
        "не + Adverbialpartizip = ohne … zu: не говоря́ ни сло́ва."
      ],
      aufgaben: [
        { typ: "input", satz: "___ по па́рку, я ду́мал о тебе́.", frage: "Ersetze: Когда́ я гуля́л по па́рку, …", antworten: ["Гуля́я"], erklaerung: "когда́ + gleichzeitig: гуля́я." },
        { typ: "input", satz: "___ , он ушёл.", frage: "Ersetze: По́сле того́ как он поза́втракал, …", antworten: ["Поза́втракав"], erklaerung: "по́сле того́ как: perfektiv -в." },
        { typ: "input", satz: "___ а́дреса, она́ позвони́ла.", frage: "Ersetze: Так как она́ не зна́ла а́дреса, …", antworten: ["Не зна́я"], erklaerung: "не зна́я = da sie nicht wusste." },
        { typ: "input", satz: "Когда́ Макс ___ ба́бушку, он улыбну́лся.", frage: "Umgekehrt: Уви́дев ба́бушку, Макс улыбну́лся. Ergänze das Verb.", antworten: ["уви́дел"], erklaerung: "уви́дев = als er gesehen hatte → когда́ он уви́дел." },
        { typ: "input", satz: "Не говоря́ ни сло́ва, он вы́шел.", frage: "Übersetze ins Deutsche.", antworten: ["Ohne ein Wort zu sagen, ging er hinaus", "Ohne ein Wort zu sagen, ist er hinausgegangen", "Ohne ein Wort zu sagen ging er raus", "Wortlos ging er hinaus"], erklaerung: "не говоря́ = ohne zu sagen." },
        { typ: "luecken", frage: "„Ohne nachzudenken, stimmte er zu.“", text: "Не {1}, он согласи́лся.", luecken: [["ду́мая"]], erklaerung: "не ду́мая = ohne nachzudenken." },
        { typ: "mc", frage: "Wo hört man Adverbialpartizipien vor allem?", optionen: ["in Büchern, Nachrichten, förmlichen Texten", "im lockeren Gespräch unter Freunden"], richtig: 0, erklaerung: "Im Gespräch sagt man meist когда́ … oder и …" },
        { typ: "input", satz: "Он ушёл, ___ «до свида́ния».", frage: "„Er ging, ohne „Auf Wiedersehen“ zu sagen.“ (сказа́ть, perfektiv)", antworten: ["не сказа́в"], erklaerung: "ohne … zu: не + perfektives Adverbialpartizip." }
      ]
    },
    {
      titel: "Lesetext: Omas Morgen",
      erklaerung: [
        {
          typ: "lesetext",
          titel: "У́тро ба́бушки",
          saetze: [
            ["Просну́вшись ра́но у́тром, ба́бушка открыва́ет окно́.", "Früh am Morgen aufgewacht, öffnet Oma das Fenster."],
            ["Слу́шая ра́дио, она́ гото́вит за́втрак.", "Während sie Radio hört, macht sie Frühstück."],
            ["Поза́втракав, она́ идёт на ры́нок.", "Nach dem Frühstück geht sie auf den Markt."],
            ["Возвраща́ясь домо́й, она́ всегда́ захо́дит к сосе́дке.", "Auf dem Heimweg schaut sie immer bei der Nachbarin vorbei."],
            ["Попи́в с ней ча́ю, ба́бушка звони́т вну́кам.", "Nachdem sie mit ihr Tee getrunken hat, ruft Oma die Enkel an."],
            ["Не дозвони́вшись, она́ пи́шет им сообще́ние.", "Wenn sie niemanden erreicht, schreibt sie ihnen eine Nachricht."],
            ["И, улыба́ясь, ждёт отве́та.", "Und lächelnd wartet sie auf die Antwort."]
          ],
          woerter: { "Просну́вшись": "aufgewacht (просну́ться)", "ры́нок": "Markt", "захо́дит": "schaut vorbei", "сосе́дке": "Nachbarin (Dativ)", "Попи́в": "nachdem sie getrunken hat (ча́ю = etwas Tee)", "дозвони́вшись": "telefonisch erreicht", "отве́та": "Antwort (Genitiv: bei etwas Abstraktem steht nach ждать oft der Genitiv)" }
        }
      ],
      merke: ["Im Text: просну́вшись, поза́втракав, попи́в (vorher) und слу́шая, возвраща́ясь, улыба́ясь (gleichzeitig)."],
      aufgaben: [
        { typ: "mc", frage: "Was macht Oma, während sie Frühstück macht?", optionen: ["Sie hört Radio.", "Sie telefoniert.", "Sie liest Zeitung."], richtig: 0, erklaerung: "Слу́шая ра́дио, она́ гото́вит за́втрак." },
        { typ: "input", frage: "Bei wem schaut Oma vorbei? (deutsch)", antworten: ["bei der Nachbarin", "Nachbarin", "der Nachbarin", "bei ihrer Nachbarin"], erklaerung: "захо́дит к сосе́дке." },
        { typ: "raster", frage: "Gleichzeitig oder vorher?", kopf: ["Form", "Zeit"], zeilen: [["слу́шая", ["gleichzeitig"]], ["поза́втракав", ["vorher"]], ["возвраща́ясь", ["gleichzeitig"]]], erklaerung: "imperfektiv -я = gleichzeitig, perfektiv -в = vorher." },
        { typ: "input", satz: "Не дозвони́вшись, она́ пи́шет им сообще́ние.", frage: "Übersetze ins Deutsche.", antworten: ["Wenn sie niemanden erreicht, schreibt sie ihnen eine Nachricht", "Da sie niemanden erreicht, schreibt sie ihnen eine Nachricht", "Weil sie sie nicht erreicht, schreibt sie ihnen eine Nachricht", "Wenn sie sie nicht erreicht, schreibt sie ihnen eine Nachricht", "Als sie niemanden erreicht, schreibt sie ihnen eine Nachricht"], erklaerung: "не дозвони́вшись = da sie niemanden erreicht hat." },
        { typ: "input", frage: "Wie heißt im Text „lächelnd“?", antworten: ["улыба́ясь"], erklaerung: "улыба́ться → улыба́ясь." }
      ]
    },
    {
      titel: "Frei schreiben",
      erklaerung: [
        { typ: "text", html: "<p>Schreib eigene Sätze mit Adverbialpartizipien und vergleiche mit der Musterantwort. Achte darauf, dass im Hauptsatz dieselbe Person handelt.</p>" }
      ],
      aufgaben: [
        { typ: "frei", frage: "Beschreib deinen Morgen mit zwei Adverbialpartizipien.", muster: ["Просну́вшись, я пью ко́фе. Чита́я но́вости, я за́втракаю."], pruefliste: ["ein perfektives (-в / -вшись)", "ein imperfektives (-я)", "dieselbe Person im Hauptsatz"], erklaerung: "Vorher: -в, gleichzeitig: -я." },
        { typ: "frei", frage: "Verbinde zu einem Satz: Я прие́хал в Ташке́нт. Я сра́зу позвони́л ба́бушке.", muster: ["Прие́хав в Ташке́нт, я сра́зу позвони́л ба́бушке."], pruefliste: ["perfektiv: прие́хав"], erklaerung: "Erst ankommen, dann anrufen: perfektiv." },
        { typ: "frei", frage: "Verbinde zu einem Satz: Она́ шла по у́лице. Она́ пе́ла.", muster: ["Идя́ по у́лице, она́ пе́ла."], pruefliste: ["gleichzeitig: идя́"], erklaerung: "петь hat kein Adverbialpartizip, also wird идти́ zum Adverbialpartizip." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 15,
    aufgaben: [
      { typ: "luecken", frage: "„Nach Hause zurückgekehrt, aß er zu Abend und sah dabei fern.“", text: "{1} домо́й, он у́жинал, {2} телеви́зор.", luecken: [["Верну́вшись"], ["смотря́"]], erklaerung: "Vorher: -вшись, gleichzeitig: -я." },
      { typ: "input", satz: "___ ру́сский, я мно́го чита́ю.", frage: "„Wenn ich Russisch lerne, lese ich viel.“ (учи́ть)", antworten: ["Уча́"], erklaerung: "у́чат → уча́ (nach ч: -а)." },
      { typ: "mc", frage: "„Als sie Oma gesehen hatte, lief sie zu ihr.“", optionen: ["Уви́дев ба́бушку, она́ побежа́ла к ней.", "Ви́дя ба́бушку, она́ побежа́ла к ней.", "Уви́дела ба́бушку, она́ побежа́ла к ней."], richtig: 0, erklaerung: "Erst sehen, dann laufen: perfektiv уви́дев." },
      { typ: "input", satz: "Чита́я, он ча́сто засыпа́ет.", frage: "Übersetze ins Deutsche.", antworten: ["Beim Lesen schläft er oft ein", "Während er liest, schläft er oft ein", "Wenn er liest, schläft er oft ein"], erklaerung: "чита́я = beim Lesen." },
      { typ: "raster", frage: "Bilde das perfektive Adverbialpartizip.", kopf: ["Verb", "Adverbialpartizip"], zeilen: [["купи́ть", ["купи́в"]], ["умы́ться", ["умы́вшись"]], ["уйти́", ["уйдя́"]]], erklaerung: "-в, mit -ся -вшись, -йти: -йдя́." }
    ]
  },
  wiederholung: [
    { lektion: "42", typ: "input", frage: "Bilde das Partizip Präsens Aktiv von знать.", antworten: ["зна́ющий"], erklaerung: "зна́ют → зна́ющий." },
    { lektion: "33", typ: "input", satz: "___ я был ма́леньким, мы жи́ли в Ташке́нте.", frage: "„Als ich klein war, …“", antworten: ["Когда́"], erklaerung: "когда́ = als." },
    { lektion: "38", typ: "mc", frage: "Warnung: „Fall nicht hin!“", optionen: ["Не упади́!", "Не па́дай!"], richtig: 0, erklaerung: "Warnung: perfektiv." }
  ]
});
