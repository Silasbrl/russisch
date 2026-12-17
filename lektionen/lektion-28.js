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
            ["я", "иду́", "хожу́"],
            ["ты", "идёшь", "хо́дишь"],
            ["он, она́", "идёт", "хо́дит"],
            ["мы", "идём", "хо́дим"],
            ["вы", "идёте", "хо́дите"],
            ["они́", "иду́т", "хо́дят"]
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
        { typ: "mc", satz: "Сейча́с я ___ домо́й.", frage: "„Ich gehe gerade nach Hause.“ Was passt?", optionen: ["иду́", "хожу́"], richtig: 0, erklaerung: "Jetzt, eine Richtung: идти́." },
        { typ: "mc", satz: "Ка́ждый день я ___ на рабо́ту.", frage: "„Jeden Tag gehe ich zur Arbeit.“ Was passt?", optionen: ["хожу́", "иду́"], richtig: 0, erklaerung: "Regelmäßig: ходи́ть." },
        { typ: "mc", satz: "Куда́ ты ___ ?", frage: "„Wohin gehst du (gerade)?“ Was passt?", optionen: ["идёшь", "хо́дишь", "хожу́", "иду́т"], richtig: 0, erklaerung: "Jetzt unterwegs: идёшь." },
        { typ: "mc", satz: "Мой сын уже́ ___ .", frage: "„Mein Sohn kann schon laufen.“ Was passt?", optionen: ["хо́дит", "идёт"], richtig: 0, erklaerung: "Fähigkeit, allgemein: ходи́ть." },
        { typ: "mc", satz: "Они́ ___ в парк.", frage: "„Sie gehen (gerade) in den Park.“ Welche Form passt?", optionen: ["иду́т", "идя́т", "идёт", "хо́дит"], richtig: 0, erklaerung: "они́ иду́т." },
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
            ["я", "е́ду", "е́зжу"],
            ["ты", "е́дешь", "е́здишь"],
            ["он, она́", "е́дет", "е́здит"],
            ["мы", "е́дем", "е́здим"],
            ["вы", "е́дете", "е́здите"],
            ["они́", "е́дут", "е́здят"]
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
        { typ: "mc", satz: "Ле́том мы ___ в Ташке́нт.", frage: "„Im Sommer fahren wir nach Taschkent.“ (diese eine Reise) Was passt?", optionen: ["е́дем", "идём"], richtig: 0, erklaerung: "Fahrzeug: е́хать." },
        { typ: "mc", satz: "Ка́ждое ле́то мы ___ в Ташке́нт.", frage: "„Jeden Sommer fahren wir nach Taschkent.“ Was passt?", optionen: ["е́здим", "е́дем"], richtig: 0, erklaerung: "Regelmäßig: е́здить." },
        { typ: "mc", satz: "Я ___ на рабо́ту на маши́не.", frage: "„Ich fahre (immer) mit dem Auto zur Arbeit.“ Welche Form passt?", optionen: ["е́зжу", "е́здю", "е́здит", "е́здишь"], richtig: 0, erklaerung: "я е́зжу – mit ж." },
        { typ: "mc", satz: "Куда́ вы ___ ?", frage: "„Wohin fahren Sie (gerade)?“ (im Taxi) Was passt?", optionen: ["е́дете", "е́здите", "идёте"], richtig: 0, erklaerung: "Jetzt, mit Fahrzeug: е́дете." },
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
            ["Я в шко́ле.", "Я иду́ в шко́лу."],
            ["Я на рабо́те.", "Я иду́ на рабо́ту."],
            ["Я в Москве́.", "Я е́ду в Москву́."],
            ["Я до́ма.", "Я иду́ домо́й."],
            ["Я у врача́.", "Я иду́ к врачу́."]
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
        { typ: "mc", satz: "Я иду́ в ___ .", frage: "„Ich gehe in die Schule.“ Welche Form passt?", optionen: ["шко́лу", "шко́ле", "шко́ла", "шко́лы"], richtig: 0, erklaerung: "Wohin? в + Akkusativ." },
        { typ: "mc", satz: "Мы е́дем на ___ .", frage: "„Wir fahren zum Basar.“ Welche Form passt?", optionen: ["база́р", "база́ре", "база́ра", "база́ру"], richtig: 0, erklaerung: "Wohin? на + Akkusativ (Ding männlich bleibt gleich)." },
        { typ: "mc", satz: "Ве́чером я иду́ к ___ .", frage: "„Am Abend gehe ich zu Oma.“ Welche Form passt?", optionen: ["ба́бушке", "ба́бушку", "ба́бушки", "ба́бушка"], richtig: 0, erklaerung: "к + Dativ." },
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
            ["Вчера́ я ходи́л в парк.", "Ich war gestern im Park (hin und zurück)."],
            ["Ле́том мы е́здили в Ташке́нт.", "Im Sommer waren wir in Taschkent (und sind zurück)."],
            ["Я шёл домо́й и уви́дел Ди́му.", "Ich war auf dem Heimweg und sah Dima."],
            ["Он пошёл в магази́н.", "Er ist in den Laden gegangen (losgegangen, noch weg)."],
            ["Они́ пое́хали на база́р.", "Sie sind zum Basar losgefahren."]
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
        { typ: "mc", satz: "Ле́том мы ___ в Ташке́нт.", frage: "„Im Sommer waren wir in Taschkent.“ (hin und zurück) Was passt?", optionen: ["е́здили", "е́хали", "ходи́ли"], richtig: 0, erklaerung: "Reise hin und zurück: е́здили." },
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
          html: "<p>Das Prinzip ist immer gleich. Mit Vorsilben entstehen daraus viele neue Verben (при-ходи́ть = ankommen, у-ходи́ть = weggehen). Das kommt auf Stufe B1.</p>"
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
