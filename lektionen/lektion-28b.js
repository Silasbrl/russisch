// Lektion 28b: Bewegungsverben II (Vorsilben). Ergänzungslektion ohne eigenen Wortblock.
// Titel, Ziel und Niveau stehen in index.js. Grammatik aus Lektion 1 bis 28, Wörter aus Block 1 bis 34.
// Neu eingeführt: при-, у-, в-, вы-, за- mit ходи́ть/идти́ und е́здить/е́хать, к/от + Person, из/с + Genitiv (woher).
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "28b",
  einleitung:
    "<p>Mit einer kleinen Vorsilbe sagt ein Bewegungsverb genauer, wohin es geht: ankommen, weggehen, hereinkommen, vorbeischauen. " +
    "Genau diese Verben brauchst du bei jedem Besuch: <i>Wann kommst du?</i> – <i>Komm herein!</i> – <i>Wir sind schon weg.</i></p>",
  abschnitte: [
    {
      titel: "Ankommen und weggehen: при- und у-",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Aus ходи́ть / идти́ wird mit Vorsilbe ein Aspektpaar: <strong>приходи́ть</strong> (imperfektiv, immer wieder) und <strong>прийти́</strong> (perfektiv, einmal, Ergebnis). " +
            "Das Gleiche mit dem Fahrzeug: <strong>приезжа́ть / прие́хать</strong>. Die perfektive Form hat kein Präsens, ihre Formen bedeuten Zukunft: я приду́ = ich werde kommen.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["", "kommen (zu Fuß)", "weggehen", "ankommen (Fahrzeug)", "wegfahren"],
          zeilen: [
            ["imperfektiv", "приход<b>и́ть</b>", "уход<b>и́ть</b>", "приезж<b>а́ть</b>", "уезж<b>а́ть</b>"],
            ["perfektiv", "при<b>йти́</b>", "у<b>йти́</b>", "прие́<b>хать</b>", "уе́<b>хать</b>"],
            ["я (Zukunft)", "прид<b>у́</b>", "уйд<b>у́</b>", "прие́д<b>у</b>", "уе́д<b>у</b>"],
            ["ты (Zukunft)", "прид<b>ёшь</b>", "уйд<b>ёшь</b>", "прие́д<b>ешь</b>", "уе́д<b>ешь</b>"],
            ["он, она́ (Zukunft)", "прид<b>ёт</b>", "уйд<b>ёт</b>", "прие́д<b>ет</b>", "уе́д<b>ет</b>"],
            ["они́ (Zukunft)", "прид<b>у́т</b>", "уйд<b>у́т</b>", "прие́д<b>ут</b>", "уе́д<b>ут</b>"],
            ["Vergangenheit (er / sie / Plural)", "пришё<b>л</b> / пришл<b>а́</b> / пришл<b>и́</b>", "ушё<b>л</b> / ушл<b>а́</b> / ушл<b>и́</b>", "прие́ха<b>л</b> / прие́хал<b>а</b> / прие́хал<b>и</b>", "уе́ха<b>л</b> / уе́хал<b>а</b> / уе́хал<b>и</b>"]
          ]
        },
        {
          typ: "text",
          html: "<p>Die Vergangenheit von прийти́ und уйти́ ist unregelmäßig wie bei идти́ (шёл): <strong>пришёл, пришла́, пришли́</strong>, <strong>ушёл, ушла́, ушли́</strong>. " +
            "<strong>Па́па ушёл.</strong> heißt: Papa ist weg (er ist gegangen und noch nicht zurück).</p>"
        }
      ],
      merke: [
        "при- = an, her: прийти́ (kommen), прие́хать (ankommen).",
        "у- = weg: уйти́ (weggehen), уе́хать (wegfahren).",
        "я приду́ = ich komme (Zukunft), он пришёл / она́ пришла́ = er / sie ist gekommen."
      ],
      links: [{ typ: "lektion", ziel: "28", text: "Grundlagen: Lektion 28 · Bewegungsverben" }],
      aufgaben: [
        { typ: "raster", frage: "Ergänze die Zukunft von прийти́ (kommen).", kopf: ["", "прийти́"], zeilen: [["я", ["приду́"]], ["ты", ["придёшь"]], ["мы", ["придём"]], ["они́", ["приду́т"]]], erklaerung: "прийти́ geht wie идти́: иду́ → приду́, идёшь → придёшь." },
        { typ: "input", satz: "Когда́ ты ___ ?", frage: "„Wann kommst du?“ (zu Fuß, einmal) Ergänze.", antworten: ["придёшь"], erklaerung: "Einmal, in der Zukunft: perfektiv придёшь." },
        { typ: "luecken", frage: "„Papa ist weggegangen, Mama ist gekommen.“ Ergänze die Vergangenheit.", text: "Па́па {1}, а ма́ма {2}.", luecken: [["ушёл"], ["пришла́"]], erklaerung: "уйти́ → ушёл (er), прийти́ → пришла́ (sie)." },
        { typ: "mc", satz: "Ба́бушка ___ из Ташке́нта в суббо́ту.", frage: "„Oma kommt am Samstag aus Taschkent an.“ (mit dem Flugzeug oder Zug) Was passt?", optionen: ["прие́дет", "придёт", "уе́дет"], richtig: 0, erklaerung: "Aus einer anderen Stadt mit Fahrzeug: прие́хать → прие́дет." },
        { typ: "mc", satz: "Мой брат ча́сто ___ к нам.", frage: "„Mein Bruder kommt oft zu uns.“ Was passt?", optionen: ["прихо́дит", "придёт", "пришёл"], richtig: 0, erklaerung: "Oft, immer wieder: imperfektiv прихо́дит." },
        { typ: "input", satz: "Го́сти уже́ ушли́.", frage: "Übersetze ins Deutsche.", antworten: ["Die Gäste sind schon gegangen", "Die Gäste sind schon weg", "Die Gäste sind bereits gegangen", "Die Gäste sind schon weggegangen"], erklaerung: "уйти́ → ушли́ (Plural). го́сти = Gäste." },
        { typ: "input", satz: "За́втра мы ___ в Самарка́нд.", frage: "„Morgen fahren wir nach Samarkand (weg).“ Ergänze die Form von уе́хать.", antworten: ["уе́дем"], erklaerung: "уе́хать: я уе́ду, мы уе́дем." },
        { typ: "reihenfolge", frage: "Bilde: „Sie ist gestern angekommen.“ (mit dem Fahrzeug)", teile: ["Она́", "прие́хала", "вчера́."], alternativ: [["Она́", "вчера́", "прие́хала."], ["Вчера́", "она́", "прие́хала."]], erklaerung: "прие́хать → прие́хала (sie)." }
      ]
    },
    {
      titel: "Herein, hinaus, vorbei: в-, вы-, за-",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Vorsilbe", "imperfektiv / perfektiv", "Deutsch", "Vergangenheit (er)"],
          zeilen: [
            ["в- (hinein)", "<b>в</b>ходи́ть / <b>в</b>ойти́", "hereinkommen, eintreten", "<b>в</b>ошёл"],
            ["вы- (hinaus)", "<b>вы</b>ходи́ть / <b>вы́</b>йти", "hinausgehen, aussteigen", "<b>вы́</b>шел"],
            ["за- (kurz hin)", "<b>за</b>ходи́ть / <b>за</b>йти́", "vorbeischauen, kurz reingehen", "<b>за</b>шёл"]
          ]
        },
        {
          typ: "text",
          html: "<p>Bei <strong>вы́йти</strong> liegt die Betonung immer auf вы́: вы́йду, вы́йдешь, вы́шел, вы́шла. " +
            "Für Einladungen nimmt man den <strong>imperfektiven Imperativ</strong>, er klingt freundlich: " +
            "<strong>Входи́(те)!</strong> (Komm herein!), <strong>Заходи́(те)!</strong> (Schau vorbei! / Komm rein!), <strong>Приходи́(те) к нам!</strong> (Komm zu uns!).</p>"
        }
      ],
      merke: [
        "в- = hinein: войти́. вы- = hinaus: вы́йти (Betonung auf вы́).",
        "за- = kurz vorbeischauen: зайти́ к дру́гу, в магази́н.",
        "Einladen: Заходи́! Входи́! Приходи́ к нам! (imperfektiv)"
      ],
      aufgaben: [
        { typ: "input", frage: "Die Tante steht vor der Tür. Bitte sie herein (вы). Ein Wort.", antworten: ["Входи́те", "Заходи́те", "Проходи́те"], erklaerung: "Einladung mit imperfektivem Imperativ: Входи́те! / Заходи́те!" },
        { typ: "mc", satz: "Он ___ из до́ма в семь часо́в.", frage: "„Er ist um sieben aus dem Haus gegangen.“ Was passt?", optionen: ["вы́шел", "вошёл", "пришёл"], richtig: 0, erklaerung: "вы- = hinaus: вы́йти → вы́шел." },
        { typ: "input", satz: "По доро́ге я ___ в магази́н.", frage: "„Unterwegs bin ich kurz in den Laden gegangen.“ (ich = Mann) Ergänze.", antworten: ["зашёл"], erklaerung: "Kurz hinein, auf dem Weg: зайти́ → зашёл." },
        { typ: "luecken", frage: "„Wir steigen hier aus.“ und „Sie ist ins Zimmer gekommen.“", text: "Мы {1} здесь. – Она́ {2} в ко́мнату.", luecken: [["выхо́дим", "вы́йдем"], ["вошла́"]], erklaerung: "выходи́ть → выхо́дим (gerade jetzt) oder вы́йдем (gleich). войти́ → вошла́." },
        { typ: "mc", frage: "Welcher Satz ist eine freundliche Einladung?", optionen: ["Заходи́ к нам ве́чером!", "Ты зашёл к нам ве́чером.", "Он вы́шел ве́чером."], richtig: 0, erklaerung: "Einladungen mit imperfektivem Imperativ: Заходи́!" },
        { typ: "reihenfolge", frage: "Bilde: „Komm morgen zu uns!“", teile: ["Приходи́", "к", "нам", "за́втра!"], alternativ: [["Приходи́", "за́втра", "к", "нам!"], ["За́втра", "приходи́", "к", "нам!"]], erklaerung: "Einladung: Приходи́! к нам = zu uns." }
      ]
    },
    {
      titel: "Woher und zu wem: из, с, от, к",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["wohin? (Akkusativ / Dativ)", "woher? (Genitiv)", "Beispiel"],
          zeilen: [
            ["в шко́лу", "<b>из</b> шко́л<b>ы</b>", "Сын пришёл из шко́лы."],
            ["на рабо́ту", "<b>с</b> рабо́т<b>ы</b>", "Па́па пришёл с рабо́ты."],
            ["к ба́бушке (Person)", "<b>от</b> ба́бушк<b>и</b>", "Мы прие́хали от ба́бушки."]
          ]
        },
        {
          typ: "text",
          html: "<p>Die Gegenstücke passen genau zusammen: <strong>в → из</strong>, <strong>на → с</strong>, und bei Personen <strong>к</strong> (+ Dativ) → <strong>от</strong> (+ Genitiv). " +
            "Nach из, с und от steht immer der Genitiv.</p>"
        }
      ],
      merke: [
        "в → из, на → с, к (Person) → от, danach Genitiv.",
        "Па́па пришёл с рабо́ты. Сын пришёл из шко́лы."
      ],
      aufgaben: [
        { typ: "mc", satz: "Ма́ма пришла́ ___ рабо́ты.", frage: "„Mama ist von der Arbeit gekommen.“ Was passt?", optionen: ["с", "из", "от"], richtig: 0, erklaerung: "на рабо́ту → с рабо́ты." },
        { typ: "input", satz: "Де́ти пришли́ из ___ .", frage: "„Die Kinder sind aus der Schule gekommen.“ Ergänze шко́ла.", antworten: ["шко́лы"], erklaerung: "из + Genitiv: шко́ла → шко́лы." },
        { typ: "luecken", frage: "„Ich fahre zu Oma.“ und „Ich komme von Oma.“", text: "Я е́ду {1} ба́бушке. – Я е́ду {2} ба́бушки.", luecken: [["к"], ["от"]], erklaerung: "Zu einer Person: к + Dativ. Von einer Person: от + Genitiv." },
        { typ: "mc", satz: "Мы прие́хали ___ Москвы́.", frage: "„Wir sind aus Moskau angekommen.“ Was passt?", optionen: ["из", "с", "от"], richtig: 0, erklaerung: "в Москву́ → из Москвы́." },
        { typ: "input", satz: "Когда́ па́па придёт с рабо́ты?", frage: "Übersetze ins Deutsche.", antworten: ["Wann kommt Papa von der Arbeit", "Wann kommt Papa von der Arbeit nach Hause", "Wann kommt Papa von der Arbeit zurück", "Wann wird Papa von der Arbeit kommen"], erklaerung: "придёт = kommt (Zukunft), с рабо́ты = von der Arbeit." }
      ]
    },
    {
      titel: "Tragen, bringen, fahren: нести́, вести́, везти́",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Wie идти́ / ходи́ть gibt es Bewegungsverben mit „etwas oder jemanden dabei“, wieder als Paar: eine Richtung jetzt gegen regelmäßig / hin und zurück.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["eine Richtung, jetzt", "regelmäßig", "Bedeutung"],
          zeilen: [
            ["нести́ (несу́, несёшь; нёс, несла́)", "носи́ть (ношу́, но́сишь)", "tragen (zu Fuß)"],
            ["вести́ (веду́, ведёшь; вёл, вела́)", "води́ть (вожу́, во́дишь)", "führen, bringen (jemanden zu Fuß)"],
            ["везти́ (везу́, везёшь; вёз, везла́)", "вози́ть (вожу́, во́зишь)", "fahren, bringen (mit dem Fahrzeug)"]
          ]
        },
        {
          typ: "text",
          html: "<p>Я несу́ су́мку. Ма́ма ведёт сы́на в шко́лу. Па́па везёт нас в аэропо́рт. Mit при- heißt es „mitbringen“: <strong>Принеси́ хлеб!</strong> (Bring Brot mit!) <strong>Я привёз пода́рки.</strong> (Ich habe Geschenke mitgebracht, mit dem Fahrzeug.)</p>"
        }
      ],
      merke: [
        "нести́ / носи́ть = tragen, вести́ / води́ть = führen (Person), везти́ / вози́ть = fahren (Fahrzeug).",
        "Принеси́ хлеб! = Bring Brot mit! Я привёз пода́рки. = Ich habe Geschenke mitgebracht."
      ],
      aufgaben: [
        { typ: "mc", frage: "„Papa fährt uns (gerade) zum Flughafen.“", optionen: ["Па́па везёт нас в аэропо́рт.", "Па́па ведёт нас в аэропо́рт.", "Па́па несёт нас в аэропо́рт."], richtig: 0, erklaerung: "Mit dem Auto: везти́." },
        { typ: "input", satz: "Я ___ су́мку.", frage: "„Ich trage (gerade) die Tasche.“ Setze нести́ ein.", antworten: ["несу́"], erklaerung: "нести́ → я несу́." },
        { typ: "input", satz: "Ма́ма ___ сы́на в шко́лу.", frage: "„Mama bringt den Sohn (gerade, zu Fuß) zur Schule.“ Setze вести́ ein.", antworten: ["ведёт"], erklaerung: "Person zu Fuß: вести́ → ведёт." },
        { typ: "input", frage: "„Bring Brot mit!“ (ты, принести́) Schreib es auf Russisch.", antworten: ["Принеси́ хлеб"], erklaerung: "принести́ → Imperativ принеси́." },
        { typ: "input", satz: "Я привёз пода́рки из Ташке́нта.", frage: "Übersetze ins Deutsche.", antworten: ["Ich habe Geschenke aus Taschkent mitgebracht", "Ich brachte Geschenke aus Taschkent mit"], erklaerung: "привезти́ = mitbringen (mit dem Fahrzeug)." }
      ]
    }
  ],
  festigung: {
    runde: 10,
    aufgaben: [
      { typ: "raster", frage: "Ergänze die Vergangenheit.", kopf: ["", "er", "sie"], zeilen: [["прийти́", ["пришёл"], ["пришла́"]], ["уйти́", ["ушёл"], ["ушла́"]], ["вы́йти", ["вы́шел"], ["вы́шла"]]], erklaerung: "Wie идти́ (шёл, шла): пришёл, ушёл, вы́шел." },
      { typ: "mc", satz: "Ты ___ к нам в воскресе́нье?", frage: "„Kommst du am Sonntag zu uns?“ Was passt?", optionen: ["придёшь", "прихо́дишь", "пришёл"], richtig: 0, erklaerung: "Einmal, Zukunft: perfektiv придёшь." },
      { typ: "input", satz: "Ба́бушка ___ домо́й.", frage: "„Oma ist nach Hause gefahren (weg).“ Ergänze die Vergangenheit von уе́хать.", antworten: ["уе́хала"], erklaerung: "уе́хать → уе́хала (sie)." },
      { typ: "luecken", frage: "„Schau morgen vorbei!“ und „Er kommt von der Arbeit.“", text: "{1} за́втра! – Он идёт {2} рабо́ты.", luecken: [["Заходи́", "Заходи́те"], ["с"]], erklaerung: "Einladung: Заходи́! на рабо́ту → с рабо́ты." },
      { typ: "mc", frage: "Fehler finden: Welcher Satz ist falsch?", optionen: ["Он пришёл из рабо́ты.", "Он пришёл с рабо́ты.", "Она́ пришла́ из шко́лы.", "Мы прие́хали от ба́бушки."], richtig: 0, erklaerung: "на рабо́ту → с рабо́ты, nicht из." },
      { typ: "input", satz: "Па́па уже́ ушёл.", frage: "Übersetze ins Deutsche.", antworten: ["Papa ist schon gegangen", "Papa ist schon weg", "Papa ist schon weggegangen", "Papa ist bereits gegangen", "Papa ist bereits weg"], erklaerung: "уйти́ → ушёл: weg und noch nicht zurück." },
      { typ: "reihenfolge", frage: "Bilde: „Wann fährst du weg?“", teile: ["Когда́", "ты", "уе́дешь?"], erklaerung: "уе́хать: ты уе́дешь." },
      { typ: "mc", satz: "Я ___ из маши́ны.", frage: "„Ich steige aus dem Auto aus.“ (gerade jetzt) Was passt?", optionen: ["выхожу́", "вхожу́", "прихожу́"], richtig: 0, erklaerung: "вы- = hinaus, gerade jetzt: imperfektiv выхожу́." }
    ]
  },
  wiederholung: [
    { lektion: "28", typ: "mc", satz: "Сейча́с я ___ в магази́н.", frage: "„Ich gehe gerade in den Laden.“ Was passt?", optionen: ["иду́", "хожу́"], richtig: 0, erklaerung: "Jetzt unterwegs, eine Richtung: иду́." },
    { lektion: "27", typ: "input", wort: "звони́ть", frage: "Bilde den Imperativ für ты.", antworten: ["звони́"], erklaerung: "они́ звоня́т → звони́." },
    { lektion: "25", typ: "mc", frage: "Welches Verb ist perfektiv?", optionen: ["прочита́ть", "чита́ть", "писа́ть"], richtig: 0, erklaerung: "Mit Vorsilbe про-: прочита́ть ist perfektiv." },
    { lektion: "20", typ: "input", satz: "Я иду́ к ___ .", frage: "„Ich gehe zu Mama.“ Ergänze ма́ма im Dativ.", antworten: ["ма́ме"], erklaerung: "к + Dativ: ма́ма → ма́ме." }
  ]
});
