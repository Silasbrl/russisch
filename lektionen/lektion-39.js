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
        { typ: "input", satz: "Нам не хвата́ет ___ .", frage: "„Uns fehlt Geld.“ (де́ньги)", antworten: ["де́нег"], erklaerung: "не хвата́ет + Genitiv: де́нег." },
        { typ: "input", satz: "___ хо́чется спать.", frage: "„Ich möchte schlafen (mir ist nach Schlafen).“", antworten: ["Мне"], erklaerung: "Dativ + хо́чется." },
        { typ: "input", satz: "Тебе́ ___ !", frage: "„Du hast (immer) Glück!“", antworten: ["везёт"], erklaerung: "Dativ + везёт." },
        { typ: "input", satz: "Мне не хвата́ет ___ .", frage: "„Mir fehlt Zeit.“ (вре́мя)", antworten: ["вре́мени"], erklaerung: "не хвата́ет + Genitiv: вре́мени." },
        { typ: "input", satz: "Ему́ не спи́тся.", frage: "Übersetze ins Deutsche.", antworten: ["Er kann nicht schlafen", "Er kann nicht einschlafen"], erklaerung: "Dativ + не спи́тся." },
        { typ: "raster", frage: "Setze die Person in den Dativ.", kopf: ["Person", "Dativ"], zeilen: [["я", ["мне"]], ["ты", ["тебе́"]], ["он", ["ему́"]], ["она́", ["ей"]], ["мы", ["нам"]]], erklaerung: "Diese Formen brauchst du für alle unpersönlichen Sätze." }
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
        { typ: "input", frage: "„Wie schreibt man das?“ Schreib es auf Russisch.", antworten: ["Как э́то пи́шут", "Как пи́шут э́то"], erklaerung: "man schreibt = пи́шут." },
        { typ: "input", satz: "Здесь ___ по-ру́сски.", frage: "„Hier spricht man Russisch.“", antworten: ["говоря́т"], erklaerung: "man = 3. Person Mehrzahl." },
        { typ: "input", satz: "В газе́те пи́шут, что бу́дет хо́лодно.", frage: "Übersetze ins Deutsche.", antworten: ["In der Zeitung steht, dass es kalt wird", "In der Zeitung steht, es wird kalt", "Die Zeitung schreibt, dass es kalt wird", "In der Zeitung schreibt man, dass es kalt wird"], erklaerung: "пи́шут = man schreibt." },
        { typ: "input", satz: "Вас ___ к телефо́ну.", frage: "„Man ruft Sie ans Telefon.“ (звать)", antworten: ["зову́т"], erklaerung: "3. Person Mehrzahl: зову́т." },
        { typ: "mc", frage: "„Man hat mir ein Buch geschenkt.“", optionen: ["Мне подари́ли кни́гу.", "Мне подари́л кни́гу.", "Я подари́ли кни́гу."], richtig: 0, erklaerung: "Mehrzahl ohne Subjekt: подари́ли." }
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
        { typ: "mc", wort: "напи́сано", frage: "Fehler finden: Welcher Satz ist falsch?", optionen: ["Письмо́ напи́сан.", "Письмо́ напи́сано.", "Кни́га напи́сана."], richtig: 0, erklaerung: "письмо́ ist sächlich: напи́сано." },
        { typ: "input", satz: "Магази́н ___ в де́вять ве́чера.", frage: "„Der Laden schließt um neun Uhr abends.“ (закрыва́ться)", antworten: ["закрыва́ется"], erklaerung: "Wiederholter Vorgang: -ся." },
        { typ: "input", satz: "Обе́д уже́ ___ .", frage: "„Das Mittagessen ist schon gekocht.“ (пригото́влен)", antworten: ["пригото́влен"], erklaerung: "обе́д ist männlich: пригото́влен." },
        { typ: "input", satz: "Дверь ___ .", frage: "„Die Tür ist geschlossen.“ (закры́т)", antworten: ["закры́та"], erklaerung: "дверь ist weiblich: закры́та." },
        { typ: "input", satz: "Э́тот дом постро́ен де́душкой.", frage: "Übersetze ins Deutsche.", antworten: ["Dieses Haus wurde von Opa gebaut", "Dieses Haus ist von Opa gebaut", "Das Haus wurde von Opa gebaut", "Dieses Haus hat Opa gebaut", "Das Haus hat Opa gebaut"], erklaerung: "Instrumental = von wem." }
      ]
    },
    {
      titel: "Frei schreiben",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Hier schreibst du eigene Sätze. Die App kann sie nicht prüfen: Vergleiche mit der Musterantwort und entscheide selbst, ob deine Antwort passt. Andere Wörter sind erlaubt, solange Fälle und Formen stimmen.</p>"
        }
      ],
      aufgaben: [
        { typ: "frei", frage: "Schreib 2 Sätze mit мне: Wozu hast du Lust, und was fehlt dir?", muster: ["Мне хо́чется отдохну́ть. Мне не хвата́ет вре́мени.", "Мне хо́чется пое́хать в Ташке́нт. Мне не хвата́ет де́нег."], pruefliste: ["Dativ + хо́чется", "не хвата́ет + Genitiv"], erklaerung: "Die Person steht im Dativ." },
        { typ: "frei", frage: "Erzähl, wann du Glück hattest. 1 bis 2 Sätze.", muster: ["Вчера́ мне повезло́: я нашёл де́ньги на у́лице.", "Вчера́ мне повезло́: я нашла́ де́ньги на у́лице."], pruefliste: ["мне повезло́ (sächlich)"], erklaerung: "повезло́ bleibt immer sächlich." },
        { typ: "frei", frage: "Was sagt man über das Wetter morgen? Beginne mit Говоря́т, что …", muster: ["Говоря́т, что за́втра бу́дет хо́лодно и пойдёт снег."], pruefliste: ["Говоря́т = man sagt", "Zukunft: бу́дет, пойдёт"], erklaerung: "3. Person Mehrzahl ohne Subjekt = man." },
        { typ: "frei", frage: "Beschreib ein Gebäude in deiner Stadt: Wann wurde es gebaut, wann öffnet es?", muster: ["Э́тот дом постро́ен в 1980 году́. Магази́н в нём открыва́ется в во́семь."], pruefliste: ["Kurzform постро́ен / постро́ена", "Vorgang: -ся"], erklaerung: "Ergebnis: Kurzform, Vorgang: -ся." }
      ]
    },
    {
      titel: "Lesetext: Die neue Wohnung",
      erklaerung: [
        {
          typ: "lesetext",
          titel: "Но́вая кварти́ра",
          saetze: [
            ["Говоря́т, что в на́шем райо́не постро́или но́вый дом.", "Man sagt, dass in unserem Viertel ein neues Haus gebaut wurde."],
            ["Дом постро́ен в про́шлом году́, кварти́ры уже́ про́даны.", "Das Haus wurde letztes Jahr gebaut, die Wohnungen sind schon verkauft."],
            ["Мои́м роди́телям повезло́: они́ купи́ли кварти́ру на тре́тьем этаже́.", "Meine Eltern hatten Glück: Sie haben eine Wohnung im dritten Stock gekauft."],
            ["Ма́ме ка́жется, что кварти́ра немно́го ма́ленькая.", "Mama findet, dass die Wohnung etwas klein ist."],
            ["Но магази́н откры́т до десяти́, а апте́ка ря́дом.", "Aber der Laden hat bis zehn offen, und die Apotheke ist nebenan."],
            ["Пе́рвую ночь па́пе не спало́сь: всё бы́ло но́вое.", "In der ersten Nacht konnte Papa nicht schlafen: Alles war neu."],
            ["Тепе́рь им не хвата́ет то́лько одного́ – госте́й!", "Jetzt fehlt ihnen nur noch eins: Gäste!"]
          ],
          woerter: {"райо́не": "Viertel, Stadtteil (Präpositiv)", "постро́или": "(man) hat gebaut", "про́даны": "verkauft (Kurzform Mehrzahl)", "этаже́": "Stock, Etage (Präpositiv)", "ря́дом": "nebenan, in der Nähe", "спало́сь": "(es) schlief sich (не спало́сь = konnte nicht schlafen)", "госте́й": "Gäste (Genitiv Mehrzahl)"}
        }
      ],
      merke: ["Говоря́т / постро́или = man; Dativ + повезло́, ка́жется, не спало́сь, не хвата́ет; Kurzform: постро́ен, про́даны, откры́т."],
      aufgaben: [
        { typ: "mc", frage: "In welchem Stock liegt die Wohnung?", optionen: ["im dritten", "im ersten", "im zehnten"], richtig: 0, erklaerung: "на тре́тьем этаже́." },
        { typ: "input", satz: "Мои́м роди́телям ___ .", frage: "„Meine Eltern hatten Glück.“ Ergänze aus dem Text.", antworten: ["повезло́"], erklaerung: "Dativ + повезло́." },
        { typ: "input", frage: "Was fehlt den Eltern jetzt noch? (deutsch)", antworten: ["Gäste", "nur Gäste", "Besuch"], erklaerung: "не хвата́ет госте́й: не хвата́ет + Genitiv." },
        { typ: "input", satz: "Пе́рвую ночь па́пе не спало́сь.", frage: "Übersetze ins Deutsche.", antworten: ["In der ersten Nacht konnte Papa nicht schlafen", "Die erste Nacht konnte Papa nicht schlafen", "In der ersten Nacht konnte Papa nicht einschlafen"], erklaerung: "Dativ + не спало́сь." },
        { typ: "raster", frage: "Welche Kurzform steht im Text?", kopf: ["Nomen", "Kurzform"], zeilen: [["дом", ["постро́ен"]], ["кварти́ры", ["про́даны"]], ["магази́н", ["откры́т"]]], erklaerung: "Kurzform richtet sich nach dem Nomen: -, -а, -о, -ы." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 15,
    aufgaben: [
      { typ: "luecken", frage: "„Ich glaube, der Laden ist schon geschlossen.“", text: "Мне {1}, что магази́н уже́ {2}.", luecken: [["ка́жется"], ["закры́т"]], erklaerung: "Мне ка́жется + Kurzform закры́т." },
      { typ: "luecken", frage: "„Man sagt, dass ihm das Geld fehlt.“", text: "{1}, что ему́ не хвата́ет {2}.", luecken: [["Говоря́т"], ["де́нег"]], erklaerung: "man = говоря́т; не хвата́ет + Genitiv." },
      { typ: "input", frage: "„Ich hatte Glück!“ Schreib es auf Russisch.", antworten: ["Мне повезло́"], erklaerung: "Dativ + повезло́." },
      { typ: "input", satz: "Окно́ ___ .", frage: "„Das Fenster ist offen.“ (откры́т)", antworten: ["откры́то"], erklaerung: "окно́ ist sächlich: откры́то." },
      { typ: "mc", wort: "ка́жется", frage: "Fehler finden: Welcher Satz ist falsch?", optionen: ["Я ка́жется, что он до́ма.", "Мне ка́жется, что он до́ма.", "Мне повезло́."], richtig: 0, erklaerung: "Мне ка́жется, что … (Dativ)." },
      { typ: "input", satz: "Как э́то ___ по-ру́сски?", frage: "„Wie sagt man das auf Russisch?“ (man-Form von говори́ть)", antworten: ["говоря́т"], erklaerung: "man sagt = говоря́т." },
      { typ: "reihenfolge", frage: "Bilde: „Mir scheint, dass es regnen wird.“", teile: ["Мне", "ка́жется,", "что", "бу́дет", "дождь."], erklaerung: "Мне ка́жется, что …" }
    ]
  },
  wiederholung: [
    { lektion: "20", typ: "input", satz: "Мне ___ .", frage: "„Mir ist kalt.“", antworten: ["хо́лодно"], erklaerung: "Dativ + хо́лодно." },
    { lektion: "13", typ: "input", satz: "Магази́н ___ .", frage: "„Der Laden ist geschlossen.“", antworten: ["закры́т"], erklaerung: "Kurzform männlich." },
    { lektion: "22", typ: "input", satz: "Мне ___ де́лать.", frage: "„Ich habe nichts zu tun.“", antworten: ["не́чего"], erklaerung: "Dativ + не́чего + Infinitiv." }
  ]
});
