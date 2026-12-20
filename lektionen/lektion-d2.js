// Dialog 2: Familie und Alltag. Titel, Ziel, Niveau und Block stehen in index.js.
// Nur Grammatik aus Lektion 1 bis 8. Wörter: Block 1 bis 10 (neu aus Block 10: до́ма, всегда́, ча́сто, иногда́, пото́м, сейча́с, вме́сте …).
// Außerdem eingeführt: мно́го (viel), до́чка. Personen und Namen sind erfunden.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "D2",
  einleitung:
    "<p>Zwei Gespräche über die Familie: Wer macht gerade was, und was macht man oft oder immer? " +
    "Du brauchst dafür die Verben aus Lektion 7 und 8, мой/твой aus Lektion 6 und ein paar neue Wörter für „immer, oft, manchmal“.</p>",
  abschnitte: [
    {
      titel: "Am Telefon: Was macht ihr gerade?",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Lena ruft am Abend ihre Mutter an.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["", "Russisch", "Deutsch"],
          zeilen: [
            ["Lena", "Ма́ма, приве́т! Что вы де́лаете?", "Mama, hallo! Was macht ihr?"],
            ["Mutter", "Приве́т! Мы до́ма. Я гото́влю.", "Hallo! Wir sind zu Hause. Ich koche."],
            ["Lena", "А па́па?", "Und Papa?"],
            ["Mutter", "Па́па сиди́т и чита́ет.", "Papa sitzt und liest."],
            ["Lena", "А ба́бушка?", "Und Oma?"],
            ["Mutter", "Ба́бушка спит. А что ты де́лаешь?", "Oma schläft. Und was machst du?"],
            ["Lena", "Я сейча́с отдыха́ю. Макс то́же до́ма.", "Ich ruhe mich gerade aus. Max ist auch zu Hause."],
            ["Mutter", "Хорошо́. Пока́, до́чка!", "Gut. Tschüss, Töchterchen!"]
          ]
        },
        {
          typ: "text",
          html: "<p>Neu: <strong>до́ма</strong> (zu Hause), <strong>сейча́с</strong> (jetzt, gerade). до́чка ist eine liebevolle Form von дочь. " +
            "Achte auf до́ма (zu Hause) und дома́ (Häuser): Nur die Betonung unterscheidet sie.</p>"
        }
      ],
      merke: [
        "Что вы де́лаете? – Мы до́ма. Я гото́влю.",
        "сейча́с = jetzt, gerade. до́ма = zu Hause (дома́ = Häuser)."
      ],
      links: [{ typ: "lektion", ziel: "8", text: "Siehe auch: Lektion 8 · Präsens II" }],
      aufgaben: [
        { typ: "mc", satz: "Мы до́ма. Я гото́влю.", frage: "Was macht die Mutter?", optionen: ["Sie kocht.", "Sie schläft.", "Sie liest."], richtig: 0, erklaerung: "гото́вить = kochen, zubereiten. я гото́влю." },
        { typ: "mc", frage: "Was macht der Vater?", optionen: ["Er sitzt und liest.", "Er schläft.", "Er arbeitet."], richtig: 0, erklaerung: "Па́па сиди́т и чита́ет." },
        { typ: "input", satz: "Ба́бушка ___ .", frage: "„Oma schläft.“ Schreib die passende Form von спать.", antworten: ["спит"], erklaerung: "она́ спит. Das л gibt es nur bei я сплю." },
        { typ: "mc", wort: "до́ма", frage: "Was bedeutet das?", optionen: ["zu Hause", "Häuser", "nach Hause"], richtig: 0, erklaerung: "до́ма (Betonung vorn) = zu Hause. дома́ = Häuser." },
        { typ: "input", satz: "Я сейча́с отдыха́ю.", frage: "Übersetze ins Deutsche.", antworten: ["Ich ruhe mich gerade aus", "Ich ruhe mich jetzt aus", "Ich entspanne gerade", "Ich entspanne mich gerade", "Ich erhole mich gerade", "Ich ruhe mich aus"], erklaerung: "сейча́с = jetzt, gerade." },
        { typ: "input", satz: "Что вы де́лаете?", frage: "Übersetze ins Deutsche.", antworten: ["Was macht ihr", "Was machen Sie", "Was tut ihr", "Was macht ihr gerade"], erklaerung: "вы kann „ihr“ oder „Sie“ sein. Lena meint hier ihre Eltern: „ihr“." },
        { typ: "reihenfolge", frage: "Bilde: „Papa sitzt und liest.“", teile: ["Па́па", "сиди́т", "и", "чита́ет."], erklaerung: "сиде́ть → сиди́т (и-Gruppe), чита́ть → чита́ет (е-Gruppe)." },
        { typ: "reihenfolge", frage: "Bring den Anfang des Telefonats in die richtige Reihenfolge.", teile: ["Ма́ма, приве́т! Что вы де́лаете?", "Приве́т! Мы до́ма. Я гото́влю.", "А па́па?"], erklaerung: "Gruß und Frage, Antwort, Nachfrage." }
      ]
    },
    {
      titel: "Wer macht was in der Familie?",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Dima erzählt Max von seiner Familie.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["", "Russisch", "Deutsch"],
          zeilen: [
            ["Max", "Твоя́ семья́ живёт здесь?", "Wohnt deine Familie hier?"],
            ["Dima", "Да. Мой оте́ц рабо́тает, а ма́ма всегда́ до́ма.", "Ja. Mein Vater arbeitet, und Mama ist immer zu Hause."],
            ["Max", "А что де́лает твоя́ сестра́?", "Und was macht deine Schwester?"],
            ["Dima", "Она́ ча́сто звони́т и мно́го говори́т!", "Sie telefoniert oft und redet viel!"],
            ["Max", "А ты?", "Und du?"],
            ["Dima", "Я иногда́ рабо́таю до́ма. Пото́м мы вме́сте гуля́ем.", "Ich arbeite manchmal zu Hause. Danach gehen wir zusammen spazieren."]
          ]
        },
        {
          typ: "tabelle",
          titel: "Wie oft?",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["всегда́", "immer"],
            ["ча́сто", "oft"],
            ["иногда́", "manchmal"],
            ["пото́м", "danach, später"],
            ["вме́сте", "zusammen"]
          ]
        },
        {
          typ: "text",
          html: "<p>всегда́, ча́сто und иногда́ stehen meist vor dem Verb: Она́ ча́сто звони́т. пото́м steht meist am Satzanfang. Neu ist auch <strong>мно́го</strong> (viel). <strong>а</strong> heißt „und“ mit einem leichten Gegensatz (Vater arbeitet, Mama dagegen ist zu Hause). Mehr dazu in Lektion 10.</p>"
        }
      ],
      merke: [
        "всегда́, ча́сто, иногда́ meist vor dem Verb: Она́ ча́сто звони́т.",
        "пото́м = danach, вме́сте = zusammen.",
        "а = und (mit Gegensatz)."
      ],
      aufgaben: [
        { typ: "mc", satz: "Ма́ма всегда́ до́ма.", frage: "Was bedeutet das?", optionen: ["Mama ist immer zu Hause.", "Mama ist oft zu Hause.", "Mama ist manchmal zu Hause."], richtig: 0, erklaerung: "всегда́ = immer." },
        { typ: "mc", satz: "Она́ ча́сто звони́т.", frage: "Was bedeutet das?", optionen: ["Sie ruft oft an.", "Sie ruft nie an.", "Sie ruft jetzt an."], richtig: 0, erklaerung: "ча́сто = oft." },
        { typ: "input", wort: "иногда́", frage: "Was bedeutet das? (auf Deutsch)", antworten: ["manchmal", "ab und zu", "gelegentlich"], erklaerung: "иногда́ = manchmal." },
        { typ: "input", satz: "Твоя́ семья́ ___ здесь?", frage: "„Wohnt deine Familie hier?“ Schreib die passende Form von жить.", antworten: ["живёт"], erklaerung: "семья́ ist eine Einzahl (она́): живёт." },
        { typ: "luecken", frage: "„Mein Vater arbeitet, und Mama ist immer zu Hause. Danach gehen wir zusammen spazieren.“ Ergänze die Verben.", text: "Мой оте́ц {1}, а ма́ма всегда́ до́ма. Пото́м мы вме́сте {2}.", luecken: [["рабо́тает"], ["гуля́ем"]], erklaerung: "оте́ц = он → рабо́тает. мы → гуля́ем (е-Gruppe)." },
        { typ: "input", wort: "вме́сте", frage: "Was bedeutet das? (auf Deutsch)", antworten: ["zusammen", "gemeinsam", "miteinander"], erklaerung: "вме́сте = zusammen." },
        { typ: "input", satz: "Мой оте́ц рабо́тает.", frage: "Übersetze ins Deutsche.", antworten: ["Mein Vater arbeitet", "Mein Papa arbeitet"], erklaerung: "оте́ц ist männlich: мой оте́ц." },
        { typ: "reihenfolge", frage: "Bilde: „Ich arbeite manchmal zu Hause.“", teile: ["Я", "иногда́", "рабо́таю", "до́ма."], alternativ: [["Иногда́", "я", "рабо́таю", "до́ма."]], erklaerung: "иногда́ steht vor dem Verb, до́ма am Ende. Auch Иногда́ я рабо́таю до́ма. ist möglich." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz ist falsch?", optionen: ["Моя́ оте́ц рабо́тает.", "Мой оте́ц рабо́тает.", "Моя́ сестра́ звони́т.", "Мои́ роди́тели до́ма."], richtig: 0, erklaerung: "оте́ц ist männlich: мой оте́ц." }
      ]
    },
    {
      titel: "Мам! Пап! Rufen in der Familie",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Ruft man in der Familie jemanden, fällt bei ма́ма, па́па und Namen auf -а/-я oft das Endungs-а weg. Das ist die vertraute Rufform, nur unter Familie und Freunden. " +
            "Ältere außerhalb der Familie sprichst du mit Vorname und Vatersname an.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Grundform", "Rufform", "Beispiel"],
          zeilen: [
            ["ма́ма", "Мам!", "Мам, где хлеб?"],
            ["па́па", "Пап!", "Пап, ты до́ма?"],
            ["Са́ша", "Саш!", "Саш, ты где?"],
            ["Ле́на", "Лен!", "Лен, пока́!"],
            ["ба́бушка", "bleibt meist", "Ба́бушка, ты спишь?"]
          ]
        }
      ],
      merke: [
        "ма́ма → Мам!, па́па → Пап!, Са́ша → Саш!: vertraute Rufform.",
        "Nur in der Familie und unter Freunden."
      ],
      aufgaben: [
        { typ: "input", frage: "Du rufst deine Mutter, ganz vertraut. Wie klingt das?", antworten: ["Мам"], erklaerung: "ма́ма → Мам!" },
        { typ: "raster", frage: "Bilde die Rufform.", kopf: ["Grundform", "Rufform"], zeilen: [["па́па", ["Пап"]], ["Ле́на", ["Лен"]], ["Са́ша", ["Саш"]], ["Ди́ма", ["Дим"]]], erklaerung: "Das -а am Ende fällt weg." },
        { typ: "mc", frage: "Wen ruft man NICHT mit der kurzen Form?", optionen: ["eine fremde ältere Frau", "die eigene Mutter", "den Cousin Sascha"], richtig: 0, erklaerung: "Die Rufform ist vertraut, nur für Familie und Freunde." },
        { typ: "input", satz: "Пап, ты до́ма?", frage: "Übersetze ins Deutsche.", antworten: ["Papa, bist du zu Hause", "Papa, bist du zuhause", "Papa, bist du daheim", "Papa, bist du da"], erklaerung: "Пап = Rufform von па́па." },
        { typ: "frei", frage: "Beschreib deine Familie in 3 Sätzen: Wer ist wer, wer macht was?", muster: ["Э́то моя́ семья́. Мой па́па рабо́тает, а ма́ма гото́вит. Мой брат у́чится."], pruefliste: ["мой / моя́", "а = und (Gegenüberstellung)"], erklaerung: "мой vor männlichen, моя́ vor weiblichen Wörtern." },
        { typ: "frei", frage: "Ruf deine Mutter aus dem Nebenzimmer und frag, was sie gerade macht.", muster: ["Мам! Что ты де́лаешь?"], pruefliste: ["Rufform Мам!", "Что ты де́лаешь?"], erklaerung: "In der Familie ruft man Мам! und Пап!" }
      ]
    }
  ],
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Du willst fragen „Was machst du gerade?“. Was passt?", optionen: ["Что ты сейча́с де́лаешь?", "Что ты всегда́ де́лаешь?", "Где ты живёшь?"], richtig: 0, erklaerung: "сейча́с = jetzt, gerade." },
      { typ: "input", satz: "Мы ча́сто пьём чай вме́сте.", frage: "Übersetze ins Deutsche.", antworten: ["Wir trinken oft zusammen Tee", "Wir trinken oft Tee zusammen", "Wir trinken oft gemeinsam Tee", "Wir trinken oft Tee gemeinsam"], erklaerung: "ча́сто = oft, пьём = (wir) trinken, вме́сте = zusammen." }
    ]
  },
  wiederholung: [
    { lektion: "8", typ: "mc", satz: "Я ___ чай.", frage: "„Ich mag Tee.“ Welche Form passt?", optionen: ["люблю́", "любю́", "лю́бит", "лю́бишь"], richtig: 0, erklaerung: "Nach б kommt л dazu: люблю́." },
    { lektion: "8", typ: "mc", satz: "Ты ___ сок?", frage: "„Willst du Saft?“ Welche Form passt?", optionen: ["хо́чешь", "хоти́шь", "хочу́", "хо́чет"], richtig: 0, erklaerung: "Einzahl wie die е-Gruppe: ты хо́чешь." },
    { lektion: "7", typ: "mc", satz: "Он ___ письмо́.", frage: "„Er schreibt einen Brief.“ Welche Form passt?", optionen: ["пи́шет", "писа́ет", "пишу́", "пи́шут"], richtig: 0, erklaerung: "писа́ть → пи́шет. Nicht писа́ет: der Stamm ändert sich." },
    { lektion: "D1", typ: "mc", satz: "Я Ди́ма. А ты Макс?", frage: "Was bedeutet das?", optionen: ["Ich bin Dima. Und du bist Max?", "Ich heiße Max. Und du?", "Das ist Dima und Max."], richtig: 0, erklaerung: "я = ich, ты = du. Das „bin/bist“ fehlt wie immer im Präsens." }
  ]
});
