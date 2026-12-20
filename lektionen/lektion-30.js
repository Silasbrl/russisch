// Lektion 30: Reflexive Verben, Pronomen. Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 37 (занима́ться, учи́ться, одева́ться, умыва́ться, просыпа́ться, смея́ться, возвраща́ться, пла́тье, руба́шка, брю́ки, ку́ртка, ша́пка, торопи́ться, ложи́ться …) und früher.
// Neu eingeführt: Konjugation mit -ся/-сь, себя́ / себе́ / собо́й, свой, Наде́нь …! als feste Form.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "30",
  einleitung:
    "<p>Verben auf <strong>-ся</strong> kennst du schon einige: нра́виться, боя́ться, начина́ться. Das -ся ist ein verkürztes себя́ („sich“). " +
    "In dieser Lektion lernst du, wie man sie konjugiert, und beschreibst damit deinen Tagesablauf. Dazu kommen die Pronomen <strong>себя́</strong> (sich) und <strong>свой</strong> (sein eigener).</p>",
  abschnitte: [
    {
      titel: "-ся und -сь",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["", "занима́ться (sich beschäftigen)", "учи́ться (lernen, studieren)"],
          zeilen: [
            ["я", "занима́<b>юсь</b>", "уч<b>у́сь</b>"],
            ["ты", "занима́<b>ешься</b>", "у́ч<b>ишься</b>"],
            ["он, она́", "занима́<b>ется</b>", "у́ч<b>ится</b>"],
            ["мы", "занима́<b>емся</b>", "у́ч<b>имся</b>"],
            ["вы", "занима́<b>етесь</b>", "у́ч<b>итесь</b>"],
            ["они́", "занима́<b>ются</b>", "у́ч<b>атся</b>"],
            ["Vergangenheit", "занима́<b>лся</b>, занима́<b>лась</b>", "учи́<b>лся</b>, учи́<b>лась</b>"]
          ]
        },
        {
          typ: "text",
          html: "<p>Konjugiere das Verb wie gewohnt und hänge an: nach einem <strong>Konsonanten</strong> -ся, nach einem <strong>Vokal</strong> -сь. " +
            "Also: занима́ешь-ся, aber занима́ю-сь, занима́ла-сь.</p>" +
            "<p>Aussprache: -тся und -ться klingen gleich, wie „-zza“: занима́ется ≈ „sanimajezza“.</p>"
        }
      ],
      merke: [
        "nach Konsonant -ся (у́чится), nach Vokal -сь (учу́сь).",
        "Vergangenheit: учи́лся (er), учи́лась (sie), учи́лись (sie, Mz).",
        "-тся / -ться spricht man „-zza“."
      ],
      aufgaben: [
        { typ: "input", satz: "Я ___ в шко́ле.", frage: "„Ich lerne in der Schule.“ Setze учи́ться ein.", antworten: ["учу́сь"], erklaerung: "я учу́ + сь: nach Vokal -сь." },
        { typ: "mc", satz: "Где ты ___ ?", frage: "„Wo lernst / studierst du?“ Welche Form passt?", optionen: ["у́чишься", "у́чишсь", "учу́сь", "у́чится"], richtig: 0, erklaerung: "Nach Konsonant: -ся." },
        { typ: "raster", frage: "Konjugiere занима́ться.", kopf: ["", "занима́ться"], zeilen: [["я", ["занима́юсь"]], ["ты", ["занима́ешься"]], ["она́", ["занима́ется"]], ["мы", ["занима́емся"]], ["они́", ["занима́ются"]]], erklaerung: "Endung wie bei чита́ть, dann nach Vokal -сь (занима́юсь), nach Konsonant -ся." },
        { typ: "input", satz: "Ра́ньше она́ ___ в Москве́.", frage: "„Früher hat sie in Moskau studiert.“ Setze учи́ться in der Vergangenheit ein.", antworten: ["учи́лась"], erklaerung: "Vergangenheit weiblich: учи́ла + сь." },
        { typ: "mc", satz: "Они́ ___ .", frage: "„Sie lachen.“ (смея́ться) Welche Form passt?", optionen: ["смею́тся", "смея́тся", "смеётся", "смею́сь"], richtig: 0, erklaerung: "они́ смею́тся." },
        { typ: "input", satz: "Чем ты занима́ешься?", frage: "Übersetze ins Deutsche.", antworten: ["Was machst du", "Womit beschäftigst du dich", "Was machst du beruflich", "Was machst du so"], erklaerung: "Feste Frage nach Beruf oder Hobby." },
        { typ: "reihenfolge", frage: "Bilde: „Mein Bruder studiert in Taschkent.“", teile: ["Мой", "брат", "у́чится", "в", "Ташке́нте."], erklaerung: "он у́чится." },
        { typ: "mc", frage: "Fehler finden: Welche Form mit -ся ist falsch?", optionen: ["я занима́юся", "я занима́юсь", "ты занима́ешься", "она́ занима́лась"], richtig: 0, erklaerung: "Nach Vokal steht -сь: занима́юсь." }
      ]
    },
    {
      titel: "Wofür -ся steht",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Bedeutung", "Beispiele"],
          zeilen: [
            ["sich selbst (sich waschen, anziehen)", "умыва́ться, одева́ться"],
            ["einander (sich treffen, kennenlernen)", "встреча́ться, знако́миться"],
            ["etwas geschieht von selbst", "начина́ться, конча́ться"],
            ["Gefühle, Zustand", "смея́ться, боя́ться, улыба́ться, торопи́ться"]
          ]
        },
        {
          typ: "tabelle",
          titel: "Mein Morgen",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Я просыпа́юсь в семь.", "Ich wache um sieben auf."],
            ["Я встаю́ и умыва́юсь.", "Ich stehe auf und wasche mich."],
            ["Пото́м я одева́юсь.", "Dann ziehe ich mich an."],
            ["Я тороплю́сь на рабо́ту.", "Ich eile zur Arbeit."],
            ["Ве́чером я возвраща́юсь домо́й.", "Abends komme ich nach Hause zurück."],
            ["В оди́ннадцать я ложу́сь спать.", "Um elf gehe ich schlafen."]
          ]
        },
        {
          typ: "text",
          html: "<p>Nicht jedes deutsche „sich“ ist russisch -ся und umgekehrt: встава́ть (aufstehen) hat kein -ся, смея́ться (lachen) schon.</p>"
        }
      ],
      merke: [
        "просыпа́ться, умыва́ться, одева́ться, возвраща́ться, ложи́ться.",
        "встава́ть (aufstehen) ohne -ся: я встаю́."
      ],
      aufgaben: [
        { typ: "input", satz: "Я ___ в семь часо́в.", frage: "„Ich wache um sieben Uhr auf.“ Setze просыпа́ться ein.", antworten: ["просыпа́юсь"], erklaerung: "я просыпа́ю + сь (nach Vokal)." },
        { typ: "input", satz: "Ребёнок ___ сам.", frage: "„Das Kind zieht sich selbst an.“ Setze одева́ться ein.", antworten: ["одева́ется"], erklaerung: "он одева́ет + ся (nach Konsonant)." },
        { typ: "mc", satz: "Почему́ ты ___ ?", frage: "„Warum lachst du?“ Welche Form passt?", optionen: ["смеёшься", "смеёшь", "смею́сь", "смеётся"], richtig: 0, erklaerung: "ты смеёшь + ся." },
        { typ: "input", satz: "Конце́рт ___ в семь.", frage: "„Das Konzert beginnt um sieben.“ Setze начина́ться ein.", antworten: ["начина́ется"], erklaerung: "Geschieht von selbst: начина́ет + ся." },
        { typ: "mc", satz: "Я ___ в семь и иду́ на рабо́ту.", frage: "„Ich stehe um sieben auf …“ Was passt?", optionen: ["встаю́", "встаю́сь", "встава́юсь"], richtig: 0, erklaerung: "встава́ть hat kein -ся: я встаю́." },
        { typ: "input", satz: "Ве́чером я возвраща́юсь домо́й.", frage: "Übersetze ins Deutsche.", antworten: ["Am Abend komme ich nach Hause zurück", "Abends komme ich nach Hause zurück", "Am Abend komme ich nach Hause", "Abends komme ich nach Hause", "Abends kehre ich nach Hause zurück"], erklaerung: "возвраща́ться = zurückkommen." },
        { typ: "input", satz: "Не торопи́сь!", frage: "Übersetze ins Deutsche.", antworten: ["Beeil dich nicht", "Keine Eile", "Lass dir Zeit", "Hetz dich nicht", "Nur keine Eile"], erklaerung: "Imperativ: торопи́ + сь." },
        { typ: "reihenfolge", frage: "Bring den Morgen in die richtige Reihenfolge.", teile: ["Я просыпа́юсь.", "Я встаю́ и умыва́юсь.", "Я одева́юсь.", "Я тороплю́сь на рабо́ту."], erklaerung: "Aufwachen, aufstehen, anziehen, losgehen." }
      ]
    },
    {
      titel: "себя́: sich",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Fall", "Form", "Beispiel"],
          zeilen: [
            ["Genitiv/Akkusativ", "себ<b>я́</b>", "Он лю́бит то́лько себя́."],
            ["Dativ", "себ<b>е́</b>", "Я купи́л себе́ ку́ртку."],
            ["Instrumental", "соб<b>о́й</b>", "Возьми́ с собо́й ша́пку!"],
            ["Präpositiv", "о себ<b>е́</b>", "Расскажи́ о себе́."]
          ]
        },
        {
          typ: "text",
          html: "<p>себя́ gilt für <strong>alle Personen</strong>: Я купи́л себе́ (mir), ты купи́л себе́ (dir), она́ купи́ла себе́ (sich). " +
            "Es hat keinen Nominativ. <strong>с собо́й</strong> = mit (bei) sich: Возьми́ с собо́й ку́ртку! (Nimm eine Jacke mit!)</p>"
        }
      ],
      merke: [
        "себя́, себе́, собо́й, о себе́ – für alle Personen.",
        "Я купи́л себе́ … = Ich habe mir … gekauft.",
        "с собо́й = mit (dabei)."
      ],
      aufgaben: [
        { typ: "input", satz: "Я купи́ла ___ пла́тье.", frage: "„Ich habe mir ein Kleid gekauft.“ Setze die passende Form von себя́ ein.", antworten: ["себе́"], erklaerung: "„mir“ ist hier Dativ: себе́ (für alle Personen)." },
        { typ: "input", satz: "Возьми́ с ___ ку́ртку!", frage: "„Nimm eine Jacke mit!“ Setze die passende Form von себя́ ein.", antworten: ["собо́й"], erklaerung: "с + Instrumental: с собо́й = mit (dabei)." },
        { typ: "mc", satz: "Расскажи́ о ___ .", frage: "„Erzähl von dir.“ Was passt?", optionen: ["себе́", "тебе́", "себя́", "собо́й"], richtig: 0, erklaerung: "о + Präpositiv: о себе́ (rückbezüglich auf das Subjekt „du“)." },
        { typ: "input", satz: "Он купи́л себе́ руба́шку.", frage: "Übersetze ins Deutsche.", antworten: ["Er hat sich ein Hemd gekauft", "Er kaufte sich ein Hemd"], erklaerung: "себе́ = sich (Dativ)." },
        { typ: "reihenfolge", frage: "Bilde: „Nimm eine Mütze mit!“", teile: ["Возьми́", "с", "собо́й", "ша́пку!"], erklaerung: "с собо́й + Akkusativ." }
      ]
    },
    {
      titel: "свой: der eigene",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Он лю́бит свою́ жену́.", "Er liebt seine (eigene) Frau."],
            ["Он лю́бит его́ жену́.", "Er liebt seine (eines anderen Mannes) Frau!"],
            ["Я люблю́ свою́ рабо́ту.", "Ich liebe meine Arbeit. (auch: мою́)"],
            ["Она́ живёт со свое́й ма́мой.", "Sie wohnt mit ihrer (eigenen) Mutter."]
          ]
        },
        {
          typ: "text",
          html: "<p><strong>свой</strong> (своя́, своё, свои́) heißt „der eigene“ und bezieht sich immer auf das <strong>Subjekt</strong> des Satzes. " +
            "Bei er / sie / sie (Mz) ist das wichtig: его́ / её / их bedeutet dann jemand anderen. Bei я und ты kann man мой / твой oder свой sagen. " +
            "свой dekliniert wie мой: свою́, своего́, свое́й.</p>"
        }
      ],
      merke: [
        "свой = der eigene, bezieht sich aufs Subjekt.",
        "Он лю́бит свою́ жену́ (die eigene), его́ жену́ (die eines anderen).",
        "Formen wie мой: свою́, своего́, свое́й."
      ],
      aufgaben: [
        { typ: "mc", satz: "Ди́ма звони́т ___ ма́ме.", frage: "„Dima ruft seine (eigene) Mama an.“ Was passt?", optionen: ["свое́й", "его́", "свою́", "своя́"], richtig: 0, erklaerung: "Eigene Mama, Dativ: свое́й." },
        { typ: "input", satz: "Она́ лю́бит ___ рабо́ту.", frage: "„Sie liebt ihre (eigene) Arbeit.“ Setze свой in der richtigen Form ein.", antworten: ["свою́"], erklaerung: "Akkusativ weiblich wie мою́: свою́." },
        { typ: "mc", satz: "Макс ви́дит ___ бра́та.", frage: "„Max sieht seinen (eigenen) Bruder.“ Was passt?", optionen: ["своего́", "его́", "свой", "своему́"], richtig: 0, erklaerung: "Akkusativ belebt: своего́." },
        { typ: "mc", frage: "„Er wohnt in seinem (eigenen) Haus.“ Was ist richtig?", optionen: ["Он живёт в своём до́ме.", "Он живёт в его́ до́ме.", "Он живёт в свой дом."], richtig: 0, erklaerung: "в + Präpositiv: в своём до́ме. в его́ до́ме = im Haus eines anderen." },
        { typ: "input", satz: "Я люблю́ свою́ семью́.", frage: "Übersetze ins Deutsche.", antworten: ["Ich liebe meine Familie"], erklaerung: "свою́ = meine (eigene)." },
        { typ: "mc", frage: "Welcher Satz sagt, dass er die Frau eines anderen liebt?", optionen: ["Он лю́бит его́ жену́.", "Он лю́бит свою́ жену́.", "Я люблю́ свою́ жену́.", "Я люблю́ мою́ жену́."], richtig: 0, erklaerung: "его́ bezieht sich auf einen anderen Mann." }
      ]
    },
    {
      titel: "сам (selbst) und друг дру́га (einander)",
      erklaerung: [
        {
          typ: "text",
          html: "<p><strong>сам</strong> = selbst, ohne Hilfe. Nicht verwechseln mit са́мый (der …ste, Lektion 29). " +
            "<strong>друг дру́га</strong> = einander. Die Präposition steht in der Mitte, das zweite друг bekommt den Fall.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Form", "Beispiel", "Deutsch"],
          zeilen: [
            ["сам (m)", "Я сам сде́лаю.", "Ich mach das selbst."],
            ["сама́ (f)", "Ма́ма сама́ пекла́ торт.", "Mama hat die Torte selbst gebacken."],
            ["са́ми (Mz)", "Де́ти са́ми гото́вят.", "Die Kinder kochen selbst."]
          ]
        },
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch", "Fall"],
          zeilen: [
            ["Они́ лю́бят друг дру́га.", "Sie lieben einander.", "Akkusativ"],
            ["Мы помога́ем друг дру́гу.", "Wir helfen einander.", "Dativ"],
            ["Они́ говоря́т друг с дру́гом.", "Sie sprechen miteinander.", "Instrumental"],
            ["Они́ ду́мают друг о дру́ге.", "Sie denken aneinander.", "Präpositiv"]
          ]
        }
      ],
      merke: [
        "сам / сама́ / са́ми = selbst: Я сам. Ма́ма сама́ гото́вит.",
        "друг дру́га = einander: Они́ лю́бят друг дру́га. Мы помога́ем друг дру́гу.",
        "Präposition in die Mitte: друг о дру́ге, друг с дру́гом."
      ],
      aufgaben: [
        { typ: "mc", frage: "Eine Frau sagt: „Ich mache das selbst.“", optionen: ["Я сама́ сде́лаю.", "Я сам сде́лаю.", "Я са́мая сде́лаю."], richtig: 0, erklaerung: "Frau: сама́. са́мая heißt „die …ste“." },
        { typ: "input", satz: "Они́ лю́бят ___ .", frage: "„Sie lieben einander.“", antworten: ["друг дру́га"], erklaerung: "lieben + Akkusativ: друг дру́га." },
        { typ: "input", satz: "Мы помога́ем ___ .", frage: "„Wir helfen einander.“ (помога́ть + Dativ)", antworten: ["друг дру́гу"], erklaerung: "Dativ: друг дру́гу." },
        { typ: "input", satz: "Они́ ча́сто говоря́т друг с дру́гом.", frage: "Übersetze ins Deutsche.", antworten: ["Sie sprechen oft miteinander", "Sie reden oft miteinander"], erklaerung: "друг с дру́гом = miteinander." },
        { typ: "input", satz: "Де́ти ___ гото́вят обе́д.", frage: "„Die Kinder kochen das Mittagessen selbst.“", antworten: ["са́ми"], erklaerung: "Mehrzahl: са́ми." }
      ]
    },
    {
      titel: "Lernen und Lachen: -ся anders als im Deutschen",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Manche Verben haben im Russischen -ся, im Deutschen aber kein „sich“, und umgekehrt. Besonders wichtig ist „lernen“: Dafür hat das Russische drei Verben.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Verb", "Bedeutung", "Beispiel"],
          zeilen: [
            ["учи́ть + Akkusativ", "etwas lernen (Wörter, Text); jemandem etwas beibringen", "Я учу́ слова́. Ма́ма у́чит меня́ гото́вить."],
            ["учи́ться", "zur Schule / Uni gehen; lernen, wie man etwas tut", "Я учу́сь в университе́те. Я учу́сь гото́вить."],
            ["изуча́ть + Akkusativ", "gründlich lernen, studieren (ein Fach)", "Я изуча́ю ру́сский язы́к."]
          ]
        },
        {
          typ: "tabelle",
          kopf: ["Russisch mit -ся", "Deutsch ohne „sich“"],
          zeilen: [
            ["смея́ться (смею́сь, смеёшься)", "lachen"],
            ["боя́ться + Genitiv (бою́сь, бои́шься)", "Angst haben vor"],
            ["улыба́ться", "lächeln"],
            ["наде́яться (наде́юсь, наде́ешься)", "hoffen"],
            ["остава́ться (остаю́сь, остаёшься)", "bleiben"]
          ]
        },
        {
          typ: "text",
          html: "<p>Umgekehrt: sich erinnern = <strong>по́мнить</strong> (ohne -ся), sich fühlen = <strong>чу́вствовать себя́</strong>: Я чу́вствую себя́ хорошо́.</p>"
        }
      ],
      merke: [
        "учи́ть слова́ (etwas lernen), учи́ться в шко́ле (zur Schule gehen), изуча́ть ру́сский (studieren).",
        "Mit -ся, ohne „sich“: смея́ться (lachen), боя́ться (Angst haben), наде́яться (hoffen), остава́ться (bleiben).",
        "Ohne -ся, mit „sich“: по́мнить (sich erinnern), чу́вствовать себя́ (sich fühlen)."
      ],
      aufgaben: [
        { typ: "mc", satz: "Мой брат ___ в шко́ле.", frage: "„Mein Bruder geht zur Schule.“", optionen: ["у́чится", "у́чит", "изуча́ет"], richtig: 0, erklaerung: "zur Schule gehen = учи́ться в шко́ле." },
        { typ: "input", satz: "Я ___ но́вые слова́.", frage: "„Ich lerne neue Wörter.“ Setze учи́ть ein.", antworten: ["учу́"], erklaerung: "Wörter lernen: учи́ть + Akkusativ." },
        { typ: "input", satz: "Почему́ ты смеёшься?", frage: "Übersetze ins Deutsche.", antworten: ["Warum lachst du", "Wieso lachst du"], erklaerung: "смея́ться = lachen (mit -ся)." },
        { typ: "input", satz: "Я ___ соба́к.", frage: "„Ich habe Angst vor Hunden.“ Setze боя́ться ein.", antworten: ["бою́сь"], erklaerung: "боя́ться + Genitiv: бою́сь соба́к." },
        { typ: "input", satz: "Я наде́юсь, что всё хорошо́.", frage: "Übersetze ins Deutsche.", antworten: ["Ich hoffe, dass alles gut ist", "Ich hoffe, alles ist gut", "Ich hoffe, dass alles in Ordnung ist", "Ich hoffe, alles ist in Ordnung"], erklaerung: "наде́яться = hoffen." },
        { typ: "input", frage: "„Ich fühle mich gut.“ Schreib es auf Russisch.", antworten: ["Я чу́вствую себя́ хорошо́", "Я хорошо́ себя́ чу́вствую", "Я себя́ хорошо́ чу́вствую"], erklaerung: "sich fühlen = чу́вствовать себя́." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Welcher Satz ist richtig?", optionen: ["Она́ одева́ется и берёт с собо́й ку́ртку.", "Она́ одева́ет и берёт с себя́ ку́ртку.", "Она́ одева́юсь и берёт с собо́й ку́ртка."], richtig: 0, erklaerung: "одева́ется (-ся), с собо́й, ку́ртку (Akkusativ)." },
      { typ: "input", satz: "Я учу́сь и занима́юсь спо́ртом.", frage: "Übersetze ins Deutsche.", antworten: ["Ich lerne und treibe Sport", "Ich studiere und treibe Sport", "Ich lerne und mache Sport", "Ich studiere und mache Sport"], erklaerung: "занима́ться спо́ртом = Sport treiben." }
    ]
  },
  wiederholung: [
    { lektion: "29", typ: "mc", satz: "Мы живём в ___ до́ме.", frage: "„Wir wohnen in einem neuen Haus.“ Welche Form passt?", optionen: ["но́вом", "но́вый", "но́вого", "но́вым"], richtig: 0, erklaerung: "Präpositiv männlich: -ом." },
    { lektion: "29", typ: "mc", wort: "хоро́ший", frage: "Wie lautet der Komparativ?", optionen: ["лу́чше", "хороше́е", "бо́льше", "ху́же"], richtig: 0, erklaerung: "хоро́ший → лу́чше." },
    { lektion: "28", typ: "mc", satz: "Ка́ждый день я ___ на рабо́ту.", frage: "„Jeden Tag gehe ich zur Arbeit.“ Was passt?", optionen: ["хожу́", "иду́"], richtig: 0, erklaerung: "Regelmäßig: ходи́ть." },
    { lektion: "22", typ: "mc", satz: "Мы ___ спеши́ть.", frage: "„Wir müssen uns beeilen.“ Was passt?", optionen: ["должны́", "до́лжен", "должна́"], richtig: 0, erklaerung: "Mehrzahl: должны́." }
  ]
});
