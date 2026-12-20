// Lektion 56 (Modul 6, C2): Stilebenen. Ergänzung ohne Wortblock. Texte und Personen erfunden.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "56",
  einleitung:
    "<p>Auf C2 geht es nicht mehr darum, <em>was</em> ein Text sagt, sondern <em>wie</em>. Hier steht dieselbe Nachricht dreimal: als Behördenaushang, als Zeitungsmeldung und als Nachricht im Nachbarschaftschat. Du lernst, Stilebenen zu erkennen und selbst zwischen ihnen zu wechseln.</p>",
  abschnitte: [
    {
      titel: "Text 1: der Aushang (offiziell)",
      erklaerung: [
        {
          typ: "lesetext", titel: "Объявле́ние", absatz: 1,
          saetze: [
            ["Уважа́емые жи́тели!", "Sehr geehrte Bewohner!"],
            ["В связи́ с проведе́нием пла́новых ремо́нтных рабо́т пода́ча горя́чей воды́ бу́дет прекращена́ с 10 по 14 ию́ня.", "Im Zusammenhang mit der Durchführung planmäßiger Reparaturarbeiten wird die Warmwasserversorgung vom 10. bis 14. Juni eingestellt."],
            ["Администра́ция прино́сит свои́ извине́ния за вре́менные неудо́бства.", "Die Verwaltung entschuldigt sich für die vorübergehenden Unannehmlichkeiten."],
            ["По всем вопро́сам про́сьба обраща́ться в диспе́тчерскую слу́жбу.", "Bei allen Fragen wenden Sie sich bitte an den Bereitschaftsdienst."]
          ],
          woerter: { "связи́": "в связи́ с = im Zusammenhang mit", "проведе́нием": "Durchführung", "пода́ча": "Zufuhr, Versorgung", "прекращена́": "eingestellt", "прино́сит": "прино́сит извине́ния = entschuldigt sich", "неудо́бства": "Unannehmlichkeiten", "обраща́ться": "sich wenden an", "диспе́тчерскую": "Leitstelle, Bereitschaftsdienst" }
        }
      ],
      merke: [
        "Amtsstil (официа́льно-делово́й стиль): Nomen statt Verben (проведе́ние, пода́ча), Passiv (бу́дет прекращена́), feste Formeln (в связи́ с, прино́сит извине́ния, про́сьба обраща́ться).",
        "Keine Gefühle, kein „ich“, keine Fragen."
      ],
      aufgaben: [
        { typ: "mc", frage: "Worum geht es im Aushang?", optionen: ["Vom 10. bis 14. Juni gibt es kein warmes Wasser.", "Das Haus wird vom 10. bis 14. Juni renoviert, man muss ausziehen.", "Die Wasserrechnung steigt im Juni."], richtig: 0, erklaerung: "пода́ча горя́чей воды́ бу́дет прекращена́." },
        { typ: "raster", frage: "Finde die Amtsformeln im Text.", kopf: ["Deutsch", "im Text"], zeilen: [["im Zusammenhang mit", ["в связи́ с"]], ["entschuldigt sich", ["прино́сит свои́ извине́ния", "прино́сит извине́ния"]], ["wenden Sie sich bitte", ["про́сьба обраща́ться"]]], erklaerung: "Solche Formeln stehen in jedem russischen Aushang." },
        { typ: "input", frage: "Welches Nomen steht im Text für „das Durchführen“?", antworten: ["проведе́ние", "проведе́нием"], erklaerung: "проводи́ть → проведе́ние: Nominalstil." },
        { typ: "mc", frage: "Woran erkennst du hier den Amtsstil NICHT?", optionen: ["an Ausrufen und Gefühlen", "am Passiv", "an festen Formeln"], richtig: 0, erklaerung: "Gefühle gibt es im Amtsstil nicht." },
        { typ: "input", satz: "Пода́ча горя́чей воды́ бу́дет прекращена́.", frage: "Sag es neutral mit einem Verb: „Man stellt das warme Wasser ab.“ (unpersönlich, Zukunft, отключи́ть)", antworten: ["Горя́чую во́ду отклю́чат", "Отклю́чат горя́чую во́ду"], erklaerung: "Neutral: unpersönliche 3. Person Mehrzahl statt Passiv." }
      ]
    },
    {
      titel: "Text 2 und 3: Meldung und Chat",
      erklaerung: [
        {
          typ: "lesetext", titel: "Объявле́ние", absatz: 2,
          saetze: [
            ["Но́вость в городско́й газе́те: На сле́дующей неде́ле в на́шем райо́не на четы́ре дня отклю́чат горя́чую во́ду.", "Meldung in der Stadtzeitung: Nächste Woche wird im Bezirk Tschilansar für vier Tage das warme Wasser abgestellt."],
            ["Как сообща́ют коммуна́льные слу́жбы, э́то свя́зано с ремо́нтом труб.", "Wie die Versorgungsbetriebe mitteilen, hängt das mit der Reparatur der Rohre zusammen."],
            ["Жи́телей про́сят зара́нее запасти́сь водо́й.", "Die Bewohner werden gebeten, sich vorher mit Wasser einzudecken."]
          ],
          woerter: { "отклю́чат": "wird abgestellt (man stellt ab)", "сообща́ют": "teilen mit", "коммуна́льные": "kommunal, Versorgungs-", "свя́зано": "hängt zusammen", "труб": "Rohre (Genitiv)", "зара́нее": "im Voraus", "запасти́сь": "sich eindecken" }
        },
        {
          typ: "lesetext", titel: "Объявле́ние", absatz: 3,
          saetze: [
            ["Сосе́дка в ча́те: Наро́д, вы ви́дели объявле́ние внизу́?", "Nachbarin im Chat: Leute, habt ihr den Aushang unten gesehen?"],
            ["С понеде́льника горя́чей воды́ не бу́дет, опя́ть тру́бы чи́нят!", "Ab Montag gibt's kein warmes Wasser, sie reparieren schon wieder die Rohre!"],
            ["Ну всё, бу́дем, как в ста́рые до́брые времена́, во́ду в кастрю́лях гре́ть.", "Na toll, dann machen wir das Wasser wieder in Töpfen warm, wie in der guten alten Zeit."],
            ["Е́сли что, у меня́ есть большо́й ча́йник, заходи́те!", "Falls was ist, ich hab einen großen Wasserkocher, kommt vorbei!"]
          ],
          woerter: { "Наро́д": "Leute (umgangssprachlich)", "внизу́": "unten", "чи́нят": "reparieren", "времена́": "Zeiten", "кастрю́лях": "Töpfe", "гре́ть": "wärmen", "что": "Е́сли что = falls was ist", "заходи́те": "kommt vorbei" }
        }
      ],
      merke: [
        "Zeitungsstil (публицисти́ческий): neutral, mit Quellenangabe (как сообща́ют …) und unpersönlichen Formen (отклю́чат, про́сят).",
        "Umgangssprache (разгово́рный): Anrede (Наро́д), Ausrufe, Ironie (как в ста́рые до́брые времена́), verkürzte Sätze (Е́сли что, …)."
      ],
      aufgaben: [
        { typ: "mc", frage: "Wie nennt die Zeitung ihre Quelle?", optionen: ["Как сообща́ют коммуна́льные слу́жбы", "Наро́д, вы ви́дели", "По всем вопро́сам"], richtig: 0, erklaerung: "как сообща́ют … = wie … mitteilen: typisch für Meldungen." },
        { typ: "input", frage: "Was rät die Zeitung den Bewohnern? (deutsch)", antworten: ["sich vorher mit Wasser einzudecken", "Wasser vorrätig zu halten", "sich mit Wasser einzudecken", "vorher Wasser zu sammeln", "Wasser zu speichern", "Wasser auf Vorrat holen", "sich vorher mit Wasser eindecken"], erklaerung: "Жи́телей про́сят зара́нее запасти́сь водо́й." },
        { typ: "mc", frage: "Wie meint die Nachbarin „как в ста́рые до́брые времена́“?", optionen: ["ironisch", "ernsthaft nostalgisch", "als Zitat aus dem Aushang"], richtig: 0, erklaerung: "Wasser in Töpfen wärmen ist nicht „gut“: Ironie." },
        { typ: "raster", frage: "Welcher Ausdruck gehört zu welchem Text? (1 = Aushang, 2 = Zeitung, 3 = Chat)", kopf: ["Ausdruck", "Text"], zeilen: [["Наро́д, …", ["3"]], ["в связи́ с проведе́нием", ["1"]], ["как сообща́ют", ["2"]], ["Е́сли что, …", ["3"]]], erklaerung: "Jede Stilebene hat ihre typischen Wendungen." },
        { typ: "input", frage: "Finde im Chat das umgangssprachliche Wort für „Leute“ (als Anrede).", antworten: ["наро́д"], erklaerung: "Наро́д! = Leute! (locker)." },
        { typ: "luecken", frage: "„Wie die Versorgungsbetriebe mitteilen, hängt das mit der Reparatur zusammen.“", text: "Как {1} коммуна́льные слу́жбы, э́то {2} с ремо́нтом.", luecken: [["сообща́ют"], ["свя́зано"]], erklaerung: "Zeitungsstil: Quellenangabe und sachliche Verbindung." }
      ]
    },
    {
      titel: "Stilebenen vergleichen",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Merkmal", "offiziell", "neutral", "umgangssprachlich"],
          zeilen: [
            ["Wasser abstellen", "прекрати́ть пода́чу воды́", "отключи́ть во́ду", "воды́ не бу́дет"],
            ["bitten", "про́сьба …", "про́сят …", "заходи́те!"],
            ["Grund", "в связи́ с …", "э́то свя́зано с …", "опя́ть … чи́нят"],
            ["Satzbau", "lang, Nomen, Passiv", "mittel, unpersönlich", "kurz, Ausrufe, Fragen"]
          ]
        }
      ],
      merke: ["Wer zwischen den Stilebenen wechseln kann, spricht auf C2-Niveau: Behördendeutsch und Küchengespräch in derselben Sprache."],
      aufgaben: [
        { typ: "mc", frage: "Welcher Satz ist offiziell?", optionen: ["Убеди́тельно про́сим соблюда́ть тишину́.", "Ти́ше, пожа́луйста!", "Да ла́дно, не шуми́!"], richtig: 0, erklaerung: "убеди́тельно про́сим = wir bitten eindringlich: Amtsformel." },
        { typ: "mc", frage: "Welcher Satz ist umgangssprachlich?", optionen: ["Слу́шай, а дава́й за́втра?", "Предлага́ю перенести́ встре́чу на за́втра.", "Встре́ча перено́сится на за́втра."], richtig: 0, erklaerung: "Слу́шай, а дава́й …: lockere Rede." },
        { typ: "input", satz: "Ти́ше, де́ти спят!", frage: "Formuliere offiziell: „Wir bitten, Ruhe zu bewahren.“ (Про́сим …)", antworten: ["Про́сим соблюда́ть тишину́", "Про́сим соблюда́ть тишину́."], erklaerung: "соблюда́ть тишину́ = Ruhe bewahren (offiziell)." },
        { typ: "input", satz: "В связи́ с боле́знью преподава́теля заня́тие отменя́ется.", frage: "Sag es neutral: „Der Unterricht fällt aus, weil der Lehrer krank ist.“ (Заня́тия не бу́дет, потому́ что …)", antworten: ["Заня́тия не бу́дет, потому́ что преподава́тель заболе́л", "Заня́тия не бу́дет, потому́ что преподава́тель боле́ет", "Заня́тия не бу́дет, потому́ что учи́тель заболе́л", "Заня́тия не бу́дет, потому́ что преподава́тель бо́лен"], erklaerung: "Nomen (боле́знь) wird zum Verb (заболе́л)." },
        { typ: "mc", frage: "Was passiert, wenn man im Gespräch mit der Oma den Amtsstil benutzt?", optionen: ["Es wirkt komisch oder kalt.", "Es wirkt besonders höflich und warm.", "Es fällt niemandem auf."], richtig: 0, erklaerung: "Stilbruch: wirkt steif oder ironisch." }
      ]
    },
    {
      titel: "Selbst schreiben: Stil wechseln",
      erklaerung: [
        { typ: "text", html: "<p>Schreib dieselbe Information in zwei Stilen und vergleiche mit der Musterantwort.</p>" }
      ],
      aufgaben: [
        { typ: "frei", frage: "Schreib einen offiziellen Aushang: Der Aufzug funktioniert vom 3. bis 5. März nicht (Reparatur).", muster: ["Уважа́емые жи́тели! В связи́ с ремо́нтом лифт не бу́дет рабо́тать с 3 по 5 ма́рта. Администра́ция прино́сит свои́ извине́ния за вре́менные неудо́бства."], pruefliste: ["Уважа́емые жи́тели!", "в связи́ с …", "прино́сит извине́ния"], erklaerung: "Amtsstil: Formel, Grund, Entschuldigung." },
        { typ: "frei", frage: "Schreib dieselbe Information als Nachricht im Nachbarschaftschat.", muster: ["Сосе́ди, внима́ние! С тре́тьего по пя́тое лифт не рабо́тает, опя́ть чи́нят. Так что бу́дем ходи́ть пешко́м – заодно́ и спо́ртом займёмся!"], pruefliste: ["lockere Anrede", "kurze Sätze", "ein Ausruf oder etwas Humor"], erklaerung: "Umgangssprache: kurz, persönlich, mit Humor." },
        { typ: "frei", frage: "Erkläre auf Deutsch oder Russisch, woran man die drei Stilebenen im Text unterscheidet (3 Sätze).", muster: ["Официа́льный текст испо́льзует существи́тельные, пасси́в и гото́вые фо́рмулы. Газе́тная заме́тка нейтра́льна и называ́ет исто́чник. В ча́те лю́ди пи́шут ко́ротко, эмоциона́льно и с ирони́ей."], pruefliste: ["Nomen, Passiv, Formeln", "Quelle", "Gefühle, Ironie"], erklaerung: "Stilanalyse in eigenen Worten." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 15,
    aufgaben: [
      { typ: "input", frage: "Was bedeutet в связи́ с? (deutsch)", antworten: ["im Zusammenhang mit", "wegen", "aufgrund", "in Verbindung mit"], erklaerung: "в связи́ с + Instrumental (Amtsstil)." },
      { typ: "mc", frage: "„Wir bitten um Entschuldigung.“ (offiziell)", optionen: ["Прино́сим свои́ извине́ния.", "Ну, извини́те.", "Со́рри!"], richtig: 0, erklaerung: "приноси́ть извине́ния = offiziell." },
      { typ: "luecken", frage: "„Bei allen Fragen wenden Sie sich bitte an …“", text: "По всем {1} про́сьба {2} в …", luecken: [["вопро́сам"], ["обраща́ться"]], erklaerung: "по + Dativ Mehrzahl; про́сьба + Infinitiv." },
      { typ: "input", frage: "Was bedeutet Е́сли что, … im Gespräch? (deutsch)", antworten: ["falls was ist", "falls etwas ist", "wenn was ist", "falls etwas passiert", "wenn etwas ist", "im Notfall"], erklaerung: "Umgangssprachliche Verkürzung." }
    ]
  },
  wiederholung: [
    { lektion: "54", typ: "input", frage: "Bilde das Nomen zu производи́ть.", antworten: ["произво́дство"], erklaerung: "Nominalstil." },
    { lektion: "39", typ: "input", satz: "Горя́чую во́ду ___ .", frage: "„Man stellt das warme Wasser ab.“ (Zukunft, отключи́ть)", antworten: ["отклю́чат"], erklaerung: "Unpersönlich: 3. Person Mehrzahl." },
    { lektion: "45", typ: "input", satz: "___ дождя́ мы не пое́хали.", frage: "„Wegen des Regens …“", antworten: ["Из-за"], erklaerung: "из-за + Genitiv." }
  ]
});
