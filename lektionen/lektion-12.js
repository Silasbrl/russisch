// Lektion 12: Akkusativ (Pronomen, Nomen). Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 14 (покупа́ть, брать, взять, фильм, му́зыка, газе́та, вещь, де́ньги, уро́к, вино́, ро́дина …) und früher.
// Neu eingeführt: Akkusativformen, нас, отца́; брать im Präsens (беру́, берёшь …).
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "12",
  einleitung:
    "<p>Der <strong>Akkusativ</strong> (4. Fall) zeigt, wen oder was eine Handlung trifft: Ich sehe <em>den Film</em>, ich liebe <em>Mama</em>. " +
    "Wie im Deutschen fragt man: <strong>Wen oder was?</strong></p>" +
    "<p>Gute Nachricht: Viele Wörter ändern sich im Akkusativ gar nicht. Das meiste passiert bei weiblichen Wörtern auf -а/-я und bei Personen.</p>",
  abschnitte: [
    {
      titel: "Weiblich: -а → -у, -я → -ю",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Grundform", "Akkusativ", "Beispiel"],
          zeilen: [
            ["газе́та", "газе́т<b>у</b>", "Па́па чита́ет газе́ту."],
            ["му́зыка", "му́зык<b>у</b>", "Я люблю́ му́зыку."],
            ["ма́ма", "ма́м<b>у</b>", "Я жду ма́му."],
            ["фами́лия", "фами́ли<b>ю</b>", "Я зна́ю фами́лию."],
            ["Москва́", "Москв<b>у́</b>", "Я люблю́ Москву́."]
          ]
        },
        {
          typ: "text",
          html: "<p>Das gilt auch für männliche Wörter auf -а: па́па → па́пу, де́душка → де́душку. " +
            "Weibliche Wörter auf -ь bleiben gleich: Я ви́жу дверь.</p>"
        }
      ],
      merke: [
        "-а → -у, -я → -ю: газе́ту, фами́лию.",
        "Auch па́па → па́пу, де́душка → де́душку.",
        "-ь bleibt: дверь, вещь."
      ],
      aufgaben: [
        { typ: "input", satz: "Па́па чита́ет ___ .", frage: "„Papa liest die Zeitung.“ Schreib die Form von газе́та.", antworten: ["газе́ту"], erklaerung: "Wen oder was liest er? Akkusativ: -а → -у." },
        { typ: "input", satz: "Я люблю́ ___ .", frage: "„Ich liebe Musik.“ Schreib die Form von му́зыка.", antworten: ["му́зыку"], erklaerung: "Akkusativ: -а → -у: му́зыку." },
        { typ: "input", satz: "Мы ждём ___ .", frage: "„Wir warten auf Oma.“ Schreib die Form von ба́бушка.", antworten: ["ба́бушку"], erklaerung: "ждать + Akkusativ: ба́бушку. Im Deutschen „auf Oma“." },
        { typ: "raster", frage: "Ergänze den Akkusativ (wen oder was?).", kopf: ["Grundform", "Akkusativ"], zeilen: [["ма́ма", ["ма́му"]], ["па́па", ["па́пу"]], ["фами́лия", ["фами́лию"]], ["дверь", ["дверь"]]], erklaerung: "-а → -у (auch па́па → па́пу), -я → -ю, -ь bleibt gleich." },
        { typ: "mc", satz: "Ты зна́ешь мою́ ___ ?", frage: "„Kennst du meine Schwester?“ Welche Form passt?", optionen: ["сестру́", "сестра́", "сестре́", "сестры́"], richtig: 0, erklaerung: "-а → -у: сестру́. Auch моя́ wird zu мою́." },
        { typ: "reihenfolge", frage: "Bilde: „Mama kauft eine Zeitung.“", teile: ["Ма́ма", "покупа́ет", "газе́ту."], erklaerung: "покупа́ть + Akkusativ: газе́ту." },
        { typ: "input", satz: "Я жду ма́му.", frage: "Übersetze ins Deutsche.", antworten: ["Ich warte auf Mama", "Ich warte auf die Mama", "Ich warte auf meine Mama"], erklaerung: "ждать + Akkusativ = warten auf." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz ist falsch?", optionen: ["Я чита́ю газе́та.", "Я чита́ю газе́ту.", "Я ви́жу дверь.", "Я жду па́пу."], richtig: 0, erklaerung: "Was lese ich? Akkusativ: газе́ту." }
      ]
    },
    {
      titel: "Sachen: männlich und sächlich bleiben gleich",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Männliche und sächliche Wörter für <strong>Dinge</strong> ändern sich im Akkusativ nicht. Das gilt auch für alle Dinge in der Mehrzahl.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Я смотрю́ фильм.", "Ich schaue einen Film."],
            ["Он пи́шет письмо́.", "Er schreibt einen Brief."],
            ["Мы покупа́ем вино́.", "Wir kaufen Wein."],
            ["Она́ берёт телефо́н.", "Sie nimmt das Telefon."],
            ["Я покупа́ю кни́ги.", "Ich kaufe Bücher."]
          ]
        },
        {
          typ: "tabelle",
          titel: "брать (nehmen)",
          kopf: ["Person", "Form"],
          zeilen: [
            ["я / ты", "бер<b>у́</b> / бер<b>ёшь</b>"],
            ["он / она́", "бер<b>ёт</b>"],
            ["мы / вы", "бер<b>ём</b> / бер<b>ёте</b>"],
            ["они́", "бер<b>у́т</b>"]
          ]
        }
      ],
      merke: [
        "Dinge, männlich oder sächlich: keine Änderung (фильм, письмо́).",
        "Dinge in der Mehrzahl: keine Änderung (кни́ги).",
        "брать: беру́, берёшь … беру́т."
      ],
      aufgaben: [
        { typ: "mc", satz: "Я смотрю́ ___ .", frage: "„Ich schaue einen Film.“ Welche Form passt?", optionen: ["фильм", "фи́льма", "фи́льму", "фи́льме"], richtig: 0, erklaerung: "Ding, männlich: bleibt фильм." },
        { typ: "input", satz: "Мы покупа́ем ___ .", frage: "„Wir kaufen Wein.“ Schreib die Form von вино́.", antworten: ["вино́"], erklaerung: "Sächlich, ein Ding: bleibt вино́." },
        { typ: "raster", frage: "Ergänze die Formen von брать (nehmen).", kopf: ["Person", "Form"], zeilen: [["я", ["беру́"]], ["ты", ["берёшь"]], ["она́", ["берёт"]], ["они́", ["беру́т"]]], erklaerung: "Stamm бер-: беру́, берёшь, берёт, беру́т (betonte Endung mit ё)." },
        { typ: "input", satz: "Я покупа́ю ___ .", frage: "„Ich kaufe Bücher.“ Schreib die Form von кни́ги.", antworten: ["кни́ги"], erklaerung: "Dinge in der Mehrzahl bleiben gleich: кни́ги." },
        { typ: "input", satz: "Он пи́шет письмо́.", frage: "Übersetze ins Deutsche.", antworten: ["Er schreibt einen Brief", "Er schreibt den Brief"], erklaerung: "письмо́ bleibt im Akkusativ gleich." },
        { typ: "input", satz: "Я беру́ де́ньги.", frage: "Übersetze ins Deutsche.", antworten: ["Ich nehme das Geld", "Ich nehme Geld", "Ich nehme mir Geld", "Ich hole Geld", "Ich hole das Geld"], erklaerung: "де́ньги (Geld) gibt es nur in der Mehrzahl. Als Ding bleibt es gleich." },
        { typ: "reihenfolge", frage: "Bilde: „Wir schauen einen Film.“", teile: ["Мы", "смо́трим", "фильм."], erklaerung: "смотре́ть → мы смо́трим. фильм bleibt gleich." }
      ]
    },
    {
      titel: "Personen und Tiere: männlich -а/-я",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Bei männlichen Wörtern für <strong>Personen und Tiere</strong> kommt im Akkusativ <strong>-а</strong> dazu (nach -й oder -ь: <strong>-я</strong>). " +
            "Russisch unterscheidet hier also, ob etwas lebt oder nicht.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Grundform", "Akkusativ", "Beispiel"],
          zeilen: [
            ["брат", "бра́т<b>а</b>", "Я люблю́ бра́та."],
            ["друг", "дру́г<b>а</b>", "Я жду дру́га."],
            ["сосе́д", "сосе́д<b>а</b>", "Ты зна́ешь сосе́да?"],
            ["кот", "кот<b>а́</b>", "Я ви́жу кота́."],
            ["оте́ц", "отц<b>а́</b>", "Он лю́бит отца́. (е fällt weg)"]
          ]
        },
        {
          typ: "tabelle",
          titel: "Vergleich: Ding oder Person?",
          kopf: ["Ding (bleibt)", "Person (-а)"],
          zeilen: [
            ["Я ви́жу дом.", "Я ви́жу бра́т<b>а</b>."],
            ["Я покупа́ю телефо́н.", "Я жду дру́г<b>а</b>."]
          ]
        }
      ],
      merke: [
        "Männlich, lebendig: + а (бра́та, дру́га, кота́).",
        "Männlich, Ding: bleibt (дом, фильм).",
        "оте́ц → отца́ (е fällt weg)."
      ],
      links: [{ typ: "detail", ziel: "belebt", text: "Ausführlich erklärt: belebt und unbelebt" }],
      aufgaben: [
        { typ: "input", satz: "Я люблю́ ___ .", frage: "„Ich liebe meinen Bruder.“ Schreib die Form von брат.", antworten: ["бра́та"], erklaerung: "Person, männlich: + а." },
        { typ: "input", satz: "Я жду ___ .", frage: "„Ich warte auf einen Freund.“ Schreib die Form von друг.", antworten: ["дру́га"], erklaerung: "Person, männlich: + а → дру́га." },
        { typ: "mc", satz: "Я ви́жу ___ .", frage: "„Ich sehe das Haus.“ Welche Form passt?", optionen: ["дом", "до́ма", "до́му", "до́ме"], richtig: 0, erklaerung: "Ding, männlich: bleibt дом." },
        { typ: "input", satz: "Он лю́бит ___ .", frage: "„Er liebt seinen Vater.“ Schreib die Form von оте́ц.", antworten: ["отца́"], erklaerung: "Person + а, das е fällt weg: отца́." },
        { typ: "raster", frage: "Akkusativ: Ding oder Lebewesen? Ergänze.", kopf: ["Grundform", "Akkusativ"], zeilen: [["кот", ["кота́"]], ["сосе́д", ["сосе́да"]], ["телефо́н", ["телефо́н"]], ["фильм", ["фильм"]]], erklaerung: "Tiere und Personen + а (кота́, сосе́да), männliche Dinge bleiben gleich (телефо́н, фильм)." },
        { typ: "input", satz: "Ты зна́ешь сосе́да?", frage: "Übersetze ins Deutsche.", antworten: ["Kennst du den Nachbarn", "Kennst du den Nachbar", "Kennst du unseren Nachbarn", "Kennst du einen Nachbarn"], erklaerung: "сосе́д ist eine Person: сосе́да." },
        { typ: "reihenfolge", frage: "Bilde: „Ich liebe meinen Bruder.“", teile: ["Я", "люблю́", "бра́та."], erklaerung: "брат → бра́та." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz mit einer Person ist falsch?", optionen: ["Я ви́жу брат.", "Я ви́жу бра́та.", "Я ви́жу дом.", "Я ви́жу ма́му."], richtig: 0, erklaerung: "брат ist eine Person: бра́та." }
      ]
    },
    {
      titel: "Pronomen: меня́, тебя́ …",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Nominativ", "Akkusativ", "Beispiel"],
          zeilen: [
            ["я", "меня́", "Ты меня́ понима́ешь?"],
            ["ты", "тебя́", "Я тебя́ люблю́."],
            ["он / оно́", "его́", "Я его́ зна́ю."],
            ["она́", "её", "Я её жду."],
            ["мы", "нас", "Они́ нас ждут."],
            ["вы", "вас", "Я вас не понима́ю."],
            ["они́", "их", "Я их ви́жу."]
          ]
        },
        {
          typ: "text",
          html: "<p>Jetzt verstehst du auch Меня́ зову́т … aus Lektion 4: wörtlich „<em>Mich</em> ruft man …“. " +
            "его́ (gesprochen „jewo“), её und их kennst du schon als „sein, ihr“. Als Pronomen stehen sie meist <strong>vor dem Verb</strong>: Я его́ зна́ю.</p>"
        }
      ],
      merke: [
        "меня́, тебя́, его́, её, нас, вас, их.",
        "Pronomen meist vor dem Verb: Я тебя́ люблю́.",
        "Меня́ зову́т … = „Mich ruft man …“."
      ],
      links: [{ typ: "lektion", ziel: "4", text: "Siehe auch: Lektion 4 · Как тебя́ зову́т?" }],
      aufgaben: [
        { typ: "mc", satz: "Ты ___ понима́ешь?", frage: "„Verstehst du mich?“ Was passt?", optionen: ["меня́", "я", "мне", "мой"], richtig: 0, erklaerung: "я → меня́." },
        { typ: "input", satz: "Я ___ зна́ю.", frage: "„Ich kenne ihn.“ Schreib das Pronomen.", antworten: ["его́"], erklaerung: "он → Akkusativ его́ (gesprochen „jewo“)." },
        { typ: "input", satz: "Они́ ___ ждут.", frage: "„Sie warten auf uns.“ Schreib das Pronomen.", antworten: ["нас"], erklaerung: "мы → Akkusativ нас." },
        { typ: "mc", satz: "Где ма́ма? Я ___ не ви́жу.", frage: "„Ich sehe sie nicht.“ Was passt?", optionen: ["её", "она́", "его́", "их"], richtig: 0, erklaerung: "она́ → её." },
        { typ: "input", satz: "Где де́ти? Я ___ жду.", frage: "„Ich warte auf sie.“ Schreib das Pronomen.", antworten: ["их"], erklaerung: "они́ → Akkusativ их." },
        { typ: "input", satz: "Я вас не понима́ю.", frage: "Übersetze ins Deutsche.", antworten: ["Ich verstehe Sie nicht", "Ich verstehe euch nicht"], erklaerung: "вы → вас: Sie (höflich) oder euch." },
        { typ: "input", satz: "Он меня́ лю́бит.", frage: "Übersetze ins Deutsche.", antworten: ["Er liebt mich", "Er hat mich lieb", "Er mag mich"], erklaerung: "я → меня́." },
        { typ: "reihenfolge", frage: "Bilde: „Ich kenne sie.“ (eine Frau)", teile: ["Я", "её", "зна́ю."], alternativ: [["Я", "зна́ю", "её."]], erklaerung: "Pronomen meist vor dem Verb: Я её зна́ю. Auch Я зна́ю её. ist richtig." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz mit einem Pronomen ist falsch?", optionen: ["Он лю́бит я.", "Он меня́ лю́бит.", "Я тебя́ жду.", "Мы вас ви́дим."], richtig: 0, erklaerung: "Wen liebt er? Akkusativ: меня́." }
      ]
    }
  ],
  details: {
    belebt: {
      titel: "Belebt und unbelebt",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Im Akkusativ unterscheidet das Russische, ob ein Wort etwas <strong>Lebendiges</strong> (Menschen, Tiere) bezeichnet. " +
            "Bei männlichen Wörtern sieht der Akkusativ dann aus wie der Genitiv (-а/-я), den du in Lektion 15 lernst.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["", "Ding", "Person, Tier"],
          zeilen: [
            ["männlich", "фильм → фильм", "брат → бра́та"],
            ["sächlich", "письмо́ → письмо́", "(kaum Personen)"],
            ["weiblich -а/-я", "газе́та → газе́ту", "ма́ма → ма́му"],
            ["weiblich -ь", "дверь → дверь", "мать → мать"]
          ]
        },
        {
          typ: "text",
          html: "<p>Personen in der Mehrzahl (Я люблю́ дете́й) haben eigene Formen, die mit dem Genitiv Plural in Lektion 16 kommen. " +
            "Nach <strong>про</strong> (über, umgangssprachlich) steht ebenfalls der Akkusativ: про ма́му = о ма́ме.</p>"
        }
      ],
      merke: [
        "Lebendig + männlich: -а/-я. Weiblich -а/-я: -у/-ю, egal ob lebendig.",
        "про + Akkusativ = о + Präpositiv."
      ]
    }
  },
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Welche Reihe ist richtig?", optionen: ["Я ви́жу ма́му, бра́та и дом.", "Я ви́жу ма́ма, брат и дом.", "Я ви́жу ма́му, брат и до́ма."], richtig: 0, erklaerung: "ма́ма → ма́му, Person брат → бра́та, Ding дом bleibt." },
      { typ: "input", satz: "Я тебя́ жду.", frage: "Übersetze ins Deutsche.", antworten: ["Ich warte auf dich"], erklaerung: "ждать + Akkusativ: тебя́." },
      { typ: "mc", satz: "Ба́бушка лю́бит ро́дину.", frage: "Was bedeutet das?", optionen: ["Oma liebt die Heimat.", "Oma liebt Russland.", "Oma liebt den Garten."], richtig: 0, erklaerung: "ро́дина = Heimat, im Akkusativ ро́дину." }
    ]
  },
  wiederholung: [
    { lektion: "11", typ: "mc", wort: "Москва́", frage: "Wie heißt „in Moskau“?", optionen: ["в Москве́", "в Москва́", "в Москву́", "в Москвы́"], richtig: 0, erklaerung: "а → е: в Москве́." },
    { lektion: "11", typ: "mc", satz: "Па́па ___ рабо́те.", frage: "„Papa ist bei der Arbeit.“ Was passt?", optionen: ["на", "в"], richtig: 0, erklaerung: "Fest: на рабо́те." },
    { lektion: "10", typ: "mc", satz: "Я понима́ю, ___ не говорю́.", frage: "Was passt?", optionen: ["но", "и́ли", "что"], richtig: 0, erklaerung: "„Ich verstehe, spreche aber trotzdem nicht“: но." },
    { lektion: "9", typ: "mc", wort: "когда́", frage: "Was bedeutet das?", optionen: ["wann", "wo", "warum", "wie"], richtig: 0, erklaerung: "когда́ = wann." }
  ]
});
