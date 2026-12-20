// Dialog 8: Arzt, Apotheke, Smalltalk. Titel, Ziel, Niveau und Block stehen in index.js.
// Nur Grammatik aus Lektion 1 bis 32. Wörter: Block 1 bis 40 (neu aus Block 40: боле́ть, голова́, живо́т, зуб, лека́рство, апте́ка, температу́ра, спорт, футбо́л, кино́, табле́тка, уста́лый …).
// Als feste Wendungen eingeführt: Что с ва́ми?, У меня́ боли́т …, принима́ть табле́тки, от + Genitiv (gegen), Выздора́вливай(те)!, игра́ть в + Akkusativ.
// Personen und Namen sind erfunden. Keine medizinische Beratung, nur Sprachbeispiele.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "D8",
  einleitung:
    "<p>Zwei Situationen, die bei Besuchen in der Familie häufig vorkommen: Jemand fühlt sich nicht gut, und man plaudert über Freizeit und Hobbys. " +
    "Der Arztdialog ist ein reines Sprachbeispiel, keine medizinische Beratung.</p>",
  abschnitte: [
    {
      titel: "Beim Arzt und in der Apotheke",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["", "Russisch", "Deutsch"],
          zeilen: [
            ["Ärztin", "Здра́вствуйте. Что с ва́ми?", "Guten Tag. Was fehlt Ihnen?"],
            ["Max", "У меня́ боли́т голова́ и го́рло.", "Ich habe Kopf- und Halsschmerzen."],
            ["Ärztin", "Температу́ра есть?", "Haben Sie Fieber?"],
            ["Max", "Да, три́дцать во́семь.", "Ja, achtunddreißig."],
            ["Ärztin", "Принима́йте э́ти табле́тки три ра́за в день.", "Nehmen Sie diese Tabletten dreimal am Tag."],
            ["Max (Apotheke)", "Да́йте, пожа́луйста, что́-нибудь от головы́.", "Geben Sie mir bitte etwas gegen Kopfschmerzen."],
            ["Apothekerin", "Вот, пожа́луйста. Выздора́вливайте!", "Bitte schön. Gute Besserung!"]
          ]
        },
        {
          typ: "text",
          html: "<p><strong>У меня́ боли́т …</strong> = Mir tut … weh (wörtlich „bei mir schmerzt …“). Mehrere Körperteile: боля́т (У меня́ боля́т зу́бы). Steht das Verb vor zwei Dingen, geht auch Einzahl: боли́т голова́ и го́рло. " +
            "Nicht verwechseln: <strong>Я боле́ю</strong> = Ich bin krank.</p>" +
            "<p><strong>от</strong> + Genitiv heißt hier „gegen“: лека́рство от головы́. <strong>три ра́за в день</strong> = dreimal am Tag. " +
            "<strong>Выздора́вливай(те)!</strong> = Gute Besserung!</p>"
        }
      ],
      merke: [
        "Что с ва́ми / с тобо́й? = Was fehlt Ihnen / dir?",
        "У меня́ боли́т голова́. = Ich habe Kopfschmerzen.",
        "лека́рство от … (Genitiv) = Medikament gegen …",
        "Выздора́вливай(те)! = Gute Besserung!"
      ],
      aufgaben: [
        { typ: "input", satz: "У меня́ ___ голова́.", frage: "„Ich habe Kopfschmerzen.“ Ergänze das Verb.", antworten: ["боли́т"], erklaerung: "Ein Körperteil: боли́т." },
        { typ: "raster", frage: "Was tut weh? Ergänze боли́т oder боля́т.", kopf: ["У меня́ …", "Körperteil"], zeilen: [[["боля́т"], "зу́бы"], [["боли́т"], "живо́т"], [["боли́т"], "го́рло"]], erklaerung: "Ein Körperteil: боли́т, mehrere (зу́бы): боля́т." },
        { typ: "mc", satz: "Что ___ ?", frage: "„Was fehlt Ihnen?“ (Arzt) Was passt?", optionen: ["с ва́ми", "у вас", "вам"], richtig: 0, erklaerung: "Feste Frage: Что с ва́ми?" },
        { typ: "input", satz: "Да́йте, пожа́луйста, что́-нибудь от ___ .", frage: "„… etwas gegen Halsschmerzen.“ Setze го́рло in der richtigen Form ein.", antworten: ["го́рла"], erklaerung: "от + Genitiv: го́рла." },
        { typ: "mc", frage: "Jemand ist krank. Was wünschst du?", optionen: ["Выздора́вливай!", "Прия́тного аппети́та!", "С днём рожде́ния!"], richtig: 0, erklaerung: "Выздора́вливай! = Gute Besserung!" },
        { typ: "mc", satz: "Я боле́ю.", frage: "Was bedeutet das?", optionen: ["Ich bin krank.", "Mir tut etwas weh.", "Ich bin müde."], richtig: 0, erklaerung: "боле́ть (я боле́ю) = krank sein." },
        { typ: "input", satz: "У меня́ боли́т живо́т.", frage: "Übersetze ins Deutsche.", antworten: ["Ich habe Bauchschmerzen", "Mir tut der Bauch weh", "Mein Bauch tut weh"], erklaerung: "живо́т = Bauch." },
        { typ: "input", satz: "три ра́за в день", frage: "Übersetze ins Deutsche.", antworten: ["dreimal am Tag", "dreimal täglich", "drei Mal am Tag", "dreimal pro Tag"], erklaerung: "раз = Mal." },
        { typ: "reihenfolge", frage: "Bilde: „Ich habe Fieber und Halsschmerzen.“", teile: ["У", "меня́", "температу́ра", "и", "боли́т", "го́рло."], erklaerung: "Температу́ра = Fieber (umgangssprachlich)." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz über Schmerzen ist falsch?", optionen: ["Я боли́т голова́.", "У меня́ боли́т голова́.", "У меня́ боля́т зу́бы.", "У него́ боли́т спина́."], richtig: 0, erklaerung: "Richtig: У меня́ боли́т голова́." }
      ]
    },
    {
      titel: "Smalltalk: Freizeit und Hobbys",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["", "Russisch", "Deutsch"],
          zeilen: [
            ["Dima", "Что ты лю́бишь де́лать в свобо́дное вре́мя?", "Was machst du gern in deiner Freizeit?"],
            ["Max", "Я люблю́ футбо́л. По суббо́там я игра́ю с друзья́ми.", "Ich mag Fußball. Samstags spiele ich mit Freunden."],
            ["Dima", "А я бо́льше люблю́ кино́.", "Und ich mag lieber Kino."],
            ["Max", "Ты занима́ешься спо́ртом?", "Treibst du Sport?"],
            ["Dima", "Немно́го. Я бе́гаю по утра́м.", "Ein bisschen. Ich jogge morgens."],
            ["Max", "Дава́й в воскресе́нье пойдём в кино́!", "Lass uns am Sonntag ins Kino gehen!"],
            ["Dima", "Дава́й! Отли́чная иде́я.", "Gerne! Tolle Idee."]
          ]
        },
        {
          typ: "text",
          html: "<p><strong>игра́ть в</strong> + Akkusativ = ein Spiel spielen: игра́ть в футбо́л, в ша́хматы (Schach). " +
            "<strong>занима́ться</strong> + Instrumental = etwas betreiben: занима́ться спо́ртом. " +
            "<strong>в свобо́дное вре́мя</strong> = in der Freizeit. <strong>по утра́м</strong> = morgens (regelmäßig).</p>"
        }
      ],
      merke: [
        "Что ты лю́бишь де́лать в свобо́дное вре́мя?",
        "игра́ть в футбо́л (Akkusativ), занима́ться спо́ртом (Instrumental).",
        "бо́льше люблю́ = mag lieber."
      ],
      aufgaben: [
        { typ: "input", satz: "Я игра́ю в ___ .", frage: "„Ich spiele Fußball.“ Setze футбо́л in der richtigen Form ein.", antworten: ["футбо́л"], erklaerung: "игра́ть в + Akkusativ, männlich unbelebt = Grundform: футбо́л." },
        { typ: "input", satz: "Ты занима́ешься ___ ?", frage: "„Treibst du Sport?“ Setze спорт in der richtigen Form ein.", antworten: ["спо́ртом"], erklaerung: "занима́ться + Instrumental: спо́ртом." },
        { typ: "mc", satz: "Что ты лю́бишь де́лать в свобо́дное вре́мя?", frage: "Was wird gefragt?", optionen: ["Was machst du gern in der Freizeit?", "Wann hast du frei?", "Hast du heute Zeit?"], richtig: 0, erklaerung: "свобо́дное вре́мя = Freizeit." },
        { typ: "mc", satz: "Я ___ люблю́ кино́, чем футбо́л.", frage: "„Ich mag Kino lieber als Fußball.“ Was passt?", optionen: ["бо́льше", "лу́чше всех", "са́мый"], richtig: 0, erklaerung: "бо́льше люблю́ = mag lieber." },
        { typ: "input", satz: "Я бе́гаю по утра́м.", frage: "Übersetze ins Deutsche.", antworten: ["Ich jogge morgens", "Ich laufe morgens", "Ich jogge jeden Morgen", "Ich laufe jeden Morgen", "Morgens jogge ich"], erklaerung: "по утра́м = morgens (regelmäßig)." },
        { typ: "input", satz: "Дава́й пойдём в кино́!", frage: "Übersetze ins Deutsche.", antworten: ["Lass uns ins Kino gehen", "Gehen wir ins Kino"], erklaerung: "Дава́й + perfektive мы-Form." },
        { typ: "reihenfolge", frage: "Bring das Gespräch in die richtige Reihenfolge.", teile: ["Что ты лю́бишь де́лать в свобо́дное вре́мя?", "Я люблю́ футбо́л.", "А я бо́льше люблю́ кино́."], erklaerung: "Frage, Antwort, Gegenposition mit а." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz über Hobbys ist falsch?", optionen: ["Я игра́ю футбо́лом.", "Я игра́ю в футбо́л.", "Я занима́юсь спо́ртом.", "Я люблю́ кино́."], richtig: 0, erklaerung: "Spiele: игра́ть в + Akkusativ." }
      ]
    },
    {
      titel: "игра́ть в oder на?",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Im Deutschen heißt beides „spielen“, im Russischen nicht: Bei Spielen und Sport steht <strong>в + Akkusativ</strong>, bei Instrumenten <strong>на + Präpositiv</strong>.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["", "Präposition", "Beispiele"],
          zeilen: [
            ["Spiel, Sport", "в + Akkusativ", "игра́ть в футбо́л, в те́ннис, в ша́хматы, в ка́рты"],
            ["Instrument", "на + Präpositiv", "игра́ть на гита́ре, на пиани́но"]
          ]
        },
        {
          typ: "text",
          html: "<p>Ты игра́ешь на гита́ре? – Да, немно́го. Мой брат игра́ет в футбо́л. пиани́но ändert sich nicht.</p>"
        }
      ],
      merke: [
        "Spiel, Sport: игра́ть в + Akkusativ: в футбо́л, в ша́хматы.",
        "Instrument: игра́ть на + Präpositiv: на гита́ре, на пиани́но."
      ],
      aufgaben: [
        { typ: "mc", satz: "Он игра́ет ___ гита́ре.", frage: "Was passt?", optionen: ["на", "в", "с"], richtig: 0, erklaerung: "Instrument: на + Präpositiv." },
        { typ: "input", satz: "Мы игра́ем в ___ .", frage: "„Wir spielen Schach.“ (ша́хматы)", antworten: ["ша́хматы"], erklaerung: "в + Akkusativ, Sache in der Mehrzahl bleibt gleich." },
        { typ: "input", frage: "„Spielst du Gitarre?“ (ты) Schreib es auf Russisch.", antworten: ["Ты игра́ешь на гита́ре"], erklaerung: "на + Präpositiv: на гита́ре." },
        { typ: "input", satz: "Мой брат игра́ет в те́ннис.", frage: "Übersetze ins Deutsche.", antworten: ["Mein Bruder spielt Tennis"], erklaerung: "Sport: в + Akkusativ." },
        { typ: "luecken", frage: "„Sie spielt Klavier und Tennis.“", text: "Она́ игра́ет {1} пиани́но и {2} те́ннис.", luecken: [["на"], ["в"]], erklaerung: "Instrument: на, Sport: в." },
        { typ: "frei", frage: "Erzähl dem Arzt, was dir wehtut.", muster: ["У меня́ боли́т голова́ и го́рло.", "У меня́ боли́т живо́т."], pruefliste: ["У меня́ боли́т …"], erklaerung: "У меня́ боли́т + Nominativ." },
        { typ: "frei", frage: "Erzähl von deinen Hobbys: ein Spiel und ein Instrument.", muster: ["Я игра́ю в футбо́л и на гита́ре."], pruefliste: ["игра́ть в + Spiel", "игра́ть на + Instrument"], erklaerung: "в für Spiele, на für Instrumente." }
      ]
    }
  ],
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Die Tante fragt: „Что с тобо́й? Ты уста́л?“ Dir ist nicht gut. Was antwortest du?", optionen: ["Да, у меня́ боли́т голова́.", "Да, я игра́ю в футбо́л.", "Да, отли́чная иде́я."], richtig: 0, erklaerung: "Beschwerde nennen: У меня́ боли́т …" },
      { typ: "input", satz: "По суббо́там я игра́ю в футбо́л с друзья́ми.", frage: "Übersetze ins Deutsche.", antworten: ["Samstags spiele ich mit Freunden Fußball", "Samstags spiele ich Fußball mit Freunden", "Am Samstag spiele ich mit Freunden Fußball", "Jeden Samstag spiele ich mit Freunden Fußball", "Samstags spiele ich mit meinen Freunden Fußball"], erklaerung: "по суббо́там = samstags." }
    ]
  },
  wiederholung: [
    { lektion: "32", typ: "mc", satz: "Па́па идёт с ___ .", frage: "„Papa kommt von der Arbeit.“ Welche Form passt?", optionen: ["рабо́ты", "рабо́ту", "рабо́те", "рабо́той"], richtig: 0, erklaerung: "на рабо́ту → с рабо́ты (Genitiv)." },
    { lektion: "32", typ: "mc", satz: "Я говорю́ с ма́мой по ___ .", frage: "„Ich spreche mit Mama am Telefon.“ Welche Form passt?", optionen: ["телефо́ну", "телефо́не", "телефо́н", "телефо́ном"], richtig: 0, erklaerung: "по + Dativ: по телефо́ну." },
    { lektion: "30", typ: "mc", satz: "Мы ___ спо́ртом.", frage: "„Wir treiben Sport.“ (занима́ться + Instrumental) Welche Form passt?", optionen: ["занима́емся", "занима́емсь", "занима́ется", "занима́ем"], richtig: 0, erklaerung: "мы занима́ем + ся." },
    { lektion: "27", typ: "mc", frage: "Welche Bitte ist am höflichsten?", optionen: ["Вы не могли́ бы помо́чь?", "Помоги́те!", "Помоги́!"], richtig: 0, erklaerung: "Вы не могли́ бы …? ist sehr höflich." }
  ]
});
