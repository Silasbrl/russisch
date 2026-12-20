// Lektion 39 (Modul 3, B1): Sätze ohne „ich“: unpersönlich, „man“ und Passiv. Ergänzung ohne Wortblock.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "39",
  einleitung:
    "<p>Viele russische Sätze haben kein Subjekt im Nominativ. Du kennst schon Мне хо́лодно und Меня́ зову́т. Hier kommen die übrigen Muster, die man auf B1 sicher verstehen und benutzen sollte.</p>",
  abschnitte: [
    {
      titel: "Мне не спи́тся: Dativ + Verb",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Мне не спи́тся.", "Ich kann nicht einschlafen."],
            ["Мне хо́чется пить.", "Ich habe Durst / Lust zu trinken."],
            ["Мне ка́жется, что …", "Mir scheint, dass … / Ich glaube, …"],
            ["Мне повезло́!", "Ich hatte Glück!"],
            ["Тебе́ везёт!", "Du hast (immer) Glück!"],
            ["Нам не хвата́ет вре́мени.", "Uns fehlt Zeit. (+ Genitiv)"]
          ]
        },
        {
          typ: "text",
          html: "<p>Die Person steht im <strong>Dativ</strong>, das Verb in der 3. Person Einzahl, in der Vergangenheit sächlich: Мне не спало́сь. Мне повезло́.</p>"
        }
      ],
      merke: [
        "Dativ + Verb (3. Person, Vergangenheit sächlich): Мне не спи́тся, мне повезло́.",
        "Мне ка́жется, что … = Ich glaube, … Нам не хвата́ет + Genitiv = uns fehlt."
      ],
      aufgaben: [
        { typ: "input", satz: "Мне ка́жется, что он прав.", frage: "Übersetze ins Deutsche.", antworten: ["Mir scheint, dass er recht hat", "Ich glaube, er hat recht", "Ich glaube, dass er recht hat", "Mir scheint, er hat recht", "Ich habe das Gefühl, dass er recht hat"], erklaerung: "Мне ка́жется = mir scheint." },
        { typ: "input", satz: "___ повезло́!", frage: "„Wir hatten Glück!“", antworten: ["Нам"], erklaerung: "Person im Dativ: нам." },
        { typ: "mc", frage: "„Ich konnte gestern nicht einschlafen.“", optionen: ["Мне вчера́ не спало́сь.", "Я вчера́ не спало́сь.", "Мне вчера́ не спал."], richtig: 0, erklaerung: "Dativ + sächliche Vergangenheit: спало́сь." },
        { typ: "input", satz: "Нам не хвата́ет ___ .", frage: "„Uns fehlt Geld.“ (де́ньги)", antworten: ["де́нег"], erklaerung: "не хвата́ет + Genitiv: де́нег." }
      ]
    },
    {
      titel: "„Man“: Говоря́т, что … Здесь не ку́рят.",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Für das deutsche „man“ nimmt das Russische oft die <strong>3. Person Mehrzahl ohne Subjekt</strong>. Das kennst du schon aus Меня́ зову́т (wörtlich: man ruft mich).</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Говоря́т, что за́втра бу́дет дождь.", "Man sagt, dass es morgen regnet."],
            ["Здесь не ку́рят.", "Hier raucht man nicht."],
            ["Тебе́ звони́ли.", "Jemand hat dich angerufen. / Man hat dich angerufen."],
            ["Как э́то пи́шут?", "Wie schreibt man das?"]
          ]
        }
      ],
      merke: [
        "man = 3. Person Mehrzahl ohne Subjekt: Говоря́т, что … Здесь не ку́рят.",
        "Тебе́ звони́ли. = Jemand hat dich angerufen."
      ],
      aufgaben: [
        { typ: "input", satz: "Говоря́т, что он жени́лся.", frage: "Übersetze ins Deutsche.", antworten: ["Man sagt, dass er geheiratet hat", "Man sagt, er hat geheiratet", "Es heißt, er hat geheiratet", "Es heißt, dass er geheiratet hat", "Angeblich hat er geheiratet"], erklaerung: "Говоря́т = man sagt." },
        { typ: "input", satz: "Тебе́ ___ .", frage: "„Jemand hat dich angerufen.“ (звони́ть)", antworten: ["звони́ли"], erklaerung: "3. Person Mehrzahl ohne Subjekt: звони́ли." },
        { typ: "input", frage: "„Wie schreibt man das?“ Schreib es auf Russisch.", antworten: ["Как э́то пи́шут", "Как пи́шут э́то"], erklaerung: "man schreibt = пи́шут." }
      ]
    },
    {
      titel: "Passiv: Магази́н открыва́ется, дом постро́ен",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Form", "Bau", "Beispiel"],
          zeilen: [
            ["Vorgang, wiederholt", "imperfektives Verb + -ся", "Магази́н открыва́ется в во́семь. (Der Laden öffnet um acht.)"],
            ["Ergebnis", "Kurzform -н / -т", "Письмо́ напи́сано. (Der Brief ist geschrieben.) Дом постро́ен в 1990 году́."],
            ["von wem?", "Instrumental", "Письмо́ напи́сано ба́бушкой. (von Oma)"]
          ]
        },
        {
          typ: "text",
          html: "<p>Die Kurzform richtet sich nach dem Nomen: Дом постро́ен, шко́ла постро́ена, письмо́ напи́сано, дома́ постро́ены. Im Gespräch sagt man oft lieber aktiv: Ба́бушка написа́ла письмо́.</p>"
        }
      ],
      merke: [
        "Vorgang: imperfektiv + -ся: Магази́н открыва́ется.",
        "Ergebnis: Kurzform: Письмо́ напи́сано, дом постро́ен.",
        "von wem: Instrumental: напи́сано ба́бушкой."
      ],
      aufgaben: [
        { typ: "raster", frage: "Setze постро́ен in der richtigen Form ein.", kopf: ["Nomen", "постро́ен"], zeilen: [["дом", ["постро́ен"]], ["шко́ла", ["постро́ена"]], ["зда́ние", ["постро́ено"]], ["дома́", ["постро́ены"]]], erklaerung: "Kurzform wie ein Adjektiv: -а, -о, -ы." },
        { typ: "input", satz: "Апте́ка ___ в де́вять.", frage: "„Die Apotheke öffnet um neun.“ (открыва́ться)", antworten: ["открыва́ется"], erklaerung: "Wiederholter Vorgang: открыва́ется." },
        { typ: "input", satz: "Э́то письмо́ напи́сано ба́бушкой.", frage: "Übersetze ins Deutsche.", antworten: ["Dieser Brief ist von Oma geschrieben", "Dieser Brief wurde von Oma geschrieben", "Der Brief ist von Oma geschrieben", "Der Brief wurde von Oma geschrieben", "Dieser Brief wurde von der Oma geschrieben"], erklaerung: "Instrumental = von wem." },
        { typ: "mc", wort: "напи́сано", frage: "Fehler finden: Welcher Satz ist falsch?", optionen: ["Письмо́ напи́сан.", "Письмо́ напи́сано.", "Кни́га напи́сана."], richtig: 0, erklaerung: "письмо́ ist sächlich: напи́сано." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "luecken", frage: "„Ich glaube, der Laden ist schon geschlossen.“", text: "Мне {1}, что магази́н уже́ {2}.", luecken: [["ка́жется"], ["закры́т"]], erklaerung: "Мне ка́жется + Kurzform закры́т." }
    ]
  },
  wiederholung: [
    { lektion: "20", typ: "input", satz: "Мне ___ .", frage: "„Mir ist kalt.“", antworten: ["хо́лодно"], erklaerung: "Dativ + хо́лодно." },
    { lektion: "13", typ: "input", satz: "Магази́н ___ .", frage: "„Der Laden ist geschlossen.“", antworten: ["закры́т"], erklaerung: "Kurzform männlich." },
    { lektion: "22", typ: "input", satz: "Мне ___ де́лать.", frage: "„Ich habe nichts zu tun.“", antworten: ["не́чего"], erklaerung: "Dativ + не́чего + Infinitiv." }
  ]
});
