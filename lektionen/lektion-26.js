// Lektion 26: Aspekte II. Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 32 (начина́ть, пойти́, пое́хать, смочь, проси́ть, объясня́ть, ра́но, поста́вить, до́лго, уда́ча …) und früher.
// Neu eingeführt: когда́ als Nebensatz („als, wenn“), начина́ть/продолжа́ть + imperfektiver Infinitiv, Ты когда́-нибудь …? (feste Wendung).
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "26",
  einleitung:
    "<p>In Lektion 25 hast du gesehen: imperfektiv = Vorgang, perfektiv = Ergebnis. Jetzt übst du, den Aspekt in typischen Situationen zu <strong>wählen</strong>: " +
    "in der Zukunft, in Erzählungen, nach Modalwörtern und in Fragen. Keine Sorge, wenn es nicht sofort sitzt: Auch Fortgeschrittene greifen hier manchmal daneben.</p>",
  abschnitte: [
    {
      titel: "Zukunft: бу́ду чита́ть oder прочита́ю?",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["imperfektiv: бу́ду + Infinitiv", "perfektiv: einfache Form"],
          zeilen: [
            ["За́втра я <b>бу́ду писа́ть</b> пи́сьма. (Ich werde mit Briefen beschäftigt sein.)", "За́втра я <b>напишу́</b> письмо́. (Morgen ist der Brief fertig.)"],
            ["Я <b>бу́ду звони́ть</b> тебе́ ка́ждый день.", "Я <b>позвоню́</b> тебе́ ве́чером."],
            ["Что ты <b>бу́дешь де́лать</b> ле́том?", "Что ты <b>сде́лаешь</b>?"]
          ]
        },
        {
          typ: "text",
          html: "<p>Gleiche Regel wie in der Vergangenheit: Dauer und Wiederholung → бу́ду + imperfektiv, ein Ergebnis oder ein einmaliges Ereignis → perfektiv.</p>"
        }
      ],
      merke: [
        "Dauer, Wiederholung: бу́ду чита́ть.",
        "einmal, Ergebnis: прочита́ю.",
        "Nie бу́ду + perfektiv."
      ],
      aufgaben: [
        { typ: "input", satz: "Я ___ тебе́ ка́ждый день.", frage: "„Ich werde dich jeden Tag anrufen.“ Setze звони́ть oder позвони́ть in der Zukunft ein.", antworten: ["бу́ду звони́ть"], erklaerung: "Wiederholung (ка́ждый день): бу́ду + imperfektiv." },
        { typ: "input", satz: "Я ___ тебе́ ве́чером.", frage: "„Ich rufe dich heute Abend an.“ (einmal) Setze звони́ть oder позвони́ть in der Zukunft ein.", antworten: ["позвоню́"], erklaerung: "Einmal: perfektiv, позвоню́ (ohne бу́ду)." },
        { typ: "mc", satz: "Что ты ___ ле́том?", frage: "„Was wirst du im Sommer machen?“ (allgemein) Was passt?", optionen: ["бу́дешь де́лать", "сде́лаешь", "бу́дешь сде́лать"], richtig: 0, erklaerung: "Allgemein, über eine Zeitspanne: imperfektiv." },
        { typ: "raster", frage: "Bilde die Zukunft: einmal mit бу́ду + imperfektiv (Dauer), einmal perfektiv (Ergebnis).", kopf: ["Person · Verbpaar", "Dauer", "Ergebnis"], zeilen: [["я · чита́ть / прочита́ть", ["бу́ду чита́ть", "я бу́ду чита́ть"], ["прочита́ю", "я прочита́ю"]], ["ты · де́лать / сде́лать", ["бу́дешь де́лать", "ты бу́дешь де́лать"], ["сде́лаешь", "ты сде́лаешь"]], ["я · писа́ть / написа́ть", ["бу́ду писа́ть", "я бу́ду писа́ть"], ["напишу́", "я напишу́"]]], erklaerung: "Dauer: бу́ду + imperfektiver Infinitiv. Ergebnis: perfektives Verb mit Gegenwartsendung, nie mit бу́ду." },
        { typ: "input", satz: "Ле́том я бу́ду мно́го чита́ть.", frage: "Übersetze ins Deutsche.", antworten: ["Im Sommer werde ich viel lesen", "Im Sommer lese ich viel"], erklaerung: "мно́го чита́ть = Vorgang, imperfektiv." },
        { typ: "reihenfolge", frage: "Bilde: „Ich kaufe morgen Brot.“ (einmal)", teile: ["За́втра", "я", "куплю́", "хлеб."], erklaerung: "купи́ть perfektiv: куплю́ = Zukunft." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz über die Zukunft ist falsch?", optionen: ["Я бу́ду сказа́ть.", "Я скажу́.", "Я бу́ду говори́ть.", "Я бу́ду ждать."], richtig: 0, erklaerung: "сказа́ть ist perfektiv: скажу́, nie бу́ду сказа́ть." }
      ]
    },
    {
      titel: "Erzählen: nacheinander oder gleichzeitig?",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Situation", "Aspekt", "Beispiel"],
          zeilen: [
            ["Ereignisse nacheinander", "perfektiv", "Он <b>купи́л</b> хлеб, <b>сказа́л</b> „спаси́бо“ и <b>пошёл</b> домо́й."],
            ["zwei Vorgänge gleichzeitig", "imperfektiv", "Когда́ я <b>чита́л</b>, ма́ма <b>гото́вила</b>."],
            ["Vorgang wird unterbrochen", "imperf. + perf.", "Когда́ я <b>чита́л</b>, <b>позвони́л</b> брат."]
          ]
        },
        {
          typ: "text",
          html: "<p>In einer Erzählung treiben perfektive Verben die Handlung voran: erst das, dann das. Imperfektive Verben malen den Hintergrund. " +
            "<strong>когда́</strong> heißt hier „als“ oder „während“.</p>"
        }
      ],
      merke: [
        "nacheinander: perfektiv (купи́л, сказа́л …).",
        "gleichzeitig, Hintergrund: imperfektiv (чита́л, гото́вила).",
        "Когда́ я чита́л, позвони́л брат. = Hintergrund + Ereignis."
      ],
      aufgaben: [
        { typ: "input", satz: "Когда́ я ___ , ма́ма гото́вила.", frage: "„Während ich las, kochte Mama.“ Setze чита́ть oder прочита́ть in der Vergangenheit ein.", antworten: ["чита́л", "чита́ла"], erklaerung: "Gleichzeitig, Hintergrund: imperfektiv чита́л." },
        { typ: "input", satz: "Когда́ я чита́л, ___ брат.", frage: "„Als ich las, rief mein Bruder an.“ Setze звони́ть oder позвони́ть in der Vergangenheit ein.", antworten: ["позвони́л"], erklaerung: "Ein Ereignis unterbricht: perfektiv позвони́л." },
        { typ: "input", satz: "Она́ ___ письмо́ и пошла́ на по́чту.", frage: "„Sie schrieb den Brief und ging zur Post.“ Setze писа́ть oder написа́ть in der Vergangenheit ein.", antworten: ["написа́ла"], erklaerung: "Nacheinander: perfektiv, она́: написа́ла." },
        { typ: "mc", frage: "Welcher Satz erzählt zwei Ereignisse nacheinander?", optionen: ["Он сде́лал рабо́ту и позвони́л ма́ме.", "Он де́лал рабо́ту и звони́л ма́ме.", "Когда́ он де́лал рабо́ту, ма́ма гото́вила."], richtig: 0, erklaerung: "Zwei perfektive Verben = erst das eine, dann das andere." },
        { typ: "input", satz: "Когда́ мы е́ли, пришёл Ди́ма.", frage: "Übersetze ins Deutsche.", antworten: ["Als wir aßen, kam Dima", "Während wir aßen, kam Dima", "Als wir gegessen haben, kam Dima", "Während wir gegessen haben, ist Dima gekommen", "Als wir aßen, ist Dima gekommen"], erklaerung: "е́ли = Hintergrund, пришёл = Ereignis." },
        { typ: "reihenfolge", frage: "Bilde: „Sie kaufte Brot und sagte danke.“", teile: ["Она́", "купи́ла", "хлеб", "и", "сказа́ла", "„спаси́бо“."], erklaerung: "Zwei Ereignisse nacheinander: perfektiv." }
      ]
    },
    {
      titel: "Nach Modalwörtern und anfangen",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch", "Warum?"],
          zeilen: [
            ["Мо́жно <b>посмотре́ть</b>?", "Darf ich mal sehen?", "einmal: perfektiv"],
            ["Я хочу́ <b>купи́ть</b> хлеб.", "Ich will Brot kaufen.", "konkret, einmal: perfektiv"],
            ["Я люблю́ <b>чита́ть</b>.", "Ich lese gern.", "allgemein: imperfektiv"],
            ["Он на́чал <b>рабо́тать</b>.", "Er hat angefangen zu arbeiten.", "nach начина́ть: imperfektiv"],
            ["Продолжа́й <b>чита́ть</b>!", "Lies weiter!", "nach продолжа́ть: imperfektiv"]
          ]
        },
        {
          typ: "text",
          html: "<p>Nach хоте́ть, мочь, на́до und мо́жно entscheidet wieder die Bedeutung: konkret und einmal → perfektiv, allgemein oder regelmäßig → imperfektiv. " +
            "Nach <strong>начина́ть</strong> (anfangen) und <strong>продолжа́ть</strong> (weitermachen) steht <strong>immer imperfektiv</strong>, weil es um den Vorgang geht. " +
            "Ebenso nach люби́ть.</p>"
        }
      ],
      merke: [
        "konkret, einmal: Я хочу́ купи́ть …",
        "allgemein, gern: Я люблю́ чита́ть.",
        "начина́ть / продолжа́ть + immer imperfektiv."
      ],
      aufgaben: [
        { typ: "input", satz: "Он на́чал ___ .", frage: "„Er fing an zu schreiben.“ Setze писа́ть oder написа́ть ein.", antworten: ["писа́ть"], erklaerung: "Nach начина́ть immer imperfektiv: писа́ть." },
        { typ: "mc", satz: "Мо́жно ___ ?", frage: "„Darf ich mal schauen?“ Was passt?", optionen: ["посмотре́ть", "смотре́ть"], richtig: 0, erklaerung: "Einmal kurz: perfektiv." },
        { typ: "mc", satz: "Я люблю́ ___ .", frage: "„Ich koche gern.“ Was passt?", optionen: ["гото́вить", "пригото́вить"], richtig: 0, erklaerung: "Allgemein, gern: imperfektiv." },
        { typ: "mc", satz: "Мне на́до ___ ма́ме.", frage: "„Ich muss Mama (jetzt einmal) anrufen.“ Was passt?", optionen: ["позвони́ть", "звони́ть"], richtig: 0, erklaerung: "Konkret, einmal: perfektiv." },
        { typ: "mc", satz: "Мы продолжа́ем ___ .", frage: "„Wir arbeiten weiter.“ Was passt?", optionen: ["рабо́тать", "порабо́тать"], richtig: 0, erklaerung: "Nach продолжа́ть: imperfektiv." },
        { typ: "input", satz: "Я хочу́ купи́ть пода́рок ма́ме.", frage: "Übersetze ins Deutsche.", antworten: ["Ich will Mama ein Geschenk kaufen", "Ich möchte Mama ein Geschenk kaufen", "Ich will ein Geschenk für Mama kaufen", "Ich möchte ein Geschenk für Mama kaufen", "Ich will meiner Mutter ein Geschenk kaufen", "Ich möchte meiner Mutter ein Geschenk kaufen"], erklaerung: "купи́ть: konkret, einmal. пода́рок = Geschenk." },
        { typ: "reihenfolge", frage: "Bilde: „Mama fing an zu kochen.“", teile: ["Ма́ма", "начала́", "гото́вить."], erklaerung: "начина́ть + imperfektiv." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz mit начина́ть ist falsch?", optionen: ["Я на́чал прочита́ть кни́гу.", "Я на́чал чита́ть кни́гу.", "Он на́чал рабо́тать.", "Мы на́чали гото́вить."], richtig: 0, erklaerung: "Nach начина́ть immer imperfektiv: чита́ть." }
      ]
    },
    {
      titel: "Fragen: Hast du schon mal …?",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch", "Aspekt"],
          zeilen: [
            ["Ты <b>чита́л</b> э́ту кни́гу?", "Hast du dieses Buch (je) gelesen?", "imperfektiv: ob überhaupt"],
            ["Ты <b>прочита́л</b> кни́гу?", "Hast du das Buch (schon) fertig gelesen?", "perfektiv: Ergebnis"],
            ["Ты когда́-нибудь был в Москве́?", "Warst du schon mal in Moskau?", "feste Wendung"],
            ["Кто тебе́ <b>сказа́л</b>?", "Wer hat es dir gesagt?", "perfektiv: einmal"]
          ]
        },
        {
          typ: "text",
          html: "<p>Fragt man nur, <strong>ob</strong> etwas überhaupt einmal passiert ist, nimmt man meist imperfektiv. " +
            "Fragt man nach dem <strong>Ergebnis</strong> (fertig? erledigt?), perfektiv. <strong>когда́-нибудь</strong> = jemals, schon mal.</p>"
        }
      ],
      merke: [
        "ob überhaupt (je): Ты чита́л …?",
        "fertig?: Ты прочита́л …?",
        "когда́-нибудь = jemals, schon mal."
      ],
      aufgaben: [
        { typ: "mc", satz: "Ты ___ э́тот фильм?", frage: "„Hast du diesen Film (je) gesehen?“ Was passt?", optionen: ["смотре́л", "посмотре́л"], richtig: 0, erklaerung: "Ob überhaupt: imperfektiv. Ты посмотре́л? würde fragen, ob du ihn schon fertig gesehen hast." },
        { typ: "input", satz: "Ты уже́ ___ рабо́ту?", frage: "„Hast du die Arbeit schon erledigt?“ Setze де́лать oder сде́лать in der Vergangenheit ein.", antworten: ["сде́лал", "сде́лала"], erklaerung: "Ergebnis (уже́): perfektiv сде́лал." },
        { typ: "mc", satz: "Ты когда́-нибудь был в Ташке́нте?", frage: "Was wird gefragt?", optionen: ["Warst du schon mal in Taschkent?", "Wann warst du in Taschkent?", "Fährst du bald nach Taschkent?"], richtig: 0, erklaerung: "когда́-нибудь = jemals." },
        { typ: "input", satz: "Кто тебе́ сказа́л?", frage: "Übersetze ins Deutsche.", antworten: ["Wer hat es dir gesagt", "Wer hat dir das gesagt", "Wer sagte es dir", "Wer hat dir gesagt"], erklaerung: "сказа́ть: einmal, perfektiv." },
        { typ: "reihenfolge", frage: "Bilde: „Hast du schon Brot gekauft?“", teile: ["Ты", "уже́", "купи́л", "хлеб?"], erklaerung: "Ergebnis: perfektiv." }
      ]
    },
    {
      titel: "кто́-то oder кто́-нибудь?",
      erklaerung: [
        {
          typ: "text",
          html: "<p><strong>-то</strong> = ein bestimmtes, aber unbekanntes: Es hat wirklich jemand angerufen, ich weiß nur nicht wer. " +
            "<strong>-нибудь</strong> = irgendein, egal welches, oder ob überhaupt: in Fragen, Bitten und in der Zukunft.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["", "-то (bestimmt)", "-нибудь (irgendein)"],
          zeilen: [
            ["кто", "кто́-то = jemand", "кто́-нибудь = irgendwer"],
            ["что", "что́-то = etwas", "что́-нибудь = irgendetwas"],
            ["где", "где́-то = irgendwo", "где́-нибудь = irgendwo (egal wo)"],
            ["когда́", "когда́-то = früher einmal", "когда́-нибудь = jemals, irgendwann"]
          ]
        },
        {
          typ: "tabelle",
          kopf: ["-то", "-нибудь"],
          zeilen: [
            ["Кто́-то звони́л. (Jemand hat angerufen.)", "Кто́-нибудь звони́л? (Hat irgendwer angerufen?)"],
            ["Я что́-то слы́шал. (Ich habe etwas gehört.)", "Купи́ что́-нибудь. (Kauf irgendwas.)"]
          ]
        }
      ],
      merke: [
        "-то: bestimmt, aber unbekannt (meist Aussage): Кто́-то звони́л.",
        "-нибудь: egal wer, ob überhaupt (Frage, Bitte, Zukunft): Кто́-нибудь звони́л?",
        "когда́-то = früher einmal, когда́-нибудь = jemals."
      ],
      aufgaben: [
        { typ: "mc", satz: "___ звони́л, но я не зна́ю кто.", frage: "Was passt?", optionen: ["Кто́-то", "Кто́-нибудь"], richtig: 0, erklaerung: "Jemand hat wirklich angerufen: кто́-то." },
        { typ: "mc", satz: "___ звони́л?", frage: "„Hat irgendwer angerufen?“", optionen: ["Кто́-нибудь", "Кто́-то"], richtig: 0, erklaerung: "Frage, ob überhaupt jemand: кто́-нибудь." },
        { typ: "input", satz: "Купи́ ___ на обе́д.", frage: "„Kauf irgendwas zum Mittagessen.“ Ergänze.", antworten: ["что́-нибудь"], erklaerung: "Bitte, egal was: что́-нибудь." },
        { typ: "input", satz: "Я что́-то слы́шал.", frage: "Übersetze ins Deutsche.", antworten: ["Ich habe etwas gehört", "Ich hörte etwas"], erklaerung: "что́-то = etwas (Bestimmtes)." },
        { typ: "input", satz: "Он ___ жил в Ташке́нте.", frage: "„Er hat früher einmal in Taschkent gelebt.“ Ergänze.", antworten: ["когда́-то"], erklaerung: "когда́-то = früher einmal." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Welcher Satz ist richtig?", optionen: ["Ра́ньше я ча́сто звони́л ба́бушке, а вчера́ позвони́л опя́ть.", "Ра́ньше я ча́сто позвони́л ба́бушке, а вчера́ звони́л опя́ть.", "Ра́ньше я ча́сто бу́ду звони́ть ба́бушке."], richtig: 0, erklaerung: "ча́сто: imperfektiv; gestern einmal: perfektiv." },
      { typ: "input", satz: "Когда́ я пришёл, все уже́ е́ли.", frage: "Übersetze ins Deutsche.", antworten: ["Als ich kam, aßen schon alle", "Als ich ankam, aßen schon alle", "Als ich kam, haben schon alle gegessen", "Als ich gekommen bin, haben alle schon gegessen", "Als ich kam, aßen alle schon"], erklaerung: "пришёл = Ereignis (perfektiv), е́ли = Hintergrund (imperfektiv)." }
    ]
  },
  wiederholung: [
    { lektion: "25", typ: "mc", wort: "писа́ть", frage: "Welches ist der perfektive Partner?", optionen: ["написа́ть", "прописа́ть", "списа́ть", "писа́л"], richtig: 0, erklaerung: "писа́ть / написа́ть." },
    { lektion: "25", typ: "mc", satz: "Я ___ купи́л хлеб.", frage: "„Ich habe schon Brot gekauft.“ Was passt?", optionen: ["уже́", "до́лго", "ча́сто"], richtig: 0, erklaerung: "уже́ + Ergebnis: perfektiv." },
    { lektion: "24", typ: "mc", satz: "У нас ___ го́сти.", frage: "„Wir werden Gäste haben.“ Was passt?", optionen: ["бу́дут", "бу́дет", "бу́дем", "бы́ли"], richtig: 0, erklaerung: "Mehrere Gäste: бу́дут." },
    { lektion: "21", typ: "mc", satz: "Я живу́ с ___ .", frage: "„Ich wohne mit dem Bruder.“ Welche Form passt?", optionen: ["бра́том", "бра́та", "бра́ту", "бра́те"], richtig: 0, erklaerung: "с + Instrumental, männlich: -ом." }
  ]
});
