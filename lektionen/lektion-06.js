// Lektion 6: Personalpronomen, Possessiva, Familie. Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 7 (он, она́, оно́, мы, они́, мой, твой, наш, ваш, его́, её, их, свой, семья́, мать, оте́ц, брат, сестра́,
// сын, дочь, муж, жена́, ба́бушка, де́душка, роди́тели) und früher.
// Neu eingeführt: die Formen моя́, моё, мои́ (und entsprechend твоя́, на́ша, ва́ша …) und где (wo).
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "6",
  einleitung:
    "<p>Jetzt geht es um deine Familie. Dafür brauchst du die Wörter für „er, sie, wir“ und für „mein, dein, unser“. " +
    "Hier zahlt sich Lektion 5 aus: „mein“ richtet sich nach dem <strong>Geschlecht</strong> des Wortes, das danach kommt.</p>",
  abschnitte: [
    {
      titel: "Personalpronomen",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Einzahl", "Mehrzahl"],
          zeilen: [
            ["я – ich", "мы – wir"],
            ["ты – du", "вы – ihr / Sie"],
            ["он – er", "они́ – sie"],
            ["она́ – sie", ""],
            ["оно́ – es", ""]
          ]
        },
        {
          typ: "text",
          html: "<p>он, она́ und оно́ stehen auch für <strong>Dinge</strong>, je nach Geschlecht des Wortes: " +
            "Где стол? – Вот он. (Wo ist der Tisch? – Da ist er. Neu: <strong>где</strong> = wo.) Где кни́га? – Вот она́. Где окно́? – Вот оно́.</p>" +
            "<p>Für alles in der Mehrzahl gibt es nur ein Wort: <strong>они́</strong>.</p>"
        }
      ],
      merke: [
        "я, ты, он/она́/оно́ – мы, вы, они́.",
        "Dinge: männlich → он, weiblich → она́, sächlich → оно́, Mehrzahl → они́."
      ],
      aufgaben: [
        { typ: "mc", wort: "мы", frage: "Was bedeutet das?", optionen: ["wir", "ihr", "sie", "ich"], richtig: 0, erklaerung: "мы = wir." },
        { typ: "mc", wort: "они́", frage: "Was bedeutet das?", optionen: ["sie (Mehrzahl)", "sie (Einzahl)", "er", "wir"], richtig: 0, erklaerung: "они́ = sie, für mehrere Personen oder Dinge." },
        { typ: "mc", satz: "Где маши́на? – Вот ___.", frage: "Welches Pronomen passt?", optionen: ["она́", "он", "оно́", "они́"], richtig: 0, erklaerung: "маши́на ist weiblich, also она́." },
        { typ: "input", satz: "Где телефо́н? – Вот ___.", frage: "Ergänze das Pronomen (он, она́, оно́ oder они́).", antworten: ["он"], erklaerung: "телефо́н ist männlich, also он. Auf Deutsch „es“, auf Russisch „er“." },
        { typ: "input", satz: "Где письмо́? – Вот ___.", frage: "Ergänze das Pronomen (он, она́, оно́ oder они́).", antworten: ["оно́"], erklaerung: "письмо́ ist sächlich, also оно́." },
        { typ: "input", satz: "Где де́ти? – Вот ___.", frage: "Ergänze das Pronomen (он, она́, оно́ oder они́).", antworten: ["они́"], erklaerung: "де́ти ist Mehrzahl, also они́." },
        { typ: "input", satz: "Где дверь? – Вот ___.", frage: "Ergänze das Pronomen (он, она́, оно́ oder они́).", antworten: ["она́"], erklaerung: "дверь ist weiblich (Lektion 5), also она́." },
        { typ: "input", wort: "она́", frage: "Was bedeutet das? (auf Deutsch)", antworten: ["sie"], erklaerung: "она́ = sie (eine Person oder ein weibliches Wort)." }
      ]
    },
    {
      titel: "Familie",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["männlich", "weiblich"],
          zeilen: [
            ["оте́ц – Vater", "мать – Mutter"],
            ["па́па – Papa", "ма́ма – Mama"],
            ["брат – Bruder", "сестра́ – Schwester"],
            ["сын – Sohn", "дочь – Tochter"],
            ["муж – Ehemann", "жена́ – Ehefrau"],
            ["де́душка – Opa", "ба́бушка – Oma"]
          ]
        },
        {
          typ: "text",
          html: "<p>Dazu: <strong>семья́</strong> (Familie, weiblich) und <strong>роди́тели</strong> (Eltern, nur Mehrzahl).</p>" +
            "<p>Achtung beim Geschlecht: де́душка und па́па enden auf -а, sind aber männlich. мать und дочь enden auf -ь und sind weiblich. " +
            "Im Alltag sagt man meist ма́ма und па́па, мать und оте́ц klingen etwas förmlicher.</p>"
        }
      ],
      merke: [
        "оте́ц, мать, брат, сестра́, сын, дочь, муж, жена́, де́душка, ба́бушка.",
        "де́душка und па́па sind männlich, мать und дочь weiblich.",
        "роди́тели = Eltern (nur Mehrzahl)."
      ],
      links: [{ typ: "detail", ziel: "familie", text: "Ausführlich erklärt: mehr Familienwörter für den Alltag" }],
      aufgaben: [
        { typ: "mc", wort: "сестра́", frage: "Was bedeutet das?", optionen: ["Schwester", "Bruder", "Tochter", "Mutter"], richtig: 0, erklaerung: "сестра́ = Schwester." },
        { typ: "mc", wort: "сын", frage: "Was bedeutet das?", optionen: ["Sohn", "Tochter", "Bruder", "Ehemann"], richtig: 0, erklaerung: "сын = Sohn." },
        { typ: "mc", wort: "де́душка", frage: "Welches Geschlecht hat dieses Wort?", optionen: ["männlich", "weiblich", "sächlich"], richtig: 0, erklaerung: "Endet auf -а, bezeichnet aber einen Mann: männlich." },
        { typ: "mc", wort: "дочь", frage: "Welches Geschlecht hat dieses Wort?", optionen: ["weiblich", "männlich", "sächlich"], richtig: 0, erklaerung: "дочь = Tochter, weiblich, obwohl es auf -ь endet." },
        { typ: "input", wort: "роди́тели", frage: "Was bedeutet das? (auf Deutsch)", antworten: ["Eltern"], erklaerung: "роди́тели = Eltern, gibt es nur in der Mehrzahl." },
        { typ: "input", wort: "ба́бушка", frage: "Was bedeutet das? (auf Deutsch)", antworten: ["Oma", "Großmutter", "Grossmutter"], erklaerung: "ба́бушка = Oma, Großmutter." },
        { typ: "input", wort: "жена́", frage: "Was bedeutet das? (auf Deutsch)", antworten: ["Ehefrau", "Frau"], erklaerung: "жена́ = Ehefrau. „Frau“ allgemein heißt же́нщина." },
        { typ: "mc", frage: "Fehler finden: Welches Wort ist männlich?", optionen: ["де́душка", "ба́бушка", "сестра́", "семья́"], richtig: 0, erklaerung: "де́душка ist männlich, die anderen sind weiblich." }
      ]
    },
    {
      titel: "мой, твой, наш, ваш",
      erklaerung: [
        {
          typ: "text",
          html: "<p>„Mein, dein, unser, euer“ passen ihre Endung an das Wort an, das danach kommt: an Geschlecht und Zahl. " +
            "Entscheidend ist das Wort danach, nicht wer spricht. Auch ein Mann sagt моя́ ма́ма.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["", "männlich", "weiblich", "sächlich", "Mehrzahl"],
          zeilen: [
            ["mein", "мо<b>й</b>", "мо<b>я́</b>", "мо<b>ё</b>", "мо<b>и́</b>"],
            ["dein", "тво<b>й</b>", "тво<b>я́</b>", "тво<b>ё</b>", "тво<b>и́</b>"],
            ["unser", "наш", "на́ш<b>а</b>", "на́ш<b>е</b>", "на́ш<b>и</b>"],
            ["euer, Ihr", "ваш", "ва́ш<b>а</b>", "ва́ш<b>е</b>", "ва́ш<b>и</b>"]
          ]
        },
        {
          typ: "tabelle",
          titel: "Beispiele",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["мой брат", "mein Bruder"],
            ["моя́ сестра́", "meine Schwester"],
            ["моё окно́", "mein Fenster"],
            ["мои́ роди́тели", "meine Eltern"],
            ["на́ша семья́", "unsere Familie"]
          ]
        }
      ],
      merke: [
        "Die Endung richtet sich nach dem Wort danach: мой брат, моя́ сестра́, моё окно́, мои́ де́ти.",
        "твой geht genauso, наш und ваш mit -а, -е, -и.",
        "ваш ist auch die höfliche Form zu вы: Ihr."
      ],
      aufgaben: [
        { typ: "raster", frage: "Setze die passende Form von „mein“ ein.", kopf: ["Wort", "mein …"], zeilen: [["сын", ["мой"]], ["мать", ["моя́"]], ["письмо́", ["моё"]], ["де́ти", ["мои́"]]], erklaerung: "Männlich мой, weiblich моя́ (auch мать auf -ь), sächlich моё, Mehrzahl мои́." },
        { typ: "input", satz: "___ оте́ц", frage: "„mein Vater“: Ergänze.", antworten: ["мой"], erklaerung: "оте́ц ist männlich: мой." },
        { typ: "mc", satz: "___ роди́тели", frage: "„meine Eltern“: Was passt?", optionen: ["мои́", "моя́", "мой", "моё"], richtig: 0, erklaerung: "роди́тели ist Mehrzahl: мои́." },
        { typ: "input", satz: "___ де́душка", frage: "„unser Opa“: Ergänze.", antworten: ["наш"], erklaerung: "де́душка ist männlich, auch wenn es auf -а endet: наш." },
        { typ: "input", satz: "___ дочь", frage: "„deine Tochter“: Ergänze.", antworten: ["твоя́"], erklaerung: "дочь ist weiblich: твоя́." },
        { typ: "input", satz: "___ письмо́", frage: "„euer Brief“: Ergänze.", antworten: ["ва́ше"], erklaerung: "письмо́ ist sächlich: ва́ше." },
        { typ: "reihenfolge", frage: "Bilde: „Das ist meine Familie.“", teile: ["Э́то", "моя́", "семья́."], erklaerung: "семья́ ist weiblich: Э́то моя́ семья́." },
        { typ: "reihenfolge", frage: "Bilde: „Das sind unsere Kinder.“", teile: ["Э́то", "на́ши", "де́ти."], erklaerung: "де́ти ist Mehrzahl: на́ши." },
        { typ: "input", satz: "Э́то мой муж.", frage: "Übersetze ins Deutsche.", antworten: ["Das ist mein Mann", "Das ist mein Ehemann"], erklaerung: "муж = Ehemann, männlich, darum мой." },
        { typ: "mc", frage: "Fehler finden: Was ist falsch?", optionen: ["мой ба́бушка", "моя́ ба́бушка", "мой де́душка", "мои́ де́ти"], richtig: 0, erklaerung: "ба́бушка ist weiblich: richtig ist моя́ ба́бушка." }
      ]
    },
    {
      titel: "его́, её, их",
      erklaerung: [
        {
          typ: "text",
          html: "<p>„Sein, ihr“ sind einfacher: <strong>его́</strong> (sein), <strong>её</strong> (ihr, von einer Frau) und <strong>их</strong> (ihr, von mehreren) " +
            "ändern sich <strong>nie</strong>. Bei его́ spricht man das г wie w: „jewo“.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["его́ брат, его́ сестра́", "sein Bruder, seine Schwester"],
            ["её брат, её сестра́", "ihr Bruder, ihre Schwester"],
            ["их де́ти", "ihre Kinder (von mehreren)"]
          ]
        },
        {
          typ: "text",
          html: "<p>Kurze Fragen zur Familie: <strong>Кто э́то?</strong> – <strong>Э́то моя́ сестра́.</strong> – <strong>А э́то её муж?</strong> – <strong>Да, э́то её муж.</strong></p>"
        }
      ],
      merke: [
        "его́ (sein, sprich „jewo“), её (ihr), их (ihr, Mehrzahl): unveränderlich.",
        "Wer besitzt, entscheidet: его́ für einen Mann, её für eine Frau."
      ],
      links: [{ typ: "lektion", ziel: "14", text: "Vorschau: Lektion 14 · у меня́ есть (ich habe)" }],
      aufgaben: [
        { typ: "input", satz: "Э́то Ди́ма и ___ сестра́.", frage: "„Das ist Dima und seine Schwester.“ Ergänze.", antworten: ["его́"], erklaerung: "Die Schwester gehört zu Dima, einem Mann: его́. Es ändert sich nicht." },
        { typ: "mc", satz: "Э́то Ле́на и ___ брат.", frage: "„Das ist Lena und ihr Bruder.“ Was passt?", optionen: ["её", "его́", "их"], richtig: 0, erklaerung: "Der Bruder gehört zu Lena: её." },
        { typ: "mc", satz: "Э́то роди́тели и ___ де́ти.", frage: "„Das sind die Eltern und ihre Kinder.“ Was passt?", optionen: ["их", "её", "его́"], richtig: 0, erklaerung: "Mehrere Besitzer: их." },
        { typ: "mc", wort: "его́", frage: "Wie spricht man das aus?", optionen: ["jewo", "jego", "ego"], richtig: 0, erklaerung: "Das г klingt hier wie w: „jewo“, wie bei сего́дня." },
        { typ: "input", satz: "Э́то её муж.", frage: "Übersetze ins Deutsche.", antworten: ["Das ist ihr Mann", "Das ist ihr Ehemann"], erklaerung: "её = ihr (von einer Frau), муж = Ehemann." },
        { typ: "input", satz: "Кто э́то? – Э́то его́ ба́бушка.", frage: "Übersetze die Antwort ins Deutsche.", antworten: ["Das ist seine Oma", "Das ist seine Großmutter", "Das ist seine Grossmutter"], erklaerung: "его́ = sein, ба́бушка = Oma." },
        { typ: "reihenfolge", frage: "Bilde den Mini-Dialog in der richtigen Reihenfolge.", teile: ["Кто э́то?", "Э́то моя́ сестра́.", "А э́то её муж?", "Да, э́то её муж."], erklaerung: "Frage, Antwort, Nachfrage mit её, Bestätigung." }
      ]
    }
  ],
  details: {
    familie: {
      titel: "Mehr Familienwörter für den Alltag",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch", "Hinweis"],
          zeilen: [
            ["ма́ма, па́па", "Mama, Papa", "im Alltag üblicher als мать, оте́ц"],
            ["роди́тели", "Eltern", "nur Mehrzahl"],
            ["де́ти", "Kinder", "Mehrzahl von ребёнок"],
            ["семья́", "Familie", "weiblich: моя́ семья́"]
          ]
        },
        {
          typ: "text",
          html: "<p>Wörter wie Tante, Onkel, Cousin oder Enkel kommen in Anki in späteren Wortblöcken. " +
            "In vielen Familien aus Zentralasien nennt man ältere Verwandte auch liebevoll mit Kosenamen oder usbekischen Wörtern. Frag am besten deine Familie, wie sie es hält.</p>"
        }
      ],
      merke: [
        "ма́ма und па́па im Alltag, мать und оте́ц eher förmlich.",
        "семья́ ist weiblich, роди́тели nur Mehrzahl."
      ]
    }
  },
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "input", satz: "Где ба́бушка? – Вот ___.", frage: "Ergänze das Pronomen (он, она́, оно́ oder они́).", antworten: ["она́"], erklaerung: "ба́бушка ist weiblich: она́." },
      { typ: "mc", frage: "Welche Reihe ist richtig?", optionen: ["мой сын, моя́ дочь, мои́ де́ти", "моя́ сын, мой дочь, моё де́ти", "мой сын, мой дочь, мой де́ти"], richtig: 0, erklaerung: "сын männlich, дочь weiblich, де́ти Mehrzahl." },
      { typ: "input", satz: "Э́то на́ши роди́тели.", frage: "Übersetze ins Deutsche.", antworten: ["Das sind unsere Eltern"], erklaerung: "на́ши, weil роди́тели Mehrzahl ist." }
    ]
  },
  wiederholung: [
    { lektion: "5", typ: "mc", wort: "кни́га", frage: "Wie lautet die Mehrzahl?", optionen: ["кни́ги", "кни́гы", "кни́га", "кни́гов"], richtig: 0, erklaerung: "Nach г steht nie ы, deshalb кни́ги." },
    { lektion: "5", typ: "mc", wort: "ребёнок", frage: "Wie lautet die Mehrzahl?", optionen: ["де́ти", "ребёнки", "ребёнка", "ребёнокы"], richtig: 0, erklaerung: "Die Mehrzahl ist ein ganz anderes Wort: де́ти." },
    { lektion: "4", typ: "mc", frage: "Du sprichst mit der Ärztin. Was sagst du?", optionen: ["вы", "ты"], richtig: 0, erklaerung: "Fremde und Menschen im Beruf spricht man mit вы an." },
    { lektion: "D1", typ: "mc", satz: "Я Ди́ма. А ты Макс?", frage: "Was bedeutet das?", optionen: ["Ich bin Dima. Und du bist Max?", "Ich heiße Max. Und du?", "Das ist Dima und Max."], richtig: 0, erklaerung: "я = ich, ты = du. Das „bin/bist“ fehlt wie immer im Präsens." }
  ]
});
