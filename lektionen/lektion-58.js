// Lektion 58 (Modul 6, C2): Ironie im Feuilleton. Ergänzung ohne Wortblock. Text und Personen erfunden.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "58",
  einleitung:
    "<p>Ein Feuilleton (фельето́н) ist ein kurzer, humorvoller Text über den Alltag. Oft meint der Autor das Gegenteil von dem, was er schreibt: Ironie. Auf C2 erkennst du, wo ein Wort ironisch gemeint ist und wo der Ton kippt.</p>",
  abschnitte: [
    {
      titel: "Text, Absatz 1 und 2",
      erklaerung: [
        {
          typ: "lesetext", titel: "Семе́йный чат", absatz: 1,
          saetze: [
            ["Ра́ньше семья́ собира́лась за столо́м. Тепе́рь она́ собира́ется в ча́те.", "Früher versammelte sich die Familie am Tisch. Heute versammelt sie sich im Chat."],
            ["Наш семе́йный чат называ́ется скро́мно: «Са́мая дру́жная семья́», и в нём со́рок три уча́стника.", "Unser Familienchat heißt bescheiden „Die harmonischste Familie“ und hat dreiundvierzig Mitglieder."],
            ["Дру́жно мы, пра́вда, то́лько отправля́ем по утра́м откры́тки с ро́зами.", "Harmonisch verschicken wir allerdings nur morgens Grußkarten mit Rosen."]
          ],
          woerter: { "скро́мно": "bescheiden", "дру́жная": "eng verbunden, harmonisch", "уча́стника": "Teilnehmer", "пра́вда": "hier: allerdings", "откры́тки": "Grußkarten" }
        },
        {
          typ: "lesetext", titel: "Семе́йный чат", absatz: 2,
          saetze: [
            ["Ка́ждое у́тро тётя Гу́ля жела́ет всем до́брого утра́, прекра́сного дня и кре́пкого здоро́вья.", "Jeden Morgen wünscht Tante Gulja allen einen guten Morgen, einen wunderschönen Tag und beste Gesundheit."],
            ["К обе́ду дя́дя Фарху́д присыла́ет ви́део о том, как вре́ден са́хар, а к ве́черу – реце́пт то́рта.", "Zum Mittag schickt Onkel Farhud ein Video darüber, wie schädlich Zucker ist, und zum Abend ein Tortenrezept."],
            ["Сообще́ния неизве́стно от кого́ – «перешли́те десяти́ друзья́м, ина́че …» – прихо́дят с зави́дной регуля́рностью.", "Kettenbriefe von wer weiß wem – „leite an zehn Freunde weiter, sonst …“ – kommen mit beneidenswerter Regelmäßigkeit."]
          ],
          woerter: { "кре́пкого": "кре́пкое здоро́вье = beste Gesundheit", "присыла́ет": "schickt", "вре́ден": "schädlich", "неизве́стно": "неизве́стно от кого́ = von wer weiß wem", "перешли́те": "leitet weiter", "ина́че": "sonst", "зави́дной": "beneidenswert", "регуля́рностью": "Regelmäßigkeit" }
        }
      ],
      aufgaben: [
        { typ: "mc", frage: "Wie ist das Wort скро́мно („bescheiden“) in Absatz 1 gemeint?", optionen: ["ironisch: Der Name ist alles andere als bescheiden.", "ernst: Der Name ist wirklich bescheiden.", "als Kritik an Tante Gulja"], richtig: 0, erklaerung: "«Са́мая дру́жная семья́» ist ein großer Anspruch: Ironie." },
        { typ: "mc", frage: "Was ist am Verhalten von Onkel Farhud komisch?", optionen: ["Er warnt vor Zucker und schickt danach ein Tortenrezept.", "Er schickt nur Rosen.", "Er schreibt nie etwas."], richtig: 0, erklaerung: "Widerspruch: вре́ден са́хар … реце́пт то́рта." },
        { typ: "input", frage: "Wie viele Mitglieder hat der Chat? (Zahl)", antworten: ["43", "dreiundvierzig"], erklaerung: "со́рок три уча́стника." },
        { typ: "mc", frage: "„с зави́дной регуля́рностью“ – wie ist das gemeint?", optionen: ["ironisch: Die Kettenbriefe nerven.", "als Lob für die Absender", "wörtlich: Man beneidet die Absender."], richtig: 0, erklaerung: "Niemand beneidet Kettenbriefe: ironische Wendung." },
        { typ: "input", frage: "Finde im Text das Wort für „schädlich“ (Kurzform).", antworten: ["вре́ден"], erklaerung: "вре́дный → Kurzform вре́ден." },
        { typ: "luecken", frage: "„Zum Mittag … ein Video, und zum Abend ein Rezept.“", text: "{1} обе́ду – ви́део, а {2} ве́черу – реце́пт.", luecken: [["К"], ["к"]], erklaerung: "к + Dativ = gegen, zu (Zeitpunkt)." }
      ]
    },
    {
      titel: "Text, Absatz 3 und 4",
      erklaerung: [
        {
          typ: "lesetext", titel: "Семе́йный чат", absatz: 3,
          saetze: [
            ["Са́мое интере́сное начина́ется, когда́ ну́жно что́-то реши́ть.", "Das Interessanteste beginnt, wenn etwas entschieden werden muss."],
            ["Вопро́с «Где отмеча́ть день рожде́ния ба́бушки?» собра́л две́сти сообще́ний, пять оби́д и одно́ голосова́ние, в кото́ром победи́л вариа́нт «Как ска́жет ба́бушка».", "Die Frage „Wo feiern wir Omas Geburtstag?“ brachte zweihundert Nachrichten, fünf Kränkungen und eine Abstimmung, bei der die Option „Wie Oma es sagt“ gewann."],
            ["Сама́ ба́бушка в ча́те не уча́ствует: у неё кно́почный телефо́н и, как она́ говори́т, дела́ поважне́е.", "Oma selbst ist nicht im Chat: Sie hat ein Tastenhandy und, wie sie sagt, Wichtigeres zu tun."]
          ],
          woerter: { "отмеча́ть": "feiern", "оби́д": "Kränkungen", "голосова́ние": "Abstimmung", "победи́л": "gewann", "уча́ствует": "nimmt teil", "кно́почный": "кно́почный телефо́н = Tastenhandy", "поважне́е": "wichtiger" }
        },
        {
          typ: "lesetext", titel: "Семе́йный чат", absatz: 4,
          saetze: [
            ["И всё же, когда́ но́чью у мое́й сестры́ родила́сь дочь, за пять мину́т в ча́те появи́лось сто поздравле́ний.", "Und doch: Als meine Schwester nachts eine Tochter bekam, erschienen innerhalb von fünf Minuten hundert Glückwünsche im Chat."],
            ["Ника́ких откры́ток с ро́зами – то́лько живы́е, тёплые слова́.", "Keine Grußkarten mit Rosen – nur echte, warme Worte."],
            ["Наве́рное, наш чат всё-та́ки не зря называ́ется так, как называ́ется.", "Vielleicht heißt unser Chat doch nicht umsonst so, wie er heißt."]
          ],
          woerter: { "родила́сь": "wurde geboren", "поздравле́ний": "Glückwünsche", "Ника́ких": "keinerlei", "живы́е": "lebendig, echt", "зря": "не зря = nicht umsonst" }
        }
      ],
      aufgaben: [
        { typ: "mc", frage: "Was ist an der Abstimmung ironisch?", optionen: ["Nach 200 Nachrichten entscheidet am Ende doch Oma.", "Niemand hat abgestimmt.", "Oma hat die Abstimmung organisiert."], richtig: 0, erklaerung: "победи́л вариа́нт «Как ска́жет ба́бушка»." },
        { typ: "mc", frage: "Richtig, falsch oder steht nicht im Text? „Oma schreibt jeden Morgen in den Chat.“", optionen: ["richtig", "falsch", "steht nicht im Text"], richtig: 1, erklaerung: "Сама́ ба́бушка в ча́те не уча́ствует." },
        { typ: "input", frage: "Welches Ereignis verändert den Ton im Chat? (deutsch)", antworten: ["die Geburt der Tochter der Schwester", "die Geburt einer Tochter", "die Schwester bekam eine Tochter", "die Geburt der Nichte", "eine Geburt", "Geburt der Nichte"], erklaerung: "у мое́й сестры́ родила́сь дочь." },
        { typ: "input", frage: "Mit welchen drei Wörtern beginnt die Wende im Text? (Russisch)", antworten: ["И всё же", "и всё же,"], erklaerung: "И всё же = und doch: Signal für den Umschwung." },
        { typ: "mc", frage: "Wie ist der Name des Chats am Ende gemeint?", optionen: ["jetzt ernst: Die Familie hält wirklich zusammen.", "noch ironischer als am Anfang", "Der Autor will den Namen ändern."], richtig: 0, erklaerung: "не зря называ́ется так: Die Ironie löst sich auf." },
        { typ: "input", satz: "Наш чат не зря называ́ется так.", frage: "Übersetze ins Deutsche.", antworten: ["Unser Chat heißt nicht umsonst so", "Unser Chat heißt nicht ohne Grund so", "Nicht umsonst heißt unser Chat so", "Unser Chat trägt seinen Namen nicht umsonst", "Unser Chat heißt zu Recht so"], erklaerung: "не зря = nicht umsonst, zu Recht." }
      ]
    },
    {
      titel: "Den Text deuten",
      erklaerung: [
        { typ: "text", html: "<p>Analyse: Wo ist der Text ironisch, wo ernst, und wie hängen Anfang und Ende zusammen?</p>" }
      ],
      merke: [
        "Ironie erkennt man am Widerspruch zwischen Wort und Wirklichkeit (скро́мно für einen großen Namen).",
        "Ein Feuilleton endet oft mit einer Pointe, die den Anfang in neuem Licht zeigt."
      ],
      aufgaben: [
        { typ: "raster", frage: "Ironisch oder ernst gemeint? (ironisch / ernst)", kopf: ["Stelle", "Ton"], zeilen: [["называ́ется скро́мно", ["ironisch"]], ["с зави́дной регуля́рностью", ["ironisch"]], ["живы́е, тёплые слова́", ["ernst"]]], erklaerung: "Absatz 4 wechselt vom Spott zur Wärme." },
        { typ: "mc", frage: "Was will der Autor letztlich sagen?", optionen: ["Trotz aller Albernheiten hält die Familie im Ernstfall zusammen.", "Familienchats sollte man verbieten.", "Oma sollte ein Smartphone kaufen."], richtig: 0, erklaerung: "Pointe: Der Name stimmt doch." },
        { typ: "mc", frage: "Welchen Zweck hat der erste Absatz mit den zwei kurzen Sätzen?", optionen: ["Er stellt früher und heute pointiert gegenüber.", "Er erklärt, wie ein Chat funktioniert.", "Er stellt Tante Gulja vor."], richtig: 0, erklaerung: "Ра́ньше … за столо́м. Тепе́рь … в ча́те: Gegenüberstellung." },
        { typ: "luecken", frage: "Ergänze die Zusammenfassung.", text: "А́втор с {1} опи́сывает семе́йный чат: откры́тки, ви́део и бесконе́чные спо́ры. Но когда́ у сестры́ {2} дочь, все пи́шут тёплые слова́. В конце́ стано́вится я́сно, что чат не {3} называ́ется «Са́мая дру́жная семья́».", luecken: [["ирони́ей", "ю́мором"], ["родила́сь"], ["зря"]], erklaerung: "Ton, Wendepunkt, Pointe." }
      ]
    },
    {
      titel: "Selbst schreiben",
      erklaerung: [
        { typ: "text", html: "<p>Versuch dich selbst an Ironie. Tipp: Lob etwas übertrieben, das eigentlich nervt.</p>" }
      ],
      aufgaben: [
        { typ: "frei", frage: "Schreib einen kurzen ironischen Absatz (3 Sätze) über etwas Alltägliches, zum Beispiel den Stau oder das Wetter.", muster: ["Ташке́нтские про́бки – э́то настоя́щий пода́рок судьбы́. Где ещё мо́жно так споко́йно послу́шать ра́дио це́лый час? Я да́же не зна́ю, что бы я де́лал без э́того вре́мени для размышле́ний."], pruefliste: ["übertriebenes Lob", "rhetorische Frage", "Leser merkt das Gegenteil"], erklaerung: "Ironie: positive Wörter für etwas Negatives." },
        { typ: "frei", frage: "Gibt es in deiner Familie einen Chat? Beschreib ihn in 3 bis 4 Sätzen (ernst oder ironisch).", muster: ["В на́шем семе́йном ча́те два́дцать челове́к, но пи́шут в основно́м ма́ма и тётя. Иногда́ э́то утомля́ет, но благодаря́ ча́ту я зна́ю все но́вости из Ташке́нта."], pruefliste: ["Wer schreibt was?", "eigene Bewertung"], erklaerung: "Beschreibung mit Haltung." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 15,
    aufgaben: [
      { typ: "input", frage: "Was bedeutet не зря? (deutsch)", antworten: ["nicht umsonst", "nicht ohne Grund", "zu Recht", "aus gutem Grund"], erklaerung: "зря = umsonst." },
      { typ: "mc", frage: "„von wer weiß wem“", optionen: ["неизве́стно от кого́", "от неизве́стного кого́", "кто зна́ет от"], richtig: 0, erklaerung: "неизве́стно + Fragewort." },
      { typ: "luecken", frage: "„Keine Grußkarten mit Rosen!“", text: "{1} откры́ток с ро́зами!", luecken: [["Ника́ких"]], erklaerung: "ника́кой + Genitiv Mehrzahl bei Verneinung." },
      { typ: "input", satz: "У неё дела́ поважне́е.", frage: "Übersetze ins Deutsche.", antworten: ["Sie hat Wichtigeres zu tun", "Sie hat wichtigere Dinge zu tun", "Sie hat wichtigere Angelegenheiten", "Sie hat Wichtigeres vor"], erklaerung: "по- + Komparativ = etwas …er." }
    ]
  },
  wiederholung: [
    { lektion: "57", typ: "input", frage: "Was antwortet man auf „Ни пу́ха ни пера́!“?", antworten: ["К чёрту", "К чёрту!"], erklaerung: "Feste Antwort." },
    { lektion: "56", typ: "mc", frage: "Welcher Satz ist umgangssprachlich?", optionen: ["Наро́д, вы ви́дели?", "Администра́ция прино́сит извине́ния."], richtig: 0, erklaerung: "Наро́д! = Leute!" },
    { lektion: "29", typ: "input", frage: "Bilde den Komparativ von ва́жный.", antworten: ["важне́е"], erklaerung: "ва́жный → важне́е." }
  ]
});
