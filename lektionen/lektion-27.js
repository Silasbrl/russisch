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
            ["чита́-ют", "auf Vokal → -й", "чита́й", "чита́йте"],
            ["говор-я́т", "Konsonant, я-Form говорю́ endbetont → -и", "говори́", "говори́те"],
            ["пи́ш-ут", "Konsonant, я-Form пишу́ endbetont → -и", "пиши́", "пиши́те"],
            ["смо́тр-ят", "Konsonant, я-Form смотрю́ endbetont → -и", "смотри́", "смотри́те"],
            ["гото́в-ят", "Konsonant, я-Form гото́влю stammbetont → -ь", "гото́вь", "гото́вьте"]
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
            ["дава́ть", "дава́й", "дава́йте"],
            ["есть", "ешь", "е́шьте"],
            ["пить", "пей", "пе́йте"],
            ["дать (perf.)", "дай", "да́йте"]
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
        { typ: "mc", wort: "чита́ть", frage: "Wie lautet der Imperativ für ты?", optionen: ["чита́й", "чита́и", "чить", "чита́йте"], richtig: 0, erklaerung: "Stamm auf Vokal: + й." },
        { typ: "mc", wort: "говори́ть", frage: "Wie lautet der Imperativ für ты?", optionen: ["говори́", "говоря́й", "говорь", "говори́й"], richtig: 0, erklaerung: "Stamm auf Konsonant, я-Form говорю́ endbetont: + и." },
        { typ: "mc", wort: "писа́ть", frage: "Wie lautet der Imperativ für ты?", optionen: ["пиши́", "писа́й", "пиш", "писа́"], richtig: 0, erklaerung: "они́ пи́шут → пиш- + и." },
        { typ: "mc", wort: "слу́шать", frage: "Wie lautet der Imperativ für вы?", optionen: ["слу́шайте", "слу́шите", "слу́шаете", "слу́шай"], richtig: 0, erklaerung: "слу́шай + те." },
        { typ: "mc", wort: "пить", frage: "Wie lautet der Imperativ für ты?", optionen: ["пей", "пи", "пьй", "пи́те"], richtig: 0, erklaerung: "Unregelmäßig: пей." },
        { typ: "mc", wort: "гото́вить", frage: "Wie lautet der Imperativ für ты?", optionen: ["гото́вь", "гото́ви", "гото́вай", "гото́вьте"], richtig: 0, erklaerung: "я-Form гото́влю ist stammbetont: -ь." },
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
        { typ: "mc", satz: "___ хлеб, пожа́луйста!", frage: "„Kauf bitte Brot!“ (einmal) Was passt?", optionen: ["Купи́", "Покупа́й"], richtig: 0, erklaerung: "Einmalige Bitte: perfektiv." },
        { typ: "mc", satz: "Не ___ ! Э́то до́рого.", frage: "„Kauf das nicht! Das ist teuer.“ Was passt?", optionen: ["покупа́й", "купи́"], richtig: 0, erklaerung: "Mit не: imperfektiv." },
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
            ["скажи́", "скажи́те", "sag / sagen Sie"],
            ["подожди́", "подожди́те", "warte / warten Sie"],
            ["извини́", "извини́те", "entschuldige / entschuldigen Sie"],
            ["помоги́", "помоги́те", "hilf / helfen Sie"],
            ["позвони́", "позвони́те", "ruf an / rufen Sie an"],
            ["сади́сь", "сади́тесь", "setz dich / setzen Sie sich"],
            ["возьми́", "возьми́те", "nimm / nehmen Sie"],
            ["иди́", "иди́те", "geh / gehen Sie"]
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
