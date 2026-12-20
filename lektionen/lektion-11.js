// Lektion 11: Präpositiv (в/на, где?, о). Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 13 (в, на, о, про, страна́, магази́н, ры́нок, дере́вня, Герма́ния, Росси́я, Узбекиста́н, Ташке́нт,
// университе́т, центр, музе́й, учени́к …) und früher.
// Neu als feste Wendung eingeführt: о чём, о ком.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "11",
  einleitung:
    "<p>Das ist dein <strong>erster neuer Fall</strong> (nach dem Nominativ). Der Präpositiv (6. Fall) heißt so, weil er immer nach einer Präposition steht. " +
    "Du brauchst ihn für zwei sehr häufige Dinge: sagen, <strong>wo</strong> etwas ist (в Москве́, на рабо́те), und sagen, <strong>worüber</strong> man spricht (о ма́ме).</p>" +
    "<p>Die gute Nachricht: Fast immer ist die Endung einfach <strong>-е</strong>.</p>",
  abschnitte: [
    {
      titel: "Die Endung -е",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Auf die Frage <strong>Где?</strong> (Wo?) antwortest du mit в oder на und dem Präpositiv. Die Regel: Endung weg (falls Vokal), dann <strong>-е</strong> anhängen.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Grundform", "Präpositiv", "Regel"],
          zeilen: [
            ["магази́н", "в магази́н<b>е</b>", "Konsonant + е"],
            ["Ташке́нт", "в Ташке́нт<b>е</b>", "Konsonant + е"],
            ["го́род", "в го́род<b>е</b>", "Konsonant + е"],
            ["музе́й", "в музе́<b>е</b>", "й → е"],
            ["шко́ла", "в шко́л<b>е</b>", "а → е"],
            ["Москва́", "в Москв<b>е́</b>", "а → е"],
            ["дере́вня", "в дере́вн<b>е</b>", "я → е"],
            ["окно́", "на окн<b>е́</b>", "о → е"]
          ]
        },
        {
          typ: "text",
          html: "<p>Die Betonung bleibt meist, wo sie war. Ausnahmen wie стол → на столе́ lernst du nebenbei.</p>"
        }
      ],
      merke: [
        "Где? – в/на + Präpositiv.",
        "Fast immer -е: в магази́не, в шко́ле, в дере́вне, на окне́.",
        "-й und -а/-я fallen weg: музе́й → в музе́е, шко́ла → в шко́ле."
      ],
      aufgaben: [
        { typ: "input", wort: "магази́н", frage: "Wie heißt „im Geschäft“? Schreib в und die Form.", antworten: ["в магази́не", "магази́не"], erklaerung: "Konsonant + е: в магази́не." },
        { typ: "input", wort: "Москва́", frage: "Wie heißt „in Moskau“? Schreib в und die Form.", antworten: ["в Москве́", "Москве́"], erklaerung: "а → е: в Москве́." },
        { typ: "raster", frage: "Wo? Schreib в und den Präpositiv.", kopf: ["Grundform", "wo?"], zeilen: [["дере́вня", ["в дере́вне", "дере́вне"]], ["шко́ла", ["в шко́ле", "шко́ле"]], ["го́род", ["в го́роде", "го́роде"]], ["кварти́ра", ["в кварти́ре", "кварти́ре"]]], erklaerung: "Konsonant + е, -а/-я fallen weg und werden zu е: в дере́вне, в шко́ле, в го́роде, в кварти́ре." },
        { typ: "mc", wort: "музе́й", frage: "Wie heißt „im Museum“?", optionen: ["в музе́е", "в музе́йе", "в музе́й", "в музе́и"], richtig: 0, erklaerung: "й fällt weg, dann е: в музе́е." },
        { typ: "input", wort: "Ташке́нт", frage: "Wie heißt „in Taschkent“? Schreib в und die Form.", antworten: ["в Ташке́нте", "Ташке́нте"], erklaerung: "Konsonant + е: в Ташке́нте." },
        { typ: "reihenfolge", frage: "Bilde „in der Wohnung“ aus Stamm und Endung.", teile: ["в", "кварти́р", "е"], erklaerung: "кварти́ра → а weg, е dran: в кварти́ре." },
        { typ: "reihenfolge", frage: "Bilde: „Ich wohne in der Stadt.“", teile: ["Я", "живу́", "в", "го́роде."], erklaerung: "го́род + е = в го́роде." },
        { typ: "input", satz: "Я живу́ в дере́вне.", frage: "Übersetze ins Deutsche.", antworten: ["Ich wohne im Dorf", "Ich lebe im Dorf", "Ich wohne in einem Dorf", "Ich lebe in einem Dorf", "Ich wohne auf dem Dorf", "Ich lebe auf dem Land", "Ich wohne auf dem Land"], erklaerung: "в дере́вне = im Dorf." },
        { typ: "mc", frage: "Fehler finden: Welche Form ist falsch?", optionen: ["в Москва́", "в Москве́", "в шко́ле", "в магази́не"], richtig: 0, erklaerung: "Nach в (wo?) steht der Präpositiv: в Москве́." }
      ]
    },
    {
      titel: "Wörter auf -ия und -ь",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Zwei Gruppen bekommen statt -е die Endung <strong>-и</strong>:</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Grundform", "Präpositiv", "Regel"],
          zeilen: [
            ["Росси́я", "в Росси́<b>и</b>", "-ия → -ии"],
            ["Герма́ния", "в Герма́ни<b>и</b>", "-ия → -ии"],
            ["исто́рия", "об исто́ри<b>и</b>", "-ия → -ии"],
            ["жизнь", "о жи́зн<b>и</b>", "weiblich auf -ь → -и"],
            ["дверь", "на двер<b>и́</b>", "weiblich auf -ь → -и"]
          ]
        },
        {
          typ: "text",
          html: "<p>Die männlichen Ländernamen sind regelmäßig: Узбекиста́н → в Узбекиста́не.</p>"
        }
      ],
      merke: [
        "-ия → -ии: в Росси́и, в Герма́нии.",
        "weiblich auf -ь → -и: о жи́зни.",
        "Узбекиста́н → в Узбекиста́не (regelmäßig)."
      ],
      aufgaben: [
        { typ: "input", wort: "Герма́ния", frage: "Wie heißt „in Deutschland“? Schreib в und die Form.", antworten: ["в Герма́нии", "Герма́нии"], erklaerung: "-ия → -ии: в Герма́нии." },
        { typ: "mc", wort: "Росси́я", frage: "Wie heißt „in Russland“?", optionen: ["в Росси́и", "в Росси́е", "в Росси́я", "в Росси́ю"], richtig: 0, erklaerung: "-ия → -ии: в Росси́и." },
        { typ: "input", wort: "Узбекиста́н", frage: "Wie heißt „in Usbekistan“? Schreib в und die Form.", antworten: ["в Узбекиста́не", "Узбекиста́не"], erklaerung: "Männlich auf Konsonant, also regelmäßig + е." },
        { typ: "input", wort: "жизнь", frage: "Wie heißt „über das Leben“? Schreib о und die Form.", antworten: ["о жи́зни", "жи́зни"], erklaerung: "weiblich auf -ь → -и: о жи́зни." },
        { typ: "input", satz: "Моя́ семья́ живёт в Узбекиста́не.", frage: "Übersetze ins Deutsche.", antworten: ["Meine Familie wohnt in Usbekistan", "Meine Familie lebt in Usbekistan"], erklaerung: "в Узбекиста́не = in Usbekistan." },
        { typ: "reihenfolge", frage: "Bilde: „Wir wohnen in Deutschland.“", teile: ["Мы", "живём", "в", "Герма́нии."], erklaerung: "Герма́ния → в Герма́нии." },
        { typ: "mc", frage: "Fehler finden: Welche Ländernamen-Form ist falsch?", optionen: ["в Герма́ние", "в Герма́нии", "в Росси́и", "в Узбекиста́не"], richtig: 0, erklaerung: "-ия → -ии: в Герма́нии." }
      ]
    },
    {
      titel: "в oder на?",
      erklaerung: [
        {
          typ: "text",
          html: "<p><strong>в</strong> heißt „in“, <strong>на</strong> heißt „auf“. Für Orte gilt meist: geschlossene Räume, Städte und Länder mit в. " +
            "Offene Flächen, Veranstaltungen und einige feste Wörter mit на. Die на-Wörter lernt man am besten als Liste.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["в (in)", "на (auf, bei)"],
          zeilen: [
            ["в до́м<b>е</b> (im Haus)", "на стол<b>е́</b> (auf dem Tisch)"],
            ["в кварти́р<b>е</b> (in der Wohnung)", "на у́лиц<b>е</b> (auf der Straße, draußen)"],
            ["в шко́л<b>е</b> (in der Schule)", "на рабо́т<b>е</b> (bei der Arbeit)"],
            ["в магази́н<b>е</b> (im Geschäft)", "на ры́нк<b>е</b> (auf dem Markt)"],
            ["в университе́т<b>е</b> (an der Uni)", "на ку́хн<b>е</b> (in der Küche)"],
            ["в це́нтр<b>е</b> (im Zentrum)", "на окн<b>е́</b> (auf dem Fenster(brett))"]
          ]
        },
        {
          typ: "text",
          html: "<p>Achtung: ры́нок verliert im Präpositiv das о: на ры́нке. Und „in der Küche“ heißt auf Russisch на ку́хне, nicht в.</p>"
        }
      ],
      merke: [
        "в = in (Räume, Städte, Länder): в шко́ле, в Ташке́нте.",
        "на = auf, und fest: на рабо́те, на у́лице, на ры́нке, на ку́хне.",
        "ры́нок → на ры́нке (о fällt weg)."
      ],
      links: [{ typ: "detail", ziel: "vna", text: "Ausführlich erklärt: mehr в- und на-Wörter" }],
      aufgaben: [
        { typ: "input", satz: "Па́па ___ рабо́те.", frage: "„Papa ist bei der Arbeit.“ Schreib в oder на.", antworten: ["на"], erklaerung: "Fest: на рабо́те." },
        { typ: "mc", satz: "Ма́ма ___ ку́хне.", frage: "„Mama ist in der Küche.“ Was passt?", optionen: ["на", "в"], richtig: 0, erklaerung: "Fest: на ку́хне." },
        { typ: "input", satz: "Де́ти ___ шко́ле.", frage: "„Die Kinder sind in der Schule.“ Schreib в oder на.", antworten: ["в"], erklaerung: "Geschlossener Raum: в шко́ле." },
        { typ: "luecken", frage: "„Oma ist auf dem Markt, und Papa ist im Geschäft.“ Schreib в oder на.", text: "Ба́бушка {1} ры́нке, а па́па {2} магази́не.", luecken: [["на"], ["в"]], erklaerung: "Fest: на ры́нке. Geschlossener Raum: в магази́не." },
        { typ: "input", wort: "ры́нок", frage: "Wie heißt „auf dem Markt“? Schreib на und die Form.", antworten: ["на ры́нке", "ры́нке"], erklaerung: "Das о fällt weg: ры́нок → на ры́нке." },
        { typ: "mc", satz: "Кни́га ___ столе́.", frage: "„Das Buch liegt auf dem Tisch.“ Was passt?", optionen: ["на", "в"], richtig: 0, erklaerung: "auf = на: на столе́." },
        { typ: "input", satz: "Где па́па? – Он на рабо́те.", frage: "Übersetze die Antwort ins Deutsche.", antworten: ["Er ist bei der Arbeit", "Er ist auf der Arbeit", "Er ist arbeiten", "Er ist in der Arbeit"], erklaerung: "на рабо́те = bei der Arbeit." },
        { typ: "input", satz: "Де́ти игра́ют на у́лице.", frage: "Übersetze ins Deutsche.", antworten: ["Die Kinder spielen draußen", "Die Kinder spielen auf der Straße", "Kinder spielen draußen", "Kinder spielen auf der Straße", "Die Kinder spielen auf der Strasse"], erklaerung: "на у́лице = draußen, auf der Straße." },
        { typ: "reihenfolge", frage: "Bilde: „Mama kocht in der Küche.“", teile: ["Ма́ма", "гото́вит", "на", "ку́хне."], erklaerung: "на ку́хне." },
        { typ: "mc", frage: "Fehler finden: Was ist falsch?", optionen: ["в рабо́те", "на рабо́те", "в шко́ле", "на у́лице"], richtig: 0, erklaerung: "Fest: на рабо́те." }
      ]
    },
    {
      titel: "о: sprechen und denken über",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Nach <strong>о</strong> (über) steht ebenfalls der Präpositiv. Vor einem Vokal wird о zu <strong>об</strong>: об исто́рии, об Узбекиста́не.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Я ду́маю о рабо́те.", "Ich denke an die Arbeit."],
            ["Мы говори́м о ма́ме.", "Wir sprechen über Mama."],
            ["Он расска́зывает об Узбекиста́не.", "Er erzählt von Usbekistan."],
            ["О чём ты ду́маешь?", "Woran denkst du?"],
            ["О ком вы говори́те?", "Über wen sprecht ihr?"]
          ]
        },
        {
          typ: "text",
          html: "<p><strong>о чём</strong> (worüber) und <strong>о ком</strong> (über wen) sind die Präpositiv-Formen von что und кто. Lerne sie als feste Fragen.</p>"
        }
      ],
      merke: [
        "о + Präpositiv: о ма́ме, о рабо́те. Vor Vokal об: об исто́рии.",
        "О чём …? = Worüber …? О ком …? = Über wen …?",
        "ду́мать о = denken an, говори́ть о = sprechen über."
      ],
      aufgaben: [
        { typ: "mc", satz: "Я ду́маю ___ рабо́те.", frage: "„Ich denke an die Arbeit.“ Was passt?", optionen: ["о", "об", "на"], richtig: 0, erklaerung: "ду́мать о + Präpositiv." },
        { typ: "input", satz: "Он расска́зывает ___ Узбекиста́не.", frage: "„Er erzählt von Usbekistan.“ Schreib о oder об.", antworten: ["об"], erklaerung: "Vor einem Vokal (у) wird о zu об." },
        { typ: "input", satz: "Мы говори́м о ___ .", frage: "„Wir sprechen über Mama.“ Schreib die Form von ма́ма.", antworten: ["ма́ме"], erklaerung: "о + Präpositiv, а → е: о ма́ме." },
        { typ: "mc", satz: "___ ты ду́маешь? – О рабо́те.", frage: "Welche Frage passt?", optionen: ["О чём", "О ком", "Где", "Что"], richtig: 0, erklaerung: "Antwort ist eine Sache: о чём = worüber." },
        { typ: "mc", satz: "___ вы говори́те? – О сестре́.", frage: "Welche Frage passt?", optionen: ["О ком", "О чём", "Кто"], richtig: 0, erklaerung: "Antwort ist eine Person: о ком = über wen." },
        { typ: "input", satz: "О чём ты ду́маешь?", frage: "Übersetze ins Deutsche.", antworten: ["Woran denkst du", "Worüber denkst du nach", "An was denkst du", "Worüber denkst du"], erklaerung: "о чём = woran, worüber." },
        { typ: "input", satz: "Мы говори́м о ма́ме.", frage: "Übersetze ins Deutsche.", antworten: ["Wir sprechen über Mama", "Wir reden über Mama", "Wir sprechen von Mama", "Wir reden von Mama", "Wir sprechen über die Mama", "Wir reden über die Mama"], erklaerung: "о + Präpositiv = über." },
        { typ: "reihenfolge", frage: "Bilde: „Oma erzählt von Taschkent.“", teile: ["Ба́бушка", "расска́зывает", "о", "Ташке́нте."], erklaerung: "о Ташке́нте (Konsonant т, kein Vokal, also о)." }
      ]
    },
    {
      titel: "Wörter, die sich nie ändern: в кафе́, в метро́",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Einige Fremdwörter auf -о, -е, -и, -у bekommen <strong>nie eine Endung</strong>, in keinem Fall: кафе́, кино́, метро́, такси́, ра́дио, меню́, ко́фе.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Wort", "Geschlecht", "Beispiel"],
          zeilen: [
            ["кафе́", "sächlich", "в кафе́ (im Café)"],
            ["кино́", "sächlich", "в кино́ (im Kino)"],
            ["метро́", "sächlich", "в метро́ (in der U-Bahn)"],
            ["такси́", "sächlich", "в такси́ (im Taxi)"],
            ["ко́фе", "<b>männlich</b>", "Э́то мой ко́фе."]
          ]
        },
        {
          typ: "text",
          html: "<p>ко́фе ist männlich, obwohl es auf -е endet: <strong>мой ко́фе</strong>. Im Alltag hört man auch sächlich, richtig ist männlich.</p>"
        }
      ],
      merke: [
        "кафе́, кино́, метро́, такси́, ко́фе ändern sich nie: в кафе́, в кино́.",
        "ко́фе ist männlich: мой ко́фе."
      ],
      aufgaben: [
        { typ: "input", satz: "Мы в ___ .", frage: "„Wir sind im Kino.“ Setze кино́ ein.", antworten: ["кино́"], erklaerung: "кино́ ändert sich nicht: в кино́." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz ist falsch?", optionen: ["Я в кафе́е.", "Я в кафе́.", "Он в метро́."], richtig: 0, erklaerung: "кафе́ bekommt keine Endung: в кафе́." },
        { typ: "input", satz: "Где ты? – В такси́.", frage: "Übersetze ins Deutsche.", antworten: ["Wo bist du? Im Taxi", "Wo bist du? – Im Taxi"], erklaerung: "такси́ bleibt gleich." },
        { typ: "input", frage: "„Das ist mein Kaffee.“ Schreib es auf Russisch.", antworten: ["Э́то мой ко́фе"], erklaerung: "ко́фе ist männlich: мой." },
        { typ: "luecken", frage: "„Ich arbeite im Café, und mein Bruder im Kino.“", text: "Я рабо́таю в {1}, а мой брат в {2}.", luecken: [["кафе́"], ["кино́"]], erklaerung: "Beide Wörter bleiben unverändert." }
      ]
    },
    {
      titel: "в саду́, в лесу́: Präpositiv auf -у́",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Einige kurze männliche Wörter haben nach <strong>в</strong> und <strong>на</strong> (wo?) die Endung <strong>-у́</strong> statt -е. Sie ist immer betont. Nach <strong>о</strong> steht die normale Endung -е.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Wort", "wo?", "nach о"],
          zeilen: [
            ["сад (Garten)", "в сад<b>у́</b>", "о са́де"],
            ["лес (Wald)", "в лес<b>у́</b>", "о ле́се"],
            ["пол (Fußboden)", "на пол<b>у́</b>", "о по́ле"],
            ["шкаф (Schrank)", "в шкаф<b>у́</b>", "о шка́фе"],
            ["аэропо́рт (Flughafen)", "в аэропорт<b>у́</b>", "об аэропо́рте"],
            ["год (Jahr)", "в год<b>у́</b>", "о го́де"]
          ]
        }
      ],
      merke: [
        "Einige kurze männliche Wörter: в / на + -у́ (betont): в саду́, в лесу́, на полу́, в шкафу́, в аэропорту́.",
        "Nach о normal: о са́де, о ле́се.",
        "Diese Wörter einzeln mitlernen."
      ],
      aufgaben: [
        { typ: "input", satz: "Де́ти игра́ют в ___ .", frage: "„Die Kinder spielen im Garten.“ Setze сад ein.", antworten: ["саду́"], erklaerung: "сад hat nach в die Endung -у́: в саду́." },
        { typ: "input", satz: "Ключ на ___ .", frage: "„Der Schlüssel ist auf dem Boden.“ Setze пол ein.", antworten: ["полу́"], erklaerung: "на полу́, betont auf -у́." },
        { typ: "input", satz: "Мы ждём в ___ .", frage: "„Wir warten am Flughafen.“ Setze аэропо́рт ein.", antworten: ["аэропорту́"], erklaerung: "в аэропорту́: Endung -у́." },
        { typ: "mc", wort: "лес", frage: "Fehler finden: Welcher Satz ist falsch?", optionen: ["Мы гуля́ем в ле́се.", "Мы гуля́ем в лесу́.", "Мы говори́м о ле́се."], richtig: 0, erklaerung: "wo? в лесу́. Nur nach о heißt es о ле́се." },
        { typ: "input", satz: "Он ду́мает о ___ .", frage: "„Er denkt an den Garten.“ Setze сад ein (nach о).", antworten: ["са́де"], erklaerung: "Nach о die normale Endung: о са́де." }
      ]
    }
  ],
  details: {
    vna: {
      titel: "Mehr в- und на-Wörter",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["mit в", "mit на"],
          zeilen: [
            ["в стране́ (im Land)", "на у́лице (draußen)"],
            ["в библиоте́ке (in der Bibliothek)", "на рабо́те (bei der Arbeit)"],
            ["в музе́е (im Museum)", "на ры́нке (auf dem Markt)"],
            ["в ко́мнате (im Zimmer)", "на ку́хне (in der Küche)"],
            ["в маши́не (im Auto)", "на столе́ (auf dem Tisch)"]
          ]
        },
        {
          typ: "text",
          html: "<p>Eine kleine Gruppe männlicher Wörter hat nach в/на die betonte Endung <strong>-у́</strong> statt -е, zum Beispiel <strong>в саду́</strong> (im Garten). " +
            "Die kommen selten vor und werden einzeln gelernt.</p>" +
            "<p>Neben о gibt es <strong>про</strong> (über). про steht aber mit dem Akkusativ und ist eher umgangssprachlich: про ма́му. Mehr dazu in Lektion 12.</p>"
        }
      ],
      merke: [
        "на-Wörter als Liste lernen: на рабо́те, на у́лице, на ры́нке, на ку́хне.",
        "Selten: в саду́ (-у́ statt -е)."
      ]
    }
  },
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Welche Reihe ist richtig?", optionen: ["в Ташке́нте, в Росси́и, на рабо́те", "в Ташке́нт, в Росси́е, в рабо́те", "на Ташке́нте, в Росси́я, на рабо́ту"], richtig: 0, erklaerung: "Konsonant + е, -ия → -ии, fest на рабо́те." },
      { typ: "input", satz: "Где ты живёшь? – Я живу́ в Герма́нии.", frage: "Übersetze die Antwort ins Deutsche.", antworten: ["Ich wohne in Deutschland", "Ich lebe in Deutschland"], erklaerung: "в Герма́нии = in Deutschland." },
      { typ: "mc", satz: "Мой брат у́чится в университе́те.", frage: "Wo ist der Bruder?", optionen: ["an der Universität", "im Museum", "im Geschäft"], richtig: 0, erklaerung: "в университе́те = an der Uni. у́чится = studiert (учи́ться, Lektion 8)." }
    ]
  },
  wiederholung: [
    { lektion: "10", typ: "mc", satz: "Я рабо́таю, ___ брат отдыха́ет.", frage: "Was passt?", optionen: ["а", "но", "и́ли"], richtig: 0, erklaerung: "Zwei Personen werden gegenübergestellt: а." },
    { lektion: "10", typ: "mc", satz: "Я не сплю, ___ рабо́таю.", frage: "„Ich schlafe nicht, weil ich arbeite.“ Was passt?", optionen: ["потому́ что", "поэ́тому", "но"], richtig: 0, erklaerung: "Grund: потому́ что = weil." },
    { lektion: "9", typ: "mc", satz: "Никто́ ___ зна́ет.", frage: "„Niemand weiß es.“ Was fehlt?", optionen: ["не", "нет", "ни", "nichts, der Satz ist fertig"], richtig: 0, erklaerung: "Doppelte Verneinung: никто́ + не." },
    { lektion: "6", typ: "mc", satz: "___ де́душка", frage: "„unser Opa“: Was passt?", optionen: ["наш", "на́ша", "на́ше", "на́ши"], richtig: 0, erklaerung: "де́душка ist männlich, auch wenn es auf -а endet: наш." }
  ]
});
