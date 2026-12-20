// Lektion 16: Genitiv II (Plural, Mengen). Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 19 (мно́го, ма́ло, не́сколько, килогра́мм, буты́лка, кусо́к, фру́кты, о́вощ, я́блоко, молоко́, сыр, яйцо́,
// карто́шка, ку́рица, лук, мёд, мужчи́на …) und früher.
// Neu eingeführt: Genitiv Mehrzahl, Zahl + Nomen, als feste Wendungen Ско́лько тебе́ лет? / Мне … лет, Ско́лько сто́ит?
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "16",
  einleitung:
    "<p>Jetzt geht es um <strong>Mengen</strong>: viel Milch, wenig Zeit, ein Kilo Kartoffeln, fünf Äpfel. " +
    "Nach Mengenwörtern und nach Zahlen ab 2 steht im Russischen der Genitiv. Dafür lernst du hier die Genitiv-Formen der <strong>Mehrzahl</strong>.</p>",
  abschnitte: [
    {
      titel: "Mengen von Unzählbarem",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Bei Dingen, die man nicht zählt (Milch, Zucker, Fleisch), steht nach dem Mengenwort der Genitiv <strong>Einzahl</strong>, den du aus Lektion 15 kennst.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["мно́го молок<b>а́</b>", "viel Milch"],
            ["ма́ло са́хар<b>а</b>", "wenig Zucker"],
            ["килогра́мм мя́с<b>а</b>", "ein Kilo Fleisch"],
            ["буты́лка молок<b>а́</b>", "eine Flasche Milch"],
            ["кусо́к сы́р<b>а</b>", "ein Stück Käse"],
            ["ло́жка мёд<b>а</b>", "ein Löffel Honig"],
            ["килогра́мм карто́шк<b>и</b>", "ein Kilo Kartoffeln"]
          ]
        },
        {
          typ: "text",
          html: "<p>Das Mengenwort steht vorn, das Ding danach im Genitiv. Wörtlich: „eine Flasche <em>der Milch</em>“.</p>"
        }
      ],
      merke: [
        "Mengenwort + Genitiv: мно́го молока́, буты́лка молока́.",
        "мно́го = viel, ма́ло = wenig."
      ],
      aufgaben: [
        { typ: "input", satz: "буты́лка ___", frage: "„eine Flasche Milch“: Schreibe die Form von молоко́.", antworten: ["молока́"], erklaerung: "Mengenwort + Genitiv, sächlich -о → -а: молока́." },
        { typ: "input", satz: "кусо́к ___", frage: "„ein Stück Käse“: Schreibe die Form von сыр.", antworten: ["сы́ра"], erklaerung: "Mengenwort + Genitiv, männlich + а: сы́ра." },
        { typ: "mc", satz: "килогра́мм ___", frage: "„ein Kilo Fleisch“: Welche Form passt?", optionen: ["мя́са", "мя́со", "мя́су", "мя́се"], richtig: 0, erklaerung: "мя́со → мя́са." },
        { typ: "mc", satz: "ма́ло ___", frage: "„wenig Zeit“: Welche Form passt?", optionen: ["вре́мени", "вре́мя", "вре́мю", "вре́ма"], richtig: 0, erklaerung: "вре́мя → вре́мени (Sonderform, kennst du aus Lektion 14)." },
        { typ: "input", satz: "мно́го молока́", frage: "Übersetze ins Deutsche.", antworten: ["viel Milch"], erklaerung: "мно́го + Genitiv." },
        { typ: "input", satz: "килогра́мм карто́шки", frage: "Übersetze ins Deutsche.", antworten: ["ein Kilo Kartoffeln", "ein Kilogramm Kartoffeln", "Kilo Kartoffeln", "ein Kilo Kartoffel"], erklaerung: "карто́шка → карто́шки (nach к steht и)." },
        { typ: "reihenfolge", frage: "Bilde: „ein Löffel Honig“", teile: ["ло́жка", "мёда"], erklaerung: "Mengenwort vorn, Genitiv danach." }
      ]
    },
    {
      titel: "Genitiv Mehrzahl",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Bei zählbaren Dingen (Äpfel, Brüder, Tische) steht nach мно́го, ма́ло, не́сколько und ско́лько der Genitiv <strong>Mehrzahl</strong>:</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Grundform", "Genitiv Mehrzahl", "Regel"],
          zeilen: [
            ["стол, фрукт", "стол<b>о́в</b>, фру́кт<b>ов</b>", "männlich: + ов"],
            ["нож, о́вощ", "нож<b>е́й</b>, овощ<b>е́й</b>", "nach ж ш ч щ: + ей"],
            ["дверь, вещь", "двер<b>е́й</b>, вещ<b>е́й</b>", "auf -ь: + ей"],
            ["кни́га, ма́ма", "книг, мам", "-а fällt weg"],
            ["я́блоко", "я́блок", "-о fällt weg"],
            ["буты́лка, ча́шка", "буты́л<b>о</b>к, ча́ш<b>е</b>к", "-а fällt weg, о/е wird eingeschoben"]
          ]
        },
        {
          typ: "tabelle",
          titel: "Häufige Ausnahmen",
          kopf: ["Grundform", "Genitiv Mehrzahl"],
          zeilen: [
            ["челове́к", "люде́й (nach мно́го)"],
            ["ребёнок", "дете́й"],
            ["брат", "бра́тьев"],
            ["сестра́", "сестёр"],
            ["друг", "друзе́й"],
            ["год", "лет"]
          ]
        }
      ],
      merke: [
        "Männlich: + ов (столо́в), nach ж ш ч щ und -ь: + ей (ноже́й, двере́й).",
        "Weiblich -а und sächlich -о: Endung weg (книг, я́блок).",
        "мно́го люде́й, мно́го дете́й, мно́го друзе́й."
      ],
      links: [{ typ: "detail", ziel: "genpl", text: "Ausführlich erklärt: der Genitiv Mehrzahl genauer" }],
      aufgaben: [
        { typ: "input", satz: "мно́го ___", frage: "„viele Tische“: Schreibe die Form von стол.", antworten: ["столо́в"], erklaerung: "Genitiv Mehrzahl, männlich: + ов." },
        { typ: "mc", satz: "мно́го ___", frage: "„viele Bücher“: Welche Form passt?", optionen: ["книг", "кни́ги", "кни́гов", "кни́га"], richtig: 0, erklaerung: "-а fällt weg: книг." },
        { typ: "input", satz: "не́сколько ___", frage: "„einige Äpfel“: Schreibe die Form von я́блоко.", antworten: ["я́блок"], erklaerung: "Genitiv Mehrzahl, sächlich: -о fällt weg, я́блок." },
        { typ: "mc", satz: "мно́го ___", frage: "„viele Leute“: Welche Form passt?", optionen: ["люде́й", "челове́ков", "лю́ди", "челове́ка"], richtig: 0, erklaerung: "Ausnahme: мно́го люде́й." },
        { typ: "input", satz: "У нас мно́го ___ .", frage: "„Wir haben viele Kinder.“ Schreibe die Form.", antworten: ["дете́й"], erklaerung: "Ausnahme: ребёнок → мно́го дете́й." },
        { typ: "mc", satz: "мно́го ___", frage: "„viel Gemüse“: Welche Form passt?", optionen: ["овоще́й", "о́вощов", "о́вощи", "о́воща"], richtig: 0, erklaerung: "Nach щ: + ей." },
        { typ: "input", satz: "У меня́ мно́го друзе́й.", frage: "Übersetze ins Deutsche.", antworten: ["Ich habe viele Freunde"], erklaerung: "друг → друзе́й (Ausnahme)." },
        { typ: "reihenfolge", frage: "Bilde: „viele Flaschen“", teile: ["мно́го", "буты́лок"], erklaerung: "буты́лка → буты́лок: а fällt weg, о wird eingeschoben." },
        { typ: "mc", frage: "Fehler finden: Welche Form ist falsch?", optionen: ["мно́го кни́гов", "мно́го книг", "мно́го столо́в", "мно́го дете́й"], richtig: 0, erklaerung: "Weiblich auf -а: Endung fällt weg, мно́го книг." }
      ]
    },
    {
      titel: "Zahlen mit Nomen",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Nach Zahlen ändert sich das Nomen in drei Stufen:</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Zahl", "Form", "Beispiel"],
          zeilen: [
            ["1", "Grundform", "оди́н брат, одна́ сестра́, одно́ я́блоко"],
            ["2, 3, 4", "Genitiv Einzahl", "два бра́т<b>а</b>, две сестр<b>ы́</b>, три я́блок<b>а</b>"],
            ["5 bis 20", "Genitiv Mehrzahl", "пять бра́ть<b>ев</b>, пять сестёр, пять я́блок"]
          ]
        },
        {
          typ: "text",
          html: "<p>оди́н und два passen sich dem Geschlecht an: оди́н/одна́/одно́, два/<strong>две</strong> (weiblich): две сестры́, две буты́лки. " +
            "Ab 21 entscheidet die letzte Ziffer, das kommt in Lektion 18.</p>" +
            "<p>Beim Alter sagt man: <strong>Ско́лько тебе́ лет?</strong> (Wie alt bist du?) – <strong>Мне два́дцать лет.</strong> " +
            "(Ich bin zwanzig.) Mit 2–4: Ему́ три го́да. Lerne diese Sätze als feste Wendungen.</p>"
        }
      ],
      merke: [
        "1: Grundform. 2–4: Genitiv Einzahl. 5–20: Genitiv Mehrzahl.",
        "оди́н/одна́/одно́, два/две.",
        "Ско́лько тебе́ лет? – Мне два́дцать лет."
      ],
      aufgaben: [
        { typ: "raster", frage: "Ergänze die Formen nach der Zahl.", kopf: ["Zahl", "брат", "сестра́"], zeilen: [["1", "оди́н брат", "одна́ сестра́"], ["2", ["бра́та", "два бра́та"], ["сестры́", "две сестры́"]], ["5", ["бра́тьев", "пять бра́тьев"], ["сестёр", "пять сестёр"]]], erklaerung: "1: Grundform, 2–4: Genitiv Einzahl, 5–20: Genitiv Mehrzahl." },
        { typ: "mc", satz: "У меня́ пять ___ .", frage: "„Ich habe fünf Brüder.“ Welche Form passt?", optionen: ["бра́тьев", "бра́та", "брат", "бра́тья"], richtig: 0, erklaerung: "5–20: Genitiv Mehrzahl: пять бра́тьев." },
        { typ: "mc", satz: "___ сестры́", frage: "„zwei Schwestern“: Was passt?", optionen: ["две", "два", "одна́"], richtig: 0, erklaerung: "Weiblich: две." },
        { typ: "input", satz: "три ___", frage: "„drei Äpfel“: Schreibe die Form von я́блоко.", antworten: ["я́блока"], erklaerung: "2–4: Genitiv Einzahl: я́блока." },
        { typ: "input", satz: "де́сять ___", frage: "„zehn Äpfel“: Schreibe die Form von я́блоко.", antworten: ["я́блок"], erklaerung: "5–20: Genitiv Mehrzahl: я́блок." },
        { typ: "mc", satz: "Мне два́дцать ___ .", frage: "„Ich bin zwanzig.“ Was passt?", optionen: ["лет", "год", "го́да"], richtig: 0, erklaerung: "5–20: лет (Genitiv Mehrzahl von год)." },
        { typ: "input", satz: "Ско́лько тебе́ лет?", frage: "Übersetze ins Deutsche.", antworten: ["Wie alt bist du"], erklaerung: "Feste Wendung: Wie alt bist du?" },
        { typ: "input", satz: "У меня́ две сестры́.", frage: "Übersetze ins Deutsche.", antworten: ["Ich habe zwei Schwestern"], erklaerung: "две + Genitiv Einzahl." },
        { typ: "reihenfolge", frage: "Bilde: „Ich habe einen Bruder und zwei Schwestern.“", teile: ["У", "меня́", "оди́н", "брат", "и", "две", "сестры́."], erklaerung: "1: Grundform, 2: Genitiv Einzahl." },
        { typ: "mc", frage: "Fehler finden: Welche Kombination ist falsch?", optionen: ["пять бра́та", "два бра́та", "пять бра́тьев", "оди́н брат"], richtig: 0, erklaerung: "Ab 5: Genitiv Mehrzahl, also пять бра́тьев." }
      ]
    },
    {
      titel: "Ско́лько? Einkaufen vorbereiten",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Ско́лько сто́ит?", "Was kostet das?"],
            ["Ско́лько у тебя́ бра́тьев?", "Wie viele Brüder hast du?"],
            ["Да́йте, пожа́луйста, килогра́мм я́блок.", "Geben Sie mir bitte ein Kilo Äpfel."],
            ["И буты́лку молока́.", "Und eine Flasche Milch."]
          ]
        },
        {
          typ: "text",
          html: "<p><strong>Ско́лько сто́ит?</strong> und <strong>Да́йте, пожа́луйста …</strong> sind feste Wendungen für den Markt. " +
            "Achtung: буты́лку steht im Akkusativ, weil man sie „gibt“. Die Milch danach steht im Genitiv.</p>"
        }
      ],
      merke: [
        "Ско́лько сто́ит? = Was kostet das?",
        "Да́йте, пожа́луйста, … = Geben Sie mir bitte …",
        "Ско́лько + Genitiv Mehrzahl: Ско́лько бра́тьев?"
      ],
      links: [{ typ: "lektion", ziel: "D4", text: "Vorschau: Dialog 4 · Einkaufen" }],
      aufgaben: [
        { typ: "mc", frage: "Du willst auf dem Markt wissen, was etwas kostet. Was sagst du?", optionen: ["Ско́лько сто́ит?", "Ско́лько тебе́ лет?", "Как дела́?"], richtig: 0, erklaerung: "Ско́лько сто́ит? = Was kostet das?" },
        { typ: "mc", satz: "Да́йте, пожа́луйста, килогра́мм ___ .", frage: "„ein Kilo Äpfel“: Welche Form passt?", optionen: ["я́блок", "я́блоки", "я́блоко", "я́блока"], richtig: 0, erklaerung: "Zählbare Dinge nach Mengenwort: Genitiv Mehrzahl." },
        { typ: "input", satz: "Ско́лько у тебя́ бра́тьев?", frage: "Übersetze ins Deutsche.", antworten: ["Wie viele Brüder hast du"], erklaerung: "ско́лько + Genitiv Mehrzahl." },
        { typ: "reihenfolge", frage: "Bilde: „Geben Sie mir bitte eine Flasche Milch.“", teile: ["Да́йте,", "пожа́луйста,", "буты́лку", "молока́."], erklaerung: "буты́лку (Akkusativ), молока́ (Genitiv)." }
      ]
    },
    {
      titel: "весь, вся, всё, все: ganz, alles, alle",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Ein Wort mit vier Formen. Am häufigsten verwechselt werden <strong>всё</strong> (alles) und <strong>все</strong> (alle). In Texten fehlen die Punkte auf ё oft, dann zeigt das Verb, was gemeint ist.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Form", "Bedeutung", "Beispiel"],
          zeilen: [
            ["весь (m)", "ganz", "весь день (den ganzen Tag)"],
            ["вся (f)", "ganz", "вся семья́ (die ganze Familie)"],
            ["всё (n)", "alles, ganz", "Всё хорошо́. (Alles ist gut.)"],
            ["все (Mz)", "alle", "Все до́ма. (Alle sind zu Hause.)"]
          ]
        },
        {
          typ: "text",
          html: "<p>всё mit Verb in der Einzahl: Всё я́сно. все mit Verb in der Mehrzahl: Все зна́ют. Im Akkusativ wird вся zu <strong>всю</strong>: всю неде́лю (die ganze Woche).</p>"
        }
      ],
      merke: [
        "весь день, вся семья́, всё (alles), все (alle).",
        "Всё хорошо́. = Alles ist gut. Все до́ма. = Alle sind zu Hause.",
        "Akkusativ weiblich: всю неде́лю."
      ],
      links: [
        { typ: "lektion", ziel: "29", text: "весь in allen Fällen: Lektion 29" }
      ],
      aufgaben: [
        { typ: "raster", frage: "Setze die passende Form von весь ein.", kopf: ["Nomen", "ganz / alle"], zeilen: [["день", ["весь"]], ["семья́", ["вся"]], ["у́тро", ["всё"]], ["де́ти", ["все"]]], erklaerung: "весь richtet sich nach dem Nomen wie ein Adjektiv." },
        { typ: "mc", satz: "___ до́ма?", frage: "„Sind alle zu Hause?“", optionen: ["Все", "Всё", "Весь"], richtig: 0, erklaerung: "alle = все. всё = alles." },
        { typ: "input", satz: "Всё хорошо́.", frage: "Übersetze ins Deutsche.", antworten: ["Alles ist gut", "Alles gut", "Alles in Ordnung", "Alles ist in Ordnung"], erklaerung: "всё = alles." },
        { typ: "input", satz: "Я рабо́таю ___ день.", frage: "„Ich arbeite den ganzen Tag.“ Ergänze.", antworten: ["весь"], erklaerung: "день ist männlich: весь день." },
        { typ: "input", satz: "Она́ до́ма ___ неде́лю.", frage: "„Sie ist die ganze Woche zu Hause.“ Ergänze.", antworten: ["всю"], erklaerung: "Akkusativ weiblich: всю неде́лю." },
        { typ: "input", frage: "„Alle wissen es.“ Schreib es auf Russisch.", antworten: ["Все зна́ют", "Все э́то зна́ют"], erklaerung: "alle = все, Verb in der Mehrzahl." }
      ]
    }
  ],
  details: {
    genpl: {
      titel: "Der Genitiv Mehrzahl genauer",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Der Genitiv Mehrzahl ist die schwierigste Form im Russischen, und Muttersprachler lernen viele Formen einzeln. Für den Alltag reichen die Muster aus der Lektion und die Ausnahmen.</p>" +
            "<p>Wenn bei weiblichen und sächlichen Wörtern die Endung wegfällt, stehen manchmal zwei Konsonanten am Ende. Dann wird ein <strong>о</strong> oder <strong>е</strong> eingeschoben, damit man es aussprechen kann:</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Grundform", "Genitiv Mehrzahl"],
          zeilen: [
            ["буты́лка", "буты́л<b>о</b>к"],
            ["ло́жка", "ло́ж<b>е</b>к"],
            ["ча́шка", "ча́ш<b>е</b>к"],
            ["таре́лка", "таре́л<b>о</b>к"],
            ["яйцо́", "яи́ц (Sonderfall: и wird eingeschoben)"]
          ]
        }
      ],
      merke: [
        "Eingeschobenes о/е: буты́лок, ло́жек.",
        "Im Zweifel die Form im Wörterbuch nachsehen."
      ]
    }
  },
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Welche Reihe ist richtig?", optionen: ["оди́н брат, два бра́та, пять бра́тьев", "оди́н бра́та, два брат, пять бра́та", "оди́н брат, два бра́тьев, пять бра́та"], richtig: 0, erklaerung: "1: Grundform, 2–4: Genitiv Einzahl, 5+: Genitiv Mehrzahl." },
      { typ: "input", satz: "Мне три́дцать лет.", frage: "Übersetze ins Deutsche.", antworten: ["Ich bin dreißig", "Ich bin dreißig Jahre alt", "Ich bin 30", "Ich bin 30 Jahre alt", "Ich bin dreissig", "Ich bin dreissig Jahre alt"], erklaerung: "три́дцать = 30. Mehr Zahlen in Lektion 18." }
    ]
  },
  wiederholung: [
    { lektion: "15", typ: "mc", satz: "Я из ___ .", frage: "„Ich komme aus Deutschland.“ Welche Form passt?", optionen: ["Герма́нии", "Герма́ния", "Герма́нию", "Герма́ние"], richtig: 0, erklaerung: "из + Genitiv: Герма́нии." },
    { lektion: "15", typ: "mc", satz: "___ нет до́ма.", frage: "„Mama ist nicht zu Hause.“ Welche Form passt?", optionen: ["Ма́мы", "Ма́ма", "Ма́му", "Ма́ме"], richtig: 0, erklaerung: "Wer nicht da ist, steht nach нет im Genitiv: Ма́мы нет до́ма." },
    { lektion: "14", typ: "mc", satz: "Мой брат ___ .", frage: "„Mein Bruder ist verheiratet.“ Was passt?", optionen: ["жена́т", "за́мужем", "муж"], richtig: 0, erklaerung: "Für Männer: жена́т." },
    { lektion: "D3", typ: "mc", satz: "Ты голо́дный?", frage: "Was bedeutet das?", optionen: ["Hast du Hunger?", "Bist du satt?", "Isst du gern?"], richtig: 0, erklaerung: "голо́дный = hungrig." }
  ]
});
