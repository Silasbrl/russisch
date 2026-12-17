// Lektion 2: Zahlen 0 bis 20 und erste Sätze. Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 2 (Zahlen, что, кто, вот, там, здесь) und Block 1 (ма́ма, па́па, дом, чай …).
// Eingaben nur auf Deutsch; Russisch wird nur durch Antippen gebildet (mit dem Nutzer abgestimmt).
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "2",
  einleitung:
    "<p>In dieser Lektion lernst du die Zahlen bis 20 und deine ersten Sätze: " +
    "<strong>Э́то дом.</strong> (Das ist ein Haus.) und die Fragen <strong>Кто э́то?</strong> (Wer ist das?) " +
    "und <strong>Что э́то?</strong> (Was ist das?).</p>" +
    "<p>Die Lesehilfen in den Tabellen sind nur ungefähr. Die echte Aussprache hörst du in Anki.</p>",
  abschnitte: [
    {
      titel: "Zahlen 0 bis 10",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Zahl", "Russisch", "Lesehilfe"],
          zeilen: [
            ["0", "ноль", "nol"],
            ["1", "оди́н", "adin"],
            ["2", "два", "dwa"],
            ["3", "три", "tri"],
            ["4", "четы́ре", "tschetyrje"],
            ["5", "пять", "pjat"],
            ["6", "шесть", "schest"],
            ["7", "семь", "sjem"],
            ["8", "во́семь", "wossjem"],
            ["9", "де́вять", "djewjat"],
            ["10", "де́сять", "djessjat"]
          ]
        },
        {
          typ: "text",
          html: "<p>Das <em>ь</em> am Ende von пять, шесть, семь … hat keinen eigenen Laut. Es macht den Konsonanten davor weich. " +
            "Bei оди́н ist das erste о unbetont und klingt deshalb wie a: „adin“.</p>"
        }
      ],
      merke: [
        "1 bis 3: оди́н, два, три. 4 bis 6: четы́ре, пять, шесть.",
        "7 bis 10: семь, во́семь, де́вять, де́сять. Null: ноль.",
        "Unbetontes о klingt wie a (оди́н = „adin“)."
      ],
      links: [{ typ: "lektion", ziel: "1", text: "Siehe auch: Lektion 1 · unbetontes о und das Zeichen ь" }],
      aufgaben: [
        {
          typ: "input", wort: "три", frage: "Welche Zahl ist das? (Ziffer oder Wort)",
          antworten: ["3", "drei"],
          erklaerung: "три = 3. Leicht zu merken: klingt fast wie „drei“."
        },
        {
          typ: "input", wort: "пять", frage: "Welche Zahl ist das? (Ziffer oder Wort)",
          antworten: ["5", "fünf"],
          erklaerung: "пять = 5. Das ь am Ende macht das т weich: „pjat“."
        },
        {
          typ: "input", wort: "семь", frage: "Welche Zahl ist das? (Ziffer oder Wort)",
          antworten: ["7", "sieben"],
          erklaerung: "семь = 7. Nicht verwechseln mit во́семь = 8."
        },
        {
          typ: "input", wort: "де́сять", frage: "Welche Zahl ist das? (Ziffer oder Wort)",
          antworten: ["10", "zehn"],
          erklaerung: "де́сять = 10. Fast gleich wie де́вять (9), nur с statt в."
        },
        {
          typ: "input", wort: "четы́ре", frage: "Welche Zahl ist das? (Ziffer oder Wort)",
          antworten: ["4", "vier"],
          erklaerung: "четы́ре = 4, „tschetyrje“. Betont wird das ы."
        },
        {
          typ: "mc", wort: "8", frage: "Wie heißt diese Zahl auf Russisch?",
          optionen: ["во́семь", "семь", "де́вять", "шесть"], richtig: 0,
          erklaerung: "8 = во́семь. Es steckt семь (7) darin, mit во- davor."
        },
        {
          typ: "input", wort: "ноль", frage: "Welche Zahl ist das? (Ziffer oder Wort)",
          antworten: ["0", "null"],
          erklaerung: "ноль = 0, wie das deutsche „Null“."
        },
        {
          typ: "mc", wort: "оди́н", frage: "Wie klingt das erste о in diesem Wort?",
          optionen: ["wie a", "wie o", "wie u", "gar nicht"], richtig: 0,
          erklaerung: "Betont ist das и. Das unbetonte о davor klingt wie a: „adin“."
        },
        {
          typ: "reihenfolge", frage: "Bring die Buchstaben in die richtige Reihenfolge: „zwei“",
          teile: ["д", "в", "а"], trenner: "",
          erklaerung: "два = 2, „dwa“."
        }
      ]
    },
    {
      titel: "Zahlen 11 bis 20",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Die Zahlen 11 bis 19 sind nach einem Muster gebaut: Zahl von 1 bis 9 plus <strong>-на́дцать</strong>. " +
            "Das bedeutet ungefähr „auf zehn“: трина́дцать ist „drei auf zehn“, also 13. Das д in -дцать hört man kaum: „-nazat“.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Zahl", "Russisch", "Achtung"],
          zeilen: [
            ["11", "оди́н<b>надцать</b>", "Betonung bleibt auf и"],
            ["12", "две<b>на́дцать</b>", "две- statt два-"],
            ["13", "три<b>на́дцать</b>", ""],
            ["14", "четы́р<b>надцать</b>", "четы́ре ohne -е"],
            ["15", "пят<b>на́дцать</b>", "ohne ь"],
            ["16", "шест<b>на́дцать</b>", "ohne ь, т kaum hörbar"],
            ["17", "сем<b>на́дцать</b>", "ohne ь"],
            ["18", "восем<b>на́дцать</b>", "ohne ь"],
            ["19", "девят<b>на́дцать</b>", "ohne ь"],
            ["20", "два́<b>дцать</b>", "два + дцать (zwei Zehner)"]
          ]
        }
      ],
      merke: [
        "11 bis 19: Zahl + -на́дцать („auf zehn“).",
        "Das ь fällt weg: пять → пятна́дцать.",
        "12 = двена́дцать (две-), 20 = два́дцать (два-)."
      ],
      links: [{ typ: "detail", ziel: "kto", text: "Ausführlich erklärt: wie sich 11 bis 19 zusammensetzen" }],
      aufgaben: [
        {
          typ: "raster", frage: "Welche Zahlen sind das? Schreibe die Ziffern.",
          kopf: ["Russisch", "Zahl"],
          zeilen: [["трина́дцать", ["13", "dreizehn"]], ["оди́ннадцать", ["11", "elf"]], ["шестна́дцать", ["16", "sechzehn"]]],
          erklaerung: "Grundzahl + на́дцать: три → 13, оди́н → 11, шесть → 16."
        },
        {
          typ: "input", wort: "пятна́дцать", frage: "Welche Zahl ist das? (Ziffer oder Wort)",
          antworten: ["15", "fünfzehn"],
          erklaerung: "пять + на́дцать = 15. Das ь von пять fällt weg."
        },
        {
          typ: "input", wort: "два́дцать", frage: "Welche Zahl ist das? (Ziffer oder Wort)",
          antworten: ["20", "zwanzig"],
          erklaerung: "два́дцать = 20, wörtlich „zwei Zehner“. Ohne на!"
        },
        {
          typ: "input", wort: "восемна́дцать", frage: "Welche Zahl ist das? (Ziffer oder Wort)",
          antworten: ["18", "achtzehn"],
          erklaerung: "во́семь + на́дцать = 18."
        },
        {
          typ: "input", wort: "девятна́дцать", frage: "Welche Zahl ist das? (Ziffer oder Wort)",
          antworten: ["19", "neunzehn"],
          erklaerung: "де́вять + на́дцать = 19."
        },
        {
          typ: "mc", frage: "Fehler finden: Welche Schreibung für 12 ist richtig?",
          optionen: ["двена́дцать", "двана́дцать", "двенна́дцать"], richtig: 0,
          erklaerung: "12 = двена́дцать mit две-. Nur 20 hat два-: два́дцать."
        },
        {
          typ: "mc", frage: "Fehler finden: Welche Schreibung für 15 ist richtig?",
          optionen: ["пятьна́дцать", "пятна́дцать", "пятна́цать"], richtig: 1,
          erklaerung: "пятна́дцать: Das ь von пять fällt weg, das д bleibt in der Schrift stehen."
        },
        {
          typ: "mc", wort: "-на́дцать", frage: "Was bedeutet diese Endung ungefähr?",
          optionen: ["„auf zehn“ (11 bis 19)", "„mal zehn“", "„minus zehn“", "„hundert“"], richtig: 0,
          erklaerung: "-на́дцать heißt ungefähr „auf zehn“: оди́ннадцать = „eins auf zehn“ = 11."
        },
        {
          typ: "reihenfolge", frage: "Setze die Zahl 14 aus den Teilen zusammen.",
          teile: ["четы́р", "на", "дцать"], trenner: "",
          erklaerung: "четы́рнадцать: четы́ре verliert das -е, dann kommt -на́дцать."
        }
      ]
    },
    {
      titel: "Э́то … (Das ist …)",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Russisch braucht in solchen Sätzen <strong>kein „ist“</strong> und <strong>keine Artikel</strong> (ein, der, die, das). " +
            "Э́то дом. heißt wörtlich „Das Haus.“ und bedeutet „Das ist ein Haus.“</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Russisch", "wörtlich", "Deutsch"],
          zeilen: [
            ["Э́то дом.", "Das Haus.", "Das ist ein Haus."],
            ["Э́то ма́ма.", "Das Mama.", "Das ist Mama."],
            ["Вот чай.", "Hier Tee.", "Hier ist der Tee."],
            ["Здесь банк.", "Hier Bank.", "Hier ist eine Bank."],
            ["Там парк.", "Dort Park.", "Dort ist ein Park."]
          ]
        },
        {
          typ: "text",
          html: "<p><strong>вот</strong> sagt man, wenn man auf etwas zeigt („Hier ist …!“, „Da ist …!“). " +
            "<strong>здесь</strong> heißt einfach „hier“ (an diesem Ort), <strong>там</strong> heißt „dort“.</p>"
        }
      ],
      merke: [
        "Kein „ist“, keine Artikel: Э́то дом. = Das ist ein Haus.",
        "вот = hier ist / da ist (zeigen), здесь = hier, там = dort."
      ],
      aufgaben: [
        {
          typ: "input", satz: "Э́то дом.", frage: "Übersetze ins Deutsche.",
          antworten: ["Das ist ein Haus", "Das ist das Haus", "Das ist Haus", "Dies ist ein Haus", "Das ist ein Zuhause"],
          erklaerung: "Kein „ist“ und kein Artikel im Russischen, im Deutschen musst du beides ergänzen."
        },
        {
          typ: "input", satz: "Там парк.", frage: "Übersetze ins Deutsche.",
          antworten: ["Dort ist ein Park", "Da ist ein Park", "Dort ist der Park", "Da ist der Park", "Dort ist Park", "Da drüben ist ein Park", "Dort gibt es einen Park"],
          erklaerung: "там = dort. Das „ist“ ergänzt du im Deutschen."
        },
        {
          typ: "input", satz: "Здесь банк.", frage: "Übersetze ins Deutsche.",
          antworten: ["Hier ist eine Bank", "Hier ist die Bank", "Hier ist Bank", "Hier gibt es eine Bank"],
          erklaerung: "здесь = hier, банк = Bank."
        },
        {
          typ: "mc", frage: "Wie sagt man „Das ist Papa.“?",
          optionen: ["Э́то па́па.", "Там па́па.", "Вот ма́ма."], richtig: 0,
          erklaerung: "Э́то па́па. Nur zwei Wörter, das „ist“ fehlt auf Russisch."
        },
        {
          typ: "mc", satz: "___ ма́ма!", frage: "Mama kommt gerade herein, du zeigst auf sie. Welches Wort passt?",
          optionen: ["Вот", "Что", "Кто"], richtig: 0,
          erklaerung: "Вот ма́ма! = Da ist Mama! вот benutzt man beim Zeigen."
        },
        {
          typ: "reihenfolge", frage: "Bilde den Satz: „Dort sind Mama und Papa.“",
          teile: ["Там", "ма́ма", "и", "па́па."],
          erklaerung: "Там ма́ма и па́па. Auch hier kein „sind“. и = und."
        },
        {
          typ: "reihenfolge", frage: "Bilde den Satz: „Hier sind Tee und Saft.“",
          teile: ["Вот", "чай", "и", "сок."],
          erklaerung: "Вот чай и сок. Man zeigt auf beides, deshalb вот."
        }
      ]
    },
    {
      titel: "Кто э́то? Что э́то?",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Frage", "wofür", "Beispiel"],
          zeilen: [
            ["Кто э́то? (Wer ist das?)", "Menschen und Tiere", "Э́то па́па. Э́то кот."],
            ["Что э́то? (Was ist das?)", "Dinge, Essen, Orte", "Э́то чай. Э́то парк."]
          ]
        },
        {
          typ: "text",
          html: "<p>Achtung: что spricht man „schto“, das ч klingt hier wie ш.</p>" +
            "<p>Eine Ja-Nein-Frage braucht kein Fragewort und keine andere Wortstellung. Nur die Stimme geht nach oben: " +
            "<strong>Э́то чай?</strong> (Ist das Tee?) – <strong>Да, э́то чай.</strong> oder <strong>Нет, э́то сок.</strong></p>"
        }
      ],
      merke: [
        "кто für Menschen und Tiere (auch кот!), что für Dinge.",
        "что spricht man „schto“.",
        "Ja-Nein-Frage: gleicher Satz, nur die Stimme geht hoch. Э́то чай?"
      ],
      links: [
        { typ: "detail", ziel: "kto", text: "Ausführlich erklärt: кто bei Tieren und Fragen ohne Fragewort" },
        { typ: "lektion", ziel: "D1", text: "Vorschau: Dialog 1 · Begrüßen und sich vorstellen" }
      ],
      aufgaben: [
        {
          typ: "mc", satz: "___ э́то? – Э́то ма́ма.", frage: "Welches Fragewort passt?",
          optionen: ["Кто", "Что"], richtig: 0,
          erklaerung: "Mama ist ein Mensch, also кто."
        },
        {
          typ: "mc", satz: "___ э́то? – Э́то хлеб.", frage: "Welches Fragewort passt?",
          optionen: ["Кто", "Что"], richtig: 1,
          erklaerung: "Brot ist ein Ding, also что."
        },
        {
          typ: "mc", satz: "___ э́то? – Э́то кот.", frage: "Welches Fragewort passt?",
          optionen: ["Кто", "Что"], richtig: 0,
          erklaerung: "Auch für Tiere fragt man mit кто: Кто э́то? – Э́то кот."
        },
        {
          typ: "input", satz: "Что э́то?", frage: "Übersetze ins Deutsche.",
          antworten: ["Was ist das", "Was ist das da", "Was ist dies"],
          erklaerung: "что = was, э́то = das. Das „ist“ fehlt wieder."
        },
        {
          typ: "input", satz: "Кто э́то?", frage: "Übersetze ins Deutsche.",
          antworten: ["Wer ist das", "Wer ist das da", "Wer ist dies"],
          erklaerung: "кто = wer."
        },
        {
          typ: "mc", wort: "что", frage: "Wie spricht man dieses Wort aus?",
          optionen: ["schto", "tschto", "kto", "tscho"], richtig: 0,
          erklaerung: "что ist eine Ausnahme: ч klingt hier wie ш, also „schto“."
        },
        {
          typ: "mc", satz: "Э́то сок?", frage: "Welche Antwort passt?",
          optionen: ["Да, э́то сок.", "Кто э́то?", "Там парк."], richtig: 0,
          erklaerung: "Э́то сок? ist eine Ja-Nein-Frage (Ist das Saft?). Antwort: Да, э́то сок."
        },
        {
          typ: "input", satz: "Э́то чай? – Нет, э́то сок.", frage: "Übersetze die Antwort ins Deutsche.",
          antworten: ["Nein, das ist Saft", "Nein, das ist ein Saft", "Nein, das ist der Saft", "Nein, das ist Saft.", "Nein, es ist Saft", "Nein, dies ist Saft"],
          erklaerung: "нет = nein, сок = Saft."
        },
        {
          typ: "reihenfolge", frage: "Bring den Mini-Dialog in die richtige Reihenfolge.",
          teile: ["Кто э́то?", "Э́то па́па.", "А что э́то?", "Э́то чай."],
          erklaerung: "Erst „Wer ist das?“ – „Das ist Papa.“, dann „Und was ist das?“ – „Das ist Tee.“ а heißt hier „und“."
        }
      ]
    }
  ],
  details: {
    kto: {
      titel: "Zahlen 11 bis 19, кто und Fragen genauer",
      erklaerung: [
        {
          typ: "tabelle",
          titel: "So setzen sich 11 bis 19 zusammen",
          kopf: ["Grundzahl", "+ -на́дцать", "Was passiert"],
          zeilen: [
            ["оди́н (1)", "оди́ннадцать (11)", "оди́н + на́дцать, daher нн"],
            ["два (2)", "двена́дцать (12)", "а wird zu е"],
            ["четы́ре (4)", "четы́рнадцать (14)", "-е fällt weg"],
            ["пять (5) … де́вять (9)", "пятна́дцать … девятна́дцать", "ь fällt weg"]
          ]
        },
        {
          typ: "text",
          html: "<p><strong>кто bei Tieren:</strong> Im Deutschen fragt man bei einer Katze eher „Was ist das?“. " +
            "Im Russischen gilt alles Lebendige mit eigenem Willen als „wer“: Кто э́то? – Э́то кот. Für Dinge, Essen und Orte nimmt man что.</p>" +
            "<p><strong>Fragen ohne Fragewort:</strong> Der Satz bleibt Wort für Wort gleich. Э́то чай. (Aussage) und Э́то чай? (Frage) " +
            "unterscheiden sich nur in der Stimme: bei der Frage geht sie auf dem gefragten Wort hoch.</p>" +
            "<p><strong>Zahlen mit Nomen</strong> (zum Beispiel „zwei Katzen“) verändern das Nomen. Das kommt später, in den Lektionen zu den Fällen. " +
            "Hier benutzt du die Zahlen nur allein.</p>"
        }
      ],
      merke: [
        "11 bis 19: kleine Änderungen am Wortende der Grundzahl, dann -на́дцать.",
        "кто für Menschen und Tiere, что für Dinge.",
        "Zahlen mit Nomen kommen später."
      ]
    }
  },
  festigung: {
    runde: 12,
    aufgaben: [
      {
        typ: "mc", satz: "двена́дцать oder два́дцать?", frage: "Welche Zahl ist größer?",
        optionen: ["два́дцать", "двена́дцать"], richtig: 0,
        erklaerung: "два́дцать = 20, двена́дцать = 12."
      },
      {
        typ: "input", satz: "Вот па́па и ма́ма.", frage: "Übersetze ins Deutsche.",
        antworten: ["Da sind Papa und Mama", "Hier sind Papa und Mama", "Da ist Papa und Mama", "Hier ist Papa und Mama", "Da sind Vater und Mutter", "Hier sind Vater und Mutter"],
        erklaerung: "вот = da ist / da sind (zeigend), и = und."
      }
    ]
  },
  wiederholung: [
    { lektion: "1", typ: "mc", wort: "Р", frage: "Wie wird dieser Buchstabe gesprochen?", optionen: ["p", "r (vorne gerollt)", "b", "f"], richtig: 1, erklaerung: "Р sieht aus wie ein P, ist aber ein gerolltes R: парк = „park“." },
    { lektion: "1", typ: "mc", wort: "Ч", frage: "Wie wird dieser Buchstabe gesprochen?", optionen: ["sch", "tsch", "z", "ch"], richtig: 1, erklaerung: "Ч ist „tsch“: чай (Tee) = „tschaj“." },
    { lektion: "1", typ: "mc", wort: "спаси́бо", frage: "Was bedeutet dieses Wort?", optionen: ["Danke", "Bitte", "Hallo", "Tschüss"], richtig: 0, erklaerung: "спаси́бо heißt „danke“." },
    { lektion: "1", typ: "input", wort: "хлеб", frage: "Lies das Wort. Was bedeutet es? (auf Deutsch)", antworten: ["Brot"], erklaerung: "Х = ch, also „chlep“. Am Wortende klingt б wie „p“." }
  ]
});
