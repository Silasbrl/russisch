// Lektion 31b: Zahlen in den Fällen (Ergänzung, aus Lektion 31 ausgelagert). Titel und Ziel stehen in index.js.
// Wörter: Blöcke bis 38. Neu eingeführt: дво́е / тро́е, о́ба / о́бе, полтора́, полчаса́, Zahlen in allen Fällen.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "31b",
  einleitung:
    "<p>Hier geht es um Zahlen, die sich selbst verändern: große Zahlen, дво́е und тро́е, о́ба und полтора́ und die Zahlen in allen Fällen (с двумя́ детьми́, о пяти́ кни́гах).</p>",
  abschnitte: [
    {
      titel: "Große Zahlen und дво́е, тро́е",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["ты́сяча, две ты́сяч<b>и</b>, пять ты́сяч", "1000, 2000, 5000"],
            ["миллио́н, два миллио́н<b>а</b>, пять миллио́н<b>ов</b>", "1, 2, 5 Millionen"],
            ["У нас дво́е дете́й.", "Wir haben zwei Kinder."],
            ["У них тро́е дете́й.", "Sie haben drei Kinder."],
            ["Нас бы́ло че́тверо.", "Wir waren zu viert."]
          ]
        },
        {
          typ: "text",
          html: "<p>ты́сяча und миллио́н sind Nomen und zählen wie alle Nomen: две ты́сячи, пять ты́сяч. " +
            "Bei <strong>Kindern</strong> und Personengruppen sagt man oft <strong>дво́е, тро́е, че́тверо</strong> + Genitiv Mehrzahl: дво́е дете́й. " +
            "Das hörst du in jeder Familie, wenn nach den Kindern gefragt wird.</p>"
        }
      ],
      merke: [
        "две ты́сячи, пять ты́сяч.",
        "У нас дво́е / тро́е дете́й. = Wir haben zwei / drei Kinder."
      ],
      aufgaben: [
        { typ: "input", satz: "Э́то сто́ит три ___ рубле́й.", frage: "„Das kostet 3000 Rubel.“ Setze ты́сяча in der richtigen Form ein.", antworten: ["ты́сячи"], erklaerung: "2–4: Genitiv Einzahl, ты́сячи." },
        { typ: "mc", satz: "В Ташке́нте живёт бо́льше двух ___ челове́к.", frage: "„In Taschkent leben mehr als zwei Millionen Menschen.“ Welche Form passt?", optionen: ["миллио́нов", "миллио́на", "миллио́н"], richtig: 0, erklaerung: "Nach двух (Genitiv) folgt hier Genitiv Mehrzahl: миллио́нов." },
        { typ: "mc", satz: "У мое́й сестры́ ___ дете́й.", frage: "„Meine Schwester hat zwei Kinder.“ Was passt?", optionen: ["дво́е", "два", "две", "второ́й"], richtig: 0, erklaerung: "Bei Kindern: дво́е дете́й." },
        { typ: "mc", satz: "Ско́лько у вас дете́й? – ___ : ма́льчик и две де́вочки.", frage: "„Drei: ein Junge und zwei Mädchen.“ Was passt?", optionen: ["Тро́е", "Три", "Тре́тий"], richtig: 0, erklaerung: "Bei Kindern: тро́е." },
        { typ: "input", satz: "У нас дво́е дете́й.", frage: "Übersetze ins Deutsche.", antworten: ["Wir haben zwei Kinder"], erklaerung: "дво́е + Genitiv Mehrzahl." },
        { typ: "reihenfolge", frage: "Bilde: „Das kostet fünftausend Sum.“", teile: ["Э́то", "сто́ит", "пять", "ты́сяч", "сумо́в."], erklaerung: "Ab 5: Genitiv Mehrzahl, ты́сяч." }
      ]
    },
    {
      titel: "о́ба, полтора́, полчаса́",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch", "Danach"],
          zeilen: [
            ["о́ба (m, n) / о́бе (f)", "beide", "wie два: о́ба бра́та, о́бе сестры́"],
            ["полтора́ (m, n) / полторы́ (f)", "anderthalb", "Genitiv Einzahl: полтора́ часа́, полторы́ неде́ли"],
            ["полчаса́, полго́да", "eine halbe Stunde, ein halbes Jahr", "ein Wort"],
            ["полови́на", "die Hälfte", "+ Genitiv: полови́на то́рта"]
          ]
        },
        {
          typ: "text",
          html: "<p>Мы о́ба из Герма́нии. (Wir sind beide aus Deutschland.) Я ждал полчаса́. (Ich habe eine halbe Stunde gewartet.)</p>"
        }
      ],
      merke: [
        "о́ба бра́та, о́бе сестры́ (wie два / две).",
        "полтора́ часа́, полторы́ неде́ли = anderthalb …",
        "полчаса́ = eine halbe Stunde, полови́на + Genitiv = die Hälfte."
      ],
      aufgaben: [
        { typ: "mc", frage: "„beide Schwestern“", optionen: ["о́бе сестры́", "о́ба сестры́", "о́бе сестёр"], richtig: 0, erklaerung: "weiblich: о́бе, danach Genitiv Einzahl wie bei две." },
        { typ: "input", frage: "„eine halbe Stunde“ auf Russisch", antworten: ["полчаса́"], erklaerung: "пол- + час im Genitiv: полчаса́." },
        { typ: "input", satz: "Я ждал ___ часа́.", frage: "„Ich habe anderthalb Stunden gewartet.“ Ergänze.", antworten: ["полтора́"], erklaerung: "час ist männlich: полтора́ часа́." },
        { typ: "input", satz: "У меня́ два бра́та, о́ба живу́т в Ташке́нте.", frage: "Übersetze ins Deutsche.", antworten: ["Ich habe zwei Brüder, beide wohnen in Taschkent", "Ich habe zwei Brüder, beide leben in Taschkent"], erklaerung: "о́ба = beide (männlich)." }
      ]
    },
    {
      titel: "Zahlen in allen Fällen: с двумя́, о пяти́",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Auch die Zahlen selbst haben Fälle. In diesen Fällen steht das Nomen danach im selben Fall in der Mehrzahl: <strong>с двумя́ сыновья́ми, о пяти́ кни́гах</strong>. Ab 5 gehen die Zahlen wie дверь (-и, -ью).</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Fall", "2", "3", "4", "5"],
          zeilen: [
            ["Nominativ", "два / две", "три", "четы́ре", "пять"],
            ["Genitiv", "двух", "трёх", "четырёх", "пяти́"],
            ["Dativ", "двум", "трём", "четырём", "пяти́"],
            ["Instrumental", "двумя́", "тремя́", "четырьмя́", "пятью́"],
            ["Präpositiv", "о двух", "о трёх", "о четырёх", "о пяти́"]
          ]
        },
        {
          typ: "text",
          html: "<p>Der Akkusativ ist bei Sachen wie der Nominativ (Я купи́л две кни́ги). Bei Personen von 2 bis 4 wie der Genitiv: Я ви́жу двух бра́тьев.</p>"
        }
      ],
      merke: [
        "двух, двум, двумя́, о двух (трёх, трём, тремя́ …).",
        "Ab 5 wie дверь: пяти́, пятью́.",
        "Nomen im selben Fall, Mehrzahl: с двумя́ сыновья́ми, о пяти́ кни́гах."
      ],
      aufgaben: [
        { typ: "raster", frage: "Setze два in den Fall.", kopf: ["Fall", "два"], zeilen: [["Genitiv", ["двух"]], ["Dativ", ["двум"]], ["Instrumental", ["двумя́"]], ["Präpositiv", ["двух"]]], erklaerung: "двух, двум, двумя́, о двух." },
        { typ: "input", satz: "Он живёт с ___ сыновья́ми.", frage: "„Er wohnt mit zwei Söhnen.“ Ergänze.", antworten: ["двумя́"], erklaerung: "с + Instrumental: двумя́." },
        { typ: "input", satz: "Мы говори́ли о ___ кни́гах.", frage: "„Wir sprachen über fünf Bücher.“ Ergänze.", antworten: ["пяти́"], erklaerung: "о + Präpositiv: пяти́." },
        { typ: "input", satz: "Я звоню́ ___ друзья́м.", frage: "„Ich rufe drei Freunde an.“ (звони́ть + Dativ)", antworten: ["трём"], erklaerung: "Dativ: трём друзья́м." },
        { typ: "mc", frage: "„mit vier Freunden“", optionen: ["с четырьмя́ друзья́ми", "с четы́ре друзья́ми", "с четырёх друзе́й"], richtig: 0, erklaerung: "с + Instrumental: четырьмя́ друзья́ми." }
      ]
    }
  ],
  details: {},
  wiederholung: [
    { lektion: "31", typ: "input", satz: "Сего́дня ___ ма́я.", frage: "„Heute ist der erste Mai.“ Ergänze.", antworten: ["пе́рвое"], erklaerung: "Datum: sächliche Ordnungszahl, Monat im Genitiv." },
    { lektion: "31", typ: "input", frage: "Wie sagt man 2:30 im Alltag? (halb drei)", antworten: ["полови́на тре́тьего"], erklaerung: "Ordnungszahl der nächsten Stunde im Genitiv." },
    { lektion: "21", typ: "input", satz: "Я живу́ с ___ .", frage: "„Ich wohne mit meinem Bruder.“ Setze брат ein.", antworten: ["бра́том"], erklaerung: "с + Instrumental: бра́том." },
    { lektion: "16", typ: "mc", satz: "пять ___", frage: "„fünf Bücher“: Welche Form passt?", optionen: ["книг", "кни́ги", "кни́га"], richtig: 0, erklaerung: "Ab 5: Genitiv Mehrzahl, книг." }
  ]
});
