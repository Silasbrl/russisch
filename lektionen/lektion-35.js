// Lektion 35: A2-Wiederholung. Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 43 (люби́мый, пра́здновать, ра́дость, здоро́вье, знако́мый, встреча́ться, счастли́вый, ка́жется, впервы́е …) und früher.
// Keine neue Grammatik: Überblick über Modul 2 (Futur, Aspekte, Imperativ, Bewegung, Komparativ, Zahlen, Präpositionen, Nebensätze).
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "35",
  einleitung:
    "<p>Geschafft: Das ist die letzte Grammatik-Lektion! Hier wiederholst du den Stoff von Stufe A2 in vier gemischten Blöcken. " +
    "Wenn etwas nicht mehr sitzt, folge dem Link zur passenden Lektion. Und dann: üben, üben, und vor allem mit der Familie sprechen.</p>",
  abschnitte: [
    {
      titel: "Zeit und Aspekt",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["", "imperfektiv (Vorgang)", "perfektiv (Ergebnis)"],
          zeilen: [
            ["Vergangenheit", "я чита́л", "я прочита́л"],
            ["Gegenwart", "я чита́ю", "–"],
            ["Zukunft", "я бу́ду чита́ть", "я прочита́ю"],
            ["Imperativ", "чита́й! (Einladung, Verbot mit не)", "прочита́й! (einmalige Bitte)"]
          ]
        }
      ],
      merke: [
        "Vorgang, Dauer, Wiederholung → imperfektiv.",
        "Ergebnis, einmal → perfektiv.",
        "Nie бу́ду + perfektiv."
      ],
      links: [{ typ: "lektion", ziel: "25", text: "Siehe auch: Lektion 25 · Aspekte I" }],
      aufgaben: [
        { typ: "mc", satz: "Ле́том я ___ мно́го пла́вать.", frage: "„Im Sommer werde ich viel schwimmen.“ Was passt?", optionen: ["бу́ду", "бу́дет", "поплыву́"], richtig: 0, erklaerung: "Dauer in der Zukunft: бу́ду + Infinitiv." },
        { typ: "mc", satz: "Я ___ письмо́ и пошёл на по́чту.", frage: "„Ich schrieb den Brief (fertig) und ging zur Post.“ Was passt?", optionen: ["написа́л", "писа́л", "пишу́"], richtig: 0, erklaerung: "Nacheinander, Ergebnis: perfektiv." },
        { typ: "mc", satz: "Ра́ньше мы ча́сто ___ в Ташке́нте.", frage: "„Früher haben wir oft in Taschkent gefeiert.“ (пра́здновать) Was passt?", optionen: ["пра́здновали", "отпра́здновали", "пра́зднуем"], richtig: 0, erklaerung: "ча́сто: imperfektiv." },
        { typ: "mc", satz: "Не ___ мне так ра́но!", frage: "„Ruf mich nicht so früh an!“ Was passt?", optionen: ["звони́", "позвони́", "звони́шь"], richtig: 0, erklaerung: "Verbot mit не: imperfektiv (звони́)." },
        { typ: "mc", satz: "За́втра я тебе́ ___ .", frage: "„Morgen rufe ich dich an.“ Was passt?", optionen: ["позвоню́", "бу́ду позвони́ть", "звони́л"], richtig: 0, erklaerung: "Einmal, Zukunft: perfektiv." },
        { typ: "input", satz: "Я впервы́е в Москве́.", frage: "Übersetze ins Deutsche.", antworten: ["Ich bin zum ersten Mal in Moskau", "Ich bin das erste Mal in Moskau"], erklaerung: "впервы́е = zum ersten Mal." },
        { typ: "reihenfolge", frage: "Bilde: „Ich habe das Buch schon gelesen.“ (fertig)", teile: ["Я", "уже́", "прочита́л", "кни́гу."], erklaerung: "уже́ + perfektiv." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz verwendet бу́ду falsch?", optionen: ["Я бу́ду прочита́ть кни́гу.", "Я бу́ду чита́ть кни́гу.", "Я прочита́ю кни́гу.", "Я чита́ю кни́гу."], richtig: 0, erklaerung: "бу́ду nur mit imperfektiven Verben." }
      ]
    },
    {
      titel: "Unterwegs",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["", "eine Richtung, jetzt", "hin und her, regelmäßig"],
          zeilen: [
            ["zu Fuß", "идти́: иду́, идёшь", "ходи́ть: хожу́, хо́дишь"],
            ["mit Fahrzeug", "е́хать: е́ду, е́дешь", "е́здить: е́зжу, е́здишь"],
            ["Vorsilben", "прийти́, уйти́ (perf.)", "приходи́ть, уходи́ть (imperf.)"]
          ]
        }
      ],
      merke: [
        "где? (Präpositiv) – куда́? (Akkusativ) – отку́да? (Genitiv).",
        "идти́ / ходи́ть, е́хать / е́здить."
      ],
      links: [{ typ: "lektion", ziel: "28", text: "Siehe auch: Lektion 28 · Bewegungsverben" }],
      aufgaben: [
        { typ: "mc", satz: "Сейча́с мы ___ на да́чу.", frage: "„Wir fahren gerade zur Datscha.“ Was passt?", optionen: ["е́дем", "е́здим", "идём"], richtig: 0, erklaerung: "Jetzt, mit Fahrzeug: е́хать." },
        { typ: "mc", satz: "Я ка́ждый день ___ в магази́н.", frage: "„Ich gehe jeden Tag in den Laden.“ Was passt?", optionen: ["хожу́", "иду́", "е́зжу"], richtig: 0, erklaerung: "Regelmäßig, zu Fuß: ходи́ть." },
        { typ: "mc", satz: "Ди́ма ___ из Москвы́ в суббо́ту.", frage: "„Dima kommt am Samstag aus Moskau an.“ Was passt?", optionen: ["приезжа́ет", "уезжа́ет", "выхо́дит"], richtig: 0, erklaerung: "при- = ankommen, mit Fahrzeug." },
        { typ: "mc", satz: "Мы встреча́емся у ___ .", frage: "„Wir treffen uns bei der Metro.“ Welche Form passt?", optionen: ["метро́", "метра́", "метре́"], richtig: 0, erklaerung: "метро́ ist unveränderlich." },
        { typ: "input", satz: "Отку́да ты идёшь?", frage: "Übersetze ins Deutsche.", antworten: ["Woher kommst du", "Wo kommst du her", "Woher kommst du gerade"], erklaerung: "отку́да = woher." },
        { typ: "reihenfolge", frage: "Bilde: „Am Wochenende fahren wir oft in die Berge.“ (Wochenende = выходны́е)", teile: ["В", "выходны́е", "мы", "ча́сто", "е́здим", "в", "го́ры."], erklaerung: "ча́сто → е́здить. в го́ры = in die Berge (Akkusativ Mz)." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz über Bewegung ist falsch?", optionen: ["Я иду́ в Москву́ на по́езде.", "Я е́ду в Москву́ на по́езде.", "Я иду́ в магази́н.", "Я е́зжу на рабо́ту на авто́бусе."], richtig: 0, erklaerung: "Mit dem Zug fährt man: е́ду." }
      ]
    },
    {
      titel: "Beschreiben und vergleichen",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Thema", "Beispiel"],
          zeilen: [
            ["Adjektiv in Fällen", "в но́вом до́ме, с ми́лой де́вушкой"],
            ["Komparativ", "тепле́е, чем …; ста́рше бра́та"],
            ["Superlativ", "са́мый люби́мый го́род"],
            ["Ordnungszahl, Datum", "пе́рвого ма́я, на тре́тьем этаже́"],
            ["-ся, себя́, свой", "Он одева́ется. Купи́ себе́ … Он лю́бит свою́ жену́."]
          ]
        }
      ],
      merke: [
        "Komparativ: -ее oder Sonderform (лу́чше, ху́же …).",
        "Datum: пе́рвое ма́я; am …: пе́рвого ма́я."
      ],
      aufgaben: [
        { typ: "mc", satz: "Мой ___ го́род – Ташке́нт.", frage: "„Meine Lieblingsstadt ist Taschkent.“ Was passt?", optionen: ["люби́мый", "люби́мая", "люби́мое"], richtig: 0, erklaerung: "го́род ist männlich: люби́мый." },
        { typ: "mc", satz: "Моя́ ба́бушка ___ де́душки на два го́да.", frage: "„Meine Oma ist zwei Jahre jünger als Opa.“ Was passt?", optionen: ["моло́же", "ста́рше", "молоде́е"], richtig: 0, erklaerung: "молодо́й → моло́же." },
        { typ: "mc", satz: "Мы пра́зднуем день рожде́ния ___ ию́ня.", frage: "„… am zehnten Juni.“ Was passt?", optionen: ["деся́того", "деся́тое", "де́сять"], richtig: 0, erklaerung: "am …: Genitiv, деся́того." },
        { typ: "mc", satz: "Он ___ , потому́ что опа́здывает.", frage: "„Er beeilt sich, weil er spät dran ist.“ Was passt?", optionen: ["торо́пится", "торо́пит", "тороплю́сь"], richtig: 0, erklaerung: "он торо́пит + ся. опа́здывать = sich verspäten (neu)." },
        { typ: "mc", satz: "Мы живём в ___ кварти́ре.", frage: "„Wir wohnen in einer großen Wohnung.“ Welche Form passt?", optionen: ["большо́й", "большу́ю", "больша́я", "большо́м"], richtig: 0, erklaerung: "Präpositiv weiblich: -ой." },
        { typ: "input", satz: "Здоро́вье важне́е, чем де́ньги.", frage: "Übersetze ins Deutsche.", antworten: ["Gesundheit ist wichtiger als Geld", "Die Gesundheit ist wichtiger als Geld", "Gesundheit ist wichtiger als das Geld"], erklaerung: "ва́жный → важне́е." },
        { typ: "reihenfolge", frage: "Bilde: „Das ist der glücklichste Tag.“", teile: ["Э́то", "са́мый", "счастли́вый", "день."], erklaerung: "са́мый + Adjektiv." },
        { typ: "mc", frage: "Fehler finden: Welche Vergleichsform ist falsch?", optionen: ["о́чень лу́чше", "гора́здо лу́чше", "немно́го лу́чше", "лу́чше всех"], richtig: 0, erklaerung: "Vor dem Komparativ: гора́здо, nicht о́чень." }
      ]
    },
    {
      titel: "Sätze verbinden",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Bindewort", "Beispiel"],
          zeilen: [
            ["что", "Мне ка́жется, что он прав."],
            ["когда́", "Когда́ я бу́ду в Москве́, я позвоню́."],
            ["е́сли", "Е́сли бу́дет вре́мя, приходи́."],
            ["потому́ что / хотя́", "Я рад, потому́ что ты здесь. Хотя́ хо́лодно, мы гуля́ем."]
          ]
        }
      ],
      merke: [
        "Komma vor что, когда́, е́сли, потому́ что, хотя́.",
        "Zukunft auch im когда́- und е́сли-Satz."
      ],
      links: [{ typ: "lektion", ziel: "33", text: "Siehe auch: Lektion 33 · Nebensätze" }],
      aufgaben: [
        { typ: "mc", satz: "Мне ___ , что он прав.", frage: "„Mir scheint, dass er recht hat.“ Was passt?", optionen: ["ка́жется", "ка́жет", "ка́жусь"], richtig: 0, erklaerung: "Feste Form: мне ка́жется = mir scheint." },
        { typ: "mc", satz: "___ у тебя́ бу́дет вре́мя, позвони́.", frage: "„Falls du Zeit hast, ruf an.“ Was passt?", optionen: ["Е́сли", "Что", "Хотя́"], richtig: 0, erklaerung: "Bedingung: е́сли." },
        { typ: "mc", satz: "Я не зна́ю, ___ он придёт.", frage: "„Ich weiß nicht, wann er kommt.“ Was passt?", optionen: ["когда́", "е́сли", "потому́ что"], richtig: 0, erklaerung: "Indirekte Frage: когда́." },
        { typ: "mc", satz: "Мы ра́ды, ___ вы пришли́.", frage: "„Wir freuen uns, dass ihr gekommen seid.“ Was passt?", optionen: ["что", "е́сли", "хотя́"], richtig: 0, erklaerung: "dass = что." },
        { typ: "input", satz: "Хотя́ я уста́л, я сча́стлив.", frage: "Übersetze ins Deutsche.", antworten: ["Obwohl ich müde bin, bin ich glücklich", "Obwohl ich müde bin, bin ich trotzdem glücklich", "Ich bin glücklich, obwohl ich müde bin", "Obwohl ich müde bin, bin ich froh"], erklaerung: "хотя́ = obwohl." },
        { typ: "reihenfolge", frage: "Bilde: „Wenn ich in Taschkent bin, besuche ich Oma.“", teile: ["Когда́", "я", "бу́ду", "в", "Ташке́нте,", "я", "навещу́", "ба́бушку."], erklaerung: "Zukunft in beiden Teilen. навести́ть = besuchen (neu)." },
        { typ: "mc", frage: "Fehler finden: Welchem Satz fehlt das Komma?", optionen: ["Я ду́маю что ты прав.", "Я ду́маю, что ты прав.", "Е́сли хо́чешь, приходи́.", "Я до́ма, потому́ что я боле́ю."], richtig: 0, erklaerung: "Vor что steht immer ein Komma." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Welcher Satz ist ganz richtig?", optionen: ["Е́сли за́втра бу́дет тепло́, мы пое́дем на о́зеро с друзья́ми.", "Е́сли за́втра тепло́, мы е́здим на о́зеро с друзе́й.", "Е́сли за́втра бу́дет тепло́, мы бу́дем пое́хать на о́зере с друзья́м."], richtig: 0, erklaerung: "е́сли + Zukunft, пое́дем (einmal), на о́зеро (wohin), с друзья́ми (Instrumental)." },
      { typ: "input", satz: "Жела́ю тебе́ здоро́вья и сча́стья!", frage: "Übersetze ins Deutsche.", antworten: ["Ich wünsche dir Gesundheit und Glück", "Ich wünsche dir Glück und Gesundheit", "Gesundheit und Glück", "Ich wünsch dir Gesundheit und Glück"], erklaerung: "жела́ть + Dativ (wem) + Genitiv (was). Ein typischer Glückwunsch." }
    ]
  },
  wiederholung: [
    { lektion: "34", typ: "mc", wort: "уходи́ть", frage: "Was bedeutet das wahrscheinlich?", optionen: ["weggehen", "ankommen", "hineingehen", "überqueren"], richtig: 0, erklaerung: "у- = weg." },
    { lektion: "D8", typ: "mc", frage: "Jemand ist krank. Was wünschst du?", optionen: ["Выздора́вливай!", "Прия́тного аппети́та!", "С днём рожде́ния!"], richtig: 0, erklaerung: "Выздора́вливай! = Gute Besserung!" },
    { lektion: "31", typ: "mc", satz: "У мое́й сестры́ ___ дете́й.", frage: "„Meine Schwester hat zwei Kinder.“ Was passt?", optionen: ["дво́е", "два", "две", "второ́й"], richtig: 0, erklaerung: "Bei Kindern: дво́е дете́й." },
    { lektion: "27", typ: "mc", wort: "пить", frage: "Wie lautet der Imperativ für ты?", optionen: ["пей", "пи", "пьй", "пи́те"], richtig: 0, erklaerung: "Unregelmäßig: пей." }
  ]
});
