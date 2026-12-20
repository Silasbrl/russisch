// Dialog 4: Einkaufen. Titel, Ziel, Niveau und Block stehen in index.js.
// Nur Grammatik aus Lektion 1 bis 17 (vor allem Mengen aus Lektion 16). Wörter: Block 1 bis 21
// (neu aus Block 21: цена́, сто́ить, плати́ть, до́рого, дешёвый, продаве́ц, база́р, су́мка, паке́т, огуре́ц, помидо́р, виногра́д, арбу́з, ды́ня, неуже́ли).
// Als feste Wendungen eingeführt: Что вы хоти́те?, Вот, пожа́луйста, ты́сяча/ты́сячи/ты́сяч (Preise in Sum), Всё, Ско́лько с меня́?
// Personen, Namen und Preise sind erfunden.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "D4",
  einleitung:
    "<p>Auf dem Markt (база́р) kommst du mit dem Genitiv aus Lektion 16 weit: ein Kilo Tomaten, zwei Melonen, eine Tüte. " +
    "In diesem Dialog kaufst du ein, fragst nach dem Preis und handelst ein bisschen. Bezahlt wird in Sum (сум), der Währung Usbekistans. Die Preise sind erfunden, große Zahlen kommen in Lektion 18.</p>",
  abschnitte: [
    {
      titel: "Auf dem Basar",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Max kauft mit Lena auf dem Basar ein. Der Verkäufer (продаве́ц) siezt die beiden.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["", "Russisch", "Deutsch"],
          zeilen: [
            ["Verkäufer", "Здра́вствуйте! Что вы хоти́те?", "Guten Tag! Was möchten Sie?"],
            ["Max", "Килогра́мм помидо́ров, пожа́луйста.", "Ein Kilo Tomaten, bitte."],
            ["Verkäufer", "Вот, пожа́луйста. Ещё что́-нибудь?", "Bitte schön. Sonst noch etwas?"],
            ["Max", "Да, две ды́ни. Ско́лько сто́ит арбу́з?", "Ja, zwei Melonen. Was kostet die Wassermelone?"],
            ["Verkäufer", "Пятна́дцать ты́сяч.", "Fünfzehntausend (Sum)."],
            ["Lena", "Неуже́ли? Э́то до́рого!", "Wirklich? Das ist teuer!"],
            ["Verkäufer", "Ну хорошо́, двена́дцать.", "Na gut, zwölftausend."],
            ["Max", "Хорошо́, беру́. Ско́лько с меня́?", "Gut, ich nehme sie. Was bekommen Sie von mir?"]
          ]
        },
        {
          typ: "text",
          html: "<p><strong>Ско́лько с меня́?</strong> ist die übliche Frage beim Bezahlen (wörtlich „Wie viel von mir?“). " +
            "<strong>Ещё что́-нибудь?</strong> = Sonst noch etwas? Die Antwort, wenn man fertig ist: <strong>Всё, спаси́бо.</strong> (Das ist alles, danke.)</p>" +
            "<p>In Usbekistan zahlt man in Sum (сум). Die Preise gehen schnell in die Tausende, darum nennt man meist nur die Tausender: пятна́дцать ты́сяч = 15 000 Sum. " +
            "ты́сяча (tausend) zählt wie in Lektion 16: одна́ ты́сяча, две ты́сячи, пять ты́сяч.</p>"
        }
      ],
      merke: [
        "Ско́лько сто́ит …? = Was kostet …?",
        "Ско́лько с меня́? = Was bekommen Sie (von mir)?",
        "Всё, спаси́бо. = Das ist alles, danke."
      ],
      links: [{ typ: "lektion", ziel: "16", text: "Siehe auch: Lektion 16 · Mengen und Zahlen" }],
      aufgaben: [
        { typ: "input", satz: "Килогра́мм ___ , пожа́луйста.", frage: "„Ein Kilo Tomaten, bitte.“ Schreibe die Form von помидо́р.", antworten: ["помидо́ров"], erklaerung: "Mengenwort + Genitiv Mehrzahl, männlich + ов: помидо́ров." },
        { typ: "input", satz: "Две ___ .", frage: "„Zwei Melonen.“ Schreibe die Form von ды́ня.", antworten: ["ды́ни"], erklaerung: "2–4: Genitiv Einzahl, -я → -и: ды́ни." },
        { typ: "mc", satz: "Ско́лько сто́ит арбу́з?", frage: "Was fragt Max?", optionen: ["Was kostet die Wassermelone?", "Wie viele Melonen gibt es?", "Ist die Melone frisch?"], richtig: 0, erklaerung: "сто́ить = kosten." },
        { typ: "raster", frage: "Ergänze die Formen von ты́сяча nach der Zahl.", kopf: ["Zahl", "ты́сяча"], zeilen: [["1", "одна́ ты́сяча"], ["2", ["ты́сячи", "две ты́сячи"]], ["5", ["ты́сяч", "пять ты́сяч"]], ["15", ["ты́сяч", "пятна́дцать ты́сяч"]]], erklaerung: "2–4: Genitiv Einzahl (ты́сячи), 5–20: Genitiv Mehrzahl, -а fällt weg (ты́сяч)." },
        { typ: "mc", frage: "Du bist fertig mit dem Einkauf. Was sagst du?", optionen: ["Всё, спаси́бо.", "Ещё что́-нибудь?", "Э́то до́рого!"], richtig: 0, erklaerung: "Всё = Das ist alles." },
        { typ: "mc", satz: "Неуже́ли? Э́то до́рого!", frage: "Was meint Lena?", optionen: ["Wirklich? Das ist teuer!", "Toll, das ist billig!", "Wo ist das?"], richtig: 0, erklaerung: "неуже́ли = wirklich?, до́рого = teuer." },
        { typ: "input", satz: "Ско́лько с меня́?", frage: "Was bedeutet das? (auf Deutsch)", antworten: ["Was bekommen Sie", "Was bekommen Sie von mir", "Wie viel macht das", "Was macht das", "Wie viel schulde ich", "Was kostet das"], erklaerung: "Feste Wendung beim Bezahlen." },
        { typ: "reihenfolge", frage: "Bilde: „Was kostet die Wassermelone?“", teile: ["Ско́лько", "сто́ит", "арбу́з?"], erklaerung: "Ско́лько сто́ит + Ding in der Grundform." },
        { typ: "reihenfolge", frage: "Bring den Anfang des Einkaufs in die richtige Reihenfolge.", teile: ["Здра́вствуйте! Что вы хоти́те?", "Килогра́мм помидо́ров, пожа́луйста.", "Вот, пожа́луйста. Ещё что́-нибудь?"], erklaerung: "Frage, Wunsch, Übergabe mit Nachfrage." }
      ]
    },
    {
      titel: "Teuer, billig, bezahlen",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Э́то до́рого.", "Das ist teuer."],
            ["Э́то дёшево.", "Das ist billig."],
            ["дешёвый виногра́д", "billige Weintrauben"],
            ["Кака́я цена́?", "Wie ist der Preis?"],
            ["Мо́жно паке́т?", "Kann ich eine Tüte haben?"],
            ["Я плачу́.", "Ich bezahle."]
          ]
        },
        {
          typ: "text",
          html: "<p><strong>Мо́жно …?</strong> heißt „Darf ich / kann ich … haben?“, ein sehr praktisches Wort. " +
            "плати́ть (zahlen) ist ein и-Verb mit т → ч in der я-Form: я плачу́, ты пла́тишь (wie ви́деть → ви́жу).</p>" +
            "<p>Auf Märkten in Usbekistan wird oft gehandelt. Ein freundliches Неуже́ли так до́рого? (Wirklich so teuer?) gehört dazu.</p>"
        }
      ],
      merke: [
        "до́рого = teuer, дёшево = billig.",
        "Мо́жно …? = Kann ich … haben?",
        "плати́ть: я плачу́, ты пла́тишь."
      ],
      aufgaben: [
        { typ: "mc", wort: "дёшево", frage: "Was bedeutet das?", optionen: ["billig", "teuer", "frisch", "lecker"], richtig: 0, erklaerung: "дёшево = billig, до́рого = teuer." },
        { typ: "raster", frage: "Ergänze die Formen von плати́ть (zahlen).", kopf: ["Person", "плати́ть"], zeilen: [["я", ["плачу́"]], ["ты", ["пла́тишь"]], ["он", ["пла́тит"]]], erklaerung: "и-Verb, т → ч nur in der я-Form: плачу́, пла́тишь, пла́тит." },
        { typ: "mc", satz: "___ паке́т?", frage: "„Kann ich eine Tüte haben?“ Was passt?", optionen: ["Мо́жно", "Ско́лько", "Где"], richtig: 0, erklaerung: "Мо́жно …? = Darf ich / Kann ich … haben?" },
        { typ: "input", satz: "___ виногра́д", frage: "„billige Weintrauben“: Schreibe die Form von дешёвый.", antworten: ["дешёвый"], erklaerung: "виногра́д ist männlich (Einzahl): дешёвый." },
        { typ: "input", satz: "Э́то до́рого.", frage: "Übersetze ins Deutsche.", antworten: ["Das ist teuer", "Das ist zu teuer", "Es ist teuer"], erklaerung: "до́рого = teuer." },
        { typ: "input", satz: "Мо́жно паке́т?", frage: "Übersetze ins Deutsche.", antworten: ["Kann ich eine Tüte haben", "Darf ich eine Tüte haben", "Eine Tüte bitte", "Kann ich eine Tüte bekommen", "Haben Sie eine Tüte"], erklaerung: "Мо́жно …? = Kann ich … haben?" },
        { typ: "reihenfolge", frage: "Bilde: „Das ist alles, danke.“", teile: ["Всё,", "спаси́бо."], erklaerung: "Всё = alles." },
        { typ: "mc", frage: "Fehler finden: Was ist falsch?", optionen: ["пять ты́сячи", "две ты́сячи", "пять ты́сяч", "одна́ ты́сяча"], richtig: 0, erklaerung: "Ab 5: Genitiv Mehrzahl, пять ты́сяч." },
        { typ: "frei", frage: "Frag auf dem Basar nach dem Preis der Äpfel und sag, dass es zu teuer ist.", muster: ["Ско́лько сто́ят я́блоки? Э́то сли́шком до́рого."], pruefliste: ["Ско́лько сто́ят? (Mehrzahl)", "до́рого"], erklaerung: "сто́ит für eins, сто́ят für mehrere." },
        { typ: "frei", frage: "Kauf ein Kilo Tomaten und frag, ob du mit Karte zahlen kannst.", muster: ["Килогра́мм помидо́ров, пожа́луйста. Мо́жно карто́й?", "Да́йте, пожа́луйста, килогра́мм помидо́ров. Мо́жно заплати́ть карто́й?"], pruefliste: ["Menge + Genitiv Mehrzahl", "Мо́жно …?"], erklaerung: "Nach Mengenangaben steht der Genitiv." }
      ]
    }
  ],
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Du möchtest ein Kilo Gurken. Was sagst du?", optionen: ["Килогра́мм огурцо́в, пожа́луйста.", "Килогра́мм огуре́ц, пожа́луйста.", "Огурцы́ килогра́мм."], richtig: 0, erklaerung: "огуре́ц → огурцо́в (е fällt weg, + ов)." },
      { typ: "input", satz: "Ско́лько сто́ит ды́ня?", frage: "Übersetze ins Deutsche.", antworten: ["Was kostet die Melone", "Wie viel kostet die Melone", "Was kostet eine Melone", "Wie viel kostet eine Melone"], erklaerung: "ды́ня = (Zucker-)Melone." }
    ]
  },
  wiederholung: [
    { lektion: "17", typ: "mc", satz: "Я из ___ .", frage: "„Ich komme aus Moskau.“ Welche Form passt?", optionen: ["Москвы́", "Москве́", "Москву́", "Москва́"], richtig: 0, erklaerung: "из + Genitiv: Москвы́." },
    { lektion: "17", typ: "mc", satz: "Идёт снег.", frage: "Was bedeutet das?", optionen: ["Es schneit.", "Es regnet.", "Die Sonne scheint."], richtig: 0, erklaerung: "снег = Schnee, идёт снег = es schneit." },
    { lektion: "16", typ: "mc", satz: "мно́го ___", frage: "„viele Bücher“: Welche Form passt?", optionen: ["книг", "кни́ги", "кни́гов", "кни́га"], richtig: 0, erklaerung: "-а fällt weg: книг." },
    { lektion: "15", typ: "mc", satz: "Чай без ___ , пожа́луйста.", frage: "„Tee ohne Zucker, bitte.“ Welche Form passt?", optionen: ["са́хара", "са́хар", "са́харе", "са́хару"], richtig: 0, erklaerung: "без + Genitiv: са́хара." }
  ]
});
