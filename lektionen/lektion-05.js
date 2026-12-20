// Lektion 5: Genus und Plural der Nomen. Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 6 (стол, стул, дверь, ко́мната, маши́на, письмо́, телефо́н, ку́хня, кварти́ра, у́лица, ребёнок, де́ти, друг, пробле́ма …) und früher.
// Neu eingeführt: Pluralformen, dazu друзья́ und сту́лья als unregelmäßige Formen.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "5",
  einleitung:
    "<p>In Lektion 3 hast du gesehen, dass das Wortende das Geschlecht verrät. Jetzt wendest du das an und lernst die <strong>Mehrzahl</strong> (Plural). " +
    "Die gute Nachricht: Für die meisten Wörter gibt es nur zwei Endungen, <strong>-ы/-и</strong> und <strong>-а/-я</strong>.</p>",
  abschnitte: [
    {
      titel: "Genus sicher erkennen",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Endung", "Geschlecht", "Beispiele aus diesem Block"],
          zeilen: [
            ["Konsonant", "männlich", "стол, стул, телефо́н, друг"],
            ["-а / -я", "weiblich", "ко́мната, маши́на, кварти́ра, у́лица, ку́хня"],
            ["-о / -е", "sächlich", "письмо́, окно́"],
            ["-ь", "mitlernen", "дверь (weiblich), день (männlich)"]
          ]
        },
        {
          typ: "text",
          html: "<p>Das Geschlecht brauchst du ab jetzt ständig, denn danach richten sich später Wörter wie „mein“ oder „neu“. " +
            "Deshalb lohnt es sich, bei Wörtern auf -ь das Geschlecht in Anki gleich mitzulernen.</p>"
        }
      ],
      merke: [
        "Konsonant männlich, -а/-я weiblich, -о/-е sächlich.",
        "-ь: mitlernen, zum Beispiel дверь ist weiblich."
      ],
      links: [{ typ: "lektion", ziel: "3", text: "Siehe auch: Lektion 3 · Drei Geschlechter" }],
      aufgaben: [
        { typ: "mc", wort: "маши́на", frage: "Welches Geschlecht hat dieses Wort?", optionen: ["männlich", "weiblich", "sächlich"], richtig: 1, erklaerung: "маши́на endet auf -а, also weiblich." },
        { typ: "mc", wort: "письмо́", frage: "Welches Geschlecht hat dieses Wort?", optionen: ["männlich", "weiblich", "sächlich"], richtig: 2, erklaerung: "письмо́ endet auf -о, also sächlich." },
        { typ: "mc", wort: "телефо́н", frage: "Welches Geschlecht hat dieses Wort?", optionen: ["männlich", "weiblich", "sächlich"], richtig: 0, erklaerung: "телефо́н endet auf н, ein Konsonant, also männlich." },
        { typ: "mc", wort: "ку́хня", frage: "Welches Geschlecht hat dieses Wort?", optionen: ["männlich", "weiblich", "sächlich"], richtig: 1, erklaerung: "ку́хня endet auf -я, also weiblich." },
        { typ: "mc", wort: "дверь", frage: "Welches Geschlecht hat dieses Wort?", optionen: ["männlich", "weiblich", "sächlich"], richtig: 1, erklaerung: "дверь ist weiblich. Bei -ь muss man es wissen." },
        { typ: "input", wort: "кварти́ра", frage: "Was bedeutet dieses Wort? (auf Deutsch)", antworten: ["Wohnung"], erklaerung: "кварти́ра = die Wohnung." },
        { typ: "input", wort: "у́лица", frage: "Was bedeutet dieses Wort? (auf Deutsch)", antworten: ["Straße", "Strasse", "Gasse"], erklaerung: "у́лица = die Straße." }
      ]
    },
    {
      titel: "Plural mit -ы und -и",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Männliche Wörter auf Konsonant bekommen <strong>-ы</strong>, weibliche auf -а tauschen das а gegen <strong>-ы</strong>. " +
            "Wörter auf -я, -й und -ь tauschen die Endung gegen <strong>-и</strong>.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Einzahl", "Mehrzahl", "Regel"],
          zeilen: [
            ["стол", "стол<b>ы́</b>", "Konsonant + ы"],
            ["телефо́н", "телефо́н<b>ы</b>", "Konsonant + ы"],
            ["ко́мната", "ко́мнат<b>ы</b>", "а → ы"],
            ["маши́на", "маши́н<b>ы</b>", "а → ы"],
            ["ку́хня", "ку́хн<b>и</b>", "я → и"],
            ["дверь", "две́р<b>и</b>", "ь → и"],
            ["музе́й", "музе́<b>и</b>", "й → и"]
          ]
        },
        {
          typ: "text",
          html: "<p><strong>Rechtschreibregel:</strong> Nach den sieben Buchstaben <strong>г к х ж ш щ ч</strong> schreibt man nie ы, sondern <strong>и</strong>. " +
            "Darum heißt es кни́ги (nicht кни́гы) und па́рки (nicht па́ркы).</p>"
        }
      ],
      merke: [
        "Konsonant + ы, -а → -ы, -я/-ь → -и.",
        "Nach г к х ж ш щ ч immer и statt ы: кни́ги, па́рки.",
        "Die Betonung kann wandern: стол → столы́."
      ],
      links: [{ typ: "detail", ziel: "regel7", text: "Ausführlich erklärt: die Regel mit den sieben Buchstaben" }],
      aufgaben: [
        { typ: "input", wort: "маши́на", frage: "Wie lautet die Mehrzahl?", antworten: ["маши́ны"], erklaerung: "-а wird zu -ы: маши́ны." },
        { typ: "input", wort: "кни́га", frage: "Wie lautet die Mehrzahl?", antworten: ["кни́ги"], erklaerung: "Nach г steht nie ы, deshalb кни́ги." },
        { typ: "raster", frage: "Bilde die Mehrzahl.", kopf: ["Einzahl", "Mehrzahl"], zeilen: [["стол", ["столы́"]], ["ко́мната", ["ко́мнаты"]], ["ку́хня", ["ку́хни"]]], erklaerung: "Konsonant + ы (столы́), -а → -ы (ко́мнаты), -я → -и (ку́хни)." },
        { typ: "input", wort: "дверь", frage: "Wie lautet die Mehrzahl?", antworten: ["две́ри"], erklaerung: "-ь wird zu -и: две́ри." },
        { typ: "mc", wort: "парк", frage: "Wie lautet die Mehrzahl?", optionen: ["па́рки", "па́ркы", "па́рка"], richtig: 0, erklaerung: "парк endet auf к, danach immer и: па́рки." },
        { typ: "reihenfolge", frage: "Bilde die Mehrzahl von стол: „Tische“", teile: ["стол", "ы́"], erklaerung: "стол + ы = столы́. Die Betonung wandert auf die Endung." },
        { typ: "reihenfolge", frage: "Bilde die Mehrzahl von ко́мната: „Zimmer“ (Mehrzahl)", teile: ["ко́мнат", "ы"], erklaerung: "а fällt weg, dafür kommt ы: ко́мнаты." },
        {
          typ: "mc", frage: "Fehler finden: Welche Mehrzahl ist falsch geschrieben?",
          optionen: ["кни́гы", "столы́", "ку́хни", "кварти́ры"], richtig: 0,
          erklaerung: "Nach г schreibt man и: richtig ist кни́ги."
        },
        { typ: "input", wort: "телефо́ны", frage: "Was bedeutet das? (auf Deutsch)", antworten: ["Telefone", "Handys", "Telefonnummern"], erklaerung: "телефо́ны ist die Mehrzahl von телефо́н." },
        { typ: "input", wort: "пробле́мы", frage: "Was bedeutet das? (auf Deutsch)", antworten: ["Probleme"], erklaerung: "пробле́ма → пробле́мы, а wird zu ы." }
      ]
    },
    {
      titel: "Plural mit -а und Ausnahmen",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Sächliche Wörter auf -о bekommen im Plural <strong>-а</strong>, Wörter auf -е bekommen <strong>-я</strong>. Fast immer wandert dabei die Betonung.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Einzahl", "Mehrzahl", "Hinweis"],
          zeilen: [
            ["окно́", "о́кн<b>а</b>", "о → а, Betonung nach vorn"],
            ["письмо́", "пи́сьм<b>а</b>", "о → а, Betonung nach vorn"],
            ["сло́во", "слов<b>а́</b>", "о → а, Betonung nach hinten"],
            ["ме́сто", "мест<b>а́</b>", "о → а, Betonung nach hinten"],
            ["мо́ре", "мор<b>я́</b>", "е → я, Betonung nach hinten"]
          ]
        },
        {
          typ: "tabelle",
          titel: "Häufige Ausnahmen: einfach mitlernen",
          kopf: ["Einzahl", "Mehrzahl", "Deutsch"],
          zeilen: [
            ["дом", "дом<b>а́</b>", "Häuser (männlich, aber -а)"],
            ["го́род", "город<b>а́</b>", "Städte (männlich, aber -а)"],
            ["стул", "сту́л<b>ья</b>", "Stühle"],
            ["друг", "дру<b>зья́</b>", "Freunde"],
            ["ребёнок", "де́ти", "Kinder (ganz anderes Wort)"],
            ["челове́к", "лю́ди", "Menschen (ganz anderes Wort)"]
          ]
        }
      ],
      merke: [
        "Sächlich -о → -а: окно́ → о́кна, сло́во → слова́.",
        "Ausnahmen mitlernen: дома́, города́, де́ти, лю́ди, друзья́.",
        "In Anki und im Wörterbuch steht meist nur die Einzahl."
      ],
      aufgaben: [
        { typ: "input", wort: "окно́", frage: "Wie lautet die Mehrzahl?", antworten: ["о́кна"], erklaerung: "о → а, die Betonung springt nach vorn: о́кна." },
        { typ: "mc", wort: "письмо́", frage: "Wie lautet die Mehrzahl?", optionen: ["пи́сьма", "письмы́", "письми́", "письмо́"], richtig: 0, erklaerung: "о → а: пи́сьма." },
        { typ: "input", wort: "ребёнок", frage: "Wie lautet die Mehrzahl?", antworten: ["де́ти"], erklaerung: "Die Mehrzahl ist ein ganz anderes Wort: де́ти." },
        { typ: "input", wort: "дом", frage: "Wie lautet die Mehrzahl?", antworten: ["дома́"], erklaerung: "дом gehört zu den Ausnahmen mit -а: дома́." },
        { typ: "mc", wort: "друзья́", frage: "Welche Einzahl gehört dazu?", optionen: ["друг", "друго́й", "дру́жба"], richtig: 0, erklaerung: "друг → друзья́ ist unregelmäßig." },
        { typ: "input", wort: "де́ти", frage: "Was bedeutet das? (auf Deutsch)", antworten: ["Kinder"], erklaerung: "де́ти = Kinder, Mehrzahl von ребёнок." },
        { typ: "input", satz: "Вот пи́сьма.", frage: "Übersetze ins Deutsche.", antworten: ["Hier sind Briefe", "Hier sind die Briefe", "Da sind Briefe", "Da sind die Briefe"], erklaerung: "вот = hier (sind), пи́сьма = Briefe, Mehrzahl von письмо́." },
        { typ: "mc", frage: "Fehler finden: Welche Mehrzahl ist falsch?", optionen: ["го́роды", "города́", "о́кна", "де́ти"], richtig: 0, erklaerung: "го́род ist eine Ausnahme mit -а: richtig ist города́." }
      ]
    },
    {
      titel: "Plural im Satz",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Auch im Plural brauchst du kein „sind“ und keinen Artikel. Э́то bleibt gleich, egal ob eins oder viele.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Э́то стол.", "Das ist ein Tisch."],
            ["Э́то столы́.", "Das sind Tische."],
            ["Там де́ти.", "Dort sind Kinder."],
            ["Здесь ко́мнаты и ку́хня.", "Hier sind Zimmer und eine Küche."]
          ]
        }
      ],
      merke: ["Э́то столы́. = Das sind Tische. Э́то bleibt immer gleich."],
      aufgaben: [
        { typ: "input", satz: "Э́то столы́.", frage: "Übersetze ins Deutsche.", antworten: ["Das sind Tische", "Das sind die Tische", "Dies sind Tische"], erklaerung: "столы́ ist Mehrzahl, also „Das sind Tische“." },
        { typ: "input", satz: "Там де́ти.", frage: "Übersetze ins Deutsche.", antworten: ["Dort sind Kinder", "Da sind Kinder", "Dort sind die Kinder", "Da sind die Kinder", "Da drüben sind Kinder"], erklaerung: "там = dort, де́ти = Kinder." },
        { typ: "reihenfolge", frage: "Bilde den Satz: „Hier sind Zimmer und eine Küche.“", teile: ["Здесь", "ко́мнаты", "и", "ку́хня."], erklaerung: "Здесь ко́мнаты и ку́хня. Ohne „sind“, ohne Artikel." },
        { typ: "input", satz: "Э́то ___ .", frage: "„Das sind Autos.“ Ergänze die Form von маши́на.", antworten: ["маши́ны"], erklaerung: "Mehrzahl von маши́на: маши́ны." },
        { typ: "mc", satz: "Вот о́кна.", frage: "Was bedeutet das?", optionen: ["Hier sind die Fenster.", "Hier ist ein Fenster.", "Die Fenster sind dort."], richtig: 0, erklaerung: "вот = hier (ist/sind), о́кна = Fenster (Mehrzahl)." }
      ]
    },
    {
      titel: "Mehrzahl auf -ья: бра́тья, сту́лья",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Einige männliche Wörter bilden die Mehrzahl mit <strong>-ья</strong>. Es sind wenige, aber sehr häufige, darunter Familienwörter.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Einzahl", "Mehrzahl", "Bedeutung"],
          zeilen: [
            ["брат", "бра́т<b>ья</b>", "Brüder"],
            ["стул", "сту́л<b>ья</b>", "Stühle"],
            ["лист", "ли́ст<b>ья</b>", "Blätter (am Baum)"],
            ["сын", "сынов<b>ья́</b>", "Söhne"],
            ["муж", "муж<b>ья́</b>", "Ehemänner"],
            ["друг", "друз<b>ья́</b>", "Freunde (г wird з)"]
          ]
        },
        {
          typ: "text",
          html: "<p>Diese Wörter haben auch im Genitiv Mehrzahl eigene Formen (бра́тьев, друзе́й), das kommt in Lektion 16.</p>"
        }
      ],
      merke: [
        "брат → бра́тья, стул → сту́лья, сын → сыновья́, муж → мужья́, друг → друзья́.",
        "Diese Formen einzeln mitlernen."
      ],
      aufgaben: [
        { typ: "raster", frage: "Bilde die Mehrzahl.", kopf: ["Einzahl", "Mehrzahl"], zeilen: [["брат", ["бра́тья"]], ["стул", ["сту́лья"]], ["сын", ["сыновья́"]], ["друг", ["друзья́"]]], erklaerung: "Mehrzahl mit -ья, bei сын mit -овья́, bei друг mit з." },
        { typ: "input", satz: "Э́то ___ .", frage: "„Das sind Brüder.“ Ergänze.", antworten: ["бра́тья"], erklaerung: "брат → бра́тья." },
        { typ: "mc", wort: "бра́тья", frage: "Fehler finden: Welcher Satz ist falsch?", optionen: ["Э́то бра́ты.", "Э́то бра́тья.", "Э́то друзья́."], richtig: 0, erklaerung: "брат hat die Mehrzahl бра́тья." },
        { typ: "input", satz: "Где сту́лья?", frage: "Übersetze ins Deutsche.", antworten: ["Wo sind die Stühle"], erklaerung: "стул → сту́лья." }
      ]
    }
  ],
  details: {
    regel7: {
      titel: "Die Regel mit den sieben Buchstaben",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Nach <strong>г, к, х</strong> und nach den Zischlauten <strong>ж, ш, щ, ч</strong> schreibt man im Russischen nie ы, sondern immer и. " +
            "Diese Regel gilt überall, nicht nur im Plural. Du begegnest ihr später noch oft, zum Beispiel bei Adjektiven.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Einzahl", "Mehrzahl", "Buchstabe davor"],
          zeilen: [
            ["кни́га", "кни́г<b>и</b>", "г"],
            ["парк", "па́рк<b>и</b>", "к"],
            ["ба́бушка", "ба́бушк<b>и</b>", "к"],
            ["у́лица", "у́лиц<b>ы</b>", "ц (gehört nicht dazu)"]
          ]
        },
        {
          typ: "text",
          html: "<p>Merkhilfe: „<strong>G</strong>ute <strong>K</strong>inder <strong>H</strong>aben" +
            " <strong>Sch</strong>okolade“ deckt г, к, х und ш ab. Die Zischlaute ж, ч, щ merkst du dir dazu. Das ц gehört nicht dazu, darum у́лицы.</p>"
        }
      ],
      merke: [
        "Nach г к х ж ш щ ч: и statt ы.",
        "ц zählt nicht dazu: у́лицы."
      ]
    }
  },
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Welche Mehrzahl ist richtig?", optionen: ["ко́мнаты, о́кна, две́ри", "ко́мнати, окны́, две́ры", "ко́мнаты, окно́, дверь"], richtig: 0, erklaerung: "а → ы, о → а, ь → и." },
      { typ: "input", wort: "у́лица", frage: "Wie lautet die Mehrzahl?", antworten: ["у́лицы"], erklaerung: "ц gehört nicht zu den sieben Buchstaben, darum у́лицы." }
    ]
  },
  wiederholung: [
    { lektion: "4", typ: "input", satz: "Как тебя́ зову́т?", frage: "Übersetze ins Deutsche.", antworten: ["Wie heißt du", "Wie ist dein Name"], erklaerung: "тебя́ gehört zu ты, also „Wie heißt du?“." },
    { lektion: "4", typ: "mc", frage: "Es ist 20 Uhr, du kommst zu Besuch. Welcher Gruß passt?", optionen: ["До́брый ве́чер!", "До́брое у́тро!", "До свида́ния!", "Пока́!"], richtig: 0, erklaerung: "ве́чер = Abend, also До́брый ве́чер!" },
    { lektion: "D1", typ: "mc", satz: "Ну, сего́дня не о́чень.", frage: "Wie geht es Dima?", optionen: ["heute nicht so gut", "sehr gut", "heute sehr gut"], richtig: 0, erklaerung: "не о́чень = nicht sehr, also „nicht so gut“." },
    { lektion: "3", typ: "mc", wort: "вре́мя", frage: "Welches Geschlecht hat dieses Wort?", optionen: ["männlich", "weiblich", "sächlich"], richtig: 2, erklaerung: "вре́мя endet auf -мя und ist deshalb sächlich, nicht weiblich." }
  ]
});
