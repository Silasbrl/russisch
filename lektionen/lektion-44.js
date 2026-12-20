// Lektion 44 (Modul 4, B2): Bewegungsverben im übertragenen Sinn. Ergänzung ohne Wortblock.
// Personen im Lesetext sind erfunden.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "44",
  einleitung:
    "<p>Bewegungsverben bedeuten oft gar keine Bewegung: Regen „geht“, ein Kleid „geht dir“, eine Frau „geht hinaus“ (heiratet). Diese festen Wendungen hört man ständig. Lern sie als Ganzes.</p>",
  abschnitte: [
    {
      titel: "идти́ ohne Bewegung: Дождь идёт",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Идёт дождь / снег.", "Es regnet / schneit."],
            ["Что идёт в кино́?", "Was läuft im Kino?"],
            ["Вре́мя идёт.", "Die Zeit vergeht."],
            ["Тебе́ идёт э́то пла́тье.", "Dieses Kleid steht dir. (Dativ)"],
            ["Как иду́т дела́?", "Wie läuft es (geschäftlich)?"],
            ["Речь идёт о …", "Es geht um … (+ Präpositiv)"],
            ["Мне пришла́ в го́лову мысль.", "Mir kam ein Gedanke."]
          ]
        }
      ],
      merke: [
        "идти́ für Wetter, Filme, Zeit, Kleidung (Dativ: тебе́ идёт), Gesprächsthema (речь идёт о).",
        "прийти́ в го́лову = einfallen."
      ],
      aufgaben: [
        { typ: "input", satz: "На у́лице ___ снег.", frage: "„Draußen schneit es.“", antworten: ["идёт"], erklaerung: "Wetter: идёт." },
        { typ: "input", satz: "Э́то пла́тье тебе́ о́чень ___ .", frage: "„Dieses Kleid steht dir sehr gut.“", antworten: ["идёт"], erklaerung: "Kleidung + Dativ + идёт." },
        { typ: "input", satz: "Вре́мя ___ бы́стро.", frage: "„Die Zeit vergeht schnell.“", antworten: ["идёт", "лети́т"], erklaerung: "Вре́мя идёт (oder лети́т = fliegt)." },
        { typ: "input", satz: "Как иду́т дела́?", frage: "Übersetze ins Deutsche.", antworten: ["Wie laufen die Geschäfte", "Wie läuft es", "Wie gehen die Geschäfte", "Wie laufen die Dinge"], erklaerung: "дела́ иду́т = es läuft." },
        { typ: "input", satz: "Речь идёт о де́ньгах.", frage: "Übersetze ins Deutsche.", antworten: ["Es geht um Geld", "Es handelt sich um Geld", "Es geht ums Geld"], erklaerung: "речь идёт о + Präpositiv." },
        { typ: "mc", frage: "„Was läuft heute im Kino?“", optionen: ["Что сего́дня идёт в кино́?", "Что сего́дня хо́дит в кино́?", "Что сего́дня е́дет в кино́?"], richtig: 0, erklaerung: "Filme „gehen“: идёт." },
        { typ: "input", satz: "Мне ___ в го́лову хоро́шая мысль.", frage: "„Mir ist ein guter Gedanke gekommen.“ (прийти́; мысль ist weiblich)", antworten: ["пришла́"], erklaerung: "мысль ist weiblich: пришла́." },
        { typ: "input", satz: "Мне пришло́ в го́лову позвони́ть ему́.", frage: "Übersetze ins Deutsche.", antworten: ["Mir ist eingefallen, ihn anzurufen", "Mir kam die Idee, ihn anzurufen", "Ich kam auf die Idee, ihn anzurufen", "Mir fiel ein, ihn anzurufen"], erklaerung: "Mit Infinitiv: sächlich пришло́." },
        { typ: "mc", wort: "идёт", frage: "Fehler finden: Welcher Satz ist falsch?", optionen: ["Тебя́ идёт э́та ша́пка.", "Тебе́ идёт э́та ша́пка.", "Идёт дождь."], richtig: 0, erklaerung: "Wem es steht: Dativ тебе́." }
      ]
    },
    {
      titel: "Vorsilben übertragen: вы́йти за́муж, перейти́ на «ты»",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["вы́йти за́муж за + Akk.", "heiraten (nur Frau): Она́ вы́шла за́муж за врача́."],
            ["Боль прошла́.", "Der Schmerz ist vorbei."],
            ["перейти́ на «ты»", "zum Du übergehen"],
            ["уйти́ на пе́нсию", "in Rente gehen"],
            ["прийти́ к вы́воду", "zu dem Schluss kommen"],
            ["вы́йти из себя́", "die Fassung verlieren, ausrasten"],
            ["Ничего́ не вы́шло.", "Es hat nicht geklappt."]
          ]
        }
      ],
      merke: [
        "Frau: вы́шла за́муж за … ; Mann: жени́лся на … (Lektion 14).",
        "пройти́ = vorbeigehen (Schmerz), вы́йти = gelingen / hinausgehen."
      ],
      links: [{ typ: "lektion", ziel: "28b", text: "Siehe auch: Lektion 28b · Vorsilben bei Bewegungsverben" }],
      aufgaben: [
        { typ: "input", satz: "Моя́ сестра́ ___ за́муж за врача́.", frage: "„Meine Schwester hat einen Arzt geheiratet.“", antworten: ["вы́шла"], erklaerung: "Frau: вы́йти за́муж за + Akkusativ." },
        { typ: "input", satz: "Голова́ уже́ ___ .", frage: "„Die Kopfschmerzen sind schon weg.“ (пройти́; голова́ ist weiblich)", antworten: ["прошла́"], erklaerung: "пройти́ = vorbeigehen." },
        { typ: "input", satz: "Дава́й ___ на «ты»!", frage: "„Lass uns zum Du übergehen!“ (перейти́)", antworten: ["перейдём"], erklaerung: "Дава́й + wir-Form: перейдём." },
        { typ: "input", satz: "Де́душка ___ на пе́нсию в про́шлом году́.", frage: "„Opa ist letztes Jahr in Rente gegangen.“", antworten: ["ушёл"], erklaerung: "уйти́ на пе́нсию." },
        { typ: "input", satz: "Он вы́шел из себя́.", frage: "Übersetze ins Deutsche.", antworten: ["Er ist aus der Haut gefahren", "Er hat die Fassung verloren", "Er verlor die Beherrschung", "Er ist ausgerastet", "Er hat die Beherrschung verloren", "Er rastete aus"], erklaerung: "вы́йти из себя́ = die Fassung verlieren." },
        { typ: "mc", frage: "„Wir sind zu dem Schluss gekommen …“", optionen: ["Мы пришли́ к вы́воду …", "Мы вы́шли к вы́воду …", "Мы перешли́ к вы́воду …"], richtig: 0, erklaerung: "прийти́ к вы́воду." },
        { typ: "mc", wort: "вы́йти за́муж", frage: "Wer sagt „Я вы́шла за́муж“?", optionen: ["eine Frau", "ein Mann", "beide"], richtig: 0, erklaerung: "Ein Mann sagt: Я жени́лся." },
        { typ: "input", satz: "Я хоте́л помо́чь, но ничего́ не ___ .", frage: "„Ich wollte helfen, aber es hat nicht geklappt.“ (вы́йти)", antworten: ["вы́шло"], erklaerung: "ничего́ не вы́шло = es klappte nicht." },
        { typ: "raster", frage: "Wie heißt das auf Russisch?", kopf: ["Deutsch", "Russisch"], zeilen: [["in Rente gehen", ["уйти́ на пе́нсию"]], ["zum Du übergehen", ["перейти́ на ты", "перейти́ на «ты»"]], ["heiraten (Frau)", ["вы́йти за́муж"]]], erklaerung: "Feste Wendungen als Ganzes lernen." }
      ]
    },
    {
      titel: "вести́, води́ть, нести́ übertragen",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["вести́ себя́", "sich benehmen: Веди́ себя́ хорошо́!"],
            ["води́ть маши́ну", "Auto fahren (können)"],
            ["вести́ дневни́к", "Tagebuch führen"],
            ["нести́ отве́тственность", "Verantwortung tragen"],
            ["води́ть за нос", "an der Nase herumführen"],
            ["Мне везёт.", "Ich habe Glück. (Lektion 39)"]
          ]
        }
      ],
      merke: ["вести́ себя́ = sich benehmen; води́ть маши́ну = Auto fahren; нести́ отве́тственность = Verantwortung tragen."],
      aufgaben: [
        { typ: "input", satz: "Ребёнок пло́хо ___ себя́.", frage: "„Das Kind benimmt sich schlecht.“ (вести́)", antworten: ["ведёт"], erklaerung: "вести́ себя́: он ведёт себя́." },
        { typ: "input", satz: "Па́па ___ маши́ну уже́ 30 лет.", frage: "„Papa fährt seit 30 Jahren Auto.“ (води́ть)", antworten: ["во́дит"], erklaerung: "Fähigkeit, Gewohnheit: води́ть → во́дит." },
        { typ: "input", satz: "Кто несёт отве́тственность?", frage: "Übersetze ins Deutsche.", antworten: ["Wer trägt die Verantwortung", "Wer ist verantwortlich", "Wer übernimmt die Verantwortung"], erklaerung: "нести́ отве́тственность." },
        { typ: "input", satz: "Ба́бушка ___ дневни́к.", frage: "„Oma führt Tagebuch.“ (вести́)", antworten: ["ведёт"], erklaerung: "вести́ дневни́к." },
        { typ: "input", satz: "Не води́ меня́ за нос!", frage: "Übersetze ins Deutsche.", antworten: ["Führ mich nicht an der Nase herum", "Halt mich nicht zum Narren", "Verarsch mich nicht", "Führe mich nicht an der Nase herum"], erklaerung: "води́ть за нос = täuschen." },
        { typ: "mc", frage: "„Benimm dich anständig!“", optionen: ["Веди́ себя́ хорошо́!", "Неси́ себя́ хорошо́!", "Иди́ себя́ хорошо́!"], richtig: 0, erklaerung: "вести́ себя́ → веди́ себя́." },
        { typ: "input", frage: "„Kannst du Auto fahren?“ (ты) Schreib es auf Russisch.", antworten: ["Ты уме́ешь води́ть маши́ну", "Ты во́дишь маши́ну", "Ты уме́ешь води́ть"], erklaerung: "Auto fahren können = уме́ть води́ть маши́ну." }
      ]
    },
    {
      titel: "Lesetext: Die Hochzeit der Cousine",
      erklaerung: [
        {
          typ: "lesetext",
          titel: "Сва́дьба",
          saetze: [
            ["В ма́е моя́ двою́родная сестра́ Ди́ла вы́шла за́муж.", "Im Mai hat meine Cousine Dila geheiratet."],
            ["Сва́дьба шла два дня.", "Die Hochzeit dauerte zwei Tage."],
            ["Все ве́ли себя́ прекра́сно, да́же ма́ленькие де́ти.", "Alle haben sich wunderbar benommen, sogar die kleinen Kinder."],
            ["Мне пришла́ в го́лову иде́я снять фильм о сва́дьбе.", "Mir kam die Idee, einen Film über die Hochzeit zu drehen."],
            ["Жени́х мне о́чень понра́вился, и мы сра́зу перешли́ на «ты».", "Der Bräutigam hat mir sehr gefallen, und wir sind sofort zum Du übergegangen."],
            ["Ве́чером у де́душки заболе́ла голова́, но пото́м боль прошла́.", "Abends bekam Opa Kopfschmerzen, aber dann ging der Schmerz vorbei."],
            ["Вре́мя шло так бы́стро, что никто́ не хоте́л уходи́ть.", "Die Zeit verging so schnell, dass niemand gehen wollte."]
          ],
          woerter: { "двою́родная": "Cousin(e)- (двою́родная сестра́ = Cousine)", "Сва́дьба": "Hochzeit", "ве́ли": "haben sich benommen (ве́ли себя́)", "снять": "drehen (einen Film)", "Жени́х": "Bräutigam", "боль": "Schmerz", "никто́": "niemand" }
        }
      ],
      merke: ["Im Text: вы́шла за́муж, шла два дня, ве́ли себя́, пришла́ в го́лову, перешли́ на «ты», боль прошла́, вре́мя шло."],
      aufgaben: [
        { typ: "mc", frage: "Wer hat geheiratet?", optionen: ["die Cousine Dila", "der Erzähler", "Opa"], richtig: 0, erklaerung: "моя́ двою́родная сестра́ Ди́ла вы́шла за́муж." },
        { typ: "input", frage: "Welche Idee hatte der Erzähler? (deutsch)", antworten: ["einen Film über die Hochzeit zu drehen", "einen Film zu drehen", "Film drehen", "einen Film über die Hochzeit drehen"], erklaerung: "снять фильм о сва́дьбе." },
        { typ: "raster", frage: "Was heißt das im Text?", kopf: ["Russisch", "Deutsch"], zeilen: [["вы́шла за́муж", ["hat geheiratet", "heiratete"]], ["перешли́ на «ты»", ["sind zum Du übergegangen", "haben sich geduzt", "duzten sich"]], ["боль прошла́", ["der Schmerz ging vorbei", "der Schmerz verging", "der Schmerz ist vorbei"]]], erklaerung: "Feste Wendungen mit Bewegungsverben." },
        { typ: "input", satz: "Вре́мя шло так бы́стро.", frage: "Übersetze ins Deutsche.", antworten: ["Die Zeit verging so schnell", "Die Zeit lief so schnell", "Die Zeit ging so schnell vorbei"], erklaerung: "вре́мя идёт = die Zeit vergeht." },
        { typ: "mc", frage: "Wie haben sich die Kinder benommen?", optionen: ["wunderbar", "schlecht", "laut"], richtig: 0, erklaerung: "Все ве́ли себя́ прекра́сно, да́же ма́ленькие де́ти." }
      ]
    },
    {
      titel: "Frei schreiben",
      erklaerung: [
        { typ: "text", html: "<p>Benutze die festen Wendungen in eigenen Sätzen und vergleiche mit der Musterantwort.</p>" }
      ],
      aufgaben: [
        { typ: "frei", frage: "Erzähl von einer Hochzeit oder Feier: Wer hat geheiratet, wie lange dauerte sie?", muster: ["Ле́том мой брат жени́лся. Сва́дьба шла два дня, и вре́мя шло о́чень бы́стро."], pruefliste: ["жени́лся / вы́шла за́муж", "шла два дня"], erklaerung: "Dauer einer Feier: идти́." },
        { typ: "frei", frage: "Dir kommt eine Idee für das Wochenende. Schreib einen Satz mit пришла́ / пришло́ в го́лову.", muster: ["Мне пришла́ в го́лову иде́я пое́хать за́ город.", "Мне пришло́ в го́лову пригласи́ть всех к нам."], pruefliste: ["иде́я → пришла́", "mit Infinitiv → пришло́"], erklaerung: "Das Verb richtet sich nach dem, was einfällt." },
        { typ: "frei", frage: "Schlag einem älteren Bekannten höflich vor, zum Du überzugehen.", muster: ["Дава́йте перейдём на «ты»!"], pruefliste: ["Дава́йте (höflich)", "перейдём на «ты»"], erklaerung: "Vorschlag in der wir-Form." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 15,
    aufgaben: [
      { typ: "luecken", frage: "„Es regnet, aber dieser Mantel steht dir.“", text: "{1} дождь, но э́то пальто́ тебе́ {2}.", luecken: [["Идёт"], ["идёт"]], erklaerung: "Wetter und Kleidung: идёт." },
      { typ: "input", satz: "Она́ вы́шла за́муж за ___ .", frage: "„Sie hat meinen Bruder geheiratet.“ (мой брат)", antworten: ["моего́ бра́та"], erklaerung: "за + Akkusativ belebt." },
      { typ: "input", satz: "О чём идёт речь?", frage: "Übersetze ins Deutsche.", antworten: ["Worum geht es", "Worum geht's", "Wovon ist die Rede"], erklaerung: "о чём = worüber, worum." },
      { typ: "mc", frage: "„Es hat nicht geklappt.“", optionen: ["Ничего́ не вы́шло.", "Ничего́ не пришло́.", "Ничего́ не прошло́."], richtig: 0, erklaerung: "вы́йти = gelingen." },
      { typ: "input", satz: "Ты пло́хо ___ себя́!", frage: "„Du benimmst dich schlecht!“", antworten: ["ведёшь"], erklaerung: "вести́ себя́: ты ведёшь." }
    ]
  },
  wiederholung: [
    { lektion: "28", typ: "mc", frage: "„Ich gehe jeden Tag zur Arbeit.“", optionen: ["Я хожу́ на рабо́ту ка́ждый день.", "Я иду́ на рабо́ту ка́ждый день."], richtig: 0, erklaerung: "Gewohnheit: хожу́." },
    { lektion: "14", typ: "input", satz: "Он жени́лся ___ Ли́ле.", frage: "„Er hat Lila geheiratet.“ Ergänze die Präposition.", antworten: ["на"], erklaerung: "Mann: жени́ться на + Präpositiv." },
    { lektion: "43", typ: "input", frage: "Bilde das Adverbialpartizip (perfektiv) von прочита́ть.", antworten: ["прочита́в"], erklaerung: "прочита́л → прочита́в." }
  ]
});
