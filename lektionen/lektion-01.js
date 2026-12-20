// Lektion 1: Alphabet und Lesen. Titel, Ziel, Niveau und Block stehen in index.js.
// Abschnitt „stimmhaft wird stimmlos“: neu eingeführt друг, год, ло́жка, авто́бус (nur zum Lesen).
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "1",
  einleitung:
    "<p>Russisch schreibt man kyrillisch. Das sieht fremd aus, aber viele Buchstaben kennst du schon. " +
    "Es gibt drei Gruppen: Buchstaben, die aussehen <strong>und</strong> klingen wie bei uns, " +
    "<strong>falsche Freunde</strong> (sehen bekannt aus, klingen anders) und echte Neuheiten.</p>" +
    "<p>Die Aussprache hörst du in Anki. Hier trainierst du das Lesen.</p>",
  abschnitte: [
    {
      titel: "Echte Freunde",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Buchstabe", "Laut", "Beispiel"],
          zeilen: [
            ["А а", "a", "банк (Bank)"],
            ["К к", "k", "кот (Kater)"],
            ["М м", "m", "ма́ма (Mama)"],
            ["О о", "o", "дом (Haus)"],
            ["Т т", "t", "теа́тр (Theater)"]
          ]
        }
      ],
      merke: [
        "А, К, М, О und Т sehen aus und klingen wie im Deutschen.",
        "Mit ihnen liest du schon ма́ма, кот und дом."
      ],
      links: [{ typ: "detail", ziel: "betonung", text: "Ausführlich erklärt: Betonung und unbetontes о" }],
      aufgaben: [
        {
          typ: "input", wort: "банк", frage: "Lies das Wort. Was bedeutet es? (auf Deutsch)",
          antworten: ["Bank"], erklaerung: "б-а-н-к = „bank“. Б ist neu, alles andere kennst du."
        },
        {
          typ: "input", wort: "дом", frage: "Lies das Wort. Was bedeutet es? (auf Deutsch)",
          antworten: ["Haus", "Zuhause", "zu Hause", "Heim"], erklaerung: "д-о-м = „dom“, das Haus."
        },
        {
          typ: "input", wort: "кот", frage: "Lies das Wort. Was bedeutet es? (auf Deutsch)",
          antworten: ["Kater", "Katze"], erklaerung: "к-о-т = „kot“, der Kater."
        },
        {
          typ: "input", wort: "ма́ма", frage: "Lies das Wort. Was bedeutet es? (auf Deutsch)",
          antworten: ["Mama", "Mutter"],
          erklaerung: "ма́ма besteht nur aus echten Freunden: „mama“."
        }
      ]
    },
    {
      titel: "Falsche Freunde",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Buchstabe", "Laut", "Beispiel"],
          zeilen: [
            ["В в", "w (nicht b!)", "вода́ (Wasser)"],
            ["Н н", "n (nicht h!)", "нос (Nase)"],
            ["Р р", "r, vorne gerollt (nicht p!)", "парк (Park)"],
            ["С с", "s, scharf wie in „Haus“ (nicht k!)", "сок (Saft)"],
            ["У у", "u (nicht y!)", "суп (Suppe)"],
            ["Х х", "ch wie in „Bach“ (nicht x!)", "хлеб (Brot)"]
          ]
        }
      ],
      merke: [
        "В = w, Н = n, Р = r, С = s, У = u, Х = ch",
        "Diese sechs Buchstaben sehen bekannt aus, klingen aber anders."
      ],
      aufgaben: [
        {
          typ: "input", wort: "В", frage: "Wie wird dieser Buchstabe gesprochen? (lateinischer Buchstabe)",
          antworten: ["w", "v"],
          erklaerung: "В sieht aus wie ein B, ist aber ein W: вода́ (Wasser)."
        },
        {
          typ: "raster", frage: "Wie klingen diese Buchstaben? Schreibe den Laut mit lateinischen Buchstaben.",
          kopf: ["Buchstabe", "Laut"],
          zeilen: [["Н", ["n"]], ["Р", ["r"]], ["С", ["s", "ss"]]],
          erklaerung: "Falsche Freunde: Н = n (нос), Р = r (парк), С = s (сок)."
        },
        {
          typ: "input", wort: "сок", frage: "Lies das Wort. Was bedeutet es? (auf Deutsch)",
          antworten: ["Saft"],
          erklaerung: "с-о-к = „sok“. С ist ein S, kein K."
        },
        {
          typ: "input", wort: "теа́тр", frage: "Lies das Wort. Was bedeutet es? (auf Deutsch)",
          antworten: ["Theater"],
          erklaerung: "т-е-а-т-р = „tjeatr“. Р am Ende ist ein R."
        },
        {
          typ: "input", wort: "У", frage: "Wie wird dieser Buchstabe gesprochen? (lateinischer Buchstabe)",
          antworten: ["u"],
          erklaerung: "У ist ein U: суп (Suppe) = „sup“."
        },
        {
          typ: "mc", wort: "Х", frage: "Wie wird dieser Buchstabe gesprochen?",
          optionen: ["x (wie in Hexe)", "ch (wie in Bach)", "h (wie in Haus)", "k"], richtig: 1,
          erklaerung: "Х ist ein ch-Laut: хлеб (Brot) = „chlep“."
        },
        {
          typ: "input", wort: "парк", frage: "Lies das Wort. Was bedeutet es? (auf Deutsch)",
          antworten: ["Park"], erklaerung: "п-а-р-к = „park“. Р ist hier ein R, kein P."
        },
        {
          typ: "input", wort: "нос", frage: "Lies das Wort. Was bedeutet es? (auf Deutsch)",
          antworten: ["Nase"], erklaerung: "н-о-с = „nos“. Н ist ein N, С ist ein S."
        },
        {
          typ: "input", wort: "суп", frage: "Lies das Wort. Was bedeutet es? (auf Deutsch)",
          antworten: ["Suppe"], erklaerung: "с-у-п = „sup“. У ist ein U."
        },
        {
          typ: "input", wort: "вода́", frage: "Lies das Wort. Was bedeutet es? (auf Deutsch)",
          antworten: ["Wasser"], erklaerung: "В = w, also „wada“: das unbetonte о klingt wie а."
        },
        {
          typ: "input", wort: "хлеб", frage: "Lies das Wort. Was bedeutet es? (auf Deutsch)",
          antworten: ["Brot"], erklaerung: "Х = ch, also „chlep“. Am Wortende klingt б wie „p“."
        }
      ]
    },
    {
      titel: "Neue Buchstaben",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Buchstabe", "Laut"],
          zeilen: [
            ["Б б", "b"],
            ["Г г", "g"],
            ["Д д", "d"],
            ["Е е", "je (wie in „Jena“)"],
            ["Ё ё", "jo"],
            ["Ж ж", "stimmhaftes sch (wie in „Journal“)"],
            ["З з", "stimmhaftes s (wie in „Sonne“)"],
            ["И и", "i (wie in „Biene“)"],
            ["Й й", "kurzes j (чай = „tschaj“)"],
            ["Л л", "l"],
            ["П п", "p"],
            ["Ф ф", "f"],
            ["Ц ц", "z (wie in „Zahn“)"],
            ["Ч ч", "tsch (wie in „Tschüss“)"],
            ["Ш ш", "sch (wie in „Schule“)"],
            ["Щ щ", "weiches, langes sch, seltener als ш (ещё, борщ)"],
            ["Э э", "e (wie in „Bett“)"],
            ["Ю ю", "ju"],
            ["Я я", "ja"]
          ]
        }
      ],
      merke: [
        "Ч = tsch, Ш = sch, Ж = stimmhaftes sch, Ц = z, З = stimmhaftes s",
        "Я = ja, Ю = ju, Е = je, Ё = jo",
        "Das j hörst du nur am Wortanfang und nach Vokalen. Nach einem Konsonanten machen Я, Ю, Е, Ё den Konsonanten weich, ohne j: нет, лёд."
      ],
      links: [{ typ: "lektion", ziel: "2", text: "Vorschau: Lektion 2 (Zahlen und erste Sätze)" }],
      aufgaben: [
        {
          typ: "input", wort: "Ш", frage: "Wie wird dieser Buchstabe gesprochen? (mit lateinischen Buchstaben)",
          antworten: ["sch", "sh"],
          erklaerung: "Ш ist „sch“. Ч dagegen ist „tsch“."
        },
        {
          typ: "input", wort: "Ч", frage: "Wie wird dieser Buchstabe gesprochen? (mit lateinischen Buchstaben)",
          antworten: ["tsch", "tch"],
          erklaerung: "Ч ist „tsch“: чай (Tee) = „tschaj“."
        },
        {
          typ: "mc", wort: "Ц", frage: "Wie wird dieser Buchstabe gesprochen?",
          optionen: ["z (wie in Zahn)", "tsch", "s", "k"], richtig: 0,
          erklaerung: "Ц ist ein z-Laut („ts“), wie in „Zahn“."
        },
        {
          typ: "mc", wort: "Ж", frage: "Wie wird dieser Buchstabe gesprochen?",
          optionen: ["stimmhaftes sch (wie in Journal)", "z", "stimmhaftes s (wie in Sonne)", "tsch"], richtig: 0,
          erklaerung: "Ж ist das stimmhafte „sch“ aus „Journal“. Das „s“ aus „Sonne“ ist З."
        },
        {
          typ: "input", wort: "Я", frage: "Wie wird dieser Buchstabe gesprochen? (mit lateinischen Buchstaben)",
          antworten: ["ja", "ya"],
          erklaerung: "Я sieht aus wie ein gespiegeltes R, klingt aber „ja“."
        },
        {
          typ: "input", wort: "ко́фе", frage: "Lies das Wort. Was bedeutet es? (auf Deutsch)",
          antworten: ["Kaffee"], erklaerung: "ко́фе (ungefähr „kofe“): Ф ist ein F. Nach einem Konsonanten klingt Е ohne j."
        },
        {
          typ: "input", wort: "спаси́бо", frage: "Was bedeutet dieses Wort? (auf Deutsch)",
          antworten: ["Danke", "Danke schön", "Dankeschön"],
          erklaerung: "спаси́бо heißt „danke“."
        },
        {
          typ: "mc", wort: "приве́т", frage: "Was bedeutet dieses Wort?",
          optionen: ["Hallo (locker)", "Danke", "Auf Wiedersehen", "Entschuldigung"], richtig: 0,
          erklaerung: "приве́т heißt „Hallo“ oder „Hi“. Du sagst es zu Freunden und Familie, nicht zu Fremden."
        },
        {
          typ: "reihenfolge", frage: "Bring die Buchstaben in die richtige Reihenfolge: „Tee“",
          teile: ["ч", "а", "й"], trenner: "",
          erklaerung: "чай: Ч = tsch, А = a, Й = kurzes j, also „tschaj“."
        }
      ]
    },
    {
      titel: "Zeichen ohne eigenen Laut",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Zeichen", "Bedeutung"],
          zeilen: [
            ["Ь ь", "Weichheitszeichen, macht den Konsonanten davor weich"],
            ["Ъ ъ", "Härtezeichen, selten, trennt Wortteile"],
            ["Ы ы", "dumpfes i, Zunge weiter hinten als bei „и“"]
          ]
        },
        {
          typ: "text",
          html:
            "<p><strong>Tipp fürs iPad:</strong> Füge die russische Tastatur hinzu (Einstellungen, " +
            "Allgemein, Tastatur, Tastaturen), damit du später kyrillisch tippen kannst.</p>"
        }
      ],
      merke: [
        "Ь und Ъ haben keinen eigenen Laut.",
        "Ы ist ein dumpfes i."
      ],
      aufgaben: [
        {
          typ: "mc", frage: "Welches dieser Zeichen hat keinen eigenen Laut?",
          optionen: ["Ь", "Ы", "Э", "Й"], richtig: 0,
          erklaerung: "Ь ist das Weichheitszeichen. Es macht den Konsonanten davor weich und hat selbst keinen Laut."
        },
        {
          typ: "mc", wort: "Ы", frage: "Wie wird dieser Buchstabe gesprochen?",
          optionen: ["dumpfes i", "u", "e", "gar nicht"], richtig: 0,
          erklaerung: "Ы ist ein dumpfes i, die Zunge liegt weiter hinten als bei И."
        }
      ]
    },
    {
      titel: "Aussprache: stimmhaft wird stimmlos",
      erklaerung: [
        {
          typ: "text",
          html:
            "<p>Wie im Deutschen („Hund“ spricht man „Hunt“) werden stimmhafte Konsonanten manchmal stimmlos gesprochen. " +
            "<strong>Geschrieben wird aber immer der ursprüngliche Buchstabe.</strong> Du musst das nur beim Lesen erkennen.</p>"
        },
        {
          typ: "tabelle",
          titel: "Paare: stimmhaft und stimmlos",
          kopf: ["stimmhaft", "б", "в", "г", "д", "ж", "з"],
          zeilen: [["stimmlos", "п", "ф", "к", "т", "ш", "с"]]
        },
        {
          typ: "tabelle",
          titel: "Wann passiert das?",
          kopf: ["Regel", "Wort", "klingt wie"],
          zeilen: [
            ["am Wortende", "хле<b>б</b> (Brot)", "„chlep“"],
            ["am Wortende", "дру<b>г</b> (Freund, neu)", "„druk“"],
            ["am Wortende", "го<b>д</b> (Jahr, neu)", "„got“"],
            ["vor einem stimmlosen Konsonanten", "ло́<b>ж</b>ка (Löffel, neu)", "„loschka“ (ж vor к wie ш)"],
            ["vor einem stimmlosen Konsonanten", "ав<b>т</b>о́бус (Bus, neu)", "„aftobus“ (в vor т wie ф)"]
          ]
        }
      ],
      merke: [
        "Am Wortende: б → p, в → f, г → k, д → t, ж → sch, з → s.",
        "Vor stimmlosen Konsonanten genauso: ло́жка = „loschka“, авто́бус = „aftobus“.",
        "Die Schreibung bleibt immer gleich: хлеб, nicht хлеп."
      ],
      aufgaben: [
        {
          typ: "raster", frage: "Wie klingen diese Buchstaben am Wortende? Schreibe den Laut mit lateinischen Buchstaben.",
          kopf: ["Buchstabe", "klingt wie"],
          zeilen: [["б (хлеб)", ["p"]], ["г (друг)", ["k"]], ["д (год)", ["t"]], ["з", ["s", "ss"]]],
          erklaerung: "Am Wortende wird stimmhaft zu stimmlos: б → p, г → k, д → t, з → s."
        },
        {
          typ: "input", wort: "друг", frage: "Wie klingt der letzte Laut? (lateinischer Buchstabe)",
          antworten: ["k"], erklaerung: "г am Wortende klingt wie k: друг = „druk“."
        },
        {
          typ: "input", wort: "авто́бус", frage: "Wie klingt das в in diesem Wort? (lateinischer Buchstabe)",
          antworten: ["f"], erklaerung: "в steht vor dem stimmlosen т und klingt deshalb wie f: „aftobus“."
        },
        {
          typ: "mc", wort: "ло́жка", frage: "Wie klingt das ж in diesem Wort?",
          optionen: ["sch (wie in Schule)", "stimmhaftes sch (wie in Journal)", "s", "z"], richtig: 0,
          erklaerung: "ж steht vor dem stimmlosen к und klingt wie ш: „loschka“."
        },
        {
          typ: "mc", frage: "Du hörst „got“ und es bedeutet „Jahr“. Wie schreibt man das Wort?",
          optionen: ["год", "гот", "кот"], richtig: 0,
          erklaerung: "Man schreibt год, gesprochen wird „got“. кот (Kater) ist ein anderes Wort."
        },
        {
          typ: "mc", frage: "Fehler finden: Welches Wort ist falsch geschrieben?",
          optionen: ["хлеп", "хлеб", "друг", "год"], richtig: 0,
          erklaerung: "Man hört „chlep“, schreibt aber хлеб. Die Schreibung ändert sich nie."
        },
        {
          typ: "input", wort: "друг", frage: "Lies das Wort. Was bedeutet es? (auf Deutsch)",
          antworten: ["Freund"], erklaerung: "друг = Freund, gesprochen „druk“."
        }
      ]
    },
    {
      titel: "Hart und weich: брат oder брать?",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Viele russische Konsonanten gibt es zweimal: <strong>hart</strong> und <strong>weich</strong>. Weich spricht man mit der Zunge Richtung Gaumen, als käme ein ganz kurzes j mit. " +
            "Das gibt es im Deutschen nicht, und es verändert die Bedeutung.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["hart", "weich"],
          zeilen: [
            ["брат (Bruder)", "брать (nehmen)"],
            ["ест (er isst)", "есть (essen)"],
            ["у́гол (Ecke)", "у́голь (Kohle)"]
          ]
        },
        {
          typ: "tabelle",
          kopf: ["Was macht den Konsonanten davor weich?", "Beispiel"],
          zeilen: [
            ["ь", "брать, день"],
            ["е, ё, ю, я, и", "нет, лёд, тётя"],
            ["а, о, у, ы, э lassen ihn hart", "брат, дом, сын"],
            ["ж, ш, ц sind immer hart", "жить klingt wie „schyt“"],
            ["ч, щ, й sind immer weich", "чай, ещё"]
          ]
        }
      ],
      merke: [
        "Weich = Zunge zum Gaumen, wie ein kurzes j: брать.",
        "Weich machen: ь und е, ё, ю, я, и danach.",
        "ж, ш, ц immer hart, ч, щ, й immer weich."
      ],
      aufgaben: [
        { typ: "mc", wort: "брать", frage: "Ist das т am Ende hart oder weich?", optionen: ["weich", "hart"], richtig: 0, erklaerung: "ь macht das т weich. брать = nehmen, брат = Bruder." },
        { typ: "input", wort: "нет", frage: "Ist das н hart oder weich? (Schreib: hart oder weich)", antworten: ["weich"], erklaerung: "е macht den Konsonanten davor weich." },
        { typ: "input", wort: "дом", frage: "Ist das д hart oder weich? (Schreib: hart oder weich)", antworten: ["hart"], erklaerung: "о lässt den Konsonanten hart." },
        { typ: "raster", frage: "Hart oder weich am Wortende?", kopf: ["Wort", "Ende"], zeilen: [["брат", ["hart"]], ["брать", ["weich"]], ["ест", ["hart"]], ["есть", ["weich"]]], erklaerung: "Nur ь macht das т am Ende weich." },
        { typ: "mc", frage: "Welcher Buchstabe ist immer hart, egal was folgt?", optionen: ["ш", "ч", "щ", "й"], richtig: 0, erklaerung: "ж, ш, ц sind immer hart, ч, щ, й immer weich." }
      ]
    },
    {
      titel: "Unbetontes е und я klingen wie i",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Unbetontes о klingt wie a. Genauso klingen <strong>unbetontes е und я</strong> wie ein kurzes <strong>i</strong>. Die Schreibung bleibt gleich.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Wort", "klingt etwa wie", "Bedeutung"],
          zeilen: [
            ["сестра́", "„sistra“", "Schwester"],
            ["язы́к", "„jisyk“", "Sprache, Zunge"],
            ["сего́дня", "„siwodnja“", "heute"],
            ["тепе́рь", "„tipjer“", "jetzt"]
          ]
        },
        {
          typ: "text",
          html: "<p>Betont bleiben е und я deutlich: <strong>нет</strong> (njet), <strong>мя́со</strong> (mjasa). Deshalb lohnt es sich, die Betonung immer mitzulernen.</p>"
        }
      ],
      merke: [
        "Unbetontes е und я klingen wie i: сестра́ = „sistra“, язы́к = „jisyk“.",
        "Betont bleiben sie: нет, мя́со."
      ],
      aufgaben: [
        { typ: "mc", wort: "сестра́", frage: "Wie klingt das е?", optionen: ["wie i", "wie je", "wie a"], richtig: 0, erklaerung: "Die Betonung liegt auf а, das е ist unbetont und klingt wie i." },
        { typ: "mc", wort: "нет", frage: "Wie klingt das е hier?", optionen: ["deutlich wie e (betont)", "wie i"], richtig: 0, erklaerung: "нет hat nur eine Silbe, das е ist betont." },
        { typ: "input", wort: "язы́к", frage: "Wie klingt die erste Silbe? (Schreib: ja oder ji)", antworten: ["ji"], erklaerung: "Unbetontes я klingt wie ji: „jisyk“." },
        { typ: "input", wort: "мя́со", frage: "Ist das я betont? (Schreib: ja oder nein)", antworten: ["ja"], erklaerung: "Der Akzent steht auf я, also klingt es deutlich: „mjasa“." },
        { typ: "input", wort: "сего́дня", frage: "Wie klingt das е in der ersten Silbe? (Schreib: i oder je)", antworten: ["i"], erklaerung: "Unbetont: „siwodnja“." }
      ]
    }
  ],
  details: {
    betonung: {
      titel: "Betonung und unbetontes о",
      erklaerung: [
        {
          typ: "text",
          html:
            "<p>Jedes russische Wort hat eine betonte Silbe. Im Alltag wird sie nicht aufgeschrieben. " +
            "In Anki und in dieser App steht sie als Zeichen über dem Vokal: ма́ма, вода́.</p>" +
            "<p>Unbetontes <em>о</em> klingt ungefähr wie <em>а</em>: вода́ spricht man „wada“, nicht „woda“.</p>" +
            "<p>Die Betonung lernst du mit jedem Wort in Anki mit, dort hörst du sie auch.</p>"
        }
      ],
      merke: ["Betonungszeichen gibt es nur im Lernmaterial.", "Unbetontes о klingt ungefähr wie а."]
    }
  },
  festigung: {
    runde: 12,
    aufgaben: [
      {
        typ: "input", wort: "хлеб", frage: "Wie klingt der letzte Laut? (lateinischer Buchstabe)",
        antworten: ["p"], erklaerung: "б am Wortende klingt wie p: „chlep“."
      },
      {
        typ: "input", wort: "год", frage: "Wie klingt der letzte Laut? (lateinischer Buchstabe)",
        antworten: ["t"], erklaerung: "д am Wortende klingt wie t: „got“."
      }
    ]
  },
  wiederholung: []
});
