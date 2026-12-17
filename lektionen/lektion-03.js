// Lektion 3: Grammatik-Überblick (Orientierung). Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 3 (челове́к, день, кни́га, окно́, го́род, жизнь, вре́мя, быть …) und früher.
// Neu und ausdrücklich eingeführt: де́лать / сде́лать (Beispiel für die Aspekte).
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "3",
  einleitung:
    "<p>Diese Lektion ist eine <strong>Landkarte</strong>: Du siehst, welche großen Themen auf dich zukommen, " +
    "und lernst die wichtigsten Begriffe. Bilden musst du noch nichts. Jedes Thema bekommt später eine eigene Lektion.</p>" +
    "<p>Drei Dinge machen Russisch anders als Englisch: Jedes Nomen hat ein <strong>Geschlecht</strong>, " +
    "Wörter ändern ihre Endung je nach <strong>Fall</strong>, und Verben gibt es meist <strong>doppelt</strong>.</p>",
  abschnitte: [
    {
      titel: "Drei Geschlechter",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Wie im Deutschen ist jedes Nomen männlich, weiblich oder sächlich. Der Vorteil im Russischen: " +
            "Meist verrät das <strong>Wortende</strong> das Geschlecht. Artikel wie „der, die, das“ gibt es nicht.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Wortende", "Geschlecht", "Beispiele"],
          zeilen: [
            ["Konsonant (auch -й)", "männlich", "дом, го́род, челове́к, чай"],
            ["-а / -я", "weiblich", "кни́га, ма́ма, рабо́та"],
            ["-о / -е", "sächlich", "окно́, сло́во, ме́сто, де́ло"]
          ]
        },
        {
          typ: "text",
          html: "<p><strong>Ausnahme:</strong> Wörter für Männer bleiben männlich, auch wenn sie auf -а enden: па́па ist männlich.</p>"
        }
      ],
      merke: [
        "Konsonant → männlich, -а/-я → weiblich, -о/-е → sächlich.",
        "Männer-Wörter auf -а (па́па) sind trotzdem männlich."
      ],
      links: [{ typ: "lektion", ziel: "5", text: "Vorschau: Lektion 5 · Genus und Plural der Nomen" }],
      aufgaben: [
        { typ: "mc", wort: "кни́га", frage: "Welches Geschlecht hat dieses Wort?", optionen: ["männlich", "weiblich", "sächlich"], richtig: 1, erklaerung: "кни́га endet auf -а, also weiblich." },
        { typ: "mc", wort: "го́род", frage: "Welches Geschlecht hat dieses Wort?", optionen: ["männlich", "weiblich", "sächlich"], richtig: 0, erklaerung: "го́род endet auf einen Konsonanten (д), also männlich." },
        { typ: "mc", wort: "окно́", frage: "Welches Geschlecht hat dieses Wort?", optionen: ["männlich", "weiblich", "sächlich"], richtig: 2, erklaerung: "окно́ endet auf -о, also sächlich." },
        { typ: "mc", wort: "рабо́та", frage: "Welches Geschlecht hat dieses Wort?", optionen: ["männlich", "weiblich", "sächlich"], richtig: 1, erklaerung: "рабо́та endet auf -а, also weiblich." },
        { typ: "mc", wort: "челове́к", frage: "Welches Geschlecht hat dieses Wort?", optionen: ["männlich", "weiblich", "sächlich"], richtig: 0, erklaerung: "челове́к endet auf к, ein Konsonant, also männlich." },
        { typ: "mc", wort: "ме́сто", frage: "Welches Geschlecht hat dieses Wort?", optionen: ["männlich", "weiblich", "sächlich"], richtig: 2, erklaerung: "ме́сто endet auf -о, also sächlich." },
        { typ: "mc", wort: "па́па", frage: "Welches Geschlecht hat dieses Wort?", optionen: ["männlich", "weiblich", "sächlich"], richtig: 0, erklaerung: "Endet auf -а, ist aber ein Mann. Deshalb männlich." },
        {
          typ: "mc", frage: "Fehler finden: Welches Wort ist männlich, obwohl es auf -а endet?",
          optionen: ["па́па", "ма́ма", "кни́га", "рабо́та"], richtig: 0,
          erklaerung: "па́па bezeichnet einen Mann und ist deshalb männlich. Die anderen sind weiblich."
        },
        { typ: "input", wort: "кни́га", frage: "Was bedeutet dieses Wort? (auf Deutsch)", antworten: ["Buch"], erklaerung: "кни́га = das Buch. Auf Deutsch sächlich, auf Russisch weiblich." },
        { typ: "input", wort: "окно́", frage: "Was bedeutet dieses Wort? (auf Deutsch)", antworten: ["Fenster"], erklaerung: "окно́ = das Fenster. Unbetontes о am Anfang klingt wie a: „akno“." }
      ]
    },
    {
      titel: "Wörter auf -ь",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Endet ein Wort auf das Weichheitszeichen <strong>ь</strong>, kann es männlich oder weiblich sein. " +
            "Das Geschlecht musst du dann mit dem Wort zusammen lernen.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Wort", "Bedeutung", "Geschlecht"],
          zeilen: [
            ["день", "Tag", "männlich"],
            ["жизнь", "Leben", "weiblich"],
            ["вре́мя", "Zeit", "sächlich (Sonderfall -мя)"]
          ]
        },
        {
          typ: "text",
          html: "<p>вре́мя endet zwar auf -я, ist aber sächlich. Das gilt für die wenigen Wörter auf <strong>-мя</strong>.</p>"
        }
      ],
      merke: [
        "Bei -ь das Geschlecht mitlernen: день männlich, жизнь weiblich.",
        "Wörter auf -мя (вре́мя) sind sächlich."
      ],
      aufgaben: [
        { typ: "mc", wort: "день", frage: "Welches Geschlecht hat dieses Wort?", optionen: ["männlich", "weiblich", "sächlich"], richtig: 0, erklaerung: "день ist männlich. Bei -ь musst du das einfach wissen." },
        { typ: "mc", wort: "жизнь", frage: "Welches Geschlecht hat dieses Wort?", optionen: ["männlich", "weiblich", "sächlich"], richtig: 1, erklaerung: "жизнь ist weiblich, obwohl es im Deutschen „das Leben“ heißt." },
        { typ: "mc", wort: "вре́мя", frage: "Welches Geschlecht hat dieses Wort?", optionen: ["männlich", "weiblich", "sächlich"], richtig: 2, erklaerung: "вре́мя endet auf -мя und ist deshalb sächlich, nicht weiblich." },
        {
          typ: "mc", frage: "Woran erkennst du das Geschlecht bei Wörtern auf -ь?",
          optionen: ["Gar nicht sicher, man lernt es mit", "Sie sind immer männlich", "Sie sind immer weiblich"], richtig: 0,
          erklaerung: "Es gibt beide: день (männlich) und жизнь (weiblich)."
        },
        { typ: "input", wort: "день", frage: "Was bedeutet dieses Wort? (auf Deutsch)", antworten: ["Tag"], erklaerung: "день = der Tag, „djen“." }
      ]
    },
    {
      titel: "Sechs Fälle",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Fälle zeigen, welche <strong>Rolle</strong> ein Wort im Satz spielt: wer etwas tut, wen es trifft, womit, worüber. " +
            "Im Deutschen hört man das vor allem am Artikel (der, des, dem, den). Im Russischen ändert sich die <strong>Endung</strong> des Wortes. " +
            "Russisch hat sechs Fälle, zwei mehr als das Deutsche.</p>"
        },
        {
          typ: "tabelle",
          titel: "Ein Wort, sechs Formen: кни́га (Buch)",
          kopf: ["Fall", "Form", "ungefähr auf Deutsch"],
          zeilen: [
            ["Nominativ", "кни́га", "das Buch (wer/was?)"],
            ["Genitiv", "кни́ги", "des Buches, kein Buch"],
            ["Dativ", "кни́ге", "dem Buch (wem?)"],
            ["Akkusativ", "кни́гу", "das Buch (wen/was?)"],
            ["Instrumental", "кни́гой", "mit dem Buch"],
            ["Präpositiv", "о кни́ге", "über das Buch"]
          ]
        },
        {
          typ: "text",
          html: "<p>Diese Tabelle musst du <strong>nicht</strong> auswendig lernen. Sie zeigt nur, wie es funktioniert. " +
            "Die Grundform im Wörterbuch und in Anki ist immer der Nominativ.</p>"
        }
      ],
      merke: [
        "6 Fälle, erkennbar an der Endung, nicht am Artikel.",
        "Reihenfolge: Nominativ, Genitiv, Dativ, Akkusativ, Instrumental, Präpositiv.",
        "Grundform (Wörterbuch, Anki) = Nominativ."
      ],
      links: [
        { typ: "detail", ziel: "ueberblick", text: "Ausführlich erklärt: welches Thema in welcher Lektion kommt" },
        { typ: "lektion", ziel: "11", text: "Vorschau: Lektion 11 · Präpositiv, der erste Fall" }
      ],
      aufgaben: [
        { typ: "mc", frage: "Wie viele Fälle hat das Russische?", optionen: ["6", "4", "2", "8"], richtig: 0, erklaerung: "Sechs, zwei mehr als das Deutsche: dazu kommen Instrumental und Präpositiv." },
        {
          typ: "mc", frage: "Woran erkennt man im Russischen den Fall?",
          optionen: ["an der Endung des Wortes", "am Artikel", "nur an der Wortstellung"], richtig: 0,
          erklaerung: "Artikel gibt es nicht. Die Endung ändert sich: кни́га, кни́гу, кни́гой …"
        },
        {
          typ: "mc", wort: "кни́гу", frage: "Welcher Teil des Wortes zeigt den Fall?",
          optionen: ["die Endung -у", "der Anfang кн-", "die Betonung"], richtig: 0,
          erklaerung: "кни́г- bleibt gleich, die Endung wechselt: -а, -и, -е, -у, -ой."
        },
        {
          typ: "mc", frage: "In welchem Fall steht ein Wort im Wörterbuch und in Anki?",
          optionen: ["Nominativ", "Genitiv", "Präpositiv"], richtig: 0,
          erklaerung: "Die Grundform ist der Nominativ, zum Beispiel кни́га."
        },
        {
          typ: "mc", satz: "о кни́ге", frage: "Was bedeutet das ungefähr?",
          optionen: ["über das Buch", "ohne Buch", "mit dem Buch"], richtig: 0,
          erklaerung: "о + Präpositiv = über etwas sprechen oder nachdenken."
        },
        {
          typ: "mc", wort: "кни́гой", frage: "Welche Übersetzung passt am besten?",
          optionen: ["mit dem Buch", "über das Buch", "des Buches"], richtig: 0,
          erklaerung: "Die Endung -ой gehört zum Instrumental, den es im Deutschen nicht gibt: „mit dem Buch“."
        },
        {
          typ: "reihenfolge", frage: "Bring die sechs Fälle in die übliche russische Reihenfolge.",
          teile: ["Nominativ", "Genitiv", "Dativ", "Akkusativ", "Instrumental", "Präpositiv"],
          erklaerung: "Anders als im Deutschen kommt der Genitiv an zweiter Stelle. Merkhilfe: N-G-D-A-I-P."
        }
      ]
    },
    {
      titel: "Verben und Aspekte",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Die Grundform eines Verbs (Infinitiv) endet meist auf <strong>-ть</strong>: быть (sein), де́лать (machen). " +
            "Steht danach noch -ся, heißt das oft „sich“: мы́ться (sich waschen). Aber nicht immer: станови́ться (werden).</p>" +
            "<p>Das Verb быть lässt man in der Gegenwart weg. Deshalb heißt Э́то дом. „Das ist ein Haus.“, ohne „ist“.</p>" +
            "<p>Das Neue: Fast jedes Verb gibt es <strong>doppelt</strong>, als Paar. Man nennt das <strong>Aspekt</strong>.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Aspekt", "Idee", "Beispiel"],
          zeilen: [
            ["unvollendet", "Vorgang: gerade dabei, oft, allgemein", "де́лать (machen)"],
            ["vollendet", "Ergebnis: einmal, fertig", "сде́лать (fertig machen)"]
          ]
        }
      ],
      merke: [
        "Grundform meist auf -ть (быть, де́лать), mit -ся oft „sich“.",
        "быть fällt in der Gegenwart weg: Э́то дом.",
        "Verbpaare: unvollendet = Vorgang (де́лать), vollendet = Ergebnis (сде́лать)."
      ],
      links: [{ typ: "lektion", ziel: "25", text: "Vorschau: Lektion 25 · Aspekte I" }],
      aufgaben: [
        {
          typ: "mc", frage: "Woran erkennst du meist die Grundform eines Verbs?",
          optionen: ["an der Endung -ть", "an der Endung -а", "an der Endung -о"], richtig: 0,
          erklaerung: "быть, де́лать: Die Grundform endet meist auf -ть."
        },
        { typ: "mc", wort: "быть", frage: "Was bedeutet dieses Verb?", optionen: ["sein", "werden", "machen", "haben"], richtig: 0, erklaerung: "быть = sein. In der Gegenwart lässt man es weg." },
        { typ: "mc", wort: "станови́ться", frage: "Was bedeutet dieses Verb?", optionen: ["werden", "sein", "bleiben", "stehen"], richtig: 0, erklaerung: "станови́ться = werden. Das -ся am Ende ist typisch für viele Verben." },
        {
          typ: "mc", satz: "„Ich mache gerade Hausaufgaben.“", frage: "Welcher Aspekt passt zu diesem Satz?",
          optionen: ["unvollendet", "vollendet"], richtig: 0,
          erklaerung: "„gerade dabei“ ist ein Vorgang, also unvollendet (де́лать)."
        },
        {
          typ: "mc", satz: "„Ich habe die Hausaufgaben fertig gemacht.“", frage: "Welcher Aspekt passt zu diesem Satz?",
          optionen: ["vollendet", "unvollendet"], richtig: 0,
          erklaerung: "„fertig“ ist ein Ergebnis, also vollendet (сде́лать)."
        },
        {
          typ: "mc", satz: "Э́то дом.", frage: "Wo steckt hier das Verb „sein“?",
          optionen: ["Es wird in der Gegenwart weggelassen.", "э́то ist das Verb.", "дом ist das Verb."], richtig: 0,
          erklaerung: "быть fällt im Präsens weg. Wörtlich steht da nur „Das Haus.“"
        }
      ]
    }
  ],
  details: {
    ueberblick: {
      titel: "Wann kommt was?",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Thema", "Lektion"],
          zeilen: [
            ["Geschlecht und Plural der Nomen", "5"],
            ["Verben in der Gegenwart", "7 und 8"],
            ["Präpositiv (wo? worüber?)", "11"],
            ["Akkusativ (wen? was?)", "12"],
            ["Genitiv (wessen? kein …, Mengen)", "15 und 16"],
            ["Dativ (wem?)", "20"],
            ["Instrumental (womit? mit wem?)", "21"],
            ["Aspekte (Verbpaare)", "25 und 26"]
          ]
        },
        {
          typ: "text",
          html: "<p>Die Fälle kommen einzeln und in der Reihenfolge, in der man sie im Alltag am häufigsten braucht, " +
            "nicht in der Reihenfolge der Tabelle. Der Präpositiv kommt zuerst, weil du mit ihm sagen kannst, wo etwas ist.</p>"
        }
      ],
      merke: [
        "Jedes Thema bekommt eine eigene Lektion, du musst jetzt nichts davon können.",
        "Lektionen kannst du jederzeit vorab ansehen, es gibt keine Sperren."
      ]
    }
  },
  festigung: {
    runde: 12,
    aufgaben: [
      {
        typ: "mc", wort: "го́род", frage: "Was stimmt?",
        optionen: ["männlich, „Stadt“", "weiblich, „Stadt“", "sächlich, „Jahr“"], richtig: 0,
        erklaerung: "го́род = Stadt, endet auf Konsonant, also männlich."
      },
      {
        typ: "mc", frage: "Welche Aussage stimmt?",
        optionen: ["Russisch hat keine Artikel, aber sechs Fälle.", "Russisch hat Artikel und vier Fälle.", "Russisch hat keine Fälle."], richtig: 0,
        erklaerung: "Keine Artikel (der, die, das), dafür sechs Fälle mit eigenen Endungen."
      }
    ]
  },
  wiederholung: [
    { lektion: "2", typ: "mc", wort: "пять", frage: "Welche Zahl ist das?", optionen: ["4", "5", "9", "6"], richtig: 1, erklaerung: "пять = 5. Das ь am Ende macht das т weich: „pjat“." },
    { lektion: "2", typ: "input", wort: "два́дцать", frage: "Welche Zahl ist das? (Ziffer oder Wort)", antworten: ["20", "zwanzig"], erklaerung: "два́дцать = 20, wörtlich „zwei Zehner“. Ohne на!" },
    { lektion: "2", typ: "mc", satz: "___ э́то? – Э́то кот.", frage: "Welches Fragewort passt?", optionen: ["Кто", "Что"], richtig: 0, erklaerung: "Auch für Tiere fragt man mit кто: Кто э́то? – Э́то кот." },
    { lektion: "2", typ: "input", satz: "Там парк.", frage: "Übersetze ins Deutsche.", antworten: ["Dort ist ein Park", "Da ist ein Park", "Dort ist der Park", "Da ist der Park", "Dort ist Park", "Da drüben ist ein Park", "Dort gibt es einen Park"], erklaerung: "там = dort. Das „ist“ ergänzt du im Deutschen." }
  ]
});
