// Lektion 47 (Modul 4, B2): B2-Wiederholung. Ergänzung ohne Wortblock. Keine neue Grammatik.
// Personen im Lesetext sind erfunden.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "47",
  einleitung:
    "<p>Hier mischt sich der Stoff von Modul 4: Partizipien, Adverbialpartizipien, Bewegungsverben im übertragenen Sinn, gehobene Verbindungen und Präpositionen. Wenn etwas wackelt, folge dem Link.</p>",
  abschnitte: [
    {
      titel: "Partizipien",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Art", "Bildung", "Beispiel"],
          zeilen: [
            ["Präsens Aktiv", "„sie“-Form ohne -т + -щий", "чита́ющий, говоря́щий"],
            ["Vergangenheit Aktiv", "-л weg + -вший", "прочита́вший"],
            ["Passiv", "-анный / -енный / -тый", "прочи́танный, ку́пленный, откры́тый"]
          ]
        }
      ],
      merke: ["Partizipien werden wie Adjektive dekliniert und richten sich nach dem Nomen."],
      links: [{ typ: "lektion", ziel: "42", text: "Siehe auch: Lektion 42 · Partizipien bilden" }],
      aufgaben: [
        { typ: "input", frage: "Bilde das Partizip Präsens Aktiv von рабо́тать.", antworten: ["рабо́тающий"], erklaerung: "рабо́тают → рабо́тающий." },
        { typ: "input", frage: "Bilde das Partizip Vergangenheit Aktiv von позвони́ть.", antworten: ["позвони́вший"], erklaerung: "позвони́л → позвони́вший." },
        { typ: "input", frage: "Bilde das Partizip Passiv von написа́ть.", antworten: ["напи́санный"], erklaerung: "-ать → -анный; Betonung: напи́санный." },
        { typ: "input", satz: "Я разгова́ривал с челове́ком, ___ в Ташке́нте.", frage: "„… mit einem Mann, der in Taschkent wohnt“ (жить, Instrumental)", antworten: ["живу́щим"], erklaerung: "Instrumental männlich: живу́щим." },
        { typ: "mc", frage: "„das gekaufte Brot“", optionen: ["ку́пленный хлеб", "купи́вший хлеб", "покупа́ющий хлеб"], richtig: 0, erklaerung: "Passiv: ку́пленный." },
        { typ: "input", satz: "Де́вушка, прие́хавшая из Москвы́, – моя́ сестра́.", frage: "Übersetze ins Deutsche.", antworten: ["Das Mädchen, das aus Moskau gekommen ist, ist meine Schwester", "Die junge Frau, die aus Moskau gekommen ist, ist meine Schwester", "Das Mädchen, das aus Moskau angekommen ist, ist meine Schwester", "Die junge Frau, die aus Moskau angereist ist, ist meine Schwester"], erklaerung: "прие́хавшая = die gekommen ist." }
      ]
    },
    {
      titel: "Adverbialpartizipien",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Art", "Bildung", "Bedeutung"],
          zeilen: [
            ["imperfektiv", "„sie“-Form ohne Endung + -я (-а)", "gleichzeitig: чита́я"],
            ["perfektiv", "-л weg + -в (-вшись)", "vorher: прочита́в, верну́вшись"]
          ]
        }
      ],
      merke: ["Im Hauptsatz handelt dieselbe Person."],
      links: [{ typ: "lektion", ziel: "43", text: "Siehe auch: Lektion 43 · Adverbialpartizipien" }],
      aufgaben: [
        { typ: "input", frage: "Bilde das Adverbialpartizip (imperfektiv) von слу́шать.", antworten: ["слу́шая"], erklaerung: "слу́шают → слу́шая." },
        { typ: "input", frage: "Bilde das Adverbialpartizip (perfektiv) von написа́ть.", antworten: ["написа́в"], erklaerung: "написа́л → написа́в." },
        { typ: "input", satz: "___ ве́чером домо́й, я встре́тил дру́га.", frage: "„Als ich abends nach Hause ging, traf ich einen Freund.“ (идти́)", antworten: ["Идя́"], erklaerung: "gleichzeitig: идя́." },
        { typ: "input", satz: "___ , она́ пошла́ спать.", frage: "„Nachdem sie geduscht hatte, ging sie schlafen.“ (приня́ть душ → приня́в душ)", antworten: ["Приня́в душ"], erklaerung: "vorher: perfektiv приня́в." },
        { typ: "mc", wort: "уви́дев", frage: "Fehler finden: Welcher Satz ist falsch?", optionen: ["Уви́дев ба́бушку, у меня́ подняло́сь настрое́ние.", "Уви́дев ба́бушку, я обра́довался.", "Улыба́ясь, она́ откры́ла дверь."], richtig: 0, erklaerung: "Im Hauptsatz muss dieselbe Person handeln (я), nicht у меня́." },
        { typ: "input", satz: "Не зна́я доро́ги, мы спроси́ли сосе́да.", frage: "Übersetze ins Deutsche.", antworten: ["Da wir den Weg nicht kannten, fragten wir den Nachbarn", "Weil wir den Weg nicht kannten, haben wir den Nachbarn gefragt", "Ohne den Weg zu kennen, fragten wir den Nachbarn", "Da wir den Weg nicht kannten, haben wir den Nachbarn gefragt"], erklaerung: "не зна́я = da wir nicht kannten." }
      ]
    },
    {
      titel: "Bewegungsverben übertragen",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Wendung", "Deutsch"],
          zeilen: [
            ["идёт дождь, тебе́ идёт, речь идёт о", "es regnet, steht dir, es geht um"],
            ["прийти́ в го́лову", "einfallen"],
            ["вы́йти за́муж, перейти́ на «ты», уйти́ на пе́нсию", "heiraten (Frau), zum Du übergehen, in Rente gehen"],
            ["вести́ себя́, води́ть маши́ну", "sich benehmen, Auto fahren"]
          ]
        }
      ],
      merke: ["Feste Wendungen immer als Ganzes lernen."],
      links: [{ typ: "lektion", ziel: "44", text: "Siehe auch: Lektion 44 · Bewegungsverben übertragen" }],
      aufgaben: [
        { typ: "input", satz: "О чём ___ речь?", frage: "„Worum geht es?“", antworten: ["идёт"], erklaerung: "речь идёт о …" },
        { typ: "input", satz: "Тётя ___ за́муж в два́дцать лет.", frage: "„Die Tante hat mit zwanzig geheiratet.“", antworten: ["вы́шла"], erklaerung: "вы́йти за́муж (Frau)." },
        { typ: "input", satz: "Мне ___ в го́лову, что сего́дня его́ день рожде́ния.", frage: "„Mir ist eingefallen, dass heute sein Geburtstag ist.“", antworten: ["пришло́"], erklaerung: "Mit что-Satz: sächlich пришло́." },
        { typ: "mc", frage: "„Benimm dich nicht so!“", optionen: ["Не веди́ себя́ так!", "Не неси́ себя́ так!", "Не ходи́ себя́ так!"], richtig: 0, erklaerung: "вести́ себя́." },
        { typ: "input", satz: "Э́та ша́пка тебе́ не ___ .", frage: "„Diese Mütze steht dir nicht.“", antworten: ["идёт"], erklaerung: "Dativ + идёт." },
        { typ: "input", satz: "Ма́ма ско́ро ___ на пе́нсию.", frage: "„Mama geht bald in Rente.“ (perfektive Zukunft)", antworten: ["уйдёт"], erklaerung: "уйти́ → уйдёт." }
      ]
    },
    {
      titel: "Verbindungen und Präpositionen",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Wozu", "Russisch"],
          zeilen: [
            ["Gegensatz", "несмотря́ на (Akk.), несмотря́ на то что, одна́ко, в то вре́мя как"],
            ["Grund", "поско́льку, благодаря́ (Dat.), из-за (Gen.), от (Gen.)"],
            ["Ziel, Zeit", "вме́сто того́ что́бы, пре́жде чем, как то́лько"],
            ["Feinheiten", "по + Dativ, при + Präp., ме́жду + Instr., среди́ / кро́ме / вме́сто + Gen."]
          ]
        }
      ],
      merke: ["благодаря́ = positiv, из-за = negativ, от = Reaktion."],
      links: [
        { typ: "lektion", ziel: "45", text: "Siehe auch: Lektion 45 · Gehobene Konjunktionen" },
        { typ: "lektion", ziel: "46", text: "Siehe auch: Lektion 46 · Präpositionen mit Feinheiten" }
      ],
      aufgaben: [
        { typ: "input", satz: "___ на уста́лость, он рабо́тал до ве́чера.", frage: "„Trotz der Müdigkeit arbeitete er bis zum Abend.“", antworten: ["Несмотря́"], erklaerung: "несмотря́ на + Akkusativ." },
        { typ: "input", satz: "Она́ покрасне́ла от ___ .", frage: "„Sie wurde rot vor Scham.“ (стыд)", antworten: ["стыда́"], erklaerung: "Reaktion: от + Genitiv." },
        { typ: "input", satz: "___ того́ что́бы отдыха́ть, он убира́ет кварти́ру.", frage: "„Statt sich auszuruhen, räumt er die Wohnung auf.“", antworten: ["Вме́сто"], erklaerung: "вме́сто того́ что́бы." },
        { typ: "input", satz: "По ___ мы ужина́ем вме́сте.", frage: "„Sonntags essen wir gemeinsam zu Abend.“ (воскресе́нья)", antworten: ["воскресе́ньям"], erklaerung: "по + Dativ Mehrzahl." },
        { typ: "mc", frage: "„Wegen des Lärms konnte ich nicht schlafen.“", optionen: ["Из-за шу́ма я не мог спать.", "Благодаря́ шу́му я не мог спать.", "По шу́му я не мог спать."], richtig: 0, erklaerung: "Negativer Grund: из-за." },
        { typ: "input", satz: "Как то́лько ты ___ , позвони́!", frage: "„Sobald du angekommen bist, ruf an!“ (прие́хать)", antworten: ["прие́дешь"], erklaerung: "как то́лько + perfektive Zukunft." }
      ]
    },
    {
      titel: "Lesetext: Nachrichten aus der Stadt",
      erklaerung: [
        {
          typ: "lesetext",
          titel: "Но́вости го́рода",
          saetze: [
            ["В на́шем го́роде откры́лся но́вый парк, постро́енный за оди́н год.", "In unserer Stadt hat ein neuer Park eröffnet, der in einem Jahr gebaut wurde."],
            ["Несмотря́ на плоху́ю пого́ду, на откры́тие пришло́ мно́го люде́й.", "Trotz des schlechten Wetters kamen viele Menschen zur Eröffnung."],
            ["Выступа́я пе́ред жи́телями, мэр поблагодари́л всех, рабо́тавших над прое́ктом.", "In seiner Rede vor den Bewohnern dankte der Bürgermeister allen, die an dem Projekt gearbeitet hatten."],
            ["Благодаря́ но́вому па́рку у дете́й тепе́рь есть ме́сто для игр.", "Dank des neuen Parks haben die Kinder jetzt einen Platz zum Spielen."],
            ["Одна́ко из-за ремо́нта доро́ги к па́рку тру́дно прое́хать.", "Wegen der Straßenbauarbeiten ist der Park jedoch schwer zu erreichen."],
            ["Как то́лько ремо́нт зако́нчится, туда́ пойдёт авто́бус.", "Sobald die Bauarbeiten beendet sind, wird dorthin ein Bus fahren."],
            ["Речь идёт и о но́вой библиоте́ке, кото́рую откро́ют в сле́дующем году́.", "Es ist auch von einer neuen Bibliothek die Rede, die nächstes Jahr eröffnet wird."]
          ],
          woerter: { "откры́лся": "hat eröffnet", "откры́тие": "Eröffnung", "Выступа́я": "beim Auftreten, in seiner Rede", "жи́телями": "Bewohner (Instrumental)", "мэр": "Bürgermeister", "прое́ктом": "Projekt (Instrumental, рабо́тать над = arbeiten an)", "игр": "Spiele (Genitiv Mehrzahl)", "прое́хать": "durchfahren, hinkommen", "зако́нчится": "wird enden" }
        }
      ],
      merke: ["Typisch Nachrichten: Partizipien (постро́енный, рабо́тавших), Adverbialpartizip (выступа́я), несмотря́ на, благодаря́, из-за, одна́ко."],
      aufgaben: [
        { typ: "mc", frage: "Was wurde eröffnet?", optionen: ["ein neuer Park", "eine Bibliothek", "eine Schule"], richtig: 0, erklaerung: "откры́лся но́вый парк. Die Bibliothek kommt erst nächstes Jahr." },
        { typ: "input", frage: "Warum ist der Park schwer zu erreichen? (deutsch)", antworten: ["wegen der Straßenbauarbeiten", "wegen Bauarbeiten", "Straßenbauarbeiten", "wegen der Bauarbeiten", "wegen Straßenarbeiten", "wegen der Reparatur der Straße"], erklaerung: "из-за ремо́нта доро́ги." },
        { typ: "raster", frage: "Welche Form steht im Text?", kopf: ["Bedeutung", "im Text"], zeilen: [["gebaut (Passiv)", ["постро́енный"]], ["die gearbeitet hatten", ["рабо́тавших"]], ["beim Auftreten", ["выступа́я"]]], erklaerung: "Partizip Passiv, Partizip Aktiv, Adverbialpartizip." },
        { typ: "input", satz: "Несмотря́ на плоху́ю пого́ду, на откры́тие пришло́ мно́го люде́й.", frage: "Übersetze ins Deutsche.", antworten: ["Trotz des schlechten Wetters kamen viele Menschen zur Eröffnung", "Trotz schlechten Wetters kamen viele Leute zur Eröffnung", "Trotz des schlechten Wetters sind viele Leute zur Eröffnung gekommen", "Trotz des schlechten Wetters kamen viele Leute zur Eröffnung"], erklaerung: "несмотря́ на + Akkusativ." },
        { typ: "mc", frage: "Wann fährt der Bus zum Park?", optionen: ["sobald die Bauarbeiten beendet sind", "ab sofort", "nächstes Jahr mit der Bibliothek"], richtig: 0, erklaerung: "Как то́лько ремо́нт зако́нчится, туда́ пойдёт авто́бус." }
      ]
    },
    {
      titel: "Frei schreiben",
      erklaerung: [
        { typ: "text", html: "<p>Schreib kleine Texte im B2-Stil und vergleiche mit der Musterantwort.</p>" }
      ],
      aufgaben: [
        { typ: "frei", frage: "Schreib eine kurze Nachricht über ein Ereignis in deiner Stadt (2 bis 3 Sätze, mit einem Partizip und несмотря́ на).", muster: ["Вчера́ в на́шем го́роде откры́лся рестора́н, пригото́вивший для госте́й узбе́кский плов. Несмотря́ на дождь, пришло́ мно́го люде́й."], pruefliste: ["ein Partizip", "несмотря́ на + Akkusativ"], erklaerung: "Nachrichtenstil: Partizip und gehobene Verbindungen." },
        { typ: "frei", frage: "Beschreib deinen Abend mit einem Adverbialpartizip und как то́лько.", muster: ["Верну́вшись с рабо́ты, я гото́влю у́жин. Как то́лько де́ти засыпа́ют, я учу́ ру́сский."], pruefliste: ["Adverbialpartizip (-в / -я)", "как то́лько"], erklaerung: "Zeitliche Abfolge im B2-Stil." },
        { typ: "frei", frage: "Was ist besser: mit dem Auto oder mit dem Bus fahren? Begründe mit благодаря́ / из-за und одна́ко.", muster: ["Благодаря́ маши́не я бы́стро е́зжу на рабо́ту. Одна́ко из-за про́бок э́то не всегда́ так.", "По-мо́ему, лу́чше е́здить на авто́бусе: из-за про́бок на маши́не ча́сто опа́здываешь."], pruefliste: ["благодаря́ / из-за", "одна́ко"], erklaerung: "Argumentieren mit Gründen und Gegensatz." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 15,
    aufgaben: [
      { typ: "luecken", frage: "„Nach Hause zurückgekehrt, sah ich das von Mama gekochte Abendessen.“", text: "{1} домо́й, я уви́дел у́жин, {2} ма́мой.", luecken: [["Верну́вшись"], ["пригото́вленный"]], erklaerung: "Adverbialpartizip (vorher) + Partizip Passiv." },
      { typ: "input", satz: "Благодаря́ ___ я всё по́нял.", frage: "„Dank dir habe ich alles verstanden.“", antworten: ["тебе́"], erklaerung: "благодаря́ + Dativ." },
      { typ: "input", satz: "Дава́й ___ на «ты».", frage: "„Lass uns zum Du übergehen.“", antworten: ["перейдём"], erklaerung: "перейти́ на «ты»." },
      { typ: "mc", frage: "„die lesenden Kinder“", optionen: ["чита́ющие де́ти", "прочи́танные де́ти", "чита́я де́ти"], richtig: 0, erklaerung: "Präsens Aktiv, Mehrzahl: чита́ющие." },
      { typ: "input", satz: "Все, кро́ме ___ , пришли́ во́время.", frage: "„Alle außer Opa kamen rechtzeitig.“ (де́душка)", antworten: ["де́душки"], erklaerung: "кро́ме + Genitiv." }
    ]
  },
  wiederholung: [
    { lektion: "41", typ: "input", satz: "Он сказа́л, что ___ за́втра.", frage: "Er sagte: „Я прие́ду за́втра.“", antworten: ["прие́дет"], erklaerung: "Zeit bleibt: Zukunft." },
    { lektion: "39", typ: "input", satz: "Мне ___ !", frage: "„Ich hatte Glück!“", antworten: ["повезло́"], erklaerung: "Dativ + повезло́." },
    { lektion: "36", typ: "input", satz: "Я горжу́сь ___ .", frage: "„Ich bin stolz auf dich.“", antworten: ["тобо́й"], erklaerung: "горди́ться + Instrumental." }
  ]
});
