// Lektion 27: Imperativ und Höflichkeit. Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 33 (дава́й, извиня́ть, иска́ть, боя́ться, корми́ть, обы́чно, легко́ …) und früher.
// Neu eingeführt: Imperativformen, Вы не могли́ бы …? als feste Wendung, дава́й(те) + Verb.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "27",
  einleitung:
    "<p>Viele Aufforderungen kennst du schon als feste Wendungen: Сади́тесь!, Проходи́те!, Извини́те! Jetzt lernst du, wie man sie selbst bildet. " +
    "Und weil Ton und Höflichkeit im Russischen viel ausmachen, gibt es auch Tipps, wie eine Bitte freundlich klingt.</p>",
  abschnitte: [
    {
      titel: "So bildet man den Imperativ",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Ausgangspunkt ist die <strong>они́-Form</strong>. Streiche die Endung (-ют, -ут, -ят, -ат). Endet der Stamm auf einen Vokal, kommt -й dazu. Endet er auf einen Konsonanten, entscheidet die Betonung der <strong>я-Form</strong>: endbetont (пишу́, смотрю́) → -и, stammbetont (гото́влю) → -ь.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["они́-Form", "Regel", "ты", "вы"],
          zeilen: [
            ["чита́-ют", "auf Vokal → -й", "чита́<b>й</b>", "чита́<b>йте</b>"],
            ["говор-я́т", "Konsonant, я-Form говорю́ endbetont → -и", "говор<b>и́</b>", "говор<b>и́те</b>"],
            ["пи́ш-ут", "Konsonant, я-Form пишу́ endbetont → -и", "пиш<b>и́</b>", "пиш<b>и́те</b>"],
            ["смо́тр-ят", "Konsonant, я-Form смотрю́ endbetont → -и", "смотр<b>и́</b>", "смотр<b>и́те</b>"],
            ["гото́в-ят", "Konsonant, я-Form гото́влю stammbetont → -ь", "гото́в<b>ь</b>", "гото́в<b>ьте</b>"]
          ]
        },
        {
          typ: "text",
          html: "<p>Für вы (und mehrere Personen) kommt einfach <strong>-те</strong> dazu. Bei -ся-Verben steht am Ende -ся oder -сь: сади́сь, сади́тесь.</p>"
        },
        {
          typ: "tabelle",
          titel: "Unregelmäßig",
          kopf: ["Verb", "ты", "вы"],
          zeilen: [
            ["дава́ть", "дава́й", "дава́й<b>те</b>"],
            ["есть", "ешь", "е́шь<b>те</b>"],
            ["пить", "пей", "пе́й<b>те</b>"],
            ["дать (perf.)", "дай", "да́й<b>те</b>"]
          ]
        }
      ],
      merke: [
        "они́-Form ohne Endung: Vokal → -й (чита́й). Konsonant: я-Form endbetont → -и (говори́), stammbetont → -ь (гото́вь).",
        "вы: + -те (чита́йте, говори́те).",
        "Unregelmäßig: дава́й, ешь, пей, да́йте."
      ],
      links: [{ typ: "detail", ziel: "impformen", text: "Ausführlich erklärt: häufige Imperative als Liste" }],
      aufgaben: [
        { typ: "input", wort: "чита́ть", frage: "Schreibe den Imperativ für ты.", antworten: ["чита́й"], erklaerung: "они́ чита́ют: Stamm auf Vokal, + й." },
        { typ: "input", wort: "говори́ть", frage: "Schreibe den Imperativ für ты.", antworten: ["говори́"], erklaerung: "Stamm auf Konsonant, я-Form говорю́ endbetont: + и." },
        { typ: "input", wort: "писа́ть", frage: "Schreibe den Imperativ für ты.", antworten: ["пиши́"], erklaerung: "они́ пи́шут → пиш- + и (я-Form пишу́ endbetont)." },
        { typ: "raster", frage: "Ergänze die Imperative.", kopf: ["Verb", "ты", "вы"], zeilen: [["слу́шать", ["слу́шай"], ["слу́шайте"]], ["де́лать", ["де́лай"], ["де́лайте"]], ["смотре́ть", "смотри́", ["смотри́те"]]], erklaerung: "Stamm auf Vokal: -й (слу́шай, де́лай). Für вы immer + -те." },
        { typ: "input", wort: "пить", frage: "Schreibe den Imperativ für ты.", antworten: ["пей"], erklaerung: "Unregelmäßig: пить → пей." },
        { typ: "input", wort: "гото́вить", frage: "Schreibe den Imperativ für ты.", antworten: ["гото́вь"], erklaerung: "я-Form гото́влю ist stammbetont: -ь." },
        { typ: "input", satz: "Смотри́!", frage: "Übersetze ins Deutsche.", antworten: ["Schau", "Sieh", "Guck", "Schau mal", "Sieh mal", "Guck mal"], erklaerung: "смотре́ть → смотри́." },
        { typ: "reihenfolge", frage: "Bilde: „Schreibt (ihr) bitte!“", teile: ["Пиши́те,", "пожа́луйста!"], erklaerung: "пиши́ + те." },
        { typ: "mc", frage: "Fehler finden: Welcher Imperativ ist falsch gebildet?", optionen: ["де́лаи", "де́лай", "говори́", "смотри́"], richtig: 0, erklaerung: "де́лают: Stamm auf Vokal, also де́лай." }
      ]
    },
    {
      titel: "Höflich bitten",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch", "Ton"],
          zeilen: [
            ["Дай соль.", "Gib das Salz.", "knapp, unter Familie ok"],
            ["Дай, пожа́луйста, соль.", "Gib bitte das Salz.", "normal"],
            ["Да́йте, пожа́луйста, соль.", "Geben Sie bitte das Salz.", "höflich"],
            ["Вы не могли́ бы переда́ть мне соль?", "Könnten Sie mir das Salz reichen?", "sehr höflich"],
            ["Скажи́те, пожа́луйста, …", "Sagen Sie bitte, … (Frage einleiten)", "höflich"]
          ]
        },
        {
          typ: "text",
          html: "<p>Russische Imperative klingen weniger streng als deutsche. Mit <strong>пожа́луйста</strong> und der вы-Form ist eine Bitte völlig höflich. " +
            "<strong>Вы не могли́ бы …?</strong> (Könnten Sie nicht …?) ist sehr höflich, lerne es als feste Wendung. " +
            "Mit <strong>Скажи́те, пожа́луйста</strong> fängt man auf der Straße jede Frage an.</p>"
        }
      ],
      merke: [
        "Imperativ + пожа́луйста = höflich genug.",
        "Вы не могли́ бы …? = Könnten Sie …?",
        "Скажи́те, пожа́луйста, где …? = Sagen Sie bitte, wo …?"
      ],
      aufgaben: [
        { typ: "mc", frage: "Du fragst einen Fremden nach der Post. Wie beginnst du?", optionen: ["Скажи́те, пожа́луйста, где по́чта?", "Скажи́, где по́чта?", "Где по́чта? Говори́!"], richtig: 0, erklaerung: "Fremde: вы-Form + пожа́луйста." },
        { typ: "mc", frage: "Am Tisch bei der Tante (Sie): „Geben Sie mir bitte das Brot.“", optionen: ["Да́йте, пожа́луйста, хлеб.", "Дай хлеб.", "Даёте хлеб."], richtig: 0, erklaerung: "Höflich: да́йте + пожа́луйста." },
        { typ: "mc", frage: "Welche Bitte ist am höflichsten?", optionen: ["Вы не могли́ бы помо́чь?", "Помоги́те!", "Помоги́!"], richtig: 0, erklaerung: "Вы не могли́ бы …? ist sehr höflich." },
        { typ: "mc", satz: "Помоги́те!", frage: "Was bedeutet das?", optionen: ["Helfen Sie! / Hilfe!", "Ich helfe!", "Hilf mir nicht!"], richtig: 0, erklaerung: "помо́чь → помоги́(те)." },
        { typ: "input", satz: "Вы не могли́ бы подожда́ть?", frage: "Übersetze ins Deutsche.", antworten: ["Könnten Sie warten", "Könnten Sie bitte warten", "Könnten Sie kurz warten", "Könnten Sie einen Moment warten"], erklaerung: "Sehr höfliche Bitte." },
        { typ: "reihenfolge", frage: "Bilde: „Sagen Sie bitte, wo ist die Post?“", teile: ["Скажи́те,", "пожа́луйста,", "где", "по́чта?"], erklaerung: "Höflicher Einstieg mit Скажи́те, пожа́луйста." }
      ]
    },
    {
      titel: "Welcher Aspekt? Bitte, Einladung, Verbot",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Situation", "Aspekt", "Beispiel"],
          zeilen: [
            ["einmalige Bitte", "perfektiv", "Позвони́ ма́ме! Купи́ хлеб!"],
            ["Einladung, Aufforderung zum Weitermachen", "imperfektiv", "Проходи́те! Сади́тесь! Бери́те!"],
            ["Verbot, Warnung (mit не)", "imperfektiv", "Не звони́ так по́здно! Не бо́йся!"]
          ]
        },
        {
          typ: "text",
          html: "<p>Für eine konkrete Bitte nimmt man meist <strong>perfektiv</strong> (Скажи́, Купи́, Позвони́). " +
            "Einladungen und freundliches Drängen sind <strong>imperfektiv</strong>, deshalb hörst du als Gast Проходи́те, Сади́тесь, Ку́шайте. " +
            "Mit <strong>не</strong> steht fast immer imperfektiv: Не покупа́й!, Не говори́!</p>"
        }
      ],
      merke: [
        "einmalige Bitte: perfektiv (Купи́ хлеб!).",
        "Einladung: imperfektiv (Сади́тесь!).",
        "не + imperfektiv (Не бо́йся!)."
      ],
      aufgaben: [
        { typ: "input", satz: "___ хлеб, пожа́луйста!", frage: "„Kauf bitte Brot!“ (einmal) Setze купи́ть oder покупа́ть als Imperativ (ты) ein.", antworten: ["Купи́"], erklaerung: "Einmalige Bitte: perfektiv, купи́." },
        { typ: "input", satz: "Не ___ ! Э́то до́рого.", frage: "„Kauf das nicht! Das ist teuer.“ Setze купи́ть oder покупа́ть als Imperativ (ты) ein.", antworten: ["покупа́й"], erklaerung: "Mit не: imperfektiv, покупа́й." },
        { typ: "mc", satz: "Не ___ , соба́ка не зла́я.", frage: "„Hab keine Angst, der Hund ist nicht böse.“ Was passt?", optionen: ["бо́йся", "бои́сь", "боя́ться"], richtig: 0, erklaerung: "боя́ться → бо́йся (они́ боя́тся, Stamm auf Vokal)." },
        { typ: "mc", frage: "Du bist Gastgeber und willst die Gäste zum Essen einladen. Was sagst du?", optionen: ["Бери́те, ку́шайте!", "Не бери́те!", "Не ешь!"], richtig: 0, erklaerung: "Einladung: imperfektiv." },
        { typ: "input", satz: "Позвони́ мне ве́чером!", frage: "Übersetze ins Deutsche.", antworten: ["Ruf mich am Abend an", "Ruf mich abends an", "Ruf mich heute Abend an"], erklaerung: "Einmalige Bitte: perfektiv." },
        { typ: "reihenfolge", frage: "Bilde: „Sag es Mama nicht!“", teile: ["Не", "говори́", "ма́ме!"], erklaerung: "не + imperfektiv." },
        { typ: "mc", frage: "Fehler finden: Welches Verbot ist falsch gebildet?", optionen: ["Не купи́!", "Не покупа́й!", "Не звони́!", "Не бо́йся!"], richtig: 0, erklaerung: "Verbote mit не stehen imperfektiv: Не покупа́й!" }
      ]
    },
    {
      titel: "Дава́й! Lass uns …",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Дава́й чита́ть!", "Lass uns lesen!"],
            ["Дава́й поду́маем.", "Lass uns nachdenken."],
            ["Дава́йте познако́мимся!", "Lasst uns uns kennenlernen!"],
            ["Дава́й! / Дава́йте!", "Los! / Na gut! / Tschüss (locker)"]
          ]
        },
        {
          typ: "text",
          html: "<p><strong>Дава́й</strong> (zu einer Person) oder <strong>дава́йте</strong> (zu mehreren oder gesiezt) + Verb heißt „lass uns …“. " +
            "Mit imperfektivem Infinitiv (Дава́й чита́ть) oder perfektiver мы-Form (Дава́й поду́маем). Allein heißt Дава́й! auch „Los!“ oder locker „Tschüss!“.</p>"
        }
      ],
      merke: [
        "Дава́й(те) + Verb = Lass(t) uns …",
        "Дава́й! = Los! / Tschüss! (locker)"
      ],
      aufgaben: [
        { typ: "mc", satz: "Дава́й чита́ть!", frage: "Was bedeutet das?", optionen: ["Lass uns lesen!", "Gib mir das Buch!", "Lies nicht!"], richtig: 0, erklaerung: "Дава́й + Verb = lass uns." },
        { typ: "mc", frage: "Du willst Natalja Iwanowna (Sie) vorschlagen, sich kennenzulernen. Was sagst du?", optionen: ["Дава́йте познако́мимся!", "Дава́й познако́мимся!", "Познако́мься!"], richtig: 0, erklaerung: "Gesiezt: дава́йте." },
        { typ: "input", satz: "Дава́й поду́маем.", frage: "Übersetze ins Deutsche.", antworten: ["Lass uns nachdenken", "Lass uns überlegen", "Denken wir nach", "Überlegen wir"], erklaerung: "Дава́й + perfektive мы-Form." },
        { typ: "reihenfolge", frage: "Bilde: „Lass uns Tee trinken!“", teile: ["Дава́й", "пить", "чай!"], erklaerung: "Дава́й + Infinitiv." }
      ]
    },
    {
      titel: "спра́шивать oder проси́ть?",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Wie im Deutschen gibt es zwei Verben: <strong>fragen</strong> und <strong>bitten</strong>. Anders ist der Satzbau: Die Person steht im Akkusativ, „um“ gibt es nicht. Wer jemanden bittet, etwas zu tun, hängt den Infinitiv an.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["", "fragen", "bitten"],
          zeilen: [
            ["Verbpaar", "спра́шивать / спроси́ть", "проси́ть / попроси́ть"],
            ["Formen", "спрошу́, спро́сишь", "прошу́, про́сишь"],
            ["Beispiel", "Спроси́ ма́му, где ключ. (Frag Mama, wo der Schlüssel ist.)", "Попроси́ ма́му помо́чь. (Bitte Mama zu helfen.)"]
          ]
        },
        {
          typ: "text",
          html: "<p>Statt Akkusativ geht beim Fragen auch у + Genitiv: Спроси́ у ма́мы. <strong>Я прошу́ вас …</strong> = Ich bitte Sie …</p>"
        }
      ],
      merke: [
        "спра́шивать / спроси́ть = fragen, проси́ть / попроси́ть = bitten.",
        "Person im Akkusativ: Спроси́ ма́му. Попроси́ бра́та помо́чь.",
        "Auch: Спроси́ у ма́мы."
      ],
      aufgaben: [
        { typ: "mc", frage: "„Bitte den Bruder, Brot zu kaufen.“", optionen: ["Попроси́ бра́та купи́ть хлеб.", "Спроси́ бра́та купи́ть хлеб.", "Попроси́ бра́ту купи́ть хлеб."], richtig: 0, erklaerung: "bitten = попроси́ть, Person im Akkusativ: бра́та." },
        { typ: "input", satz: "___ па́пу, где он.", frage: "„Frag Papa, wo er ist.“ (Imperativ, ты)", antworten: ["Спроси́"], erklaerung: "fragen = спроси́ть, Imperativ: спроси́." },
        { typ: "input", satz: "Я прошу́ вас помо́чь.", frage: "Übersetze ins Deutsche.", antworten: ["Ich bitte Sie zu helfen", "Ich bitte euch zu helfen", "Ich bitte Sie um Hilfe", "Ich bitte euch um Hilfe"], erklaerung: "проси́ть + Infinitiv = bitten, etwas zu tun." },
        { typ: "input", satz: "Она́ ча́сто ___ меня́ о рабо́те.", frage: "„Sie fragt mich oft nach der Arbeit.“ Setze спра́шивать ein.", antworten: ["спра́шивает"], erklaerung: "спра́шивать → она́ спра́шивает." }
      ]
    },
    {
      titel: "Пусть он позвони́т: soll er doch",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Für eine Aufforderung an eine dritte Person nimmt man <strong>пусть</strong> + Verb in der Gegenwart oder der vollendeten Zukunft. Deutsch: „Er soll …“ oder „Lass ihn …“. " +
            "Für „lass uns“ (wir) bleibt дава́й.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Пусть он позвони́т.", "Er soll anrufen. / Lass ihn anrufen."],
            ["Пусть ма́ма отдыха́ет.", "Mama soll sich ausruhen."],
            ["Пусть де́ти игра́ют.", "Lass die Kinder spielen."],
            ["Пусть всё бу́дет хорошо́!", "Möge alles gut werden! (Wunsch, Trinkspruch)"]
          ]
        }
      ],
      merke: [
        "пусть + Verb (er, sie, sie Mz) = er soll …, lass ihn …: Пусть он позвони́т.",
        "Пусть всё бу́дет хорошо́! = Möge alles gut werden!",
        "Lass uns … = Дава́й(те) …"
      ],
      aufgaben: [
        { typ: "input", satz: "Пусть он позвони́т.", frage: "Übersetze ins Deutsche.", antworten: ["Er soll anrufen", "Lass ihn anrufen", "Soll er anrufen", "Er soll mich anrufen"], erklaerung: "пусть = er soll, lass ihn." },
        { typ: "input", frage: "„Mama soll sich ausruhen.“ (отдыха́ть) Schreib es auf Russisch.", antworten: ["Пусть ма́ма отдыха́ет"], erklaerung: "пусть + Gegenwartsform." },
        { typ: "mc", frage: "Welcher Satz heißt „Er soll gehen.“?", optionen: ["Пусть он идёт.", "Дава́й пойдём.", "Иди́!"], richtig: 0, erklaerung: "Dritte Person: пусть. Дава́й пойдём = Lass uns gehen. Иди́! = Geh!" },
        { typ: "input", satz: "Пусть всё бу́дет хорошо́!", frage: "Übersetze ins Deutsche.", antworten: ["Möge alles gut werden", "Möge alles gut sein", "Alles soll gut werden", "Hoffentlich wird alles gut", "Möge alles gut gehen"], erklaerung: "Ein häufiger Wunsch, auch als Trinkspruch." }
      ]
    }
  ],
  details: {
    impformen: {
      titel: "Häufige Imperative",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["ты", "вы", "Deutsch"],
          zeilen: [
            ["скажи́", "скажи́<b>те</b>", "sag / sagen Sie"],
            ["подожди́", "подожди́<b>те</b>", "warte / warten Sie"],
            ["извини́", "извини́<b>те</b>", "entschuldige / entschuldigen Sie"],
            ["помоги́", "помоги́<b>те</b>", "hilf / helfen Sie"],
            ["позвони́", "позвони́<b>те</b>", "ruf an / rufen Sie an"],
            ["сади́сь", "сади́<b>те</b>сь", "setz dich / setzen Sie sich"],
            ["возьми́", "возьми́<b>те</b>", "nimm / nehmen Sie"],
            ["иди́", "иди́<b>те</b>", "geh / gehen Sie"]
          ]
        }
      ],
      merke: ["Diese Formen hörst du jeden Tag: lerne sie als fertige Wörter."]
    }
  },
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Welche Reihe enthält nur Imperative?", optionen: ["чита́й, говори́, пиши́", "чита́ю, говорю́, пишу́", "чита́л, говори́л, писа́л"], richtig: 0, erklaerung: "Imperative enden auf -й, -и oder -ь." },
      { typ: "input", satz: "Извини́те, вы не могли́ бы говори́ть ме́дленно?", frage: "Übersetze ins Deutsche.", antworten: ["Entschuldigung, könnten Sie langsam sprechen", "Entschuldigen Sie, könnten Sie langsam sprechen", "Entschuldigung, könnten Sie langsamer sprechen", "Entschuldigen Sie, könnten Sie langsamer sprechen"], erklaerung: "Sehr höfliche Bitte." }
    ]
  },
  wiederholung: [
    { lektion: "26", typ: "mc", satz: "Он на́чал ___ .", frage: "„Er fing an zu schreiben.“ Was passt?", optionen: ["писа́ть", "написа́ть"], richtig: 0, erklaerung: "Nach начина́ть: imperfektiv." },
    { lektion: "25", typ: "mc", wort: "говори́ть", frage: "Welches Verb ist der perfektive Partner (sagen)?", optionen: ["сказа́ть", "поговори́ть", "сговори́ть"], richtig: 0, erklaerung: "говори́ть / сказа́ть – ein ganz anderes Wort." },
    { lektion: "24", typ: "mc", satz: "Ты бу́дешь чай?", frage: "Was fragt die Gastgeberin?", optionen: ["Möchtest du Tee?", "Hast du Tee getrunken?", "Kochst du Tee?"], richtig: 0, erklaerung: "Feste Wendung am Tisch." },
    { lektion: "D5", typ: "mc", satz: "Угоща́йтесь!", frage: "Was bedeutet das?", optionen: ["Greift zu!", "Kommt herein!", "Auf Wiedersehen!"], richtig: 0, erklaerung: "Угоща́йтесь = bedient euch." }
  ]
});
