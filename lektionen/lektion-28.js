// Lektion 28: Bewegungsverben. Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 34 (идти́, ходи́ть, е́хать, е́здить, бежа́ть, бе́гать, лета́ть, носи́ть, бли́зко …) und früher.
// Neu eingeführt: куда́ + в/на + Akkusativ, домо́й, шёл/шла/шли, е́хал, Vergangenheit ходи́л = war (hin und zurück).
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "28",
  einleitung:
    "<p>Für „gehen“ und „fahren“ hat das Russische je <strong>zwei Verben</strong>. Das eine beschreibt eine Bewegung <strong>in eine Richtung, jetzt</strong>, " +
    "das andere Bewegung <strong>hin und her</strong>, regelmäßig oder allgemein. Außerdem trennt Russisch streng: zu Fuß (идти́) oder mit einem Fahrzeug (е́хать).</p>",
  abschnitte: [
    {
      titel: "идти́ und ходи́ть: zu Fuß",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["", "идти́ (eine Richtung, jetzt)", "ходи́ть (hin und her, oft)"],
          zeilen: [
            ["я", "ид<b>у́</b>", "хож<b>у́</b>"],
            ["ты", "ид<b>ёшь</b>", "хо́д<b>ишь</b>"],
            ["он, она́", "ид<b>ёт</b>", "хо́д<b>ит</b>"],
            ["мы", "ид<b>ём</b>", "хо́д<b>им</b>"],
            ["вы", "ид<b>ёте</b>", "хо́д<b>ите</b>"],
            ["они́", "ид<b>у́т</b>", "хо́д<b>ят</b>"]
          ]
        },
        {
          typ: "tabelle",
          titel: "Wann welches?",
          kopf: ["идти́", "ходи́ть"],
          zeilen: [
            ["Я иду́ домо́й. (Ich bin auf dem Heimweg.)", "Я ча́сто хожу́ в парк. (regelmäßig)"],
            ["Куда́ ты идёшь? (gerade jetzt)", "Ребёнок уже́ хо́дит. (kann laufen)"],
            ["Сейча́с мы идём в магази́н.", "Ка́ждый день я хожу́ на рабо́ту."]
          ]
        }
      ],
      merke: [
        "идти́ (иду́, идёшь): eine Richtung, jetzt unterwegs.",
        "ходи́ть (хожу́, хо́дишь): regelmäßig, hin und zurück, allgemein.",
        "Signal: сейча́с → идти́; ча́сто, ка́ждый день → ходи́ть."
      ],
      links: [{ typ: "detail", ziel: "bewegung", text: "Ausführlich erklärt: alle Bewegungspaare" }],
      aufgaben: [
        { typ: "input", satz: "Сейча́с я ___ домо́й.", frage: "„Ich gehe gerade nach Hause.“ Setze идти́ oder ходи́ть in der richtigen Form ein.", antworten: ["иду́"], erklaerung: "Jetzt, eine Richtung: идти́ → я иду́." },
        { typ: "input", satz: "Ка́ждый день я ___ на рабо́ту.", frage: "„Jeden Tag gehe ich zur Arbeit.“ Setze идти́ oder ходи́ть in der richtigen Form ein.", antworten: ["хожу́"], erklaerung: "Regelmäßig: ходи́ть → я хожу́." },
        { typ: "input", satz: "Куда́ ты ___ ?", frage: "„Wohin gehst du (gerade)?“ Setze идти́ oder ходи́ть in der richtigen Form ein.", antworten: ["идёшь"], erklaerung: "Jetzt unterwegs: ты идёшь." },
        { typ: "mc", satz: "Мой сын уже́ ___ .", frage: "„Mein Sohn kann schon laufen.“ Was passt?", optionen: ["хо́дит", "идёт"], richtig: 0, erklaerung: "Fähigkeit, allgemein: ходи́ть." },
        { typ: "raster", frage: "Ergänze die Formen von идти́ und ходи́ть.", kopf: ["", "идти́", "ходи́ть"], zeilen: [["ты", "идёшь", ["хо́дишь"]], ["мы", ["идём"], ["хо́дим"]], ["они́", ["иду́т"], ["хо́дят"]]], erklaerung: "идти́ geht wie ein е-Verb (иду́т), ходи́ть wie ein и-Verb (хо́дят)." },
        { typ: "input", satz: "Мы ча́сто хо́дим в парк.", frage: "Übersetze ins Deutsche.", antworten: ["Wir gehen oft in den Park", "Wir gehen oft in den Park spazieren"], erklaerung: "ча́сто → ходи́ть." },
        { typ: "reihenfolge", frage: "Bilde: „Ich gehe jetzt in den Laden.“", teile: ["Сейча́с", "я", "иду́", "в", "магази́н."], erklaerung: "Jetzt, eine Richtung: иду́." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz mit „gehen“ passt nicht zum Signalwort?", optionen: ["Ка́ждый день я иду́ в шко́лу.", "Ка́ждый день я хожу́ в шко́лу.", "Сейча́с я иду́ в шко́лу.", "Я ча́сто хожу́ в парк."], richtig: 0, erklaerung: "ка́ждый день = regelmäßig: хожу́." }
      ]
    },
    {
      titel: "е́хать und е́здить: mit dem Fahrzeug",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["", "е́хать (eine Richtung, jetzt)", "е́здить (hin und her, oft)"],
          zeilen: [
            ["я", "е́д<b>у</b>", "е́зж<b>у</b>"],
            ["ты", "е́д<b>ешь</b>", "е́зд<b>ишь</b>"],
            ["он, она́", "е́д<b>ет</b>", "е́зд<b>ит</b>"],
            ["мы", "е́д<b>ем</b>", "е́зд<b>им</b>"],
            ["вы", "е́д<b>ете</b>", "е́зд<b>ите</b>"],
            ["они́", "е́д<b>ут</b>", "е́зд<b>ят</b>"]
          ]
        },
        {
          typ: "text",
          html: "<p>Sobald ein Fahrzeug im Spiel ist (Auto, Bus, Zug), heißt es е́хать / е́здить, auch wenn man im Deutschen „gehen“ sagen könnte. " +
            "Für Städte und Länder fast immer: <strong>Мы е́дем в Ташке́нт.</strong> Achte auf die я-Form <strong>е́зжу</strong> (mit жж-Laut).</p>" +
            "<p>Weitere Paare: бежа́ть / бе́гать (rennen), лета́ть (fliegen, hin und her). Я бе́гаю ка́ждое у́тро = Ich jogge jeden Morgen.</p>"
        }
      ],
      merke: [
        "е́хать (е́ду, е́дешь): jetzt, eine Richtung, mit Fahrzeug.",
        "е́здить (е́зжу, е́здишь): regelmäßig, hin und zurück.",
        "In andere Städte: fast immer е́хать / е́здить (mit dem Flugzeug: лете́ть)."
      ],
      aufgaben: [
        { typ: "input", satz: "Ле́том мы ___ в Ташке́нт.", frage: "„Im Sommer fahren wir nach Taschkent.“ (diese eine Reise) Setze е́хать oder е́здить in der richtigen Form ein.", antworten: ["е́дем"], erklaerung: "Fahrzeug, eine Reise in eine Richtung: мы е́дем." },
        { typ: "input", satz: "Ка́ждое ле́то мы ___ в Ташке́нт.", frage: "„Jeden Sommer fahren wir nach Taschkent.“ Setze е́хать oder е́здить in der richtigen Form ein.", antworten: ["е́здим"], erklaerung: "Regelmäßig: е́здить → мы е́здим." },
        { typ: "input", satz: "Я ___ на рабо́ту на маши́не.", frage: "„Ich fahre (immer) mit dem Auto zur Arbeit.“ Schreibe е́здить in der richtigen Form.", antworten: ["е́зжу"], erklaerung: "я е́зжу – mit ж statt д." },
        { typ: "raster", frage: "Ergänze die Formen von е́хать und е́здить.", kopf: ["", "е́хать", "е́здить"], zeilen: [["ты", "е́дешь", ["е́здишь"]], ["вы", ["е́дете"], ["е́здите"]], ["они́", ["е́дут"], ["е́здят"]]], erklaerung: "е́хать: е́д- + е-Endungen (е́дут). е́здить: и-Verb (е́здят)." },
        { typ: "mc", satz: "Я ___ ка́ждое у́тро.", frage: "„Ich jogge jeden Morgen.“ Was passt?", optionen: ["бе́гаю", "бегу́"], richtig: 0, erklaerung: "Regelmäßig: бе́гать." },
        { typ: "input", satz: "Ты ча́сто е́здишь в Москву́?", frage: "Übersetze ins Deutsche.", antworten: ["Fährst du oft nach Moskau"], erklaerung: "е́здить: regelmäßig." },
        { typ: "reihenfolge", frage: "Bilde: „Wir fahren jetzt nach Hause.“", teile: ["Сейча́с", "мы", "е́дем", "домо́й."], erklaerung: "е́хать, eine Richtung." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz über eine Reise nach Moskau ist falsch?", optionen: ["За́втра я иду́ в Москву́.", "За́втра я е́ду в Москву́.", "Я ча́сто е́зжу в Москву́.", "Мы е́дем в Москву́."], richtig: 0, erklaerung: "In eine andere Stadt fährt man: е́ду." }
      ]
    },
    {
      titel: "Wohin? куда́",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Где? (wo) – Präpositiv", "Куда́? (wohin) – Akkusativ"],
          zeilen: [
            ["Я в шко́л<b>е</b>.", "Я иду́ в шко́л<b>у</b>."],
            ["Я на рабо́т<b>е</b>.", "Я иду́ на рабо́т<b>у</b>."],
            ["Я в Москв<b>е́</b>.", "Я е́ду в Москв<b>у́</b>."],
            ["Я до́м<b>а</b>.", "Я иду́ дом<b>о́й</b>."],
            ["Я у врач<b>а́</b>. (у + Genitiv)", "Я иду́ к врач<b>у́</b>. (к + Dativ)"]
          ]
        },
        {
          typ: "text",
          html: "<p>Bei Bewegung fragt man <strong>Куда́?</strong> (wohin?), und nach в / на steht der <strong>Akkusativ</strong>. " +
            "Zu Personen: <strong>к</strong> + Dativ (к ба́бушке). Nach Hause: <strong>домо́й</strong>.</p>"
        }
      ],
      merke: [
        "Где? в шко́ле (Präpositiv). Куда́? в шко́лу (Akkusativ).",
        "zu einer Person: к + Dativ.",
        "до́ма = zu Hause, домо́й = nach Hause."
      ],
      aufgaben: [
        { typ: "input", satz: "Я иду́ в ___ .", frage: "„Ich gehe in die Schule.“ Schreibe шко́ла in der richtigen Form.", antworten: ["шко́лу"], erklaerung: "Wohin? в + Akkusativ: шко́ла → шко́лу." },
        { typ: "mc", satz: "Мы е́дем на ___ .", frage: "„Wir fahren zum Basar.“ Welche Form passt?", optionen: ["база́р", "база́ре", "база́ра", "база́ру"], richtig: 0, erklaerung: "Wohin? на + Akkusativ (Ding männlich bleibt gleich)." },
        { typ: "input", satz: "Ве́чером я иду́ к ___ .", frage: "„Am Abend gehe ich zu Oma.“ Schreibe ба́бушка in der richtigen Form.", antworten: ["ба́бушке"], erklaerung: "к + Dativ: ба́бушка → ба́бушке." },
        { typ: "mc", satz: "Я иду́ ___ .", frage: "„Ich gehe nach Hause.“ Was passt?", optionen: ["домо́й", "до́ма", "в до́ме"], richtig: 0, erklaerung: "nach Hause = домо́й." },
        { typ: "mc", frage: "Welche Frage passt zu „Я е́ду в Москву́“?", optionen: ["Куда́ ты е́дешь?", "Где ты е́дешь?", "Отку́да ты е́дешь?"], richtig: 0, erklaerung: "Richtung: куда́." },
        { typ: "input", satz: "Я иду́ к врачу́.", frage: "Übersetze ins Deutsche.", antworten: ["Ich gehe zum Arzt", "Ich gehe zur Ärztin"], erklaerung: "к + Dativ." },
        { typ: "reihenfolge", frage: "Bilde: „Wohin fährst du?“", teile: ["Куда́", "ты", "е́дешь?"], erklaerung: "куда́ = wohin." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz mit Richtung ist falsch?", optionen: ["Я иду́ в шко́ле.", "Я иду́ в шко́лу.", "Я в шко́ле.", "Я иду́ домо́й."], richtig: 0, erklaerung: "Richtung: в + Akkusativ, в шко́лу." }
      ]
    },
    {
      titel: "In der Vergangenheit",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Bedeutung"],
          zeilen: [
            ["Вчера́ я <b>ходи́л</b> в парк.", "Ich war gestern im Park (hin und zurück)."],
            ["Ле́том мы <b>е́здили</b> в Ташке́нт.", "Im Sommer waren wir in Taschkent (und sind zurück)."],
            ["Я <b>шёл</b> домо́й и уви́дел Ди́му.", "Ich war auf dem Heimweg und sah Dima."],
            ["Он <b>пошёл</b> в магази́н.", "Er ist in den Laden gegangen (losgegangen, noch weg)."],
            ["Они́ <b>пое́хали</b> на база́р.", "Sie sind zum Basar losgefahren."]
          ]
        },
        {
          typ: "text",
          html: "<p><strong>ходи́л / е́здил</strong> heißt in der Vergangenheit oft „war dort“: Я ходи́л в парк = Я был в па́рке. " +
            "<strong>шёл / шла / шли</strong> (von идти́) und <strong>е́хал</strong> beschreiben, dass man gerade unterwegs war. " +
            "<strong>пошёл / пое́хал</strong> (perfektiv, mit по-) heißt „ist losgegangen / losgefahren“.</p>"
        }
      ],
      merke: [
        "ходи́л / е́здил = war dort (hin und zurück).",
        "шёл, шла, шли / е́хал = war unterwegs.",
        "пошёл / пое́хал = ist losgegangen / losgefahren."
      ],
      aufgaben: [
        { typ: "mc", satz: "Вчера́ я ___ в парк.", frage: "„Gestern war ich im Park.“ Was passt?", optionen: ["ходи́л", "шёл", "иду́"], richtig: 0, erklaerung: "Hin und zurück: ходи́л." },
        { typ: "mc", satz: "Когда́ я ___ домо́й, я уви́дел Ди́му.", frage: "„Als ich nach Hause ging, sah ich Dima.“ Was passt?", optionen: ["шёл", "ходи́л", "пошёл"], richtig: 0, erklaerung: "Unterwegs, Hintergrund: шёл." },
        { typ: "mc", satz: "Ма́ма ___ в магази́н.", frage: "„Mama ist in den Laden gegangen (und noch nicht zurück).“ Was passt?", optionen: ["пошла́", "ходи́ла", "шла"], richtig: 0, erklaerung: "Losgegangen: пошла́." },
        { typ: "input", satz: "Ле́том мы ___ в Ташке́нт.", frage: "„Im Sommer waren wir in Taschkent.“ (hin und zurück) Setze е́хать oder е́здить in der Vergangenheit ein.", antworten: ["е́здили"], erklaerung: "Reise hin und zurück: е́здить → мы е́здили." },
        { typ: "input", satz: "Он пое́хал на рабо́ту.", frage: "Übersetze ins Deutsche.", antworten: ["Er ist zur Arbeit gefahren", "Er fuhr zur Arbeit", "Er ist zur Arbeit losgefahren"], erklaerung: "пое́хал = losgefahren." },
        { typ: "reihenfolge", frage: "Bilde: „Gestern war ich beim Arzt.“ (hingegangen und zurück)", teile: ["Вчера́", "я", "ходи́л", "к", "врачу́."], erklaerung: "ходи́л = war dort." }
      ]
    }
  ],
  details: {
    bewegung: {
      titel: "Alle Bewegungspaare",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["eine Richtung", "hin und her", "Bedeutung"],
          zeilen: [
            ["идти́", "ходи́ть", "gehen"],
            ["е́хать", "е́здить", "fahren"],
            ["бежа́ть", "бе́гать", "rennen"],
            ["лете́ть", "лета́ть", "fliegen"],
            ["нести́", "носи́ть", "tragen"]
          ]
        },
        {
          typ: "text",
          html: "<p>Das Prinzip ist immer gleich. Mit Vorsilben entstehen daraus viele neue Verben (при-ходи́ть = ankommen, у-ходи́ть = weggehen). Das kommt in Lektion 28b · Bewegungsverben II.</p>"
        }
      ],
      merke: ["Ein Paar für jede Art der Bewegung: eine Richtung gegen hin und her."]
    }
  },
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Welcher Satz ist richtig?", optionen: ["Сейча́с я е́ду на рабо́ту, но обы́чно я хожу́ пешко́м.", "Сейча́с я е́зжу на рабо́ту, но обы́чно я иду́.", "Сейча́с я хожу́ на рабо́ту, но обы́чно я е́ду."], richtig: 0, erklaerung: "Jetzt: е́ду. Normalerweise: хожу́. пешко́м = zu Fuß (neu)." },
      { typ: "input", satz: "Куда́ ты идёшь?", frage: "Übersetze ins Deutsche.", antworten: ["Wohin gehst du", "Wo gehst du hin"], erklaerung: "Jetzt unterwegs: идёшь." }
    ]
  },
  wiederholung: [
    { lektion: "27", typ: "mc", wort: "писа́ть", frage: "Wie lautet der Imperativ für ты?", optionen: ["пиши́", "писа́й", "пиш", "писа́"], richtig: 0, erklaerung: "они́ пи́шут → пиш- + и." },
    { lektion: "27", typ: "mc", satz: "Не ___ ! Э́то до́рого.", frage: "„Kauf das nicht! Das ist teuer.“ Was passt?", optionen: ["покупа́й", "купи́"], richtig: 0, erklaerung: "Mit не: imperfektiv." },
    { lektion: "26", typ: "mc", satz: "Когда́ я чита́л, ___ брат.", frage: "„Als ich las, rief mein Bruder an.“ Welche Form passt?", optionen: ["позвони́л", "звони́л"], richtig: 0, erklaerung: "Ein Ereignis unterbricht: perfektiv." },
    { lektion: "17", typ: "mc", satz: "Я живу́ в ___ .", frage: "„Ich wohne in Moskau.“ Welche Form passt?", optionen: ["Москве́", "Москву́", "Москвы́", "Москва́"], richtig: 0, erklaerung: "Wo? в + Präpositiv: Москве́." }
  ]
});
