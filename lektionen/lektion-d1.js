// Dialog 1: Begrüßen und sich vorstellen. Titel, Ziel, Niveau und Block stehen in index.js.
// Nur Grammatik aus Lektion 1 bis 4. Wörter: Block 1 bis 5 (neu aus Block 5: то́же, коне́чно, ну, сего́дня, пло́хо, ла́дно).
// Personen und Namen sind erfunden.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "D1",
  einleitung:
    "<p>Zwei kurze Gespräche zeigen, wie du das Gelernte aus Lektion 4 im echten Leben einsetzt: einmal höflich mit вы, einmal locker mit ты. " +
    "Lies zuerst den Dialog mit der Übersetzung, dann folgen Aufgaben. Neue Grammatik gibt es nicht.</p>",
  abschnitte: [
    {
      titel: "Höflich: eine ältere Verwandte kennenlernen",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Max besucht zum ersten Mal die Familie seiner Freundin Lena. Die Tante öffnet die Tür.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["", "Russisch", "Deutsch"],
          zeilen: [
            ["Max", "Здра́вствуйте!", "Guten Tag!"],
            ["Tante", "Здра́вствуйте! Вы Макс?", "Guten Tag! Sind Sie Max?"],
            ["Max", "Да. Меня́ зову́т Макс. А как вас зову́т?", "Ja. Ich heiße Max. Und wie heißen Sie?"],
            ["Tante", "Ната́лья Ива́новна. О́чень прия́тно.", "Natalja Iwanowna. Freut mich sehr."],
            ["Max", "Мне то́же о́чень прия́тно.", "Freut mich auch sehr."],
            ["Tante", "Как дела́, Макс?", "Wie geht es, Max?"],
            ["Max", "Спаси́бо, хорошо́. А у вас?", "Danke, gut. Und Ihnen?"],
            ["Tante", "То́же хорошо́, спаси́бо.", "Auch gut, danke."]
          ]
        },
        {
          typ: "text",
          html: "<p>Achte darauf: Max sagt вы und вас, weil er die Tante nicht kennt. Sie stellt sich mit Vorname und Vatersname vor, so sollte er sie ansprechen.</p>"
        }
      ],
      merke: [
        "Erstes Treffen mit Älteren: Здра́вствуйте, вы, Vorname + Vatersname.",
        "Мне то́же = Mich auch (als Antwort auf О́чень прия́тно).",
        "А у вас? = Und Ihnen?"
      ],
      links: [{ typ: "lektion", ziel: "4", text: "Siehe auch: Lektion 4 · Vorstellen, Grüße, ты/вы" }],
      aufgaben: [
        { typ: "mc", satz: "Здра́вствуйте! Вы Макс?", frage: "Was fragt die Tante?", optionen: ["Sind Sie Max?", "Wie heißen Sie?", "Wie geht es Max?"], richtig: 0, erklaerung: "Ohne Fragewort, nur mit der Stimme: „Sind Sie Max?“. Das „sind“ fehlt im Russischen." },
        { typ: "input", satz: "Ната́лья Ива́новна. О́чень прия́тно.", frage: "Was antwortet Max darauf? (Mich auch, auf Russisch)", antworten: ["Мне то́же", "Мне то́же о́чень прия́тно", "Мне то́же прия́тно"], erklaerung: "Auf О́чень прия́тно antwortet man Мне то́же (о́чень прия́тно)." },
        { typ: "input", satz: "Ната́лья Ива́новна", frage: "Wie heißt der Vater der Tante? (auf Russisch)", antworten: ["Ива́н"], erklaerung: "Ива́новна = Tochter von Ива́н." },
        { typ: "input", satz: "Спаси́бо, хорошо́. А у ___?", frage: "Max spricht mit der Tante. Ergänze: тебя́ oder вас?", antworten: ["вас"], erklaerung: "Max siezt die Tante: А у вас?" },
        { typ: "input", satz: "То́же хорошо́, спаси́бо.", frage: "Übersetze ins Deutsche.", antworten: ["Auch gut, danke", "Ebenfalls gut, danke", "Mir geht es auch gut, danke", "Auch gut danke", "Mir geht's auch gut, danke"], erklaerung: "то́же = auch, хорошо́ = gut, спаси́бо = danke." },
        { typ: "input", satz: "Как вас зову́т?", frage: "Übersetze ins Deutsche.", antworten: ["Wie heißen Sie", "Wie ist Ihr Name"], erklaerung: "вас gehört zu вы: „Wie heißen Sie?“" },
        { typ: "reihenfolge", frage: "Bilde Max' Antwort: „Ja. Ich heiße Max.“", teile: ["Да.", "Меня́", "зову́т", "Макс."], erklaerung: "Да. Меня́ зову́т Макс." },
        { typ: "reihenfolge", frage: "Bring den Anfang des Gesprächs in die richtige Reihenfolge.", teile: ["Здра́вствуйте!", "Здра́вствуйте! Вы Макс?", "Да. Меня́ зову́т Макс."], erklaerung: "Gruß, Gegengruß mit Frage, Antwort." }
      ]
    },
    {
      titel: "Locker: mit dem Cousin",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Später kommt Lenas Cousin Dima dazu. Er ist so alt wie Max, die beiden duzen sich sofort.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["", "Russisch", "Deutsch"],
          zeilen: [
            ["Dima", "Приве́т! Я Ди́ма. А ты Макс?", "Hallo! Ich bin Dima. Und du bist Max?"],
            ["Max", "Да, приве́т! О́чень прия́тно.", "Ja, hallo! Freut mich."],
            ["Dima", "Как дела́?", "Wie geht's?"],
            ["Max", "Хорошо́. А у тебя́?", "Gut. Und dir?"],
            ["Dima", "Ну, сего́дня не о́чень. Рабо́та!", "Na ja, heute nicht so. Arbeit!"],
            ["Max", "Поня́тно.", "Verstehe."],
            ["Dima", "Ла́дно, пока́, Макс!", "Na gut, tschüss, Max!"],
            ["Max", "Пока́!", "Tschüss!"]
          ]
        },
        {
          typ: "text",
          html: "<p>Neu sind kleine Gesprächswörter: <strong>ну</strong> (na, nun), <strong>ла́дно</strong> (na gut, okay), <strong>сего́дня</strong> (heute, das г spricht man wie w: „sewodnja“). " +
            "<strong>не</strong> heißt „nicht“, <strong>поня́тно</strong> „verstanden, klar“. не kommt in den Lektionen zur Verneinung genauer.</p>"
        }
      ],
      merke: [
        "Gleichaltrige: Приве́т, ты, Пока́.",
        "Я Ди́ма. = Ich bin Dima. (ohne „bin“)",
        "ну = na, ла́дно = na gut, сего́дня = heute (sprich „sewodnja“)."
      ],
      aufgaben: [
        { typ: "mc", satz: "Я Ди́ма. А ты Макс?", frage: "Was bedeutet das?", optionen: ["Ich bin Dima. Und du bist Max?", "Ich heiße Max. Und du?", "Das ist Dima und Max."], richtig: 0, erklaerung: "я = ich, ты = du. Das „bin/bist“ fehlt wie immer im Präsens." },
        { typ: "mc", satz: "Ну, сего́дня не о́чень.", frage: "Wie geht es Dima?", optionen: ["heute nicht so gut", "sehr gut", "heute sehr gut"], richtig: 0, erklaerung: "не о́чень = nicht sehr, also „nicht so gut“." },
        { typ: "mc", wort: "сего́дня", frage: "Wie spricht man das г hier?", optionen: ["wie w", "wie g", "gar nicht"], richtig: 0, erklaerung: "сего́дня spricht man „sewodnja“. Das г klingt hier wie w." },
        { typ: "mc", frage: "Warum sagt Dima ты und nicht вы?", optionen: ["Sie sind gleich alt und locker.", "Max ist älter.", "Es sind mehrere Personen."], richtig: 0, erklaerung: "Gleichaltrige duzen sich meist sofort." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz passt nicht in das lockere Gespräch?", optionen: ["Здра́вствуйте, как вас зову́т?", "Приве́т! Я Ди́ма.", "Ла́дно, пока́!"], richtig: 0, erklaerung: "Здра́вствуйте und вас sind höflich. Unter Gleichaltrigen klingt das steif." },
        { typ: "input", satz: "Хорошо́. А у тебя́?", frage: "Übersetze ins Deutsche.", antworten: ["Gut. Und dir", "Gut. Und bei dir", "Gut, und dir", "Gut und dir", "Gut. Und wie geht es dir"], erklaerung: "у тебя́ gehört zu ты: „Und dir?“" },
        { typ: "input", wort: "ла́дно", frage: "Was bedeutet dieses Wort? (auf Deutsch)", antworten: ["na gut", "okay", "ok", "in Ordnung", "gut"], erklaerung: "ла́дно = na gut, in Ordnung." },
        { typ: "reihenfolge", frage: "Bilde den Satz: „Hallo! Ich bin Dima.“", teile: ["Приве́т!", "Я", "Ди́ма."], erklaerung: "Приве́т! Я Ди́ма. Ohne „bin“." },
        { typ: "reihenfolge", frage: "Bring diesen Teil des Gesprächs in die richtige Reihenfolge.", teile: ["Как дела́?", "Хорошо́. А у тебя́?", "Ну, сего́дня не о́чень."], erklaerung: "Frage, Antwort mit Rückfrage, dann Dimas Antwort." },
        { typ: "frei", frage: "Stell dich einer älteren Verwandten höflich vor: Gruß, Name, „sehr erfreut“.", muster: ["Здра́вствуйте! Меня́ зову́т Макс. О́чень прия́тно!"], pruefliste: ["Здра́вствуйте (höflich)", "Меня́ зову́т …"], erklaerung: "Zu Älteren immer Здра́вствуйте." },
        { typ: "frei", frage: "Begrüß deinen Cousin locker und frag, wie es ihm geht.", muster: ["Приве́т! Как дела́?", "Приве́т, Ди́ма! Как ты?"], pruefliste: ["Приве́т (locker)", "Как дела́?"], erklaerung: "Unter Gleichaltrigen: Приве́т." }
      ]
    }
  ],
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "luecken", frage: "Du verabschiedest dich höflich von Ната́лья Ива́новна. Ergänze.", text: "{1} {2}, Ната́лья Ива́новна!", luecken: [["До"], ["свида́ния"]], erklaerung: "Höflich verabschieden: До свида́ния und der volle Name." },
      { typ: "mc", satz: "Коне́чно!", frage: "Was bedeutet das?", optionen: ["Natürlich!", "Schlecht!", "Heute!"], richtig: 0, erklaerung: "коне́чно = natürlich, klar. Das ч spricht man hier wie sch: „kanjeschna“." },
      { typ: "mc", satz: "Как дела́? – Пло́хо.", frage: "Wie geht es der Person?", optionen: ["schlecht", "gut", "sehr gut"], richtig: 0, erklaerung: "пло́хо = schlecht, das Gegenteil von хорошо́." }
    ]
  },
  wiederholung: [
    { lektion: "4", typ: "mc", frage: "Du sprichst mit zwei guten Freunden gleichzeitig. Was sagst du?", optionen: ["вы", "ты"], richtig: 0, erklaerung: "Mehrere Personen: immer вы, hier im Sinn von „ihr“." },
    { lektion: "4", typ: "mc", frage: "Die Tochter von Ива́н heißt Мари́я. Wie lautet ihr Vatersname?", optionen: ["Ива́новна", "Ива́нович", "Ива́нова"], richtig: 0, erklaerung: "Töchter bekommen -овна: Мари́я Ива́новна." },
    { lektion: "3", typ: "mc", frage: "Wie viele Fälle hat das Russische?", optionen: ["6", "4", "2", "8"], richtig: 0, erklaerung: "Sechs, zwei mehr als das Deutsche: dazu kommen Instrumental und Präpositiv." },
    { lektion: "2", typ: "mc", satz: "___ э́то? – Э́то кот.", frage: "Welches Fragewort passt?", optionen: ["Кто", "Что"], richtig: 0, erklaerung: "Auch für Tiere fragt man mit кто: Кто э́то? – Э́то кот." }
  ]
});
