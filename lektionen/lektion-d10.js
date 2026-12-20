// Dialog 10: Von früher erzählen. Ergänzungslektion ohne eigenen Wortblock.
// Titel, Ziel und Niveau stehen in index.js. Grammatik aus Lektion 1 bis 33 (Präteritum, Aspekte, Instrumental, Dativ, когда́-Sätze).
// Als feste Wendungen eingeführt: Ты меня́ слы́шишь?, Тебя́ пло́хо слы́шно / не ви́дно, Я перезвоню́, скуча́ть по + Dativ, Не волну́йся!, когда́ я был ма́леньким.
// Neue Wörter: ка́мера, перезвони́ть, скуча́ть, волнова́ться, по́мнить, ра́ньше, тогда́. Personen und Namen sind erfunden.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "D10",
  einleitung:
    "<p>Oft spricht man mit der Familie per Videoanruf, und dann wird erzählt: wie es früher war, als die Eltern klein waren, wie man sich vermisst. " +
    "Hier lernst du die Sätze für den Anruf, für Gefühle und für Erinnerungen.</p>",
  abschnitte: [
    {
      titel: "Der Videoanruf",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["", "Russisch", "Deutsch"],
          zeilen: [
            ["Max", "Алло́! Ба́бушка, ты меня́ слы́шишь?", "Hallo! Oma, hörst du mich?"],
            ["Oma", "Пло́хо слы́шно. И тебя́ не ви́дно.", "Man hört schlecht. Und dich sieht man nicht."],
            ["Max", "Подожди́, я включу́ ка́меру. А тепе́рь?", "Warte, ich schalte die Kamera ein. Und jetzt?"],
            ["Oma", "Тепе́рь ви́жу! Как я ра́да тебя́ ви́деть!", "Jetzt sehe ich dich! Wie ich mich freue, dich zu sehen!"],
            ["Max", "Ой, связь плоха́я. Я перезвоню́.", "Oh, die Verbindung ist schlecht. Ich rufe zurück."]
          ]
        },
        {
          typ: "text",
          html: "<p><strong>слы́шно</strong> und <strong>ви́дно</strong> heißen „man hört“ und „man sieht“: <strong>Тебя́ пло́хо слы́шно.</strong> = Man hört dich schlecht. " +
            "<strong>перезвони́ть</strong> (perfektiv) = zurückrufen: я перезвоню́, ты перезвони́шь. <strong>Перезвони́!</strong> = Ruf zurück!</p>"
        }
      ],
      merke: [
        "Ты меня́ слы́шишь? – Пло́хо слы́шно.",
        "Тебя́ не ви́дно. = Man sieht dich nicht.",
        "Я перезвоню́. = Ich rufe zurück. Перезвони́! = Ruf zurück!"
      ],
      aufgaben: [
        { typ: "input", frage: "Frag am Telefon: „Hörst du mich?“ (ты)", antworten: ["Ты меня́ слы́шишь", "Ты слы́шишь меня́"], erklaerung: "слы́шать: ты слы́шишь, меня́ = mich." },
        { typ: "mc", satz: "Тебя́ пло́хо ___ .", frage: "„Man hört dich schlecht.“ Was passt?", optionen: ["слы́шно", "слы́шу", "слы́шишь"], richtig: 0, erklaerung: "слы́шно = man hört." },
        { typ: "input", satz: "Я ___ .", frage: "„Ich rufe zurück.“ Ergänze перезвони́ть.", antworten: ["перезвоню́"], erklaerung: "перезвони́ть wie звони́ть: я перезвоню́." },
        { typ: "luecken", frage: "„Man sieht dich nicht. Schalte die Kamera ein!“", text: "Тебя́ не {1}. Включи́ {2}!", luecken: [["ви́дно"], ["ка́меру"]], erklaerung: "ви́дно = man sieht. ка́мера → ка́меру (Akkusativ)." },
        { typ: "input", satz: "Связь плоха́я.", frage: "Übersetze ins Deutsche.", antworten: ["Die Verbindung ist schlecht", "Die Verbindung ist schlecht."], erklaerung: "связь = Verbindung (weiblich)." },
        { typ: "reihenfolge", frage: "Bilde: „Wie ich mich freue, dich zu sehen!“ (Frau spricht)", teile: ["Как", "я", "ра́да", "тебя́", "ви́деть!"], alternativ: [["Как", "я", "ра́да", "ви́деть", "тебя́!"]], erklaerung: "Frau: ра́да, Mann: рад." }
      ]
    },
    {
      titel: "Gefühle",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch", "Hinweis"],
          zeilen: [
            ["Я скуча́ю по тебе́.", "Ich vermisse dich.", "скуча́ть по + Dativ"],
            ["Мы скуча́ем по ба́бушк<b>е</b>.", "Wir vermissen Oma.", "ба́бушка → по ба́бушке"],
            ["Я ра́д / ра́д<b>а</b>.", "Ich freue mich.", "Mann / Frau"],
            ["Мне гру́стно. Мне ве́село.", "Mir ist traurig / lustig zumute.", "мне + -о"],
            ["Я волну́юсь. Не волну́йся!", "Ich mache mir Sorgen. Keine Sorge!", "волнова́ться"]
          ]
        },
        {
          typ: "text",
          html: "<p><strong>скуча́ть по</strong> + Dativ = jemanden vermissen: скуча́ю по ма́ме, по до́му (das Zuhause). " +
            "Gefühle ohne Person beschreibt man mit <strong>мне</strong> + Form auf -о: мне гру́стно, мне ве́село, мне хорошо́. " +
            "<strong>волнова́ться</strong> (sich sorgen): я волну́юсь, ты волну́ешься, Imperativ <strong>Не волну́йся / волну́йтесь!</strong></p>"
        }
      ],
      merke: [
        "скуча́ть по + Dativ: Я скуча́ю по тебе́.",
        "Мне гру́стно / ве́село / хорошо́.",
        "Не волну́йся! = Keine Sorge!"
      ],
      aufgaben: [
        { typ: "input", satz: "Я скуча́ю по ___ .", frage: "„Ich vermisse Mama.“ Ergänze ма́ма im Dativ.", antworten: ["ма́ме"], erklaerung: "по + Dativ: ма́ма → ма́ме." },
        { typ: "raster", frage: "Ergänze скуча́ть im Präsens.", kopf: ["", "скуча́ть"], zeilen: [["я", ["скуча́ю"]], ["ты", ["скуча́ешь"]], ["мы", ["скуча́ем"]]], erklaerung: "е-Gruppe wie чита́ть." },
        { typ: "mc", frage: "Die Oma macht sich Sorgen um dich. Was sagst du?", optionen: ["Не волну́йся!", "Не скуча́й!", "Мне гру́стно."], richtig: 0, erklaerung: "Не волну́йся! = Keine Sorge!" },
        { typ: "input", satz: "Мне гру́стно.", frage: "Übersetze ins Deutsche.", antworten: ["Ich bin traurig", "Mir ist traurig zumute", "Mir ist traurig"], erklaerung: "мне + -о: ein Gefühl ohne Person als Satzgegenstand." },
        { typ: "luecken", frage: "„Wir vermissen dich. Keine Sorge!“ (du)", text: "Мы {1} по тебе́. Не {2}!", luecken: [["скуча́ем"], ["волну́йся"]], erklaerung: "мы скуча́ем; Imperativ von волнова́ться: волну́йся." }
      ]
    },
    {
      titel: "Von früher erzählen",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Ра́ньше мы жи́ли в Ташке́нте.", "Früher haben wir in Taschkent gewohnt."],
            ["Когда́ я был ма́леньк<b>им</b>, …", "Als ich klein war, … (Mann)"],
            ["Когда́ я была́ ма́леньк<b>ой</b>, …", "Als ich klein war, … (Frau)"],
            ["Ка́ждое ле́то мы е́здили к де́душке.", "Jeden Sommer sind wir zu Opa gefahren."],
            ["Ты по́мнишь? – Да, я по́мню.", "Erinnerst du dich? – Ja, ich erinnere mich."],
            ["Тогда́ всё бы́ло по-друго́му.", "Damals war alles anders."]
          ]
        },
        {
          typ: "text",
          html: "<p>Für Gewohnheiten von früher nimmt man das <strong>imperfektive Präteritum</strong>: мы е́здили, мы жи́ли, ба́бушка гото́вила. " +
            "Nach <strong>был / была́</strong> steht bei Eigenschaften oft der Instrumental: когда́ я был ма́леньким. " +
            "<strong>по́мнить</strong> (sich erinnern): я по́мню, ты по́мнишь. <strong>ра́ньше</strong> = früher, <strong>тогда́</strong> = damals.</p>"
        }
      ],
      merke: [
        "Gewohnheit früher: imperfektiv (мы е́здили, жи́ли).",
        "Когда́ я был ма́леньким / была́ ма́ленькой …",
        "Ты по́мнишь? – Я по́мню."
      ],
      aufgaben: [
        { typ: "luecken", frage: "„Als ich klein war (Mann), haben wir in Samarkand gewohnt.“", text: "Когда́ я был {1}, мы {2} в Самарка́нде.", luecken: [["ма́леньким"], ["жи́ли"]], erklaerung: "был + Instrumental: ма́леньким. Gewohnheit: жи́ли (imperfektiv)." },
        { typ: "mc", satz: "Ка́ждое ле́то мы ___ к ба́бушке.", frage: "„Jeden Sommer fuhren wir zu Oma.“ Was passt?", optionen: ["е́здили", "пое́хали", "е́дем"], richtig: 0, erklaerung: "Wiederholt in der Vergangenheit: е́здили." },
        { typ: "input", satz: "Ты ___ ?", frage: "„Erinnerst du dich?“ Ergänze по́мнить.", antworten: ["по́мнишь"], erklaerung: "по́мнить: ты по́мнишь." },
        { typ: "input", satz: "Ра́ньше ба́бушка рабо́тала в шко́ле.", frage: "Übersetze ins Deutsche.", antworten: ["Früher hat Oma in der Schule gearbeitet", "Früher arbeitete Oma in der Schule", "Früher hat Oma in einer Schule gearbeitet", "Früher arbeitete Oma in einer Schule", "Früher hat die Oma in der Schule gearbeitet"], erklaerung: "ра́ньше = früher, рабо́тала = arbeitete (imperfektiv)." },
        { typ: "input", frage: "Schreib als Frau: „Als ich klein war“ (vier Wörter).", antworten: ["Когда́ я была́ ма́ленькой"], erklaerung: "Frau: была́ ма́ленькой (Instrumental)." },
        { typ: "reihenfolge", frage: "Bilde: „Damals war alles anders.“", teile: ["Тогда́", "всё", "бы́ло", "по-друго́му."], erklaerung: "всё бы́ло (sächlich), по-друго́му = anders." }
      ]
    },
    {
      titel: "же, ведь, да́же: kleine Wörter mit Wirkung",
      erklaerung: [
        {
          typ: "text",
          html: "<p>In Gesprächen, besonders in der Familie, hört man ständig kleine Wörter, die den Satz färben. Oft passt im Deutschen „doch“ oder „ja“.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Wort", "Wirkung", "Beispiel"],
          zeilen: [
            ["же", "betont, oft „doch“, steht nach dem betonten Wort", "Ты же зна́ешь! (Du weißt es doch!) Где же он? (Wo ist er denn?)"],
            ["ведь", "„doch, ja“ als Begründung, meist am Satzanfang", "Ведь сего́дня суббо́та. (Heute ist doch Samstag.)"],
            ["да́же", "sogar", "Да́же ба́бушка смея́лась. (Sogar Oma hat gelacht.)"]
          ]
        },
        {
          typ: "text",
          html: "<p>же ist unbetont. Mit dem „doch“ als Antwort auf eine verneinte Frage hat es nichts zu tun, dafür siehe Lektion 9.</p>"
        }
      ],
      merke: [
        "же = doch (betont): Ты же зна́ешь!",
        "ведь = doch, ja (Begründung): Ведь сего́дня суббо́та.",
        "да́же = sogar: Да́же ба́бушка зна́ет."
      ],
      links: [
        { typ: "lektion", ziel: "9", text: "„Doch!“ als Antwort: Lektion 9" }
      ],
      aufgaben: [
        { typ: "input", satz: "Ты же зна́ешь!", frage: "Übersetze ins Deutsche.", antworten: ["Du weißt es doch", "Du weißt doch", "Du weißt das doch", "Das weißt du doch"], erklaerung: "же = doch (betont)." },
        { typ: "input", satz: "___ па́па зна́ет.", frage: "„Sogar Papa weiß es.“ Ergänze.", antworten: ["Да́же"], erklaerung: "да́же = sogar." },
        { typ: "mc", frage: "„Heute ist doch Samstag (also haben wir Zeit).“", optionen: ["Ведь сего́дня суббо́та.", "Да́же сего́дня суббо́та.", "Сего́дня не суббо́та."], richtig: 0, erklaerung: "ведь begründet: doch, ja." },
        { typ: "input", satz: "Где же ключ?", frage: "Übersetze ins Deutsche.", antworten: ["Wo ist denn der Schlüssel", "Wo ist bloß der Schlüssel", "Wo ist nur der Schlüssel", "Wo ist der Schlüssel denn"], erklaerung: "Где же …? = Wo ist denn …?" },
        { typ: "frei", frage: "Erzähl deiner Oma im Videoanruf, wie es dir geht und dass du sie vermisst.", muster: ["Ба́бушка, приве́т! У меня́ всё хорошо́. Я о́чень скуча́ю по тебе́."], pruefliste: ["У меня́ всё хорошо́", "скуча́ть по + Dativ"], erklaerung: "vermissen = скуча́ть по + Dativ." },
        { typ: "frei", frage: "Erzähl in 2 Sätzen, wie es früher war, als du klein warst.", muster: ["Когда́ я был ма́леньким, мы жи́ли в Ташке́нте. Ка́ждое ле́то мы е́здили к ба́бушке.", "Когда́ я была́ ма́ленькой, мы жи́ли в Ташке́нте. Ка́ждое ле́то мы е́здили к ба́бушке."], pruefliste: ["когда́ я был ма́леньким (Instrumental)", "Gewohnheit: imperfektiv"], erklaerung: "Gewohnheiten in der Vergangenheit: imperfektiv." }
      ]
    }
  ],
  festigung: {
    runde: 10,
    aufgaben: [
      { typ: "luecken", frage: "„Hörst du mich? – Man hört schlecht.“", text: "Ты меня́ {1}? – Пло́хо {2}.", luecken: [["слы́шишь"], ["слы́шно"]], erklaerung: "ты слы́шишь; слы́шно = man hört." },
      { typ: "mc", frage: "Fehler finden: Welcher Satz ist falsch?", optionen: ["Я скуча́ю по ма́му.", "Я скуча́ю по ма́ме.", "Мы скуча́ем по тебе́.", "Я перезвоню́."], richtig: 0, erklaerung: "скуча́ть по + Dativ: по ма́ме." },
      { typ: "raster", frage: "Ergänze die Vergangenheit von жить.", kopf: ["", "жить"], zeilen: [["он", ["жил"]], ["она́", ["жила́"]], ["мы", ["жи́ли"]]], erklaerung: "жил, жила́ (Betonung am Ende), жи́ли." },
      { typ: "input", satz: "Не волну́йся!", frage: "Übersetze ins Deutsche.", antworten: ["Keine Sorge", "Mach dir keine Sorgen", "Sorge dich nicht", "Mach dir keine Sorge", "Reg dich nicht auf"], erklaerung: "волнова́ться = sich sorgen." },
      { typ: "mc", satz: "Когда́ я была́ ___ , я люби́ла чита́ть.", frage: "„Als ich klein war (Frau), las ich gern.“ Was passt?", optionen: ["ма́ленькой", "ма́ленький", "ма́ленького"], richtig: 0, erklaerung: "была́ + Instrumental: ма́ленькой." },
      { typ: "input", satz: "Я скуча́ю по тебе́.", frage: "Übersetze ins Deutsche.", antworten: ["Ich vermisse dich"], erklaerung: "скуча́ть по + Dativ = vermissen." },
      { typ: "reihenfolge", frage: "Bilde: „Ich rufe morgen zurück.“", teile: ["Я", "перезвоню́", "за́втра."], alternativ: [["За́втра", "я", "перезвоню́."], ["Я", "за́втра", "перезвоню́."]], erklaerung: "перезвони́ть: я перезвоню́ (Zukunft)." }
    ]
  },
  wiederholung: [
    { lektion: "19", typ: "input", wort: "чита́ть", frage: "Bilde die Vergangenheit für она́.", antworten: ["чита́ла"], erklaerung: "Stamm + -ла für die weibliche Form." },
    { lektion: "23", typ: "mc", satz: "Он рабо́тает ___ .", frage: "„Er arbeitet als Arzt.“ Was passt?", optionen: ["врачо́м", "врач", "врача́"], richtig: 0, erklaerung: "рабо́тать + Instrumental: врачо́м." },
    { lektion: "33", typ: "mc", satz: "___ я был в Москве́, я ви́дел Кремль.", frage: "„Als ich in Moskau war, …“ Was passt?", optionen: ["Когда́", "Е́сли", "Что"], richtig: 0, erklaerung: "когда́ = als / wenn (zeitlich)." },
    { lektion: "D9", typ: "input", frage: "Gratuliere zum Geburtstag (drei Wörter).", antworten: ["С днём рожде́ния"], erklaerung: "с + Instrumental: с днём рожде́ния." }
  ]
});
