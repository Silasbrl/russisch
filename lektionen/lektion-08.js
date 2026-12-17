// Lektion 8: Präsens II (и-Konjugation, Sonderverben). Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 9 (говори́ть, люби́ть, смотре́ть, ви́деть, сиде́ть, стоя́ть, спать, звони́ть, хоте́ть, есть, пить, мочь,
// учи́ть, гото́вить, родно́й, отве́т …) und früher.
// Neu eingeführt: die Präsensformen, есть (essen) mit seinen Formen, по-ру́сски / по-неме́цки.
// Abschnitt „Verben auf -ся (erster Blick)“: -ся/-сь, neu занима́ться und учи́ться (находи́ться, остава́ться aus Block 5/9).
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "8",
  einleitung:
    "<p>Die zweite große Verbgruppe ist die <strong>и-Konjugation</strong>. Zu ihr gehören die meisten Verben auf <strong>-ить</strong> und einige auf -еть. " +
    "Danach lernst du die vier wichtigsten <strong>Sonderverben</strong>: wollen, können, trinken und essen.</p>",
  abschnitte: [
    {
      titel: "Das и-Muster",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Streiche <strong>-ить</strong> (oder -еть) und hänge Endungen mit <strong>и</strong> an. Nur я und они́ fallen aus der Reihe.</p>"
        },
        {
          typ: "tabelle",
          titel: "говори́ть (sprechen)",
          kopf: ["Person", "Form", "Endung"],
          zeilen: [
            ["я", "говор<b>ю́</b>", "-ю"],
            ["ты", "говор<b>и́шь</b>", "-ишь"],
            ["он / она́", "говор<b>и́т</b>", "-ит"],
            ["мы", "говор<b>и́м</b>", "-им"],
            ["вы", "говор<b>и́те</b>", "-ите"],
            ["они́", "говор<b>я́т</b>", "-ят"]
          ]
        },
        {
          typ: "tabelle",
          titel: "Vergleich mit Lektion 7",
          kopf: ["", "е-Konjugation", "и-Konjugation"],
          zeilen: [
            ["ты", "чита́<b>ешь</b>", "говор<b>и́шь</b>"],
            ["он / она́", "чита́<b>ет</b>", "говор<b>и́т</b>"],
            ["они́", "чита́<b>ют</b>", "говор<b>я́т</b>"]
          ]
        },
        {
          typ: "text",
          html: "<p>Damit kannst du sagen: <strong>Я говорю́ по-ру́сски.</strong> (Ich spreche Russisch.) und <strong>Ты говори́шь по-неме́цки?</strong> (Sprichst du Deutsch?).</p>"
        }
      ],
      merke: [
        "-ить weg, dann: -ю, -ишь, -ит, -им, -ите, -ят.",
        "е-Gruppe: -ешь/-ют, и-Gruppe: -ишь/-ят.",
        "Я говорю́ по-ру́сски. Ты говори́шь по-неме́цки?"
      ],
      links: [{ typ: "lektion", ziel: "7", text: "Siehe auch: Lektion 7 · Präsens I" }],
      aufgaben: [
        { typ: "input", satz: "Я ___ по-ру́сски.", frage: "„Ich spreche Russisch.“ Schreib die passende Form von говори́ть.", antworten: ["говорю́"], erklaerung: "я → Endung -ю: говорю́." },
        { typ: "mc", satz: "Ты ___ по-неме́цки?", frage: "„Sprichst du Deutsch?“ Welche Form passt?", optionen: ["говори́шь", "говоре́шь", "говорю́", "говори́т"], richtig: 0, erklaerung: "и-Konjugation: ты говори́шь, nicht говоре́шь." },
        { typ: "input", satz: "Они́ ___ .", frage: "„Sie sprechen.“ Schreib die passende Form von говори́ть.", antworten: ["говоря́т"], erklaerung: "они́ → Endung -ят: говоря́т." },
        { typ: "input", satz: "Ба́бушка ___ .", frage: "„Oma ruft an.“ Schreib die passende Form von звони́ть.", antworten: ["звони́т"], erklaerung: "звони́ть geht wie говори́ть: она́ звони́т." },
        { typ: "raster", frage: "Ergänze die Formen von звони́ть (anrufen).", kopf: ["Person", "Form"], zeilen: [["я", ["звоню́"]], ["ты", ["звони́шь"]], ["мы", ["звони́м"]], ["они́", ["звоня́т"]]], erklaerung: "и-Konjugation: -ю, -ишь, -им, -ят." },
        { typ: "reihenfolge", frage: "Bilde „ihr sprecht“ aus Stamm und Endung.", teile: ["говор", "и́те"], erklaerung: "вы говори́те." },
        { typ: "input", satz: "Я говорю́ по-ру́сски.", frage: "Übersetze ins Deutsche.", antworten: ["Ich spreche Russisch", "Ich rede Russisch", "Ich spreche russisch", "Ich spreche auf Russisch"], erklaerung: "по-ру́сски = auf Russisch." },
        { typ: "input", satz: "Ты говори́шь по-неме́цки?", frage: "Übersetze ins Deutsche.", antworten: ["Sprichst du Deutsch", "Sprichst du deutsch", "Redest du Deutsch"], erklaerung: "по-неме́цки = auf Deutsch." },
        { typ: "mc", frage: "Fehler finden: Welche Form von говори́ть ist falsch?", optionen: ["они́ говоря́ют", "они́ говоря́т", "мы говори́м", "ты говори́шь"], richtig: 0, erklaerung: "и-Konjugation: они́ говоря́т." }
      ]
    },
    {
      titel: "Besonderheiten in der я-Form",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Bei manchen и-Verben ändert sich <strong>nur die я-Form</strong>. Alle anderen Formen sind regelmäßig.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Grundform", "я", "ты", "Was passiert?"],
          zeilen: [
            ["люби́ть (lieben, mögen)", "люб<b>лю́</b>", "лю́б<b>ишь</b>", "б + л"],
            ["гото́вить (kochen, zubereiten)", "гото́в<b>лю</b>", "гото́в<b>ишь</b>", "в + л"],
            ["спать (schlafen)", "сп<b>лю</b>", "сп<b>ишь</b>", "п + л"],
            ["ви́деть (sehen)", "ви́<b>жу</b>", "ви́д<b>ишь</b>", "д → ж"],
            ["сиде́ть (sitzen)", "си<b>жу́</b>", "сид<b>и́шь</b>", "д → ж"]
          ]
        },
        {
          typ: "text",
          html: "<p>Nach Lippenlauten (б, в, п, м, ф) kommt in der я-Form ein <strong>л</strong> dazu. д wird in der я-Form zu <strong>ж</strong>.</p>" +
            "<p>Bei einigen Verben wandert die Betonung ab der ты-Form nach vorn: люблю́, aber лю́бишь; смотрю́, aber смо́тришь. " +
            "Nach ж, ш, ч, щ schreibt man nie ю oder я, sondern у und а: учу́, у́чат, слы́шат.</p>" +
            "<p>Ausnahme: <strong>спать</strong> (сплю, спишь, спят) gehört trotz -ать zur и-Gruppe.</p>"
        }
      ],
      merke: [
        "Lippenlaut (б, в, п, м, ф) + л in der я-Form: люблю́, гото́влю, сплю.",
        "д → ж in der я-Form: ви́жу, сижу́.",
        "Alle anderen Formen bleiben regelmäßig: лю́бишь, ви́дишь."
      ],
      aufgaben: [
        { typ: "input", satz: "Я ___ чай.", frage: "„Ich mag Tee.“ Schreib die passende Form von люби́ть.", antworten: ["люблю́"], erklaerung: "Nach б kommt in der я-Form л dazu: люблю́." },
        { typ: "mc", satz: "Ма́ма ___ .", frage: "„Mama kocht.“ Welche Form passt?", optionen: ["гото́вит", "гото́влит", "гото́влю", "гото́вят"], richtig: 0, erklaerung: "Das л gibt es nur in der я-Form: она́ гото́вит." },
        { typ: "input", satz: "Я ___ .", frage: "„Ich sehe.“ Schreib die passende Form von ви́деть.", antworten: ["ви́жу"], erklaerung: "д → ж in der я-Form: ви́жу." },
        { typ: "mc", satz: "Де́душка ___ .", frage: "„Opa schläft.“ Welche Form passt?", optionen: ["спит", "сплит", "сплю", "спят"], richtig: 0, erklaerung: "Nur die я-Form hat л (сплю). он спит." },
        { typ: "mc", satz: "Ты ___ ?", frage: "„Siehst du (zu)? / Schaust du?“ Welche Form passt?", optionen: ["смо́тришь", "смотри́шь", "смотрю́", "смо́трит"], richtig: 0, erklaerung: "Die Betonung springt nach vorn: смотрю́, aber смо́тришь." },
        { typ: "raster", frage: "Ergänze die я- und die ты-Form.", kopf: ["Grundform", "я", "ты"], zeilen: [["сиде́ть", ["сижу́"], ["сиди́шь"]], ["спать", ["сплю"], ["спишь"]], ["гото́вить", ["гото́влю"], ["гото́вишь"]]], erklaerung: "Nur die я-Form ändert sich: д → ж (сижу́), Lippenlaut + л (сплю, гото́влю). ты-Form regelmäßig." },
        { typ: "input", satz: "Я тебя́ люблю́.", frage: "Übersetze ins Deutsche.", antworten: ["Ich liebe dich", "Ich hab dich lieb", "Ich habe dich lieb"], erklaerung: "тебя́ kennst du aus Как тебя́ зову́т. Я тебя́ люблю́ = Ich liebe dich." },
        { typ: "input", satz: "Де́ти спят.", frage: "Übersetze ins Deutsche.", antworten: ["Die Kinder schlafen", "Kinder schlafen", "Die Kinder schlafen gerade"], erklaerung: "спят = (sie) schlafen." },
        { typ: "mc", frage: "Fehler finden: Welche Form von гото́вить ist falsch?", optionen: ["он гото́влит", "я гото́влю", "ты гото́вишь", "они́ гото́вят"], richtig: 0, erklaerung: "Das л steht nur in der я-Form: он гото́вит." }
      ]
    },
    {
      titel: "Sonderverben: wollen, können, trinken, essen",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["", "хоте́ть (wollen)", "мочь (können)", "пить (trinken)", "есть (essen)"],
          zeilen: [
            ["я", "хоч<b>у́</b>", "мог<b>у́</b>", "пь<b>ю</b>", "ем"],
            ["ты", "хо́ч<b>ешь</b>", "мо́ж<b>ешь</b>", "пь<b>ёшь</b>", "ешь"],
            ["он / она́", "хо́ч<b>ет</b>", "мо́ж<b>ет</b>", "пь<b>ёт</b>", "ест"],
            ["мы", "хот<b>и́м</b>", "мо́ж<b>ем</b>", "пь<b>ём</b>", "еди́м"],
            ["вы", "хот<b>и́те</b>", "мо́ж<b>ете</b>", "пь<b>ёте</b>", "еди́те"],
            ["они́", "хот<b>я́т</b>", "мо́г<b>ут</b>", "пь<b>ют</b>", "едя́т"]
          ]
        },
        {
          typ: "text",
          html: "<p>Diese vier sind unregelmäßig und so häufig, dass es sich lohnt, sie auswendig zu lernen. хоте́ть mischt beide Gruppen: " +
            "Einzahl wie е-Verben (хо́чешь), Mehrzahl wie и-Verben (хоти́м).</p>" +
            "<p>Achtung: есть heißt auch „es gibt“. Was gemeint ist, zeigt der Satz. Beides kommt später noch genauer.</p>" +
            "<p>Nach хоте́ть und мочь folgt oft die Grundform: <strong>Я хочу́ спать.</strong> (Ich will schlafen.) <strong>Ты мо́жешь говори́ть?</strong> (Kannst du sprechen?)</p>"
        }
      ],
      merke: [
        "хочу́, хо́чешь … хоти́м, хотя́т.",
        "могу́, мо́жешь … мо́гут. пью, пьёшь … пьют. ем, ешь, ест … едя́т.",
        "Я хочу́ + Grundform: Я хочу́ спать."
      ],
      links: [{ typ: "lektion", ziel: "14", text: "Vorschau: Lektion 14 · у меня́ есть (es gibt, ich habe)" }],
      aufgaben: [
        { typ: "input", satz: "Я ___ чай.", frage: "„Ich will Tee.“ Schreib die passende Form von хоте́ть.", antworten: ["хочу́"], erklaerung: "хоте́ть ist unregelmäßig: я хочу́." },
        { typ: "mc", satz: "Ты ___ сок?", frage: "„Willst du Saft?“ Welche Form passt?", optionen: ["хо́чешь", "хоти́шь", "хочу́", "хо́чет"], richtig: 0, erklaerung: "Einzahl wie die е-Gruppe: ты хо́чешь." },
        { typ: "input", satz: "Мы ___ .", frage: "„Wir wollen.“ Schreib die passende Form von хоте́ть.", antworten: ["хоти́м"], erklaerung: "Mehrzahl wie die и-Gruppe: мы хоти́м." },
        { typ: "input", satz: "Я не ___ .", frage: "„Ich kann nicht.“ Schreib die passende Form von мочь.", antworten: ["могу́"], erklaerung: "я могу́ (mit г), aber ты мо́жешь (mit ж)." },
        { typ: "raster", frage: "Ergänze die Formen von пить und есть.", kopf: ["", "пить", "есть"], zeilen: [["ты", ["пьёшь"], ["ешь"]], ["он / она́", ["пьёт"], ["ест"]], ["они́", ["пьют"], ["едя́т"]]], erklaerung: "пить: пьёшь, пьёт, пьют. есть: ешь, ест, едя́т (unregelmäßig)." },
        { typ: "mc", satz: "Что ты ___ ?", frage: "„Was isst du?“ Welche Form passt?", optionen: ["ешь", "ест", "ем", "еди́шь"], richtig: 0, erklaerung: "есть → ты ешь." },
        { typ: "input", satz: "Я хочу́ спать.", frage: "Übersetze ins Deutsche.", antworten: ["Ich will schlafen", "Ich möchte schlafen"], erklaerung: "хочу́ + Grundform: Ich will schlafen." },
        { typ: "input", satz: "Ты мо́жешь?", frage: "Übersetze ins Deutsche.", antworten: ["Kannst du", "Kannst du das", "Kannst du es"], erklaerung: "мочь → ты мо́жешь = du kannst." },
        { typ: "reihenfolge", frage: "Bilde: „Wir trinken Tee.“", teile: ["Мы", "пьём", "чай."], erklaerung: "пить → мы пьём." },
        { typ: "mc", frage: "Fehler finden: Welche Form von мочь ist falsch?", optionen: ["они́ мо́жут", "они́ мо́гут", "я могу́", "ты мо́жешь"], richtig: 0, erklaerung: "я und они́ haben г: могу́, мо́гут. Die anderen ж." }
      ]
    },
    {
      titel: "Verben auf -ся (erster Blick)",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Manche Verben haben am Ende ein <strong>-ся</strong>, oft entspricht es dem deutschen „sich“. Du kennst schon <strong>находи́ться</strong> (sich befinden) und <strong>остава́ться</strong> (bleiben). " +
            "Neu sind <strong>занима́ться</strong> (sich beschäftigen, lernen, üben) und <strong>учи́ться</strong> (lernen, studieren, zur Schule gehen).</p>" +
            "<p>Konjugiert wird ganz normal, danach kommt <strong>-ся</strong> nach einem Konsonanten und <strong>-сь</strong> nach einem Vokal.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["", "занима́ться (е-Gruppe)", "учи́ться (и-Gruppe)"],
          zeilen: [
            ["я", "занима́ю<b>сь</b>", "учу́<b>сь</b>"],
            ["ты", "занима́ешь<b>ся</b>", "у́чишь<b>ся</b>"],
            ["он / она́", "занима́ет<b>ся</b>", "у́чит<b>ся</b>"],
            ["мы", "занима́ем<b>ся</b>", "у́чим<b>ся</b>"],
            ["вы", "занима́ете<b>сь</b>", "у́чите<b>сь</b>"],
            ["они́", "занима́ют<b>ся</b>", "у́чат<b>ся</b>"]
          ]
        },
        {
          typ: "text",
          html: "<p>-тся und -ться spricht man gleich, ungefähr „-zza“: занима́ется, учи́ться. " +
            "Beispiel: <strong>Где нахо́дится банк?</strong> (Wo ist die Bank?) Ausführlich kommen die Verben auf -ся in Lektion 30.</p>"
        }
      ],
      merke: [
        "Erst normal konjugieren, dann -ся anhängen.",
        "Nach Konsonant -ся (занима́ешься), nach Vokal -сь (занима́юсь, занима́етесь).",
        "-тся / -ться klingt wie „-zza“."
      ],
      links: [{ typ: "lektion", ziel: "30", text: "Vorschau: Lektion 30 · Reflexive Verben" }],
      aufgaben: [
        { typ: "raster", frage: "Ergänze die Formen von занима́ться.", kopf: ["Person", "Form"], zeilen: [["я", ["занима́юсь"]], ["ты", ["занима́ешься"]], ["он / она́", ["занима́ется"]], ["они́", ["занима́ются"]]], erklaerung: "е-Gruppe plus -ся/-сь: занима́ю + сь (nach Vokal), занима́ешь + ся (nach Konsonant)." },
        { typ: "mc", satz: "Я занима́ю___ .", frage: "Welche Endung passt?", optionen: ["-сь", "-ся", "-тся"], richtig: 0, erklaerung: "занима́ю endet auf einen Vokal, also -сь: занима́юсь." },
        { typ: "input", satz: "Я ___ .", frage: "„Ich lerne / Ich gehe zur Schule.“ Schreib die passende Form von учи́ться.", antworten: ["учу́сь"], erklaerung: "я учу́ (wie учи́ть) + сь nach Vokal: учу́сь." },
        { typ: "luecken", frage: "„Lernst du (gehst du zur Schule)?“ – „Ja, ich lerne.“ Ergänze die Formen von учи́ться.", text: "Ты {1}? – Да, я {2}.", luecken: [["у́чишься"], ["учу́сь"]], erklaerung: "ты у́чишь + ся (nach Konsonant), я учу́ + сь (nach Vokal)." },
        { typ: "reihenfolge", frage: "Bilde „du beschäftigst dich“ aus den Teilen.", teile: ["занима́", "ешь", "ся"], trenner: "", erklaerung: "Stamm + Endung -ешь + -ся: занима́ешься." },
        { typ: "input", satz: "Где нахо́дится банк?", frage: "Übersetze ins Deutsche.", antworten: ["Wo befindet sich die Bank", "Wo ist die Bank", "Wo befindet sich eine Bank", "Wo ist eine Bank", "Wo liegt die Bank"], erklaerung: "нахо́дится = befindet sich. Im Deutschen sagt man meist einfach „Wo ist …?“." },
        { typ: "mc", frage: "Fehler finden: Welche Form ist falsch?", optionen: ["я занима́юся", "я занима́юсь", "ты занима́ешься", "они́ занима́ются"], richtig: 0, erklaerung: "Nach einem Vokal steht -сь: я занима́юсь." }
      ]
    }
  ],
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Welches Verb gehört zur и-Konjugation?", optionen: ["говори́ть", "чита́ть", "рабо́тать", "гуля́ть"], richtig: 0, erklaerung: "-ить: говори́ть. Die anderen enden auf -ать/-ять und gehören zur е-Gruppe (Ausnahme: спать gehört trotz -ать zur и-Gruppe)." },
      { typ: "luecken", frage: "„Mama kocht, und Papa liest.“ Ergänze die Verben.", text: "Ма́ма {1}, а па́па {2}.", luecken: [["гото́вит"], ["чита́ет"]], erklaerung: "гото́вить (и-Gruppe, л nur bei я): она́ гото́вит. чита́ть (е-Gruppe): он чита́ет." },
      { typ: "input", satz: "Я люблю́ чай.", frage: "Übersetze ins Deutsche.", antworten: ["Ich liebe Tee", "Ich mag Tee", "Ich trinke gern Tee"], erklaerung: "люби́ть = lieben, mögen." },
      { typ: "input", satz: "Ты ___ ?", frage: "„Lernst du (gerade)?“ Schreib die passende Form von занима́ться.", antworten: ["занима́ешься"], erklaerung: "ты занима́ешь + ся (nach Konsonant): занима́ешься." },
      { typ: "mc", satz: "Я ___ здесь.", frage: "„Ich bleibe hier.“ Welche Form von остава́ться passt?", optionen: ["остаю́сь", "остаю́ся", "остаётся", "остаёшься"], richtig: 0, erklaerung: "я остаю́ + сь (nach Vokal): остаю́сь." }
    ]
  },
  wiederholung: [
    { lektion: "7", typ: "mc", satz: "Где ты ___ ?", frage: "„Wo wohnst du?“ Welche Form passt?", optionen: ["живёшь", "живу́", "живёт", "живу́т"], richtig: 0, erklaerung: "ты живёшь: betonte Endung, deshalb ё." },
    { lektion: "7", typ: "mc", satz: "Де́ти ___ .", frage: "„Die Kinder spielen.“ Welche Form passt?", optionen: ["игра́ют", "игра́ет", "игра́ем", "игра́ешь"], richtig: 0, erklaerung: "де́ти = они́ → игра́ют." },
    { lektion: "6", typ: "mc", satz: "___ роди́тели", frage: "„meine Eltern“: Was passt?", optionen: ["мои́", "моя́", "мой", "моё"], richtig: 0, erklaerung: "роди́тели ist Mehrzahl: мои́." },
    { lektion: "5", typ: "mc", wort: "ребёнок", frage: "Wie lautet die Mehrzahl?", optionen: ["де́ти", "ребёнки", "ребёнка", "ребёнокы"], richtig: 0, erklaerung: "Die Mehrzahl ist ein ganz anderes Wort: де́ти." }
  ]
});
