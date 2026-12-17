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
            ["при-", "an-, her-", "приходи́ть", "ankommen"],
            ["у-", "weg-", "уходи́ть", "weggehen"],
            ["в-", "hinein-", "входи́ть", "hineingehen"],
            ["вы-", "hinaus-", "выходи́ть", "hinausgehen"],
            ["пере-", "hinüber-, um-", "переходи́ть", "überqueren"],
            ["про-", "vorbei-, durch-", "проходи́ть", "vorbeigehen, durchgehen"]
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
        { typ: "mc", wort: "уходи́ть", frage: "Was bedeutet das wahrscheinlich?", optionen: ["weggehen", "ankommen", "hineingehen", "überqueren"], richtig: 0, erklaerung: "у- = weg." },
        { typ: "mc", wort: "выходи́ть", frage: "Was bedeutet das wahrscheinlich?", optionen: ["hinausgehen", "hineingehen", "vorbeigehen", "zurückkommen"], richtig: 0, erklaerung: "вы- = hinaus." },
        { typ: "mc", satz: "Когда́ ты ___ домо́й?", frage: "„Wann kommst du (für gewöhnlich) nach Hause?“ Was passt?", optionen: ["прихо́дишь", "ухо́дишь", "выхо́дишь"], richtig: 0, erklaerung: "при- = an-, her-kommen." },
        { typ: "mc", satz: "Осторо́жно, когда́ ___ у́лицу!", frage: "„Vorsicht, wenn du die Straße überquerst!“ Was passt?", optionen: ["перехо́дишь", "прихо́дишь", "выхо́дишь"], richtig: 0, erklaerung: "пере- = hinüber." },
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
            ["-тель", "Person, die etwas tut (-er)", "учи́тель, води́тель, покупа́тель"],
            ["-ница, -ка", "weibliche Form", "учи́тельница, студе́нтка"],
            ["-ость", "Eigenschaft (-heit, -keit)", "ра́дость, но́вость, мо́лодость"],
            ["-ние", "Handlung (-ung)", "приглаше́ние, мне́ние, лече́ние"],
            ["-ство", "Zustand, Bereich (-schaft, -tum)", "чу́вство, де́тство, знако́мство"]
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
        { typ: "mc", wort: "студе́нтка", frage: "Was bedeutet das?", optionen: ["Studentin", "Studium", "Student", "Universität"], richtig: 0, erklaerung: "-ка = weibliche Form." },
        { typ: "mc", wort: "мо́лодость", frage: "Was bedeutet das wahrscheinlich? (молодо́й = jung)", optionen: ["Jugend", "junger Mann", "jünger", "verjüngen"], richtig: 0, erklaerung: "-ость = Eigenschaft." },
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
            ["-ский", "де́ти → де́тский, Росси́я → росси́йский", "Kinder-, russländisch"],
            ["-ний", "ле́то → ле́тний, зима́ → зи́мний", "Sommer-, Winter-"],
            ["-ный", "интере́с → интере́сный", "interessant"],
            ["не-", "прия́тный → неприя́тный", "un-"],
            ["без- / бес-", "пла́та → беспла́тный", "-los (kostenlos)"]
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
        { typ: "mc", wort: "зи́мний", frage: "Was bedeutet das wahrscheinlich?", optionen: ["Winter-, winterlich", "im Winter", "Wintersport", "überwintern"], richtig: 0, erklaerung: "зима́ + -ний." },
        { typ: "mc", wort: "неприя́тный", frage: "Was bedeutet das?", optionen: ["unangenehm", "angenehm", "Freude", "zufällig"], richtig: 0, erklaerung: "не- = un-, прия́тный = angenehm." },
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
            ["дом", "до́мик", "Häuschen"],
            ["дочь", "до́чка", "Töchterchen (liebevoll)"],
            ["сын", "сыно́к", "Söhnchen"],
            ["ма́ма", "ма́мочка", "Mami"],
            ["вода́", "води́чка", "ein bisschen Wasser (freundlich)"]
          ]
        },
        {
          typ: "tabelle",
          titel: "Vornamen",
          kopf: ["voller Name", "Kurzname", "liebevoll"],
          zeilen: [
            ["Дми́трий", "Ди́ма", "Ди́мочка"],
            ["Еле́на", "Ле́на", "Ле́ночка"],
            ["Алекса́ндр(а)", "Са́ша", "Са́шенька"],
            ["Мари́я", "Ма́ша", "Ма́шенька"]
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
        { typ: "mc", wort: "до́мик", frage: "Was bedeutet das?", optionen: ["Häuschen", "zu Hause", "Haushalt", "Hausherr"], richtig: 0, erklaerung: "дом + -ик." },
        { typ: "mc", wort: "Са́ша", frage: "Zu welchem vollen Namen gehört dieser Kurzname?", optionen: ["Алекса́ндр", "Серге́й", "Дми́трий", "Еле́на"], richtig: 0, erklaerung: "Са́ша = Алекса́ндр oder Алекса́ндра." },
        { typ: "mc", wort: "Ле́ночка", frage: "Was drückt die Form aus?", optionen: ["Zuneigung, liebevoll", "Ärger", "Höflichkeit gegenüber Fremden"], richtig: 0, erklaerung: "-очка: liebevoll." },
        { typ: "mc", frage: "Du sprichst mit dem älteren Chef deiner Tante, Дми́трий Петро́вич. Wie redest du ihn an?", optionen: ["Дми́трий Петро́вич", "Ди́ма", "Ди́мочка"], richtig: 0, erklaerung: "Ältere und Fremde: Vorname + Vatersname." },
        { typ: "input", wort: "сыно́к", frage: "Was bedeutet das? (auf Deutsch)", antworten: ["Söhnchen", "Sohn", "mein Sohn", "kleiner Sohn", "Junge"], erklaerung: "сын + -ок, liebevoll." }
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
