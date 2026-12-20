// Lektion 45 (Modul 4, B2): Gehobene Konjunktionen. Ergänzung ohne Wortblock. Personen im Lesetext erfunden.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "45",
  einleitung:
    "<p>Mit и, но, потому́ что und хотя́ kommst du im Alltag aus. In Briefen, Nachrichten und längeren Erzählungen brauchst du mehr: trotz, da, dank, statt zu, sobald. Diese Lektion übt genau diese Verbindungen.</p>",
  abschnitte: [
    {
      titel: "Gegensatz: несмотря́ на, одна́ко, в то вре́мя как",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch", "Beispiel"],
          zeilen: [
            ["несмотря́ на + Akk.", "trotz", "несмотря́ на дождь"],
            ["несмотря́ на то что", "obwohl (gehoben)", "Несмотря́ на то что он уста́л, он помо́г."],
            ["одна́ко", "jedoch", "Он бога́т, одна́ко несча́стлив."],
            ["в то вре́мя как / тогда́ как", "während (Gegensatz)", "Я пью чай, в то вре́мя как брат пьёт ко́фе."]
          ]
        }
      ],
      merke: [
        "несмотря́ на + Akkusativ = trotz; несмотря́ на то что = obwohl.",
        "в то вре́мя как = während (Gegensatz), одна́ко = jedoch."
      ],
      aufgaben: [
        { typ: "input", satz: "___ на дождь, мы пошли́ гуля́ть.", frage: "„Trotz des Regens gingen wir spazieren.“", antworten: ["Несмотря́"], erklaerung: "несмотря́ на + Akkusativ." },
        { typ: "input", satz: "Несмотря́ на то что он уста́л, он помо́г нам.", frage: "Übersetze ins Deutsche.", antworten: ["Obwohl er müde war, hat er uns geholfen", "Obwohl er müde war, half er uns", "Trotz seiner Müdigkeit hat er uns geholfen"], erklaerung: "несмотря́ на то что = obwohl." },
        { typ: "input", satz: "Я люблю́ чай, в то вре́мя как брат пьёт то́лько ко́фе.", frage: "Übersetze ins Deutsche.", antworten: ["Ich mag Tee, während mein Bruder nur Kaffee trinkt", "Ich liebe Tee, während mein Bruder nur Kaffee trinkt", "Ich mag Tee, während der Bruder nur Kaffee trinkt"], erklaerung: "в то вре́мя как = während (Gegensatz)." },
        { typ: "mc", frage: "„trotz der Kälte“", optionen: ["несмотря́ на хо́лод", "несмотря́ хо́лода", "несмотря́ на хо́лоде"], richtig: 0, erklaerung: "несмотря́ на + Akkusativ." },
        { typ: "input", satz: "Он бога́т, ___ несча́стлив.", frage: "„Er ist reich, jedoch unglücklich.“", antworten: ["одна́ко", "но"], erklaerung: "одна́ко = jedoch (etwas förmlicher als но)." },
        { typ: "luecken", frage: "„Obwohl es spät war, rief er an.“ (gehoben)", text: "{1} на то что бы́ло по́здно, он позвони́л.", luecken: [["Несмотря́"]], erklaerung: "несмотря́ на то что = obwohl." },
        { typ: "input", satz: "Мы пошли́ гуля́ть, несмотря́ на ___ .", frage: "„… trotz des schlechten Wetters“ (плоха́я пого́да)", antworten: ["плоху́ю пого́ду"], erklaerung: "Akkusativ: плоху́ю пого́ду." },
        { typ: "raster", frage: "Wie heißt das auf Russisch?", kopf: ["Deutsch", "Russisch"], zeilen: [["trotz", ["несмотря́ на"]], ["jedoch", ["одна́ко"]], ["während (Gegensatz)", ["в то вре́мя как", "тогда́ как"]]], erklaerung: "Verbindungen für längere Texte." },
        { typ: "mc", frage: "Was passt in einen Brief an eine Behörde am besten?", optionen: ["Несмотря́ на то что …", "Ну, хотя́ …", "Коро́че, …"], richtig: 0, erklaerung: "Förmlich: несмотря́ на то что." }
      ]
    },
    {
      titel: "Grund und Folge: поско́льку, благодаря́, из-за, так что",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch", "Hinweis"],
          zeilen: [
            ["поско́льку / так как", "da, weil", "eher schriftlich, oft am Satzanfang"],
            ["благодаря́ + Dativ / благодаря́ тому́ что", "dank, weil", "positiver Grund"],
            ["из-за + Genitiv / из-за того́ что", "wegen, weil", "negativer Grund"],
            ["так что", "sodass, also", "Folge"]
          ]
        }
      ],
      merke: [
        "благодаря́ + Dativ = positiv, из-за + Genitiv = negativ.",
        "поско́льку / так как = da; так что = sodass."
      ],
      aufgaben: [
        { typ: "input", satz: "___ он не пришёл, мы на́чали без него́.", frage: "„Da er nicht gekommen ist, haben wir ohne ihn angefangen.“ (gehoben)", antworten: ["Поско́льку", "Так как"], erklaerung: "da = поско́льку / так как." },
        { typ: "input", satz: "Мы опозда́ли из-за того́, что был снег.", frage: "Übersetze ins Deutsche.", antworten: ["Wir kamen zu spät, weil Schnee lag", "Wir haben uns verspätet, weil Schnee lag", "Wir kamen zu spät, weil es geschneit hatte", "Wir haben uns wegen des Schnees verspätet", "Wir kamen wegen des Schnees zu spät", "Wir sind zu spät gekommen, weil Schnee lag"], erklaerung: "из-за того́ что = weil (negativ)." },
        { typ: "input", satz: "Я сдал экза́мен благодаря́ тому́, что мно́го занима́лся.", frage: "Übersetze ins Deutsche.", antworten: ["Ich habe die Prüfung bestanden, weil ich viel gelernt habe", "Ich bestand die Prüfung, weil ich viel gelernt hatte", "Ich habe die Prüfung bestanden, weil ich viel gelernt hatte", "Ich habe die Prüfung bestanden, da ich viel gelernt habe"], erklaerung: "благодаря́ тому́ что = weil (positiv)." },
        { typ: "mc", frage: "„Dank deiner Hilfe …“", optionen: ["Благодаря́ твое́й по́мощи …", "Из-за твое́й по́мощи …"], richtig: 0, erklaerung: "Positiver Grund: благодаря́." },
        { typ: "input", satz: "Шёл дождь, ___ мы оста́лись до́ма.", frage: "„Es regnete, sodass wir zu Hause blieben.“", antworten: ["так что", "поэ́тому"], erklaerung: "так что = sodass." },
        { typ: "input", satz: "Благодаря́ ___ я хорошо́ говорю́ по-ру́сски.", frage: "„Dank meiner Oma …“ (ба́бушка)", antworten: ["ба́бушке"], erklaerung: "благодаря́ + Dativ." },
        { typ: "input", satz: "Из-за ___ мы не пое́хали.", frage: "„Wegen des Regens fuhren wir nicht.“ (дождь)", antworten: ["дождя́"], erklaerung: "из-за + Genitiv." },
        { typ: "raster", frage: "Wie heißt das auf Russisch?", kopf: ["Deutsch", "Russisch"], zeilen: [["dank (positiv)", ["благодаря́"]], ["wegen (negativ)", ["из-за"]], ["da (gehoben)", ["поско́льку", "так как"]]], erklaerung: "Der Grund entscheidet: positiv oder negativ." },
        { typ: "mc", wort: "из-за", frage: "Fehler finden: Welcher Satz ist falsch?", optionen: ["Из-за дру́гу я нашёл рабо́ту.", "Благодаря́ дру́гу я нашёл рабо́ту.", "Из-за бо́ли я не спал."], richtig: 0, erklaerung: "Positiv und Dativ: благодаря́ дру́гу." }
      ]
    },
    {
      titel: "Ziel, Ersatz, Zeit: вме́сто того́ что́бы, пре́жде чем, как то́лько",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["вме́сто того́ что́бы + Infinitiv", "statt zu"],
            ["для того́ что́бы", "um zu, damit (gehoben)"],
            ["пре́жде чем + Infinitiv", "bevor"],
            ["как то́лько", "sobald"],
            ["в слу́чае е́сли", "falls"],
            ["при усло́вии, что", "unter der Bedingung, dass"]
          ]
        }
      ],
      merke: [
        "вме́сто того́ что́бы спать = statt zu schlafen; пре́жде чем говори́ть = bevor man spricht.",
        "как то́лько = sobald; в слу́чае е́сли = falls."
      ],
      aufgaben: [
        { typ: "input", satz: "___ того́ что́бы рабо́тать, он игра́ет.", frage: "„Statt zu arbeiten, spielt er.“", antworten: ["Вме́сто"], erklaerung: "вме́сто того́ что́бы = statt zu." },
        { typ: "input", satz: "Поду́май, ___ чем говори́ть.", frage: "„Denk nach, bevor du sprichst.“", antworten: ["пре́жде"], erklaerung: "пре́жде чем + Infinitiv." },
        { typ: "input", satz: "Как то́лько я прие́ду, я позвоню́.", frage: "Übersetze ins Deutsche.", antworten: ["Sobald ich ankomme, rufe ich an", "Sobald ich ankomme, rufe ich dich an", "Sobald ich angekommen bin, rufe ich an", "Sobald ich da bin, rufe ich an"], erklaerung: "как то́лько = sobald; Zukunft auf beiden Seiten." },
        { typ: "input", satz: "Я помогу́ при усло́вии, что ты то́же помо́жешь.", frage: "Übersetze ins Deutsche.", antworten: ["Ich helfe unter der Bedingung, dass du auch hilfst", "Ich werde helfen unter der Bedingung, dass du auch hilfst", "Ich helfe, vorausgesetzt dass du auch hilfst", "Ich helfe, vorausgesetzt, du hilfst auch", "Ich helfe, wenn du auch hilfst"], erklaerung: "при усло́вии, что = unter der Bedingung, dass." },
        { typ: "mc", frage: "„um zu“ in einem förmlichen Brief", optionen: ["для того́ что́бы", "то́лько что", "как то́лько"], richtig: 0, erklaerung: "для того́ что́бы = um zu (gehoben)." },
        { typ: "luecken", frage: "„Falls es regnet, bleiben wir zu Hause.“", text: "В {1}, е́сли пойдёт дождь, мы оста́немся до́ма.", luecken: [["слу́чае"]], erklaerung: "в слу́чае е́сли = falls." },
        { typ: "input", satz: "Вме́сто того́ что́бы спать, он смо́трит фи́льмы.", frage: "Übersetze ins Deutsche.", antworten: ["Statt zu schlafen, sieht er Filme", "Anstatt zu schlafen, schaut er Filme", "Statt zu schlafen, schaut er Filme", "Anstatt zu schlafen, sieht er Filme"], erklaerung: "вме́сто того́ что́бы = statt zu." },
        { typ: "input", satz: "Позвони́ мне, ___ то́лько смо́жешь.", frage: "„Ruf mich an, sobald du kannst.“", antworten: ["как"], erklaerung: "как то́лько = sobald." }
      ]
    },
    {
      titel: "Lesetext: Brief an die Lehrerin",
      erklaerung: [
        {
          typ: "lesetext",
          titel: "Письмо́ учи́тельнице",
          saetze: [
            ["Уважа́емая О́льга Ива́новна!", "Sehr geehrte Olga Iwanowna!"],
            ["Пишу́ вам, поско́льку мой сын Тиму́р вчера́ не́ был в шко́ле.", "Ich schreibe Ihnen, da mein Sohn Timur gestern nicht in der Schule war."],
            ["Несмотря́ на то что у него́ была́ высо́кая температу́ра, он хоте́л пойти́ на уро́ки.", "Obwohl er hohes Fieber hatte, wollte er zum Unterricht gehen."],
            ["Одна́ко врач посове́товал ему́ оста́ться до́ма.", "Der Arzt riet ihm jedoch, zu Hause zu bleiben."],
            ["Благодаря́ лека́рствам ему́ уже́ лу́чше.", "Dank der Medikamente geht es ihm schon besser."],
            ["Как то́лько он попра́вится, он сде́лает все зада́ния.", "Sobald er gesund ist, macht er alle Aufgaben."],
            ["С уваже́нием, Ло́ла Кари́мова.", "Mit freundlichen Grüßen, Lola Karimowa."]
          ],
          woerter: { "Пишу́": "ich schreibe", "температу́ра": "Fieber", "посове́товал": "hat geraten", "лека́рствам": "Medikamente (Dativ)", "попра́вится": "wird gesund", "зада́ния": "Aufgaben", "уваже́нием": "Achtung (С уваже́нием = Mit freundlichen Grüßen)" }
        }
      ],
      merke: ["Briefanfang: Уважа́емая / Уважа́емый + Vorname und Vatersname. Schluss: С уваже́нием."],
      aufgaben: [
        { typ: "mc", frage: "Warum war Timur nicht in der Schule?", optionen: ["Er hatte hohes Fieber.", "Er hatte keine Lust.", "Die Familie war verreist."], richtig: 0, erklaerung: "у него́ была́ высо́кая температу́ра." },
        { typ: "input", frage: "Was hat der Arzt geraten? (deutsch)", antworten: ["zu Hause zu bleiben", "zu Hause bleiben", "dass er zu Hause bleibt", "Zuhause bleiben"], erklaerung: "посове́товал ему́ оста́ться до́ма." },
        { typ: "raster", frage: "Welche Verbindung steht im Text?", kopf: ["Deutsch", "im Text"], zeilen: [["da, weil", ["поско́льку"]], ["obwohl", ["несмотря́ на то что"]], ["jedoch", ["одна́ко"]], ["sobald", ["как то́лько"]]], erklaerung: "Ein typischer förmlicher Brief." },
        { typ: "input", frage: "Wie endet man einen förmlichen Brief auf Russisch?", antworten: ["С уваже́нием"], erklaerung: "С уваже́нием = Mit freundlichen Grüßen." },
        { typ: "input", satz: "Благодаря́ лека́рствам ему́ уже́ лу́чше.", frage: "Übersetze ins Deutsche.", antworten: ["Dank der Medikamente geht es ihm schon besser", "Dank der Medizin geht es ihm schon besser", "Dank der Arznei geht es ihm schon besser"], erklaerung: "благодаря́ + Dativ; ему́ лу́чше = es geht ihm besser." }
      ]
    },
    {
      titel: "Frei schreiben",
      erklaerung: [
        { typ: "text", html: "<p>Schreib eigene Sätze mit den neuen Verbindungen und vergleiche mit der Musterantwort.</p>" }
      ],
      aufgaben: [
        { typ: "frei", frage: "Schreib dem Lehrer deines Kindes eine kurze, förmliche Entschuldigung: Das Kind ist krank.", muster: ["Уважа́емый Серге́й Петро́вич! Мой сын сего́дня не придёт в шко́лу, поско́льку он заболе́л. С уваже́нием, …"], pruefliste: ["Уважа́емый + Name", "поско́льку / так как", "С уваже́нием"], erklaerung: "Förmlich: Anrede, Grund, Gruß." },
        { typ: "frei", frage: "Schreib einen Satz mit несмотря́ на über das Wetter.", muster: ["Несмотря́ на хо́лод, мы пое́хали за́ город.", "Несмотря́ на то что шёл дождь, мы гуля́ли."], pruefliste: ["несмотря́ на + Akkusativ", "oder несмотря́ на то что + Satz"], erklaerung: "trotz / obwohl." },
        { typ: "frei", frage: "Was würdest du lieber tun, statt zu arbeiten? Schreib einen Satz mit вме́сто того́ что́бы.", muster: ["Вме́сто того́ что́бы рабо́тать, я бы лу́чше пое́хал на мо́ре."], pruefliste: ["вме́сто того́ что́бы + Infinitiv"], erklaerung: "statt zu = вме́сто того́ что́бы." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 15,
    aufgaben: [
      { typ: "luecken", frage: "„Trotz der Kälte gingen wir hinaus, da wir frische Luft wollten.“", text: "{1} на хо́лод, мы вы́шли, {2} хоте́ли све́жего во́здуха.", luecken: [["Несмотря́"], ["так как", "поско́льку", "потому́ что"]], erklaerung: "trotz = несмотря́ на, da = так как." },
      { typ: "input", satz: "___ тебе́ я не опозда́л.", frage: "„Dank dir bin ich nicht zu spät gekommen.“", antworten: ["Благодаря́"], erklaerung: "Positiv: благодаря́ + Dativ." },
      { typ: "input", satz: "Мою́ ру́ки, пре́жде чем ___ .", frage: "„Ich wasche mir die Hände, bevor ich esse.“", antworten: ["есть"], erklaerung: "пре́жде чем + Infinitiv." },
      { typ: "mc", frage: "„Wegen des Staus kamen wir zu spät.“", optionen: ["Из-за про́бки мы опозда́ли.", "Благодаря́ про́бке мы опозда́ли.", "Несмотря́ на про́бку мы опозда́ли."], richtig: 0, erklaerung: "Negativer Grund: из-за + Genitiv." },
      { typ: "input", satz: "Он рабо́тает, в то вре́мя как все отдыха́ют.", frage: "Übersetze ins Deutsche.", antworten: ["Er arbeitet, während alle sich ausruhen", "Er arbeitet, während sich alle ausruhen", "Er arbeitet, während alle Pause machen", "Er arbeitet, während alle sich erholen"], erklaerung: "в то вре́мя как = während (Gegensatz)." }
    ]
  },
  wiederholung: [
    { lektion: "33", typ: "input", satz: "Я учу́ ру́сский, ___ разгова́ривать с семьёй.", frage: "„… um mit der Familie zu reden.“", antworten: ["что́бы"], erklaerung: "что́бы + Infinitiv = um zu." },
    { lektion: "40", typ: "input", satz: "Кварти́ра ма́ленькая, ___ дешёвая.", frage: "„… dafür billig.“", antworten: ["зато́"], erklaerung: "зато́ = dafür." },
    { lektion: "44", typ: "input", satz: "Тебе́ ___ э́тот цвет.", frage: "„Diese Farbe steht dir.“", antworten: ["идёт"], erklaerung: "Dativ + идёт." }
  ]
});
