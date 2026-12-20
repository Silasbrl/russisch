// Lektion 13: Adjektive I. Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 16 (большо́й, ма́ленький, хоро́ший, плохо́й, но́вый, ста́рый, молодо́й, краси́вый, бе́лый, чёрный, кра́сный,
// си́ний, зелёный, жёлтый, рад, тёплый, холо́дный, горя́чий, весёлый, гру́стный, ре́дко …) und früher.
// Neu eingeführt: Adjektivendungen im Nominativ, Kurzformen ра́да/ра́ды, за́нят/занята́/за́няты, бо́лен/больна́/больны́.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "13",
  einleitung:
    "<p>Mit Adjektiven beschreibst du Dinge und Menschen: ein <em>großes</em> Haus, eine <em>schöne</em> Stadt. " +
    "Wie мой aus Lektion 6 passt sich das Adjektiv an <strong>Geschlecht und Zahl</strong> des Nomens an. Hier lernst du die Grundform (Nominativ), die anderen Fälle kommen später.</p>",
  abschnitte: [
    {
      titel: "Die vier Endungen",
      erklaerung: [
        {
          typ: "tabelle",
          titel: "но́вый (neu)",
          kopf: ["", "Endung", "Beispiel"],
          zeilen: [
            ["männlich", "-ый", "но́в<b>ый</b> дом"],
            ["weiblich", "-ая", "но́в<b>ая</b> кварти́ра"],
            ["sächlich", "-ое", "но́в<b>ое</b> окно́"],
            ["Mehrzahl", "-ые", "но́в<b>ые</b> дома́"]
          ]
        },
        {
          typ: "text",
          html: "<p>Das Adjektiv steht wie im Deutschen meist <strong>vor</strong> dem Nomen. Die Endung richtet sich nach dem Nomen: " +
            "кра́сная маши́на (weiblich), кра́сный телефо́н (männlich), кра́сное вино́ (sächlich).</p>" +
            "<p>Erinnerst du dich an до́брый день und до́брое у́тро aus Lektion 4? Das ist genau diese Regel: день ist männlich, у́тро sächlich.</p>"
        }
      ],
      merke: [
        "-ый (männlich), -ая (weiblich), -ое (sächlich), -ые (Mehrzahl).",
        "Die Endung richtet sich nach dem Nomen: кра́сная маши́на, кра́сный телефо́н.",
        "до́брый день, до́брое у́тро: dieselbe Regel."
      ],
      links: [{ typ: "lektion", ziel: "4", text: "Siehe auch: Lektion 4 · до́брый день, до́брое у́тро" }],
      aufgaben: [
        { typ: "input", satz: "___ кварти́ра", frage: "„eine neue Wohnung“: Schreibe die passende Form von но́вый.", antworten: ["но́вая"], erklaerung: "кварти́ра ist weiblich: -ая." },
        { typ: "raster", frage: "Ergänze die Formen von ста́рый (alt).", kopf: ["Nomen", "ста́рый"], zeilen: [["дом", "ста́рый"], ["кварти́ра", ["ста́рая"]], ["окно́", ["ста́рое"]], ["дома́", ["ста́рые"]]], erklaerung: "-ый (männlich), -ая (weiblich), -ое (sächlich), -ые (Mehrzahl)." },
        { typ: "input", satz: "___ вино́", frage: "„Rotwein“ (roter Wein): Schreibe die passende Form von кра́сный.", antworten: ["кра́сное"], erklaerung: "вино́ ist sächlich: -ое." },
        { typ: "input", satz: "___ маши́ны", frage: "„weiße Autos“: Schreibe die passende Form von бе́лый.", antworten: ["бе́лые"], erklaerung: "Mehrzahl: -ые." },
        { typ: "mc", satz: "___ ко́мната", frage: "„ein schönes Zimmer“: Welche Form passt?", optionen: ["краси́вая", "краси́вый", "краси́вое", "краси́вые"], richtig: 0, erklaerung: "ко́мната ist weiblich: -ая." },
        { typ: "reihenfolge", frage: "Bilde: „Das ist ein neues Auto.“", teile: ["Э́то", "но́вая", "маши́на."], erklaerung: "маши́на ist weiblich: но́вая." },
        { typ: "reihenfolge", frage: "Bilde „ein neues Fenster“ aus Stamm und Endung.", teile: ["но́в", "ое", "окно́"], erklaerung: "окно́ ist sächlich: но́вое." },
        { typ: "input", satz: "Э́то ста́рый го́род.", frage: "Übersetze ins Deutsche.", antworten: ["Das ist eine alte Stadt", "Das ist die alte Stadt", "Das ist ein alter Ort"], erklaerung: "го́род ist männlich: ста́рый." },
        { typ: "mc", frage: "Fehler finden: Was ist falsch?", optionen: ["кра́сный маши́на", "кра́сная маши́на", "кра́сный дом", "кра́сное окно́"], richtig: 0, erklaerung: "маши́на ist weiblich: кра́сная маши́на." }
      ]
    },
    {
      titel: "Varianten: -о́й, -ий, nach г к х ж ш",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Ist die Endung <strong>betont</strong>, heißt sie männlich <strong>-о́й</strong>: большо́й, молодо́й, плохо́й. " +
            "Nach г, к, х, ж, ш, щ, ч gilt die Regel aus Lektion 5: <strong>и statt ы</strong>. Nach ж, ш, ч, щ steht unbetont außerdem е statt о: хоро́шее.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["männlich", "weiblich", "sächlich", "Mehrzahl"],
          zeilen: [
            ["больш<b>о́й</b> (groß)", "больш<b>а́я</b>", "больш<b>о́е</b>", "больш<b>и́е</b>"],
            ["молод<b>о́й</b> (jung)", "молод<b>а́я</b>", "молод<b>о́е</b>", "молод<b>ы́е</b>"],
            ["ма́леньк<b>ий</b> (klein)", "ма́леньк<b>ая</b>", "ма́леньк<b>ое</b>", "ма́леньк<b>ие</b>"],
            ["хоро́ш<b>ий</b> (gut)", "хоро́ш<b>ая</b>", "хоро́ш<b>ее</b>", "хоро́ш<b>ие</b>"],
            ["си́н<b>ий</b> (blau)", "си́н<b>яя</b>", "си́н<b>ее</b>", "си́н<b>ие</b>"]
          ]
        },
        {
          typ: "text",
          html: "<p>си́ний ist ein „weiches“ Adjektiv: Statt а, о, ы stehen я, е, и. Davon gibt es nur wenige, zum Beispiel auch дома́шний (häuslich).</p>"
        }
      ],
      merke: [
        "Betont: -о́й (большо́й, молодо́й, плохо́й).",
        "Nach г к х ж ш щ ч: и statt ы (ма́ленький, больши́е).",
        "Weich: си́ний, си́няя, си́нее, си́ние."
      ],
      links: [{ typ: "detail", ziel: "endungen", text: "Ausführlich erklärt: alle Endungen auf einen Blick" }],
      aufgaben: [
        { typ: "mc", satz: "___ дом", frage: "„ein großes Haus“: Welche Form passt?", optionen: ["большо́й", "большы́й", "больша́я", "большо́е"], richtig: 0, erklaerung: "Betonte Endung, männlich: большо́й." },
        { typ: "input", satz: "___ ку́хня", frage: "„eine kleine Küche“: Schreibe die passende Form von ма́ленький.", antworten: ["ма́ленькая"], erklaerung: "ку́хня ist weiblich: -ая." },
        { typ: "input", satz: "___ де́ти", frage: "„gute Kinder“: Schreibe die passende Form von хоро́ший.", antworten: ["хоро́шие"], erklaerung: "Mehrzahl, nach ш steht и: -ие." },
        { typ: "input", satz: "___ ма́ма", frage: "„eine junge Mama“: Schreibe die passende Form von молодо́й.", antworten: ["молода́я"], erklaerung: "ма́ма ist weiblich, Endung betont: молода́я." },
        { typ: "raster", frage: "Ergänze die Formen von си́ний (blau).", kopf: ["Nomen", "си́ний"], zeilen: [["дом", "си́ний"], ["маши́на", ["си́няя"]], ["окно́", ["си́нее"]], ["маши́ны", ["си́ние"]]], erklaerung: "Weiches Adjektiv: я, е, и statt а, о, ы." },
        { typ: "mc", satz: "___ города́", frage: "„große Städte“: Welche Form passt?", optionen: ["больши́е", "большы́е", "большо́й", "больша́я"], richtig: 0, erklaerung: "Nach ш steht и: больши́е." },
        { typ: "input", satz: "Э́то хоро́ший вопро́с.", frage: "Übersetze ins Deutsche.", antworten: ["Das ist eine gute Frage", "Gute Frage"], erklaerung: "вопро́с ist männlich: хоро́ший." },
        { typ: "mc", frage: "Fehler finden: Was ist falsch geschrieben?", optionen: ["ма́ленькый", "ма́ленький", "большо́й", "хоро́шие"], richtig: 0, erklaerung: "Nach к steht nie ы: ма́ленький." }
      ]
    },
    {
      titel: "Farben und Gegensätze",
      erklaerung: [
        {
          typ: "tabelle",
          titel: "Farben",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["бе́лый", "weiß"],
            ["чёрный", "schwarz"],
            ["кра́сный", "rot"],
            ["си́ний", "blau"],
            ["зелёный", "grün"],
            ["жёлтый", "gelb"]
          ]
        },
        {
          typ: "tabelle",
          titel: "Gegensatzpaare",
          kopf: ["", ""],
          zeilen: [
            ["большо́й (groß)", "ма́ленький (klein)"],
            ["но́вый (neu)", "ста́рый (alt)"],
            ["хоро́ший (gut)", "плохо́й (schlecht)"],
            ["тёплый (warm)", "холо́дный (kalt)"],
            ["весёлый (fröhlich)", "гру́стный (traurig)"]
          ]
        },
        {
          typ: "text",
          html: "<p>Das Adjektiv kann auch <strong>nach</strong> dem Nomen stehen, dann ist es die Aussage: Дом большо́й. (Das Haus ist groß.) " +
            "„ist“ fällt wie immer weg. Fragen: <strong>Како́й?</strong> (Was für ein?) – Како́й дом? Большо́й.</p>"
        }
      ],
      merke: [
        "Vor dem Nomen: большо́й дом (ein großes Haus).",
        "Nach dem Nomen: Дом большо́й. (Das Haus ist groß.)",
        "Како́й / Кака́я? = Was für ein(e)?"
      ],
      aufgaben: [
        { typ: "mc", wort: "зелёный", frage: "Was bedeutet das?", optionen: ["grün", "gelb", "blau", "rot"], richtig: 0, erklaerung: "зелёный = grün." },
        { typ: "mc", wort: "холо́дный", frage: "Was ist das Gegenteil?", optionen: ["тёплый", "ста́рый", "плохо́й", "но́вый"], richtig: 0, erklaerung: "холо́дный (kalt) – тёплый (warm)." },
        { typ: "input", wort: "гру́стный", frage: "Schreibe das Gegenteil (fröhlich) auf Russisch.", antworten: ["весёлый"], erklaerung: "гру́стный (traurig) – весёлый (fröhlich)." },
        { typ: "mc", satz: "Чай горя́чий.", frage: "Was bedeutet das?", optionen: ["Der Tee ist heiß.", "Ein heißer Tee.", "Der Tee ist kalt."], richtig: 0, erklaerung: "Adjektiv nach dem Nomen = Aussage: „Der Tee ist heiß.“" },
        { typ: "input", satz: "Дом большо́й.", frage: "Übersetze ins Deutsche.", antworten: ["Das Haus ist groß", "Das Haus ist gross"], erklaerung: "Adjektiv nach dem Nomen: „Das Haus ist groß.“" },
        { typ: "input", satz: "Ба́бушка весёлая.", frage: "Übersetze ins Deutsche.", antworten: ["Oma ist fröhlich", "Die Oma ist fröhlich", "Großmutter ist fröhlich", "Die Großmutter ist fröhlich", "Oma ist lustig", "Die Oma ist lustig"], erklaerung: "ба́бушка ist weiblich: весёлая." },
        { typ: "reihenfolge", frage: "Bilde: „Die Wohnung ist klein.“", teile: ["Кварти́ра", "ма́ленькая."], erklaerung: "Aussage: Adjektiv nach dem Nomen, ohne „ist“." },
        { typ: "mc", satz: "___ дом? – Большо́й.", frage: "Welches Fragewort passt?", optionen: ["Како́й", "Кака́я", "Како́е"], richtig: 0, erklaerung: "дом ist männlich: како́й." }
      ]
    },
    {
      titel: "Kurzformen: рад, за́нят, бо́лен",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Einige Adjektive benutzt man für Zustände fast nur in einer <strong>Kurzform</strong>. Sie stehen immer nach der Person und richten sich nach ihr:</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Bedeutung", "Mann (я, он)", "Frau (я, она́)", "Mehrzahl (мы, вы, они́)"],
          zeilen: [
            ["froh", "рад", "ра́д<b>а</b>", "ра́д<b>ы</b>"],
            ["beschäftigt", "за́нят", "занят<b>а́</b>", "за́нят<b>ы</b>"],
            ["krank", "бо́лен", "больн<b>а́</b>", "больн<b>ы́</b>"]
          ]
        },
        {
          typ: "text",
          html: "<p>Beispiele: <strong>Я о́чень рад!</strong> (ein Mann: Ich freue mich sehr!) <strong>Ма́ма занята́.</strong> (Mama ist beschäftigt.) " +
            "<strong>Он бо́лен.</strong> (Er ist krank.) Bei вы (Sie, höflich) steht immer die Mehrzahl: Вы за́няты?</p>"
        }
      ],
      merke: [
        "рад / ра́да / ра́ды = froh.",
        "за́нят / занята́ / за́няты = beschäftigt.",
        "бо́лен / больна́ / больны́ = krank. Bei вы immer Mehrzahl."
      ],
      aufgaben: [
        { typ: "input", satz: "Ле́на: „Я о́чень ___ !“", frage: "„Ich freue mich sehr!“ Schreibe die Form von рад, die Lena sagt.", antworten: ["ра́да"], erklaerung: "Eine Frau sagt ра́да." },
        { typ: "mc", satz: "Макс: „Я о́чень ___ !“", frage: "„Ich freue mich sehr!“ Was sagt Max?", optionen: ["рад", "ра́да", "ра́ды"], richtig: 0, erklaerung: "Ein Mann sagt рад." },
        { typ: "input", satz: "Ма́ма сейча́с ___ .", frage: "„Mama ist gerade beschäftigt.“ Schreibe die passende Kurzform.", antworten: ["занята́"], erklaerung: "Frau: занята́." },
        { typ: "input", satz: "Вы ___ ?", frage: "„Sind Sie beschäftigt?“ Schreibe die passende Kurzform.", antworten: ["за́няты"], erklaerung: "Bei вы immer die Mehrzahl: за́няты." },
        { typ: "mc", satz: "Де́душка ___ .", frage: "„Opa ist krank.“ Was passt?", optionen: ["бо́лен", "больна́", "больны́"], richtig: 0, erklaerung: "Mann: бо́лен." },
        { typ: "input", satz: "Мы о́чень ра́ды.", frage: "Übersetze ins Deutsche.", antworten: ["Wir freuen uns sehr", "Wir sind sehr froh", "Wir sind sehr erfreut"], erklaerung: "ра́ды = froh (Mehrzahl)." },
        { typ: "input", satz: "Он бо́лен.", frage: "Übersetze ins Deutsche.", antworten: ["Er ist krank"], erklaerung: "бо́лен = krank (Mann)." },
        { typ: "mc", frage: "Fehler finden: Welche Kurzform ist falsch?", optionen: ["Она́ бо́лен.", "Она́ больна́.", "Он бо́лен.", "Они́ больны́."], richtig: 0, erklaerung: "Für eine Frau: Она́ больна́." }
      ]
    },
    {
      titel: "э́тот, э́та, э́то, э́ти (dieser) und тот (jener)",
      erklaerung: [
        {
          typ: "text",
          html: "<p><strong>э́тот</strong> zeigt auf etwas: dieser, diese, dieses. Wie ein Adjektiv richtet es sich nach dem Nomen. " +
            "Achtung, leicht zu verwechseln mit <strong>Э́то … = Das ist …</strong> aus Lektion 2.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["", "dieser (nah)", "jener (weiter weg)", "Beispiel"],
          zeilen: [
            ["männlich", "э́тот", "тот", "э́тот дом"],
            ["weiblich", "э́та", "та", "э́та кни́га"],
            ["sächlich", "э́то", "то", "э́то окно́"],
            ["Mehrzahl", "э́ти", "те", "э́ти де́ти"]
          ]
        },
        {
          typ: "tabelle",
          kopf: ["Satz", "Bedeutung", "Warum?"],
          zeilen: [
            ["<b>Э́то</b> мой дом.", "Das ist mein Haus.", "„das ist“: immer э́то"],
            ["<b>Э́тот</b> дом мой.", "Dieses Haus ist meins.", "richtet sich nach дом"],
            ["<b>Э́то</b> мои́ де́ти.", "Das sind meine Kinder.", "„das sind“: auch э́то"],
            ["<b>Э́ти</b> де́ти мои́.", "Diese Kinder sind meine.", "richtet sich nach де́ти"]
          ]
        },
        {
          typ: "text",
          html: "<p>Bei sächlichen Wörtern sehen beide gleich aus: Э́то окно́. (Das ist ein Fenster.) – Э́то окно́ большо́е. (Dieses Fenster ist groß.) " +
            "Im Akkusativ wird э́та zu <strong>э́ту</strong>, та zu <strong>ту</strong>: Я хочу́ э́ту кни́гу. Gegenüberstellen: Не э́тот, а тот. (Nicht dieser, sondern jener.)</p>"
        }
      ],
      merke: [
        "э́тот (m), э́та (f), э́то (n), э́ти (Mz) = dieser; тот, та, то, те = jener.",
        "Э́то мой дом. = Das ist … (immer э́то). Э́тот дом мой. = Dieses Haus …",
        "Akkusativ weiblich: э́ту, ту. Я хочу́ э́ту кни́гу."
      ],
      links: [
        { typ: "lektion", ziel: "29", text: "Alle Fälle von э́тот: Lektion 29" }
      ],
      aufgaben: [
        { typ: "raster", frage: "Setze die passende Form von э́тот ein.", kopf: ["Nomen", "dieser"], zeilen: [["дом", ["э́тот"]], ["кни́га", ["э́та"]], ["окно́", ["э́то"]], ["де́ти", ["э́ти"]]], erklaerung: "э́тот richtet sich nach dem Geschlecht des Nomens." },
        { typ: "mc", frage: "„Das ist meine Schwester.“ Was passt?", optionen: ["Э́то моя́ сестра́.", "Э́ти моя́ сестра́.", "Э́тот моя́ сестра́."], richtig: 0, erklaerung: "„Das ist …“ heißt immer Э́то …, egal welches Geschlecht." },
        { typ: "input", satz: "___ маши́на но́вая.", frage: "„Dieses Auto ist neu.“ Ergänze.", antworten: ["Э́та"], erklaerung: "маши́на ist weiblich: э́та." },
        { typ: "input", satz: "Э́тот дом большо́й.", frage: "Übersetze ins Deutsche.", antworten: ["Dieses Haus ist groß"], erklaerung: "Э́тот дом = dieses Haus. „Das ist ein großes Haus“ wäre Э́то большо́й дом." },
        { typ: "input", satz: "Я хочу́ ___ кни́гу.", frage: "„Ich will dieses Buch.“ Ergänze.", antworten: ["э́ту"], erklaerung: "Akkusativ weiblich: э́та → э́ту, wie кни́га → кни́гу." },
        { typ: "luecken", frage: "„Nicht diese Tasche, sondern jene.“ (су́мка = Tasche)", text: "Не {1} су́мка, а {2}.", luecken: [["э́та"], ["та"]], erklaerung: "су́мка ist weiblich: э́та, та." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz ist falsch?", optionen: ["Э́тот кни́га интере́сная.", "Э́та кни́га интере́сная.", "Э́то интере́сная кни́га."], richtig: 0, erklaerung: "кни́га ist weiblich: э́та кни́га. Э́то интере́сная кни́га = Das ist ein interessantes Buch (auch richtig)." }
      ]
    },
    {
      titel: "Zustand: откры́т, закры́т, гото́в",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Wie рад und за́нят gibt es kurze Formen, die einen <strong>Zustand</strong> beschreiben. Sie sind im Alltag sehr häufig.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["", "männlich", "weiblich", "sächlich", "Mehrzahl"],
          zeilen: [
            ["offen", "откры́т", "откры́та", "откры́то", "откры́ты"],
            ["geschlossen", "закры́т", "закры́та", "закры́то", "закры́ты"],
            ["fertig, bereit", "гото́в", "гото́ва", "гото́во", "гото́вы"]
          ]
        },
        {
          typ: "text",
          html: "<p>Магази́н закры́т. (Der Laden ist zu.) Шко́ла откры́та. Окно́ откры́то. Обе́д гото́в! (Das Essen ist fertig!) Всё гото́во. (Alles ist fertig.) Я гото́ва. (Frau: Ich bin bereit.)</p>"
        }
      ],
      merke: [
        "откры́т / закры́т / гото́в + -а, -о, -ы, je nach Nomen.",
        "Магази́н закры́т. Обе́д гото́в! Всё гото́во."
      ],
      aufgaben: [
        { typ: "raster", frage: "Setze закры́т in der richtigen Form ein.", kopf: ["Satz", "закры́т"], zeilen: [["Магази́н …", ["закры́т"]], ["Шко́ла …", ["закры́та"]], ["Окно́ …", ["закры́то"]], ["Магази́ны …", ["закры́ты"]]], erklaerung: "Wie bei рад: -а weiblich, -о sächlich, -ы Mehrzahl." },
        { typ: "input", frage: "„Das Essen ist fertig!“ (обе́д = Mittagessen) Schreib es auf Russisch.", antworten: ["Обе́д гото́в"], erklaerung: "обе́д ist männlich: гото́в." },
        { typ: "input", satz: "Магази́н откры́т?", frage: "Übersetze ins Deutsche.", antworten: ["Ist der Laden offen", "Hat der Laden offen", "Ist das Geschäft offen", "Ist der Laden geöffnet", "Ist das Geschäft geöffnet", "Ist der Laden auf"], erklaerung: "откры́т = offen, geöffnet." },
        { typ: "mc", frage: "Eine Frau sagt: „Ich bin fertig.“", optionen: ["Я гото́ва.", "Я гото́в.", "Я гото́во."], richtig: 0, erklaerung: "Frau: гото́ва." },
        { typ: "input", satz: "Всё ___ .", frage: "„Alles ist fertig.“ Setze гото́в in der richtigen Form ein.", antworten: ["гото́во"], erklaerung: "всё ist sächlich: гото́во." }
      ]
    }
  ],
  details: {
    endungen: {
      titel: "Alle Endungen auf einen Blick",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Typ", "männlich", "weiblich", "sächlich", "Mehrzahl"],
          zeilen: [
            ["normal", "-ый", "-ая", "-ое", "-ые"],
            ["betont", "-о́й", "-а́я", "-о́е", "-ы́е / -и́е"],
            ["nach г к х", "-ий", "-ая", "-ое", "-ие"],
            ["nach ж ш ч щ (unbetont)", "-ий", "-ая", "-ее", "-ие"],
            ["weich (си́ний)", "-ий", "-яя", "-ее", "-ие"]
          ]
        },
        {
          typ: "text",
          html: "<p>Du musst die Tabelle nicht auswendig lernen. Wenn du die Grundform kennst (wie in Anki), ergibt sich der Rest meist aus der Regel mit den sieben Buchstaben. " +
            "Beispiele: горя́чий → горя́чая, горя́чее, горя́чие. дома́шний → дома́шняя, дома́шнее, дома́шние.</p>"
        }
      ],
      merke: [
        "Grundform kennen, dann Endung tauschen.",
        "Nach г к х ж ш щ ч nie ы."
      ]
    }
  },
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Welche Reihe ist richtig?", optionen: ["но́вый дом, но́вая кварти́ра, но́вое окно́", "но́вый дом, но́вый кварти́ра, но́вый окно́", "но́вая дом, но́вое кварти́ра, но́вый окно́"], richtig: 0, erklaerung: "Endung nach dem Geschlecht des Nomens." },
      { typ: "input", satz: "Э́то о́чень вку́сный плов.", frage: "Übersetze ins Deutsche.", antworten: ["Das ist ein sehr leckerer Plov", "Das ist sehr leckerer Plov", "Das ist ein sehr leckeres Plov", "Das ist ein sehr leckerer Pilaw"], erklaerung: "плов ist männlich: вку́сный." }
    ]
  },
  wiederholung: [
    { lektion: "D3", typ: "mc", frage: "Lena ist satt. Was sagt sie?", optionen: ["Я уже́ сыта́.", "Я уже́ сыт.", "Я уже́ сы́тый."], richtig: 0, erklaerung: "Frauen sagen сыта́, Männer сыт." },
    { lektion: "12", typ: "mc", satz: "Па́па чита́ет ___ .", frage: "„Papa liest die Zeitung.“ Welche Form passt?", optionen: ["газе́ту", "газе́та", "газе́те", "газе́ты"], richtig: 0, erklaerung: "Wen oder was liest er? Akkusativ: -а → -у." },
    { lektion: "11", typ: "mc", wort: "Герма́ния", frage: "Wie heißt „in Deutschland“?", optionen: ["в Герма́нии", "в Герма́ние", "в Герма́ния", "в Герма́нию"], richtig: 0, erklaerung: "-ия → -ии: в Герма́нии." },
    { lektion: "5", typ: "mc", wort: "окно́", frage: "Wie lautet die Mehrzahl?", optionen: ["о́кна", "окны́", "окно́"], richtig: 0, erklaerung: "о → а, die Betonung springt nach vorn: о́кна." }
  ]
});
