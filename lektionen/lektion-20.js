// Lektion 20: Dativ (Adressat, мне нра́вится). Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 24 (нра́виться, помога́ть, дари́ть, дава́ть, пока́зывать, отвеча́ть, споко́йный, удо́бный, просто́й …) und früher.
// Neu eingeführt: Dativformen, Pronomen мне … им, к + Dativ, мне хо́лодно / мне ну́жно als feste Muster.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "20",
  einleitung:
    "<p>Der <strong>Dativ</strong> antwortet auf die Frage <strong>Кому́?</strong> (wem?). Du brauchst ihn, wenn du jemandem etwas gibst, schenkst, zeigst oder hilfst. " +
    "Und du kennst ihn schon, ohne es zu wissen: <strong>Мне</strong> два́дцать лет ist ein Dativ, wörtlich „mir sind zwanzig Jahre“.</p>",
  abschnitte: [
    {
      titel: "Die Endungen",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Grundform", "Dativ", "Regel"],
          zeilen: [
            ["брат, друг", "бра́т<b>у</b>, дру́г<b>у</b>", "männlich: + у"],
            ["учи́тель", "учи́тел<b>ю</b>", "-ь → -ю"],
            ["ма́ма, сестра́", "ма́м<b>е</b>, сестр<b>е́</b>", "-а → -е"],
            ["па́па, де́душка", "па́п<b>е</b>, де́душк<b>е</b>", "auch männlich auf -а: -е"],
            ["Мари́я, Росси́я", "Мари́<b>и</b>, Росси́<b>и</b>", "-ия → -ии"],
            ["мать, дочь", "ма́тер<b>и</b>, до́чер<b>и</b>", "Sonderformen"]
          ]
        },
        {
          typ: "text",
          html: "<p>Weibliche Wörter haben im Dativ dieselbe Endung wie im Präpositiv (о ма́ме – ма́ме). Neu ist also vor allem das <strong>-у/-ю</strong> bei männlichen Wörtern.</p>"
        }
      ],
      merke: [
        "Кому́? = wem?",
        "männlich: -у/-ю (бра́ту), weiblich: -е (ма́ме), -ия/-ь: -и (Мари́и, ма́тери).",
        "па́па, де́душка: па́пе, де́душке."
      ],
      links: [{ typ: "detail", ziel: "dativ", text: "Ausführlich erklärt: wann man den Dativ braucht" }],
      aufgaben: [
        { typ: "raster", frage: "Я звоню́ … (Ich rufe … an.) Setze in den Dativ.", kopf: ["Grundform", "Dativ"], zeilen: [["брат", ["бра́ту"]], ["ма́ма", ["ма́ме"]], ["де́душка", ["де́душке"]]], erklaerung: "звони́ть + Dativ. Männlich: + у, auf -а (auch де́душка): -е." },
        { typ: "input", satz: "Я пишу́ ___ .", frage: "„Ich schreibe dem Lehrer.“ Ergänze учи́тель im Dativ.", antworten: ["учи́телю"], erklaerung: "-ь → -ю." },
        { typ: "input", satz: "Ма́ма помога́ет ___ .", frage: "„Mama hilft der Tochter.“ Ergänze дочь im Dativ.", antworten: ["до́чери"], erklaerung: "дочь → до́чери (Sonderform)." },
        { typ: "input", satz: "Я пишу́ дру́гу.", frage: "Übersetze ins Deutsche.", antworten: ["Ich schreibe einem Freund", "Ich schreibe dem Freund", "Ich schreibe meinem Freund"], erklaerung: "дру́гу = (dem) Freund, Dativ." },
        { typ: "reihenfolge", frage: "Bilde: „Ich rufe Oma an.“", teile: ["Я", "звоню́", "ба́бушке."], erklaerung: "Im Deutschen Akkusativ (Oma anrufen), im Russischen Dativ." },
        { typ: "mc", frage: "Fehler finden: Welche Dativform ist falsch?", optionen: ["бра́те", "бра́ту", "сестре́", "па́пе"], richtig: 0, erklaerung: "Männlich: бра́ту. бра́те ist Präpositiv." }
      ]
    },
    {
      titel: "Geben, schenken, zeigen, helfen",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Verb", "Formen", "Beispiel"],
          zeilen: [
            ["дава́ть (geben)", "да<b>ю́</b>, да<b>ёшь</b>, да<b>ёт</b>", "Я даю́ бра́ту кни́гу."],
            ["дари́ть (schenken)", "дар<b>ю́</b>, да́р<b>ишь</b>", "Я дарю́ ма́ме цветы́."],
            ["пока́зывать (zeigen)", "пока́зыва<b>ю</b>, пока́зыва<b>ешь</b>", "Я пока́зываю дру́гу фо́то."],
            ["помога́ть (helfen)", "помога́<b>ю</b>, помога́<b>ешь</b>", "Я помога́ю па́пе."],
            ["отвеча́ть (antworten)", "отвеча́<b>ю</b>, отвеча́<b>ешь</b>", "Я отвеча́ю учи́телю."],
            ["звони́ть (anrufen)", "звон<b>ю́</b>, звон<b>и́шь</b>", "Я звоню́ сестре́."]
          ]
        },
        {
          typ: "text",
          html: "<p>Wie im Deutschen: <strong>wem</strong> im Dativ, <strong>was</strong> im Akkusativ. Я даю́ <em>бра́ту</em> (wem) <em>кни́гу</em> (was).</p>" +
            "<p>Achtung bei <strong>звони́ть</strong>: im Deutschen „jemanden anrufen“ (Akkusativ), im Russischen Dativ: Я звоню́ ма́ме. <strong>помога́ть</strong> nimmt wie „helfen“ den Dativ.</p>"
        }
      ],
      merke: [
        "дава́ть, дари́ть, пока́зывать, помога́ть, отвеча́ть, звони́ть + Dativ.",
        "дава́ть: даю́, даёшь (ohne -ва-).",
        "Я даю́ бра́ту (wem) кни́гу (was)."
      ],
      aufgaben: [
        { typ: "input", satz: "Я ___ бра́ту кни́гу.", frage: "„Ich gebe dem Bruder ein Buch.“ Ergänze дава́ть.", antworten: ["даю́"], erklaerung: "дава́ть: я даю́ (ohne -ва-)." },
        { typ: "input", satz: "Ты ___ ма́ме цветы́?", frage: "„Schenkst du Mama Blumen?“ Ergänze дари́ть.", antworten: ["да́ришь"], erklaerung: "дари́ть: ты да́ришь (Betonung springt nach vorn)." },
        { typ: "input", satz: "Я пока́зываю ___ фо́то.", frage: "„Ich zeige der Schwester das Foto.“ Ergänze сестра́ im Dativ.", antworten: ["сестре́"], erklaerung: "wem? Dativ: сестре́." },
        { typ: "mc", satz: "Я дарю́ па́пе ___ .", frage: "„Ich schenke Papa ein Buch.“ Welche Form passt?", optionen: ["кни́гу", "кни́ге", "кни́ги", "кни́га"], richtig: 0, erklaerung: "was? Akkusativ: кни́гу. wem? Dativ: па́пе." },
        { typ: "input", satz: "Я помога́ю ма́ме.", frage: "Übersetze ins Deutsche.", antworten: ["Ich helfe Mama", "Ich helfe der Mutter", "Ich helfe meiner Mutter", "Ich helfe meiner Mama"], erklaerung: "помога́ть + Dativ." },
        { typ: "input", satz: "Он отвеча́ет учи́телю.", frage: "Übersetze ins Deutsche.", antworten: ["Er antwortet dem Lehrer", "Er antwortet einem Lehrer"], erklaerung: "отвеча́ть + Dativ." },
        { typ: "reihenfolge", frage: "Bilde: „Ich schenke Mama Blumen.“", teile: ["Я", "дарю́", "ма́ме", "цветы́."], erklaerung: "Meist wem (ма́ме) vor was (цветы́)." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz mit звони́ть ist falsch?", optionen: ["Я звоню́ ма́му.", "Я звоню́ ма́ме.", "Я звоню́ бра́ту.", "Я звоню́ сестре́."], richtig: 0, erklaerung: "звони́ть + Dativ: ма́ме." }
      ]
    },
    {
      titel: "мне, тебе́, ему́ …",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Person", "Dativ", "Beispiel"],
          zeilen: [
            ["я", "мне", "Да́йте мне, пожа́луйста."],
            ["ты", "тебе́", "Я тебе́ звоню́."],
            ["он", "ему́", "Я ему́ помога́ю."],
            ["она́", "ей", "Я ей пишу́."],
            ["мы", "нам", "Он нам даёт чай."],
            ["вы", "вам", "Э́то вам!"],
            ["они́", "им", "Я им отвеча́ю."]
          ]
        },
        {
          typ: "text",
          html: "<p>Das Pronomen steht meist vor dem Verb: Я ему́ помога́ю. <strong>Э́то вам!</strong> (Das ist für Sie!) sagt man, wenn man ein Geschenk überreicht.</p>"
        }
      ],
      merke: [
        "мне, тебе́, ему́, ей, нам, вам, им.",
        "Э́то вам! = Das ist für Sie / euch!"
      ],
      aufgaben: [
        { typ: "input", satz: "Я ___ помога́ю.", frage: "„Ich helfe ihm.“ Ergänze das Pronomen.", antworten: ["ему́"], erklaerung: "ему́ = ihm (Dativ), его́ = ihn (Akkusativ)." },
        { typ: "input", satz: "Я ___ пишу́.", frage: "„Ich schreibe ihr.“ Ergänze das Pronomen.", antworten: ["ей"], erklaerung: "ей = ihr (Dativ)." },
        { typ: "mc", satz: "Ты ___ звони́шь?", frage: "„Rufst du mich an?“ Was passt?", optionen: ["мне", "меня́", "я", "мной"], richtig: 0, erklaerung: "звони́ть + Dativ: мне." },
        { typ: "mc", satz: "Э́то ___ !", frage: "„Das ist für Sie!“ (beim Schenken) Was passt?", optionen: ["вам", "вас", "вы", "ваш"], richtig: 0, erklaerung: "Э́то вам! – Dativ von вы." },
        { typ: "input", satz: "Я тебе́ помога́ю.", frage: "Übersetze ins Deutsche.", antworten: ["Ich helfe dir"], erklaerung: "тебе́ = dir." },
        { typ: "input", satz: "Он им отвеча́ет.", frage: "Übersetze ins Deutsche.", antworten: ["Er antwortet ihnen"], erklaerung: "им = ihnen." },
        { typ: "reihenfolge", frage: "Bilde: „Wir rufen euch an.“", teile: ["Мы", "вам", "звони́м."], erklaerung: "Das Pronomen steht meist vor dem Verb. Auch „Мы звони́м вам.“ ist möglich." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz mit Pronomen ist falsch?", optionen: ["Я его́ помога́ю.", "Я ему́ помога́ю.", "Я его́ ви́жу.", "Я ей звоню́."], richtig: 0, erklaerung: "помога́ть + Dativ: ему́. ви́деть + Akkusativ: его́ ist richtig." }
      ]
    },
    {
      titel: "Мне нра́вится",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Мне нра́в<b>ится</b> Москва́.", "Mir gefällt Moskau."],
            ["Мне нра́в<b>ятся</b> цветы́.", "Mir gefallen Blumen."],
            ["Тебе́ нра́вится чай?", "Magst du Tee?"],
            ["Ей нра́вится чита́ть.", "Sie liest gern."],
            ["Ма́ме не нра́вится шум.", "Mama mag keinen Lärm."]
          ]
        },
        {
          typ: "text",
          html: "<p>Wie im Deutschen „mir gefällt“: Wer etwas mag, steht im <strong>Dativ</strong>. Das, was gefällt, ist das Subjekt: " +
            "eine Sache → <strong>нра́вится</strong>, mehrere → <strong>нра́вятся</strong>. Mit einem Verb in der Grundform: Мне нра́вится гото́вить.</p>" +
            "<p>Unterschied zu люби́ть: нра́виться ist „gefallen, mögen“, люби́ть ist stärker, „lieben, sehr gern haben“.</p>" +
            "<p>Auch Gefühle stehen mit Dativ: <strong>Мне хо́лодно.</strong> (Mir ist kalt.) <strong>Ему́ пло́хо.</strong> (Ihm geht es schlecht.)</p>"
        }
      ],
      merke: [
        "Мне нра́вится (eine Sache), мне нра́вятся (mehrere).",
        "Wer mag, steht im Dativ: Ма́ме нра́вится …",
        "Мне хо́лодно. = Mir ist kalt."
      ],
      aufgaben: [
        { typ: "luecken", frage: "„Mir gefällt Taschkent, und ich mag Äpfel.“ Ergänze нра́виться.", text: "Мне {1} Ташке́нт, и мне {2} я́блоки.", luecken: [["нра́вится"], ["нра́вятся"]], erklaerung: "Eine Sache: нра́вится, mehrere: нра́вятся." },
        { typ: "mc", satz: "___ нра́вится чай?", frage: "„Magst du Tee?“ Was passt?", optionen: ["Тебе́", "Ты", "Тебя́"], richtig: 0, erklaerung: "Wer mag: Dativ." },
        { typ: "input", satz: "___ нра́вится гото́вить.", frage: "„Papa kocht gern.“ Ergänze па́па in der richtigen Form.", antworten: ["Па́пе"], erklaerung: "Wer mag, steht im Dativ: па́пе." },
        { typ: "mc", satz: "Мне ___ .", frage: "„Mir ist kalt.“ Was passt?", optionen: ["хо́лодно", "холо́дный", "хо́лод"], richtig: 0, erklaerung: "Мне хо́лодно – Dativ + Wort auf -о." },
        { typ: "input", satz: "Мне нра́вится ваш дом.", frage: "Übersetze ins Deutsche.", antworten: ["Mir gefällt euer Haus", "Mir gefällt Ihr Haus", "Ich mag euer Haus", "Ich mag Ihr Haus", "Euer Haus gefällt mir", "Ihr Haus gefällt mir"], erklaerung: "Мне нра́вится = mir gefällt." },
        { typ: "input", satz: "Ей не нра́вится шум.", frage: "Übersetze ins Deutsche.", antworten: ["Sie mag keinen Lärm", "Ihr gefällt der Lärm nicht", "Ihr gefällt Lärm nicht", "Sie mag den Lärm nicht", "Sie mag Lärm nicht"], erklaerung: "ей = ihr, шум = Lärm." },
        { typ: "reihenfolge", frage: "Bilde: „Mir gefällt das Haus.“", teile: ["Мне", "нра́вится", "дом."], erklaerung: "Dativ + нра́вится + Sache." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz mit нра́виться ist falsch?", optionen: ["Я нра́вится чай.", "Мне нра́вится чай.", "Мне нра́вятся цветы́.", "Ему́ нра́вится Москва́."], richtig: 0, erklaerung: "Wer mag, steht im Dativ: Мне нра́вится чай." }
      ]
    }
  ],
  details: {
    dativ: {
      titel: "Wann man den Dativ braucht",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Wofür?", "Beispiel"],
          zeilen: [
            ["wem? (geben, schenken, zeigen)", "Я дарю́ ма́ме цветы́."],
            ["Verben wie помога́ть, звони́ть, отвеча́ть", "Я звоню́ бра́ту."],
            ["gefallen", "Мне нра́вится чай."],
            ["Alter", "Мне два́дцать лет."],
            ["Gefühl, Zustand", "Мне хо́лодно."],
            ["к = zu (jemandem hin)", "Я иду́ к ба́бушке."]
          ]
        },
        {
          typ: "text",
          html: "<p><strong>к</strong> + Dativ heißt „zu jemandem“: к ба́бушке (zu Oma), к врачу́ (zum Arzt). Das brauchst du bei den Bewegungsverben später noch oft.</p>"
        }
      ],
      merke: ["к ба́бушке = zu Oma (к + Dativ)."]
    }
  },
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Welche Reihe zeigt nur Dativformen?", optionen: ["бра́ту, ма́ме, мне, ему́", "бра́та, ма́му, меня́, его́", "бра́те, ма́ме, мной, нём"], richtig: 0, erklaerung: "Dativ: -у, -е, мне, ему́." },
      { typ: "input", satz: "Я даю́ ей кни́гу.", frage: "Übersetze ins Deutsche.", antworten: ["Ich gebe ihr ein Buch", "Ich gebe ihr das Buch"], erklaerung: "ей (wem) + кни́гу (was)." }
    ]
  },
  wiederholung: [
    { lektion: "19", typ: "mc", satz: "Она́ ___ в Ташке́нте.", frage: "„Sie war in Taschkent.“ Was passt?", optionen: ["была́", "был", "бы́ло", "бы́ли"], richtig: 0, erklaerung: "она́: была́." },
    { lektion: "19", typ: "mc", satz: "Мы бы́ли в Ташке́нте в ___ .", frage: "„im Mai“: Welche Form passt?", optionen: ["ма́е", "май", "ма́я", "ма́ю"], richtig: 0, erklaerung: "в + Präpositiv: й → е, в ма́е." },
    { lektion: "18", typ: "mc", satz: "Сейча́с семь ___ .", frage: "„Es ist sieben Uhr.“ Was passt?", optionen: ["часо́в", "часа́", "час"], richtig: 0, erklaerung: "Ab 5: часо́в." },
    { lektion: "16", typ: "mc", satz: "мно́го ___", frage: "„viele Tische“: Welche Form passt?", optionen: ["столо́в", "столы́", "стола́", "столе́й"], richtig: 0, erklaerung: "Männlich: + ов." }
  ]
});
