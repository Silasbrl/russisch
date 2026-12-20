// Lektion 23: A1-Wiederholung. Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 28 (о́зеро, пла́вать, мла́дший, наконе́ц, конце́рт, изве́стный, забыва́ть, везде́, осо́бенно, лу́чший …) und früher.
// Keine neue Grammatik: Überblick über alle sechs Fälle, Pronomen, Verben und Alltagswendungen aus Modul 1.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "23",
  einleitung:
    "<p>Du hast jetzt die ganze Grundgrammatik von A1 gesehen: alle <strong>sechs Fälle</strong>, Gegenwart und Vergangenheit, Zahlen, Uhrzeit und die wichtigsten Wendungen. " +
    "Diese Lektion bringt nichts Neues, sondern stellt alles nebeneinander. Wenn dir eine Aufgabe schwerfällt, folge dem Link zur passenden Lektion.</p>",
  abschnitte: [
    {
      titel: "Sechs Fälle auf einen Blick",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Fall", "Frage", "ма́ма", "брат"],
          zeilen: [
            ["Nominativ", "кто? что?", "ма́ма", "брат"],
            ["Genitiv", "кого́? чего́?", "ма́м<b>ы</b>", "бра́т<b>а</b>"],
            ["Dativ", "кому́? чему́?", "ма́м<b>е</b>", "бра́т<b>у</b>"],
            ["Akkusativ", "кого́? что?", "ма́м<b>у</b>", "бра́т<b>а</b>"],
            ["Instrumental", "кем? чем?", "ма́м<b>ой</b>", "бра́т<b>ом</b>"],
            ["Präpositiv", "о ком? о чём?", "о ма́м<b>е</b>", "о бра́т<b>е</b>"]
          ]
        },
        {
          typ: "tabelle",
          titel: "Wann welcher Fall?",
          kopf: ["Fall", "typische Auslöser"],
          zeilen: [
            ["Genitiv", "у, нет, из, без, для, мно́го, Zahlen ab 2"],
            ["Dativ", "geben, helfen, anrufen, нра́вится, на́до, к"],
            ["Akkusativ", "Verb + wen/was, в/на + Richtung, в + Wochentag"],
            ["Instrumental", "с, рабо́тать (als), под/над/пе́ред/за"],
            ["Präpositiv", "в/на (wo?), о (über)"]
          ]
        }
      ],
      merke: [
        "Sechs Fälle: Nominativ, Genitiv, Dativ, Akkusativ, Instrumental, Präpositiv.",
        "Der Auslöser (Präposition oder Verb) bestimmt den Fall."
      ],
      links: [{ typ: "lektion", ziel: "17", text: "Siehe auch: Lektion 17 · Wiederholung der Fälle" }],
      aufgaben: [
        { typ: "raster", frage: "Setze брат in den passenden Fall.", kopf: ["Deutsch", "Satz", "брат"], zeilen: [["Ich habe keinen Bruder.", "У меня́ нет", ["бра́та"]], ["Ich helfe dem Bruder.", "Я помога́ю", ["бра́ту"]], ["Ich gehe mit dem Bruder spazieren.", "Я гуля́ю с", ["бра́том"]]], erklaerung: "нет + Genitiv (бра́та), помога́ть + Dativ (бра́ту), с + Instrumental (бра́том)." },
        { typ: "input", satz: "Мы говори́м о ___ .", frage: "„Wir sprechen über Mama.“ Ergänze ма́ма in der richtigen Form.", antworten: ["ма́ме"], erklaerung: "о + Präpositiv: ма́ме." },
        { typ: "input", satz: "Я люблю́ ___ .", frage: "„Ich liebe Mama.“ Ergänze ма́ма in der richtigen Form.", antworten: ["ма́му"], erklaerung: "люби́ть + Akkusativ: ма́му." },
        { typ: "input", satz: "Э́то кни́га ___ .", frage: "„Das ist Mamas Buch.“ Ergänze ма́ма in der richtigen Form.", antworten: ["ма́мы"], erklaerung: "Besitz: Genitiv, ма́мы." },
        { typ: "mc", satz: "Мы отдыха́ли на ___ .", frage: "„Wir haben uns am See erholt.“ Welche Form passt?", optionen: ["о́зере", "о́зеро", "о́зера", "о́зером"], richtig: 0, erklaerung: "на + wo? = Präpositiv." },
        { typ: "input", satz: "Я пишу́ сестре́ о бра́те.", frage: "Übersetze ins Deutsche.", antworten: ["Ich schreibe der Schwester über den Bruder", "Ich schreibe meiner Schwester über meinen Bruder", "Ich schreibe der Schwester vom Bruder", "Ich schreibe meiner Schwester von meinem Bruder"], erklaerung: "сестре́ = Dativ (wem), о бра́те = Präpositiv (worüber)." },
        { typ: "mc", frage: "Fehler finden: In welchem Satz passt der Fall nicht zum Auslöser?", optionen: ["Я звоню́ бра́та.", "Я жду бра́та.", "У бра́та есть маши́на.", "Я живу́ с бра́том."], richtig: 0, erklaerung: "звони́ть + Dativ: бра́ту. жду бра́та (Akkusativ) ist richtig." }
      ]
    },
    {
      titel: "Pronomen in allen Fällen",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["", "Gen./Akk.", "Dativ", "Instr.", "Präp."],
          zeilen: [
            ["я", "меня́", "мне", "со мной", "обо мне"],
            ["ты", "тебя́", "тебе́", "с тобо́й", "о тебе́"],
            ["он", "его́", "ему́", "с ним", "о нём"],
            ["она́", "её", "ей", "с ней", "о ней"],
            ["мы", "нас", "нам", "с на́ми", "о нас"],
            ["вы", "вас", "вам", "с ва́ми", "о вас"],
            ["они́", "их", "им", "с ни́ми", "о них"]
          ]
        },
        {
          typ: "text",
          html: "<p>Nach Präpositionen bekommen он, она́ und они́ ein <strong>н</strong>: у него́, с ней, о них. Genitiv und Akkusativ sind bei den Pronomen gleich.</p>"
        }
      ],
      merke: [
        "Genitiv = Akkusativ bei Pronomen (меня́, тебя́, его́ …).",
        "Nach Präposition mit н: у него́, с ней, о них."
      ],
      aufgaben: [
        { typ: "luecken", frage: "„Ich liebe dich, und ich rufe dich oft an.“ Ergänze ты in der richtigen Form.", text: "Я {1} люблю́, и я ча́сто {2} звоню́.", luecken: [["тебя́"], ["тебе́"]], erklaerung: "люби́ть + Akkusativ: тебя́. звони́ть + Dativ: тебе́." },
        { typ: "input", satz: "Мы ду́маем о ___ .", frage: "„Wir denken an ihn.“ Ergänze das Pronomen.", antworten: ["нём"], erklaerung: "о + Präpositiv: о нём (mit н)." },
        { typ: "input", satz: "У ___ есть дочь.", frage: "„Sie (Frau) hat eine Tochter.“ Ergänze das Pronomen.", antworten: ["неё"], erklaerung: "Nach у: неё (mit н)." },
        { typ: "mc", satz: "Он рабо́тает с ___ .", frage: "„Er arbeitet mit uns.“ Was passt?", optionen: ["на́ми", "нас", "нам", "мы"], richtig: 0, erklaerung: "с + Instrumental: на́ми." },
        { typ: "input", satz: "Она́ ду́мает обо мне.", frage: "Übersetze ins Deutsche.", antworten: ["Sie denkt an mich", "Sie denkt über mich nach"], erklaerung: "обо мне = über mich / an mich." },
        { typ: "reihenfolge", frage: "Bilde: „Ich gebe ihnen Tee.“", teile: ["Я", "даю́", "им", "чай."], erklaerung: "им = ihnen (Dativ)." },
        { typ: "mc", frage: "Fehler finden: Welche Pronomenform ist falsch?", optionen: ["у его́", "у него́", "с ней", "о них"], richtig: 0, erklaerung: "Nach Präposition mit н: у него́." }
      ]
    },
    {
      titel: "Verben: jetzt, früher, wollen, müssen",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["", "е-Gruppe (чита́ть)", "и-Gruppe (говори́ть)"],
          zeilen: [
            ["я", "чита́<b>ю</b>", "говор<b>ю́</b>"],
            ["ты", "чита́<b>ешь</b>", "говор<b>и́шь</b>"],
            ["он, она́", "чита́<b>ет</b>", "говор<b>и́т</b>"],
            ["мы", "чита́<b>ем</b>", "говор<b>и́м</b>"],
            ["вы", "чита́<b>ете</b>", "говор<b>и́те</b>"],
            ["они́", "чита́<b>ют</b>", "говор<b>я́т</b>"],
            ["Vergangenheit", "чита́<b>л</b>, -ла, -ли", "говори́<b>л</b>, -ла, -ли"]
          ]
        },
        {
          typ: "text",
          html: "<p>Dazu: хоте́ть (хочу́ … хоти́м), мочь (могу́ … мо́гут), Мне на́до + Infinitiv, Мне нра́вится + Grundform oder Infinitiv.</p>"
        }
      ],
      merke: [
        "е-Gruppe: -ю, -ешь … -ют; и-Gruppe: -ю, -ишь … -ят.",
        "Vergangenheit: -л, -ла, -ло, -ли."
      ],
      links: [{ typ: "lektion", ziel: "7", text: "Siehe auch: Lektion 7 · е-Konjugation" }],
      aufgaben: [
        { typ: "input", satz: "Они́ ___ по-ру́сски.", frage: "„Sie sprechen Russisch.“ Ergänze говори́ть.", antworten: ["говоря́т"], erklaerung: "и-Gruppe, они́: -ят." },
        { typ: "input", satz: "Вы ___ кни́гу?", frage: "„Lesen Sie das Buch?“ Ergänze чита́ть.", antworten: ["чита́ете"], erklaerung: "е-Gruppe, вы: -ете." },
        { typ: "input", satz: "Вчера́ мы ___ конце́рт.", frage: "„Gestern haben wir ein Konzert angeschaut.“ Ergänze смотре́ть in der Vergangenheit.", antworten: ["смотре́ли"], erklaerung: "Vergangenheit, мы: -ли." },
        { typ: "mc", satz: "Ма́ма ча́сто ___ ключи́.", frage: "„Mama hat die Schlüssel oft vergessen.“ (забыва́ть) Welche Form passt?", optionen: ["забыва́ла", "забыва́л", "забыва́ли", "забыва́ет"], richtig: 0, erklaerung: "ма́ма = она́: -ла." },
        { typ: "input", satz: "Мой мла́дший брат ___ пла́вать.", frage: "„Mein jüngerer Bruder will schwimmen.“ Ergänze хоте́ть.", antworten: ["хо́чет"], erklaerung: "хоте́ть, Einzahl wie die е-Gruppe: он хо́чет." },
        { typ: "input", satz: "Ра́ньше мы жи́ли в Ташке́нте.", frage: "Übersetze ins Deutsche.", antworten: ["Früher haben wir in Taschkent gewohnt", "Früher wohnten wir in Taschkent", "Früher lebten wir in Taschkent", "Früher haben wir in Taschkent gelebt", "Wir haben früher in Taschkent gewohnt", "Wir wohnten früher in Taschkent", "Früher haben wir in Tashkent gewohnt", "Früher wohnten wir in Tashkent"], erklaerung: "жи́ли = Vergangenheit, Mehrzahl." },
        { typ: "reihenfolge", frage: "Bilde: „Endlich habe ich Zeit.“", teile: ["Наконе́ц", "у", "меня́", "есть", "вре́мя."], erklaerung: "наконе́ц = endlich, у меня́ есть = ich habe." }
      ]
    },
    {
      titel: "Alltag: Zahlen, Zeit, Fragen",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Situation", "Russisch"],
          zeilen: [
            ["Alter", "Мне два́дцать пять лет."],
            ["Preis", "Ско́лько сто́ит? – Сто рубле́й."],
            ["Uhrzeit", "Ско́лько сейча́с вре́мени? – Три часа́."],
            ["Tag", "В пя́тницу в семь часо́в."],
            ["Wetter", "Сего́дня тепло́. Ле́том жа́рко."],
            ["Herkunft", "Я из Герма́нии."]
          ]
        }
      ],
      merke: ["1 – 2 bis 4 – ab 5: год / го́да / лет, час / часа́ / часо́в."],
      aufgaben: [
        { typ: "input", satz: "Мне три́дцать ___ .", frage: "„Ich bin 30.“ Ergänze das Wort für „Jahre“.", antworten: ["лет"], erklaerung: "Endet auf 0: лет." },
        { typ: "input", satz: "Сейча́с два ___ .", frage: "„Es ist zwei Uhr.“ Ergänze час in der richtigen Form.", antworten: ["часа́"], erklaerung: "2–4: часа́." },
        { typ: "input", satz: "Я рабо́таю в ___ .", frage: "„Ich arbeite am Mittwoch.“ Ergänze среда́ in der richtigen Form.", antworten: ["сре́ду"], erklaerung: "в + Wochentag im Akkusativ: сре́ду." },
        { typ: "mc", frage: "Wie fragst du nach dem Preis?", optionen: ["Ско́лько сто́ит?", "Ско́лько вре́мени?", "Ско́лько лет?"], richtig: 0, erklaerung: "сто́ить = kosten." },
        { typ: "input", satz: "Ле́том здесь осо́бенно краси́во.", frage: "Übersetze ins Deutsche.", antworten: ["Im Sommer ist es hier besonders schön", "Hier ist es im Sommer besonders schön"], erklaerung: "осо́бенно = besonders." },
        { typ: "reihenfolge", frage: "Bilde: „Am Samstag um acht Uhr.“", teile: ["В", "суббо́ту", "в", "во́семь", "часо́в."], erklaerung: "в + Wochentag, в + Uhrzeit." }
      ]
    },
    {
      titel: "Кого́? Кому́? О чём?: Fragewörter in allen Fällen",
      erklaerung: [
        {
          typ: "text",
          html: "<p>кто und что haben in jedem Fall eine eigene Form. Oft passt das deutsche Fragewort nicht: „Wen rufst du an?“ heißt <strong>Кому́</strong> ты звони́шь? (Dativ). кого́ und чего́ spricht man „kawo“ und „tschiwo“.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Fall", "кто", "что", "Beispiel"],
          zeilen: [
            ["Nominativ", "кто", "что", "Кто звони́л? Что э́то?"],
            ["Genitiv", "кого́", "чего́", "У кого́ есть маши́на?"],
            ["Dativ", "кому́", "чему́", "Кому́ ты звони́шь?"],
            ["Akkusativ", "кого́", "что", "Кого́ ты ждёшь? Что ты де́лаешь?"],
            ["Instrumental", "кем", "чем", "С кем ты живёшь? Кем он рабо́тает?"],
            ["Präpositiv", "о ком", "о чём", "О ком / о чём ты ду́маешь?"]
          ]
        }
      ],
      merke: [
        "кто: кого́, кому́, кого́, кем, о ком.",
        "что: чего́, чему́, что, чем, о чём.",
        "Das Verb bestimmt den Fall: Кому́ ты звони́шь? (Dativ, nicht „wen“)."
      ],
      aufgaben: [
        { typ: "input", satz: "___ ты звони́шь?", frage: "„Wen rufst du an?“ (звони́ть + Dativ)", antworten: ["Кому́"], erklaerung: "звони́ть + Dativ: кому́, auch wenn es im Deutschen „wen“ heißt." },
        { typ: "input", satz: "С ___ ты живёшь?", frage: "„Mit wem wohnst du?“", antworten: ["кем"], erklaerung: "с + Instrumental: с кем." },
        { typ: "input", satz: "О ___ вы говори́те?", frage: "„Worüber sprecht ihr?“", antworten: ["чём"], erklaerung: "о + Präpositiv: о чём." },
        { typ: "mc", satz: "___ ты ждёшь?", frage: "„Auf wen wartest du?“", optionen: ["Кого́", "Кому́", "Кем"], richtig: 0, erklaerung: "ждать + Akkusativ: кого́." },
        { typ: "input", satz: "У кого́ есть маши́на?", frage: "Übersetze ins Deutsche.", antworten: ["Wer hat ein Auto", "Wer hat einen Wagen"], erklaerung: "у + Genitiv: у кого́ = wer hat." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Welcher Satz ist ganz richtig?", optionen: ["Я живу́ в Герма́нии с бра́том.", "Я живу́ в Герма́нию с бра́та.", "Я живу́ в Герма́ния с бра́ту."], richtig: 0, erklaerung: "в + Präpositiv (wo), с + Instrumental." },
      { typ: "input", satz: "Мне нра́вится э́тот изве́стный конце́рт.", frage: "Übersetze ins Deutsche.", antworten: ["Mir gefällt dieses berühmte Konzert", "Ich mag dieses berühmte Konzert", "Mir gefällt dieses bekannte Konzert", "Ich mag dieses bekannte Konzert"], erklaerung: "изве́стный = bekannt, berühmt." }
    ]
  },
  wiederholung: [
    { lektion: "22", typ: "mc", satz: "Мы ___ чай.", frage: "„Wir wollen Tee.“ Welche Form passt?", optionen: ["хоти́м", "хо́чем", "хочу́", "хотя́т"], richtig: 0, erklaerung: "Mehrzahl wie die и-Gruppe: хоти́м." },
    { lektion: "22", typ: "mc", satz: "___ на́до рабо́тать.", frage: "„Ich muss arbeiten.“ Was passt?", optionen: ["Мне", "Я", "Меня́"], richtig: 0, erklaerung: "на́до + Dativ: мне." },
    { lektion: "21", typ: "mc", satz: "Ма́ма рабо́тает ___ .", frage: "„Mama arbeitet als Ärztin.“ Welche Form passt?", optionen: ["врачо́м", "врач", "врача́", "врачу́"], richtig: 0, erklaerung: "врач → врачо́м (Betonung auf der Endung)." },
    { lektion: "D5", typ: "mc", frage: "Jemand hat Geburtstag. Was sagst du?", optionen: ["С днём рожде́ния!", "Прия́тного аппети́та!", "Всё, спаси́бо."], richtig: 0, erklaerung: "С днём рожде́ния! = Alles Gute zum Geburtstag!" }
  ]
});
