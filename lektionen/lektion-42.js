// Lektion 42 (Modul 4, B2): Partizipien selbst bilden. Ergänzung ohne Wortblock, Titel und Ziel in index.js.
// Personen im Lesetext sind erfunden.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "42",
  einleitung:
    "<p>In Lektion 34 hast du Partizipien nur erkannt. Auf B2 bildest du sie selbst. Sie ersetzen einen кото́рый-Satz und stehen vor allem in geschriebener Sprache: Nachrichten, Briefe, Aushänge.</p>",
  abschnitte: [
    {
      titel: "Partizip Präsens Aktiv: чита́ющий",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["sie (3. Person Mehrzahl)", "Partizip", "Bedeutung"],
          zeilen: [
            ["чита́<b>ют</b>", "чита́<b>ющ</b>ий", "der liest, lesend"],
            ["иду́<b>т</b>", "иду́<b>щ</b>ий", "der geht"],
            ["говор<b>я́т</b>", "говор<b>я́щ</b>ий", "der spricht"],
            ["лежа́<b>т</b>", "лежа́<b>щ</b>ий", "der liegt"],
            ["занима́ются", "занима́ющий<b>ся</b>", "der sich beschäftigt (-ся bleibt immer -ся)"]
          ]
        },
        {
          typ: "text",
          html: "<p>Regel: Form für „sie“ nehmen, <strong>-т</strong> weg, <strong>-щий</strong> anhängen. Das Partizip wird wie хоро́ший dekliniert: живу́щий, живу́щая, живу́щую, живу́щего …</p>"
        }
      ],
      merke: [
        "чита́ют → чита́ющий, говоря́т → говоря́щий: „sie“-Form ohne -т, dazu -щий.",
        "Dekliniert wie хоро́ший; -ся bleibt -ся: занима́ющийся."
      ],
      links: [{ typ: "lektion", ziel: "34", text: "Siehe auch: Lektion 34 · Partizipien erkennen" }],
      aufgaben: [
        { typ: "input", frage: "Bilde das Partizip Präsens Aktiv von чита́ть.", antworten: ["чита́ющий"], erklaerung: "чита́ют → чита́ющий." },
        { typ: "input", frage: "Bilde das Partizip Präsens Aktiv von писа́ть (sie пи́шут).", antworten: ["пи́шущий"], erklaerung: "пи́шут → пи́шущий." },
        { typ: "input", frage: "Bilde das Partizip Präsens Aktiv von говори́ть.", antworten: ["говоря́щий"], erklaerung: "говоря́т → говоря́щий." },
        { typ: "input", frage: "Bilde das Partizip Präsens Aktiv von жить (sie живу́т).", antworten: ["живу́щий"], erklaerung: "живу́т → живу́щий." },
        { typ: "input", satz: "Я зна́ю де́вушку, ___ в Ташке́нте.", frage: "„… ein Mädchen, das in Taschkent wohnt“ (жить, Akkusativ weiblich)", antworten: ["живу́щую"], erklaerung: "Endung wie хоро́шую: живу́щую." },
        { typ: "input", satz: "студе́нт, изуча́ющий ру́сский язы́к", frage: "Übersetze ins Deutsche.", antworten: ["ein Student, der Russisch lernt", "der Student, der Russisch lernt", "ein Student, der die russische Sprache lernt", "ein Russisch lernender Student", "Student, der Russisch lernt"], erklaerung: "изуча́ющий = der lernt, studiert." },
        { typ: "mc", wort: "занима́ться", frage: "Wie lautet das Partizip Präsens Aktiv?", optionen: ["занима́ющийся", "занима́ющий", "занима́ющася"], richtig: 0, erklaerung: "-ся bleibt nach Konsonant und Vokal -ся." },
        { typ: "raster", frage: "Bilde die „sie“-Form und das Partizip.", kopf: ["Verb", "sie", "Partizip"], zeilen: [["де́лать", ["де́лают"], ["де́лающий"]], ["стоя́ть", ["стоя́т"], ["стоя́щий"]], ["идти́", ["иду́т"], ["иду́щий"]]], erklaerung: "-т weg, -щий dazu." },
        { typ: "input", satz: "Челове́к, ___ по-ру́сски, мне помо́г.", frage: "„Ein Mann, der Russisch spricht, hat mir geholfen.“ (говори́ть)", antworten: ["говоря́щий"], erklaerung: "Nominativ männlich: говоря́щий." }
      ]
    },
    {
      titel: "Partizip Vergangenheit Aktiv: прочита́вший",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Vergangenheit", "Partizip", "Bedeutung"],
          zeilen: [
            ["чита́<b>л</b>", "чита́<b>вш</b>ий", "der gelesen hat (las)"],
            ["прочита́<b>л</b>", "прочита́<b>вш</b>ий", "der (fertig) gelesen hat"],
            ["прие́ха<b>л</b>", "прие́ха<b>вш</b>ий", "der angekommen ist"],
            ["принёс", "принёс<b>ш</b>ий", "der gebracht hat (ohne -л: -ший)"],
            ["ушё<b>л</b>", "уше́д<b>ш</b>ий", "der weggegangen ist (Ausnahme)"]
          ]
        }
      ],
      merke: [
        "-л weg, -вший dazu: прочита́л → прочита́вший.",
        "Beide Aspekte möglich: чита́вший (las), прочита́вший (hat gelesen)."
      ],
      aufgaben: [
        { typ: "input", frage: "Bilde das Partizip Vergangenheit Aktiv von прочита́ть.", antworten: ["прочита́вший"], erklaerung: "прочита́л → прочита́вший." },
        { typ: "input", frage: "Bilde das Partizip Vergangenheit Aktiv von написа́ть.", antworten: ["написа́вший"], erklaerung: "написа́л → написа́вший." },
        { typ: "input", frage: "Bilde das Partizip Vergangenheit Aktiv von прие́хать.", antworten: ["прие́хавший"], erklaerung: "прие́хал → прие́хавший." },
        { typ: "input", frage: "Bilde das Partizip Vergangenheit Aktiv von сказа́ть.", antworten: ["сказа́вший"], erklaerung: "сказа́л → сказа́вший." },
        { typ: "input", satz: "Мы встре́тили дру́га, ___ из Москвы́.", frage: "„… einen Freund, der aus Moskau gekommen war“ (прие́хать, Akkusativ belebt)", antworten: ["прие́хавшего"], erklaerung: "Akkusativ belebt = Genitiv: прие́хавшего." },
        { typ: "input", satz: "Челове́к, позвони́вший вчера́, – мой дя́дя.", frage: "Übersetze ins Deutsche.", antworten: ["Der Mann, der gestern angerufen hat, ist mein Onkel", "Der Mensch, der gestern angerufen hat, ist mein Onkel", "Der Mann, der gestern anrief, ist mein Onkel"], erklaerung: "позвони́вший = der angerufen hat." },
        { typ: "mc", frage: "„die Frau, die gearbeitet hat“", optionen: ["же́нщина, рабо́тавшая", "же́нщина, рабо́тающая", "же́нщина, рабо́тавший"], richtig: 0, erklaerung: "Vergangenheit -вш-, weiblich -ая." },
        { typ: "input", satz: "де́вочка, игра́вшая в саду́", frage: "Ersetze durch einen кото́рый-Satz: де́вочка, кото́рая …", antworten: ["де́вочка, кото́рая игра́ла в саду́", "кото́рая игра́ла в саду́"], erklaerung: "игра́вшая = кото́рая игра́ла." },
        { typ: "raster", frage: "Bilde das Partizip Vergangenheit Aktiv.", kopf: ["Verb", "Partizip"], zeilen: [["де́лать", ["де́лавший"]], ["купи́ть", ["купи́вший"]], ["уйти́", ["уше́дший"]]], erklaerung: "уйти́ ist eine Ausnahme: уше́дший." }
      ]
    },
    {
      titel: "Partizip Passiv: прочи́танный, люби́мый",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Verb (perfektiv)", "Partizip Passiv", "Kurzform (Lektion 39)"],
          zeilen: [
            ["прочита́ть", "прочи́та<b>нн</b>ый (gelesen)", "прочи́тан"],
            ["откры́ть", "откры́<b>т</b>ый (geöffnet)", "откры́т"],
            ["пригото́вить", "пригото́вл<b>енн</b>ый (zubereitet)", "пригото́влен"],
            ["купи́ть", "ку́пл<b>енн</b>ый (gekauft)", "ку́плен"],
            ["получи́ть", "полу́ч<b>енн</b>ый (erhalten)", "полу́чен"]
          ]
        },
        {
          typ: "text",
          html: "<p>Verben auf -ать/-ять: <strong>-нный</strong>; auf -ить: <strong>-енный</strong> (oft mit Lautwechsel wie im „ich“-Form: куплю́ → ку́пленный); kurze Verben: <strong>-тый</strong>. Präsens Passiv gibt es fast nur in festen Wörtern: <strong>люби́мый</strong> (geliebt, Lieblings-), <strong>уважа́емый</strong> (geehrt).</p>"
        }
      ],
      merke: [
        "-ать → -анный, -ить → -енный, kurze Verben → -тый.",
        "Langform vor dem Nomen: прочи́танная кни́га. Kurzform als Aussage: Кни́га прочи́тана."
      ],
      aufgaben: [
        { typ: "input", frage: "Bilde das Partizip Passiv von прочита́ть.", antworten: ["прочи́танный"], erklaerung: "-ать → -анный, Betonung wandert: прочи́танный." },
        { typ: "input", frage: "Bilde das Partizip Passiv von откры́ть.", antworten: ["откры́тый"], erklaerung: "kurzes Verb: -тый." },
        { typ: "input", frage: "Bilde das Partizip Passiv von пригото́вить.", antworten: ["пригото́вленный"], erklaerung: "пригото́влю → пригото́вленный." },
        { typ: "input", frage: "Bilde das Partizip Passiv von купи́ть.", antworten: ["ку́пленный"], erklaerung: "куплю́ → ку́пленный." },
        { typ: "input", satz: "Я съел ___ ма́мой плов.", frage: "„… den von Mama gekochten Plov“ (пригото́вить, Akkusativ unbelebt)", antworten: ["пригото́вленный"], erklaerung: "Akkusativ unbelebt männlich = Nominativ." },
        { typ: "input", satz: "Вот письмо́, полу́ченное вчера́.", frage: "Übersetze ins Deutsche.", antworten: ["Hier ist der Brief, der gestern angekommen ist", "Hier ist der gestern erhaltene Brief", "Hier ist der Brief, der gestern gekommen ist", "Hier ist der gestern bekommene Brief", "Hier ist der Brief, den wir gestern bekommen haben"], erklaerung: "полу́ченный = erhalten." },
        { typ: "mc", frage: "Уважа́емые го́сти! Was bedeutet уважа́емый?", optionen: ["geehrt, verehrt", "geliebt", "eingeladen"], richtig: 0, erklaerung: "уважа́ть = achten, ehren." },
        { typ: "mc", wort: "прочи́танный", frage: "Welche Form passt zu кни́га?", optionen: ["прочи́танная кни́га", "прочи́танный кни́га", "прочи́танное кни́га"], richtig: 0, erklaerung: "кни́га ist weiblich: -ая." },
        { typ: "raster", frage: "Bilde das Partizip Passiv passend zum Nomen.", kopf: ["Nomen (Verb)", "Partizip"], zeilen: [["кни́га (прочита́ть)", ["прочи́танная"]], ["окно́ (откры́ть)", ["откры́тое"]], ["пода́рок (купи́ть)", ["ку́пленный"]]], erklaerung: "Endung nach dem Nomen: -ая, -ое, -ый." }
      ]
    },
    {
      titel: "Lesetext: Aushang im Treppenhaus",
      erklaerung: [
        {
          typ: "lesetext",
          titel: "Объявле́ние",
          saetze: [
            ["Уважа́емые жильцы́!", "Sehr geehrte Bewohner!"],
            ["Всех, живу́щих в на́шем до́ме, приглаша́ем на собра́ние.", "Alle, die in unserem Haus wohnen, laden wir zu einer Versammlung ein."],
            ["Собра́ние, назна́ченное на суббо́ту, начнётся в шесть часо́в.", "Die für Samstag angesetzte Versammlung beginnt um sechs Uhr."],
            ["Мы обсу́дим ремо́нт, на́чатый в про́шлом году́.", "Wir besprechen die Renovierung, die letztes Jahr begonnen wurde."],
            ["Жильцы́, не получи́вшие пи́сьма, мо́гут взять их в пе́рвой кварти́ре.", "Bewohner, die die Briefe nicht erhalten haben, können sie in Wohnung 1 abholen."],
            ["Про́сим всех, жела́ющих вы́ступить, сообщи́ть об э́том зара́нее.", "Wir bitten alle, die sprechen möchten, das vorher mitzuteilen."],
            ["Спаси́бо за понима́ние!", "Danke für Ihr Verständnis!"]
          ],
          woerter: { "жильцы́": "Bewohner, Mieter", "собра́ние": "Versammlung", "назна́ченное": "angesetzt (назна́чить)", "обсу́дим": "wir besprechen", "на́чатый": "begonnen (нача́ть)", "вы́ступить": "sprechen, auftreten", "зара́нее": "im Voraus" }
        }
      ],
      merke: ["Aushänge, Briefe und Nachrichten sind voller Partizipien. Im Gespräch sagt man lieber кото́рый."],
      aufgaben: [
        { typ: "mc", frage: "Wann ist die Versammlung?", optionen: ["Samstag um sechs", "Sonntag um sechs", "Samstag um acht"], richtig: 0, erklaerung: "назна́ченное на суббо́ту … в шесть часо́в." },
        { typ: "input", frage: "Was wird besprochen? (deutsch)", antworten: ["die Renovierung", "Renovierung", "die Reparatur", "Reparatur", "Renovierung des Hauses"], erklaerung: "ремо́нт = Renovierung, Reparatur." },
        { typ: "raster", frage: "Welches Partizip steht im Text?", kopf: ["Bedeutung", "Partizip im Text"], zeilen: [["die wohnen", ["живу́щих"]], ["angesetzt", ["назна́ченное"]], ["begonnen", ["на́чатый"]]], erklaerung: "Aktiv: -щ-, Passiv: -нн- / -т-." },
        { typ: "input", satz: "Жильцы́, не получи́вшие пи́сьма, …", frage: "Übersetze ins Deutsche.", antworten: ["Bewohner, die die Briefe nicht erhalten haben", "Die Bewohner, die die Briefe nicht bekommen haben", "Bewohner, die keine Briefe bekommen haben", "Bewohner, die die Briefe nicht bekommen haben", "Die Bewohner, die keine Briefe erhalten haben"], erklaerung: "получи́вшие = die erhalten haben." },
        { typ: "mc", frage: "Welcher Stil ist der Text?", optionen: ["förmlich, schriftlich", "locker, unter Freunden"], richtig: 0, erklaerung: "Уважа́емые …, Partizipien, Про́сим: typisch förmlich." }
      ]
    },
    {
      titel: "Frei schreiben",
      erklaerung: [
        { typ: "text", html: "<p>Schreib eigene Sätze mit Partizipien und vergleiche mit der Musterantwort. Ein кото́рый-Satz ist auch richtig, aber üb hier das Partizip.</p>" }
      ],
      aufgaben: [
        { typ: "frei", frage: "Beschreib eine Person aus deiner Familie mit einem Partizip (z. B. живу́щий, рабо́тающий).", muster: ["Мой брат, живу́щий в Москве́, рабо́тает врачо́м.", "У меня́ есть тётя, рабо́тающая в шко́ле."], pruefliste: ["Partizip Präsens Aktiv -щий", "Endung passt zum Nomen"], erklaerung: "Das Partizip richtet sich nach dem Nomen." },
        { typ: "frei", frage: "Verbinde mit einem Partizip: Я купи́л кни́гу. Её мне посове́товал друг.", muster: ["Я купи́л кни́гу, посове́тованную дру́гом."], pruefliste: ["Partizip Passiv -анн-", "von wem: Instrumental"], erklaerung: "посове́товать → посове́тованный; von wem = Instrumental." },
        { typ: "frei", frage: "Begrüß förmlich die Gäste einer Feier (Уважа́емые …) mit einem Partizip.", muster: ["Дороги́е и уважа́емые го́сти! Мы ра́ды приве́тствовать всех, прише́дших на наш пра́здник."], pruefliste: ["Уважа́емые го́сти", "Partizip Vergangenheit: прише́дших"], erklaerung: "прийти́ → прише́дший (Ausnahme)." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 15,
    aufgaben: [
      { typ: "luecken", frage: "„Der Mann, der dort steht, ist mein Onkel, der gestern angekommen ist.“", text: "Мужчи́на, {1} там, – мой дя́дя, {2} вчера́.", luecken: [["стоя́щий"], ["прие́хавший"]], erklaerung: "Präsens: -щий, Vergangenheit: -вший." },
      { typ: "input", satz: "Э́то мой ___ фильм.", frage: "„Das ist mein Lieblingsfilm.“", antworten: ["люби́мый"], erklaerung: "люби́мый = Lieblings-." },
      { typ: "mc", frage: "„die geöffnete Tür“", optionen: ["откры́тая дверь", "открыва́ющая дверь", "откры́вшая дверь"], richtig: 0, erklaerung: "Passiv: откры́тый; дверь ist weiblich." },
      { typ: "input", satz: "кни́га, напи́санная ба́бушкой", frage: "Übersetze ins Deutsche.", antworten: ["ein Buch, das von Oma geschrieben wurde", "das von Oma geschriebene Buch", "ein von Oma geschriebenes Buch", "das Buch, das Oma geschrieben hat"], erklaerung: "Passiv + Instrumental = von wem." },
      { typ: "input", satz: "Я ви́жу дете́й, ___ в футбо́л.", frage: "„Ich sehe Kinder, die Fußball spielen.“ (игра́ть, Akkusativ Mehrzahl belebt)", antworten: ["игра́ющих"], erklaerung: "Akkusativ belebt Mehrzahl = Genitiv: игра́ющих." }
    ]
  },
  wiederholung: [
    { lektion: "34", typ: "mc", wort: "чита́ющий", frage: "Was bedeutet die Form?", optionen: ["der liest", "der gelesen hat", "gelesen"], richtig: 0, erklaerung: "-ющ- = Präsens Aktiv." },
    { lektion: "39", typ: "input", satz: "Дом ___ в 1990 году́.", frage: "„Das Haus wurde 1990 gebaut.“ (Kurzform)", antworten: ["постро́ен"], erklaerung: "Kurzform männlich." },
    { lektion: "33", typ: "input", satz: "Э́то друг, ___ я тебе́ расска́зывал.", frage: "„Das ist der Freund, von dem ich dir erzählt habe.“", antworten: ["о кото́ром"], erklaerung: "расска́зывать о + Präpositiv." }
  ]
});
