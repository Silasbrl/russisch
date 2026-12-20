// Lektion 36 (Modul 3, B1): Verben und ihre Fälle. Ergänzung ohne Wortblock, Titel und Ziel in index.js.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "36",
  einleitung:
    "<p>Ab B1 entscheidet oft das Verb, welcher Fall folgt, und das passt selten zum Deutschen. Diese Lektion ist vor allem Übung: Lern die Verben immer mit ihrem Fall.</p>",
  abschnitte: [
    {
      titel: "Verben mit Dativ und Genitiv",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Verb", "Fall", "Beispiel"],
          zeilen: [
            ["помога́ть (helfen)", "Dativ", "Я помога́ю <b>ма́ме</b>."],
            ["звони́ть (anrufen)", "Dativ", "Я звоню́ <b>бра́ту</b>. (nicht „den Bruder“)"],
            ["ве́рить (glauben)", "Dativ", "Я ве́рю <b>тебе́</b>."],
            ["меша́ть (stören)", "Dativ", "Не меша́й <b>па́пе</b>!"],
            ["сове́товать (raten)", "Dativ", "Врач сове́тует <b>мне</b> отдыха́ть."],
            ["боя́ться (Angst haben vor)", "Genitiv", "Я бою́сь <b>соба́к</b>."],
            ["жела́ть (wünschen)", "Genitiv (was)", "Жела́ю тебе́ <b>сча́стья</b>."],
            ["избега́ть (vermeiden)", "Genitiv", "Он избега́ет <b>разгово́ров</b>."]
          ]
        }
      ],
      merke: [
        "Dativ: помога́ть, звони́ть, ве́рить, меша́ть, сове́товать.",
        "Genitiv: боя́ться, жела́ть (was), избега́ть."
      ],
      aufgaben: [
        { typ: "input", satz: "Я ча́сто звоню́ ___ .", frage: "„Ich rufe oft meine Oma an.“ Setze ба́бушка ein.", antworten: ["ба́бушке"], erklaerung: "звони́ть + Dativ: ба́бушке." },
        { typ: "input", satz: "Не меша́й ___ !", frage: "„Stör Papa nicht!“ Setze па́па ein.", antworten: ["па́пе"], erklaerung: "меша́ть + Dativ: па́пе." },
        { typ: "input", satz: "Ребёнок бои́тся ___ .", frage: "„Das Kind hat Angst vor der Dunkelheit.“ Setze темнота́ ein.", antworten: ["темноты́"], erklaerung: "боя́ться + Genitiv: темноты́." },
        { typ: "mc", frage: "„Ich glaube dir.“", optionen: ["Я ве́рю тебе́.", "Я ве́рю тебя́.", "Я ве́рю с тобо́й."], richtig: 0, erklaerung: "ве́рить + Dativ: тебе́." },
        { typ: "luecken", frage: "„Ich helfe dem Bruder und wünsche ihm Glück.“", text: "Я помога́ю {1} и жела́ю ему́ {2}.", luecken: [["бра́ту"], ["сча́стья"]], erklaerung: "помога́ть + Dativ, жела́ть + Genitiv." },
        { typ: "input", satz: "Врач сове́тует ___ мно́го пить.", frage: "„Der Arzt rät dem Vater, viel zu trinken.“ Setze оте́ц ein.", antworten: ["отцу́"], erklaerung: "сове́товать + Dativ; оте́ц → отцу́ (das е fällt weg)." },
        { typ: "input", satz: "Я не ве́рю ___ .", frage: "„Ich glaube ihm nicht.“", antworten: ["ему́"], erklaerung: "ве́рить + Dativ: ему́." },
        { typ: "input", satz: "Мы жела́ем вам ___ !", frage: "„Wir wünschen euch Gesundheit!“ Setze здоро́вье ein.", antworten: ["здоро́вья"], erklaerung: "жела́ть + Genitiv: здоро́вья." },
        { typ: "input", frage: "„Ich helfe meiner Schwester.“ Schreib es auf Russisch.", antworten: ["Я помога́ю сестре́", "Я помога́ю мое́й сестре́", "Помога́ю сестре́"], erklaerung: "помога́ть + Dativ: сестре́." },
        { typ: "reihenfolge", frage: "Bilde: „Das Kind hat Angst vor dem Hund.“", teile: ["Ребёнок", "бои́тся", "соба́ки."], erklaerung: "боя́ться + Genitiv: соба́ки." }
      ]
    },
    {
      titel: "Verben mit Instrumental",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Verb", "Beispiel", "Deutsch"],
          zeilen: [
            ["занима́ться", "занима́ться <b>спо́ртом</b>", "Sport treiben"],
            ["интересова́ться", "интересова́ться <b>исто́рией</b>", "sich für Geschichte interessieren"],
            ["стать / быть (Vergangenheit, Zukunft)", "Он стал <b>врачо́м</b>.", "Er ist Arzt geworden."],
            ["по́льзоваться", "по́льзоваться <b>телефо́ном</b>", "das Telefon benutzen"],
            ["горди́ться", "Я горжу́сь <b>тобо́й</b>.", "Ich bin stolz auf dich."],
            ["боле́ть", "боле́ть <b>гри́ппом</b>", "Grippe haben"]
          ]
        }
      ],
      merke: [
        "Instrumental: занима́ться, интересова́ться, стать, по́льзоваться, горди́ться, боле́ть.",
        "Я горжу́сь тобо́й. = Ich bin stolz auf dich."
      ],
      aufgaben: [
        { typ: "input", satz: "Он интересу́ется ___ .", frage: "„Er interessiert sich für Musik.“ Setze му́зыка ein.", antworten: ["му́зыкой"], erklaerung: "интересова́ться + Instrumental: му́зыкой." },
        { typ: "input", satz: "Моя́ сестра́ ста́ла ___ .", frage: "„Meine Schwester ist Lehrerin geworden.“ Setze учи́тельница ein.", antworten: ["учи́тельницей"], erklaerung: "стать + Instrumental: учи́тельницей." },
        { typ: "input", satz: "Ба́бушка горди́тся ___ .", frage: "„Oma ist stolz auf den Enkel.“ Setze внук ein.", antworten: ["вну́ком"], erklaerung: "горди́ться + Instrumental: вну́ком." },
        { typ: "mc", frage: "„Ich treibe Sport.“", optionen: ["Я занима́юсь спо́ртом.", "Я занима́юсь спорт.", "Я де́лаю спо́ртом."], richtig: 0, erklaerung: "занима́ться + Instrumental." },
        { typ: "input", satz: "Ты уме́ешь по́льзоваться ___ ?", frage: "„Kannst du den Computer benutzen?“ Setze компью́тер ein.", antworten: ["компью́тером"], erklaerung: "по́льзоваться + Instrumental." },
        { typ: "input", satz: "Де́душка боле́ет ___ .", frage: "„Opa hat Grippe.“ Setze грипп ein.", antworten: ["гри́ппом"], erklaerung: "боле́ть + Instrumental." },
        { typ: "input", satz: "Я горжу́сь ___ .", frage: "„Ich bin stolz auf dich.“", antworten: ["тобо́й"], erklaerung: "горди́ться + Instrumental: тобо́й." },
        { typ: "input", satz: "Чем ты занима́ешься?", frage: "Übersetze ins Deutsche.", antworten: ["Was machst du", "Womit beschäftigst du dich", "Was machst du beruflich", "Was treibst du"], erklaerung: "Чем = Instrumental von что. Gefragt wird nach Beruf oder Hobby." },
        { typ: "input", satz: "Он хо́чет стать ___ .", frage: "„Er will Fahrer werden.“ Setze води́тель ein.", antworten: ["води́телем"], erklaerung: "стать + Instrumental: води́телем." },
        { typ: "luecken", frage: "„Meine Tochter interessiert sich für Kunst und treibt Sport.“", text: "Моя́ дочь интересу́ется {1} и занима́ется {2}.", luecken: [["иску́сством"], ["спо́ртом"]], erklaerung: "Beide Verben + Instrumental." }
      ]
    },
    {
      titel: "Mit Präposition, aber anders als im Deutschen",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch", "Achtung"],
          zeilen: [
            ["ждать + Akkusativ", "warten auf", "ohne Präposition: Я жду <b>бра́та</b>."],
            ["смотре́ть на + Akkusativ", "jemanden ansehen", "Посмотри́ <b>на ма́му</b>! (aber смотре́ть фильм)"],
            ["отвеча́ть на + Akkusativ", "antworten auf", "отвеча́ть <b>на вопро́с</b>"],
            ["наде́яться на + Akkusativ", "hoffen auf", "Я наде́юсь <b>на тебя́</b>."],
            ["серди́ться на + Akkusativ", "böse sein auf", "Не серди́сь <b>на меня́</b>!"],
            ["благодари́ть за + Akkusativ", "danken für", "благодари́ть ма́му <b>за пода́рок</b>"],
            ["гото́виться к + Dativ", "sich vorbereiten auf", "гото́виться <b>к пра́зднику</b>"],
            ["привыка́ть к + Dativ", "sich gewöhnen an", "Я привыка́ю <b>к жа́ре</b>."]
          ]
        }
      ],
      merke: [
        "ждать + Akkusativ ohne „auf“: Я жду бра́та.",
        "на + Akkusativ: смотре́ть на, отвеча́ть на, наде́яться на, серди́ться на.",
        "к + Dativ: гото́виться к, привыка́ть к. за + Akkusativ: благодари́ть за."
      ],
      aufgaben: [
        { typ: "input", satz: "Я жду ___ .", frage: "„Ich warte auf die Schwester.“ Setze сестра́ ein.", antworten: ["сестру́"], erklaerung: "ждать + Akkusativ, ohne Präposition." },
        { typ: "input", satz: "Мы гото́вимся ___ сва́дьбе.", frage: "„Wir bereiten uns auf die Hochzeit vor.“ Ergänze die Präposition.", antworten: ["к"], erklaerung: "гото́виться к + Dativ." },
        { typ: "input", satz: "Спаси́бо ___ по́мощь!", frage: "„Danke für die Hilfe!“ Ergänze die Präposition.", antworten: ["за"], erklaerung: "за + Akkusativ: за по́мощь." },
        { typ: "mc", wort: "ждать", frage: "Fehler finden: Welcher Satz ist falsch?", optionen: ["Я жду на авто́бус.", "Я жду авто́бус.", "Я смотрю́ на ма́му."], richtig: 0, erklaerung: "ждать hat keine Präposition: Я жду авто́бус." },
        { typ: "luecken", frage: "„Sei nicht böse auf mich, ich antworte auf deine Frage.“", text: "Не серди́сь {1} меня́, я отвеча́ю {2} твой вопро́с.", luecken: [["на"], ["на"]], erklaerung: "серди́ться на, отвеча́ть на + Akkusativ." },
        { typ: "input", satz: "Мы ждём ___ .", frage: "„Wir warten auf den Zug.“ Setze по́езд ein.", antworten: ["по́езд"], erklaerung: "ждать + Akkusativ; unbelebt männlich bleibt по́езд gleich." },
        { typ: "input", satz: "Посмотри́ ___ ребёнка!", frage: "„Sieh dir das Kind an!“ Ergänze die Präposition.", antworten: ["на"], erklaerung: "смотре́ть на + Akkusativ." },
        { typ: "input", satz: "Я ника́к не могу́ привы́кнуть ___ хо́лоду.", frage: "„Ich kann mich einfach nicht an die Kälte gewöhnen.“ Ergänze die Präposition.", antworten: ["к"], erklaerung: "привыка́ть / привы́кнуть к + Dativ." },
        { typ: "input", frage: "„Danke für das Geschenk!“ Schreib es auf Russisch.", antworten: ["Спаси́бо за пода́рок"], erklaerung: "за + Akkusativ." },
        { typ: "mc", wort: "наде́яться", frage: "„Ich hoffe auf dich.“", optionen: ["Я наде́юсь на тебя́.", "Я наде́юсь тебя́.", "Я наде́юсь к тебе́."], richtig: 0, erklaerung: "наде́яться на + Akkusativ." }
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
        { typ: "frei", frage: "Wem hilfst du in der Familie, und wen rufst du oft an? Schreib 2 Sätze.", muster: ["Я помога́ю ма́ме на ку́хне. Я ча́сто звоню́ ба́бушке.", "Я помога́ю па́пе в саду́. Ка́ждый день я звоню́ бра́ту."], pruefliste: ["помога́ть + Dativ", "звони́ть + Dativ"], erklaerung: "Beide Verben verlangen den Dativ." },
        { typ: "frei", frage: "Wofür interessierst du dich, und welchen Sport treibst du? Schreib 2 Sätze.", muster: ["Я интересу́юсь исто́рией. Я занима́юсь пла́ванием.", "Я интересу́юсь му́зыкой, а спо́ртом я не занима́юсь."], pruefliste: ["интересова́ться + Instrumental", "занима́ться + Instrumental"], erklaerung: "Beide Verben verlangen den Instrumental." },
        { typ: "frei", frage: "Wovor hast du Angst, und auf wen bist du stolz? Schreib 2 Sätze.", muster: ["Я бою́сь соба́к. Я горжу́сь свое́й семьёй.", "Я бою́сь темноты́, но горжу́сь свои́м сы́ном."], pruefliste: ["боя́ться + Genitiv", "горди́ться + Instrumental"], erklaerung: "боя́ться + Genitiv, горди́ться + Instrumental." },
        { typ: "frei", frage: "Gratuliere deiner Tante zum Geburtstag, wünsch ihr Gesundheit und Glück und danke ihr für das Essen.", muster: ["Тётя, с днём рожде́ния! Жела́ю тебе́ здоро́вья и сча́стья. Спаси́бо за у́жин!", "Тётя, с днём рожде́ния! Жела́ю вам здоро́вья и сча́стья. Спаси́бо за обе́д!"], pruefliste: ["жела́ть + Genitiv", "спаси́бо за + Akkusativ"], erklaerung: "Was man wünscht, steht im Genitiv." }
      ]
    },
    {
      titel: "Lesetext: Anruf bei Oma",
      erklaerung: [
        {
          typ: "lesetext",
          titel: "Звоно́к ба́бушке",
          saetze: [
            ["Ка́ждое воскресе́нье я звоню́ ба́бушке в Ташке́нт.", "Jeden Sonntag rufe ich Oma in Taschkent an."],
            ["Она́ всегда́ ждёт мой звоно́к.", "Sie wartet immer auf meinen Anruf."],
            ["Ба́бушка спра́шивает, чем я занима́юсь и интересу́юсь ли я ещё му́зыкой.", "Oma fragt, was ich mache und ob ich mich noch für Musik interessiere."],
            ["Я расска́зываю, что помога́ю па́пе в магази́не.", "Ich erzähle, dass ich Papa im Laden helfe."],
            ["Ба́бушка говори́т, что горди́тся мной.", "Oma sagt, dass sie stolz auf mich ist."],
            ["Пото́м она́ сове́тует мне бо́льше отдыха́ть и не боя́ться тру́дностей.", "Dann rät sie mir, mich mehr auszuruhen und keine Angst vor Schwierigkeiten zu haben."],
            ["В конце́ я благодарю́ её за всё и жела́ю ей здоро́вья.", "Am Ende danke ich ihr für alles und wünsche ihr Gesundheit."]
          ],
          woerter: {"звоно́к": "Anruf", "спра́шивает": "fragt", "мной": "mich, mir (Instrumental von я)", "отдыха́ть": "sich ausruhen", "тру́дностей": "Schwierigkeiten (Genitiv Mehrzahl)", "конце́": "Ende (в конце́ = am Ende)"}
        }
      ],
      merke: ["звони́ть, помога́ть, сове́товать + Dativ; горди́ться, интересова́ться + Instrumental; боя́ться, жела́ть + Genitiv."],
      aufgaben: [
        { typ: "mc", frage: "Wann ruft der Enkel Oma an?", optionen: ["Jeden Sonntag", "Jeden Abend", "Einmal im Monat"], richtig: 0, erklaerung: "Ка́ждое воскресе́нье = jeden Sonntag." },
        { typ: "input", frage: "Wem hilft der Enkel? (deutsch)", antworten: ["Papa", "dem Papa", "seinem Papa", "Vater", "dem Vater", "seinem Vater"], erklaerung: "помога́ю па́пе: помога́ть + Dativ." },
        { typ: "input", satz: "Ба́бушка горди́тся ___ .", frage: "Ergänze aus dem Text.", antworten: ["мной"], erklaerung: "горди́ться + Instrumental: мной." },
        { typ: "input", satz: "Она́ сове́тует мне бо́льше отдыха́ть.", frage: "Übersetze ins Deutsche.", antworten: ["Sie rät mir, mich mehr auszuruhen", "Sie rät mir, mehr auszuruhen", "Sie rät mir, mich mehr zu erholen", "Sie rät mir, mehr zu ruhen"], erklaerung: "сове́товать + Dativ: мне." },
        { typ: "mc", frage: "Welcher Fall steht im Text nach боя́ться?", optionen: ["Genitiv: тру́дностей", "Dativ: тру́дностям", "Akkusativ: тру́дности"], richtig: 0, erklaerung: "боя́ться + Genitiv." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 15,
    aufgaben: [
      { typ: "raster", frage: "Welcher Fall folgt?", kopf: ["Verb", "Fall"], zeilen: [["помога́ть", ["Dativ"]], ["боя́ться", ["Genitiv"]], ["занима́ться", ["Instrumental"]], ["ждать", ["Akkusativ"]]], erklaerung: "Verben immer mit ihrem Fall lernen." },
      { typ: "input", satz: "Я звоню́ ___ и благодарю́ её за пода́рок.", frage: "„Ich rufe Mama an und danke ihr für das Geschenk.“ Setze ма́ма ein.", antworten: ["ма́ме"], erklaerung: "звони́ть + Dativ." },
      { typ: "input", satz: "Сосе́д помога́ет ___ .", frage: "„Der Nachbar hilft der Oma.“ Setze ба́бушка ein.", antworten: ["ба́бушке"], erklaerung: "помога́ть + Dativ." },
      { typ: "mc", wort: "звони́ть", frage: "Fehler finden: Welcher Satz ist falsch?", optionen: ["Я звоню́ ма́му.", "Я звоню́ ма́ме.", "Я горжу́сь сы́ном."], richtig: 0, erklaerung: "звони́ть + Dativ: ма́ме." },
      { typ: "input", frage: "„Ich warte auf dich.“ Schreib es auf Russisch.", antworten: ["Я жду тебя́", "Жду тебя́", "Я тебя́ жду"], erklaerung: "ждать + Akkusativ, ohne Präposition." },
      { typ: "luecken", frage: "„Der Sohn ist Arzt geworden, Mama ist stolz auf ihn.“", text: "Сын стал {1}, ма́ма {2} им.", luecken: [["врачо́м"], ["горди́тся"]], erklaerung: "стать und горди́ться + Instrumental." },
      { typ: "input", satz: "Не меша́й мне, я гото́влюсь ___ экза́мену.", frage: "Ergänze die Präposition.", antworten: ["к"], erklaerung: "гото́виться к + Dativ." },
      { typ: "reihenfolge", frage: "Bilde: „Ich rufe die Eltern jeden Tag an.“", teile: ["Я", "звоню́", "роди́телям", "ка́ждый", "день."], erklaerung: "звони́ть + Dativ: роди́телям." }
    ]
  },
  wiederholung: [
    { lektion: "20", typ: "input", satz: "Мне ___ э́тот фильм.", frage: "„Mir gefällt dieser Film.“", antworten: ["нра́вится"], erklaerung: "нра́виться: Wer mag, steht im Dativ." },
    { lektion: "21", typ: "input", satz: "Он рабо́тает ___ .", frage: "„Er arbeitet als Arzt.“ Setze врач ein.", antworten: ["врачо́м"], erklaerung: "рабо́тать + Instrumental." },
    { lektion: "29", typ: "input", satz: "Я звоню́ ___ бра́ту.", frage: "„Ich rufe meinen Bruder an.“ Setze мой ein.", antworten: ["моему́"], erklaerung: "Dativ: моему́." }
  ]
});
