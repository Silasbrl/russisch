// Lektion 33: Nebensätze (что, когда́, потому́ что, е́сли). Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 41 (хотя́, оши́бка, про́шлый, вы́глядеть, тру́дно, потеря́ть, продава́ть …) und früher.
// Neu eingeführt: что = dass, indirekte Fragen mit где/кто/куда́, Zukunft nach когда́/е́сли, хотя́, е́сли бы (nur Detailseite).
// Abschnitt „кото́рый, чей und ли“: Relativsatz mit кото́рый (Nominativ, Akkusativ), ob = ли, чей/чья/чьё/чьи kurz wiederholt.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "33",
  einleitung:
    "<p>Mit Nebensätzen kannst du erzählen, begründen und Bedingungen stellen: „Ich weiß, <em>dass</em> …“, „<em>Wenn</em> das Wetter gut ist, …“. " +
    "Gute Nachricht: Im Russischen bleibt die <strong>Wortstellung</strong> im Nebensatz ganz normal, das Verb wandert nicht ans Ende wie im Deutschen. " +
    "Wichtig ist nur das <strong>Komma</strong>, das immer vor dem Bindewort steht.</p>",
  abschnitte: [
    {
      titel: "что = dass, und indirekte Fragen",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Я зна́ю, что он до́ма.", "Ich weiß, dass er zu Hause ist."],
            ["Ма́ма сказа́ла, что придёт по́здно.", "Mama hat gesagt, dass sie spät kommt."],
            ["Я ду́маю, что э́то пра́вда.", "Ich glaube, dass das stimmt."],
            ["Я не зна́ю, где он живёт.", "Ich weiß nicht, wo er wohnt."],
            ["Скажи́, кто э́то.", "Sag, wer das ist."]
          ]
        },
        {
          typ: "text",
          html: "<p><strong>что</strong> (ohne Betonung) heißt „dass“. Fragewörter (где, кто, куда́, когда́, почему́) leiten indirekte Fragen ein. " +
            "Die Wortstellung bleibt wie im Hauptsatz: … что он <em>до́ма</em>, nicht „dass er zu Hause ist“ mit Verb am Ende.</p>"
        }
      ],
      merke: [
        "что = dass, immer mit Komma davor.",
        "Я не зна́ю, где … = Ich weiß nicht, wo …",
        "Wortstellung im Nebensatz wie im Hauptsatz."
      ],
      aufgaben: [
        { typ: "mc", satz: "Я зна́ю, ___ ты прав.", frage: "„Ich weiß, dass du recht hast.“ Was passt?", optionen: ["что", "е́сли", "когда́", "потому́ что"], richtig: 0, erklaerung: "dass = что." },
        { typ: "input", satz: "Я не зна́ю, ___ он живёт.", frage: "„Ich weiß nicht, wo er wohnt.“ Setze das Fragewort ein.", antworten: ["где"], erklaerung: "wo = где, das Fragewort leitet die indirekte Frage ein." },
        { typ: "input", satz: "Скажи́, ___ ты идёшь.", frage: "„Sag, wohin du gehst.“ Setze das Fragewort ein.", antworten: ["куда́"], erklaerung: "wohin = куда́ (wo = где)." },
        { typ: "mc", frage: "Wie übersetzt man „Ich glaube, dass er morgen kommt.“?", optionen: ["Я ду́маю, что он за́втра придёт.", "Я ду́маю, что он за́втра придёт быть.", "Я ду́маю он что за́втра придёт."], richtig: 0, erklaerung: "Komma, что, normale Wortstellung." },
        { typ: "input", satz: "Он сказа́л, что у него́ нет вре́мени.", frage: "Übersetze ins Deutsche.", antworten: ["Er hat gesagt, dass er keine Zeit hat", "Er sagte, dass er keine Zeit hat", "Er hat gesagt, er hat keine Zeit", "Er sagte, er hat keine Zeit", "Er sagte, dass er keine Zeit habe"], erklaerung: "что = dass." },
        { typ: "reihenfolge", frage: "Bilde: „Ich weiß, dass Mama zu Hause ist.“", teile: ["Я", "зна́ю,", "что", "ма́ма", "до́ма."], erklaerung: "Komma vor что." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz mit что hat einen Fehler?", optionen: ["Я зна́ю что он до́ма.", "Я зна́ю, что он до́ма.", "Я ду́маю, что э́то пра́вда.", "Он сказа́л, что придёт."], richtig: 0, erklaerung: "Vor что steht immer ein Komma." }
      ]
    },
    {
      titel: "когда́: als, wenn",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Когда́ я был в Ташке́нте, бы́ло жа́рко.", "Als ich in Taschkent war, war es heiß."],
            ["Когда́ я прихожу́ домо́й, я пью чай.", "Wenn (immer wenn) ich nach Hause komme, trinke ich Tee."],
            ["Когда́ я бу́ду в Москве́, я тебе́ позвоню́.", "Wenn ich in Moskau bin, rufe ich dich an."],
            ["Когда́ ты придёшь?", "Wann kommst du? (Frage)"]
          ]
        },
        {
          typ: "text",
          html: "<p>когда́ deckt „als“, „wenn“ und „wann“ ab. Ein wichtiger Unterschied zum Deutschen: Geht es um die <strong>Zukunft</strong>, " +
            "steht auch im когда́-Satz die <strong>Zukunftsform</strong>: Когда́ я <em>бу́ду</em> в Москве́ … (wörtlich „wenn ich sein werde“).</p>"
        }
      ],
      merke: [
        "когда́ = als, wenn, wann.",
        "Zukunft auch im Nebensatz: Когда́ я бу́ду в Москве́, …"
      ],
      aufgaben: [
        { typ: "input", satz: "Когда́ я ___ в Москве́, я тебе́ позвоню́.", frage: "„Wenn ich in Moskau bin, rufe ich dich an.“ Setze быть in der richtigen Form ein.", antworten: ["бу́ду"], erklaerung: "Zukunft auch im когда́-Satz: я бу́ду." },
        { typ: "input", satz: "Когда́ я ___ ма́ленький, мы жи́ли в дере́вне.", frage: "„Als ich klein war, wohnten wir im Dorf.“ Setze быть in der richtigen Form ein.", antworten: ["был"], erklaerung: "Vergangenheit, männlich (ма́ленький): был." },
        { typ: "mc", satz: "Когда́ ты ___ домо́й, позвони́ мне.", frage: "„Wenn du nach Hause kommst, ruf mich an.“ Was passt?", optionen: ["придёшь", "приходи́л", "пришёл"], richtig: 0, erklaerung: "Zukunft (perfektiv): придёшь." },
        { typ: "input", satz: "Когда́ я прихожу́ домо́й, я пью чай.", frage: "Übersetze ins Deutsche.", antworten: ["Wenn ich nach Hause komme, trinke ich Tee", "Immer wenn ich nach Hause komme, trinke ich Tee", "Wenn ich heimkomme, trinke ich Tee"], erklaerung: "Wiederholung: прихожу́ (imperfektiv)." },
        { typ: "reihenfolge", frage: "Bilde: „Als ich in Taschkent war, war es heiß.“", teile: ["Когда́", "я", "был", "в", "Ташке́нте,", "бы́ло", "жа́рко."], erklaerung: "когда́ = als." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz über die Zukunft ist falsch?", optionen: ["Когда́ я в Москве́, я тебе́ позвоню́.", "Когда́ я бу́ду в Москве́, я тебе́ позвоню́.", "Когда́ ты придёшь, позвони́.", "Когда́ ты придёшь?"], richtig: 0, erklaerung: "Für die Zukunft: Когда́ я бу́ду в Москве́ …" }
      ]
    },
    {
      titel: "Gründe: потому́ что, поэ́тому, хотя́",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Bindewort", "Bedeutung", "Beispiel"],
          zeilen: [
            ["потому́ что", "weil", "Я до́ма, потому́ что я боле́ю."],
            ["поэ́тому", "deshalb", "Я боле́ю, поэ́тому я до́ма."],
            ["так как", "da (am Satzanfang)", "Так как бы́ло хо́лодно, мы бы́ли до́ма."],
            ["хотя́", "obwohl", "Хотя́ бы́ло хо́лодно, мы гуля́ли."]
          ]
        },
        {
          typ: "text",
          html: "<p>потому́ что und поэ́тому kennst du aus Lektion 10. Neu ist <strong>хотя́</strong> (obwohl). Bei так как steht der Grund meist vorn. " +
            "Auf die Frage Почему́? antwortet man kurz mit Потому́ что …</p>"
        }
      ],
      merke: [
        "потому́ что = weil, поэ́тому = deshalb.",
        "хотя́ = obwohl."
      ],
      links: [{ typ: "lektion", ziel: "10", text: "Siehe auch: Lektion 10 · Sätze verbinden" }],
      aufgaben: [
        { typ: "input", satz: "Я не иду́ на рабо́ту, ___ я боле́ю.", frage: "„… weil ich krank bin.“ Setze das Bindewort ein.", antworten: ["потому́ что", "так как"], erklaerung: "weil = потому́ что (auch так как)." },
        { typ: "mc", satz: "Я боле́ю, ___ я не иду́ на рабо́ту.", frage: "„Ich bin krank, deshalb gehe ich nicht zur Arbeit.“ Was passt?", optionen: ["поэ́тому", "потому́ что", "хотя́"], richtig: 0, erklaerung: "deshalb = поэ́тому." },
        { typ: "input", satz: "___ бы́ло хо́лодно, мы гуля́ли в па́рке.", frage: "„Obwohl es kalt war, sind wir im Park spazieren gegangen.“ Setze das Bindewort ein.", antworten: ["Хотя́"], erklaerung: "obwohl = хотя́." },
        { typ: "input", satz: "Хотя́ э́то тру́дно, я учу́ ру́сский.", frage: "Übersetze ins Deutsche.", antworten: ["Obwohl es schwer ist, lerne ich Russisch", "Obwohl das schwer ist, lerne ich Russisch", "Obwohl es schwierig ist, lerne ich Russisch", "Obwohl das schwierig ist, lerne ich Russisch"], erklaerung: "хотя́ = obwohl, тру́дно = schwer." },
        { typ: "reihenfolge", frage: "Bilde: „Ich lerne Russisch, weil meine Familie Russisch spricht.“", teile: ["Я", "учу́", "ру́сский,", "потому́ что", "моя́", "семья́", "говори́т", "по-ру́сски."], erklaerung: "Komma vor потому́ что." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz mit Grund oder Folge passt inhaltlich nicht?", optionen: ["Я боле́ю, потому́ что я до́ма.", "Я до́ма, потому́ что я боле́ю.", "Я боле́ю, поэ́тому я до́ма.", "Хотя́ я боле́ю, я рабо́таю."], richtig: 0, erklaerung: "Der Grund (боле́ю) gehört hinter потому́ что: Я до́ма, потому́ что я боле́ю." }
      ]
    },
    {
      titel: "е́сли: wenn, falls",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Е́сли хо́чешь, приходи́.", "Wenn du willst, komm vorbei."],
            ["Е́сли бу́дет хоро́шая пого́да, мы пое́дем на да́чу.", "Wenn das Wetter gut ist, fahren wir zur Datscha."],
            ["Е́сли у тебя́ бу́дет вре́мя, позвони́.", "Wenn du Zeit hast, ruf an."],
            ["Что ты бу́дешь де́лать, е́сли он не придёт?", "Was machst du, falls er nicht kommt?"]
          ]
        },
        {
          typ: "text",
          html: "<p><strong>е́сли</strong> = wenn / falls (Bedingung). Wie bei когда́ gilt: Geht es um die Zukunft, steht auch im е́сли-Satz die <strong>Zukunftsform</strong>. " +
            "Unterscheide: когда́ = wenn (sicher, zeitlich), е́сли = wenn (vielleicht, Bedingung).</p>"
        }
      ],
      merke: [
        "е́сли = wenn, falls (Bedingung).",
        "Zukunft im е́сли-Satz: Е́сли бу́дет хоро́шая пого́да, …",
        "когда́ = sicher, е́сли = vielleicht."
      ],
      links: [{ typ: "detail", ziel: "esli", text: "Ausführlich erklärt: е́сли бы (wenn … wäre)" }],
      aufgaben: [
        { typ: "input", satz: "___ хо́чешь, мы мо́жем пойти́ в кино́.", frage: "„Wenn du willst, können wir ins Kino gehen.“ Setze das Bindewort ein.", antworten: ["Е́сли"], erklaerung: "Bedingung (vielleicht): е́сли." },
        { typ: "raster", frage: "Zukunft von быть für когда́- und е́сли-Sätze: Ergänze.", kopf: ["", "быть (Zukunft)"], zeilen: [["я", ["бу́ду"]], ["ты", ["бу́дешь"]], ["он, она́ (дождь)", ["бу́дет"]], ["мы", ["бу́дем"]], ["они́", ["бу́дут"]]], erklaerung: "бу́ду, бу́дешь, бу́дет, бу́дем, бу́дете, бу́дут. Е́сли за́втра бу́дет дождь …" },
        { typ: "mc", frage: "„Wenn ich im Sommer in Taschkent bin (sicher geplant), besuche ich Oma.“ Welches Bindewort passt besser?", optionen: ["когда́", "е́сли", "хотя́"], richtig: 0, erklaerung: "Sicher geplant: когда́." },
        { typ: "mc", frage: "„Falls du Zeit hast, ruf an.“ Welches Bindewort passt?", optionen: ["е́сли", "когда́", "потому́ что"], richtig: 0, erklaerung: "Bedingung, unsicher: е́сли." },
        { typ: "input", satz: "Е́сли у тебя́ бу́дет вре́мя, позвони́ мне.", frage: "Übersetze ins Deutsche.", antworten: ["Wenn du Zeit hast, ruf mich an", "Falls du Zeit hast, ruf mich an", "Wenn du Zeit haben wirst, ruf mich an"], erklaerung: "Zukunft im Nebensatz, im Deutschen Gegenwart." },
        { typ: "reihenfolge", frage: "Bilde: „Wenn du willst, komm vorbei.“", teile: ["Е́сли", "хо́чешь,", "приходи́."], erklaerung: "Komma nach dem е́сли-Satz." },
        { typ: "mc", frage: "Fehler finden: Welcher е́сли-Satz über morgen ist falsch?", optionen: ["Е́сли за́втра есть дождь, мы бу́дем до́ма.", "Е́сли за́втра бу́дет дождь, мы бу́дем до́ма.", "Е́сли хо́чешь, приходи́.", "Е́сли у тебя́ бу́дет вре́мя, позвони́."], richtig: 0, erklaerung: "Zukunft im е́сли-Satz: бу́дет дождь." }
      ]
    },
    {
      titel: "кото́рый, чей und ли",
      erklaerung: [
        {
          typ: "tabelle",
          titel: "кото́рый = der, die, das (Relativsatz)",
          kopf: ["Bezugswort", "Nominativ (wer?)", "Akkusativ (wen? was?)"],
          zeilen: [
            ["друг, дом (männlich)", "друг, кото́р<b>ый</b> живёт в Ташке́нте", "дом, кото́р<b>ый</b> я ви́жу; друг, кото́р<b>ого</b> я жду"],
            ["кни́га (weiblich)", "сестра́, кото́р<b>ая</b> рабо́тает врачо́м", "кни́га, кото́р<b>ую</b> я чита́ю"],
            ["письмо́ (sächlich)", "письмо́, кото́р<b>ое</b> лежи́т на столе́", "письмо́, кото́р<b>ое</b> я пишу́"],
            ["друзья́ (Plural)", "друзья́, кото́р<b>ые</b> живу́т в Москве́", "кни́ги, кото́р<b>ые</b> я чита́ю"]
          ]
        },
        {
          typ: "text",
          html: "<p><strong>кото́рый</strong> geht wie ein Adjektiv (но́вый). Genus und Zahl kommen vom Bezugswort, der Fall von der Rolle im Nebensatz: " +
            "кни́га, кото́р<b>ая</b> лежи́т (sie liegt: Nominativ), aber кни́га, кото́р<b>ую</b> я чита́ю (ich lese sie: Akkusativ). " +
            "Bei Lebewesen im Akkusativ männlich: кото́рого (друг, кото́рого я жду).</p>" +
            "<p><strong>ob</strong> heißt <strong>ли</strong>, nie е́сли: Я не зна́ю, придёт <strong>ли</strong> он. Das wichtige Wort (meist das Verb) kommt zuerst, ли direkt danach: Не зна́ю, до́ма ли ма́ма.</p>" +
            "<p><strong>Чей?</strong> (wessen?) kennst du aus Lektion 9. Es richtet sich nach dem Besitz: <strong>Чей</strong> э́то телефо́н? <strong>Чья</strong> э́то кни́га? <strong>Чьё</strong> э́то письмо́? <strong>Чьи</strong> э́то де́ти?</p>"
        }
      ],
      merke: [
        "кото́рый / кото́рая / кото́рое / кото́рые nach dem Bezugswort; Akkusativ weiblich: кото́рую.",
        "ob = ли nach dem wichtigen Wort: Я не зна́ю, придёт ли он.",
        "Чей? Чья? Чьё? Чьи? = wessen?, nach dem Besitz."
      ],
      aufgaben: [
        { typ: "raster", frage: "Ergänze кото́рый in der richtigen Form (Nominativ).", kopf: ["Bezugswort", "кото́рый"], zeilen: [["друг, … живёт в Ташке́нте", ["кото́рый"]], ["сестра́, … рабо́тает врачо́м", ["кото́рая"]], ["письмо́, … лежи́т на столе́", ["кото́рое"]], ["друзья́, … живу́т в Москве́", ["кото́рые"]]], erklaerung: "Genus und Zahl vom Bezugswort: -ый, -ая, -ое, -ые wie bei но́вый." },
        { typ: "luecken", frage: "„Das ist das Buch, das ich lese, und das Haus, das ich sehe.“ Ergänze кото́рый.", text: "Э́то кни́га, {1} я чита́ю, и дом, {2} я ви́жу.", luecken: [["кото́рую"], ["кото́рый"]], erklaerung: "Akkusativ: weiblich кото́рую, männlich unbelebt wie Nominativ: кото́рый." },
        { typ: "input", satz: "Я не зна́ю, ___ ли он.", frage: "„Ich weiß nicht, ob er kommt.“ Ergänze прийти́ in der Zukunft.", antworten: ["придёт"], erklaerung: "ob = ли, direkt nach dem Verb: придёт ли он." },
        { typ: "reihenfolge", frage: "Bilde: „Ich weiß nicht, ob Mama zu Hause ist.“", teile: ["Я", "не", "зна́ю,", "до́ма", "ли", "ма́ма."], erklaerung: "Das wichtige Wort (до́ма) zuerst, ли direkt danach." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz ist falsch?", optionen: ["Я не зна́ю, е́сли он придёт.", "Я не зна́ю, придёт ли он.", "Я зна́ю, что он придёт.", "Е́сли он придёт, мы бу́дем пить чай."], richtig: 0, erklaerung: "ob heißt ли, nicht е́сли: придёт ли он." },
        { typ: "mc", satz: "___ э́то кни́га?", frage: "„Wessen Buch ist das?“ Was passt?", optionen: ["Чья", "Чей", "Чьё", "Чьи"], richtig: 0, erklaerung: "кни́га ist weiblich: Чья." },
        { typ: "input", satz: "Э́то друг, кото́рый живёт в Ташке́нте.", frage: "Übersetze ins Deutsche.", antworten: ["Das ist ein Freund, der in Taschkent wohnt", "Das ist der Freund, der in Taschkent wohnt", "Das ist ein Freund, der in Taschkent lebt", "Das ist der Freund, der in Taschkent lebt", "Das ist mein Freund, der in Taschkent wohnt", "Das ist mein Freund, der in Taschkent lebt"], erklaerung: "кото́рый = der (Relativpronomen), Nominativ männlich." }
      ]
    },
    {
      titel: "что́бы: damit, um zu",
      erklaerung: [
        {
          typ: "text",
          html: "<p><strong>что́бы</strong> drückt ein Ziel aus. Wichtig ist, ob es um dieselbe Person geht oder um eine andere.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Fall", "Bau", "Beispiel"],
          zeilen: [
            ["dieselbe Person", "что́бы + Infinitiv", "Я позвони́л, что́бы сказа́ть спаси́бо. (Ich habe angerufen, um danke zu sagen.)"],
            ["andere Person", "что́бы + <b>-л-Form</b>", "Ма́ма хо́чет, что́бы я позвони́л. (Mama will, dass ich anrufe.)"]
          ]
        },
        {
          typ: "text",
          html: "<p>Achtung: Nach что́бы steht bei einer anderen Person immer die Vergangenheitsform, auch wenn es um jetzt oder morgen geht: " +
            "<strong>Я хочу́, что́бы ты пришла́.</strong> (Ich will, dass du kommst.) Nicht: что ты придёшь.</p>"
        }
      ],
      merke: [
        "Dieselbe Person: что́бы + Infinitiv: Я звоню́, что́бы сказа́ть …",
        "Andere Person: что́бы + -л-Form: Я хочу́, что́бы ты пришёл.",
        "Komma vor что́бы."
      ],
      aufgaben: [
        { typ: "mc", frage: "„Mama will, dass ich anrufe.“", optionen: ["Ма́ма хо́чет, что́бы я позвони́л.", "Ма́ма хо́чет, что я позвоню́.", "Ма́ма хо́чет, что́бы я позвоню́."], richtig: 0, erklaerung: "Andere Person: что́бы + -л-Form." },
        { typ: "input", satz: "Я хочу́, что́бы ты ___ .", frage: "„Ich will, dass du kommst.“ (zu einem Mann, прийти́)", antworten: ["пришёл"], erklaerung: "что́бы + -л-Form: пришёл." },
        { typ: "input", satz: "Он рабо́тает, что́бы ___ де́ньги.", frage: "„Er arbeitet, um Geld zu verdienen.“ (зараба́тывать / зарабо́тать = verdienen)", antworten: ["зараба́тывать", "зарабо́тать"], erklaerung: "Dieselbe Person: что́бы + Infinitiv." },
        { typ: "input", satz: "Я учу́ ру́сский, что́бы говори́ть с ба́бушкой.", frage: "Übersetze ins Deutsche.", antworten: ["Ich lerne Russisch, um mit Oma zu sprechen", "Ich lerne Russisch, um mit Oma zu reden", "Ich lerne Russisch, um mit der Oma zu sprechen", "Ich lerne Russisch, um mit meiner Oma zu sprechen", "Ich lerne Russisch, um mit Großmutter zu sprechen", "Ich lerne Russisch, um mit meiner Großmutter zu sprechen", "Ich lerne Russisch, damit ich mit Oma sprechen kann"], erklaerung: "что́бы + Infinitiv = um … zu." },
        { typ: "reihenfolge", frage: "Bilde: „Papa will, dass wir kommen.“", teile: ["Па́па", "хо́чет,", "что́бы", "мы", "пришли́."], erklaerung: "Andere Person: что́бы + -л-Form (пришли́)." }
      ]
    },
    {
      titel: "бы: würde, hätte, wäre",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Für „würde, hätte, wäre“ nimmt man <strong>бы + -л-Form</strong>. Die Form ist für Gegenwart und Vergangenheit gleich: Я бы пошёл heißt „Ich würde gehen“ und „Ich wäre gegangen“.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch", "Wofür"],
          zeilen: [
            ["Я бы хоте́л(а) чай.", "Ich hätte gern Tee.", "höflich wünschen"],
            ["Е́сли бы у меня́ бы́ло вре́мя, я бы пое́хал в Ташке́нт.", "Wenn ich Zeit hätte, würde ich nach Taschkent fahren.", "unwirkliche Bedingung: бы in beiden Teilen"],
            ["На твоём ме́сте я бы позвони́л ма́ме.", "An deiner Stelle würde ich Mama anrufen.", "Rat geben"],
            ["Вы не могли́ бы помо́чь?", "Könnten Sie helfen?", "höflich bitten"]
          ]
        },
        {
          typ: "text",
          html: "<p>бы steht meist nach dem ersten Wort oder nach dem Verb: Я бы пошёл oder Я пошёл бы. Vergleich: <strong>Е́сли бу́дет вре́мя, …</strong> (wenn ich Zeit habe, wirklich möglich) – <strong>Е́сли бы бы́ло вре́мя, …</strong> (wenn ich Zeit hätte, ist aber nicht so).</p>"
        }
      ],
      merke: [
        "бы + -л-Form = würde / hätte / wäre: Я бы пошёл.",
        "Е́сли бы …, я бы … = Wenn …, würde ich …",
        "Я бы хоте́л(а) … = Ich hätte gern …"
      ],
      aufgaben: [
        { typ: "input", satz: "Е́сли бы у меня́ бы́ло вре́мя, я бы ___ .", frage: "„… würde ich kommen.“ (прийти́, Mann)", antworten: ["пришёл"], erklaerung: "бы + -л-Form: пришёл." },
        { typ: "mc", frage: "Eine Frau sagt höflich: „Ich hätte gern Tee.“", optionen: ["Я бы хоте́ла чай.", "Я хоте́ла чай.", "Я бу́ду хоте́ть чай."], richtig: 0, erklaerung: "Höflicher Wunsch: бы + хоте́ла." },
        { typ: "input", satz: "На твоём ме́сте я бы позвони́л ма́ме.", frage: "Übersetze ins Deutsche.", antworten: ["An deiner Stelle würde ich Mama anrufen", "An deiner Stelle hätte ich Mama angerufen", "An deiner Stelle würde ich die Mama anrufen", "An deiner Stelle würde ich Mutter anrufen"], erklaerung: "на твоём ме́сте = an deiner Stelle." },
        { typ: "input", frage: "„Ich würde gehen.“ (Mann, пойти́) Schreib es auf Russisch.", antworten: ["Я бы пошёл", "Я пошёл бы"], erklaerung: "бы + -л-Form." },
        { typ: "luecken", frage: "„Wenn ich Zeit hätte, würde ich lesen.“", text: "Е́сли {1} у меня́ бы́ло вре́мя, я {2} чита́л.", luecken: [["бы"], ["бы"]], erklaerung: "Unwirklich: бы in beiden Satzteilen." }
      ]
    },
    {
      titel: "кото́рый in allen Fällen",
      erklaerung: [
        {
          typ: "text",
          html: "<p>кото́рый geht wie ein Adjektiv. <strong>Geschlecht und Zahl</strong> kommen vom Bezugswort, der <strong>Fall</strong> von seiner Rolle im Nebensatz.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Fall", "Beispiel", "Deutsch"],
          zeilen: [
            ["Nominativ", "друг, кото́рый живёт в Москве́", "der Freund, der in Moskau lebt"],
            ["Genitiv", "друг, у кото́рого есть соба́ка", "der Freund, der einen Hund hat"],
            ["Dativ", "друг, кото́рому я звоню́", "der Freund, den ich anrufe"],
            ["Akkusativ", "друг, кото́рого я жду / дом, кото́рый я купи́л", "der Freund, auf den ich warte / das Haus, das ich gekauft habe"],
            ["Instrumental", "друг, с кото́рым я рабо́таю", "der Freund, mit dem ich arbeite"],
            ["Präpositiv", "дом, в кото́ром я живу́", "das Haus, in dem ich wohne"]
          ]
        },
        {
          typ: "text",
          html: "<p>Weiblich: кото́рой in allen Fällen außer Nominativ und Akkusativ (кото́рую): подру́га, с кото́рой я рабо́таю. Mehrzahl: кото́рых, кото́рым, кото́рыми: лю́ди, с кото́рыми я живу́.</p>"
        }
      ],
      merke: [
        "Geschlecht und Zahl vom Bezugswort, Fall aus dem Nebensatz.",
        "дом, в кото́ром я живу́; друг, с кото́рым я рабо́таю.",
        "weiblich: кото́рой (Akkusativ кото́рую), Mehrzahl: кото́рых, кото́рым, кото́рыми."
      ],
      aufgaben: [
        { typ: "input", satz: "Э́то дом, в ___ я живу́.", frage: "„Das ist das Haus, in dem ich wohne.“ Ergänze.", antworten: ["кото́ром"], erklaerung: "дом männlich, в + Präpositiv: кото́ром." },
        { typ: "input", satz: "Э́то друг, с ___ я рабо́таю.", frage: "„Das ist der Freund, mit dem ich arbeite.“ Ergänze.", antworten: ["кото́рым"], erklaerung: "с + Instrumental: кото́рым." },
        { typ: "input", satz: "Э́то подру́га, ___ я ча́сто звоню́.", frage: "„Das ist die Freundin, die ich oft anrufe.“ (звони́ть + Dativ)", antworten: ["кото́рой"], erklaerung: "weiblich, Dativ: кото́рой." },
        { typ: "mc", frage: "„der Freund, der einen Hund hat“", optionen: ["друг, у кото́рого есть соба́ка", "друг, кото́рый есть соба́ка", "друг, у кото́рый есть соба́ка"], richtig: 0, erklaerung: "у + Genitiv: у кото́рого." },
        { typ: "input", satz: "Лю́ди, с ___ я живу́, о́чень до́брые.", frage: "„Die Leute, mit denen ich wohne, sind sehr nett.“ Ergänze.", antworten: ["кото́рыми"], erklaerung: "Mehrzahl, Instrumental: кото́рыми." }
      ]
    }
  ],
  details: {
    esli: {
      titel: "е́сли бы: wenn … wäre",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Für etwas Unwirkliches (wenn ich Zeit hätte …) nimmt man <strong>е́сли бы</strong> + Vergangenheit, und im Hauptsatz auch <strong>бы</strong> + Vergangenheit:</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Е́сли бы у меня́ бы́ло вре́мя, я бы пое́хал в Ташке́нт.", "Wenn ich Zeit hätte, würde ich nach Taschkent fahren."],
            ["Е́сли бы я знал, я бы сказа́л.", "Wenn ich es gewusst hätte, hätte ich es gesagt."],
            ["Я бы хоте́л чай.", "Ich hätte gern Tee."]
          ]
        },
        {
          typ: "text",
          html: "<p>Die Form ist immer dieselbe, egal ob Gegenwart oder Vergangenheit gemeint ist. Das kommt ausführlich auf Stufe B1.</p>"
        }
      ],
      merke: ["е́сли бы + Vergangenheit, … бы + Vergangenheit = wenn … wäre, würde …"]
    }
  },
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Welcher Satz ist richtig?", optionen: ["Я ду́маю, что, е́сли бу́дет тепло́, мы пое́дем на да́чу.", "Я ду́маю что е́сли есть тепло́ мы пое́дем на да́чу.", "Я ду́маю, потому́ что бу́дет тепло́, хотя́ мы пое́дем."], richtig: 0, erklaerung: "что = dass, е́сли + Zukunft. Kommas: auch zwischen что und е́сли, weil der е́сли-Satz eingeschoben ist." },
      { typ: "input", satz: "Я не зна́ю, когда́ он придёт.", frage: "Übersetze ins Deutsche.", antworten: ["Ich weiß nicht, wann er kommt", "Ich weiß nicht, wann er kommen wird"], erklaerung: "Indirekte Frage mit когда́." },
      { typ: "input", satz: "Я не зна́ю, до́ма ли он.", frage: "Übersetze ins Deutsche.", antworten: ["Ich weiß nicht, ob er zu Hause ist", "Ich weiß nicht, ob er daheim ist"], erklaerung: "ли = ob, steht direkt nach dem wichtigen Wort (до́ма)." }
    ]
  },
  wiederholung: [
    { lektion: "D8", typ: "mc", satz: "У меня́ ___ голова́.", frage: "„Ich habe Kopfschmerzen.“ Was passt?", optionen: ["боли́т", "боля́т", "боле́ю", "бо́лен"], richtig: 0, erklaerung: "Ein Körperteil: боли́т." },
    { lektion: "32", typ: "mc", satz: "Мы е́дем в Ташке́нт ___ две неде́ли.", frage: "„Wir fahren für zwei Wochen nach Taschkent.“ Was passt?", optionen: ["на", "че́рез", "в"], richtig: 0, erklaerung: "Dauer des Aufenthalts: на." },
    { lektion: "26", typ: "mc", satz: "Когда́ я ___ , ма́ма гото́вила.", frage: "„Während ich las, kochte Mama.“ Welche Form passt?", optionen: ["чита́л", "прочита́л"], richtig: 0, erklaerung: "Gleichzeitig: imperfektiv." },
    { lektion: "24", typ: "mc", satz: "За́втра ___ тепло́.", frage: "„Morgen wird es warm.“ Was passt?", optionen: ["бу́дет", "бы́ло", "бу́ду", "есть"], richtig: 0, erklaerung: "„es wird“: бу́дет." }
  ]
});
