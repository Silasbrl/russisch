// Dialog 6: Verabreden und Telefonieren. Titel, Ziel, Niveau und Block stehen in index.js.
// Nur Grammatik aus Lektion 1 bis 23. Wörter: Block 1 bis 29 (neu aus Block 29: встре́ча, свобо́дный, за́втра, позвони́ть, жаль, часы́ …).
// Als feste Wendungen eingeführt: Алло́!, Дава́й встре́тимся, Договори́лись!, До за́втра!, Я тебе́ позвоню́, Мо́жет быть.
// Personen und Namen sind erfunden.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "D6",
  einleitung:
    "<p>Am Telefon gibt es keine Hände und kein Gesicht, nur Worte. Deshalb helfen hier feste Wendungen besonders. " +
    "In diesem Dialog verabredet sich Max mit seinem Cousin Dima und sagt dann einen Termin bei der Tante ab. Du brauchst Wochentage und Uhrzeit aus Lektion 18 und die Modalwörter aus Lektion 22.</p>",
  abschnitte: [
    {
      titel: "Sich verabreden",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["", "Russisch", "Deutsch"],
          zeilen: [
            ["Dima", "Алло́! Макс, приве́т! Э́то Ди́ма.", "Hallo! Max, hi! Hier ist Dima."],
            ["Max", "Приве́т, Ди́ма! Как дела́?", "Hi, Dima! Wie geht's?"],
            ["Dima", "Хорошо́. Ты за́втра свобо́ден?", "Gut. Hast du morgen Zeit?"],
            ["Max", "За́втра нет, я рабо́таю. А в суббо́ту могу́.", "Morgen nicht, ich arbeite. Aber am Samstag kann ich."],
            ["Dima", "Отли́чно! Дава́й встре́тимся в суббо́ту.", "Super! Lass uns am Samstag treffen."],
            ["Max", "В кото́ром часу́?", "Um wie viel Uhr?"],
            ["Dima", "В шесть часо́в, в кафе́ в це́нтре.", "Um sechs, im Café im Zentrum."],
            ["Max", "Договори́лись! До суббо́ты!", "Abgemacht! Bis Samstag!"]
          ]
        },
        {
          typ: "text",
          html: "<p>Am Telefon meldet man sich mit <strong>Алло́!</strong> und sagt <strong>Э́то …</strong> (Hier ist …). " +
            "<strong>Ты свобо́ден?</strong> (Frau: свобо́дна) = Hast du Zeit? wörtlich „Bist du frei?“.</p>" +
            "<p><strong>Дава́й встре́тимся</strong> = Lass uns treffen. <strong>Договори́лись!</strong> = Abgemacht! " +
            "<strong>До</strong> + Genitiv = bis: до суббо́ты, до ве́чера. <strong>До за́втра</strong> ist eine feste Wendung, за́втра ändert sich nicht.</p>"
        }
      ],
      merke: [
        "Алло́! Э́то … = Hallo! Hier ist …",
        "Ты свобо́ден / свобо́дна? = Hast du Zeit?",
        "Дава́й встре́тимся … – Договори́лись!",
        "До суббо́ты! До за́втра! = Bis Samstag! Bis morgen!"
      ],
      links: [{ typ: "lektion", ziel: "18", text: "Siehe auch: Lektion 18 · Uhrzeit und Wochentage" }],
      aufgaben: [
        { typ: "mc", frage: "Wie meldest du dich am Telefon?", optionen: ["Алло́!", "Пока́!", "Всё!"], richtig: 0, erklaerung: "Алло́! = Hallo! (am Telefon)" },
        { typ: "input", satz: "Ле́на, ты за́втра ___ ?", frage: "„Lena, hast du morgen Zeit?“ Schreibe свобо́ден in der richtigen Form.", antworten: ["свобо́дна"], erklaerung: "Frau: свобо́дна (Endung -а)." },
        { typ: "mc", satz: "Дава́й встре́тимся в суббо́ту.", frage: "Was schlägt Dima vor?", optionen: ["Sich am Samstag zu treffen.", "Am Samstag anzurufen.", "Am Samstag zu arbeiten."], richtig: 0, erklaerung: "встре́титься = sich treffen." },
        { typ: "input", satz: "До ___ !", frage: "„Bis heute Abend!“ Schreibe ве́чер in der richtigen Form.", antworten: ["ве́чера"], erklaerung: "до + Genitiv: ве́чер → ве́чера." },
        { typ: "luecken", frage: "Ergänze: „Lass uns am Samstag treffen. – Abgemacht! Bis Samstag!“", text: "Дава́й {1} в суббо́ту. – {2}! До {3}!", luecken: [["встре́тимся"], ["Договори́лись"], ["суббо́ты"]], erklaerung: "Дава́й встре́тимся = Lass uns treffen. Договори́лись! = Abgemacht! до + Genitiv: суббо́ты." },
        { typ: "input", satz: "За́втра я рабо́таю.", frage: "Übersetze ins Deutsche.", antworten: ["Morgen arbeite ich", "Ich arbeite morgen"], erklaerung: "за́втра = morgen." },
        { typ: "input", satz: "В шесть часо́в, в кафе́.", frage: "Übersetze ins Deutsche.", antworten: ["Um sechs Uhr, im Café", "Um sechs Uhr im Café", "Um 6 Uhr im Café", "Um sechs im Café", "Um 6 Uhr, im Café"], erklaerung: "в + Uhrzeit, в + Präpositiv (кафе́ bleibt gleich)." },
        { typ: "reihenfolge", frage: "Bring das Telefonat in die richtige Reihenfolge.", teile: ["Ты за́втра свобо́ден?", "За́втра нет. А в суббо́ту могу́.", "Дава́й встре́тимся в суббо́ту.", "Договори́лись!"], erklaerung: "Frage, Gegenvorschlag, Verabredung, Bestätigung." },
        { typ: "mc", frage: "Fehler finden: Welche Verabschiedung ist falsch?", optionen: ["До суббо́ту!", "До суббо́ты!", "До за́втра!", "До ве́чера!"], richtig: 0, erklaerung: "до + Genitiv: до суббо́ты." }
      ]
    },
    {
      titel: "Absagen und verschieben",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["", "Russisch", "Deutsch"],
          zeilen: [
            ["Max", "Алло́, тётя Гу́ля? Здра́вствуйте, э́то Макс.", "Hallo, Tante Gulja? Guten Tag, hier ist Max."],
            ["Gulja", "Макс! Здра́вствуй! Ты в суббо́ту придёшь?", "Max! Hallo! Kommst du am Samstag?"],
            ["Max", "Извини́те, в суббо́ту я не могу́.", "Entschuldigung, am Samstag kann ich nicht."],
            ["Gulja", "Жаль! А в воскресе́нье?", "Schade! Und am Sonntag?"],
            ["Max", "Мо́жет быть. Я вам за́втра позвоню́.", "Vielleicht. Ich rufe Sie morgen an."],
            ["Gulja", "Хорошо́. Пока́!", "Gut. Tschüss!"]
          ]
        },
        {
          typ: "text",
          html: "<p><strong>Жаль!</strong> = Schade! <strong>Мо́жет быть</strong> = vielleicht. " +
            "<strong>Я вам позвоню́</strong> = Ich rufe Sie an (Zukunft, kommt in Lektion 24). " +
            "Die Tante duzt Max (Здра́вствуй), Max siezt die Tante (Здра́вствуйте, Извини́те, вам).</p>"
        }
      ],
      merke: [
        "Извини́те, я не могу́. = Entschuldigung, ich kann nicht.",
        "Жаль! = Schade! Мо́жет быть = vielleicht.",
        "Я тебе́ / вам позвоню́. = Ich rufe dich / Sie an."
      ],
      aufgaben: [
        { typ: "mc", satz: "Жаль!", frage: "Was bedeutet das?", optionen: ["Schade!", "Toll!", "Wirklich?"], richtig: 0, erklaerung: "жаль = schade." },
        { typ: "mc", frage: "Du willst der Tante absagen (Sie). Was sagst du?", optionen: ["Извини́те, я не могу́.", "Извини́, я не хочу́.", "Договори́лись!"], richtig: 0, erklaerung: "Höflich mit Извини́те und могу́." },
        { typ: "input", satz: "Я ___ за́втра позвоню́.", frage: "„Ich rufe Sie morgen an.“ Welches Pronomen fehlt?", antworten: ["вам"], erklaerung: "позвони́ть + Dativ: вы → вам." },
        { typ: "mc", satz: "Мо́жет быть.", frage: "Was bedeutet das?", optionen: ["Vielleicht.", "Er kann.", "Es geht nicht."], richtig: 0, erklaerung: "Feste Wendung: vielleicht." },
        { typ: "input", satz: "Я тебе́ позвоню́.", frage: "Übersetze ins Deutsche.", antworten: ["Ich rufe dich an", "Ich werde dich anrufen", "Ich ruf dich an"], erklaerung: "позвони́ть + Dativ." },
        { typ: "reihenfolge", frage: "Bilde: „Entschuldigung, am Samstag kann ich nicht.“", teile: ["Извини́те,", "в", "суббо́ту", "я", "не", "могу́."], erklaerung: "в + Akkusativ beim Wochentag." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz am Telefon ist falsch?", optionen: ["Я вас позвоню́.", "Я вам позвоню́.", "Я тебе́ позвоню́.", "Я ма́ме позвоню́."], richtig: 0, erklaerung: "позвони́ть + Dativ: вам." },
        { typ: "frei", frage: "Schlag deinem Cousin vor, am Samstag ins Kino zu gehen.", muster: ["Дава́й пойдём в кино́ в суббо́ту!", "Пойдём в суббо́ту в кино́?"], pruefliste: ["Дава́й … / Пойдём …", "в суббо́ту"], erklaerung: "Vorschlag mit дава́й oder пойдём." },
        { typ: "frei", frage: "Sag ab und schlag einen anderen Tag vor.", muster: ["Извини́, в суббо́ту я не могу́. Мо́жет быть, в воскресе́нье?"], pruefliste: ["Извини́", "не могу́"], erklaerung: "Absagen: entschuldigen, Grund oder Alternative." }
      ]
    }
  ],
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Dima fragt: „Ты в пя́тницу свобо́ден?“ Du hast am Freitag Zeit. Was antwortest du?", optionen: ["Да, могу́. В кото́ром часу́?", "Жаль, я не могу́.", "Договори́лись, до за́втра!"], richtig: 0, erklaerung: "Zusagen und nach der Uhrzeit fragen." },
      { typ: "input", satz: "Дава́й встре́тимся за́втра в семь.", frage: "Übersetze ins Deutsche.", antworten: ["Lass uns morgen um sieben treffen", "Treffen wir uns morgen um sieben", "Lass uns uns morgen um sieben treffen", "Lass uns morgen um 7 treffen", "Treffen wir uns morgen um 7"], erklaerung: "Дава́й встре́тимся = Lass uns treffen." }
    ]
  },
  wiederholung: [
    { lektion: "23", typ: "mc", satz: "Я ___ звоню́.", frage: "„Ich rufe dich an.“ Was passt?", optionen: ["тебе́", "тебя́", "тобо́й", "ты"], richtig: 0, erklaerung: "звони́ть + Dativ: тебе́." },
    { lektion: "22", typ: "mc", satz: "Я не ___ .", frage: "„Ich kann nicht.“ Welche Form passt?", optionen: ["могу́", "мо́жу", "мочу́", "мо́гу"], richtig: 0, erklaerung: "я могу́ (mit г)." },
    { lektion: "18", typ: "mc", satz: "___ вто́рник", frage: "„am Dienstag“: Was passt?", optionen: ["во", "в", "на"], richtig: 0, erklaerung: "Vor вт- sagt man во." },
    { lektion: "21", typ: "mc", satz: "Мы с ма́мой гото́вим.", frage: "Was bedeutet das?", optionen: ["Mama und ich kochen.", "Wir kochen für Mama.", "Wir kochen Mamas Essen."], richtig: 0, erklaerung: "Мы с … = … und ich." }
  ]
});
