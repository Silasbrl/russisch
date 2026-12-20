// Ergänzung D6b: So reden wir wirklich. Titel und Ziel stehen in index.js (ergaenzung, ohne Wortblock).
// Gesprochene Kurzformen, Gesprächswörter, Reaktionen, Anreden in usbekischen Familien. Nur Grammatik bis Lektion 23.
// TODO prüfen (mit der Familie): ака́ / опа́ / апа́, -джон, хоп, рахма́т, Schreibung mit Bindestrich. Regional verschieden.
// Personen und Namen sind erfunden.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "D6b",
  einleitung:
    "<p>In der App lernst du sauberes Russisch. Am Familientisch klingt es anders: schneller, kürzer und voller kleiner Wörter. " +
    "Diese Lektion zeigt dir, was du <strong>verstehen</strong> solltest. Selbst sagen musst du nicht alles, gerade zu Älteren bleibst du besser bei der vollen Form.</p>",
  abschnitte: [
    {
      titel: "Kurzformen: здра́сте, щас, чё",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Beim schnellen Sprechen werden häufige Wörter verkürzt. Geschrieben sieht man das nur in Chats.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["schriftlich", "gesprochen", "Hinweis"],
          zeilen: [
            ["здра́вствуйте", "здра́сте", "ganz normal, auch zu Älteren"],
            ["сейча́с", "щас", "sehr häufig: Щас! = Sofort! Gleich!"],
            ["что", "чё", "locker, unter Jüngeren; zu Älteren lieber что"],
            ["ничего́", "ничё", "locker: Ничё! = Macht nichts!"],
            ["ты́сяча", "ты́ща", "beim Geld: две ты́щи"],
            ["пожа́луйста", "klingt wie „paschalsta“", "nur Aussprache"]
          ]
        }
      ],
      merke: [
        "здра́сте = здра́вствуйте, щас = сейча́с, чё = что, ничё = ничего́.",
        "Verstehen ja, selbst sagen vorsichtig: чё und ничё klingen salopp."
      ],
      links: [
        { typ: "lektion", ziel: "D2", text: "Rufformen Мам! Пап!: Dialog 2" }
      ],
      aufgaben: [
        { typ: "input", wort: "щас", frage: "Wofür steht diese Kurzform? (schriftliches Wort)", antworten: ["сейча́с"], erklaerung: "щас = сейча́с (jetzt, gleich)." },
        { typ: "input", wort: "здра́сте", frage: "Wofür steht diese Kurzform?", antworten: ["здра́вствуйте"], erklaerung: "здра́сте ist die gesprochene Form von здра́вствуйте." },
        { typ: "input", satz: "Чё ты де́лаешь?", frage: "Übersetze ins Deutsche.", antworten: ["Was machst du", "Was tust du", "Was machst du gerade"], erklaerung: "чё = что." },
        { typ: "mc", frage: "Du begrüßt die Freundin deiner Oma. Was passt am besten?", optionen: ["Здра́сте!", "Чё как?", "Приве́т!"], richtig: 0, erklaerung: "здра́сте ist höflich genug. Чё как? ist sehr locker, приве́т nur unter Vertrauten." },
        { typ: "raster", frage: "Schreib die volle Form.", kopf: ["gesprochen", "schriftlich"], zeilen: [["щас", ["сейча́с"]], ["чё", ["что"]], ["ничё", ["ничего́"]], ["ты́ща", ["ты́сяча"]]], erklaerung: "Die Kurzformen hörst du ständig, geschrieben wird die volle Form." }
      ]
    },
    {
      titel: "Gesprächswörter: ну, слу́шай, ла́дно, коро́че",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Diese Wörter tragen kaum Inhalt, aber sie steuern das Gespräch. Wer sie kennt, versteht viel mehr.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Wort", "etwa", "Beispiel"],
          zeilen: [
            ["ну", "na, tja, also", "Ну, не зна́ю. (Tja, weiß nicht.) Ну дава́й! (Na los!)"],
            ["слу́шай / слу́шайте", "hör mal / hören Sie", "Слу́шай, ты за́втра свобо́ден?"],
            ["ла́дно", "okay, na gut", "Ла́дно, пока́!"],
            ["вот", "da, genau, siehst du", "Вот! Я же говори́л."],
            ["зна́чит", "also, das heißt", "Зна́чит, за́втра в пять."],
            ["коро́че", "kurz gesagt, also (Füllwort)", "Коро́че, мы опозда́ли."],
            ["ти́па", "so wie, quasi (jugendlich)", "Он ти́па врач."]
          ]
        }
      ],
      merke: [
        "ну = na / tja, слу́шай = hör mal, ла́дно = okay.",
        "зна́чит = also, коро́че = kurz gesagt (Füllwort)."
      ],
      aufgaben: [
        { typ: "input", satz: "Слу́шай, ты до́ма?", frage: "Übersetze ins Deutsche.", antworten: ["Hör mal, bist du zu Hause", "Hör mal, bist du zuhause", "Hör zu, bist du zu Hause", "Sag mal, bist du zu Hause"], erklaerung: "слу́шай = hör mal." },
        { typ: "mc", frage: "Dein Cousin schlägt etwas vor, du bist einverstanden: „Okay!“", optionen: ["Ла́дно!", "Коро́че!", "Слу́шай!"], richtig: 0, erklaerung: "ла́дно = okay, na gut." },
        { typ: "input", satz: "___ , за́втра в семь.", frage: "„Also, morgen um sieben.“ Ergänze (zusammenfassen).", antworten: ["Зна́чит", "Коро́че"], erklaerung: "зна́чит oder коро́че fassen zusammen." },
        { typ: "input", satz: "Ну, не зна́ю.", frage: "Übersetze ins Deutsche.", antworten: ["Tja, ich weiß nicht", "Na ja, ich weiß nicht", "Tja, weiß nicht", "Na, ich weiß nicht", "Hm, ich weiß nicht", "Naja, ich weiß nicht"], erklaerung: "ну drückt hier Zögern aus." },
        { typ: "luecken", frage: "„Hör mal, Mama ruft. Okay, tschüss!“", text: "{1}, ма́ма зовёт. {2}, пока́!", luecken: [["Слу́шай"], ["Ла́дно"]], erklaerung: "зовёт = ruft (nach dir)." }
      ]
    },
    {
      titel: "Reaktionen: Да ла́дно! Ничего́ себе́!",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Mit kurzen Reaktionen zeigst du, dass du zuhörst. Viele lassen sich nicht wörtlich übersetzen.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Russisch", "etwa", "wann"],
          zeilen: [
            ["Да ла́дно!", "Ach komm! Echt jetzt?", "Überraschung, leichter Zweifel"],
            ["Ничего́ себе́!", "Wow! Nicht schlecht!", "Staunen"],
            ["Пра́вда?", "Wirklich?", "nachfragen"],
            ["Коне́чно!", "Klar! Natürlich!", "zustimmen"],
            ["Класс!", "Super!", "Freude (locker)"],
            ["Ужа́с!", "Schrecklich!", "Mitgefühl, Ärger"],
            ["Сла́ва Бо́гу!", "Gott sei Dank!", "Erleichterung"],
            ["Ой!", "Oh! Au!", "Schreck, Missgeschick"]
          ]
        }
      ],
      merke: [
        "Да ла́дно! = Echt jetzt? Ничего́ себе́! = Wow!",
        "Пра́вда? = Wirklich? Коне́чно! = Klar! Ужа́с! = Schrecklich!"
      ],
      aufgaben: [
        { typ: "mc", frage: "Oma erzählt: Dima hat ein Auto gekauft. Du staunst.", optionen: ["Ничего́ себе́!", "Ужа́с!", "Сла́ва Бо́гу!"], richtig: 0, erklaerung: "Staunen: Ничего́ себе́!" },
        { typ: "input", satz: "Да ла́дно!", frage: "Übersetze ins Deutsche (Überraschung).", antworten: ["Ach komm", "Echt jetzt", "Echt", "Wirklich", "Ach was", "Nicht dein Ernst", "Im Ernst"], erklaerung: "Да ла́дно! drückt Überraschung oder leichten Zweifel aus." },
        { typ: "input", frage: "„Gott sei Dank!“ Schreib es auf Russisch.", antworten: ["Сла́ва Бо́гу"], erklaerung: "Сла́ва Бо́гу! = Gott sei Dank!" },
        { typ: "mc", frage: "Deine Tante sagt: „Па́па в больни́це.“ (im Krankenhaus) Was passt?", optionen: ["Ой, ужа́с! Что случи́лось?", "Класс!", "Ничего́ себе́!"], richtig: 0, erklaerung: "Mitgefühl: Ой, ужа́с! Что случи́лось? (Was ist passiert?)" },
        { typ: "input", satz: "Ты за́втра свобо́ден? – Коне́чно!", frage: "Was bedeutet die Antwort?", antworten: ["Klar", "Natürlich", "Na klar", "Sicher"], erklaerung: "Коне́чно = klar, natürlich." }
      ]
    },
    {
      titel: "In usbekischen Familien: ака́, опа́, -джон, хоп",
      erklaerung: [
        {
          typ: "text",
          html: "<p>In Familien aus Usbekistan mischt sich ins Russische oft Usbekisch, vor allem bei Anreden und Grüßen. " +
            "Was genau gesagt wird, ist von Familie zu Familie verschieden. <strong>Frag am besten nach, was bei euch üblich ist.</strong></p>"
        },
        {
          typ: "tabelle",
          kopf: ["Wort", "Bedeutung", "Beispiel"],
          zeilen: [
            ["ака́", "älterer Bruder; Anrede für einen älteren Mann", "Руста́м-ака́, здра́сте!"],
            ["опа́ / апа́", "ältere Schwester; Anrede für eine ältere Frau", "Ло́ла-опа́, спаси́бо!"],
            ["-джон", "liebevolle Endung an Namen", "Ди́маджон, иди́ сюда́!"],
            ["хоп", "okay, einverstanden", "За́втра в шесть? – Хоп!"],
            ["рахма́т", "danke (usbekisch)", "Рахма́т, всё о́чень вку́сно!"],
            ["Ассала́му але́йкум! – Ва але́йкум ассала́м!", "Friede sei mit dir (Gruß und Antwort)", "verbreiteter Gruß, vor allem unter Älteren"]
          ]
        },
        {
          typ: "text",
          html: "<p>ака́ und опа́ hängt man an den Vornamen an. Gerade bei Älteren zeigt das Respekt, ähnlich wie Vorname und Vatersname im Russischen.</p>"
        }
      ],
      merke: [
        "Vorname + ака́ (Mann) / опа́ (Frau): respektvolle Anrede für Ältere.",
        "-джон = lieb: Ди́маджон. хоп = okay. рахма́т = danke.",
        "In jeder Familie anders: nachfragen!"
      ],
      aufgaben: [
        { typ: "mc", frage: "Du begrüßt respektvoll den älteren Onkel Rustam.", optionen: ["Руста́м-ака́, здра́сте!", "Руста́м-опа́, здра́сте!", "Руста́мджон, приве́т!"], richtig: 0, erklaerung: "Älterer Mann: ака́. опа́ ist für Frauen, -джон eher für Jüngere oder sehr Vertraute." },
        { typ: "input", frage: "Wie sprichst du die ältere Tante Lola respektvoll an? (Name + Anrede)", antworten: ["Ло́ла-опа́", "Ло́ла-апа́", "Ло́ла опа́", "Ло́ла апа́"], erklaerung: "Ältere Frau: Vorname + опа́ (oder апа́)." },
        { typ: "input", satz: "За́втра в шесть? – Хоп!", frage: "Was bedeutet die Antwort?", antworten: ["Okay", "Ok", "Einverstanden", "Gut", "In Ordnung", "Abgemacht"], erklaerung: "хоп = okay, einverstanden." },
        { typ: "input", wort: "рахма́т", frage: "Was bedeutet dieses usbekische Wort?", antworten: ["danke"], erklaerung: "рахма́т = danke, entspricht спаси́бо." },
        { typ: "mc", frage: "Ein älterer Nachbar grüßt: „Ассала́му але́йкум!“ Was antwortest du?", optionen: ["Ва але́йкум ассала́м!", "Ассала́му але́йкум!", "Пока́!"], richtig: 0, erklaerung: "Die feste Antwort ist Ва але́йкум ассала́м!" }
      ]
    },
    {
      titel: "Lesetext: Anruf vom Cousin",
      erklaerung: [
        {
          typ: "lesetext",
          titel: "Anruf vom Cousin",
          saetze: [
            ["– Алло́, Дим, приве́т! Ты щас где?", "– Hallo, Dima, hi! Wo bist du gerade?"],
            ["– Здоро́во! Ну, до́ма. А чё?", "– Hi! Na ja, zu Hause. Wieso?"],
            ["– Слу́шай, ба́бушка зовёт на плов. Ты мо́жешь?", "– Hör mal, Oma lädt zum Plov ein. Kannst du?"],
            ["– Да ла́дно! Коне́чно могу́. Во ско́лько?", "– Echt jetzt? Klar kann ich. Um wie viel Uhr?"],
            ["– Коро́че, в шесть. И Руста́м-ака́ то́же бу́дет.", "– Also, um sechs. Und Onkel Rustam ist auch da."],
            ["– Ничего́ себе́! Хоп, до ве́чера!", "– Wow! Okay, bis heute Abend!"]
          ],
          woerter: {
            "щас": "gleich, gerade (= сейча́с)",
            "здоро́во": "hi (locker, unter Männern)",
            "чё": "was (= что)",
            "слу́шай": "hör mal",
            "зовёт": "ruft, lädt ein",
            "ла́дно": "okay; Да ла́дно! = Echt jetzt?",
            "коро́че": "kurz gesagt, also",
            "Руста́м-ака́": "Onkel Rustam (ака́ = Anrede für einen älteren Mann)",
            "хоп": "okay"
          }
        }
      ],
      merke: [
        "А чё? = Wieso? Was ist los? (locker)",
        "Здоро́во! = Hi! (locker, unter Männern)"
      ],
      aufgaben: [
        { typ: "mc", frage: "Wohin lädt Oma ein?", optionen: ["zum Plov", "ins Kino", "zum Basar"], richtig: 0, erklaerung: "ба́бушка зовёт на плов = Oma lädt zum Plov ein." },
        { typ: "input", satz: "Ты щас где?", frage: "Übersetze ins Deutsche.", antworten: ["Wo bist du gerade", "Wo bist du jetzt", "Wo bist du"], erklaerung: "щас = сейча́с." },
        { typ: "input", frage: "Um wie viel Uhr ist das Essen? (Zahl)", antworten: ["6", "sechs", "18", "18 Uhr", "6 Uhr", "um sechs", "um 6"], erklaerung: "в шесть = um sechs." },
        { typ: "mc", frage: "Was bedeutet „А чё?“ hier?", optionen: ["Wieso? Was ist los?", "Was ist das?", "Und du?"], richtig: 0, erklaerung: "А чё? fragt locker nach dem Grund." },
        { typ: "frei", frage: "Ein Cousin ruft an und erzählt eine Neuigkeit. Reagiere locker: Gruß, „Echt jetzt?“, Abschied.", muster: ["Здоро́во! … Да ла́дно! Пра́вда? … Ну ла́дно, пока́!"], pruefliste: ["Да ла́дно! / Пра́вда?", "Ну ла́дно, пока́!"], erklaerung: "Nur unter Gleichaltrigen so locker." },
        { typ: "frei", frage: "Du hast gerade keine Zeit. Sag locker „Gleich!“ und dass du später anrufst.", muster: ["Щас! Слу́шай, я тебе́ пото́м позвоню́."], pruefliste: ["щас = gleich", "пото́м позвоню́"], erklaerung: "щас ist die gesprochene Form von сейча́с." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "luecken", frage: "„Hör mal, wo bist du gerade? – Zu Hause. – Okay, tschüss!“", text: "{1}, ты {2} где? – До́ма. – {3}, пока́!", luecken: [["Слу́шай"], ["щас", "сейча́с"], ["Ла́дно", "Хоп"]], erklaerung: "слу́шай, щас (gerade), ла́дно oder хоп (okay)." },
      { typ: "mc", frage: "Welches Wort sagst du zu Älteren besser NICHT?", optionen: ["чё", "здра́сте", "спаси́бо"], richtig: 0, erklaerung: "чё klingt salopp, zu Älteren lieber что." }
    ]
  },
  wiederholung: [
    { lektion: "D2", typ: "input", frage: "Du rufst deinen Vater, ganz vertraut. Wie klingt das?", antworten: ["Пап"], erklaerung: "па́па → Пап!" },
    { lektion: "4", typ: "input", frage: "„Wie heißt das auf Russisch?“ Schreib es auf Russisch.", antworten: ["Как э́то бу́дет по-ру́сски", "Как бу́дет э́то по-ру́сски"], erklaerung: "Как э́то бу́дет по-ру́сски?" },
    { lektion: "9", typ: "input", satz: "Ты не зна́ешь?", frage: "Antworte: „Doch, ich weiß es!“", antworten: ["Зна́ю", "Нет, зна́ю", "Я зна́ю", "Нет, я зна́ю"], erklaerung: "Mit dem Verb antworten: Зна́ю!" },
    { lektion: "D6", typ: "input", satz: "Дава́й встре́тимся за́втра.", frage: "Übersetze ins Deutsche.", antworten: ["Lass uns morgen treffen", "Lass uns uns morgen treffen", "Treffen wir uns morgen"], erklaerung: "Дава́й встре́тимся = Lass uns treffen." }
  ]
});
