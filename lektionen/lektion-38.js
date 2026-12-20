// Lektion 38 (Modul 3, B1): Aspekte sicher anwenden. Ergänzung ohne Wortblock, Titel und Ziel in index.js.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "38",
  einleitung:
    "<p>Die Grundregeln der Aspekte kennst du aus den Lektionen 25 und 26. Hier kommen die Fälle, in denen auch Fortgeschrittene stolpern: Verneinung, нельзя́ und „war da, ist wieder weg“.</p>",
  abschnitte: [
    {
      titel: "Verneinung: Не звони́! oder Не упади́!",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Fall", "Aspekt", "Beispiel"],
          zeilen: [
            ["Verbot, Rat: Tu das nicht!", "imperfektiv", "Не звони́ ему́! Не покупа́й хлеб, у нас есть."],
            ["Warnung: Pass auf, dass nicht …!", "perfektiv", "Не упади́! (Fall nicht hin!) Не забу́дь ключ!"],
            ["не на́до / не ну́жно + Infinitiv", "imperfektiv", "Не на́до покупа́ть. (Du musst nicht kaufen.)"]
          ]
        }
      ],
      merke: [
        "Не + imperfektiv = Tu das nicht: Не звони́!",
        "Не + perfektiv = Warnung: Не забу́дь! Не упади́!",
        "не на́до + imperfektiv."
      ],
      aufgaben: [
        { typ: "mc", frage: "„Vergiss den Schlüssel nicht!“ (Warnung)", optionen: ["Не забу́дь ключ!", "Не забыва́й ключ!"], richtig: 0, erklaerung: "Warnung: не + perfektiv." },
        { typ: "mc", frage: "„Kauf kein Brot, wir haben welches.“", optionen: ["Не покупа́й хлеб, у нас есть.", "Не купи́ хлеб, у нас есть."], richtig: 0, erklaerung: "Rat, es nicht zu tun: не + imperfektiv." },
        { typ: "input", satz: "Не на́до ___ , я уже́ всё сде́лал.", frage: "„Du musst nicht helfen, ich habe schon alles gemacht.“ (помога́ть / помо́чь)", antworten: ["помога́ть"], erklaerung: "не на́до + imperfektiv." },
        { typ: "input", satz: "Осторо́жно, не ___ !", frage: "„Vorsicht, fall nicht hin!“ (упа́сть)", antworten: ["упади́"], erklaerung: "Warnung: perfektiv упади́." },
        { typ: "input", satz: "Не ___ окно́, мне хо́лодно!", frage: "„Mach das Fenster nicht auf, mir ist kalt!“ (открыва́ть / откры́ть)", antworten: ["открыва́й"], erklaerung: "Verbot: не + imperfektiv." },
        { typ: "input", satz: "Смотри́, не ___ !", frage: "„Pass auf, komm nicht zu spät!“ (опозда́ть)", antworten: ["опозда́й"], erklaerung: "Warnung: не + perfektiv." },
        { typ: "mc", frage: "„Du musst nicht kochen, wir gehen ins Restaurant.“", optionen: ["Не на́до гото́вить, мы идём в рестора́н.", "Не на́до пригото́вить, мы идём в рестора́н."], richtig: 0, erklaerung: "не на́до + imperfektiv." },
        { typ: "input", satz: "Не забу́дь позвони́ть ба́бушке!", frage: "Übersetze ins Deutsche.", antworten: ["Vergiss nicht, Oma anzurufen", "Vergiss nicht, die Oma anzurufen", "Vergiss nicht Oma anzurufen"], erklaerung: "Warnung mit perfektivem забу́дь." }
      ]
    },
    {
      titel: "нельзя́: verboten oder unmöglich?",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Satz", "Bedeutung", "Aspekt"],
          zeilen: [
            ["Здесь нельзя́ <b>кури́ть</b>.", "Hier darf man nicht rauchen.", "imperfektiv = verboten"],
            ["Окно́ нельзя́ <b>откры́ть</b>.", "Das Fenster lässt sich nicht öffnen.", "perfektiv = unmöglich"],
            ["Тебе́ нельзя́ <b>есть</b> сла́дкое.", "Du darfst nichts Süßes essen.", "imperfektiv = verboten"]
          ]
        }
      ],
      merke: [
        "нельзя́ + imperfektiv = darf man nicht.",
        "нельзя́ + perfektiv = geht nicht, ist unmöglich."
      ],
      aufgaben: [
        { typ: "mc", frage: "„Hier darf man nicht parken.“", optionen: ["Здесь нельзя́ ста́вить маши́ну.", "Здесь нельзя́ поста́вить маши́ну."], richtig: 0, erklaerung: "Verbot: imperfektiv. поста́вить hieße „es ist kein Platz“." },
        { typ: "input", satz: "Дверь нельзя́ откры́ть.", frage: "Übersetze ins Deutsche.", antworten: ["Die Tür lässt sich nicht öffnen", "Man kann die Tür nicht öffnen", "Die Tür kann man nicht öffnen", "Die Tür geht nicht auf"], erklaerung: "perfektiv: unmöglich." },
        { typ: "input", satz: "Ба́бушке нельзя́ ___ сла́дкое.", frage: "„Oma darf nichts Süßes essen.“ (есть / съесть)", antworten: ["есть"], erklaerung: "Verbot: imperfektiv есть." },
        { typ: "input", satz: "Э́ту зада́чу нельзя́ ___ .", frage: "„Diese Aufgabe kann man nicht lösen (unmöglich).“ (реша́ть / реши́ть)", antworten: ["реши́ть"], erklaerung: "Unmöglich: perfektiv." },
        { typ: "input", satz: "В музе́е нельзя́ ___ .", frage: "„Im Museum darf man nicht fotografieren.“ (фотографи́ровать / сфотографи́ровать)", antworten: ["фотографи́ровать"], erklaerung: "Verbot: imperfektiv." },
        { typ: "mc", frage: "Здесь нельзя́ пройти́. Was heißt das?", optionen: ["Hier kommt man nicht durch.", "Hier darf man nicht gehen."], richtig: 0, erklaerung: "perfektiv пройти́: unmöglich." },
        { typ: "input", frage: "„Man darf nicht lügen.“ (врать) Schreib es auf Russisch.", antworten: ["Нельзя́ врать"], erklaerung: "Verbot: нельзя́ + imperfektiv." }
      ]
    },
    {
      titel: "Пришёл oder приходи́л? War da, ist wieder weg",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Imperfektiv in der Vergangenheit kann bedeuten: Es ist passiert, aber das Ergebnis ist <strong>wieder rückgängig</strong>. Perfektiv heißt: Das Ergebnis besteht noch.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["imperfektiv (wieder weg)", "perfektiv (Ergebnis besteht)"],
          zeilen: [
            ["Ко мне приходи́л брат. (Er war da, ist wieder gegangen.)", "Ко мне пришёл брат. (Er ist jetzt da.)"],
            ["Ты открыва́л окно́? (Es ist jetzt wieder zu.)", "Ты откры́л окно́? (Es ist jetzt offen.)"],
            ["Я брал твою́ кни́гу. (habe sie zurückgegeben)", "Я взял твою́ кни́гу. (habe sie noch)"]
          ]
        }
      ],
      merke: [
        "imperfektiv: Es war so, ist aber wieder vorbei: Брат приходи́л.",
        "perfektiv: Das Ergebnis besteht: Брат пришёл (er ist hier)."
      ],
      aufgaben: [
        { typ: "mc", frage: "Der Onkel war gestern zu Besuch und ist wieder gefahren. Was sagst du?", optionen: ["Вчера́ к нам приезжа́л дя́дя.", "Вчера́ к нам прие́хал дя́дя."], richtig: 0, erklaerung: "Er ist wieder weg: imperfektiv приезжа́л." },
        { typ: "mc", frage: "Im Zimmer ist es kalt, das Fenster steht offen. Du fragst:", optionen: ["Кто откры́л окно́?", "Кто открыва́л окно́?"], richtig: 0, erklaerung: "Das Fenster ist noch offen: perfektiv." },
        { typ: "input", satz: "Я брал твою́ кни́гу.", frage: "Übersetze ins Deutsche (du hast sie zurückgegeben).", antworten: ["Ich hatte dein Buch", "Ich habe mir dein Buch geliehen", "Ich hatte mir dein Buch geliehen", "Ich habe dein Buch genommen"], erklaerung: "imperfektiv: Ergebnis rückgängig, das Buch ist zurück." },
        { typ: "input", satz: "Смотри́, к нам ___ ба́бушка!", frage: "„Schau, Oma ist (zu uns) gekommen!“ (sie ist jetzt da)", antworten: ["пришла́"], erklaerung: "Sie ist jetzt hier: perfektiv пришла́." },
        { typ: "mc", frage: "Die Schwester ist gerade angekommen und sitzt im Wohnzimmer.", optionen: ["Сестра́ прие́хала.", "Сестра́ приезжа́ла."], richtig: 0, erklaerung: "Sie ist noch da: perfektiv." },
        { typ: "input", satz: "Ле́том к нам ___ тётя, но уже́ уе́хала.", frage: "„Im Sommer war die Tante bei uns, ist aber schon abgereist.“ (приезжа́ть / прие́хать)", antworten: ["приезжа́ла"], erklaerung: "Sie ist wieder weg: imperfektiv." },
        { typ: "input", satz: "Кто-то ___ окно́? Сейча́с оно́ закры́то, но в ко́мнате хо́лодно.", frage: "„Hat jemand das Fenster aufgemacht? Jetzt ist es zu, aber …“ (открыва́ть / откры́ть)", antworten: ["открыва́л"], erklaerung: "Das Fenster ist wieder zu: imperfektiv." },
        { typ: "input", satz: "Ты взял мои́ ключи́?", frage: "Übersetze ins Deutsche (die Schlüssel sind noch weg).", antworten: ["Hast du meine Schlüssel genommen", "Hast du meine Schlüssel mitgenommen"], erklaerung: "perfektiv: Ergebnis besteht." }
      ]
    },
    {
      titel: "Frei schreiben",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Hier schreibst du eigene Sätze. Die App kann sie nicht prüfen: Vergleiche mit der Musterantwort und entscheide selbst, ob deine Antwort passt. Andere Wörter sind erlaubt, solange Fälle und Formen stimmen.</p>"
        }
      ],
      aufgaben: [
        { typ: "frei", frage: "Dein kleiner Cousin will allein auf die Straße. Verbiete es und warne ihn. 2 Sätze.", muster: ["Не выходи́ на у́лицу оди́н! Осторо́жно, не упади́!"], pruefliste: ["Verbot: не + imperfektiv", "Warnung: не + perfektiv"], erklaerung: "Verbot imperfektiv, Warnung perfektiv." },
        { typ: "frei", frage: "Erinnere deinen Vater an zwei Dinge: die Schlüssel und das Brot.", muster: ["Па́па, не забу́дь ключи́! И не забу́дь купи́ть хлеб."], pruefliste: ["Warnung: не забу́дь (perfektiv)"], erklaerung: "не забу́дь ist eine Warnung, also perfektiv." },
        { typ: "frei", frage: "Was darf man bei euch zu Hause nicht, und was ist unmöglich? 2 Sätze mit нельзя́.", muster: ["У нас до́ма нельзя́ кури́ть. А окно́ на ку́хне нельзя́ откры́ть, оно́ слома́лось."], pruefliste: ["нельзя́ + imperfektiv = verboten", "нельзя́ + perfektiv = unmöglich"], erklaerung: "Der Aspekt entscheidet über die Bedeutung von нельзя́." },
        { typ: "frei", frage: "Erzähl: Gestern war Besuch da (ist wieder weg), heute ist Oma gekommen (sie ist noch da).", muster: ["Вчера́ к нам приезжа́ли го́сти, а сего́дня прие́хала ба́бушка."], pruefliste: ["wieder weg: imperfektiv", "noch da: perfektiv"], erklaerung: "приезжа́ли = waren da, прие́хала = ist jetzt da." }
      ]
    },
    {
      titel: "Lesetext: Besuch aus Samarkand",
      erklaerung: [
        {
          typ: "lesetext",
          titel: "Дя́дя из Самарка́нда",
          saetze: [
            ["В суббо́ту к нам приезжа́л дя́дя из Самарка́нда.", "Am Samstag war der Onkel aus Samarkand bei uns zu Besuch."],
            ["Ма́ма сказа́ла мне: «Не забу́дь купи́ть хлеб!»", "Mama sagte mir: „Vergiss nicht, Brot zu kaufen!“"],
            ["А па́пе она́ сказа́ла: «Не покупа́й вино́, у нас есть».", "Und zu Papa sagte sie: „Kauf keinen Wein, wir haben welchen.“"],
            ["Дя́дя привёз нам фру́кты и большо́й пода́рок.", "Der Onkel hat uns Obst und ein großes Geschenk mitgebracht."],
            ["Пода́рок нельзя́ бы́ло откры́ть: ко́робка была́ закле́ена.", "Das Geschenk ließ sich nicht öffnen: der Karton war zugeklebt."],
            ["Мы весь ве́чер разгова́ривали и смея́лись.", "Wir haben uns den ganzen Abend unterhalten und gelacht."],
            ["В воскресе́нье дя́дя уе́хал, но обеща́л ско́ро прие́хать сно́ва.", "Am Sonntag ist der Onkel abgereist, hat aber versprochen, bald wiederzukommen."]
          ],
          woerter: {"приезжа́л": "war zu Besuch (ist wieder weg)", "привёз": "hat mitgebracht (mit dem Auto)", "ко́робка": "Karton, Schachtel", "закле́ена": "zugeklebt", "разгова́ривали": "haben uns unterhalten", "смея́лись": "haben gelacht", "сно́ва": "wieder"}
        }
      ],
      merke: ["приезжа́л = war da, ist wieder weg; Не забу́дь = Warnung; Не покупа́й = Rat; нельзя́ откры́ть = unmöglich."],
      aufgaben: [
        { typ: "mc", frage: "Ist der Onkel noch zu Besuch?", optionen: ["Nein, er ist wieder abgereist.", "Ja, er ist noch da."], richtig: 0, erklaerung: "приезжа́л (imperfektiv): war da, ist wieder weg." },
        { typ: "mc", frage: "Warum steht im Text Не покупа́й, aber Не забу́дь?", optionen: ["Rat oder Verbot imperfektiv, Warnung perfektiv", "Beides ist Zukunft", "Mama spricht mit zwei Personen"], richtig: 0, erklaerung: "не + imperfektiv = tu das nicht, не + perfektiv = pass auf, dass nicht." },
        { typ: "input", satz: "Пода́рок нельзя́ бы́ло ___ .", frage: "Ergänze aus dem Text.", antworten: ["откры́ть"], erklaerung: "нельзя́ + perfektiv = unmöglich." },
        { typ: "input", frage: "Was hat der Onkel mitgebracht? (deutsch)", antworten: ["Obst und ein großes Geschenk", "Obst und ein Geschenk", "Früchte und ein großes Geschenk", "Früchte und ein Geschenk"], erklaerung: "фру́кты и большо́й пода́рок." },
        { typ: "input", satz: "Мы весь ве́чер разгова́ривали.", frage: "Übersetze ins Deutsche.", antworten: ["Wir haben uns den ganzen Abend unterhalten", "Wir haben den ganzen Abend geredet", "Wir unterhielten uns den ganzen Abend", "Wir redeten den ganzen Abend"], erklaerung: "Dauer: imperfektiv." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 15,
    aufgaben: [
      { typ: "luecken", frage: "„Ruf ihn nicht an! Und vergiss das Brot nicht!“", text: "Не {1} ему́! И не {2} хлеб!", luecken: [["звони́"], ["забу́дь"]], erklaerung: "Verbot: imperfektiv, Warnung: perfektiv." },
      { typ: "luecken", frage: "„Hier darf man nicht parken, und diese Tür lässt sich nicht öffnen.“", text: "Здесь нельзя́ {1} маши́ну, а э́ту дверь нельзя́ {2}.", luecken: [["ста́вить"], ["откры́ть"]], erklaerung: "Verbot: imperfektiv, unmöglich: perfektiv." },
      { typ: "input", satz: "Не на́до ___ хлеб, я уже́ купи́л.", frage: "„Du musst kein Brot kaufen, ich habe schon welches gekauft.“ (покупа́ть / купи́ть)", antworten: ["покупа́ть"], erklaerung: "не на́до + imperfektiv." },
      { typ: "mc", frage: "Warnung: „Verlier das Geld nicht!“", optionen: ["Не потеря́й де́ньги!", "Не теря́й де́ньги!"], richtig: 0, erklaerung: "Warnung: не + perfektiv." },
      { typ: "input", satz: "Ко мне ___ друг, но он уже́ ушёл.", frage: "„Ein Freund war bei mir, ist aber schon gegangen.“ (приходи́ть / прийти́)", antworten: ["приходи́л"], erklaerung: "Wieder weg: imperfektiv." },
      { typ: "input", satz: "Не ___ ! Э́то секре́т.", frage: "„Erzähl es nicht! Das ist ein Geheimnis.“ (расска́зывать / рассказа́ть)", antworten: ["расска́зывай"], erklaerung: "Verbot: imperfektiv." },
      { typ: "raster", frage: "Welcher Aspekt nach нельзя́?", kopf: ["Bedeutung", "Aspekt"], zeilen: [["darf man nicht", ["imperfektiv"]], ["geht nicht, unmöglich", ["perfektiv"]]], erklaerung: "нельзя́ + imperfektiv = Verbot, + perfektiv = unmöglich." }
    ]
  },
  wiederholung: [
    { lektion: "26", typ: "mc", frage: "„Morgen werde ich den Brief schreiben (fertig).“", optionen: ["За́втра я напишу́ письмо́.", "За́втра я бу́ду написа́ть письмо́."], richtig: 0, erklaerung: "Nie бу́ду + perfektiv." },
    { lektion: "27", typ: "mc", frage: "Einladung: „Setzen Sie sich!“", optionen: ["Сади́тесь!", "Ся́дьте!"], richtig: 0, erklaerung: "Einladung: imperfektiv." },
    { lektion: "22", typ: "input", satz: "Здесь ___ кури́ть.", frage: "„Hier darf man nicht rauchen.“", antworten: ["нельзя́"], erklaerung: "нельзя́ = darf man nicht." }
  ]
});
