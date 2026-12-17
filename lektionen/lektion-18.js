// Lektion 18: Zahlen bis 1000, Uhrzeit, Datum. Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 22 (три́дцать … девяно́сто, сто, две́сти, ты́сяча, час, мину́та, полчаса́, понеде́льник … воскресе́нье, неде́ля, ме́сяц, четвёртый …) und früher.
// Neu eingeführt: три́ста … девятьсо́т, часа́/часо́в, в + Wochentag (Akkusativ), Ско́лько сейча́с вре́мени?, В кото́ром часу́?
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "18",
  einleitung:
    "<p>Mit Zahlen bis 1000 kannst du Preise verstehen, mit der Uhrzeit Treffen ausmachen, mit den Wochentagen planen. " +
    "Die Regel „1 – 2 bis 4 – ab 5“ aus Lektion 16 gilt überall weiter, jetzt mit der <strong>letzten Ziffer</strong>.</p>",
  abschnitte: [
    {
      titel: "Zehner und Hunderter",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Zahl", "Russisch", "Zahl", "Russisch"],
          zeilen: [
            ["30", "три́дцать", "100", "сто"],
            ["40", "со́рок", "200", "две́сти"],
            ["50", "пятьдеся́т", "300", "три́ста"],
            ["60", "шестьдеся́т", "400", "четы́реста"],
            ["70", "се́мьдесят", "500", "пятьсо́т"],
            ["80", "во́семьдесят", "600", "шестьсо́т"],
            ["90", "девяно́сто", "700", "семьсо́т"],
            ["", "", "1000", "ты́сяча"]
          ]
        },
        {
          typ: "text",
          html: "<p>Zusammengesetzte Zahlen werden einfach aneinandergereiht, ohne „und“ und von groß nach klein, anders als im Deutschen: " +
            "<strong>со́рок пять</strong> = vierzig-fünf (45), <strong>сто два́дцать три</strong> (123). Unregelmäßig sind со́рок (40) und девяно́сто (90). " +
            "800 heißt восемьсо́т, 900 девятьсо́т.</p>"
        }
      ],
      merke: [
        "Zahlen nacheinander, ohne „und“: со́рок пять = 45.",
        "Achtung: со́рок (40), девяно́сто (90), сто (100), две́сти (200).",
        "пятьдеся́т, пятьсо́т: Betonung am Ende."
      ],
      aufgaben: [
        { typ: "mc", wort: "со́рок", frage: "Welche Zahl ist das?", optionen: ["40", "14", "4", "400"], richtig: 0, erklaerung: "со́рок = 40, unregelmäßig." },
        { typ: "mc", wort: "девяно́сто", frage: "Welche Zahl ist das?", optionen: ["90", "19", "9", "900"], richtig: 0, erklaerung: "девяно́сто = 90." },
        { typ: "input", wort: "500", frage: "Schreibe die Zahl auf Russisch.", antworten: ["пятьсо́т"], erklaerung: "пять + сот = пятьсо́т, Betonung am Ende. 50 wäre пятьдеся́т." },
        { typ: "input", wort: "200", frage: "Schreibe die Zahl auf Russisch.", antworten: ["две́сти"], erklaerung: "200 ist unregelmäßig: две́сти." },
        { typ: "input", wort: "шестьдеся́т", frage: "Welche Zahl ist das? (Ziffern)", antworten: ["60", "sechzig"], erklaerung: "шесть + деся́т = 60." },
        { typ: "input", wort: "со́рок пять", frage: "Welche Zahl ist das? (Ziffern)", antworten: ["45", "fünfundvierzig"], erklaerung: "со́рок (40) + пять (5) = 45." },
        { typ: "input", wort: "сто два́дцать три", frage: "Welche Zahl ist das? (Ziffern)", antworten: ["123", "hundertdreiundzwanzig", "einhundertdreiundzwanzig"], erklaerung: "сто (100) + два́дцать (20) + три (3)." },
        { typ: "reihenfolge", frage: "Bilde die Zahl 75.", teile: ["се́мьдесят", "пять"], erklaerung: "Erst der Zehner, dann die Einer, ohne „und“." },
        { typ: "reihenfolge", frage: "Bilde die Zahl 340.", teile: ["три́ста", "со́рок"], erklaerung: "Erst die Hunderter, dann die Zehner." },
        { typ: "mc", frage: "Fehler finden: Welche Zahl ist falsch geschrieben?", optionen: ["четы́рдесят (40)", "три́дцать (30)", "пятьдеся́т (50)", "девяно́сто (90)"], richtig: 0, erklaerung: "40 heißt со́рок." }
      ]
    },
    {
      titel: "Zahl und Nomen: die letzte Ziffer zählt",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["endet auf …", "Form", "Beispiel"],
          zeilen: [
            ["1 (nicht 11)", "Grundform", "два́дцать оди́н год, со́рок оди́н рубль"],
            ["2, 3, 4 (nicht 12–14)", "Genitiv Einzahl", "два́дцать два го́д<b>а</b>, три рубл<b>я́</b>"],
            ["5–9, 0, 11–19", "Genitiv Mehrzahl", "два́дцать пять лет, сто рубл<b>е́й</b>"]
          ]
        },
        {
          typ: "text",
          html: "<p>Nur die <strong>letzte Ziffer</strong> entscheidet: 21 wie 1, 22 wie 2, 25 wie 5. Ausnahmen sind 11 bis 14, die gehen wie 5. " +
            "Damit kannst du dein Alter sagen: <strong>Мне три́дцать два го́да.</strong> (Ich bin 32.)</p>"
        }
      ],
      merke: [
        "…1: Grundform (два́дцать оди́н год).",
        "…2, 3, 4: Genitiv Einzahl (три́дцать два го́да).",
        "…5–0 und 11–14: Genitiv Mehrzahl (со́рок пять лет)."
      ],
      aufgaben: [
        { typ: "raster", frage: "Ergänze год, го́да oder лет.", kopf: ["Alter", "Zahl", "Jahr(e)"], zeilen: [["21", "два́дцать оди́н", ["год"]], ["33", "три́дцать три", ["го́да"]], ["12", "двена́дцать", ["лет"]], ["44", "со́рок четы́ре", ["го́да"]]], erklaerung: "Die letzte Ziffer zählt: 1 → год, 2–4 → го́да, ab 5 und 11–14 → лет." },
        { typ: "input", satz: "Ба́бушке во́семьдесят ___ .", frage: "„Oma ist 80.“ Ergänze das Wort für „Jahre“.", antworten: ["лет"], erklaerung: "Endet auf 0: лет. ба́бушке ist wie мне eine Dativform (Lektion 20)." },
        { typ: "input", satz: "Э́то сто́ит сто ___ .", frage: "„Das kostet 100 Rubel.“ Ergänze рубль in der richtigen Form.", antworten: ["рубле́й"], erklaerung: "Endet auf 0: Genitiv Mehrzahl рубле́й." },
        { typ: "input", satz: "Мне со́рок оди́н год.", frage: "Übersetze ins Deutsche.", antworten: ["Ich bin 41", "Ich bin 41 Jahre alt", "Ich bin einundvierzig", "Ich bin einundvierzig Jahre alt"], erklaerung: "Endet auf 1: год." },
        { typ: "reihenfolge", frage: "Bilde: „Ich bin 25.“", teile: ["Мне", "два́дцать", "пять", "лет."], erklaerung: "Endet auf 5: лет." },
        { typ: "mc", frage: "Fehler finden: Welche Altersangabe ist falsch?", optionen: ["два́дцать пять го́да", "два́дцать пять лет", "два́дцать два го́да", "два́дцать оди́н год"], richtig: 0, erklaerung: "Endet auf 5: лет." }
      ]
    },
    {
      titel: "Wie spät ist es?",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Ско́лько сейча́с вре́мени?", "Wie spät ist es?"],
            ["Сейча́с час.", "Es ist ein Uhr."],
            ["Сейча́с два час<b>а́</b>.", "Es ist zwei Uhr."],
            ["Сейча́с пять час<b>о́в</b>.", "Es ist fünf Uhr."],
            ["Сейча́с два час<b>а́</b> два́дцать мину́т.", "Es ist 2:20 Uhr."],
            ["В кото́ром часу́?", "Um wie viel Uhr?"],
            ["В три час<b>а́</b>.", "Um drei Uhr."]
          ]
        },
        {
          typ: "text",
          html: "<p>час (Stunde) zählt wie jedes Nomen: час, два часа́, пять часо́в. мину́та genauso: одна́ мину́та, две мину́ты, пять мину́т. " +
            "„Um“ heißt <strong>в</strong>: в семь часо́в (um sieben). Im Alltag zählt man oft bis 24: в двена́дцать, в восемна́дцать часо́в.</p>" +
            "<p><strong>полчаса́</strong> = eine halbe Stunde.</p>"
        }
      ],
      merke: [
        "Ско́лько сейча́с вре́мени? – Сейча́с три часа́.",
        "час – два часа́ – пять часо́в.",
        "um … = в: в семь часо́в."
      ],
      aufgaben: [
        { typ: "input", satz: "Сейча́с три ___ .", frage: "„Es ist drei Uhr.“ Ergänze час in der richtigen Form.", antworten: ["часа́"], erklaerung: "2–4: часа́." },
        { typ: "input", satz: "Сейча́с семь ___ .", frage: "„Es ist sieben Uhr.“ Ergänze час in der richtigen Form.", antworten: ["часо́в"], erklaerung: "Ab 5: часо́в." },
        { typ: "mc", satz: "Обе́д в ___ часа́.", frage: "„Mittagessen um zwei Uhr.“ Was passt?", optionen: ["два", "две", "двух"], richtig: 0, erklaerung: "час ist männlich: два часа́." },
        { typ: "mc", frage: "Wie fragt man nach der Uhrzeit?", optionen: ["Ско́лько сейча́с вре́мени?", "Ско́лько тебе́ лет?", "Ско́лько сто́ит?"], richtig: 0, erklaerung: "Wörtlich „Wie viel Zeit ist jetzt?“" },
        { typ: "input", satz: "Сейча́с пять часо́в.", frage: "Übersetze ins Deutsche.", antworten: ["Es ist fünf Uhr", "Es ist 5 Uhr", "Jetzt ist es fünf Uhr", "Jetzt ist es 5 Uhr", "Es ist jetzt fünf Uhr"], erklaerung: "пять часо́в = fünf Uhr." },
        { typ: "input", satz: "В кото́ром часу́?", frage: "Übersetze ins Deutsche.", antworten: ["Um wie viel Uhr", "Wann", "Um welche Uhrzeit", "Um wieviel Uhr"], erklaerung: "Feste Frage nach der Uhrzeit." },
        { typ: "reihenfolge", frage: "Bilde: „Um sieben Uhr.“", teile: ["В", "семь", "часо́в."], erklaerung: "um = в, ab 5: часо́в." },
        { typ: "mc", wort: "полчаса́", frage: "Was bedeutet das?", optionen: ["eine halbe Stunde", "halb eins", "eine Viertelstunde"], richtig: 0, erklaerung: "пол- = halb, часа́ = Genitiv von час (Stunde)." }
      ]
    },
    {
      titel: "Wochentage",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Tag", "am …"],
          zeilen: [
            ["понеде́льник (Montag)", "в понеде́льник"],
            ["вто́рник (Dienstag)", "во вто́рник"],
            ["среда́ (Mittwoch)", "в сре́д<b>у</b>"],
            ["четве́рг (Donnerstag)", "в четве́рг"],
            ["пя́тница (Freitag)", "в пя́тниц<b>у</b>"],
            ["суббо́та (Samstag)", "в суббо́т<b>у</b>"],
            ["воскресе́нье (Sonntag)", "в воскресе́нье"]
          ]
        },
        {
          typ: "text",
          html: "<p>„Am Montag“ heißt <strong>в</strong> + Akkusativ: в пя́тницу, в суббо́ту (-а → -у). Vor вто́рник sagt man <strong>во</strong>, damit es leichter auszusprechen ist. " +
            "Wochentage schreibt man klein. Die Woche (<strong>неде́ля</strong>) beginnt mit Montag.</p>" +
            "<p><strong>Како́й сего́дня день?</strong> (Welcher Tag ist heute?) – <strong>Сего́дня пя́тница.</strong></p>"
        }
      ],
      merke: [
        "am … = в + Akkusativ: в сре́ду, в пя́тницу, в суббо́ту.",
        "во вто́рник (mit о).",
        "Како́й сего́дня день? – Сего́дня …"
      ],
      aufgaben: [
        { typ: "mc", wort: "четве́рг", frage: "Welcher Tag ist das?", optionen: ["Donnerstag", "Dienstag", "Mittwoch", "Freitag"], richtig: 0, erklaerung: "четве́рг = Donnerstag (von четы́ре: der vierte Tag)." },
        { typ: "mc", wort: "суббо́та", frage: "Welcher Tag ist das?", optionen: ["Samstag", "Sonntag", "Freitag", "Montag"], richtig: 0, erklaerung: "суббо́та = Samstag." },
        { typ: "input", satz: "Мы отдыха́ем в ___ .", frage: "„Wir ruhen uns am Samstag aus.“ Ergänze суббо́та in der richtigen Form.", antworten: ["суббо́ту"], erklaerung: "в + Akkusativ, -а → -у: суббо́ту." },
        { typ: "mc", satz: "___ вто́рник", frage: "„am Dienstag“: Was passt?", optionen: ["во", "в", "на"], richtig: 0, erklaerung: "Vor вт- sagt man во." },
        { typ: "input", satz: "в ___", frage: "„am Mittwoch“: Ergänze среда́ in der richtigen Form.", antworten: ["сре́ду"], erklaerung: "в + Akkusativ, -а → -у. Die Betonung springt: сре́ду." },
        { typ: "input", satz: "Сего́дня воскресе́нье.", frage: "Übersetze ins Deutsche.", antworten: ["Heute ist Sonntag", "Es ist heute Sonntag"], erklaerung: "воскресе́нье = Sonntag." },
        { typ: "input", satz: "В пя́тницу я рабо́таю.", frage: "Übersetze ins Deutsche.", antworten: ["Am Freitag arbeite ich", "Freitags arbeite ich", "Ich arbeite am Freitag", "Ich arbeite freitags"], erklaerung: "в пя́тницу = am Freitag." },
        { typ: "reihenfolge", frage: "Bilde: „Am Montag um neun Uhr.“", teile: ["В", "понеде́льник", "в", "де́вять", "часо́в."], erklaerung: "Zweimal в: am Tag und um die Uhrzeit." },
        { typ: "mc", frage: "Fehler finden: Welche Form mit Wochentag ist falsch?", optionen: ["в пя́тница", "в пя́тницу", "в четве́рг", "во вто́рник"], richtig: 0, erklaerung: "в + Akkusativ: в пя́тницу." }
      ]
    }
  ],
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Welche Reihe ist richtig?", optionen: ["оди́н час, два часа́, пять часо́в", "оди́н часа́, два час, пять часа́", "оди́н часо́в, два часо́в, пять час"], richtig: 0, erklaerung: "1 – 2 bis 4 – ab 5." },
      { typ: "input", satz: "В суббо́ту в семь часо́в.", frage: "Übersetze ins Deutsche.", antworten: ["Am Samstag um sieben Uhr", "Am Samstag um 7 Uhr", "Samstag um sieben", "Am Samstag um sieben"], erklaerung: "в + Wochentag, в + Uhrzeit." }
    ]
  },
  wiederholung: [
    { lektion: "D4", typ: "mc", satz: "Пятна́дцать ___ .", frage: "„Fünfzehntausend (Sum).“ Welche Form passt?", optionen: ["ты́сяч", "ты́сячи", "ты́сяча"], richtig: 0, erklaerung: "5–20: Genitiv Mehrzahl, -а fällt weg: ты́сяч." },
    { lektion: "16", typ: "mc", satz: "Мне два́дцать ___ .", frage: "„Ich bin zwanzig.“ Was passt?", optionen: ["лет", "год", "го́да"], richtig: 0, erklaerung: "5–20: лет (Genitiv Mehrzahl von год)." },
    { lektion: "12", typ: "mc", satz: "Мы ждём ___ .", frage: "„Wir warten auf Oma.“ Welche Form passt?", optionen: ["ба́бушку", "ба́бушка", "ба́бушке", "ба́бушки"], richtig: 0, erklaerung: "ждать + Akkusativ: ба́бушку. Im Deutschen „auf Oma“." },
    { lektion: "9", typ: "mc", wort: "почему́", frage: "Was bedeutet das?", optionen: ["warum", "wann", "wohin", "wie viel"], richtig: 0, erklaerung: "почему́ = warum." }
  ]
});
