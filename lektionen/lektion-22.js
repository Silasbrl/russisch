// Lektion 22: Modalwörter (хоте́ть, мочь, ну́жно). Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 27 (мо́жно, нельзя́, ну́жно, на́до, до́лжен, уме́ть, хоте́ться, ва́жно, спеши́ть, обща́ться …) und früher.
// Neu eingeführt: alle Formen von хоте́ть/мочь, мне на́до + Infinitiv, мне ну́жен / нужна́ als Muster.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "22",
  einleitung:
    "<p>Wollen, können, müssen, dürfen: Mit diesen Wörtern kannst du fast jeden Wunsch und jede Bitte ausdrücken. " +
    "Nach allen steht wie im Deutschen ein Verb in der <strong>Grundform</strong> (Infinitiv): Я хочу́ <em>спать</em>. " +
    "Einige funktionieren wie мне нра́вится, mit <strong>Dativ</strong>: <strong>Мне</strong> на́до рабо́тать.</p>",
  abschnitte: [
    {
      titel: "хоте́ть und мочь",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["", "хоте́ть (wollen)", "мочь (können)"],
          zeilen: [
            ["я", "хоч<b>у́</b>", "мог<b>у́</b>"],
            ["ты", "хо́ч<b>ешь</b>", "мо́ж<b>ешь</b>"],
            ["он, она́", "хо́ч<b>ет</b>", "мо́ж<b>ет</b>"],
            ["мы", "хот<b>и́м</b>", "мо́ж<b>ем</b>"],
            ["вы", "хот<b>и́те</b>", "мо́ж<b>ете</b>"],
            ["они́", "хот<b>я́т</b>", "мо́г<b>ут</b>"],
            ["Vergangenheit", "хоте́<b>л</b>, хоте́<b>ла</b>", "мог, мог<b>ла́</b>"]
          ]
        },
        {
          typ: "text",
          html: "<p>хоте́ть ist gemischt: Einzahl wie die е-Gruppe (хо́чешь), Mehrzahl wie die и-Gruppe (хоти́м). " +
            "Bei мочь wechselt г und ж: могу́, мо́жешь … мо́гут.</p>" +
            "<p>Höfliche Bitte: <strong>Вы мо́жете …?</strong> (Können Sie …?) oder weicher <strong>Я хоте́л бы …</strong> (Ich hätte gern …, Frau: хоте́ла бы).</p>"
        }
      ],
      merke: [
        "хочу́, хо́чешь, хо́чет – хоти́м, хоти́те, хотя́т.",
        "могу́, мо́жешь … мо́гут.",
        "Вы мо́жете …? = Können Sie …?"
      ],
      links: [{ typ: "lektion", ziel: "8", text: "Siehe auch: Lektion 8 · и-Konjugation" }],
      aufgaben: [
        { typ: "raster", frage: "Ergänze die fehlenden Formen.", kopf: ["", "хоте́ть", "мочь"], zeilen: [["мы", ["хоти́м"], "мо́жем"], ["они́", ["хотя́т"], ["мо́гут"]]], erklaerung: "хоте́ть: Mehrzahl wie die и-Gruppe (хоти́м, хотя́т). мочь: я und они́ mit г (могу́, мо́гут)." },
        { typ: "input", satz: "Я не ___ .", frage: "„Ich kann nicht.“ Ergänze мочь.", antworten: ["могу́"], erklaerung: "я могу́ (mit г)." },
        { typ: "input", satz: "Вы ___ говори́ть ме́дленно?", frage: "„Können Sie langsam sprechen?“ Ergänze мочь.", antworten: ["мо́жете"], erklaerung: "вы мо́жете (mit ж). ме́дленно = langsam (neu)." },
        { typ: "input", satz: "Я хочу́ спать.", frage: "Übersetze ins Deutsche.", antworten: ["Ich will schlafen", "Ich möchte schlafen", "Ich bin müde"], erklaerung: "хоте́ть + Infinitiv." },
        { typ: "input", satz: "Ты мо́жешь мне помо́чь?", frage: "Übersetze ins Deutsche.", antworten: ["Kannst du mir helfen"], erklaerung: "помо́чь = helfen (einmal), мне = mir." },
        { typ: "reihenfolge", frage: "Bilde: „Wir wollen Russisch sprechen.“", teile: ["Мы", "хоти́м", "говори́ть", "по-ру́сски."], erklaerung: "хоте́ть + Infinitiv." },
        { typ: "mc", frage: "Fehler finden: Welche Form von хоте́ть ist falsch?", optionen: ["мы хо́чем", "я хочу́", "ты хо́чешь", "они́ хотя́т"], richtig: 0, erklaerung: "Mehrzahl: мы хоти́м." }
      ]
    },
    {
      titel: "мочь oder уме́ть?",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Wort", "Bedeutung", "Beispiel"],
          zeilen: [
            ["мочь", "können (Möglichkeit, Zeit, Erlaubnis)", "Сего́дня я не могу́ прийти́."],
            ["уме́ть", "können (gelernt haben)", "Я уме́ю пла́вать."]
          ]
        },
        {
          typ: "text",
          html: "<p>уме́ть ist regelmäßig: уме́ю, уме́ешь, уме́ет … уме́ют. Man nimmt es für Fähigkeiten: schwimmen, kochen, Auto fahren. " +
            "Bei Sprachen sagt man einfach <strong>Я говорю́ по-ру́сски</strong> (Ich kann Russisch).</p>"
        }
      ],
      merke: [
        "мочь = können, weil es möglich ist.",
        "уме́ть = können, weil man es gelernt hat.",
        "Я говорю́ по-ру́сски = Ich kann Russisch."
      ],
      aufgaben: [
        { typ: "input", satz: "Мой брат ___ пла́вать.", frage: "„Mein Bruder kann schwimmen.“ (gelernt) Ergänze мочь oder уме́ть in der richtigen Form.", antworten: ["уме́ет"], erklaerung: "Fähigkeit: уме́ть, он уме́ет." },
        { typ: "mc", satz: "Извини́, сего́дня я не ___ .", frage: "„Entschuldige, heute kann ich nicht.“ Was passt?", optionen: ["могу́", "уме́ю", "хочу́"], richtig: 0, erklaerung: "Keine Zeit: мочь." },
        { typ: "input", satz: "Ты ___ гото́вить плов?", frage: "„Kannst du Plov kochen?“ (Weißt du, wie?) Ergänze мочь oder уме́ть in der richtigen Form.", antworten: ["уме́ешь"], erklaerung: "Fähigkeit: уме́ть, ты уме́ешь." },
        { typ: "input", satz: "Я не уме́ю пла́вать.", frage: "Übersetze ins Deutsche.", antworten: ["Ich kann nicht schwimmen"], erklaerung: "уме́ть = gelernt haben." },
        { typ: "reihenfolge", frage: "Bilde: „Oma kann gut kochen.“", teile: ["Ба́бушка", "хорошо́", "уме́ет", "гото́вить."], erklaerung: "Fähigkeit: уме́ть. Auch „Ба́бушка уме́ет хорошо́ гото́вить.“ ist möglich." }
      ]
    },
    {
      titel: "на́до, ну́жно, до́лжен",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Мне на́до рабо́тать.", "Ich muss arbeiten."],
            ["Тебе́ ну́жно спать.", "Du musst schlafen."],
            ["Ма́ме на́до отдыха́ть.", "Mama muss sich ausruhen."],
            ["Я до́лжен позвони́ть.", "Ich (Mann) muss anrufen."],
            ["Она́ должн<b>а́</b> рабо́тать.", "Sie muss arbeiten."],
            ["Мы должн<b>ы́</b> спеши́ть.", "Wir müssen uns beeilen."]
          ]
        },
        {
          typ: "text",
          html: "<p><strong>на́до</strong> und <strong>ну́жно</strong> bedeuten dasselbe und stehen mit <strong>Dativ</strong>: Мне на́до … (wörtlich „mir ist nötig“). " +
            "Vergangenheit: Мне на́до бы́ло рабо́тать.</p>" +
            "<p><strong>до́лжен</strong> ist eine Kurzform wie рад und richtet sich nach dem Geschlecht: до́лжен, должна́, должно́, должны́. " +
            "Es klingt etwas stärker, nach Pflicht.</p>"
        }
      ],
      merke: [
        "Мне на́до / ну́жно + Infinitiv = Ich muss …",
        "до́лжен, должна́, должны́ + Infinitiv.",
        "Vergangenheit: Мне на́до бы́ло …"
      ],
      links: [{ typ: "detail", ziel: "nuzhen", text: "Ausführlich erklärt: мне ну́жен = ich brauche" }],
      aufgaben: [
        { typ: "mc", satz: "___ на́до рабо́тать.", frage: "„Ich muss arbeiten.“ Was passt?", optionen: ["Мне", "Я", "Меня́"], richtig: 0, erklaerung: "на́до + Dativ: мне." },
        { typ: "input", satz: "___ ну́жно отдыха́ть.", frage: "„Papa muss sich ausruhen.“ Ergänze па́па in der richtigen Form.", antworten: ["Па́пе"], erklaerung: "ну́жно + Dativ: па́пе." },
        { typ: "raster", frage: "„… muss arbeiten.“ Ergänze до́лжен in der richtigen Form.", kopf: ["Wer?", "muss", ""], zeilen: [["Макс", ["до́лжен"], "рабо́тать."], ["Ле́на", ["должна́"], "рабо́тать."], ["Мы", ["должны́"], "рабо́тать."]], erklaerung: "до́лжен richtet sich nach dem Geschlecht: до́лжен (Mann), должна́ (Frau), должны́ (Mehrzahl)." },
        { typ: "input", satz: "Вчера́ мне на́до ___ рабо́тать.", frage: "„Gestern musste ich arbeiten.“ Ergänze быть in der Vergangenheit.", antworten: ["бы́ло"], erklaerung: "Nach на́до immer бы́ло." },
        { typ: "input", satz: "Тебе́ ну́жно спать.", frage: "Übersetze ins Deutsche.", antworten: ["Du musst schlafen", "Du solltest schlafen"], erklaerung: "тебе́ ну́жно = du musst." },
        { typ: "input", satz: "Я до́лжен позвони́ть ма́ме.", frage: "Übersetze ins Deutsche.", antworten: ["Ich muss Mama anrufen", "Ich muss meine Mutter anrufen", "Ich muss die Mutter anrufen", "Ich muss meine Mama anrufen"], erklaerung: "позвони́ть + Dativ." },
        { typ: "reihenfolge", frage: "Bilde: „Wir müssen Oma helfen.“", teile: ["Нам", "на́до", "помо́чь", "ба́бушке."], erklaerung: "нам (Dativ) на́до + Infinitiv + Dativ. Einmal konkret helfen: помо́чь." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz mit на́до ist falsch?", optionen: ["Я на́до рабо́тать.", "Мне на́до рабо́тать.", "Ему́ на́до рабо́тать.", "Нам на́до рабо́тать."], richtig: 0, erklaerung: "на́до steht mit Dativ: мне." }
      ]
    },
    {
      titel: "мо́жно, нельзя́, мне хо́чется",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Мо́жно?", "Darf ich? / Geht das?"],
            ["Здесь мо́жно сесть?", "Darf man sich hier setzen?"],
            ["Здесь нельзя́ спать.", "Hier darf man nicht schlafen."],
            ["Тебе́ нельзя́ пить.", "Du darfst nicht trinken."],
            ["Мне хо́чется спать.", "Ich bin müde (wörtlich: mir ist nach Schlafen)."],
            ["Мне не хо́чется рабо́тать.", "Ich habe keine Lust zu arbeiten."]
          ]
        },
        {
          typ: "text",
          html: "<p><strong>мо́жно</strong> = man darf / es ist möglich, <strong>нельзя́</strong> = man darf nicht / es geht nicht. Wer es darf, steht im Dativ: Тебе́ нельзя́.</p>" +
            "<p><strong>Мне хо́чется</strong> ist weicher als я хочу́: „mir ist danach, ich hätte Lust“.</p>"
        }
      ],
      merke: [
        "мо́жно = darf man, нельзя́ = darf man nicht.",
        "Тебе́ нельзя́ … (Dativ).",
        "Мне хо́чется … = Ich hätte Lust …"
      ],
      aufgaben: [
        { typ: "mc", frage: "Du willst fragen, ob du hereinkommen darfst. Was sagst du?", optionen: ["Мо́жно?", "Нельзя́?", "На́до?"], richtig: 0, erklaerung: "Мо́жно? = Darf ich?" },
        { typ: "input", satz: "Здесь ___ спать.", frage: "„Hier darf man nicht schlafen.“ Ergänze das fehlende Wort.", antworten: ["нельзя́"], erklaerung: "нельзя́ = darf man nicht." },
        { typ: "input", satz: "___ нельзя́ пить.", frage: "„Du darfst nicht trinken.“ Ergänze das Pronomen.", antworten: ["Тебе́"], erklaerung: "нельзя́ + Dativ: тебе́." },
        { typ: "mc", satz: "Мне не хо́чется рабо́тать.", frage: "Was bedeutet das?", optionen: ["Ich habe keine Lust zu arbeiten.", "Ich darf nicht arbeiten.", "Ich kann nicht arbeiten."], richtig: 0, erklaerung: "хо́чется = Lust haben." },
        { typ: "input", satz: "Здесь мо́жно сесть?", frage: "Übersetze ins Deutsche.", antworten: ["Darf man sich hier setzen", "Kann man sich hier setzen", "Darf ich mich hier setzen", "Kann ich mich hier setzen", "Ist hier frei"], erklaerung: "мо́жно = darf man, сесть = sich setzen." },
        { typ: "reihenfolge", frage: "Bilde: „Mama darf keinen Zucker essen.“", teile: ["Ма́ме", "нельзя́", "есть", "са́хар."], erklaerung: "Dativ + нельзя́ + Infinitiv." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz mit нельзя́ ist falsch?", optionen: ["Ты нельзя́ пить.", "Тебе́ нельзя́ пить.", "Здесь нельзя́ спать.", "Ему́ нельзя́ рабо́тать."], richtig: 0, erklaerung: "нельзя́ + Dativ: тебе́." }
      ]
    },
    {
      titel: "Мне не́чего де́лать: nichts zu tun, niemand da",
      erklaerung: [
        {
          typ: "text",
          html: "<p><strong>не́чего, не́кого, не́где, не́когда</strong> + Infinitiv heißt: Es gibt nichts / niemanden / keinen Ort / keine Zeit, um etwas zu tun. Wer betroffen ist, steht im <strong>Dativ</strong>. Die Betonung liegt immer auf <strong>не́</strong>.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Мне не́чего де́лать.", "Ich habe nichts zu tun."],
            ["Ему́ не́кому звони́ть.", "Er hat niemanden, den er anrufen kann."],
            ["Нам не́где жить.", "Wir haben keinen Ort zum Wohnen."],
            ["Мне не́когда.", "Ich habe keine Zeit."],
            ["Ба́бушке не́ с кем говори́ть.", "Oma hat niemanden zum Reden. (Präposition in der Mitte)"]
          ]
        },
        {
          typ: "text",
          html: "<p>Nicht verwechseln: <strong>Я ничего́ не де́лаю.</strong> (Ich tue nichts.) – <strong>Мне не́чего де́лать.</strong> (Ich habe nichts zu tun.) Bei не́чего gibt es kein zweites не.</p>"
        }
      ],
      merke: [
        "Dativ + не́чего / не́кого / не́где / не́когда + Infinitiv: Мне не́чего де́лать.",
        "Мне не́когда. = Ich habe keine Zeit.",
        "Я ничего́ не де́лаю (ich tue nichts) – Мне не́чего де́лать (ich habe nichts zu tun)."
      ],
      aufgaben: [
        { typ: "input", satz: "Мне ___ де́лать.", frage: "„Ich habe nichts zu tun.“ Ergänze.", antworten: ["не́чего"], erklaerung: "не́чего + Infinitiv, Person im Dativ." },
        { typ: "mc", frage: "„Ich habe keine Zeit.“ (kurz)", optionen: ["Мне не́когда.", "Я не́когда.", "Мне никогда́."], richtig: 0, erklaerung: "Мне не́когда. никогда́ heißt „nie“." },
        { typ: "input", satz: "Ему́ не́кому звони́ть.", frage: "Übersetze ins Deutsche.", antworten: ["Er hat niemanden, den er anrufen kann", "Er hat niemanden zum Anrufen", "Er kann niemanden anrufen", "Es gibt niemanden, den er anrufen kann"], erklaerung: "не́кому (Dativ, weil звони́ть + Dativ)." },
        { typ: "input", satz: "Ба́бушке не́ с кем говори́ть.", frage: "Übersetze ins Deutsche.", antworten: ["Oma hat niemanden zum Reden", "Oma hat niemanden, mit dem sie reden kann", "Oma hat niemanden, mit dem sie sprechen kann", "Oma hat niemanden zum Sprechen", "Großmutter hat niemanden zum Reden"], erklaerung: "не́ с кем = mit niemandem." },
        { typ: "mc", wort: "не́чего", frage: "Fehler finden: Welcher Satz ist falsch?", optionen: ["Я не́чего не де́лаю.", "Мне не́чего де́лать.", "Я ничего́ не де́лаю."], richtig: 0, erklaerung: "Entweder Я ничего́ не де́лаю oder Мне не́чего де́лать." }
      ]
    }
  ],
  details: {
    nuzhen: {
      titel: "мне ну́жен = ich brauche",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Mit einem Ding statt einem Verb heißt es „ich brauche“. Dann richtet sich ну́жен nach dem Geschlecht des Dings:</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Мне ну́жен врач.", "Ich brauche einen Arzt."],
            ["Мне нужн<b>а́</b> су́мка.", "Ich brauche eine Tasche."],
            ["Мне ну́жн<b>о</b> молоко́.", "Ich brauche Milch."],
            ["Мне нужн<b>ы́</b> де́ньги.", "Ich brauche Geld."]
          ]
        },
        {
          typ: "text",
          html: "<p>Das Ding steht in der Grundform, die Person im Dativ, wie bei мне нра́вится.</p>"
        }
      ],
      merke: ["ну́жен (m), нужна́ (w), ну́жно (s), нужны́ (Mz)."]
    }
  },
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Welche Reihe ist richtig?", optionen: ["я могу́, мне на́до, мне мо́жно", "мне могу́, я на́до, я мо́жно", "меня́ могу́, мне на́до, я мо́жно"], richtig: 0, erklaerung: "мочь mit я, на́до und мо́жно mit Dativ." },
      { typ: "input", satz: "Вы мо́жете мне помо́чь?", frage: "Übersetze ins Deutsche.", antworten: ["Können Sie mir helfen", "Könnt ihr mir helfen"], erklaerung: "вы мо́жете = Sie können." }
    ]
  },
  wiederholung: [
    { lektion: "21", typ: "mc", satz: "Я говорю́ с ___ .", frage: "„Ich spreche mit ihm.“ Was passt?", optionen: ["ним", "им", "его́", "ему́"], richtig: 0, erklaerung: "Nach с: ним (mit н)." },
    { lektion: "20", typ: "mc", satz: "Ты ___ ма́ме цветы́?", frage: "„Schenkst du Mama Blumen?“ Welche Form passt?", optionen: ["да́ришь", "дари́шь", "дарю́", "да́рит"], richtig: 0, erklaerung: "дари́ть: ты да́ришь (Betonung springt nach vorn)." },
    { lektion: "D5", typ: "mc", frage: "Du willst dich verabschieden, weil du gehen musst. Was sagst du?", optionen: ["Мне пора́.", "Я пора́.", "Меня́ пора́."], richtig: 0, erklaerung: "Мне пора́ – Dativ." },
    { lektion: "19", typ: "mc", satz: "Он не ___ .", frage: "„Er konnte nicht.“ Welche Form passt?", optionen: ["мог", "мочл", "могл", "мо́жел"], richtig: 0, erklaerung: "мочь → мог (unregelmäßig)." }
  ]
});
