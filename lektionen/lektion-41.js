// Lektion 41 (Modul 3, B1): B1-Wiederholung. Ergänzung ohne Wortblock, Titel und Ziel in index.js.
// Keine neue Grammatik: gemischte Übung zu den Lektionen 36 bis 40. Personen im Lesetext sind erfunden.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "41",
  einleitung:
    "<p>Das ist die letzte Lektion. Hier mischt sich alles aus Modul 3: Verben mit ihrem Fall, Vorsilben, Aspekte, Sätze ohne „ich“, Meinung und indirekte Rede. " +
    "Wenn etwas nicht mehr sitzt, folge dem Link zur passenden Lektion. Ab jetzt lernst du am meisten im Gespräch mit deiner Familie.</p>",
  abschnitte: [
    {
      titel: "Verben und ihr Fall",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Fall", "Verben"],
          zeilen: [
            ["Dativ", "помога́ть, звони́ть, ве́рить, меша́ть, сове́товать"],
            ["Genitiv", "боя́ться, жела́ть (was), избега́ть"],
            ["Instrumental", "занима́ться, интересова́ться, стать, горди́ться, по́льзоваться"],
            ["Akkusativ ohne Präposition", "ждать (warten auf)"],
            ["mit Präposition", "смотре́ть на, отвеча́ть на, благодари́ть за, гото́виться к, привыка́ть к"]
          ]
        }
      ],
      merke: ["Lern jedes Verb mit seinem Fall: звони́ть кому́? помога́ть кому́? горди́ться кем?"],
      links: [{ typ: "lektion", ziel: "36", text: "Siehe auch: Lektion 36 · Verben und ihre Fälle" }],
      aufgaben: [
        { typ: "input", satz: "Я сове́тую ___ отдохну́ть.", frage: "„Ich rate dem Bruder, sich zu erholen.“ Setze брат ein.", antworten: ["бра́ту"], erklaerung: "сове́товать + Dativ." },
        { typ: "input", satz: "Ма́ма горди́тся ___ .", frage: "„Mama ist stolz auf die Tochter.“ Setze дочь ein.", antworten: ["до́черью"], erklaerung: "горди́ться + Instrumental: дочь → до́черью." },
        { typ: "input", satz: "Не бо́йся ___ !", frage: "„Hab keine Angst vor dem Hund!“ Setze соба́ка ein.", antworten: ["соба́ки"], erklaerung: "боя́ться + Genitiv." },
        { typ: "input", satz: "Мы ждём ___ .", frage: "„Wir warten auf die Gäste.“ Setze го́сти ein.", antworten: ["госте́й"], erklaerung: "ждать + Akkusativ; belebt Mehrzahl = wie Genitiv: госте́й." },
        { typ: "raster", frage: "Welche Präposition?", kopf: ["Russisch", "Präposition"], zeilen: [["отвеча́ть ___ письмо́", ["на"]], ["благодари́ть ___ по́мощь", ["за"]], ["привыка́ть ___ жа́ре", ["к"]]], erklaerung: "на + Akk., за + Akk., к + Dativ." },
        { typ: "mc", wort: "по́льзоваться", frage: "Fehler finden: Welcher Satz ist falsch?", optionen: ["Он по́льзуется компью́тер.", "Он по́льзуется компью́тером.", "Он интересу́ется футбо́лом."], richtig: 0, erklaerung: "по́льзоваться + Instrumental." },
        { typ: "input", frage: "„Ich wünsche dir Glück!“ Schreib es auf Russisch.", antworten: ["Жела́ю тебе́ сча́стья", "Я жела́ю тебе́ сча́стья"], erklaerung: "жела́ть + Dativ (wem) + Genitiv (was)." }
      ]
    },
    {
      titel: "Vorsilben und Aspekte",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Situation", "Aspekt", "Beispiel"],
          zeilen: [
            ["Vorsilbe + Verb", "perfektiv", "записа́ть, перезвони́ть, проспа́ть"],
            ["Verbot, Rat: Tu das nicht!", "imperfektiv", "Не звони́!"],
            ["Warnung", "perfektiv", "Не забу́дь!"],
            ["нельзя́ = verboten / unmöglich", "imperf. / perf.", "нельзя́ кури́ть / нельзя́ откры́ть"],
            ["war da, ist wieder weg", "imperfektiv", "Брат приходи́л."]
          ]
        }
      ],
      merke: ["Vorsilbe macht perfektiv. Verbot imperfektiv, Warnung perfektiv. приходи́л = wieder weg, пришёл = ist da."],
      links: [
        { typ: "lektion", ziel: "37", text: "Siehe auch: Lektion 37 · Vorsilben" },
        { typ: "lektion", ziel: "38", text: "Siehe auch: Lektion 38 · Aspekte sicher anwenden" }
      ],
      aufgaben: [
        { typ: "input", satz: "Я тебе́ за́втра ___ .", frage: "„Ich rufe dich morgen zurück.“", antworten: ["перезвоню́"], erklaerung: "пере- = zurück-, perfektive Zukunft." },
        { typ: "input", satz: "Не ___ ба́бушке, она́ спит.", frage: "„Ruf Oma nicht an, sie schläft.“ (звони́ть / позвони́ть)", antworten: ["звони́"], erklaerung: "Rat, es nicht zu tun: imperfektiv." },
        { typ: "input", satz: "Не ___ ключи́!", frage: "„Vergiss die Schlüssel nicht!“", antworten: ["забу́дь"], erklaerung: "Warnung: perfektiv." },
        { typ: "mc", frage: "Die Tante war im Sommer da und ist wieder abgereist.", optionen: ["Ле́том к нам приезжа́ла тётя.", "Ле́том к нам прие́хала тётя."], richtig: 0, erklaerung: "Wieder weg: imperfektiv." },
        { typ: "input", satz: "Э́ту дверь нельзя́ ___ .", frage: "„Diese Tür lässt sich nicht öffnen.“ (открыва́ть / откры́ть)", antworten: ["откры́ть"], erklaerung: "Unmöglich: perfektiv." },
        { typ: "input", satz: "Я ___ и опозда́л.", frage: "„Ich habe verschlafen und bin zu spät gekommen.“", antworten: ["проспа́л"], erklaerung: "про- = verpassen: проспа́ть." },
        { typ: "raster", frage: "Was bedeutet das Verb?", kopf: ["Verb", "Deutsch"], zeilen: [["подписа́ть", ["unterschreiben"]], ["перее́хать", ["umziehen"]], ["отда́ть", ["zurückgeben"]]], erklaerung: "под- = unter, пере- = um-, от- = zurück." }
      ]
    },
    {
      titel: "Sätze ohne „ich“",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Muster", "Beispiel", "Deutsch"],
          zeilen: [
            ["Dativ + Verb", "Мне не спи́тся. Мне повезло́.", "Ich kann nicht schlafen. Ich hatte Glück."],
            ["3. Person Mehrzahl = man", "Говоря́т, что …", "Man sagt, dass …"],
            ["Passiv: Vorgang", "Магази́н открыва́ется.", "Der Laden öffnet."],
            ["Passiv: Ergebnis", "Дом постро́ен.", "Das Haus ist gebaut."]
          ]
        }
      ],
      merke: ["Person im Dativ: мне ка́жется, мне повезло́. man = говоря́т. Ergebnis = Kurzform: постро́ен, -а, -о, -ы."],
      links: [{ typ: "lektion", ziel: "39", text: "Siehe auch: Lektion 39 · Sätze ohne „ich“" }],
      aufgaben: [
        { typ: "input", satz: "___ ка́жется, что он прав.", frage: "„Ihr (ей) scheint, dass er recht hat.“", antworten: ["Ей"], erklaerung: "Dativ von она́: ей." },
        { typ: "input", satz: "Нам не хвата́ет ___ .", frage: "„Uns fehlt Zeit.“", antworten: ["вре́мени"], erklaerung: "не хвата́ет + Genitiv." },
        { typ: "input", satz: "Говоря́т, что он перее́хал.", frage: "Übersetze ins Deutsche.", antworten: ["Man sagt, dass er umgezogen ist", "Man sagt, er ist umgezogen", "Es heißt, er ist umgezogen", "Angeblich ist er umgezogen"], erklaerung: "Говоря́т = man sagt." },
        { typ: "raster", frage: "Setze закры́т in der richtigen Form ein.", kopf: ["Nomen", "закры́т"], zeilen: [["магази́н", ["закры́т"]], ["апте́ка", ["закры́та"]], ["окно́", ["закры́то"]], ["две́ри", ["закры́ты"]]], erklaerung: "Kurzform wie ein Adjektiv: -, -а, -о, -ы." },
        { typ: "input", satz: "Банк ___ в де́вять.", frage: "„Die Bank öffnet um neun.“ (открыва́ться)", antworten: ["открыва́ется"], erklaerung: "Wiederholter Vorgang: -ся." },
        { typ: "input", frage: "„Ich hatte Glück!“ Schreib es auf Russisch.", antworten: ["Мне повезло́"], erklaerung: "Dativ + повезло́." }
      ]
    },
    {
      titel: "Meinung und indirekte Rede",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Wozu", "Russisch"],
          zeilen: [
            ["Meinung", "по-мо́ему, я счита́ю, что …, мне ка́жется, что …"],
            ["zustimmen / widersprechen", "я согла́сен (согла́сна) / я не согла́сен; ты прав (права́)"],
            ["ordnen", "во-пе́рвых, во-вторы́х, кро́ме того́, в о́бщем"],
            ["abwägen", "с одно́й стороны́ …, с друго́й стороны́ …, зато́, всё-таки"],
            ["indirekte Rede", "Zeit bleibt: Он сказа́л, что рабо́тает. Frage: ли. Bitte: что́бы."]
          ]
        }
      ],
      merke: ["In der indirekten Rede bleibt die Zeit wie in der direkten Rede."],
      links: [{ typ: "lektion", ziel: "40", text: "Siehe auch: Lektion 40 · Meinung sagen und erzählen" }],
      aufgaben: [
        { typ: "input", satz: "Она́ сказа́ла, что ___ до́ма.", frage: "Sie sagte: „Я сижу́ до́ма.“", antworten: ["сиди́т"], erklaerung: "Zeit bleibt: Gegenwart." },
        { typ: "input", satz: "Он спроси́л, свобо́дна ___ я.", frage: "Er fragte: „Ты свобо́дна?“", antworten: ["ли"], erklaerung: "ob = ли." },
        { typ: "input", satz: "Ма́ма сказа́ла, ___ я позвони́л.", frage: "Mama sagte: „Позвони́!“", antworten: ["что́бы"], erklaerung: "Aufforderung: что́бы + -л-Form." },
        { typ: "input", satz: "Кварти́ра далеко́, ___ дешёвая.", frage: "„Die Wohnung ist weit weg, dafür billig.“", antworten: ["зато́"], erklaerung: "зато́ = dafür." },
        { typ: "mc", frage: "Eine Frau sagt: „Ich bin nicht einverstanden.“", optionen: ["Я не согла́сна.", "Я не согла́сен.", "Я не права́."], richtig: 0, erklaerung: "Frau: согла́сна." },
        { typ: "reihenfolge", frage: "Bilde: „Meiner Meinung nach hast du recht.“ (zu einem Mann)", teile: ["По-мо́ему,", "ты", "прав."], erklaerung: "по-мо́ему = meiner Meinung nach." }
      ]
    },
    {
      titel: "Lesetext: Nachricht an Oma",
      erklaerung: [
        {
          typ: "lesetext",
          titel: "Письмо́ ба́бушке",
          saetze: [
            ["Дорога́я ба́бушка! Извини́, что давно́ тебе́ не звони́л.", "Liebe Oma! Entschuldige, dass ich dich lange nicht angerufen habe."],
            ["У нас мно́го новосте́й: мы перее́хали в но́вую кварти́ру.", "Wir haben viele Neuigkeiten: Wir sind in eine neue Wohnung umgezogen."],
            ["Она́ ма́ленькая, зато́ ря́дом парк и шко́ла.", "Sie ist klein, dafür sind ein Park und eine Schule in der Nähe."],
            ["Ма́ма говори́т, что ей здесь нра́вится, а па́пе пока́ пло́хо спи́тся.", "Mama sagt, dass es ihr hier gefällt, aber Papa schläft noch schlecht."],
            ["Я занима́юсь ру́сским ка́ждый день и уже́ понима́ю почти́ всё.", "Ich lerne jeden Tag Russisch und verstehe schon fast alles."],
            ["Па́па спра́шивает, прие́дешь ли ты к нам ле́том.", "Papa fragt, ob du im Sommer zu uns kommst."],
            ["Мы тебя́ о́чень ждём! Не забу́дь взять тёплую ку́ртку.", "Wir warten sehr auf dich! Vergiss nicht, eine warme Jacke mitzunehmen."],
            ["Целу́ю, твой внук Макс.", "Kuss, dein Enkel Max."]
          ],
          woerter: { "давно́": "lange (her)", "новосте́й": "Neuigkeiten (Genitiv Mehrzahl)", "ря́дом": "in der Nähe", "спи́тся": "schläft (es) sich", "прие́дешь": "wirst kommen (mit Fahrzeug)", "ку́ртку": "Jacke (Akkusativ)", "Целу́ю": "ich küsse (Briefschluss: Kuss)" }
        }
      ],
      merke: ["Im Text: перее́хали, зато́, па́пе спи́тся, занима́юсь + Instrumental, ли, Не забу́дь!"],
      aufgaben: [
        { typ: "mc", frage: "Was ist die wichtigste Neuigkeit?", optionen: ["Die Familie ist umgezogen.", "Max hat geheiratet.", "Papa ist krank."], richtig: 0, erklaerung: "мы перее́хали в но́вую кварти́ру." },
        { typ: "input", frage: "Was soll Oma mitbringen? (deutsch)", antworten: ["eine warme Jacke", "warme Jacke", "eine Jacke", "Jacke"], erklaerung: "Не забу́дь взять тёплую ку́ртку." },
        { typ: "input", satz: "Я занима́юсь ___ ка́ждый день.", frage: "Ergänze aus dem Text.", antworten: ["ру́сским"], erklaerung: "занима́ться + Instrumental: ру́сским (языко́м)." },
        { typ: "input", satz: "Па́па спра́шивает, прие́дешь ли ты к нам ле́том.", frage: "Übersetze ins Deutsche.", antworten: ["Papa fragt, ob du im Sommer zu uns kommst", "Papa fragt, ob du im Sommer zu uns kommen wirst", "Papa fragt, ob du uns im Sommer besuchst"], erklaerung: "ли = ob; die Zeit bleibt Zukunft." },
        { typ: "mc", frage: "Warum steht im Text не звони́л (imperfektiv)?", optionen: ["Es geht um eine längere Zeit ohne Anruf.", "Es ist eine Warnung.", "Es ist Zukunft."], richtig: 0, erklaerung: "Verneinung über einen Zeitraum: imperfektiv." }
      ]
    },
    {
      titel: "Frei schreiben",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Schreib eigene Sätze und vergleiche sie mit der Musterantwort. Andere Wörter sind erlaubt, solange Fälle und Formen stimmen.</p>"
        }
      ],
      aufgaben: [
        { typ: "frei", frage: "Schreib Oma eine kurze Nachricht (3 bis 4 Sätze): Was gibt es Neues, und wann besuchst du sie?", muster: ["Дорога́я ба́бушка! У меня́ всё хорошо́. Я мно́го рабо́таю и учу́ ру́сский. Я прие́ду к тебе́ ле́том. Целу́ю!"], pruefliste: ["Anrede Дорога́я ба́бушка", "perfektive Zukunft: прие́ду"], erklaerung: "Eine kleine Nachricht: Anrede, Neuigkeit, Plan, Gruß." },
        { typ: "frei", frage: "Was ist besser: in der Stadt oder auf dem Land wohnen? Begründe deine Meinung.", muster: ["По-мо́ему, лу́чше жить в го́роде. Во-пе́рвых, там есть рабо́та, во-вторы́х, всё ря́дом. Зато́ в дере́вне ти́ше."], pruefliste: ["по-мо́ему / я счита́ю", "во-пе́рвых, во-вторы́х", "зато́"], erklaerung: "Meinung, Gründe, Gegenargument." },
        { typ: "frei", frage: "Dein Onkel hat gesagt: „Я прие́ду в пя́тницу. Встре́тьте меня́ на вокза́ле!“ Erzähl es deiner Mutter.", muster: ["Дя́дя сказа́л, что прие́дет в пя́тницу, и что́бы мы встре́тили его́ на вокза́ле."], pruefliste: ["Zeit bleibt: прие́дет", "что́бы + -л-Form"], erklaerung: "Indirekte Rede mit Aussage und Bitte." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 15,
    aufgaben: [
      { typ: "luecken", frage: "„Ich rufe Oma an und danke ihr für das Geschenk.“", text: "Я звоню́ {1} и благодарю́ её {2} пода́рок.", luecken: [["ба́бушке"], ["за"]], erklaerung: "звони́ть + Dativ, благодари́ть за + Akkusativ." },
      { typ: "luecken", frage: "„Man sagt, dass der Laden schon geschlossen ist.“", text: "{1}, что магази́н уже́ {2}.", luecken: [["Говоря́т"], ["закры́т"]], erklaerung: "man = говоря́т; Kurzform закры́т." },
      { typ: "input", satz: "Он сказа́л, что ___ за́втра.", frage: "Er sagte: „Я позвоню́ за́втра.“", antworten: ["позвони́т"], erklaerung: "Zeit bleibt: Zukunft." },
      { typ: "input", satz: "Не ___ ! Э́то секре́т.", frage: "„Erzähl es nicht! Das ist ein Geheimnis.“ (расска́зывать / рассказа́ть)", antworten: ["расска́зывай"], erklaerung: "Verbot: imperfektiv." }
    ]
  },
  wiederholung: [
    { lektion: "35", typ: "input", satz: "За́втра я ___ письмо́.", frage: "„Morgen schreibe ich den Brief (fertig).“", antworten: ["напишу́"], erklaerung: "Perfektive Zukunft." },
    { lektion: "33", typ: "input", satz: "Е́сли бы у меня́ бы́ло вре́мя, я ___ к тебе́.", frage: "„Wenn ich Zeit hätte, würde ich zu dir kommen.“ (прийти́, Mann)", antworten: ["пришёл бы", "бы пришёл"], erklaerung: "е́сли бы … + -л-Form + бы." },
    { lektion: "29", typ: "input", satz: "Я горжу́сь ___ сы́ном.", frage: "„Ich bin stolz auf meinen Sohn.“ (мой)", antworten: ["мои́м"], erklaerung: "Instrumental: мои́м." },
    { lektion: "D6b", typ: "input", satz: "Щас!", frage: "Übersetze ins Deutsche.", antworten: ["Gleich", "Sofort", "Gleich!", "Moment"], erklaerung: "щас = сейча́с." }
  ]
});
