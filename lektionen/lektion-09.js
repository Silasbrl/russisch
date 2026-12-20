// Lektion 9: Fragen und Verneinung. Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 11 (где, куда́, отку́да, когда́, почему́, заче́м, ско́лько, како́й, чей, не, ни, никто́, ничто́, никогда́, ли,
// наоборо́т, расска́зывать, я́сно, сра́зу, поня́тный …) und früher.
// Neu als feste Form eingeführt: ничего́ (nichts, in verneinten Sätzen).
// Abschnitt „Satzmelodie“: Ja-Nein-Frage nur durch die Stimme (Ма́ма до́ма. / Ма́ма до́ма?), GROSS = Stimme steigt.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "9",
  einleitung:
    "<p>Mit den Verben aus Lektion 7 und 8 kannst du jetzt richtige Fragen stellen: wo, wann, warum? " +
    "Außerdem lernst du, Sätze zu <strong>verneinen</strong>. Das geht im Russischen mit einem einzigen Wort, <strong>не</strong>.</p>",
  abschnitte: [
    {
      titel: "Fragewörter",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch", "Beispiel"],
          zeilen: [
            ["кто", "wer", "Кто э́то?"],
            ["что", "was", "Что ты де́лаешь?"],
            ["где", "wo", "Где ты живёшь?"],
            ["когда́", "wann", "Когда́ ты рабо́таешь?"],
            ["как", "wie", "Как дела́?"],
            ["почему́", "warum", "Почему́ ты не спишь?"],
            ["ско́лько", "wie viel", "Ско́лько?"],
            ["куда́", "wohin", "Куда́?"],
            ["отку́да", "woher", "Отку́да ты?"]
          ]
        },
        {
          typ: "text",
          html: "<p>Das Fragewort steht am Anfang, danach bleibt die Wortstellung wie im Aussagesatz: <strong>Где ты живёшь?</strong> (wörtlich „Wo du wohnst?“). " +
            "Anders als im Deutschen musst du Verb und Person nicht tauschen.</p>" +
            "<p>Achte auf где (wo) und куда́ (wohin): Russisch unterscheidet das wie das Deutsche. Antworten auf куда́ und отку́да kommen in späteren Lektionen.</p>"
        }
      ],
      merke: [
        "Fragewort vorn, dann normale Wortstellung: Где ты живёшь?",
        "где = wo, куда́ = wohin, отку́да = woher.",
        "когда́ = wann, почему́ = warum, ско́лько = wie viel."
      ],
      links: [{ typ: "detail", ziel: "fragen", text: "Ausführlich erklärt: како́й, чей und Fragen mit ли" }],
      aufgaben: [
        { typ: "mc", wort: "когда́", frage: "Was bedeutet das?", optionen: ["wann", "wo", "warum", "wie"], richtig: 0, erklaerung: "когда́ = wann." },
        { typ: "input", wort: "почему́", frage: "Was bedeutet das? (auf Deutsch)", antworten: ["warum", "wieso", "weshalb"], erklaerung: "почему́ = warum." },
        { typ: "mc", wort: "куда́", frage: "Was bedeutet das?", optionen: ["wohin", "wo", "woher", "wann"], richtig: 0, erklaerung: "куда́ = wohin. где = wo." },
        { typ: "input", satz: "___ ты живёшь? – Здесь.", frage: "Schreib das passende Fragewort (Antwort: „hier“).", antworten: ["Где"], erklaerung: "Antwort „hier“: gefragt ist „wo“, also где." },
        { typ: "input", satz: "___ ты рабо́таешь? – Сего́дня.", frage: "Schreib das passende Fragewort (Antwort: „heute“).", antworten: ["Когда́"], erklaerung: "Antwort „heute“: gefragt ist „wann“, also когда́." },
        { typ: "mc", satz: "___ дела́? – Хорошо́.", frage: "Welches Fragewort passt?", optionen: ["Как", "Что", "Где", "Ско́лько"], richtig: 0, erklaerung: "Как дела́? = Wie geht's?" },
        { typ: "input", satz: "Когда́ ты рабо́таешь?", frage: "Übersetze ins Deutsche.", antworten: ["Wann arbeitest du"], erklaerung: "Fragewort vorn, sonst normale Wortstellung." },
        { typ: "input", wort: "отку́да", frage: "Was bedeutet das? (auf Deutsch)", antworten: ["woher"], erklaerung: "отку́да = woher." },
        { typ: "reihenfolge", frage: "Bilde die Frage: „Wo wohnst du?“", teile: ["Где", "ты", "живёшь?"], erklaerung: "Где ты живёшь? Wörtlich „Wo du wohnst?“." },
        { typ: "reihenfolge", frage: "Bilde die Frage: „Was macht Oma?“", teile: ["Что", "де́лает", "ба́бушка?"], alternativ: [["Что", "ба́бушка", "де́лает?"]], erklaerung: "Что де́лает ба́бушка? Bei Nomen steht das Verb oft vor dem Subjekt, Что ба́бушка де́лает? geht aber auch." }
      ]
    },
    {
      titel: "Verneinung mit не",
      erklaerung: [
        {
          typ: "text",
          html: "<p><strong>не</strong> (nicht) steht direkt <strong>vor dem Wort</strong>, das verneint wird, meist vor dem Verb. " +
            "Das unbetonte е klingt fast wie i: „ni“.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Я не зна́ю.", "Ich weiß (es) nicht."],
            ["Он не рабо́тает.", "Er arbeitet nicht."],
            ["Я не понима́ю.", "Ich verstehe nicht."],
            ["Э́то не чай, э́то сок.", "Das ist kein Tee, das ist Saft."],
            ["Нет, я не хочу́.", "Nein, ich will nicht."]
          ]
        },
        {
          typ: "text",
          html: "<p>Russisch hat kein eigenes Wort für „kein“ vor Nomen. Э́то не чай heißt „Das ist <em>kein</em> Tee“. " +
            "<strong>нет</strong> ist das Wort für „nein“ als Antwort, <strong>не</strong> verneint im Satz. Oft kommt beides: Нет, я не зна́ю.</p>"
        }
      ],
      merke: [
        "не direkt vor das verneinte Wort: Я не зна́ю.",
        "Э́то не чай. = Das ist kein Tee.",
        "нет = nein (Antwort), не = nicht (im Satz)."
      ],
      aufgaben: [
        { typ: "reihenfolge", frage: "Bilde: „Ich verstehe nicht.“", teile: ["Я", "не", "понима́ю."], erklaerung: "не steht direkt vor dem Verb." },
        { typ: "reihenfolge", frage: "Bilde: „Papa arbeitet heute nicht.“", teile: ["Па́па", "сего́дня", "не", "рабо́тает."], alternativ: [["Сего́дня", "па́па", "не", "рабо́тает."]], erklaerung: "не vor рабо́тает, weil das Arbeiten verneint wird. Auch Сего́дня па́па не рабо́тает. ist möglich." },
        { typ: "input", satz: "Я не зна́ю.", frage: "Übersetze ins Deutsche.", antworten: ["Ich weiß nicht", "Ich weiß es nicht", "Ich weiss nicht", "Ich weiss es nicht", "Keine Ahnung"], erklaerung: "не = nicht." },
        { typ: "input", satz: "Э́то не чай.", frage: "Übersetze ins Deutsche.", antworten: ["Das ist kein Tee", "Das ist nicht Tee", "Das ist nicht der Tee"], erklaerung: "не vor einem Nomen heißt auf Deutsch oft „kein“." },
        { typ: "input", satz: "Ты понима́ешь? – ___, я не понима́ю.", frage: "Was gehört in die Lücke? Schreib das Wort.", antworten: ["Нет"], erklaerung: "Als Antwort „nein“: нет. не steht dann im Satz." },
        { typ: "mc", satz: "Почему́ ты не спишь?", frage: "Was bedeutet das?", optionen: ["Warum schläfst du nicht?", "Warum schläfst du?", "Wann schläfst du?"], richtig: 0, erklaerung: "почему́ = warum, не спишь = schläfst nicht." },
        { typ: "mc", frage: "Fehler finden: In welchem Satz steht не an der falschen Stelle?", optionen: ["Я зна́ю не.", "Я не зна́ю.", "Он не рабо́тает.", "Мы не спим."], richtig: 0, erklaerung: "не steht vor dem Verb: Я не зна́ю." },
        { typ: "mc", satz: "Э́то не кни́га, э́то письмо́.", frage: "Was bedeutet das?", optionen: ["Das ist kein Buch, das ist ein Brief.", "Das ist ein Buch und ein Brief.", "Das ist nicht hier, das ist dort."], richtig: 0, erklaerung: "не кни́га = kein Buch. письмо́ = Brief." }
      ]
    },
    {
      titel: "Niemand, nie, nichts",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Wörter mit <strong>ни-</strong> bedeuten „niemand, nie, nichts“. Anders als im Deutschen braucht der Satz <strong>trotzdem не</strong> vor dem Verb. " +
            "Diese doppelte Verneinung ist im Russischen ganz normal und richtig.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Wort", "Beispiel", "Deutsch"],
          zeilen: [
            ["никто́ (niemand)", "Никто́ не зна́ет.", "Niemand weiß es."],
            ["никогда́ (nie)", "Ба́бушка никогда́ не отдыха́ет.", "Oma ruht sich nie aus."],
            ["ничего́ (nichts)", "Я ничего́ не понима́ю.", "Ich verstehe nichts."]
          ]
        },
        {
          typ: "text",
          html: "<p>Im Wörterbuch steht für „nichts“ ничто́. Im verneinten Satz brauchst du aber fast immer die Form <strong>ничего́</strong>, gesprochen „nitschewo“ (г wie w). " +
            "Ничего́! allein heißt im Alltag auch „Macht nichts!“ oder „Geht so.“</p>"
        }
      ],
      merke: [
        "ни-Wort + не: Никто́ не зна́ет. Я никогда́ не сплю.",
        "nichts im Satz: ничего́ (sprich „nitschewo“).",
        "Ничего́! = Macht nichts! / Geht so."
      ],
      aufgaben: [
        { typ: "input", satz: "Никто́ ___ зна́ет.", frage: "„Niemand weiß es.“ Welches Wort fehlt?", antworten: ["не"], erklaerung: "Doppelte Verneinung: никто́ + не vor dem Verb." },
        { typ: "mc", satz: "Я ничего́ не понима́ю.", frage: "Was bedeutet das?", optionen: ["Ich verstehe nichts.", "Ich verstehe alles.", "Ich verstehe nicht immer."], richtig: 0, erklaerung: "ничего́ не = nichts." },
        { typ: "mc", wort: "никогда́", frage: "Was bedeutet das?", optionen: ["nie", "niemand", "nichts", "nicht jetzt"], richtig: 0, erklaerung: "никогда́ = nie, niemals (когда́ = wann)." },
        { typ: "mc", wort: "ничего́", frage: "Wie spricht man das aus?", optionen: ["nitschewo", "nitschego", "nitscheko"], richtig: 0, erklaerung: "Das г klingt hier wie w, wie bei его́ und сего́дня." },
        { typ: "reihenfolge", frage: "Bilde: „Oma ruht sich nie aus.“", teile: ["Ба́бушка", "никогда́", "не", "отдыха́ет."], erklaerung: "никогда́ + не vor dem Verb." },
        { typ: "input", satz: "Никто́ не зна́ет.", frage: "Übersetze ins Deutsche.", antworten: ["Niemand weiß es", "Niemand weiß", "Keiner weiß es", "Keiner weiß", "Niemand weiss es", "Niemand weiss", "Keiner weiss es", "Keiner weiss"], erklaerung: "Im Deutschen nur eine Verneinung: „Niemand weiß es.“" },
        { typ: "input", satz: "Он никогда́ не звони́т.", frage: "Übersetze ins Deutsche.", antworten: ["Er ruft nie an", "Er ruft niemals an", "Er telefoniert nie", "Er telefoniert niemals"], erklaerung: "никогда́ не = nie." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz ist falsch?", optionen: ["Никто́ зна́ет.", "Никто́ не зна́ет.", "Я ничего́ не зна́ю.", "Я никогда́ не зна́ю."], richtig: 0, erklaerung: "Es fehlt не: Никто́ не зна́ет." }
      ]
    },
    {
      titel: "Kurz antworten",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch", "wann?"],
          zeilen: [
            ["Да. / Нет.", "Ja. / Nein.", "einfache Antwort"],
            ["Я́сно.", "Klar. / Verstanden.", "man hat etwas verstanden"],
            ["Наоборо́т!", "Im Gegenteil!", "man widerspricht"],
            ["Не зна́ю.", "Weiß nicht.", "kurz, ohne я"],
            ["Ничего́.", "Macht nichts. / Geht so.", "als Trost oder auf Как дела́?"]
          ]
        }
      ],
      merke: ["Я́сно = klar, verstanden. Наоборо́т = im Gegenteil."],
      aufgaben: [
        { typ: "mc", satz: "Ты не понима́ешь? – ___ , я всё понима́ю!", frage: "„Im Gegenteil, ich verstehe alles!“ Was passt?", optionen: ["Наоборо́т", "Я́сно", "Ничего́"], richtig: 0, erklaerung: "наоборо́т = im Gegenteil. всё = alles." },
        { typ: "mc", satz: "Как дела́? – Ничего́.", frage: "Was heißt die Antwort hier?", optionen: ["Geht so.", "Nichts.", "Sehr gut!"], richtig: 0, erklaerung: "Auf Как дела́? heißt Ничего́ etwa „geht so, ganz okay“." },
        { typ: "input", wort: "я́сно", frage: "Was bedeutet das? (auf Deutsch)", antworten: ["klar", "verstanden", "alles klar", "verständlich"], erklaerung: "я́сно = klar, verstanden." },
        { typ: "reihenfolge", frage: "Bring den Mini-Dialog in die richtige Reihenfolge.", teile: ["Где ма́ма?", "Не зна́ю.", "Я́сно."], erklaerung: "Frage, kurze Antwort ohne я, Reaktion." }
      ]
    },
    {
      titel: "Satzmelodie: Frage oder Aussage?",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Eine Ja-Nein-Frage ohne Fragewort sieht aus wie eine Aussage: <strong>gleiche Wörter, gleiche Reihenfolge</strong>. Den Unterschied macht nur die Stimme, in der Schrift nur das Fragezeichen.</p>" +
            "<p>In der Frage <strong>steigt die Stimme deutlich auf der betonten Silbe des erfragten Wortes</strong> und fällt danach wieder. Anders als im Deutschen geht sie nicht einfach am Satzende hoch. " +
            "In den Beispielen steht das Wort, auf dem die Stimme steigt, in GROSSBUCHSTABEN.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Satz", "Stimme", "Bedeutung"],
          zeilen: [
            ["Ма́ма до́ма.", "fällt am Ende", "Mama ist zu Hause."],
            ["Ма́ма ДО́МА?", "steigt auf до́ма", "Ist Mama zu Hause?"],
            ["МА́МА до́ма?", "steigt auf ма́ма", "Ist Mama zu Hause (und nicht jemand anders)?"],
            ["Ты рабо́таешь СЕГО́ДНЯ?", "steigt auf сего́дня", "Arbeitest du heute (und nicht morgen)?"],
            ["ТЫ рабо́таешь сего́дня?", "steigt auf ты", "Arbeitest du heute (und nicht jemand anders)?"]
          ]
        },
        {
          typ: "text",
          html: "<p>Bei Fragen <strong>mit</strong> Fragewort (Где ма́ма?) trägt das Fragewort den Ton, am Ende geht die Stimme nach unten.</p>"
        }
      ],
      merke: [
        "Ja-Nein-Frage = Aussage + Stimme, die Wörter bleiben gleich.",
        "Die Stimme steigt auf dem erfragten Wort und fällt danach: Ма́ма ДО́МА?",
        "Antwort: Да, до́ма. / Нет, не до́ма."
      ],
      aufgaben: [
        { typ: "mc", satz: "Ма́ма ДО́МА?", frage: "Die Stimme steigt auf до́ма. Was wird gefragt?", optionen: ["Ist Mama zu Hause?", "Ist Mama zu Hause (und nicht jemand anders)?", "Mama ist zu Hause."], richtig: 0, erklaerung: "Erfragt wird до́ма: Ist sie zu Hause oder nicht?" },
        { typ: "mc", satz: "МА́МА до́ма?", frage: "Die Stimme steigt auf ма́ма. Was wird gefragt?", optionen: ["Ist Mama zu Hause (und nicht jemand anders)?", "Ist Mama zu Hause oder unterwegs?", "Wo ist Mama?"], richtig: 0, erklaerung: "Erfragt wird ма́ма: Ist es Mama, die zu Hause ist?" },
        { typ: "input", satz: "Па́па рабо́тает сего́дня?", frage: "Du willst wissen, ob Papa heute arbeitet (und nicht morgen). Auf welchem Wort steigt die Stimme? Schreib das Wort.", antworten: ["сего́дня"], erklaerung: "Erfragt wird der Tag, also steigt die Stimme auf сего́дня." },
        { typ: "input", satz: "Ты понима́ешь?", frage: "Übersetze ins Deutsche.", antworten: ["Verstehst du", "Verstehst du das", "Verstehst du mich"], erklaerung: "Gleiche Wörter wie Ты понима́ешь. (Du verstehst.), nur die Stimme steigt auf понима́ешь." },
        { typ: "input", frage: "Übersetze ins Russische: „Ist Oma zu Hause?“", antworten: ["Ба́бушка до́ма", "До́ма ба́бушка", "До́ма ли ба́бушка"], erklaerung: "Einfach die Aussage Ба́бушка до́ма mit Fragezeichen. Beim Sprechen steigt die Stimme auf до́ма." },
        { typ: "luecken", frage: "„Ist Mama zu Hause?“ – „Ja, sie ist zu Hause.“ Ergänze die kurze Antwort.", text: "Ма́ма до́ма? – {1}, {2}.", luecken: [["Да"], ["до́ма"]], erklaerung: "Kurz antworten: das erfragte Wort wiederholen, Да, до́ма." },
        { typ: "mc", frage: "Ein Satz ohne Fragewort, die Stimme fällt am Ende. Was ist das?", optionen: ["eine Aussage", "eine Ja-Nein-Frage", "eine Frage mit Fragewort"], richtig: 0, erklaerung: "Fällt die Stimme ohne Fragewort, ist es eine Aussage. Bei der Ja-Nein-Frage steigt sie auf dem erfragten Wort." }
      ]
    },
    {
      titel: "„Doch!“: Antworten auf verneinte Fragen",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Im Deutschen widerspricht man einer verneinten Frage mit „doch“. Ein eigenes Wort dafür hat das Russische nicht, und да oder нет allein ist danach oft unklar. " +
            "Am sichersten antwortest du mit dem <strong>Verb</strong> oder dem wichtigen Wort.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Frage", "„Doch!“", "„Nein, … nicht.“"],
          zeilen: [
            ["Ты не зна́ешь?", "Зна́ю! / Нет, зна́ю!", "Нет, не зна́ю."],
            ["Ты не понима́ешь?", "Понима́ю!", "Нет, не понима́ю."],
            ["Ма́ма не до́ма?", "До́ма! / Нет, до́ма!", "Нет, не до́ма."]
          ]
        },
        {
          typ: "text",
          html: "<p><strong>Нет, зна́ю!</strong> heißt hier: Nein, das stimmt nicht, ich weiß es. So antworten Russen oft.</p>"
        }
      ],
      merke: [
        "Kein Wort für „doch“: mit dem Verb antworten. Ты не зна́ешь? – Зна́ю!",
        "Нет, зна́ю! = Doch, ich weiß es. Нет, не зна́ю. = Nein, ich weiß es nicht."
      ],
      aufgaben: [
        { typ: "input", satz: "Ты не понима́ешь?", frage: "Antworte: „Doch, ich verstehe!“", antworten: ["Понима́ю", "Нет, понима́ю", "Я понима́ю", "Нет, я понима́ю"], erklaerung: "Mit dem Verb antworten: Понима́ю!" },
        { typ: "input", satz: "Ты не рабо́таешь?", frage: "Antworte: „Nein, ich arbeite nicht.“", antworten: ["Нет, не рабо́таю", "Нет, я не рабо́таю", "Не рабо́таю"], erklaerung: "Verneinung bestätigen: Нет, не рабо́таю." },
        { typ: "mc", satz: "Па́па не до́ма?", frage: "Papa ist doch zu Hause. Was antwortest du am klarsten?", optionen: ["До́ма!", "Да.", "Нет."], richtig: 0, erklaerung: "да oder нет allein ist unklar. Das wichtige Wort wiederholen: До́ма!" },
        { typ: "input", satz: "Ты не зна́ешь? – Нет, зна́ю!", frage: "Was bedeutet die Antwort auf Deutsch?", antworten: ["Doch, ich weiß es", "Doch, weiß ich", "Doch, ich weiß", "Doch"], erklaerung: "Нет, зна́ю! = Doch, ich weiß es." },
        { typ: "reihenfolge", frage: "Antworte auf „Ма́ма не до́ма?“: „Doch, Mama ist zu Hause!“", teile: ["Нет,", "ма́ма", "до́ма!"], erklaerung: "Нет widerspricht der Frage, до́ма ist die Antwort." }
      ]
    }
  ],
  details: {
    fragen: {
      titel: "како́й, чей und Fragen mit ли",
      erklaerung: [
        {
          typ: "text",
          html: "<p><strong>како́й</strong> (welcher, was für ein) und <strong>чей</strong> (wessen) passen ihre Endung an das Nomen an, wie мой aus Lektion 6. Die Formen lernst du später, zum Wiedererkennen:</p>"
        },
        {
          typ: "tabelle",
          kopf: ["", "männlich", "weiblich", "sächlich", "Mehrzahl"],
          zeilen: [
            ["welcher", "как<b>о́й</b>", "как<b>а́я</b>", "как<b>о́е</b>", "как<b>и́е</b>"],
            ["wessen", "ч<b>ей</b>", "чь<b>я</b>", "чь<b>ё</b>", "чь<b>и</b>"]
          ]
        },
        {
          typ: "text",
          html: "<p>Beispiel: <strong>Чей э́то телефо́н?</strong> (Wessen Telefon ist das?) – <strong>Мой.</strong></p>" +
            "<p>Das Wörtchen <strong>ли</strong> macht aus einem Satz eine Ja-Nein-Frage, vor allem in „ob“-Sätzen und in Texten: Я не зна́ю, до́ма ли он. (Ich weiß nicht, ob er zu Hause ist.) " +
            "Im Gespräch reicht für Ja-Nein-Fragen die Stimme.</p>"
        }
      ],
      merke: [
        "како́й und чей richten sich nach dem Nomen wie мой.",
        "ли = ob, im Alltag selten nötig."
      ]
    }
  },
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "input", satz: "___ ты не рабо́таешь? – Я сего́дня отдыха́ю.", frage: "Schreib das passende Fragewort.", antworten: ["Почему́"], erklaerung: "Die Antwort nennt einen Grund: почему́ = warum." },
      { typ: "input", satz: "Где ты живёшь? – Я не зна́ю!", frage: "Übersetze die Antwort ins Deutsche.", antworten: ["Ich weiß nicht", "Ich weiß es nicht", "Ich weiss nicht", "Ich weiss es nicht", "Keine Ahnung"], erklaerung: "не зна́ю = weiß nicht." },
      { typ: "input", satz: "Ты рабо́таешь СЕГО́ДНЯ?", frage: "Die Stimme steigt auf сего́дня. Übersetze ins Deutsche.", antworten: ["Arbeitest du heute", "Arbeitest du heute oder nicht", "Arbeitest du denn heute"], erklaerung: "Ja-Nein-Frage ohne Fragewort, erfragt wird сего́дня (heute)." }
    ]
  },
  wiederholung: [
    { lektion: "8", typ: "mc", satz: "Я ___ по-ру́сски.", frage: "„Ich spreche Russisch.“ Welche Form passt?", optionen: ["говорю́", "говори́т", "говори́шь", "говоря́т"], richtig: 0, erklaerung: "я → говорю́." },
    { lektion: "8", typ: "mc", satz: "Он ___ чай.", frage: "„Er trinkt Tee.“ Welche Form passt?", optionen: ["пьёт", "пит", "пьёшь", "пьют"], richtig: 0, erklaerung: "пить → он пьёт." },
    { lektion: "7", typ: "mc", satz: "Мы ___ .", frage: "„Wir warten.“ Welche Form passt?", optionen: ["ждём", "ждут", "жду", "ждёте"], richtig: 0, erklaerung: "мы ждём." },
    { lektion: "D2", typ: "mc", wort: "иногда́", frage: "Was bedeutet das?", optionen: ["manchmal", "immer", "zusammen", "jetzt"], richtig: 0, erklaerung: "иногда́ = manchmal." }
  ]
});
