// Lektion 50 (Modul 5, C1): Textarbeit, Zeitungsartikel. Ergänzung ohne Wortblock. Text und Personen erfunden.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "50",
  einleitung:
    "<p>Ab C1 sind die Texte länger und die Fragen stehen teilweise auf Russisch, wie in einer Klausur. Lies den Artikel Absatz für Absatz. Die Übersetzung ist nur zur Kontrolle da.</p>",
  abschnitte: [
    {
      titel: "Text, Absatz 1 und 2",
      erklaerung: [
        {
          typ: "lesetext", titel: "Три поколе́ния под одно́й кры́шей", absatz: 1,
          saetze: [
            ["В Узбекиста́не до сих пор мно́гие се́мьи живу́т вме́сте: ба́бушки и де́душки, роди́тели и де́ти.", "In Usbekistan leben bis heute viele Familien zusammen: Großeltern, Eltern und Kinder."],
            ["Обы́чно мла́дший сын остаётся в роди́тельском до́ме и забо́тится о роди́телях в ста́рости.", "Üblicherweise bleibt der jüngste Sohn im Elternhaus und kümmert sich im Alter um die Eltern."],
            ["Для европе́йца тако́й о́браз жи́зни ка́жется необы́чным, а для мно́гих узбе́ков он соверше́нно есте́ственен.", "Für einen Europäer wirkt eine solche Lebensweise ungewöhnlich, für viele Usbeken ist sie dagegen völlig natürlich."]
          ],
          woerter: { "пор": "до сих пор = bis heute", "мла́дший": "jüngster", "забо́тится": "kümmert sich", "ста́рости": "Alter", "жи́зни": "о́браз жи́зни = Lebensweise", "есте́ственен": "natürlich" }
        },
        {
          typ: "lesetext", titel: "Три поколе́ния под одно́й кры́шей", absatz: 2,
          saetze: [
            ["Семья́ Рахи́мовых из Самарка́нда – типи́чный приме́р.", "Die Familie Rachimow aus Samarkand ist ein typisches Beispiel."],
            ["В их до́ме живу́т семь челове́к, и у ка́ждого есть свои́ обя́занности.", "In ihrem Haus leben sieben Menschen, und jeder hat seine Pflichten."],
            ["Ба́бушка гото́вит и расска́зывает вну́кам ска́зки, де́душка уха́живает за са́дом, роди́тели рабо́тают, а де́ти помога́ют по хозя́йству.", "Die Großmutter kocht und erzählt den Enkeln Märchen, der Großvater pflegt den Garten, die Eltern arbeiten, und die Kinder helfen im Haushalt."],
            ["«Когда́ я прихожу́ с рабо́ты, у́жин уже́ гото́в, а де́ти сде́лали уро́ки с де́душкой», – улыба́ется мать семе́йства Ди́льноза.", "„Wenn ich von der Arbeit komme, ist das Abendessen schon fertig, und die Kinder haben mit dem Großvater die Hausaufgaben gemacht“, sagt die Mutter der Familie, Dilnoza, lächelnd."]
          ],
          woerter: { "типи́чный": "typisch", "обя́занности": "Pflichten", "уха́живает": "pflegt", "хозя́йству": "Haushalt", "семе́йства": "Familie (gehoben)" }
        }
      ],
      aufgaben: [
        { typ: "mc", frage: "Кто обы́чно остаётся в роди́тельском до́ме?", optionen: ["мла́дший сын", "ста́рший сын", "мла́дшая дочь"], richtig: 0, erklaerung: "Обы́чно мла́дший сын остаётся в роди́тельском до́ме." },
        { typ: "mc", frage: "Richtig, falsch oder steht nicht im Text? „Für viele Usbeken ist das Zusammenleben ganz natürlich.“", optionen: ["richtig", "falsch", "steht nicht im Text"], richtig: 0, erklaerung: "для мно́гих узбе́ков он соверше́нно есте́ственен." },
        { typ: "mc", frage: "Richtig, falsch oder steht nicht im Text? „Die Familie Rachimow besitzt ein Restaurant.“", optionen: ["richtig", "falsch", "steht nicht im Text"], richtig: 2, erklaerung: "Über den Beruf der Familie steht nichts im Text." },
        { typ: "input", frage: "Wie viele Menschen leben im Haus der Familie Rachimow? (Zahl)", antworten: ["7", "sieben"], erklaerung: "живу́т семь челове́к." },
        { typ: "raster", frage: "Wer macht was? (Russisch, wie im Text)", kopf: ["Aufgabe", "Wer?"], zeilen: [["kocht und erzählt Märchen", ["ба́бушка"]], ["pflegt den Garten", ["де́душка"]], ["helfen im Haushalt", ["де́ти"]]], erklaerung: "Jeder hat seine обя́занности." },
        { typ: "input", frage: "Finde im Text das Wort für „Lebensweise“ (zwei Wörter).", antworten: ["о́браз жи́зни"], erklaerung: "тако́й о́браз жи́зни = eine solche Lebensweise." },
        { typ: "mc", frage: "Что зна́чит „уха́живать за са́дом“?", optionen: ["den Garten pflegen", "den Garten verlassen", "hinter dem Garten wohnen"], richtig: 0, erklaerung: "уха́живать за + Instrumental = sich kümmern um, pflegen." }
      ]
    },
    {
      titel: "Text, Absatz 3 bis 5",
      erklaerung: [
        {
          typ: "lesetext", titel: "Три поколе́ния под одно́й кры́шей", absatz: 3,
          saetze: [
            ["Одна́ко жизнь под одно́й кры́шей не всегда́ прохо́дит без конфли́ктов.", "Das Leben unter einem Dach verläuft jedoch nicht immer ohne Konflikte."],
            ["Молоды́е хотя́т са́ми реша́ть, как воспи́тывать дете́й и на что тра́тить де́ньги, а ста́ршие привы́кли, что после́днее сло́во за ни́ми.", "Die Jungen wollen selbst entscheiden, wie sie die Kinder erziehen und wofür sie Geld ausgeben, die Älteren sind es dagegen gewohnt, das letzte Wort zu haben."],
            ["«Иногда́ хо́чется закры́ть дверь и побы́ть одно́й», – признаётся Ди́льноза.", "„Manchmal möchte man die Tür zumachen und allein sein“, gesteht Dilnoza."]
          ],
          woerter: { "конфли́ктов": "Konflikte", "воспи́тывать": "erziehen", "тра́тить": "ausgeben", "привы́кли": "sind gewohnt", "после́днее": "после́днее сло́во за ни́ми = sie haben das letzte Wort", "побы́ть": "побы́ть одно́й = eine Weile allein sein", "признаётся": "gesteht" }
        },
        {
          typ: "lesetext", titel: "Три поколе́ния под одно́й кры́шей", absatz: 4,
          saetze: [
            ["В после́дние го́ды всё бо́льше молоды́х пар переезжа́ет в отде́льные кварти́ры, осо́бенно в Ташке́нте.", "In den letzten Jahren ziehen immer mehr junge Paare in eigene Wohnungen, besonders in Taschkent."],
            ["Социо́логи объясня́ют э́то ро́стом городо́в и тем, что же́нщины всё ча́ще рабо́тают.", "Soziologen erklären das mit dem Wachstum der Städte und damit, dass Frauen immer öfter arbeiten."],
            ["Тем не ме́нее связь ме́жду поколе́ниями не исчеза́ет: да́же живя́ отде́льно, де́ти навеща́ют роди́телей почти́ ка́ждые выходны́е.", "Dennoch verschwindet die Verbindung zwischen den Generationen nicht: Selbst wenn sie getrennt wohnen, besuchen die Kinder ihre Eltern fast jedes Wochenende."]
          ],
          woerter: { "отде́льные": "eigene, getrennte", "Социо́логи": "Soziologen", "ро́стом": "Wachstum (Instrumental)", "ме́нее": "Тем не ме́нее = dennoch", "связь": "Verbindung", "исчеза́ет": "verschwindet", "живя́": "wohnend", "навеща́ют": "besuchen" }
        },
        {
          typ: "lesetext", titel: "Три поколе́ния под одно́й кры́шей", absatz: 5,
          saetze: [
            ["Мо́жет быть, и́менно в э́том и состои́т секре́т узбе́кской семьи́: она́ меня́ется, но не распада́ется.", "Vielleicht liegt genau darin das Geheimnis der usbekischen Familie: Sie verändert sich, aber sie zerfällt nicht."],
            ["А в до́ме Рахи́мовых по-пре́жнему ка́ждый ве́чер за одни́м столо́м собира́ются три поколе́ния.", "Und im Haus der Rachimows versammeln sich nach wie vor jeden Abend drei Generationen an einem Tisch."]
          ],
          woerter: { "и́менно": "genau", "состои́т": "besteht", "меня́ется": "verändert sich", "распада́ется": "zerfällt", "по-пре́жнему": "nach wie vor" }
        }
      ],
      aufgaben: [
        { typ: "mc", frage: "Почему́ быва́ют конфли́кты?", optionen: ["Молоды́е хотя́т реша́ть са́ми, а ста́ршие привы́кли к после́днему сло́ву.", "В до́ме сли́шком ма́ло ме́ста.", "Де́ти не хотя́т помога́ть по хозя́йству."], richtig: 0, erklaerung: "Молоды́е хотя́т са́ми реша́ть … а ста́ршие привы́кли, что после́днее сло́во за ни́ми." },
        { typ: "mc", frage: "Richtig, falsch oder steht nicht im Text? „Junge Paare, die getrennt wohnen, sehen ihre Eltern kaum noch.“", optionen: ["richtig", "falsch", "steht nicht im Text"], richtig: 1, erklaerung: "де́ти навеща́ют роди́телей почти́ ка́ждые выходны́е." },
        { typ: "input", frage: "Nenne einen Grund, den die Soziologen für den Wandel angeben. (deutsch)", antworten: ["das Wachstum der Städte", "Wachstum der Städte", "die Städte wachsen", "Frauen arbeiten immer öfter", "dass Frauen immer öfter arbeiten", "Frauen arbeiten häufiger", "mehr Frauen arbeiten"], erklaerung: "ро́стом городо́в и тем, что же́нщины всё ча́ще рабо́тают." },
        { typ: "input", frage: "Finde im Text das Wort für „dennoch“ (drei Wörter).", antworten: ["тем не ме́нее"], erklaerung: "тем не ме́нее = dennoch, trotzdem (gehoben)." },
        { typ: "input", satz: "… да́же живя́ отде́льно, де́ти навеща́ют роди́телей …", frage: "Was bedeutet да́же живя́ отде́льно?", antworten: ["selbst wenn sie getrennt wohnen", "auch wenn sie getrennt wohnen", "sogar wenn sie getrennt leben", "selbst wenn sie getrennt leben", "auch wenn sie getrennt leben", "obwohl sie getrennt wohnen", "selbst wenn sie allein wohnen"], erklaerung: "живя́ = Adverbialpartizip (gleichzeitig) von жить." },
        { typ: "mc", frage: "Что зна́чит „она́ меня́ется, но не распада́ется“?", optionen: ["Die Familie verändert sich, zerfällt aber nicht.", "Die Familie zieht um, aber nicht weit weg.", "Die Familie streitet, versöhnt sich aber."], richtig: 0, erklaerung: "распада́ться = zerfallen." },
        { typ: "luecken", frage: "„… versammeln sich nach wie vor jeden Abend drei Generationen.“", text: "{1} ка́ждый ве́чер за одни́м столо́м собира́ются три {2}.", luecken: [["по-пре́жнему"], ["поколе́ния"]], erklaerung: "по-пре́жнему = nach wie vor; три + Genitiv Einzahl: поколе́ния." }
      ]
    },
    {
      titel: "Den ganzen Text verstehen",
      erklaerung: [
        { typ: "text", html: "<p>Fragen zum Aufbau und zur Absicht des Artikels. Blättere bei Bedarf nach oben.</p>" }
      ],
      merke: ["Gehobene Signalwörter im Artikel: одна́ко, тем не ме́нее, и́менно, по-пре́жнему. Sie zeigen, wo die Argumentation die Richtung wechselt."],
      aufgaben: [
        { typ: "raster", frage: "Ordne die Überschriften zu: Welcher Absatz? (Zahl)", kopf: ["Überschrift", "Absatz"], zeilen: [["Ein typisches Beispiel", ["2"]], ["Streit unter einem Dach", ["3"]], ["Der Wandel in den Städten", ["4"]], ["Das Geheimnis der Familie", ["5"]]], erklaerung: "Absatz 1 ist die Einleitung." },
        { typ: "mc", frage: "Как а́втор отно́сится к те́ме?", optionen: ["Он опи́сывает плю́сы и ми́нусы и в це́лом отно́сится с симпа́тией.", "Он кри́тикует тако́й о́браз жи́зни.", "Ему́ всё равно́."], richtig: 0, erklaerung: "Er zeigt Konflikte, endet aber positiv: меня́ется, но не распада́ется." },
        { typ: "mc", frage: "Wozu dient das Zitat von Dilnoza in Absatz 3?", optionen: ["Es zeigt die Schattenseite aus persönlicher Sicht.", "Es beweist, dass die Familie zerfällt.", "Es erklärt die Meinung der Soziologen."], richtig: 0, erklaerung: "Zitate machen einen Artikel lebendig und persönlich." },
        { typ: "luecken", frage: "Ergänze die Zusammenfassung.", text: "В Узбекиста́не мно́гие се́мьи живу́т {1}. Э́то удо́бно, но иногда́ возника́ют {2}. Молоды́е па́ры всё ча́ще живу́т {3}, но связь ме́жду поколе́ниями не {4}.", luecken: [["вме́сте"], ["конфли́кты"], ["отде́льно"], ["исчеза́ет"]], erklaerung: "Kern: Zusammenleben, Konflikte, Wandel, Verbindung bleibt." },
        { typ: "mc", frage: "Welcher Satz fasst den Text am besten zusammen?", optionen: ["Die usbekische Großfamilie wandelt sich, bleibt aber eng verbunden.", "Junge Usbeken wollen nichts mehr mit ihren Eltern zu tun haben.", "In Samarkand leben alle Familien zu siebt."], richtig: 0, erklaerung: "меня́ется, но не распада́ется." }
      ]
    },
    {
      titel: "Zusammenfassen und Stellung nehmen",
      erklaerung: [
        { typ: "text", html: "<p>Auf C1 gehört zur Textarbeit eine eigene Stellungnahme: Meinung, Begründung, Gegenargument, Schluss.</p>" },
        {
          typ: "tabelle",
          kopf: ["Baustein", "Russisch"],
          zeilen: [
            ["Meinung", "Я счита́ю, что … / По-мо́ему, …"],
            ["Begründung", "Во-пе́рвых, … Во-вторы́х, …"],
            ["Gegenargument", "С друго́й стороны́, … / Коне́чно, …, но …"],
            ["Schluss", "Таки́м о́бразом, … / В ито́ге …"]
          ]
        }
      ],
      aufgaben: [
        { typ: "frei", frage: "Fasse den Artikel in drei bis vier Sätzen auf Russisch zusammen.", muster: ["В статье́ расска́зывается о том, что в Узбекиста́не мно́гие се́мьи живу́т вме́сте, три поколе́ния под одно́й кры́шей. На приме́ре семьи́ Рахи́мовых а́втор пока́зывает плю́сы тако́й жи́зни, но и конфли́кты ме́жду молоды́ми и ста́ршими. В города́х молоды́е па́ры всё ча́ще живу́т отде́льно, одна́ко связь с роди́телями сохраня́ется."], pruefliste: ["В статье́ расска́зывается о том, что …", "Beispiel, Konflikt, Wandel", "keine eigene Meinung"], erklaerung: "Einleitungsformel: В статье́ расска́зывается о том, что …" },
        { typ: "frei", frage: "Nimm Stellung: Würdest du gern mit drei Generationen unter einem Dach leben? (4 bis 5 Sätze mit den Bausteinen)", muster: ["Я счита́ю, что жить вме́сте с роди́телями удо́бно. Во-пе́рвых, ба́бушка и де́душка мо́гут помога́ть с детьми́. Во-вторы́х, ста́ршие не чу́вствуют себя́ одино́кими. С друго́й стороны́, ка́ждой семье́ ну́жно своё простра́нство. Таки́м о́бразом, лу́чше всего́ жить ря́дом, но в ра́зных кварти́рах."], pruefliste: ["Я счита́ю, что …", "Во-пе́рвых / Во-вторы́х", "С друго́й стороны́", "Таки́м о́бразом"], erklaerung: "Aufbau: Meinung, Gründe, Gegenargument, Schluss." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 15,
    aufgaben: [
      { typ: "input", frage: "Was bedeutet по-пре́жнему? (deutsch)", antworten: ["nach wie vor", "wie früher", "immer noch", "weiterhin"], erklaerung: "по-пре́жнему = nach wie vor." },
      { typ: "mc", frage: "„sich um die Eltern kümmern“", optionen: ["забо́титься о роди́телях", "забо́титься роди́телям", "забо́титься за роди́телей"], richtig: 0, erklaerung: "забо́титься о + Präpositiv." },
      { typ: "input", satz: "В статье́ расска́зывается о том, что …", frage: "Übersetze den Satzanfang ins Deutsche.", antworten: ["Im Artikel wird erzählt, dass", "In dem Artikel wird erzählt, dass", "Im Artikel geht es darum, dass", "Der Artikel erzählt, dass", "Im Artikel wird berichtet, dass"], erklaerung: "Feste Formel für Zusammenfassungen." },
      { typ: "luecken", frage: "„Erstens …, zweitens …, andererseits …“", text: "Во-{1} …, во-{2} …, с друго́й {3} …", luecken: [["пе́рвых"], ["вторы́х"], ["стороны́"]], erklaerung: "Bausteine für die Stellungnahme." }
    ]
  },
  wiederholung: [
    { lektion: "49", typ: "input", frage: "Was bedeutet всё ча́ще? (deutsch)", antworten: ["immer öfter", "immer häufiger"], erklaerung: "всё + Komparativ." },
    { lektion: "43", typ: "input", frage: "Bilde das Adverbialpartizip (gleichzeitig) von жить.", antworten: ["живя́"], erklaerung: "живу́т → живя́." },
    { lektion: "45", typ: "input", satz: "Он бога́т, ___ несча́стлив.", frage: "„… jedoch unglücklich.“", antworten: ["одна́ко", "но"], erklaerung: "одна́ко = jedoch." }
  ]
});
