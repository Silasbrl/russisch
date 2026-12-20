// Lektion 34: Wortbildung. Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 42 (наде́жда, но́вость, называ́ться, студе́нт, ребя́та, удово́льствие, моро́женое …) und früher.
// Neu eingeführt: Vorsilben при-, у-, в-, вы-, пере-, про- bei Bewegungsverben; Endungen -тель, -ница, -ость, -ние, -ство, -ский, -ний; Verkleinerungen und Kurznamen.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "34",
  einleitung:
    "<p>Russische Wörter sind oft aus Bausteinen zusammengesetzt, ähnlich wie im Deutschen „an-kommen“, „weg-gehen“, „Lehr-er“. " +
    "Wer die wichtigsten Bausteine kennt, kann viele neue Wörter <strong>erraten</strong>, ohne sie gelernt zu haben. " +
    "Diese Lektion ist zum Erkennen gedacht, du musst nicht jedes Beispiel aktiv beherrschen.</p>",
  abschnitte: [
    {
      titel: "Vorsilben bei Bewegungsverben",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Vorsilbe", "Bedeutung", "Beispiel", "Deutsch"],
          zeilen: [
            ["при-", "an-, her-", "<b>при</b>ходи́ть", "ankommen"],
            ["у-", "weg-", "<b>у</b>ходи́ть", "weggehen"],
            ["в-", "hinein-", "<b>в</b>ходи́ть", "hineingehen"],
            ["вы-", "hinaus-", "<b>вы</b>ходи́ть", "hinausgehen"],
            ["пере-", "hinüber-, um-", "<b>пере</b>ходи́ть", "überqueren"],
            ["про-", "vorbei-, durch-", "<b>про</b>ходи́ть", "vorbeigehen, durchgehen"]
          ]
        },
        {
          typ: "text",
          html: "<p>Die Vorsilben funktionieren genauso mit е́здить / е́хать: приезжа́ть / прие́хать (ankommen, mit Fahrzeug), уезжа́ть / уе́хать (wegfahren), переезжа́ть / перее́хать (umziehen). " +
            "Mit Vorsilbe bilden ходи́ть (imperfektiv) und идти́ → -йти (perfektiv) ein Aspektpaar: приходи́ть / прийти́, уходи́ть / уйти́.</p>" +
            "<p>Bekannte Beispiele: <strong>Проходи́те!</strong> (Kommen Sie durch / herein!), <strong>Он пришёл.</strong> (Er ist angekommen.)</p>"
        }
      ],
      merke: [
        "при- = an, у- = weg, в- = hinein, вы- = hinaus.",
        "пере- = hinüber / um-, про- = vorbei / durch.",
        "приходи́ть / прийти́, уходи́ть / уйти́ (Aspektpaare)."
      ],
      links: [{ typ: "lektion", ziel: "28", text: "Siehe auch: Lektion 28 · Bewegungsverben" }],
      aufgaben: [
        { typ: "raster", frage: "Bilde das Verb: ходи́ть mit Vorsilbe.", kopf: ["Deutsch", "Russisch"], zeilen: [["ankommen", ["приходи́ть"]], ["weggehen", ["уходи́ть"]], ["hineingehen", ["входи́ть"]], ["hinausgehen", ["выходи́ть"]]], erklaerung: "при- = an, у- = weg, в- = hinein, вы- = hinaus." },
        { typ: "mc", wort: "выходи́ть", frage: "Was bedeutet das wahrscheinlich?", optionen: ["hinausgehen", "hineingehen", "vorbeigehen", "zurückkommen"], richtig: 0, erklaerung: "вы- = hinaus." },
        { typ: "input", satz: "Когда́ ты ___ домо́й?", frage: "„Wann kommst du (für gewöhnlich) nach Hause?“ Setze приходи́ть ein.", antworten: ["прихо́дишь"], erklaerung: "при- = an-, her-kommen; ты прихо́дишь wie ты хо́дишь." },
        { typ: "input", satz: "Осторо́жно, когда́ ___ у́лицу!", frage: "„Vorsicht, wenn du die Straße überquerst!“ Setze ходи́ть mit der passenden Vorsilbe ein (ты-Form).", antworten: ["перехо́дишь"], erklaerung: "пере- = hinüber: ты перехо́дишь." },
        { typ: "mc", wort: "приезжа́ть", frage: "Was bedeutet das?", optionen: ["ankommen (mit Fahrzeug)", "wegfahren", "umziehen", "vorbeifahren"], richtig: 0, erklaerung: "при- + е́здить." },
        { typ: "mc", wort: "уйти́", frage: "Welcher Aspekt ist das?", optionen: ["perfektiv (Partner von уходи́ть)", "imperfektiv"], richtig: 0, erklaerung: "у- + идти́ → уйти́, perfektiv." },
        { typ: "input", satz: "Он уже́ ушёл.", frage: "Übersetze ins Deutsche.", antworten: ["Er ist schon weg", "Er ist schon gegangen", "Er ist schon weggegangen"], erklaerung: "уйти́ → ушёл = ist weggegangen." },
        { typ: "reihenfolge", frage: "Ordne die Vorsilben: an-, weg-, hinein-, hinaus-.", teile: ["при-", "у-", "в-", "вы-"], erklaerung: "приходи́ть, уходи́ть, входи́ть, выходи́ть." },
        { typ: "mc", frage: "Fehler finden: Welche Bedeutung ist falsch zugeordnet?", optionen: ["входи́ть = hinausgehen", "уходи́ть = weggehen", "приходи́ть = ankommen", "переходи́ть = überqueren"], richtig: 0, erklaerung: "в- = hinein: входи́ть = hineingehen." }
      ]
    },
    {
      titel: "Nomen aus Bausteinen",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Endung", "Bedeutung", "Beispiele"],
          zeilen: [
            ["-тель", "Person, die etwas tut (-er)", "учи́<b>тель</b>, води́<b>тель</b>, покупа́<b>тель</b>"],
            ["-ница, -ка", "weibliche Form", "учи́тель<b>ница</b>, студе́нт<b>ка</b>"],
            ["-ость", "Eigenschaft (-heit, -keit)", "ра́д<b>ость</b>, но́в<b>ость</b>, мо́лод<b>ость</b>"],
            ["-ние", "Handlung (-ung)", "приглаше́<b>ние</b>, мне́<b>ние</b>, лече́<b>ние</b>"],
            ["-ство", "Zustand, Bereich (-schaft, -tum)", "чу́в<b>ство</b>, де́т<b>ство</b>, знако́м<b>ство</b>"]
          ]
        },
        {
          typ: "text",
          html: "<p>Wörter auf <strong>-ость</strong> sind weiblich (но́вость), auf <strong>-ние</strong> und <strong>-ство</strong> sächlich (мне́ние, де́тство). " +
            "Aus Verben werden Personen: учи́ть → учи́тель, покупа́ть → покупа́тель. Aus Adjektiven werden Eigenschaften: рад → ра́дость, молодо́й → мо́лодость.</p>"
        }
      ],
      merke: [
        "-тель = Person (учи́тель), -ница / -ка = weiblich.",
        "-ость = Eigenschaft (weiblich), -ние / -ство = sächlich."
      ],
      aufgaben: [
        { typ: "mc", wort: "покупа́тель", frage: "Was bedeutet das wahrscheinlich? (покупа́ть = kaufen)", optionen: ["Käufer", "Verkäufer", "Einkauf", "Geschäft"], richtig: 0, erklaerung: "-тель = Person, die etwas tut." },
        { typ: "raster", frage: "Bilde die neuen Wörter.", kopf: ["Grundwort", "neues Wort"], zeilen: [["учи́ть → Person (-тель)", ["учи́тель"]], ["покупа́ть → Person (-тель)", ["покупа́тель"]], ["учи́тель → weiblich (-ница)", ["учи́тельница"]], ["студе́нт → weiblich (-ка)", ["студе́нтка"]]], erklaerung: "Verb ohne -ть + -тель = Person; -ница / -ка = weibliche Form." },
        { typ: "input", wort: "молодо́й", frage: "Bilde das Nomen mit -ость („Jugend“).", antworten: ["мо́лодость"], erklaerung: "-ость = Eigenschaft: молодо́й → мо́лодость (weiblich)." },
        { typ: "mc", wort: "де́тство", frage: "Was bedeutet das wahrscheinlich? (де́ти = Kinder)", optionen: ["Kindheit", "Kinderzimmer", "Kindergarten", "kindlich"], richtig: 0, erklaerung: "-ство = Zustand: Kindheit." },
        { typ: "mc", wort: "но́вость", frage: "Welches Geschlecht hat das Wort?", optionen: ["weiblich", "männlich", "sächlich"], richtig: 0, erklaerung: "-ость ist fast immer weiblich: э́та но́вость (Ausnahme: гость, der Gast)." },
        { typ: "input", wort: "приглаше́ние", frage: "Was bedeutet das? (приглаша́ть = einladen)", antworten: ["Einladung", "die Einladung"], erklaerung: "-ние = Handlung (-ung)." },
        { typ: "reihenfolge", frage: "Ordne: Verb, Person, weibliche Person.", teile: ["учи́ть", "учи́тель", "учи́тельница"], erklaerung: "Verb → -тель → -ница." },
        { typ: "mc", frage: "Fehler finden: Welche Geschlechtsangabe ist falsch?", optionen: ["ра́дость – sächlich", "мне́ние – sächlich", "чу́вство – sächlich", "но́вость – weiblich"], richtig: 0, erklaerung: "-ость ist weiblich: ра́дость." }
      ]
    },
    {
      titel: "Adjektive und das Gegenteil",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Baustein", "Beispiel", "Deutsch"],
          zeilen: [
            ["-ский", "де́ти → де́т<b>ский</b>, Росси́я → росси́й<b>ский</b>", "Kinder-, russländisch"],
            ["-ний", "ле́то → ле́т<b>ний</b>, зима́ → зи́м<b>ний</b>", "Sommer-, Winter-"],
            ["-ный", "интере́с → интере́с<b>ный</b>", "interessant"],
            ["не-", "прия́тный → <b>не</b>прия́тный", "un-"],
            ["без- / бес-", "пла́та → <b>бес</b>пла́т<b>ный</b>", "-los (kostenlos)"]
          ]
        },
        {
          typ: "text",
          html: "<p>Aus vielen Nomen entstehen mit -ный, -ний oder -ский Adjektive. <strong>не-</strong> bildet das Gegenteil wie deutsches „un-“: неприя́тный (unangenehm), некраси́вый. " +
            "<strong>без-</strong> heißt „ohne“: беспла́тный (kostenlos). Aus Adjektiven werden mit <strong>-о</strong> Adverbien: бы́стрый → бы́стро.</p>"
        }
      ],
      merke: [
        "-ский, -ний, -ный: Adjektive aus Nomen (де́тский, ле́тний).",
        "не- = un- (неприя́тный), без- = -los (беспла́тный).",
        "-о = Adverb (бы́стро)."
      ],
      aufgaben: [
        { typ: "input", wort: "зима́", frage: "Bilde das Adjektiv mit -ний („Winter-“).", antworten: ["зи́мний"], erklaerung: "зима́ + -ний = зи́мний (wie ле́то → ле́тний)." },
        { typ: "input", wort: "прия́тный", frage: "Bilde das Gegenteil mit не- („unangenehm“).", antworten: ["неприя́тный"], erklaerung: "не- = un-: неприя́тный, zusammengeschrieben." },
        { typ: "mc", wort: "беспла́тный", frage: "Was bedeutet das?", optionen: ["kostenlos", "teuer", "bezahlt", "billig"], richtig: 0, erklaerung: "без- = ohne, пла́та = Bezahlung." },
        { typ: "mc", satz: "де́тская ___", frage: "Welches Nomen passt am besten zu „Kinder-“?", optionen: ["ко́мната", "рабо́та", "пого́да"], richtig: 0, erklaerung: "де́тская ко́мната = Kinderzimmer." },
        { typ: "input", wort: "некраси́вый", frage: "Was bedeutet das? (auf Deutsch)", antworten: ["unschön", "hässlich", "nicht schön"], erklaerung: "не- + краси́вый." },
        { typ: "reihenfolge", frage: "Ordne: Nomen, Adjektiv, Gegenteil.", teile: ["красота́", "краси́вый", "некраси́вый"], erklaerung: "Schönheit → schön → unschön." }
      ]
    },
    {
      titel: "Verkleinerungen und Kurznamen",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Grundwort", "Verkleinerung", "Gefühl"],
          zeilen: [
            ["дом", "до́м<b>ик</b>", "Häuschen"],
            ["дочь", "до́ч<b>ка</b>", "Töchterchen (liebevoll)"],
            ["сын", "сын<b>о́к</b>", "Söhnchen"],
            ["ма́ма", "ма́м<b>очка</b>", "Mami"],
            ["вода́", "вод<b>и́чка</b>", "ein bisschen Wasser (freundlich)"]
          ]
        },
        {
          typ: "tabelle",
          titel: "Vornamen",
          kopf: ["voller Name", "Kurzname", "liebevoll"],
          zeilen: [
            ["Дми́трий", "Ди́ма", "Ди́м<b>очка</b>"],
            ["Еле́на", "Ле́на", "Ле́н<b>очка</b>"],
            ["Алекса́ндр(а)", "Са́ша", "Са́ш<b>енька</b>"],
            ["Мари́я", "Ма́ша", "Ма́ш<b>енька</b>"]
          ]
        },
        {
          typ: "text",
          html: "<p>Russisch ist voller Verkleinerungen (-ик, -ок, -ка, -очка, -енька). Sie drücken oft <strong>Zuneigung</strong> aus, nicht nur Kleinheit. " +
            "In der Familie hörst du ständig Kurznamen: Freunde und Familie sagen Ди́ма statt Дми́трий. Im Büro und bei Älteren benutzt man Vorname + Vatersname.</p>"
        }
      ],
      merke: [
        "-ик, -ок, -ка, -очка, -енька = klein und lieb.",
        "Дми́трий → Ди́ма, Еле́на → Ле́на, Алекса́ндр → Са́ша."
      ],
      aufgaben: [
        { typ: "input", wort: "дом", frage: "Bilde die Verkleinerung mit -ик („Häuschen“).", antworten: ["до́мик"], erklaerung: "дом + -ик = до́мик." },
        { typ: "input", wort: "Алекса́ндр", frage: "Wie lautet der übliche Kurzname?", antworten: ["Са́ша"], erklaerung: "Алекса́ндр und Алекса́ндра → Са́ша." },
        { typ: "mc", wort: "Ле́ночка", frage: "Was drückt die Form aus?", optionen: ["Zuneigung, liebevoll", "Ärger", "Höflichkeit gegenüber Fremden"], richtig: 0, erklaerung: "-очка: liebevoll." },
        { typ: "mc", frage: "Du sprichst mit dem älteren Chef deiner Tante, Дми́трий Петро́вич. Wie redest du ihn an?", optionen: ["Дми́трий Петро́вич", "Ди́ма", "Ди́мочка"], richtig: 0, erklaerung: "Ältere und Fremde: Vorname + Vatersname." },
        { typ: "input", wort: "сыно́к", frage: "Was bedeutet das? (auf Deutsch)", antworten: ["Söhnchen", "Sohn", "mein Sohn", "kleiner Sohn", "Junge"], erklaerung: "сын + -ок, liebevoll." }
      ]
    },
    {
      titel: "Partizipien erkennen: чита́ющий, прочи́танный, чита́я",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Partizipien hörst du im Gespräch selten, in Texten, Nachrichten und Büchern aber oft. Selbst bilden musst du sie vorerst nicht, du solltest sie aber <strong>erkennen</strong>. Im Gespräch sagt man stattdessen einen Satz mit кото́рый.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Art", "Erkennungszeichen", "Beispiel", "Bedeutung"],
          zeilen: [
            ["aktiv, Gegenwart", "-щий", "чита́ющий ма́льчик", "der Junge, der liest"],
            ["aktiv, Vergangenheit", "-вший / -ший", "прочита́вший ма́льчик", "der Junge, der gelesen hat"],
            ["passiv, Vergangenheit", "-нный / -тый", "прочи́танная кни́га, закры́тое окно́", "das gelesene Buch, das geschlossene Fenster"],
            ["Adverbialpartizip, unvollendet", "-я / -а", "чита́я", "lesend, beim Lesen"],
            ["Adverbialpartizip, vollendet", "-в", "прочита́в", "nachdem (er) gelesen hatte"]
          ]
        },
        {
          typ: "text",
          html: "<p>Die Kurzform kennst du schon: Магази́н закры́т (Lektion 13). Partizipien haben Adjektivendungen und richten sich nach dem Nomen: прочи́танн<b>ая</b> кни́га, прочи́танн<b>ое</b> письмо́.</p>"
        }
      ],
      merke: [
        "-щий = der …t (gerade): чита́ющий = der liest.",
        "-нный / -тый = ge…t: прочи́танный = gelesen, закры́тый = geschlossen.",
        "-я = beim …, -в = nachdem: чита́я, прочита́в."
      ],
      aufgaben: [
        { typ: "mc", wort: "чита́ющий", frage: "Was bedeutet das?", optionen: ["der liest, lesend", "gelesen", "nachdem er gelesen hatte"], richtig: 0, erklaerung: "-щий = aktiv, Gegenwart: der liest." },
        { typ: "mc", wort: "прочи́танная кни́га", frage: "Was bedeutet das?", optionen: ["das gelesene Buch", "das lesende Buch", "ein Buch lesen"], richtig: 0, erklaerung: "-нный = passiv: gelesen." },
        { typ: "input", satz: "Он сиди́т, чита́я газе́ту.", frage: "Übersetze ins Deutsche.", antworten: ["Er sitzt und liest die Zeitung", "Er sitzt und liest Zeitung", "Er sitzt da und liest die Zeitung", "Er sitzt und liest eine Zeitung", "Er sitzt, die Zeitung lesend"], erklaerung: "чита́я = lesend, beim Lesen." },
        { typ: "input", satz: "Прочита́в письмо́, она́ позвони́ла.", frage: "Übersetze ins Deutsche.", antworten: ["Nachdem sie den Brief gelesen hatte, rief sie an", "Nachdem sie den Brief gelesen hatte, hat sie angerufen", "Nachdem sie den Brief gelesen hat, hat sie angerufen", "Als sie den Brief gelesen hatte, rief sie an"], erklaerung: "прочита́в = nachdem sie gelesen hatte." },
        { typ: "input", satz: "ма́льчик, ___ кни́гу", frage: "Sag es ohne Partizip: „der Junge, der ein Buch liest“ (statt чита́ющий)", antworten: ["кото́рый чита́ет"], erklaerung: "чита́ющий ма́льчик = ма́льчик, кото́рый чита́ет." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Was bedeutet „Он вы́шел из до́ма и перешёл у́лицу.“?", optionen: ["Er ging aus dem Haus und überquerte die Straße.", "Er kam nach Hause und ging die Straße entlang.", "Er ging ins Haus und verließ die Straße."], richtig: 0, erklaerung: "вы- = hinaus, пере- = hinüber." },
      { typ: "input", wort: "води́тельница", frage: "Was bedeutet das? (води́тель = Fahrer)", antworten: ["Fahrerin", "die Fahrerin"], erklaerung: "-ница = weibliche Form." }
    ]
  },
  wiederholung: [
    { lektion: "33", typ: "mc", satz: "Я зна́ю, ___ ты прав.", frage: "„Ich weiß, dass du recht hast.“ Was passt?", optionen: ["что", "е́сли", "когда́", "потому́ что"], richtig: 0, erklaerung: "dass = что." },
    { lektion: "32", typ: "mc", satz: "Мы гуля́ем по ___ .", frage: "„Wir spazieren durch die Stadt.“ Welche Form passt?", optionen: ["го́роду", "го́род", "го́роде", "го́рода"], richtig: 0, erklaerung: "по + Dativ." },
    { lektion: "29", typ: "mc", satz: "Ташке́нт – ___ большо́й го́род в Узбекиста́не.", frage: "„Taschkent ist die größte Stadt in Usbekistan.“ Was passt?", optionen: ["са́мый", "са́мая", "са́мое", "о́чень"], richtig: 0, erklaerung: "го́род ist männlich: са́мый." },
    { lektion: "21", typ: "mc", satz: "Мы с ма́мой гото́вим.", frage: "Was bedeutet das?", optionen: ["Mama und ich kochen.", "Wir kochen für Mama.", "Wir kochen Mamas Essen."], richtig: 0, erklaerung: "Мы с … = … und ich." }
  ]
});
