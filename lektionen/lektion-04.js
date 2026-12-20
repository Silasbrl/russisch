// Lektion 4: Vorstellen, Grüße, ты/вы. Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 4 (я, ты, вы, звать, и́мя, фами́лия, как, здра́вствуйте, извини́те, прия́тно, свида́ние,
// до́брый, у́тро, ве́чер, ночь, о́чень, хорошо́ …) und früher.
// Neu und als feste Wendung eingeführt: меня́/тебя́/вас зову́т, о́тчество, споко́йной но́чи, дела́, у тебя́/у вас.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "4",
  einleitung:
    "<p>Jetzt wird es praktisch: Du lernst, wie man grüßt, sich verabschiedet und vorstellt. " +
    "Dazu kommt eine wichtige Entscheidung, die es im Deutschen genauso gibt: <strong>ты</strong> (du) oder <strong>вы</strong> (Sie).</p>" +
    "<p>Einige Wendungen lernst du hier als Ganzes, zum Beispiel Меня́ зову́т … (Ich heiße …). Warum sie so gebaut sind, kommt später.</p>",
  abschnitte: [
    {
      titel: "Grüßen und Verabschieden",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch", "wann?"],
          zeilen: [
            ["Здра́вствуйте!", "Guten Tag! / Hallo!", "höflich, zu jeder Tageszeit"],
            ["Приве́т!", "Hallo! / Hi!", "locker, Freunde und Familie"],
            ["До́брое у́тро!", "Guten Morgen!", "morgens"],
            ["До́брый день!", "Guten Tag!", "tagsüber"],
            ["До́брый ве́чер!", "Guten Abend!", "abends"],
            ["До свида́ния!", "Auf Wiedersehen!", "höflich"],
            ["Пока́!", "Tschüss!", "locker"],
            ["Споко́йной но́чи!", "Gute Nacht!", "vor dem Schlafen"]
          ]
        },
        {
          typ: "text",
          html: "<p>Bei здра́вствуйте spricht man das erste в nicht: „sdrastwujtje“. " +
            "Dass es einmal до́брое und einmal до́брый heißt, liegt am Geschlecht: у́тро ist sächlich, день und ве́чер sind männlich. Das kommt in der Lektion zu den Adjektiven.</p>"
        }
      ],
      merke: [
        "Höflich: Здра́вствуйте! – До свида́ния!",
        "Locker: Приве́т! – Пока́!",
        "До́брое у́тро, до́брый день, до́брый ве́чер, споко́йной но́чи."
      ],
      links: [{ typ: "lektion", ziel: "13", text: "Vorschau: Lektion 13 · Adjektive (до́брый, до́брое)" }],
      aufgaben: [
        { typ: "mc", satz: "Здра́вствуйте!", frage: "Was bedeutet das?", optionen: ["Guten Tag! (höflich)", "Tschüss!", "Danke!", "Gute Nacht!"], richtig: 0, erklaerung: "здра́вствуйте ist der höfliche Gruß für jede Tageszeit." },
        { typ: "input", frage: "Es ist 8 Uhr morgens. Wie grüßt du die Nachbarin? (auf Russisch)", antworten: ["До́брое у́тро", "Здра́вствуйте"], erklaerung: "у́тро = Morgen, also До́брое у́тро! (Здра́вствуйте geht zu jeder Tageszeit.)" },
        { typ: "mc", frage: "Es ist 20 Uhr, du kommst zu Besuch. Welcher Gruß passt?", optionen: ["До́брый ве́чер!", "До́брое у́тро!", "До свида́ния!", "Пока́!"], richtig: 0, erklaerung: "ве́чер = Abend, also До́брый ве́чер!" },
        { typ: "input", frage: "Du verabschiedest dich locker von einem Freund. Was sagst du? (ein Wort, auf Russisch)", antworten: ["Пока́"], erklaerung: "Пока́! ist locker, До свида́ния! ist höflich." },
        { typ: "input", satz: "До свида́ния!", frage: "Übersetze ins Deutsche.", antworten: ["Auf Wiedersehen", "Auf Wiedersehn"], erklaerung: "До свида́ния = Auf Wiedersehen, die höfliche Verabschiedung." },
        { typ: "input", satz: "Споко́йной но́чи!", frage: "Übersetze ins Deutsche.", antworten: ["Gute Nacht", "Schlaf gut", "Schlaf schön"], erklaerung: "ночь = Nacht. Споко́йной но́чи sagt man vor dem Schlafengehen." },
        { typ: "mc", wort: "здра́вствуйте", frage: "Welcher Buchstabe wird nicht gesprochen?", optionen: ["das erste в", "das д", "das й", "das т"], richtig: 0, erklaerung: "здра́вствуйте spricht man „sdrastwujtje“, das erste в fällt weg." },
        { typ: "reihenfolge", frage: "Bilde den Gruß: „Guten Abend!“", teile: ["До́брый", "ве́чер!"], erklaerung: "До́брый ве́чер! Zuerst „gut“, dann „Abend“, wie im Deutschen." }
      ]
    },
    {
      titel: "ты oder вы?",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Wort", "Bedeutung", "zu wem?"],
          zeilen: [
            ["ты", "du", "Freunde, Kinder, Partner, meist die eigene Familie"],
            ["вы", "Sie (höflich)", "Fremde, Ältere, die man wenig kennt, Lehrer, Ärztin"],
            ["вы", "ihr", "mehrere Personen, egal wie gut man sie kennt"]
          ]
        },
        {
          typ: "text",
          html: "<p>Zu Gruppen sagt man immer вы, auch zu Freunden. In der Familie sagt man untereinander meist ты. " +
            "Bei älteren Verwandten, die man noch kaum kennt, ist вы anfangs höflicher. Faustregel: <strong>im Zweifel вы</strong>, bis dir jemand ты anbietet.</p>" +
            "<p>Auch Grüße passen dazu: здра́вствуйте gehört zu вы, приве́т zu ты.</p>"
        }
      ],
      merke: [
        "ты = du (vertraut), вы = Sie (höflich) oder ihr (mehrere).",
        "Im Zweifel вы, bis man ты angeboten bekommt.",
        "здра́вствуйте passt zu вы, приве́т zu ты."
      ],
      links: [{ typ: "detail", ziel: "hoeflichkeit", text: "Ausführlich erklärt: Höflichkeit in russischsprachigen Familien" }],
      aufgaben: [
        { typ: "mc", frage: "Du sprichst mit deinem kleinen Cousin (8 Jahre). Was sagst du?", optionen: ["ты", "вы"], richtig: 0, erklaerung: "Kinder spricht man mit ты an." },
        { typ: "mc", frage: "Du sprichst mit der Ärztin. Was sagst du?", optionen: ["вы", "ты"], richtig: 0, erklaerung: "Fremde und Menschen im Beruf spricht man mit вы an." },
        { typ: "mc", frage: "Du sprichst mit zwei guten Freunden gleichzeitig. Was sagst du?", optionen: ["вы", "ты"], richtig: 0, erklaerung: "Mehrere Personen: immer вы, hier im Sinn von „ihr“." },
        { typ: "mc", frage: "Du lernst die Großtante deiner Partnerin zum ersten Mal kennen. Was ist am sichersten?", optionen: ["вы", "ты"], richtig: 0, erklaerung: "Ältere, die man noch nicht kennt: erst einmal вы. Bietet sie ты an, wechselst du." },
        { typ: "input", satz: "Приве́т! Как ___?", frage: "Ergänze: ты oder вы? (zu einer Person)", antworten: ["ты"], erklaerung: "Приве́т ist locker und passt zu ты." },
        { typ: "input", wort: "вы", frage: "Was kann dieses Wort bedeuten? (eine Bedeutung genügt)", antworten: ["Sie", "ihr"], erklaerung: "вы = Sie (höflich) oder ihr (mehrere Personen)." },
        { typ: "mc", frage: "Fehler finden: Welche Kombination passt nicht zusammen?", optionen: ["Здра́вствуйте + ты", "Приве́т + ты", "Здра́вствуйте + вы"], richtig: 0, erklaerung: "Здра́вствуйте ist höflich und gehört zu вы. Wer sich duzt, sagt приве́т." }
      ]
    },
    {
      titel: "Wie heißt du?",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Как тебя́ зову́т?", "Wie heißt du?"],
            ["Как вас зову́т?", "Wie heißen Sie?"],
            ["Меня́ зову́т А́нна.", "Ich heiße Anna."],
            ["О́чень прия́тно.", "Sehr angenehm. / Freut mich."],
            ["Мне то́же.", "Mich auch."]
          ]
        },
        {
          typ: "text",
          html: "<p>Wörtlich heißt Меня́ зову́т А́нна „Mich ruft man Anna“ (звать = rufen). Lerne die drei Formen меня́ (mich), тебя́ (dich) und вас (Sie, euch) " +
            "vorerst als feste Teile dieser Wendung. Warum sie so aussehen, kommt in der Lektion zum Akkusativ.</p>" +
            "<p>Mit <strong>Извини́те</strong> (Entschuldigen Sie) sprichst du höflich jemanden an oder entschuldigst dich.</p>"
        }
      ],
      merke: [
        "Как тебя́ зову́т? (du) – Как вас зову́т? (Sie)",
        "Antwort: Меня́ зову́т … – О́чень прия́тно.",
        "Извини́те = Entschuldigen Sie."
      ],
      links: [{ typ: "lektion", ziel: "12", text: "Vorschau: Lektion 12 · Akkusativ (меня́, тебя́, вас)" }],
      aufgaben: [
        { typ: "input", satz: "Как тебя́ зову́т?", frage: "Übersetze ins Deutsche.", antworten: ["Wie heißt du", "Wie ist dein Name"], erklaerung: "тебя́ gehört zu ты, also „Wie heißt du?“." },
        { typ: "input", satz: "Как вас зову́т?", frage: "Übersetze ins Deutsche.", antworten: ["Wie heißen Sie", "Wie ist Ihr Name", "Wie heißt ihr"], erklaerung: "вас gehört zu вы: „Wie heißen Sie?“ (oder zu mehreren „Wie heißt ihr?“)." },
        { typ: "luecken", frage: "Ergänze die Antwort: „Ich heiße Olga.“", text: "Как вас зову́т? – {1} {2} О́льга.", luecken: [["Меня́"], ["зову́т"]], erklaerung: "Auf die Frage nach dem Namen: Меня́ зову́т …" },
        { typ: "input", satz: "Меня́ зову́т Макс. – ___", frage: "Was sagt man höflich danach? (Freut mich, auf Russisch)", antworten: ["О́чень прия́тно", "Прия́тно"], erklaerung: "О́чень прия́тно = Freut mich (wörtlich „sehr angenehm“)." },
        { typ: "mc", wort: "Извини́те!", frage: "Was bedeutet das?", optionen: ["Entschuldigen Sie!", "Danke!", "Bitte!", "Hallo!"], richtig: 0, erklaerung: "извини́те = Entschuldigen Sie, zum Beispiel um jemanden höflich anzusprechen." },
        { typ: "reihenfolge", frage: "Bilde die Frage: „Wie heißt du?“", teile: ["Как", "тебя́", "зову́т?"], erklaerung: "Как тебя́ зову́т? Wörtlich „Wie dich ruft man?“." },
        { typ: "reihenfolge", frage: "Bilde den Satz: „Ich heiße Anna.“", teile: ["Меня́", "зову́т", "А́нна."], erklaerung: "Меня́ зову́т А́нна. Wörtlich „Mich ruft man Anna“." },
        { typ: "input", satz: "Как ___ зову́т? – Меня́ зову́т И́горь.", frage: "Du sprichst einen älteren Herrn an. Ergänze: тебя́ oder вас?", antworten: ["вас"], erklaerung: "Fremde Ältere siezt man: Как вас зову́т?" }
      ]
    },
    {
      titel: "Vatersname und Как дела́?",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Ein vollständiger russischer Name hat drei Teile: <strong>и́мя</strong> (Vorname), <strong>о́тчество</strong> (Vatersname) und <strong>фами́лия</strong> (Nachname). " +
            "Den Vatersnamen bildet man aus dem Vornamen des Vaters. Ältere oder Respektspersonen spricht man höflich mit Vorname und Vatersname an.</p>"
        },
        {
          typ: "tabelle",
          titel: "Vatersname (erfundene Beispiele)",
          kopf: ["Vater heißt", "Sohn: -ович", "Tochter: -овна"],
          zeilen: [
            ["Пётр", "Петр<b>о́вич</b>", "Петр<b>о́вна</b>"],
            ["Ива́н", "Ива́н<b>ович</b>", "Ива́н<b>овна</b>"]
          ]
        },
        {
          typ: "text",
          html: "<p>Also: А́нна Петро́вна ist Anna, Tochter von Pjotr. So würdest du eine ältere Frau ansprechen, die du siezt.</p>" +
            "<p>Nach dem Befinden fragt man mit <strong>Как дела́?</strong> (Wie geht's?, wörtlich „Wie die Sachen?“). " +
            "Antwort: <strong>Хорошо́, спаси́бо.</strong> Zurückfragen: <strong>А у тебя́?</strong> (Und dir?) oder höflich <strong>А у вас?</strong></p>"
        }
      ],
      merke: [
        "и́мя + о́тчество + фами́лия. Höflich: Vorname + Vatersname (А́нна Петро́вна).",
        "Vatersname: Sohn -ович, Tochter -овна.",
        "Как дела́? – Хорошо́, спаси́бо. А у тебя́? / А у вас?"
      ],
      aufgaben: [
        { typ: "mc", wort: "о́тчество", frage: "Was ist das?", optionen: ["der Vatersname", "der Nachname", "der Spitzname", "die Familie"], richtig: 0, erklaerung: "о́тчество wird aus dem Vornamen des Vaters gebildet." },
        { typ: "mc", satz: "Ива́н Петро́вич", frage: "Wie heißt Ivans Vater?", optionen: ["Пётр", "Ива́н", "Пе́тя Ива́нов"], richtig: 0, erklaerung: "Петро́вич = Sohn von Пётр." },
        { typ: "raster", frage: "Bilde die Vatersnamen.", kopf: ["Vater heißt", "Sohn", "Tochter"], zeilen: [["Ива́н", ["Ива́нович"], ["Ива́новна"]], ["Пётр", ["Петро́вич"], ["Петро́вна"]]], erklaerung: "Sohn -ович, Tochter -овна. Bei Пётр wird ё zu е, und die Betonung wandert: Петро́вич." },
        { typ: "input", satz: "Как дела́?", frage: "Übersetze ins Deutsche.", antworten: ["Wie geht's", "Wie geht es dir", "Wie geht es", "Wie geht es Ihnen", "Wie läuft's", "Wie geht's dir", "Wie geht es euch", "Wie geht's euch"], erklaerung: "Как дела́? ist die übliche Frage nach dem Befinden." },
        { typ: "mc", satz: "Как дела́?", frage: "Welche Antwort passt?", optionen: ["Хорошо́, спаси́бо.", "Меня́ зову́т Ди́ма.", "Здра́вствуйте!"], richtig: 0, erklaerung: "Хорошо́, спаси́бо = Gut, danke." },
        { typ: "mc", satz: "Хорошо́, спаси́бо. А у вас?", frage: "Was bedeutet „А у вас?“", optionen: ["Und Ihnen?", "Und dir?", "Wie heißen Sie?"], richtig: 0, erklaerung: "вас gehört zu вы, also höflich „Und Ihnen?“." },
        { typ: "input", wort: "о́чень хорошо́", frage: "Was bedeutet das? (auf Deutsch)", antworten: ["sehr gut"], erklaerung: "о́чень = sehr, хорошо́ = gut." },
        { typ: "reihenfolge", frage: "Bring den Mini-Dialog in die richtige Reihenfolge.", teile: ["Приве́т! Как дела́?", "Хорошо́, спаси́бо. А у тебя́?", "То́же хорошо́."], erklaerung: "Frage, Antwort mit Rückfrage, dann то́же (auch): „Auch gut.“" }
      ]
    },
    {
      titel: "Wenn man etwas nicht versteht",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Diese Sätze brauchst du beim Lernen in der Familie ständig. Lern sie als feste Wendungen.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Я не понима́ю.", "Ich verstehe nicht."],
            ["Я не по́нял. / Я не поняла́.", "Ich habe nicht verstanden. (Mann / Frau)"],
            ["Повтори́те, пожа́луйста.", "Wiederholen Sie bitte."],
            ["Говори́те ме́дленнее, пожа́луйста.", "Sprechen Sie bitte langsamer."],
            ["Как бу́дет по-ру́сски „Kuchen“?", "Wie heißt „Kuchen“ auf Russisch?"],
            ["Что э́то зна́чит?", "Was bedeutet das?"]
          ]
        },
        {
          typ: "text",
          html: "<p>Zu jemandem, den du duzt, ohne -те: <strong>Повтори́, пожа́луйста. Говори́ ме́дленнее.</strong> " +
            "по́нял / поняла́ ist Vergangenheit, die kommt in Lektion 19.</p>"
        }
      ],
      merke: [
        "Как бу́дет по-ру́сски …? = Wie heißt … auf Russisch?",
        "Что э́то зна́чит? = Was bedeutet das?",
        "Повтори́те (ты: Повтори́), пожа́луйста. Говори́те ме́дленнее."
      ],
      aufgaben: [
        { typ: "input", satz: "Как бу́дет по-ру́сски „Brot“?", frage: "Übersetze ins Deutsche.", antworten: ["Wie heißt Brot auf Russisch", "Was heißt Brot auf Russisch", "Wie sagt man Brot auf Russisch", "Was heißt Brot auf Russisch?"], erklaerung: "Как бу́дет по-ру́сски …? = Wie heißt … auf Russisch?" },
        { typ: "mc", frage: "Deine Tante spricht zu schnell. Was sagst du (ты)?", optionen: ["Говори́ ме́дленнее, пожа́луйста.", "Как бу́дет по-ру́сски?", "Что э́то?"], richtig: 0, erklaerung: "ме́дленнее = langsamer, bei ты ohne -те." },
        { typ: "input", frage: "„Wiederholen Sie bitte.“ Schreib es auf Russisch.", antworten: ["Повтори́те, пожа́луйста", "Пожа́луйста, повтори́те"], erklaerung: "Повтори́те = wiederholen Sie (вы)." },
        { typ: "mc", frage: "Eine Frau sagt: „Ich habe nicht verstanden.“", optionen: ["Я не поняла́.", "Я не по́нял.", "Я не понима́ет."], richtig: 0, erklaerung: "Frau: поняла́, Mann: по́нял." },
        { typ: "input", frage: "„Was bedeutet das?“ Schreib es auf Russisch.", antworten: ["Что э́то зна́чит", "Что зна́чит э́то"], erklaerung: "зна́чит = bedeutet." },
        { typ: "reihenfolge", frage: "Bilde: „Wie heißt das auf Russisch?“", teile: ["Как", "э́то", "бу́дет", "по-ру́сски?"], alternativ: [["Как", "бу́дет", "э́то", "по-ру́сски?"]], erklaerung: "Как э́то бу́дет по-ру́сски? Wörtlich: Wie wird das auf Russisch sein?" }
      ]
    }
  ],
  details: {
    hoeflichkeit: {
      titel: "Höflichkeit in russischsprachigen Familien",
      erklaerung: [
        {
          typ: "text",
          html: "<p>In vielen russischsprachigen Familien, auch aus Zentralasien, ist Respekt vor Älteren sehr wichtig. " +
            "Gegenüber Großeltern, Tanten und Onkeln, die man gut kennt, ist ты oft üblich. Lernst du aber zum Beispiel die Eltern oder älteren Verwandten deiner Partnerin oder deines Partners kennen, " +
            "beginnt man meist mit вы und Vorname + Vatersname. Oft bieten sie selbst ты oder eine vertraute Anrede an.</p>" +
            "<p>In vielen Familien, gerade in Usbekistan, sagt man zu Eltern und Großeltern auch вы. Hör hin, wie es deine Familie macht.</p>" +
            "<p>Junge Leute in deinem Alter duzt man fast immer sofort, auch beim ersten Treffen.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Situation", "Anrede", "Gruß"],
          zeilen: [
            ["ältere Verwandte, erstes Treffen", "вы + Vorname und Vatersname", "Здра́вствуйте!"],
            ["Großeltern, Eltern, enge Familie", "oft ты, in vielen Familien auch вы", "Приве́т! oder Здра́вствуй(те)!"],
            ["Cousins, Gleichaltrige", "ты", "Приве́т!"]
          ]
        }
      ],
      merke: [
        "Respekt vor Älteren zeigt man mit вы und Vatersname.",
        "Gleichaltrige duzt man meist sofort.",
        "Wird ты angeboten, darf man wechseln."
      ]
    }
  },
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "luecken", frage: "Du triffst abends die Mutter eines Freundes zum ersten Mal. Ergänze.", text: "{1} ве́чер! Как {2} зову́т?", luecken: [["До́брый"], ["вас"]], erklaerung: "Abends: До́брый ве́чер. Ältere beim ersten Treffen siezt man: вас." },
      { typ: "mc", satz: "О́чень прия́тно.", frage: "Wann sagt man das?", optionen: ["nachdem man sich vorgestellt hat", "zum Abschied am Abend", "wenn man etwas nicht versteht"], richtig: 0, erklaerung: "О́чень прия́тно = Freut mich, nach dem Kennenlernen." }
    ]
  },
  wiederholung: [
    { lektion: "3", typ: "mc", wort: "го́род", frage: "Welches Geschlecht hat dieses Wort?", optionen: ["männlich", "weiblich", "sächlich"], richtig: 0, erklaerung: "го́род endet auf einen Konsonanten (д), also männlich." },
    { lektion: "3", typ: "mc", wort: "жизнь", frage: "Welches Geschlecht hat dieses Wort?", optionen: ["männlich", "weiblich", "sächlich"], richtig: 1, erklaerung: "жизнь ist weiblich, obwohl es im Deutschen „das Leben“ heißt." },
    { lektion: "2", typ: "input", satz: "Что э́то?", frage: "Übersetze ins Deutsche.", antworten: ["Was ist das", "Was ist das da", "Was ist dies"], erklaerung: "что = was, э́то = das. Das „ist“ fehlt wieder." },
    { lektion: "2", typ: "mc", wort: "трина́дцать", frage: "Welche Zahl ist das?", optionen: ["13", "3", "30", "23"], richtig: 0, erklaerung: "три + на́дцать = „drei auf zehn“ = 13." }
  ]
});
