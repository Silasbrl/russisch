// Lektion 32: Präpositionen im Überblick. Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 39 (че́рез, к, по, холоди́льник, лес, река́, Интерне́т, полови́на, компью́тер, де́рево …) und früher.
// Neu eingeführt: с + Genitiv (von … her), от + Genitiv (von einer Person), по + Dativ (entlang, per, regelmäßig), на + Akkusativ (für eine Zeit).
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "32",
  einleitung:
    "<p>Viele Präpositionen kennst du einzeln. Hier ordnen wir sie: für <strong>Orte</strong> (wo, wohin, woher), für die <strong>Zeit</strong> und für das vielseitige <strong>по</strong>. " +
    "Bei jeder Präposition gehört der Fall dazu: Lerne sie immer als Paar, also nicht „в“, sondern „в + Präpositiv (wo)“.</p>",
  abschnitte: [
    {
      titel: "Wo, wohin, woher?",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Где? (wo)", "Куда́? (wohin)", "Отку́да? (woher)"],
          zeilen: [
            ["в шко́ле", "в шко́лу", "из шко́лы"],
            ["на рабо́те", "на рабо́ту", "с рабо́ты"],
            ["у врача́", "к врачу́", "от врача́"],
            ["до́ма", "домо́й", "из до́ма"]
          ]
        },
        {
          typ: "text",
          html: "<p>Die drei Fragen bilden feste Paare: <strong>в → из</strong>, <strong>на → с</strong>, <strong>у / к → от</strong>. " +
            "Woher steht immer mit <strong>Genitiv</strong>. Wo steht mit Präpositiv (в, на), wohin mit Akkusativ (в, на) oder Dativ (к).</p>" +
            "<p>Beispiel: Я иду́ на рабо́ту. – Я на рабо́те. – Я иду́ с рабо́ты.</p>"
        }
      ],
      merke: [
        "в шко́ле – в шко́лу – из шко́лы.",
        "на рабо́те – на рабо́ту – с рабо́ты.",
        "у врача́ – к врачу́ – от врача́."
      ],
      links: [{ typ: "detail", ziel: "praepfall", text: "Ausführlich erklärt: alle Präpositionen nach Fall" }],
      aufgaben: [
        { typ: "mc", satz: "Па́па идёт с ___ .", frage: "„Papa kommt von der Arbeit.“ Welche Form passt?", optionen: ["рабо́ты", "рабо́ту", "рабо́те", "рабо́той"], richtig: 0, erklaerung: "на рабо́ту → с рабо́ты (Genitiv)." },
        { typ: "mc", satz: "Де́ти иду́т ___ шко́лы.", frage: "„Die Kinder kommen aus der Schule.“ Was passt?", optionen: ["из", "с", "от"], richtig: 0, erklaerung: "в шко́лу → из шко́лы." },
        { typ: "mc", satz: "Я иду́ ___ врача́.", frage: "„Ich komme vom Arzt.“ Was passt?", optionen: ["от", "из", "с"], richtig: 0, erklaerung: "Personen: от + Genitiv." },
        { typ: "mc", satz: "Мы е́дем на ___ .", frage: "„Wir fahren an den Fluss.“ Welche Form passt?", optionen: ["ре́ку", "реке́", "реки́", "река́"], richtig: 0, erklaerung: "Wohin? на + Akkusativ: на ре́ку." },
        { typ: "mc", satz: "Мы гуля́ли в ___ .", frage: "„Wir sind im Wald spazieren gegangen.“ Welche Form passt?", optionen: ["лесу́", "лес", "ле́са", "ле́се"], richtig: 0, erklaerung: "Wo? в + Präpositiv. лес hat die Sonderform в лесу́ (wie в саду́)." },
        { typ: "input", satz: "Я иду́ с рабо́ты.", frage: "Übersetze ins Deutsche.", antworten: ["Ich komme von der Arbeit", "Ich gehe von der Arbeit nach Hause", "Ich komme gerade von der Arbeit"], erklaerung: "с + Genitiv = von … her." },
        { typ: "reihenfolge", frage: "Bilde: „Dima kommt aus Moskau.“ (gerade unterwegs)", teile: ["Ди́ма", "е́дет", "из", "Москвы́."], erklaerung: "из + Genitiv, mit Fahrzeug: е́дет." },
        { typ: "mc", frage: "Fehler finden: Welches Präpositionspaar passt nicht zusammen?", optionen: ["на рабо́ту – из рабо́ты", "в шко́лу – из шко́лы", "на рабо́ту – с рабо́ты", "к врачу́ – от врача́"], richtig: 0, erklaerung: "на gehört zu с: с рабо́ты." }
      ]
    },
    {
      titel: "Zeitangaben",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Präposition", "Beispiel", "Deutsch"],
          zeilen: [
            ["в + Akkusativ", "в пя́тницу, в три часа́", "am Freitag, um drei"],
            ["че́рез + Akkusativ", "че́рез неде́лю", "in einer Woche"],
            ["на + Akkusativ", "на неде́лю", "für eine Woche"],
            ["до / по́сле + Genitiv", "до обе́да, по́сле рабо́ты", "vor dem Mittagessen, nach der Arbeit"],
            ["в + Präpositiv", "в ма́е, в про́шлом году́", "im Mai, letztes Jahr"],
            ["по + Dativ (Mz)", "по понеде́льникам", "montags (jeden Montag)"]
          ]
        },
        {
          typ: "text",
          html: "<p>Achtung bei <strong>че́рез</strong> und <strong>на</strong>: Я прие́ду че́рез неде́лю (in einer Woche, ab jetzt), Я прие́ду на неде́лю (für eine Woche, so lange bleibe ich). " +
            "<strong>по понеде́льникам</strong> heißt „immer montags“.</p>"
        }
      ],
      merke: [
        "че́рез неде́лю = in einer Woche, на неде́лю = für eine Woche.",
        "до / по́сле + Genitiv.",
        "по понеде́льникам = montags."
      ],
      aufgaben: [
        { typ: "mc", satz: "Мы е́дем в Ташке́нт ___ две неде́ли.", frage: "„Wir fahren für zwei Wochen nach Taschkent.“ Was passt?", optionen: ["на", "че́рез", "в"], richtig: 0, erklaerung: "Dauer des Aufenthalts: на." },
        { typ: "mc", satz: "Я позвоню́ ___ час.", frage: "„Ich rufe in einer Stunde an.“ Was passt?", optionen: ["че́рез", "на", "до"], richtig: 0, erklaerung: "in (ab jetzt): че́рез." },
        { typ: "mc", satz: "По́сле ___ я отдыха́ю.", frage: "„Nach der Arbeit ruhe ich mich aus.“ Welche Form passt?", optionen: ["рабо́ты", "рабо́ту", "рабо́те", "рабо́та"], richtig: 0, erklaerung: "по́сле + Genitiv." },
        { typ: "mc", satz: "По ___ я хожу́ в бассе́йн.", frage: "„Mittwochs gehe ich ins Schwimmbad.“ Welche Form passt?", optionen: ["сре́дам", "сре́ду", "среде́", "сре́дах"], richtig: 0, erklaerung: "по + Dativ Mehrzahl: по сре́дам. бассе́йн = Schwimmbad (neu)." },
        { typ: "mc", satz: "Мы бы́ли там в ___ году́.", frage: "„Wir waren letztes Jahr dort.“ Welche Form passt?", optionen: ["про́шлом", "про́шлый", "про́шлого", "про́шлым"], richtig: 0, erklaerung: "в + Präpositiv: в про́шлом году́." },
        { typ: "input", satz: "до обе́да", frage: "Übersetze ins Deutsche.", antworten: ["vor dem Mittagessen", "bis zum Mittagessen", "vor dem Essen", "bis Mittag", "vor Mittag"], erklaerung: "до + Genitiv = vor / bis." },
        { typ: "reihenfolge", frage: "Bilde: „Ich arbeite montags.“", teile: ["Я", "рабо́таю", "по", "понеде́льникам."], erklaerung: "по + Dativ Mehrzahl." },
        { typ: "mc", frage: "Fehler finden: Welche Zeitangabe ist falsch?", optionen: ["по́сле рабо́ту", "по́сле рабо́ты", "до обе́да", "че́рез неде́лю"], richtig: 0, erklaerung: "по́сле + Genitiv: по́сле рабо́ты." }
      ]
    },
    {
      titel: "Das vielseitige по",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Bedeutung", "Beispiel", "Deutsch"],
          zeilen: [
            ["entlang, durch", "гуля́ть по у́лице, по го́роду", "die Straße entlang, durch die Stadt"],
            ["per, über (Medium)", "по телефо́ну, по Интерне́ту", "am Telefon, im Internet"],
            ["wiederholt", "по суббо́там", "samstags"],
            ["Fach, Bereich", "уро́к по исто́рии", "Geschichtsstunde"]
          ]
        },
        {
          typ: "text",
          html: "<p>Nach <strong>по</strong> steht der <strong>Dativ</strong>. Die wichtigsten Bedeutungen: über eine Fläche (по у́лице), über ein Medium (по телефо́ну) und regelmäßig (по суббо́там). " +
            "по-ру́сски ist dagegen ein eigenes Wort.</p>"
        }
      ],
      merke: [
        "по + Dativ.",
        "по у́лице = die Straße entlang, по телефо́ну = am Telefon.",
        "по суббо́там = samstags."
      ],
      aufgaben: [
        { typ: "mc", satz: "Мы гуля́ем по ___ .", frage: "„Wir spazieren durch die Stadt.“ Welche Form passt?", optionen: ["го́роду", "го́род", "го́роде", "го́рода"], richtig: 0, erklaerung: "по + Dativ." },
        { typ: "mc", satz: "Я говорю́ с ма́мой по ___ .", frage: "„Ich spreche mit Mama am Telefon.“ Welche Form passt?", optionen: ["телефо́ну", "телефо́не", "телефо́н", "телефо́ном"], richtig: 0, erklaerung: "по + Dativ: по телефо́ну." },
        { typ: "mc", satz: "Я купи́л биле́т по ___ .", frage: "„Ich habe das Ticket im Internet gekauft.“ Welche Form passt?", optionen: ["Интерне́ту", "Интерне́те", "Интерне́т"], richtig: 0, erklaerung: "по + Dativ (auch в Интерне́те ist möglich)." },
        { typ: "input", satz: "Мы до́лго говори́ли по телефо́ну.", frage: "Übersetze ins Deutsche.", antworten: ["Wir haben lange telefoniert", "Wir haben lange am Telefon gesprochen", "Wir sprachen lange am Telefon", "Wir telefonierten lange"], erklaerung: "по телефо́ну = am Telefon." },
        { typ: "reihenfolge", frage: "Bilde: „Er geht die Straße entlang.“", teile: ["Он", "идёт", "по", "у́лице."], erklaerung: "по + Dativ: по у́лице." }
      ]
    },
    {
      titel: "Eine Präposition, zwei Fälle",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Präposition", "wo? (Ruhe)", "wohin? (Richtung)"],
          zeilen: [
            ["в", "в шкафу́ (Präpositiv)", "в шкаф (Akkusativ)"],
            ["на", "на столе́ (Präpositiv)", "на стол (Akkusativ)"],
            ["под", "под столо́м (Instrumental)", "под стол (Akkusativ)"],
            ["за", "за до́мом (Instrumental)", "за дом (Akkusativ)"]
          ]
        },
        {
          typ: "text",
          html: "<p>Wie im Deutschen (im Schrank – in den Schrank) entscheidet die Frage: <strong>wo?</strong> oder <strong>wohin?</strong> Bei diesen vier Präpositionen steht bei Richtung der Akkusativ. " +
            "Verben der Richtung: класть / положи́ть (legen), ста́вить / поста́вить (stellen). Verben der Ruhe: лежа́ть, стоя́ть, висе́ть.</p>" +
            "<p>Und с hat zwei Bedeutungen: <strong>с + Instrumental</strong> = mit (с бра́том), <strong>с + Genitiv</strong> = von … herab / ab (со стола́, с рабо́ты).</p>"
        }
      ],
      merke: [
        "wo? в/на + Präpositiv, под/за + Instrumental.",
        "wohin? в/на/под/за + Akkusativ.",
        "с + Instrumental = mit, с + Genitiv = von … her."
      ],
      aufgaben: [
        { typ: "mc", satz: "Молоко́ стои́т в ___ .", frage: "„Die Milch steht im Kühlschrank.“ Welche Form passt?", optionen: ["холоди́льнике", "холоди́льник", "холоди́льника", "холоди́льником"], richtig: 0, erklaerung: "Wo? в + Präpositiv." },
        { typ: "mc", satz: "Поста́вь молоко́ в ___ .", frage: "„Stell die Milch in den Kühlschrank.“ Welche Form passt?", optionen: ["холоди́льник", "холоди́льнике", "холоди́льника"], richtig: 0, erklaerung: "Wohin? в + Akkusativ." },
        { typ: "mc", satz: "Ко́шка лежи́т под ___ .", frage: "„Die Katze liegt unter dem Sofa.“ Welche Form passt?", optionen: ["дива́ном", "дива́н", "дива́не", "дива́на"], richtig: 0, erklaerung: "Wo? под + Instrumental." },
        { typ: "mc", satz: "Ко́шка побежа́ла под ___ .", frage: "„Die Katze ist unter das Sofa gelaufen.“ Welche Form passt?", optionen: ["дива́н", "дива́ном", "дива́не"], richtig: 0, erklaerung: "Wohin? под + Akkusativ." },
        { typ: "mc", satz: "Я живу́ с ___ .", frage: "„Ich wohne mit dem Freund.“ Welche Form passt?", optionen: ["дру́гом", "дру́га", "дру́гу"], richtig: 0, erklaerung: "mit = с + Instrumental." },
        { typ: "input", satz: "Кни́га лежи́т на столе́.", frage: "Übersetze ins Deutsche.", antworten: ["Das Buch liegt auf dem Tisch"], erklaerung: "Wo? на + Präpositiv." },
        { typ: "reihenfolge", frage: "Bilde: „Leg das Buch auf den Tisch.“", teile: ["Положи́", "кни́гу", "на", "стол."], erklaerung: "Wohin? на + Akkusativ." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz verwechselt wo und wohin?", optionen: ["Кни́га лежи́т на стол.", "Кни́га лежи́т на столе́.", "Положи́ кни́гу на стол.", "Молоко́ в холоди́льнике."], richtig: 0, erklaerung: "лежа́ть = Ruhe: на столе́." }
      ]
    }
  ],
  details: {
    praepfall: {
      titel: "Alle Präpositionen nach Fall",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Fall", "Präpositionen"],
          zeilen: [
            ["Genitiv", "у, из, с (von), от, до, по́сле, без, для, о́коло, напро́тив, вокру́г"],
            ["Dativ", "к, по"],
            ["Akkusativ", "в, на (wohin), че́рез, про, за / под (wohin)"],
            ["Instrumental", "с (mit), над, под, пе́ред, за, ме́жду"],
            ["Präpositiv", "в, на (wo), о / об / обо, при"]
          ]
        },
        {
          typ: "text",
          html: "<p>Die meisten Präpositionen verlangen den Genitiv. Bei Unsicherheit hilft die Frage: Ruhe oder Richtung? Mit oder ohne?</p>"
        }
      ],
      merke: ["Die meisten Präpositionen: Genitiv."]
    }
  },
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Welcher Satz ist richtig?", optionen: ["По́сле рабо́ты я иду́ к ма́ме, а пото́м домо́й.", "По́сле рабо́ту я иду́ к ма́му, а пото́м до́ма.", "По́сле рабо́те я иду́ у ма́мы, а пото́м домо́й."], richtig: 0, erklaerung: "по́сле + Genitiv, к + Dativ, домо́й." },
      { typ: "input", satz: "Я е́ду на неде́лю в Москву́.", frage: "Übersetze ins Deutsche.", antworten: ["Ich fahre für eine Woche nach Moskau"], erklaerung: "на неде́лю = für eine Woche." }
    ]
  },
  wiederholung: [
    { lektion: "31", typ: "mc", satz: "Сего́дня ___ ма́я.", frage: "„Heute ist der erste Mai.“ Was passt?", optionen: ["пе́рвое", "пе́рвый", "пе́рвого", "оди́н"], richtig: 0, erklaerung: "Datum: sächlich, пе́рвое." },
    { lektion: "30", typ: "mc", satz: "Я купи́ла ___ пла́тье.", frage: "„Ich habe mir ein Kleid gekauft.“ Was passt?", optionen: ["себе́", "себя́", "мне себя́", "собо́й"], richtig: 0, erklaerung: "Dativ: себе́." },
    { lektion: "21", typ: "mc", satz: "Соба́ка спит под ___ .", frage: "„Der Hund schläft unter dem Tisch.“ Welche Form passt?", optionen: ["столо́м", "стола́", "столе́", "стол"], richtig: 0, erklaerung: "под + Instrumental." },
    { lektion: "11", typ: "mc", wort: "магази́н", frage: "Wie heißt „im Geschäft“?", optionen: ["в магази́не", "в магази́н", "в магази́на", "в магази́ну"], richtig: 0, erklaerung: "Konsonant + е: в магази́не." }
  ]
});
