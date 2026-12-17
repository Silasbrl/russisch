// Lektion 14: у меня́ есть / нет. Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 17 (дя́дя, тётя, внук, вну́чка, ро́дственник, пода́рок, соба́ка, ко́шка, племя́нник, жена́тый, за́мужем,
// сва́дьба, колле́га, подру́га …) und früher.
// Neu eingeführt: у него́/у неё/у нас/у них, нет + Genitiv als Muster (бра́та, сестры́, де́нег), жена́т.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "14",
  einleitung:
    "<p>Für „ich habe“ gibt es im Russischen kein eigenes Verb, das man im Alltag benutzt. Stattdessen sagt man wörtlich „<strong>bei mir ist</strong>“: " +
    "<strong>У меня́ есть брат.</strong> (Ich habe einen Bruder.)</p>" +
    "<p>Das ist eine der wichtigsten Wendungen überhaupt, gerade wenn es um die Familie geht.</p>",
  abschnitte: [
    {
      titel: "У меня́ есть …",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["у меня́ есть", "ich habe"],
            ["у тебя́ есть", "du hast"],
            ["у него́ есть", "er hat"],
            ["у неё есть", "sie hat"],
            ["у нас есть", "wir haben"],
            ["у вас есть", "ihr habt / Sie haben"],
            ["у них есть", "sie haben"]
          ]
        },
        {
          typ: "text",
          html: "<p>Die Formen kennst du fast alle aus dem Akkusativ (Lektion 12). Eigentlich ist das der Genitiv, die Formen sind hier aber gleich. Nach у bekommen его́, её und их ein <strong>н</strong> davor: у него́, у неё, у них.</p>" +
            "<p>Was man hat, steht in der <strong>Grundform</strong> (Nominativ): У меня́ есть соба́ка. У нас есть маши́на.</p>"
        }
      ],
      merke: [
        "у меня́ / у тебя́ / у него́ / у неё / у нас / у вас / у них + есть.",
        "Was man hat, bleibt in der Grundform: У меня́ есть соба́ка.",
        "Nach у: н- vor его́, её, их."
      ],
      aufgaben: [
        { typ: "mc", satz: "___ есть брат.", frage: "„Ich habe einen Bruder.“ Was passt?", optionen: ["У меня́", "Я", "У я", "Меня́"], richtig: 0, erklaerung: "„ich habe“ = у меня́ есть." },
        { typ: "mc", satz: "___ есть соба́ка.", frage: "„Er hat einen Hund.“ Was passt?", optionen: ["У него́", "У его́", "Он", "У он"], richtig: 0, erklaerung: "Nach у kommt н dazu: у него́." },
        { typ: "mc", satz: "___ есть маши́на.", frage: "„Wir haben ein Auto.“ Was passt?", optionen: ["У нас", "У мы", "Мы", "У наш"], richtig: 0, erklaerung: "мы → у нас." },
        { typ: "mc", satz: "У неё есть ___ .", frage: "„Sie hat eine Katze.“ Welche Form passt?", optionen: ["ко́шка", "ко́шку", "ко́шки", "ко́шке"], richtig: 0, erklaerung: "Was man hat, steht in der Grundform: ко́шка." },
        { typ: "mc", satz: "___ есть де́ти.", frage: "„Sie (Mehrzahl) haben Kinder.“ Was passt?", optionen: ["У них", "У их", "Они́", "У они́"], richtig: 0, erklaerung: "они́ → у них, mit н." },
        { typ: "reihenfolge", frage: "Bilde: „Ich habe eine Schwester.“", teile: ["У", "меня́", "есть", "сестра́."], erklaerung: "Wörtlich „Bei mir ist eine Schwester.“" },
        { typ: "input", satz: "У меня́ есть соба́ка.", frage: "Übersetze ins Deutsche.", antworten: ["Ich habe einen Hund"], erklaerung: "у меня́ есть = ich habe." },
        { typ: "input", satz: "У нас есть пода́рок.", frage: "Übersetze ins Deutsche.", antworten: ["Wir haben ein Geschenk", "Wir haben ein Geschenk dabei"], erklaerung: "у нас есть = wir haben. пода́рок = Geschenk." },
        { typ: "mc", frage: "Fehler finden: Was ist falsch?", optionen: ["У его́ есть брат.", "У него́ есть брат.", "У неё есть брат.", "У них есть брат."], richtig: 0, erklaerung: "Nach у: у него́ mit н." }
      ]
    },
    {
      titel: "Fragen und kurz antworten",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["У тебя́ есть брат?", "Hast du einen Bruder?"],
            ["Да, есть.", "Ja, (habe ich)."],
            ["У вас есть де́ти?", "Haben Sie Kinder?"],
            ["Да, у меня́ есть сын и дочь.", "Ja, ich habe einen Sohn und eine Tochter."]
          ]
        },
        {
          typ: "text",
          html: "<p>Die Frage klingt genau wie die Aussage, nur die Stimme geht hoch. Kurze Antwort: <strong>Да, есть.</strong></p>" +
            "<p>Geht es nicht darum, <em>ob</em> man etwas hat, sondern <em>wie</em> es ist, fällt есть weg: У меня́ но́вая маши́на. (Ich habe ein neues Auto.)</p>"
        }
      ],
      merke: [
        "У тебя́ есть …? – Да, есть.",
        "Ohne есть, wenn es um die Eigenschaft geht: У меня́ но́вая маши́на."
      ],
      aufgaben: [
        { typ: "mc", satz: "У тебя́ есть сестра́?", frage: "Welche kurze Antwort passt?", optionen: ["Да, есть.", "Да, я есть.", "Да, у тебя́."], richtig: 0, erklaerung: "Kurz: Да, есть." },
        { typ: "input", satz: "У вас есть де́ти?", frage: "Übersetze ins Deutsche.", antworten: ["Haben Sie Kinder", "Habt ihr Kinder"], erklaerung: "у вас = bei Ihnen / bei euch." },
        { typ: "input", satz: "У тебя́ есть подру́га?", frage: "Übersetze ins Deutsche.", antworten: ["Hast du eine Freundin"], erklaerung: "подру́га = Freundin." },
        { typ: "reihenfolge", frage: "Bilde: „Hast du einen Hund?“", teile: ["У", "тебя́", "есть", "соба́ка?"], erklaerung: "Gleiche Wortstellung wie die Aussage, nur mit Fragezeichen." },
        { typ: "mc", satz: "У меня́ но́вая маши́на.", frage: "Warum fehlt hier есть?", optionen: ["Es geht darum, wie das Auto ist.", "Es ist ein Fehler.", "Weil маши́на weiblich ist."], richtig: 0, erklaerung: "Wichtig ist „neu“, nicht ob man ein Auto hat. Dann fällt есть weg." },
        { typ: "mc", satz: "У вас есть де́ти? – Да, у меня́ есть сын и ___ .", frage: "„… einen Sohn und eine Tochter.“ Was passt?", optionen: ["дочь", "до́чери", "до́чку"], richtig: 0, erklaerung: "дочь = Tochter, Grundform." }
      ]
    },
    {
      titel: "У меня́ нет …",
      erklaerung: [
        {
          typ: "text",
          html: "<p>„Ich habe <em>kein</em> …“ heißt <strong>У меня́ нет …</strong> Danach ändert sich das Nomen: Es steht im <strong>Genitiv</strong> (2. Fall). " +
            "Den lernst du in Lektion 15 genau. Hier reicht das Muster:</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Grundform", "nach нет", "Regel"],
          zeilen: [
            ["брат", "У меня́ нет бра́та.", "Konsonant + а"],
            ["вре́мя", "У меня́ нет вре́мени.", "Sonderform"],
            ["сестра́", "У меня́ нет сестры́.", "а → ы"],
            ["соба́ка", "У меня́ нет соба́ки.", "а → и (nach к)"],
            ["маши́на", "У нас нет маши́ны.", "а → ы"],
            ["де́ньги", "У меня́ нет де́нег.", "Sonderform"]
          ]
        },
        {
          typ: "text",
          html: "<p>Merke: Bei нет steht <strong>kein есть</strong>. Kurze Antwort: <strong>Нет.</strong> oder <strong>Нет, у меня́ нет бра́та.</strong></p>"
        }
      ],
      merke: [
        "У меня́ нет + Genitiv (ohne есть).",
        "Männlich + а: нет бра́та. Weiblich -а → -ы/-и: нет сестры́, нет соба́ки.",
        "Fest: У меня́ нет вре́мени / де́нег."
      ],
      links: [{ typ: "lektion", ziel: "15", text: "Vorschau: Lektion 15 · Genitiv I" }],
      aufgaben: [
        { typ: "mc", satz: "У меня́ нет ___ .", frage: "„Ich habe keinen Bruder.“ Welche Form passt?", optionen: ["бра́та", "брат", "бра́ту", "бра́те"], richtig: 0, erklaerung: "нет + Genitiv: бра́та." },
        { typ: "mc", satz: "У меня́ нет ___ .", frage: "„Ich habe keine Schwester.“ Welche Form passt?", optionen: ["сестры́", "сестра́", "сестру́", "сестре́"], richtig: 0, erklaerung: "а → ы: сестры́." },
        { typ: "mc", satz: "У нас нет ___ .", frage: "„Wir haben keinen Hund.“ Welche Form passt?", optionen: ["соба́ки", "соба́кы", "соба́ка", "соба́ку"], richtig: 0, erklaerung: "Nach к steht и: соба́ки." },
        { typ: "mc", satz: "У меня́ ___ маши́ны.", frage: "„Ich habe kein Auto.“ Was fehlt?", optionen: ["нет", "не", "не есть", "есть"], richtig: 0, erklaerung: "„kein haben“ = нет, ohne есть." },
        { typ: "input", satz: "У меня́ нет вре́мени.", frage: "Übersetze ins Deutsche.", antworten: ["Ich habe keine Zeit"], erklaerung: "Feste Wendung: нет вре́мени = keine Zeit." },
        { typ: "input", satz: "У меня́ нет де́нег.", frage: "Übersetze ins Deutsche.", antworten: ["Ich habe kein Geld"], erklaerung: "де́ньги → нет де́нег." },
        { typ: "reihenfolge", frage: "Bilde: „Wir haben kein Auto.“", teile: ["У", "нас", "нет", "маши́ны."], erklaerung: "нет + Genitiv: маши́ны." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz mit нет ist falsch?", optionen: ["У меня́ нет есть брат.", "У меня́ нет бра́та.", "У меня́ есть брат.", "У меня́ нет сестры́."], richtig: 0, erklaerung: "Bei нет kein есть, und das Nomen im Genitiv: У меня́ нет бра́та." }
      ]
    },
    {
      titel: "Mehr Familie",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["männlich", "weiblich"],
          zeilen: [
            ["дя́дя – Onkel", "тётя – Tante"],
            ["внук – Enkel", "вну́чка – Enkelin"],
            ["племя́нник – Neffe", ""],
            ["ро́дственник – Verwandter", ""]
          ]
        },
        {
          typ: "text",
          html: "<p>дя́дя endet auf -я, ist aber männlich, wie па́па: мой дя́дя.</p>" +
            "<p>„Verheiratet“ sagt man je nach Person verschieden: Ein Mann ist <strong>жена́т</strong> (Kurzform von жена́тый), eine Frau ist <strong>за́мужем</strong>. " +
            "Он жена́т. Она́ за́мужем.</p>"
        }
      ],
      merke: [
        "дя́дя (Onkel) ist männlich: мой дя́дя.",
        "verheiratet: Он жена́т. Она́ за́мужем."
      ],
      links: [{ typ: "detail", ziel: "familie2", text: "Ausführlich erklärt: über die eigene Familie erzählen" }],
      aufgaben: [
        { typ: "mc", wort: "тётя", frage: "Was bedeutet das?", optionen: ["Tante", "Oma", "Enkelin", "Schwester"], richtig: 0, erklaerung: "тётя = Tante." },
        { typ: "mc", wort: "внук", frage: "Was bedeutet das?", optionen: ["Enkel", "Neffe", "Onkel", "Sohn"], richtig: 0, erklaerung: "внук = Enkel, вну́чка = Enkelin." },
        { typ: "mc", satz: "___ дя́дя", frage: "„mein Onkel“: Was passt?", optionen: ["мой", "моя́", "моё"], richtig: 0, erklaerung: "дя́дя ist männlich, obwohl es auf -я endet." },
        { typ: "mc", satz: "Моя́ сестра́ ___ .", frage: "„Meine Schwester ist verheiratet.“ Was passt?", optionen: ["за́мужем", "жена́т", "жена́"], richtig: 0, erklaerung: "Für Frauen: за́мужем." },
        { typ: "mc", satz: "Мой брат ___ .", frage: "„Mein Bruder ist verheiratet.“ Was passt?", optionen: ["жена́т", "за́мужем", "муж"], richtig: 0, erklaerung: "Für Männer: жена́т." },
        { typ: "input", satz: "У меня́ есть тётя и дя́дя.", frage: "Übersetze ins Deutsche.", antworten: ["Ich habe eine Tante und einen Onkel"], erklaerung: "тётя = Tante, дя́дя = Onkel." },
        { typ: "input", satz: "У ба́бушки есть внук.", frage: "Übersetze ins Deutsche.", antworten: ["Oma hat einen Enkel", "Die Oma hat einen Enkel", "Großmutter hat einen Enkel", "Die Großmutter hat einen Enkel"], erklaerung: "у + Genitiv eines Nomens: у ба́бушки = Oma hat. Genauer in Lektion 15." }
      ]
    }
  ],
  details: {
    familie2: {
      titel: "Über die eigene Familie erzählen",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["У меня́ больша́я семья́.", "Ich habe eine große Familie."],
            ["У меня́ есть брат и сестра́.", "Ich habe einen Bruder und eine Schwester."],
            ["Мой брат жена́т, у него́ есть сын.", "Mein Bruder ist verheiratet, er hat einen Sohn."],
            ["Моя́ сестра́ не за́мужем.", "Meine Schwester ist nicht verheiratet."],
            ["Мои́ роди́тели живу́т в Ташке́нте.", "Meine Eltern wohnen in Taschkent."]
          ]
        },
        {
          typ: "text",
          html: "<p>Mit Zahlen („zwei Brüder“) ändert sich das Nomen ebenfalls: два бра́та, две сестры́. Das kommt mit dem Genitiv in Lektion 15 und 16.</p>"
        }
      ],
      merke: [
        "У меня́ больша́я семья́ = Ich habe eine große Familie.",
        "Zahlen + Nomen kommen in Lektion 15 und 16."
      ]
    }
  },
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Welches Paar ist richtig?", optionen: ["У меня́ есть брат. – У меня́ нет бра́та.", "У меня́ есть бра́та. – У меня́ нет брат.", "У меня́ брат есть нет."], richtig: 0, erklaerung: "есть + Grundform, нет + Genitiv." },
      { typ: "input", satz: "У тебя́ есть вре́мя?", frage: "Übersetze ins Deutsche.", antworten: ["Hast du Zeit", "Hast du gerade Zeit"], erklaerung: "вре́мя = Zeit, nach есть in der Grundform." }
    ]
  },
  wiederholung: [
    { lektion: "13", typ: "mc", satz: "___ кварти́ра", frage: "„eine neue Wohnung“: Welche Form passt?", optionen: ["но́вая", "но́вый", "но́вое", "но́вые"], richtig: 0, erklaerung: "кварти́ра ist weiblich: -ая." },
    { lektion: "13", typ: "mc", satz: "Ле́на: „Я о́чень ___ !“", frage: "„Ich freue mich sehr!“ Was sagt Lena?", optionen: ["ра́да", "рад", "ра́ды"], richtig: 0, erklaerung: "Eine Frau sagt ра́да." },
    { lektion: "12", typ: "mc", satz: "Я ___ зна́ю.", frage: "„Ich kenne ihn.“ Was passt?", optionen: ["его́", "он", "ему́", "её"], richtig: 0, erklaerung: "он → его́." },
    { lektion: "D3", typ: "mc", frage: "Was sagt man, bevor alle anfangen zu essen?", optionen: ["Прия́тного аппети́та!", "Споко́йной но́чи!", "До свида́ния!"], richtig: 0, erklaerung: "Прия́тного аппети́та! = Guten Appetit!" }
  ]
});
