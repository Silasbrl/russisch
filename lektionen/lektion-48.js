// Lektion 48 (Modul 4, B2): Textarbeit 1, Blogeintrag. Ergänzung ohne Wortblock. Text und Personen erfunden.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "48",
  einleitung:
    "<p>Textarbeit wie in der Oberstufe: Du liest einen längeren Text Absatz für Absatz und beantwortest Fragen zum Inhalt. Typische Aufgaben: richtig, falsch oder steht nicht im Text, Wörter im Text finden, Überschriften zuordnen, zusammenfassen und Stellung nehmen.</p><p>Tipp: Lies jeden Absatz erst ganz, ohne die Übersetzung. Tippe nur die Wörter an, ohne die du den Satz nicht verstehst.</p>",
  abschnitte: [
    {
      titel: "Text, Absatz 1 und 2",
      erklaerung: [
        {
          typ: "lesetext", titel: "Мой пе́рвый год в Герма́нии", absatz: 1,
          saetze: [
            ["Ро́вно год наза́д я перее́хала из Ташке́нта в Ганно́вер.", "Genau vor einem Jahr bin ich von Taschkent nach Hannover gezogen."],
            ["Мой муж получи́л здесь рабо́ту в больни́це, и мы реши́ли рискну́ть.", "Mein Mann hat hier eine Stelle im Krankenhaus bekommen, und wir haben beschlossen, es zu wagen."],
            ["Сего́дня я хочу́ рассказа́ть, что оказа́лось тру́дным, а что неожи́данно лёгким.", "Heute möchte ich erzählen, was sich als schwer und was als unerwartet leicht herausgestellt hat."]
          ],
          woerter: { "Ро́вно": "genau", "перее́хала": "bin umgezogen", "рискну́ть": "es wagen", "оказа́лось": "hat sich herausgestellt", "неожи́данно": "unerwartet" }
        },
        {
          typ: "lesetext", titel: "Мой пе́рвый год в Герма́нии", absatz: 2,
          saetze: [
            ["Са́мым тру́дным был, коне́чно, язы́к.", "Das Schwierigste war natürlich die Sprache."],
            ["В шко́ле я учи́ла неме́цкий, но, прие́хав сюда́, поняла́, что почти́ ничего́ не понима́ю.", "In der Schule hatte ich Deutsch gelernt, aber als ich hier ankam, merkte ich, dass ich fast nichts verstehe."],
            ["Лю́ди говоря́т бы́стро, а в ба́нке и в больни́це испо́льзуют слова́, кото́рых нет ни в одно́м уче́бнике.", "Die Leute sprechen schnell, und auf der Bank und im Krankenhaus benutzt man Wörter, die in keinem einzigen Lehrbuch stehen."],
            ["Полго́да я ходи́ла на ку́рсы ка́ждый день, и тепе́рь могу́ споко́йно поговори́ть с сосе́дями.", "Ein halbes Jahr lang bin ich jeden Tag zum Kurs gegangen, und jetzt kann ich mich in Ruhe mit den Nachbarn unterhalten."]
          ],
          woerter: { "прие́хав": "als ich ankam", "испо́льзуют": "benutzen", "уче́бнике": "Lehrbuch", "Полго́да": "ein halbes Jahr", "ку́рсы": "Kurs", "споко́йно": "in Ruhe" }
        }
      ],
      aufgaben: [
        { typ: "mc", frage: "Warum ist die Familie nach Hannover gezogen?", optionen: ["Der Mann hat dort eine Stelle im Krankenhaus bekommen.", "Die Autorin wollte dort studieren.", "Verwandte leben schon dort."], richtig: 0, erklaerung: "Мой муж получи́л здесь рабо́ту в больни́це." },
        { typ: "mc", frage: "Richtig, falsch oder steht nicht im Text? „Die Autorin hatte nie Deutsch gelernt.“", optionen: ["richtig", "falsch", "steht nicht im Text"], richtig: 1, erklaerung: "В шко́ле я учи́ла неме́цкий: Sie hatte es in der Schule gelernt." },
        { typ: "mc", frage: "Richtig, falsch oder steht nicht im Text? „Die Autorin hat in Taschkent als Lehrerin gearbeitet.“", optionen: ["richtig", "falsch", "steht nicht im Text"], richtig: 2, erklaerung: "Über ihren Beruf sagt der Text nichts." },
        { typ: "input", frage: "Wie lange ist sie jeden Tag zum Kurs gegangen? (deutsch)", antworten: ["ein halbes Jahr", "halbes Jahr", "sechs Monate", "6 Monate", "ein halbes Jahr lang"], erklaerung: "Полго́да = ein halbes Jahr." },
        { typ: "input", frage: "Finde im Text das Wort für „es wagen“.", antworten: ["рискну́ть"], erklaerung: "мы реши́ли рискну́ть = wir beschlossen, es zu wagen." },
        { typ: "input", satz: "… но, прие́хав сюда́, поняла́, что почти́ ничего́ не понима́ю.", frage: "Was bedeutet прие́хав сюда́?", antworten: ["als ich hierher kam", "als ich hier ankam", "nachdem ich hierher gekommen war", "als ich hierherkam", "nachdem ich angekommen war", "als ich ankam", "nach meiner Ankunft"], erklaerung: "Adverbialpartizip (vorher): прие́хав = nachdem ich gekommen war." }
      ]
    },
    {
      titel: "Text, Absatz 3 und 4",
      erklaerung: [
        {
          typ: "lesetext", titel: "Мой пе́рвый год в Герма́нии", absatz: 3,
          saetze: [
            ["Неожи́данно лёгким оказа́лось найти́ свои́х.", "Unerwartet leicht war es, Landsleute zu finden."],
            ["В на́шем го́роде есть узбе́кский рестора́н, а по суббо́там в це́нтре собира́ются се́мьи из Сре́дней А́зии.", "In unserer Stadt gibt es ein usbekisches Restaurant, und samstags treffen sich im Zentrum Familien aus Zentralasien."],
            ["Благодаря́ им я ни ра́зу не почу́вствовала себя́ одино́кой.", "Dank ihnen habe ich mich kein einziges Mal einsam gefühlt."]
          ],
          woerter: { "свои́х": "die Eigenen, Landsleute", "собира́ются": "treffen sich", "Сре́дней": "Сре́дней А́зии = Zentralasien", "ра́зу": "ни ра́зу = kein einziges Mal", "почу́вствовала": "habe gefühlt", "одино́кой": "einsam" }
        },
        {
          typ: "lesetext", titel: "Мой пе́рвый год в Герма́нии", absatz: 4,
          saetze: [
            ["Коне́чно, я скуча́ю по ма́ме и по ташке́нтскому со́лнцу.", "Natürlich vermisse ich meine Mutter und die Sonne von Taschkent."],
            ["Зато́ мы ка́ждое воскресе́нье созва́ниваемся по ви́део, и ма́ма уже́ научи́лась по́льзоваться телефо́ном не ху́же вну́ков.", "Dafür telefonieren wir jeden Sonntag per Video, und Mama kann mit dem Telefon inzwischen nicht schlechter umgehen als die Enkel."],
            ["Е́сли вы то́же собира́етесь перее́хать, пиши́те в коммента́риях: я с удово́льствием отве́чу на ва́ши вопро́сы.", "Wenn ihr auch vorhabt umzuziehen, schreibt in die Kommentare: Ich beantworte eure Fragen gern."]
          ],
          woerter: { "скуча́ю": "vermisse", "созва́ниваемся": "telefonieren miteinander", "научи́лась": "hat gelernt", "по́льзоваться": "benutzen, umgehen mit", "ху́же": "schlechter", "вну́ков": "Enkel", "собира́етесь": "habt vor" }
        }
      ],
      aufgaben: [
        { typ: "mc", frage: "Richtig, falsch oder steht nicht im Text? „Samstags treffen sich im Zentrum Familien aus Zentralasien.“", optionen: ["richtig", "falsch", "steht nicht im Text"], richtig: 0, erklaerung: "по суббо́там в це́нтре собира́ются се́мьи из Сре́дней А́зии." },
        { typ: "mc", frage: "Richtig, falsch oder steht nicht im Text? „Die Autorin fühlt sich oft einsam.“", optionen: ["richtig", "falsch", "steht nicht im Text"], richtig: 1, erklaerung: "я ни ра́зу не почу́вствовала себя́ одино́кой = kein einziges Mal." },
        { typ: "input", frage: "Was vermisst die Autorin? (deutsch)", antworten: ["ihre Mutter und die Sonne", "die Mutter und die Sonne", "Mama und die Sonne", "ihre Mutter und die Sonne von Taschkent", "die Mutter und die Sonne Taschkents", "ihre Mama und die Sonne"], erklaerung: "скуча́ю по ма́ме и по ташке́нтскому со́лнцу." },
        { typ: "input", frage: "Finde im Text das Wort für „einsam“.", antworten: ["одино́кой", "одино́кая", "одино́кий"], erklaerung: "почу́вствовать себя́ + Instrumental: одино́кой." },
        { typ: "input", frage: "Wie oft telefoniert sie mit ihrer Mutter? (deutsch)", antworten: ["jeden Sonntag", "sonntags", "einmal pro Woche", "einmal in der Woche", "jeden Sonntag per Video"], erklaerung: "ка́ждое воскресе́нье созва́ниваемся." },
        { typ: "luecken", frage: "„Dafür telefonieren wir jeden Sonntag per Video.“", text: "{1} мы ка́ждое воскресе́нье созва́ниваемся по ви́део.", luecken: [["Зато́"]], erklaerung: "зато́ = dafür (gleicht etwas Negatives aus)." }
      ]
    },
    {
      titel: "Den ganzen Text verstehen",
      erklaerung: [
        { typ: "text", html: "<p>Jetzt geht es um den Text als Ganzes: Worum geht es in den Absätzen, was will die Autorin, und wie fasst man den Inhalt kurz zusammen? Blättere bei Bedarf nach oben.</p>" }
      ],
      merke: ["Eine Zusammenfassung (резюме́) steht im Präsens oder Präteritum, ohne eigene Meinung und ohne wörtliche Zitate."],
      aufgaben: [
        { typ: "mc", frage: "Welche Überschrift passt zu Absatz 2?", optionen: ["Die Sprache als größte Hürde", "Landsleute in der neuen Stadt", "Heimweh und Videoanrufe"], richtig: 0, erklaerung: "Са́мым тру́дным был язы́к." },
        { typ: "mc", frage: "Welche Überschrift passt zu Absatz 3?", optionen: ["Landsleute in der neuen Stadt", "Die Sprache als größte Hürde", "Warum wir umgezogen sind"], richtig: 0, erklaerung: "найти́ свои́х: узбе́кский рестора́н, се́мьи из Сре́дней А́зии." },
        { typ: "mc", frage: "Was will die Autorin mit dem Text vor allem?", optionen: ["ihre Erfahrungen teilen und anderen helfen", "für einen Sprachkurs werben", "sich über Deutschland beschweren"], richtig: 0, erklaerung: "пиши́те в коммента́риях: я с удово́льствием отве́чу на ва́ши вопро́сы." },
        { typ: "mc", frage: "Um welche Textsorte handelt es sich?", optionen: ["Blogeintrag", "Zeitungsbericht", "förmlicher Brief"], richtig: 0, erklaerung: "Ich-Form, persönlich, Aufforderung zu Kommentaren." },
        { typ: "luecken", frage: "Ergänze die Zusammenfassung.", text: "А́втор {1} из Ташке́нта в Ганно́вер. Са́мым тру́дным был {2}. Полго́да она́ ходи́ла на {3}. Она́ скуча́ет по {4}, но ка́ждую неде́лю звони́т ей по ви́део.", luecken: [["перее́хала"], ["язы́к"], ["ку́рсы"], ["ма́ме"]], erklaerung: "Kurz und ohne Meinung: die wichtigsten Fakten." },
        { typ: "raster", frage: "Finde die Ausdrücke im Text.", kopf: ["Deutsch", "im Text"], zeilen: [["hat sich herausgestellt", ["оказа́лось"]], ["Landsleute (die Eigenen)", ["свои́х", "свои́"]], ["kein einziges Mal", ["ни ра́зу"]]], erklaerung: "Wortschatz aus dem Zusammenhang." }
      ]
    },
    {
      titel: "Zusammenfassen und Stellung nehmen",
      erklaerung: [
        { typ: "text", html: "<p>Schreib selbst und vergleiche mit der Musterantwort. Es gibt nicht die eine richtige Lösung.</p>" }
      ],
      aufgaben: [
        { typ: "frei", frage: "Fasse den Text in drei Sätzen auf Russisch zusammen.", muster: ["Год наза́д а́втор перее́хала с му́жем из Ташке́нта в Ганно́вер. Са́мым тру́дным для неё был неме́цкий язы́к, но благодаря́ ку́рсам она́ тепе́рь мо́жет говори́ть с сосе́дями. Она́ нашла́ земляко́в и не чу́вствует себя́ одино́кой, хотя́ скуча́ет по ма́ме."], pruefliste: ["Wer, wohin, warum", "die größte Schwierigkeit", "was half", "keine eigene Meinung"], erklaerung: "Zusammenfassung: nur das Wichtigste, in eigenen Worten." },
        { typ: "frei", frage: "Schreib der Autorin einen Kommentar mit einer Frage.", muster: ["Спаси́бо за интере́сный текст! Скажи́те, пожа́луйста, как вы нашли́ ку́рсы неме́цкого языка́?"], pruefliste: ["Dank oder Reaktion", "eine Frage (Скажи́те, …)"], erklaerung: "Kommentar: kurz, höflich, mit Bezug zum Text." },
        { typ: "frei", frage: "Was wäre für dich bei einem Umzug ins Ausland am schwersten? Begründe in zwei oder drei Sätzen.", muster: ["Для меня́ са́мым тру́дным была́ бы разлу́ка с семьёй, потому́ что мы ча́сто ви́димся. Язы́к мо́жно вы́учить, а друзе́й найти́ тру́дно."], pruefliste: ["Са́мым тру́дным был бы / была́ бы …", "Begründung mit потому́ что"], erklaerung: "Stellungnahme: eigene Meinung mit Begründung." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 15,
    aufgaben: [
      { typ: "mc", frage: "Was bedeutet созва́ниваться?", optionen: ["miteinander telefonieren", "sich treffen", "sich schreiben"], richtig: 0, erklaerung: "созва́ниваться = einander anrufen." },
      { typ: "input", frage: "Bilde das Adverbialpartizip (vorher) von перее́хать.", antworten: ["перее́хав"], erklaerung: "перее́хал → перее́хав." },
      { typ: "luecken", frage: "„Ich vermisse meine Mutter und die Sonne.“", text: "Я скуча́ю по {1} и по {2}.", luecken: [["ма́ме"], ["со́лнцу"]], erklaerung: "скуча́ть по + Dativ." },
      { typ: "input", satz: "Благодаря́ им я ни ра́зу не почу́вствовала себя́ одино́кой.", frage: "Übersetze ins Deutsche.", antworten: ["Dank ihnen habe ich mich kein einziges Mal einsam gefühlt", "Dank ihnen fühlte ich mich kein einziges Mal einsam", "Dank ihnen habe ich mich nie einsam gefühlt", "Dank ihnen fühlte ich mich nie einsam", "Dank ihnen habe ich mich kein Mal einsam gefühlt"], erklaerung: "ни ра́зу = kein einziges Mal." }
    ]
  },
  wiederholung: [
    { lektion: "45", typ: "input", satz: "Благодаря́ ___ я хорошо́ говорю́ по-ру́сски.", frage: "„Dank meiner Mutter …“ (ма́ма)", antworten: ["ма́ме"], erklaerung: "благодаря́ + Dativ." },
    { lektion: "43", typ: "input", frage: "Bilde das Adverbialpartizip (vorher) von прочита́ть.", antworten: ["прочита́в"], erklaerung: "прочита́л → прочита́в." },
    { lektion: "46", typ: "input", satz: "По ___ мы е́здим к ба́бушке.", frage: "„Samstags fahren wir zu Oma.“", antworten: ["суббо́там"], erklaerung: "по + Dativ Mehrzahl." }
  ]
});
