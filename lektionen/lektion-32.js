// Lektion 32: Präpositionen im Überblick. Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 39 (че́рез, к, по, холоди́льник, лес, река́, Интерне́т, полови́на, компью́тер, де́рево …) und früher.
// Neu eingeführt: с + Genitiv (von … her), от + Genitiv (von einer Person), по + Dativ (entlang, per, regelmäßig), на + Akkusativ (für eine Zeit).
// Abschnitt „Alle Fälle im Plural“: Plural-Übersicht (-ам, -ами, -ах) und Rektion häufiger Verben (помога́ть, звони́ть, ждать, занима́ться, боя́ться).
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
            ["в шко́л<b>е</b>", "в шко́л<b>у</b>", "из шко́л<b>ы</b>"],
            ["на рабо́т<b>е</b>", "на рабо́т<b>у</b>", "с рабо́т<b>ы</b>"],
            ["у врач<b>а́</b>", "к врач<b>у́</b>", "от врач<b>а́</b>"],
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
        { typ: "raster", frage: "Ergänze wohin und woher.", kopf: ["Где?", "Куда́?", "Отку́да?"], zeilen: [["в Москве́", ["в Москву́"], ["из Москвы́"]], ["на рабо́те", ["на рабо́ту"], ["с рабо́ты"]], ["у врача́", ["к врачу́"], ["от врача́"]]], erklaerung: "Paare: в → из, на → с, у / к → от. Woher immer mit Genitiv, к + Dativ." },
        { typ: "mc", satz: "Де́ти иду́т ___ шко́лы.", frage: "„Die Kinder kommen aus der Schule.“ Was passt?", optionen: ["из", "с", "от"], richtig: 0, erklaerung: "в шко́лу → из шко́лы." },
        { typ: "mc", satz: "Я иду́ ___ врача́.", frage: "„Ich komme vom Arzt.“ Was passt?", optionen: ["от", "из", "с"], richtig: 0, erklaerung: "Personen: от + Genitiv." },
        { typ: "input", satz: "Мы е́дем на ___ .", frage: "„Wir fahren an den Fluss.“ Setze река́ in der richtigen Form ein.", antworten: ["ре́ку", "реку́"], erklaerung: "Wohin? на + Akkusativ: на ре́ку." },
        { typ: "input", satz: "Мы гуля́ли в ___ .", frage: "„Wir sind im Wald spazieren gegangen.“ Setze лес in der richtigen Form ein (Sonderform wie в саду́).", antworten: ["лесу́"], erklaerung: "Wo? в + Präpositiv. лес hat die Sonderform в лесу́ (wie в саду́)." },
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
            ["в + Akkusativ", "в пя́тниц<b>у</b>, в три часа́", "am Freitag, um drei"],
            ["че́рез + Akkusativ", "че́рез неде́л<b>ю</b>", "in einer Woche"],
            ["на + Akkusativ", "на неде́л<b>ю</b>", "für eine Woche"],
            ["до / по́сле + Genitiv", "до обе́д<b>а</b>, по́сле рабо́т<b>ы</b>", "vor dem Mittagessen, nach der Arbeit"],
            ["в + Präpositiv", "в ма́<b>е</b>, в про́шл<b>ом</b> год<b>у́</b>", "im Mai, letztes Jahr"],
            ["по + Dativ (Mz)", "по понеде́льник<b>ам</b>", "montags (jeden Montag)"]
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
        { typ: "input", satz: "По́сле ___ я отдыха́ю.", frage: "„Nach der Arbeit ruhe ich mich aus.“ Setze рабо́та in der richtigen Form ein.", antworten: ["рабо́ты"], erklaerung: "по́сле + Genitiv: рабо́ты." },
        { typ: "input", satz: "По ___ я хожу́ в бассе́йн.", frage: "„Mittwochs gehe ich ins Schwimmbad.“ Setze среда́ in der richtigen Form ein. (бассе́йн = Schwimmbad)", antworten: ["сре́дам", "среда́м"], erklaerung: "по + Dativ Mehrzahl: по сре́дам (wie по суббо́там)." },
        { typ: "input", satz: "Мы бы́ли там в ___ году́.", frage: "„Wir waren letztes Jahr dort.“ Setze про́шлый in der richtigen Form ein.", antworten: ["про́шлом"], erklaerung: "в + Präpositiv: в про́шлом году́." },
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
            ["entlang, durch", "гуля́ть по у́лиц<b>е</b>, по го́род<b>у</b>", "die Straße entlang, durch die Stadt"],
            ["per, über (Medium)", "по телефо́н<b>у</b>, по Интерне́т<b>у</b>", "am Telefon, im Internet"],
            ["wiederholt", "по суббо́т<b>ам</b>", "samstags"],
            ["Fach, Bereich", "уро́к по исто́ри<b>и</b>", "Geschichtsstunde"]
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
        { typ: "input", satz: "Мы гуля́ем по ___ .", frage: "„Wir spazieren durch die Stadt.“ Setze го́род in der richtigen Form ein.", antworten: ["го́роду"], erklaerung: "по + Dativ: го́роду." },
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
            ["в", "в шкаф<b>у́</b> (Präpositiv)", "в шкаф (Akkusativ)"],
            ["на", "на стол<b>е́</b> (Präpositiv)", "на стол (Akkusativ)"],
            ["под", "под стол<b>о́м</b> (Instrumental)", "под стол (Akkusativ)"],
            ["за", "за до́м<b>ом</b> (Instrumental)", "за дом (Akkusativ)"]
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
        { typ: "input", satz: "Молоко́ стои́т в ___ .", frage: "„Die Milch steht im Kühlschrank.“ Setze холоди́льник in der richtigen Form ein.", antworten: ["холоди́льнике"], erklaerung: "Wo? в + Präpositiv: холоди́льнике." },
        { typ: "mc", satz: "Поста́вь молоко́ в ___ .", frage: "„Stell die Milch in den Kühlschrank.“ Welche Form passt?", optionen: ["холоди́льник", "холоди́льнике", "холоди́льника"], richtig: 0, erklaerung: "Wohin? в + Akkusativ." },
        { typ: "input", satz: "Ко́шка лежи́т под ___ .", frage: "„Die Katze liegt unter dem Sofa.“ Setze дива́н in der richtigen Form ein.", antworten: ["дива́ном"], erklaerung: "Wo? под + Instrumental: дива́ном." },
        { typ: "mc", satz: "Ко́шка побежа́ла под ___ .", frage: "„Die Katze ist unter das Sofa gelaufen.“ Welche Form passt?", optionen: ["дива́н", "дива́ном", "дива́не"], richtig: 0, erklaerung: "Wohin? под + Akkusativ." },
        { typ: "input", satz: "Я живу́ с ___ .", frage: "„Ich wohne mit dem Freund.“ Setze друг in der richtigen Form ein.", antworten: ["дру́гом"], erklaerung: "mit = с + Instrumental: дру́гом." },
        { typ: "input", satz: "Кни́га лежи́т на столе́.", frage: "Übersetze ins Deutsche.", antworten: ["Das Buch liegt auf dem Tisch"], erklaerung: "Wo? на + Präpositiv." },
        { typ: "reihenfolge", frage: "Bilde: „Leg das Buch auf den Tisch.“", teile: ["Положи́", "кни́гу", "на", "стол."], erklaerung: "Wohin? на + Akkusativ." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz verwechselt wo und wohin?", optionen: ["Кни́га лежи́т на стол.", "Кни́га лежи́т на столе́.", "Положи́ кни́гу на стол.", "Молоко́ в холоди́льнике."], richtig: 0, erklaerung: "лежа́ть = Ruhe: на столе́." }
      ]
    },
    {
      titel: "Alle Fälle im Plural",
      erklaerung: [
        {
          typ: "tabelle",
          titel: "Plural an drei Nomen",
          kopf: ["Fall", "стол", "кни́га", "окно́"],
          zeilen: [
            ["Nominativ", "стол<b>ы́</b>", "кни́г<b>и</b>", "о́кн<b>а</b>"],
            ["Genitiv", "стол<b>о́в</b>", "кни́г (ohne Endung)", "о́к<b>он</b>"],
            ["Dativ", "стол<b>а́м</b>", "кни́г<b>ам</b>", "о́кн<b>ам</b>"],
            ["Akkusativ", "стол<b>ы́</b>", "кни́г<b>и</b>", "о́кн<b>а</b>"],
            ["Instrumental", "стол<b>а́ми</b>", "кни́г<b>ами</b>", "о́кн<b>ами</b>"],
            ["Präpositiv", "о стол<b>а́х</b>", "о кни́г<b>ах</b>", "об о́кн<b>ах</b>"]
          ]
        },
        {
          typ: "text",
          html: "<p>Gute Nachricht: <strong>Dativ, Instrumental und Präpositiv</strong> sind im Plural für alle drei Geschlechter gleich: <strong>-ам, -ами, -ах</strong>, bei weichem Stamm <strong>-ям, -ями, -ях</strong> (друзья́м, с друзья́ми, о друзья́х). " +
            "Schwierig ist nur der Genitiv (Lektion 16). Der Akkusativ ist bei Sachen wie der Nominativ, bei Lebewesen wie der Genitiv: Я ви́жу столы́, aber Я жду друзе́й.</p>"
        },
        {
          typ: "tabelle",
          titel: "Welcher Fall nach welchem Verb?",
          kopf: ["Verb", "Fall", "Beispiel"],
          zeilen: [
            ["помога́ть (helfen)", "Dativ", "Я помога́ю де́т<b>ям</b>."],
            ["звони́ть (anrufen)", "Dativ", "Я звоню́ друзь<b>я́м</b>."],
            ["ждать (warten auf)", "Akkusativ", "Я жду друз<b>е́й</b>."],
            ["занима́ться (sich beschäftigen, treiben)", "Instrumental", "Я занима́юсь спо́рт<b>ом</b>."],
            ["боя́ться (Angst haben vor)", "Genitiv", "Он бои́тся соба́к."]
          ]
        }
      ],
      merke: [
        "Plural Dativ -ам/-ям, Instrumental -ами/-ями, Präpositiv -ах/-ях, für alle Geschlechter.",
        "Akkusativ Plural: Sachen wie Nominativ, Lebewesen wie Genitiv.",
        "помога́ть, звони́ть + Dativ; ждать + Akkusativ; занима́ться + Instrumental; боя́ться + Genitiv."
      ],
      aufgaben: [
        { typ: "raster", frage: "Setze стол in den Plural.", kopf: ["Fall", "Form"], zeilen: [["Dativ (к …)", ["стола́м"]], ["Instrumental (под …)", ["стола́ми"]], ["Präpositiv (на …)", ["стола́х"]]], erklaerung: "Dativ -ам, Instrumental -ами, Präpositiv -ах, Betonung auf der Endung wie in столы́." },
        { typ: "raster", frage: "Setze кни́га in den Plural.", kopf: ["Fall", "Form"], zeilen: [["Genitiv (мно́го …)", ["кни́г"]], ["Dativ", ["кни́гам"]], ["Instrumental", ["кни́гами"]]], erklaerung: "Genitiv Plural: -а fällt weg (кни́г). Dann -ам, -ами." },
        { typ: "luecken", frage: "„Oma hilft den Kindern, und ich rufe die Freunde an.“ Ergänze де́ти und друзья́.", text: "Ба́бушка помога́ет {1}, а я звоню́ {2}.", luecken: [["де́тям"], ["друзья́м"]], erklaerung: "помога́ть und звони́ть + Dativ Plural: -ям bei weichem Stamm." },
        { typ: "input", satz: "Мы говори́м о ___ .", frage: "„Wir sprechen über Bücher.“ Ergänze кни́га.", antworten: ["кни́гах"], erklaerung: "о + Präpositiv Plural: -ах." },
        { typ: "input", satz: "Я жду ___ .", frage: "„Ich warte auf die Freunde.“ Ergänze друзья́.", antworten: ["друзе́й"], erklaerung: "ждать + Akkusativ. Lebewesen im Plural: Akkusativ = Genitiv, друзе́й." },
        { typ: "mc", satz: "Я занима́юсь ___ .", frage: "„Ich treibe Sport.“ Welche Form passt?", optionen: ["спо́ртом", "спорт", "спо́рту", "спо́рта"], richtig: 0, erklaerung: "занима́ться + Instrumental: спо́ртом." },
        { typ: "mc", satz: "Он бои́тся ___ .", frage: "„Er hat Angst vor Hunden.“ Welche Form passt?", optionen: ["соба́к", "соба́ки", "соба́кам", "соба́ками"], richtig: 0, erklaerung: "боя́ться + Genitiv. Genitiv Plural von соба́ка: соба́к." }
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
      { typ: "input", satz: "Я е́ду на неде́лю в Москву́.", frage: "Übersetze ins Deutsche.", antworten: ["Ich fahre für eine Woche nach Moskau"], erklaerung: "на неде́лю = für eine Woche." },
      { typ: "input", satz: "Я помога́ю друзья́м.", frage: "Übersetze ins Deutsche.", antworten: ["Ich helfe den Freunden", "Ich helfe Freunden", "Ich helfe meinen Freunden", "Ich helfe den Freundinnen", "Ich helfe meinen Freundinnen"], erklaerung: "помога́ть + Dativ Plural: друзья́м." }
    ]
  },
  wiederholung: [
    { lektion: "31", typ: "mc", satz: "Сего́дня ___ ма́я.", frage: "„Heute ist der erste Mai.“ Was passt?", optionen: ["пе́рвое", "пе́рвый", "пе́рвого", "оди́н"], richtig: 0, erklaerung: "Datum: sächlich, пе́рвое." },
    { lektion: "30", typ: "mc", satz: "Я купи́ла ___ пла́тье.", frage: "„Ich habe mir ein Kleid gekauft.“ Was passt?", optionen: ["себе́", "себя́", "мне себя́", "собо́й"], richtig: 0, erklaerung: "Dativ: себе́." },
    { lektion: "21", typ: "mc", satz: "Соба́ка спит под ___ .", frage: "„Der Hund schläft unter dem Tisch.“ Welche Form passt?", optionen: ["столо́м", "стола́", "столе́", "стол"], richtig: 0, erklaerung: "под + Instrumental." },
    { lektion: "11", typ: "mc", wort: "магази́н", frage: "Wie heißt „im Geschäft“?", optionen: ["в магази́не", "в магази́н", "в магази́на", "в магази́ну"], richtig: 0, erklaerung: "Konsonant + е: в магази́не." }
  ]
});
