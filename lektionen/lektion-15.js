// Lektion 15: Genitiv I (у, нет, из, Besitz). Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 18 (у, из, без, для, о́коло, по́сле, до, от, ры́ба, ключ, столи́ца, прекра́сно …) und früher.
// Neu eingeführt: Genitiv Einzahl, ма́тери/до́чери, у него́ usw. nach Präpositionen.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "15",
  einleitung:
    "<p>Der <strong>Genitiv</strong> (2. Fall) ist der häufigste Fall im Russischen. Du kennst ihn schon aus У меня́ нет бра́та (Lektion 14). " +
    "Er zeigt, wem etwas gehört (das Haus <em>des Bruders</em>), und steht nach нет und vielen kleinen Wörtern wie из (aus), без (ohne) und для (für).</p>",
  abschnitte: [
    {
      titel: "Die Endungen",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Grundform", "Genitiv", "Regel"],
          zeilen: [
            ["брат, стол", "бра́т<b>а</b>, стол<b>а́</b>", "Konsonant + а"],
            ["музе́й", "музе́<b>я</b>", "й → я"],
            ["окно́", "окн<b>а́</b>", "о → а"],
            ["сестра́, ры́ба", "сестр<b>ы́</b>, ры́б<b>ы</b>", "а → ы"],
            ["кни́га, соба́ка", "кни́г<b>и</b>, соба́к<b>и</b>", "а → и (nach г к х ж ш щ ч)"],
            ["Росси́я", "Росси́<b>и</b>", "я → и"],
            ["дверь", "две́р<b>и</b>", "ь → и (weiblich)"]
          ]
        },
        {
          typ: "text",
          html: "<p>Entscheidend ist die Endung der Grundform. Männlich und sächlich (Konsonant, -й, männlich -ь, -о, -е): <strong>-а/-я</strong> (дождь → дождя́). Wörter auf -а/-я (auch männliche wie па́па) und weibliche auf -ь: <strong>-ы/-и</strong>. " +
            "Zwei wichtige Ausnahmen: мать → ма́тери, дочь → до́чери.</p>"
        }
      ],
      merke: [
        "Männlich/sächlich: -а/-я (бра́та, окна́, музе́я).",
        "Auf -а/-я (auch па́па) und weiblich -ь: -ы/-и (сестры́, па́пы, Росси́и).",
        "мать → ма́тери, дочь → до́чери."
      ],
      links: [{ typ: "lektion", ziel: "14", text: "Siehe auch: Lektion 14 · У меня́ нет …" }],
      aufgaben: [
        { typ: "input", wort: "стол", frage: "Schreibe den Genitiv.", antworten: ["стола́"], erklaerung: "Männlich: + а. Die Betonung springt auf die Endung: стола́." },
        { typ: "input", wort: "ры́ба", frage: "Schreibe den Genitiv.", antworten: ["ры́бы"], erklaerung: "Weiblich -а → -ы." },
        { typ: "mc", wort: "кни́га", frage: "Wie lautet der Genitiv?", optionen: ["кни́ги", "кни́гы", "кни́гу", "кни́ге"], richtig: 0, erklaerung: "Nach г steht и: кни́ги." },
        { typ: "raster", frage: "Ergänze den Genitiv.", kopf: ["Grundform", "Genitiv"], zeilen: [["брат", ["бра́та"]], ["окно́", ["окна́"]], ["Росси́я", ["Росси́и"]], ["дверь", ["две́ри"]]], erklaerung: "Konsonant + а, -о → -а, -я → -и, weiblich -ь → -и." },
        { typ: "input", wort: "музе́й", frage: "Schreibe den Genitiv.", antworten: ["музе́я"], erklaerung: "й → я: музе́я." },
        { typ: "mc", wort: "мать", frage: "Wie lautet der Genitiv?", optionen: ["ма́тери", "ма́ти", "ма́тя", "ма́ты"], richtig: 0, erklaerung: "Ausnahme: мать → ма́тери." },
        { typ: "reihenfolge", frage: "Bilde den Genitiv von сестра́ aus Stamm und Endung.", teile: ["сестр", "ы́"], erklaerung: "а → ы: сестры́." },
        { typ: "mc", frage: "Fehler finden: Welche Genitivform ist falsch?", optionen: ["соба́кы", "соба́ки", "бра́та", "сестры́"], richtig: 0, erklaerung: "Nach к steht nie ы: соба́ки." }
      ]
    },
    {
      titel: "Wem gehört es? Besitz und у",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Der Besitzer steht im Genitiv <strong>nach</strong> dem Ding, wie im Deutschen „das Haus des Bruders“:</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["дом бра́т<b>а</b>", "das Haus des Bruders"],
            ["маши́на па́п<b>ы</b>", "Papas Auto"],
            ["кни́га сестр<b>ы́</b>", "das Buch der Schwester"],
            ["столи́ца Узбекиста́н<b>а</b>", "die Hauptstadt Usbekistans"],
            ["У ма́м<b>ы</b> есть сестра́.", "Mama hat eine Schwester."],
            ["У бра́т<b>а</b> нет маши́н<b>ы</b>.", "Der Bruder hat kein Auto."]
          ]
        },
        {
          typ: "text",
          html: "<p>Nach у steht der Genitiv. So sagst du „X hat“: <strong>У ма́мы есть …</strong> Mit Pronomen kennst du das schon: у меня́, у него́.</p>"
        }
      ],
      merke: [
        "Besitzer im Genitiv danach: дом бра́та, маши́на па́пы.",
        "у + Genitiv = X hat: У ма́мы есть сестра́."
      ],
      aufgaben: [
        { typ: "input", satz: "маши́на ___", frage: "„Papas Auto“: Schreibe die Form von па́па.", antworten: ["па́пы"], erklaerung: "па́па endet auf -а: Genitiv па́пы." },
        { typ: "mc", satz: "дом ___", frage: "„das Haus des Bruders“: Welche Form passt?", optionen: ["бра́та", "брат", "бра́ту", "бра́те"], richtig: 0, erklaerung: "Männlich + а: бра́та." },
        { typ: "input", satz: "У ___ есть ко́шка.", frage: "„Oma hat eine Katze.“ Schreibe die Form von ба́бушка.", antworten: ["ба́бушки"], erklaerung: "у + Genitiv, nach к steht и: ба́бушки." },
        { typ: "mc", satz: "столи́ца ___", frage: "„die Hauptstadt Russlands“: Welche Form passt?", optionen: ["Росси́и", "Росси́я", "Росси́ю", "Росси́е"], richtig: 0, erklaerung: "-я → -и: Росси́и." },
        { typ: "input", satz: "Ташке́нт – столи́ца Узбекиста́на.", frage: "Übersetze ins Deutsche.", antworten: ["Taschkent ist die Hauptstadt Usbekistans", "Taschkent ist die Hauptstadt von Usbekistan", "Tashkent ist die Hauptstadt Usbekistans", "Tashkent ist die Hauptstadt von Usbekistan", "Taschkent ist Usbekistans Hauptstadt"], erklaerung: "Der Gedankenstrich ersetzt „ist“. Узбекиста́на = Genitiv." },
        { typ: "input", satz: "У бра́та нет маши́ны.", frage: "Übersetze ins Deutsche.", antworten: ["Der Bruder hat kein Auto", "Mein Bruder hat kein Auto", "Bruder hat kein Auto"], erklaerung: "у бра́та = der Bruder hat, нет маши́ны = kein Auto." },
        { typ: "reihenfolge", frage: "Bilde: „Mama hat eine Schwester.“", teile: ["У", "ма́мы", "есть", "сестра́."], erklaerung: "у + Genitiv: ма́мы." }
      ]
    },
    {
      titel: "из, без, для und andere",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Wort", "Bedeutung", "Beispiel"],
          zeilen: [
            ["из", "aus", "Я из Герма́ни<b>и</b>. (Ich komme aus Deutschland.)"],
            ["без", "ohne", "чай без са́хар<b>а</b> (Tee ohne Zucker)"],
            ["для", "für", "пода́рок для ма́м<b>ы</b> (Geschenk für Mama)"],
            ["от", "von (jemandem)", "пода́рок от бра́т<b>а</b> (Geschenk vom Bruder)"],
            ["по́сле", "nach (zeitlich)", "по́сле обе́д<b>а</b> (nach dem Mittagessen)"],
            ["до", "bis, vor", "до ве́чер<b>а</b> (bis zum Abend)"],
            ["о́коло", "in der Nähe von", "о́коло до́м<b>а</b> (beim Haus)"]
          ]
        },
        {
          typ: "text",
          html: "<p>Nach all diesen Wörtern steht der Genitiv. Am wichtigsten ist <strong>Отку́да ты? – Я из …</strong> (Woher kommst du? – Ich komme aus …). " +
            "Pronomen bekommen nach diesen Wörtern wie nach у ein н: для него́, без неё.</p>"
        }
      ],
      merke: [
        "из, без, для, от, по́сле, до, о́коло + Genitiv.",
        "Отку́да ты? – Я из Герма́нии / из Ташке́нта.",
        "Pronomen mit н: для него́, без неё, у них."
      ],
      links: [{ typ: "detail", ziel: "praep", text: "Ausführlich erklärt: welcher Fall nach welchem Wort" }],
      aufgaben: [
        { typ: "mc", satz: "Я из ___ .", frage: "„Ich komme aus Deutschland.“ Welche Form passt?", optionen: ["Герма́нии", "Герма́ния", "Герма́нию", "Герма́ние"], richtig: 0, erklaerung: "из + Genitiv: Герма́нии." },
        { typ: "input", satz: "Моя́ ма́ма из ___ .", frage: "„Meine Mama kommt aus Taschkent.“ Schreibe die Form von Ташке́нт.", antworten: ["Ташке́нта"], erklaerung: "из + Genitiv, männlich + а: Ташке́нта." },
        { typ: "mc", satz: "Чай без ___ , пожа́луйста.", frage: "„Tee ohne Zucker, bitte.“ Welche Form passt?", optionen: ["са́хара", "са́хар", "са́харе", "са́хару"], richtig: 0, erklaerung: "без + Genitiv: са́хара." },
        { typ: "input", satz: "Э́то пода́рок для ___ .", frage: "„Das ist ein Geschenk für Mama.“ Schreibe die Form von ма́ма.", antworten: ["ма́мы"], erklaerung: "для + Genitiv: ма́мы." },
        { typ: "mc", satz: "Э́то для ___ .", frage: "„Das ist für ihn.“ Was passt?", optionen: ["него́", "его́", "он", "ему́"], richtig: 0, erklaerung: "Nach Präpositionen mit н: для него́." },
        { typ: "input", satz: "по́сле ___", frage: "„nach dem Mittagessen“: Schreibe die Form von обе́д.", antworten: ["обе́да"], erklaerung: "по́сле + Genitiv: обе́да." },
        { typ: "input", satz: "Отку́да ты? – Я из Герма́нии.", frage: "Übersetze die Antwort ins Deutsche.", antworten: ["Ich komme aus Deutschland", "Ich bin aus Deutschland"], erklaerung: "из Герма́нии = aus Deutschland." },
        { typ: "input", satz: "Э́то пода́рок от бра́та.", frage: "Übersetze ins Deutsche.", antworten: ["Das ist ein Geschenk vom Bruder", "Das ist ein Geschenk von meinem Bruder", "Das ist ein Geschenk von dem Bruder", "Das ist ein Geschenk von Bruder"], erklaerung: "от + Genitiv = von (jemandem)." },
        { typ: "reihenfolge", frage: "Bilde: „Ich komme aus Usbekistan.“", teile: ["Я", "из", "Узбекиста́на."], erklaerung: "из + Genitiv: Узбекиста́на." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz ist falsch?", optionen: ["Я из Герма́ния.", "Я из Герма́нии.", "Чай без са́хара.", "Пода́рок для бра́та."], richtig: 0, erklaerung: "из + Genitiv: Герма́нии." }
      ]
    },
    {
      titel: "нет + Genitiv",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Nach <strong>нет</strong> („es gibt kein“, „ist nicht da“) steht immer der Genitiv. Das gilt auch, wenn jemand nicht da ist:</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Здесь нет ры́б<b>ы</b>.", "Hier gibt es keinen Fisch."],
            ["У меня́ нет ключ<b>а́</b>.", "Ich habe keinen Schlüssel."],
            ["Ма́м<b>ы</b> нет до́ма.", "Mama ist nicht zu Hause."],
            ["Па́п<b>ы</b> сего́дня нет.", "Papa ist heute nicht da."]
          ]
        }
      ],
      merke: [
        "нет + Genitiv: нет ры́бы, нет ключа́.",
        "Jemand ist nicht da: Ма́мы нет до́ма."
      ],
      aufgaben: [
        { typ: "input", satz: "У меня́ нет ___ .", frage: "„Ich habe keinen Schlüssel.“ Schreibe die Form von ключ.", antworten: ["ключа́"], erklaerung: "нет + Genitiv: ключа́ (Betonung auf der Endung)." },
        { typ: "mc", satz: "___ нет до́ма.", frage: "„Mama ist nicht zu Hause.“ Welche Form passt?", optionen: ["Ма́мы", "Ма́ма", "Ма́му", "Ма́ме"], richtig: 0, erklaerung: "Wer nicht da ist, steht nach нет im Genitiv: Ма́мы нет до́ма." },
        { typ: "mc", satz: "Здесь нет ___ .", frage: "„Hier gibt es keinen Fisch.“ Welche Form passt?", optionen: ["ры́бы", "ры́ба", "ры́бу", "ры́бе"], richtig: 0, erklaerung: "нет + Genitiv: ры́бы." },
        { typ: "input", satz: "Па́пы сего́дня нет.", frage: "Übersetze ins Deutsche.", antworten: ["Papa ist heute nicht da", "Papa ist heute nicht hier", "Papa ist heute nicht zu Hause", "Papa ist heute weg"], erklaerung: "Па́пы нет = Papa ist nicht da." },
        { typ: "reihenfolge", frage: "Bilde: „Oma ist nicht zu Hause.“", teile: ["Ба́бушки", "нет", "до́ма."], erklaerung: "ба́бушка → ба́бушки (Genitiv)." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz mit нет ist falsch?", optionen: ["Ма́ма нет до́ма.", "Ма́мы нет до́ма.", "У меня́ нет ключа́.", "Здесь нет ры́бы."], richtig: 0, erklaerung: "Nach нет steht der Genitiv: Ма́мы нет до́ма." }
      ]
    },
    {
      titel: "Nationalitäten: не́мец, узбе́чка",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Die Sprachen kennst du schon (по-ру́сски). Für Personen gibt es eigene Wörter, verschieden für Mann und Frau. Sie werden <strong>kleingeschrieben</strong>. " +
            "ру́сский ist ein Adjektiv und hat Adjektivendungen.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Land", "Mann", "Frau", "Mehrzahl", "Sprache"],
          zeilen: [
            ["Герма́ния", "не́мец", "не́мка", "не́мцы", "по-неме́цки"],
            ["Узбекиста́н", "узбе́к", "узбе́чка", "узбе́ки", "по-узбе́кски"],
            ["Росси́я", "ру́сский", "ру́сская", "ру́сские", "по-ру́сски"]
          ]
        },
        {
          typ: "text",
          html: "<p>Я не́мец. Я из Герма́нии. Моя́ ба́бушка узбе́чка, она́ из Ташке́нта. " +
            "In Usbekistan sprechen viele Russisch, auch wenn sie keine Russen sind: Она́ узбе́чка, но говори́т по-ру́сски.</p>"
        }
      ],
      merke: [
        "не́мец / не́мка, узбе́к / узбе́чка, ру́сский / ру́сская (Adjektiv). Kleinschreibung.",
        "Я не́мец (Frau: не́мка). Я из Герма́нии.",
        "Mehrzahl: не́мцы (е fällt weg), узбе́ки, ру́сские."
      ],
      aufgaben: [
        { typ: "raster", frage: "Bilde die weibliche Form.", kopf: ["Mann", "Frau"], zeilen: [["не́мец", ["не́мка"]], ["узбе́к", ["узбе́чка"]], ["ру́сский", ["ру́сская"]]], erklaerung: "ру́сская hat die Adjektivendung -ая." },
        { typ: "input", frage: "Ein Mann aus Deutschland sagt: „Ich bin Deutscher.“", antworten: ["Я не́мец"], erklaerung: "Mann: не́мец, Frau: не́мка." },
        { typ: "input", satz: "Моя́ ба́бушка узбе́чка.", frage: "Übersetze ins Deutsche.", antworten: ["Meine Oma ist Usbekin", "Meine Großmutter ist Usbekin", "Meine Oma ist eine Usbekin", "Meine Großmutter ist eine Usbekin"], erklaerung: "узбе́чка = Usbekin." },
        { typ: "mc", wort: "не́мка", frage: "Fehler finden: Welcher Satz ist falsch?", optionen: ["Она́ не́мец.", "Она́ не́мка.", "Он не́мец."], richtig: 0, erklaerung: "Eine Frau ist не́мка." },
        { typ: "input", satz: "Они́ ___ .", frage: "„Sie sind Deutsche.“ (Mehrzahl von не́мец)", antworten: ["не́мцы"], erklaerung: "Das е fällt weg: не́мцы." },
        { typ: "luecken", frage: "Eine Frau sagt: „Ich bin Deutsche, aus Deutschland.“", text: "Я {1}, из {2}.", luecken: [["не́мка"], ["Герма́нии"]], erklaerung: "из + Genitiv: Герма́нии." }
      ]
    }
  ],
  details: {
    praep: {
      titel: "Welcher Fall nach welchem Wort",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Fall", "nach …"],
          zeilen: [
            ["Präpositiv", "в, на (wo?), о (über)"],
            ["Akkusativ", "Verben wie ви́деть, люби́ть, покупа́ть; про"],
            ["Genitiv", "у, нет, из, без, для, от, по́сле, до, о́коло"]
          ]
        },
        {
          typ: "text",
          html: "<p>Woher-Fragen haben ihr Gegenstück: Wer в Ташке́нте wohnt, kommt из Ташке́нта. Wer на рабо́те ist, kommt с рабо́ты. с kommt später.</p>"
        }
      ],
      merke: ["Genitiv nach у, нет und den meisten kleinen Wörtern wie из, без, для."]
    }
  },
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Welche Reihe ist richtig?", optionen: ["из Ташке́нта, без са́хара, для ма́мы", "из Ташке́нт, без са́хар, для ма́ма", "из Ташке́нте, без са́хару, для ма́му"], richtig: 0, erklaerung: "Alle drei Wörter verlangen den Genitiv." },
      { typ: "input", satz: "Чай без са́хара, пожа́луйста.", frage: "Übersetze ins Deutsche.", antworten: ["Tee ohne Zucker, bitte", "Tee ohne Zucker bitte", "Einen Tee ohne Zucker, bitte", "Bitte Tee ohne Zucker"], erklaerung: "без + Genitiv = ohne." }
    ]
  },
  wiederholung: [
    { lektion: "14", typ: "mc", satz: "___ есть соба́ка.", frage: "„Er hat einen Hund.“ Was passt?", optionen: ["У него́", "У его́", "Он", "У он"], richtig: 0, erklaerung: "Nach у kommt н dazu: у него́." },
    { lektion: "13", typ: "mc", satz: "___ дом", frage: "„ein großes Haus“: Welche Form passt?", optionen: ["большо́й", "большы́й", "больша́я", "большо́е"], richtig: 0, erklaerung: "Betonte Endung, männlich: большо́й." },
    { lektion: "12", typ: "mc", satz: "Я жду ___ .", frage: "„Ich warte auf einen Freund.“ Welche Form passt?", optionen: ["дру́га", "друг", "дру́гу", "дру́ге"], richtig: 0, erklaerung: "Person, männlich: дру́га." },
    { lektion: "11", typ: "mc", wort: "Узбекиста́н", frage: "Wie heißt „in Usbekistan“?", optionen: ["в Узбекиста́не", "в Узбекиста́ни", "в Узбекиста́н", "в Узбекиста́на"], richtig: 0, erklaerung: "Männlich auf Konsonant, also regelmäßig + е." }
  ]
});
