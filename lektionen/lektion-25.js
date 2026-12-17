// Lektion 25: Aspekte I. Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 31 (сде́лать, сказа́ть, написа́ть, уви́деть, купи́ть, прочита́ть, поду́мать, слы́шать, план, экза́мен, сове́т …) und früher.
// Neu eingeführt: Aspektpaare, ка́ждый день / весь день als Signalwörter, покупа́ть als Partner von купи́ть.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "25",
  einleitung:
    "<p>Fast jedes russische Verb gibt es <strong>doppelt</strong>: чита́ть und прочита́ть bedeuten beide „lesen“. " +
    "Der Unterschied heißt <strong>Aspekt</strong>. Das imperfektive Verb beschreibt den <em>Vorgang</em>, das perfektive das <em>Ergebnis</em>. " +
    "Das gibt es im Deutschen nicht als Grammatik, deshalb gehen wir es in zwei Lektionen langsam an.</p>",
  abschnitte: [
    {
      titel: "Vorgang oder Ergebnis?",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["", "imperfektiv (Vorgang)", "perfektiv (Ergebnis)"],
          zeilen: [
            ["Frage", "Was tat man? Wie lange? Wie oft?", "Was ist erledigt?"],
            ["Bild", "eine Linie: ———", "ein Punkt: •"],
            ["Beispiel", "Я чита́л кни́гу. (Ich habe gelesen, war dabei.)", "Я прочита́л кни́гу. (Ich habe sie ausgelesen.)"],
            ["Beispiel", "Он писа́л письмо́ весь день.", "Он написа́л письмо́."]
          ]
        },
        {
          typ: "text",
          html: "<p>Stell dir die Frage: Geht es um das <strong>Tun</strong> an sich (dauernd, wiederholt, allgemein) oder darum, dass etwas <strong>fertig</strong> geworden ist? " +
            "Fast alle Verben, die du bisher gelernt hast, waren imperfektiv: чита́ть, писа́ть, де́лать, говори́ть.</p>"
        }
      ],
      merke: [
        "imperfektiv = Vorgang, Dauer, Wiederholung (———).",
        "perfektiv = Ergebnis, einmal, abgeschlossen (•).",
        "Die bisher gelernten Verben sind fast alle imperfektiv."
      ],
      links: [{ typ: "detail", ziel: "aspekt", text: "Ausführlich erklärt: ein Bild für die Aspekte" }],
      aufgaben: [
        { typ: "mc", satz: "Я прочита́л кни́гу.", frage: "Was ist gemeint?", optionen: ["Ich habe das Buch ausgelesen.", "Ich habe eine Weile im Buch gelesen.", "Ich lese das Buch gerade."], richtig: 0, erklaerung: "perfektiv: Ergebnis, fertig." },
        { typ: "mc", satz: "Я чита́л весь ве́чер.", frage: "Was ist gemeint?", optionen: ["Ich habe den ganzen Abend gelesen.", "Ich habe ein Buch zu Ende gelesen.", "Ich werde lesen."], richtig: 0, erklaerung: "imperfektiv: Dauer." },
        { typ: "mc", frage: "Welches Bild passt zum perfektiven Aspekt?", optionen: ["ein Punkt: Ergebnis", "eine Linie: Dauer", "ein Kreis: Wiederholung"], richtig: 0, erklaerung: "perfektiv = Punkt, Ergebnis." },
        { typ: "mc", satz: "Он написа́л письмо́.", frage: "Ist der Brief fertig?", optionen: ["Ja", "Nein", "Man weiß es nicht"], richtig: 0, erklaerung: "написа́ть ist perfektiv: Ergebnis." },
        { typ: "mc", satz: "Он писа́л письмо́.", frage: "Ist der Brief sicher fertig?", optionen: ["Man weiß es nicht", "Ja", "Nein, er hat ihn nie angefangen"], richtig: 0, erklaerung: "imperfektiv beschreibt nur das Tun, nicht das Ergebnis." },
        { typ: "input", satz: "Я сде́лал всё.", frage: "Übersetze ins Deutsche.", antworten: ["Ich habe alles gemacht", "Ich habe alles erledigt", "Ich habe alles getan"], erklaerung: "сде́лать = erledigen (perfektiv)." }
      ]
    },
    {
      titel: "Aspektpaare",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["imperfektiv", "perfektiv", "Bedeutung"],
          zeilen: [
            ["де́лать", "сде́лать", "machen"],
            ["чита́ть", "прочита́ть", "lesen"],
            ["писа́ть", "написа́ть", "schreiben"],
            ["ви́деть", "уви́деть", "sehen"],
            ["ду́мать", "поду́мать", "denken"],
            ["звони́ть", "позвони́ть", "anrufen"],
            ["плати́ть", "заплати́ть", "bezahlen"],
            ["ждать", "подожда́ть", "warten"],
            ["покупа́ть", "купи́ть", "kaufen"],
            ["говори́ть", "сказа́ть", "sagen"]
          ]
        },
        {
          typ: "text",
          html: "<p>Meist bekommt das perfektive Verb eine <strong>Vorsilbe</strong>: с-, про-, на-, у-, по-, за-. Welche, muss man pro Verb lernen. " +
            "Manchmal ändert sich die Endung (покупа́ть → купи́ть) oder das Wort ist ganz anders (говори́ть → сказа́ть).</p>"
        }
      ],
      merke: [
        "Meist: perfektiv = Vorsilbe + imperfektiv (чита́ть → прочита́ть).",
        "Sonderfälle: покупа́ть / купи́ть, говори́ть / сказа́ть.",
        "Verben immer als Paar lernen."
      ],
      aufgaben: [
        { typ: "mc", wort: "писа́ть", frage: "Welches ist der perfektive Partner?", optionen: ["написа́ть", "прописа́ть", "списа́ть", "писа́л"], richtig: 0, erklaerung: "писа́ть / написа́ть." },
        { typ: "mc", wort: "де́лать", frage: "Welches ist der perfektive Partner?", optionen: ["сде́лать", "поде́лать", "наде́лать", "де́лал"], richtig: 0, erklaerung: "де́лать / сде́лать." },
        { typ: "mc", wort: "говори́ть", frage: "Welches Verb ist der perfektive Partner (sagen)?", optionen: ["сказа́ть", "поговори́ть", "сговори́ть"], richtig: 0, erklaerung: "говори́ть / сказа́ть – ein ganz anderes Wort." },
        { typ: "mc", wort: "купи́ть", frage: "Welches ist der imperfektive Partner?", optionen: ["покупа́ть", "купа́ть", "скупи́ть"], richtig: 0, erklaerung: "покупа́ть / купи́ть." },
        { typ: "mc", wort: "уви́деть", frage: "Welcher Aspekt ist das?", optionen: ["perfektiv", "imperfektiv"], richtig: 0, erklaerung: "ви́деть → уви́деть (Vorsilbe у-)." },
        { typ: "mc", wort: "ждать", frage: "Welches ist der perfektive Partner?", optionen: ["подожда́ть", "прожда́ть", "сжда́ть"], richtig: 0, erklaerung: "ждать / подожда́ть." },
        { typ: "reihenfolge", frage: "Ordne das Paar: zuerst imperfektiv, dann perfektiv (bezahlen).", teile: ["плати́ть", "заплати́ть"], erklaerung: "плати́ть / заплати́ть." },
        { typ: "mc", frage: "Fehler finden: Welches Aspektpaar ist falsch?", optionen: ["чита́ть / счита́ть", "чита́ть / прочита́ть", "звони́ть / позвони́ть", "ду́мать / поду́мать"], richtig: 0, erklaerung: "Der Partner von чита́ть ist прочита́ть. счита́ть heißt „zählen“." }
      ]
    },
    {
      titel: "Aspekt in der Vergangenheit",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Signal", "Aspekt", "Beispiel"],
          zeilen: [
            ["до́лго, весь день", "imperfektiv", "Я до́лго ждал."],
            ["ча́сто, ка́ждый день, всегда́", "imperfektiv", "Ра́ньше я ча́сто звони́л ма́ме."],
            ["уже́, наконе́ц", "perfektiv", "Я уже́ купи́л хлеб."],
            ["ein Ergebnis zählt", "perfektiv", "Он сказа́л „да“."]
          ]
        },
        {
          typ: "text",
          html: "<p>Die Vergangenheit bildest du bei beiden Aspekten gleich: -л, -ла, -ли. купи́ть → купи́л, сказа́ть → сказа́л. " +
            "<strong>ка́ждый день</strong> = jeden Tag, <strong>весь день</strong> = den ganzen Tag.</p>"
        }
      ],
      merke: [
        "до́лго, ча́сто, ка́ждый день → imperfektiv.",
        "уже́, наконе́ц, Ergebnis → perfektiv.",
        "Vergangenheit bei beiden: -л, -ла, -ли."
      ],
      aufgaben: [
        { typ: "mc", satz: "Я ___ купи́л хлеб.", frage: "„Ich habe schon Brot gekauft.“ Was passt?", optionen: ["уже́", "до́лго", "ча́сто"], richtig: 0, erklaerung: "уже́ + Ergebnis: perfektiv." },
        { typ: "mc", satz: "Ра́ньше я ка́ждый день ___ ма́ме.", frage: "„Früher habe ich Mama jeden Tag angerufen.“ Welche Form passt?", optionen: ["звони́л", "позвони́л"], richtig: 0, erklaerung: "ка́ждый день = Wiederholung: imperfektiv." },
        { typ: "mc", satz: "Наконе́ц он ___ письмо́.", frage: "„Endlich hat er den Brief geschrieben.“ Welche Form passt?", optionen: ["написа́л", "писа́л"], richtig: 0, erklaerung: "наконе́ц + Ergebnis: perfektiv." },
        { typ: "mc", satz: "Мы ___ жда́ли тебя́.", frage: "„Wir haben lange auf dich gewartet.“ Was passt?", optionen: ["до́лго", "уже́", "наконе́ц"], richtig: 0, erklaerung: "Dauer: до́лго + imperfektiv." },
        { typ: "mc", satz: "Ма́ма ___ : „Сади́тесь!“", frage: "„Mama sagte: Setzt euch!“ Welche Form passt?", optionen: ["сказа́ла", "говори́ла"], richtig: 0, erklaerung: "Einmal gesagt, mit konkretem Inhalt: perfektiv." },
        { typ: "input", satz: "Я уже́ прочита́л э́ту кни́гу.", frage: "Übersetze ins Deutsche.", antworten: ["Ich habe dieses Buch schon gelesen", "Ich habe das Buch schon gelesen", "Ich habe dieses Buch schon ausgelesen", "Ich habe das Buch schon ausgelesen"], erklaerung: "уже́ + perfektiv." },
        { typ: "input", satz: "Он весь день рабо́тал.", frage: "Übersetze ins Deutsche.", antworten: ["Er hat den ganzen Tag gearbeitet", "Er arbeitete den ganzen Tag"], erklaerung: "весь день = den ganzen Tag (imperfektiv)." },
        { typ: "reihenfolge", frage: "Bilde: „Ich habe schon alles gemacht.“", teile: ["Я", "уже́", "всё", "сде́лал."], erklaerung: "уже́ + perfektiv." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz passt nicht zum Signalwort?", optionen: ["Я ка́ждый день позвони́л ма́ме.", "Я ка́ждый день звони́л ма́ме.", "Я уже́ позвони́л ма́ме.", "Я до́лго звони́л ма́ме."], richtig: 0, erklaerung: "ка́ждый день = Wiederholung, also imperfektiv: звони́л." }
      ]
    },
    {
      titel: "Perfektive Verben haben keine Gegenwart",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["", "imperfektiv", "perfektiv"],
          zeilen: [
            ["Gegenwart", "я чита́ю (ich lese)", "–"],
            ["Zukunft", "я бу́ду чита́ть", "я прочита́ю (ich werde lesen, fertig)"],
            ["Vergangenheit", "я чита́л", "я прочита́л"]
          ]
        },
        {
          typ: "text",
          html: "<p>Was gerade passiert, ist immer ein Vorgang, deshalb haben perfektive Verben <strong>keine Gegenwart</strong>. " +
            "Ihre „Gegenwartsformen“ bedeuten <strong>Zukunft</strong>: я куплю́ (ich werde kaufen), я скажу́, я напишу́. " +
            "Deshalb war Я позвоню́ in Lektion 24 Zukunft.</p>"
        },
        {
          typ: "tabelle",
          titel: "Häufige Formen",
          kopf: ["Infinitiv", "я", "ты"],
          zeilen: [
            ["купи́ть", "куплю́", "ку́пишь"],
            ["сказа́ть", "скажу́", "ска́жешь"],
            ["написа́ть", "напишу́", "напи́шешь"],
            ["сде́лать", "сде́лаю", "сде́лаешь"],
            ["уви́деть", "уви́жу", "уви́дишь"]
          ]
        }
      ],
      merke: [
        "perfektiv + Gegenwartsendung = Zukunft: куплю́ = ich werde kaufen.",
        "Nie: бу́ду купи́ть."
      ],
      aufgaben: [
        { typ: "mc", satz: "За́втра я куплю́ хлеб.", frage: "Wann wird gekauft?", optionen: ["morgen (Zukunft)", "jetzt gerade", "gestern"], richtig: 0, erklaerung: "купи́ть ist perfektiv: куплю́ = Zukunft." },
        { typ: "mc", satz: "Я тебе́ ___ за́втра.", frage: "„Ich sage es dir morgen.“ Welche Form passt?", optionen: ["скажу́", "сказа́л", "бу́ду сказа́ть", "говорю́"], richtig: 0, erklaerung: "Zukunft perfektiv: скажу́." },
        { typ: "mc", frage: "„Ich werde einen Brief schreiben (fertig).“ Was ist richtig?", optionen: ["Я напишу́ письмо́.", "Я бу́ду написа́ть письмо́.", "Я пишу́ письмо́."], richtig: 0, erklaerung: "perfektiv: напишу́. бу́ду + perfektiv gibt es nicht." },
        { typ: "mc", satz: "Ты ___ ?", frage: "„Wirst du es machen (erledigen)?“ Welche Form passt?", optionen: ["сде́лаешь", "сде́лаю", "сде́лал", "де́лаю"], richtig: 0, erklaerung: "ты сде́лаешь = du wirst erledigen." },
        { typ: "input", satz: "Я тебе́ напишу́.", frage: "Übersetze ins Deutsche.", antworten: ["Ich schreibe dir", "Ich werde dir schreiben"], erklaerung: "напишу́ = Zukunft." },
        { typ: "reihenfolge", frage: "Bilde: „Ich werde dich morgen sehen.“", teile: ["За́втра", "я", "тебя́", "уви́жу."], erklaerung: "уви́жу = ich werde sehen." },
        { typ: "mc", frage: "Fehler finden: Welche Zukunftsform ist falsch?", optionen: ["я бу́ду купи́ть", "я куплю́", "я бу́ду покупа́ть", "я скажу́"], richtig: 0, erklaerung: "бу́ду nur mit imperfektiven Verben." }
      ]
    }
  ],
  details: {
    aspekt: {
      titel: "Ein Bild für die Aspekte",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Stell dir einen Film vor. <strong>Imperfektiv</strong> ist die Kamera, die mitläuft: Man sieht jemanden lesen, man weiß nicht, wie es ausgeht. " +
            "<strong>Perfektiv</strong> ist das Foto am Ende: Das Buch ist zu, fertig gelesen.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Deutsch", "Russisch"],
          zeilen: [
            ["Ich war gerade am Lesen, als …", "Я чита́л, когда́ …"],
            ["Ich habe das Buch ausgelesen.", "Я прочита́л кни́гу."],
            ["Ich lese jeden Tag.", "Я чита́ю ка́ждый день."],
            ["Ich lese das Buch morgen zu Ende.", "Я прочита́ю кни́гу за́втра."]
          ]
        },
        {
          typ: "text",
          html: "<p>Im Deutschen hilft manchmal „aus-“, „fertig“ oder „zu Ende“, um den perfektiven Sinn zu spüren.</p>"
        }
      ],
      merke: ["imperfektiv = Film, perfektiv = Foto vom Ergebnis."]
    }
  },
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Welche Reihe enthält nur perfektive Verben?", optionen: ["сде́лать, купи́ть, сказа́ть", "де́лать, покупа́ть, говори́ть", "сде́лать, покупа́ть, говори́ть"], richtig: 0, erklaerung: "Ergebnis-Verben: сде́лать, купи́ть, сказа́ть." },
      { typ: "input", satz: "Я до́лго ду́мал и наконе́ц сказа́л „да“.", frage: "Übersetze ins Deutsche.", antworten: ["Ich habe lange nachgedacht und endlich ja gesagt", "Ich dachte lange nach und sagte endlich ja", "Ich habe lange überlegt und endlich ja gesagt", "Ich habe lange nachgedacht und schließlich ja gesagt", "Ich habe lange gedacht und endlich ja gesagt"], erklaerung: "до́лго ду́мал (Dauer, imperfektiv), сказа́л (Ergebnis, perfektiv)." }
    ]
  },
  wiederholung: [
    { lektion: "24", typ: "mc", satz: "За́втра я ___ рабо́тать.", frage: "„Morgen werde ich arbeiten.“ Was passt?", optionen: ["бу́ду", "бу́дет", "бу́дешь", "бы́ло"], richtig: 0, erklaerung: "я бу́ду." },
    { lektion: "24", typ: "mc", satz: "Я позвоню́ че́рез ___ .", frage: "„Ich rufe in einer Woche an.“ Welche Form passt?", optionen: ["неде́лю", "неде́ля", "неде́ли", "неде́ле"], richtig: 0, erklaerung: "че́рез + Akkusativ: неде́лю." },
    { lektion: "22", typ: "mc", satz: "Мой брат ___ пла́вать.", frage: "„Mein Bruder kann schwimmen.“ (gelernt) Was passt?", optionen: ["уме́ет", "мо́жет", "хо́чет"], richtig: 0, erklaerung: "Fähigkeit: уме́ть." },
    { lektion: "20", typ: "mc", satz: "Я звоню́ ___ .", frage: "„Ich rufe den Bruder an.“ Welche Form passt?", optionen: ["бра́ту", "бра́та", "бра́те", "брат"], richtig: 0, erklaerung: "звони́ть + Dativ, männlich: + у." }
  ]
});
