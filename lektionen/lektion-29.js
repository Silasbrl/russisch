// Lektion 29: Adjektive II, Komparativ. Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 36 (бо́льше, лу́чше, немно́го, моро́з, да́ча, кафе́, хо́лод, чуть, о́чередь, райо́н …) und früher.
// Neu eingeführt: Adjektivendungen in den Fällen (Einzahl), Komparativ auf -ее, чем, unregelmäßige Formen, са́мый, гора́здо.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "29",
  einleitung:
    "<p>Bisher standen Adjektive fast nur in der Grundform: но́вый дом. Jetzt bekommen sie auch in den anderen Fällen ihre Endung: в <em>но́вом</em> до́ме. " +
    "Danach lernst du <strong>vergleichen</strong>: größer, besser, am schönsten. Das brauchst du ständig: „Taschkent ist wärmer als Berlin.“</p>",
  abschnitte: [
    {
      titel: "Adjektive in den Fällen",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Fall", "männlich/sächlich", "weiblich"],
          zeilen: [
            ["Nominativ", "но́в<b>ый</b> дом, но́в<b>ое</b> окно́", "но́в<b>ая</b> маши́на"],
            ["Genitiv", "но́в<b>ого</b> до́ма", "но́в<b>ой</b> маши́ны"],
            ["Dativ", "но́в<b>ому</b> до́му", "но́в<b>ой</b> маши́не"],
            ["Akkusativ", "но́в<b>ый</b> дом / но́в<b>ого</b> бра́та", "но́в<b>ую</b> маши́ну"],
            ["Instrumental", "но́в<b>ым</b> до́мом", "но́в<b>ой</b> маши́ной"],
            ["Präpositiv", "о но́в<b>ом</b> до́ме", "о но́в<b>ой</b> маши́не"]
          ]
        },
        {
          typ: "text",
          html: "<p>Merke dir die Endungen als Echo des Nomens: до́ма → -ого, до́му → -ому, до́мом → -ым, до́ме → -ом. " +
            "Weiblich ist es noch einfacher: fast überall <strong>-ой</strong>, nur im Akkusativ <strong>-ую</strong>. " +
            "Achtung Aussprache: -ого spricht man <strong>-awa</strong> (но́вого = „nowawa“), wie bei его́.</p>"
        }
      ],
      merke: [
        "männlich: -ого, -ому, -ым, -ом.",
        "weiblich: -ой überall, Akkusativ -ую.",
        "-ого spricht man „-awa“."
      ],
      links: [{ typ: "detail", ziel: "adjpl", text: "Ausführlich erklärt: Adjektive in der Mehrzahl" }],
      aufgaben: [
        { typ: "input", satz: "Мы живём в ___ до́ме.", frage: "„Wir wohnen in einem neuen Haus.“ Schreibe но́вый in der richtigen Form.", antworten: ["но́вом"], erklaerung: "Präpositiv männlich: -ом (wie до́ме → но́вом)." },
        { typ: "input", satz: "Я ви́жу ___ маши́ну.", frage: "„Ich sehe ein neues Auto.“ Schreibe но́вый in der richtigen Form.", antworten: ["но́вую"], erklaerung: "Akkusativ weiblich: -ую (маши́ну → но́вую)." },
        { typ: "raster", frage: "Ergänze die Adjektivendungen von но́вый.", kopf: ["Fall", "+ дом (männlich)", "+ маши́на (weiblich)"], zeilen: [["Genitiv", ["но́вого"], ["но́вой"]], ["Dativ", ["но́вому"], "но́вой"], ["Instrumental", ["но́вым"], ["но́вой"]]], erklaerung: "männlich: -ого, -ому, -ым. weiblich: fast überall -ой." },
        { typ: "input", satz: "Я живу́ со ___ бра́том.", frage: "„Ich wohne mit dem älteren Bruder.“ Schreibe ста́рший in der richtigen Form.", antworten: ["ста́ршим"], erklaerung: "Instrumental: -им (nach ш steht и statt ы). Vor ст wird с zu со." },
        { typ: "input", satz: "Мы говори́м о ___ де́вушке.", frage: "„Wir sprechen über ein nettes Mädchen.“ Schreibe ми́лый in der richtigen Form.", antworten: ["ми́лой"], erklaerung: "Präpositiv weiblich: -ой." },
        { typ: "input", satz: "Мы бы́ли в краси́вом кафе́.", frage: "Übersetze ins Deutsche.", antworten: ["Wir waren in einem schönen Café", "Wir waren in einem hübschen Café", "Wir waren im schönen Café"], erklaerung: "в + Präpositiv: краси́вом." },
        { typ: "reihenfolge", frage: "Bilde: „Ich helfe dem kleinen Bruder.“", teile: ["Я", "помога́ю", "мла́дшему", "бра́ту."], erklaerung: "Dativ: -ему/-ому, hier мла́дшему (nach ш: е)." },
        { typ: "mc", frage: "Fehler finden: Welche Adjektivform passt nicht zum Nomen?", optionen: ["в но́вой до́ме", "в но́вом до́ме", "в но́вой маши́не", "но́вую маши́ну"], richtig: 0, erklaerung: "дом ist männlich: в но́вом до́ме." }
      ]
    },
    {
      titel: "Vergleichen: тепле́е, чем …",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Grundform", "Komparativ", "Beispiel"],
          zeilen: [
            ["тёплый", "тепл<b>е́е</b>", "В Ташке́нте тепле́е, чем в Берли́не."],
            ["холо́дный", "холодн<b>е́е</b>", "Зимо́й холодне́е."],
            ["интере́сный", "интере́сн<b>ее</b>", "Э́та кни́га интере́снее."],
            ["краси́вый", "краси́в<b>ее</b>", "Она́ краси́вее."],
            ["бы́стрый", "быстр<b>е́е</b>", "На метро́ быстре́е."]
          ]
        },
        {
          typ: "text",
          html: "<p>Die Grundregel: Endung weg, <strong>-ее</strong> dazu. Die Form ist für alle Geschlechter gleich und dient auch als Adverb (бы́стро → быстре́е). " +
            "„Als“ heißt <strong>чем</strong>, mit Komma davor. Um wie viel: <strong>гора́здо</strong> (viel) und <strong>немно́го / чуть</strong> (etwas): гора́здо тепле́е.</p>"
        }
      ],
      merke: [
        "Komparativ: -ее (тепле́е, интере́снее).",
        "als = , чем: тепле́е, чем в Берли́не.",
        "гора́здо = viel …, немно́го = etwas …"
      ],
      aufgaben: [
        { typ: "input", wort: "холо́дный", frage: "Schreibe den Komparativ (kälter).", antworten: ["холодне́е"], erklaerung: "Endung weg, -ее dazu: холо́дный → холодне́е." },
        { typ: "mc", satz: "Ле́том в Ташке́нте жа́рко, а в Москве́ ___ .", frage: "„… und in Moskau ist es kälter.“ Was passt?", optionen: ["холодне́е", "холо́дный", "хо́лодно"], richtig: 0, erklaerung: "Komparativ: холодне́е." },
        { typ: "input", satz: "Э́тот фильм интере́снее, ___ тот.", frage: "„Dieser Film ist interessanter als jener.“ Welches Wort fehlt?", antworten: ["чем"], erklaerung: "als = чем, mit Komma davor." },
        { typ: "mc", satz: "На такси́ ___ , чем на авто́бусе.", frage: "„Mit dem Taxi geht es schneller als mit dem Bus.“ Was passt?", optionen: ["быстре́е", "бы́стро", "бы́стрый"], richtig: 0, erklaerung: "бы́стро → быстре́е." },
        { typ: "mc", satz: "Сего́дня ___ тепле́е.", frage: "„Heute ist es viel wärmer.“ Was passt?", optionen: ["гора́здо", "о́чень", "са́мый"], richtig: 0, erklaerung: "Vor dem Komparativ: гора́здо, nicht о́чень." },
        { typ: "input", satz: "В Ташке́нте тепле́е, чем в Берли́не.", frage: "Übersetze ins Deutsche.", antworten: ["In Taschkent ist es wärmer als in Berlin", "In Tashkent ist es wärmer als in Berlin"], erklaerung: "тепле́е, чем = wärmer als." },
        { typ: "reihenfolge", frage: "Bilde: „Sie ist schöner als ich.“", teile: ["Она́", "краси́вее,", "чем", "я."], erklaerung: "краси́вее, чем + Nominativ." },
        { typ: "mc", frage: "Fehler finden: Welcher Vergleich ist falsch gebildet?", optionen: ["о́чень тепле́е", "гора́здо тепле́е", "немно́го тепле́е", "чуть тепле́е"], richtig: 0, erklaerung: "о́чень steht nicht vor dem Komparativ: гора́здо тепле́е." }
      ]
    },
    {
      titel: "Unregelmäßige Formen und Vergleich mit Genitiv",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Grundform", "Komparativ", "Grundform", "Komparativ"],
          zeilen: [
            ["хоро́ший", "лу́чш<b>е</b>", "плохо́й", "ху́ж<b>е</b>"],
            ["большо́й", "бо́льш<b>е</b>", "ма́ленький", "ме́ньш<b>е</b>"],
            ["дорого́й", "доро́ж<b>е</b>", "дешёвый", "деше́вл<b>е</b>"],
            ["молодо́й", "моло́ж<b>е</b>", "ста́рый", "ста́рш<b>е</b>"],
            ["лёгкий", "ле́гч<b>е</b>", "бли́зкий", "бли́ж<b>е</b>"],
            ["далёкий", "да́льш<b>е</b>", "ра́нний", "ра́ньш<b>е</b>"]
          ]
        },
        {
          typ: "text",
          html: "<p>Die häufigsten Adjektive haben Sonderformen, die meist auf <strong>-е</strong> enden. Lerne sie als Wörter.</p>" +
            "<p>Statt чем + Nominativ kann man auch den <strong>Genitiv</strong> nehmen: <strong>Я ста́рше бра́та.</strong> = Я ста́рше, чем брат. " +
            "Der Unterschied mit <strong>на</strong> + Akkusativ: Я ста́рше бра́та на два го́да (zwei Jahre älter).</p>"
        }
      ],
      merke: [
        "лу́чше, ху́же, бо́льше, ме́ньше, доро́же, деше́вле, ста́рше, моло́же.",
        "Я ста́рше бра́та. = Ich bin älter als mein Bruder. (Genitiv)",
        "на два го́да ста́рше = zwei Jahre älter."
      ],
      aufgaben: [
        { typ: "mc", wort: "хоро́ший", frage: "Wie lautet der Komparativ?", optionen: ["лу́чше", "хороше́е", "бо́льше", "ху́же"], richtig: 0, erklaerung: "хоро́ший → лу́чше." },
        { typ: "raster", frage: "Ergänze die unregelmäßigen Komparative.", kopf: ["Grundform", "Komparativ"], zeilen: [["хоро́ший", ["лу́чше"]], ["плохо́й", ["ху́же"]], ["дорого́й", ["доро́же"]], ["ма́ленький", ["ме́ньше"]]], erklaerung: "Sonderformen auf -е: лу́чше, ху́же, доро́же, ме́ньше." },
        { typ: "input", satz: "Мой брат ___ меня́.", frage: "„Mein Bruder ist jünger als ich.“ Schreibe den Komparativ von молодо́й.", antworten: ["моло́же", "мла́дше"], erklaerung: "молодо́й → моло́же (Sonderform; bei Personen auch мла́дше), dann Genitiv меня́." },
        { typ: "input", satz: "Я ста́рше ___ .", frage: "„Ich bin älter als meine Schwester.“ Schreibe сестра́ in der richtigen Form.", antworten: ["сестры́"], erklaerung: "Vergleich ohne чем: Genitiv, сестра́ → сестры́." },
        { typ: "mc", satz: "Она́ ста́рше меня́ на ___ го́да.", frage: "„Sie ist drei Jahre älter als ich.“ Was passt?", optionen: ["три", "трёх", "тре́тий"], richtig: 0, erklaerung: "на + Akkusativ: на три го́да." },
        { typ: "input", satz: "На база́ре деше́вле.", frage: "Übersetze ins Deutsche.", antworten: ["Auf dem Basar ist es billiger", "Auf dem Basar ist es günstiger", "Am Basar ist es billiger", "Auf dem Markt ist es billiger", "Auf dem Markt ist es günstiger"], erklaerung: "дешёвый → деше́вле." },
        { typ: "input", satz: "Ему́ сего́дня лу́чше.", frage: "Übersetze ins Deutsche.", antworten: ["Ihm geht es heute besser", "Heute geht es ihm besser"], erklaerung: "Dativ + лу́чше = es geht … besser." },
        { typ: "reihenfolge", frage: "Bilde: „Moskau ist größer als Taschkent.“", teile: ["Москва́", "бо́льше", "Ташке́нта."], erklaerung: "Vergleich mit Genitiv." },
        { typ: "mc", frage: "Fehler finden: Welche Komparativform gibt es nicht?", optionen: ["хороше́е", "лу́чше", "ху́же", "бо́льше"], richtig: 0, erklaerung: "хоро́ший hat die Sonderform лу́чше." }
      ]
    },
    {
      titel: "Der, die, das Beste: са́мый",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["са́м<b>ый</b> краси́в<b>ый</b> го́род", "die schönste Stadt"],
            ["са́м<b>ая</b> больш<b>а́я</b> ко́мната", "das größte Zimmer"],
            ["са́м<b>ое</b> интере́сн<b>ое</b> ме́сто", "der interessanteste Ort"],
            ["Ма́ма гото́вит лу́чше всех.", "Mama kocht am besten (besser als alle)."],
            ["лу́чший друг", "der beste Freund"]
          ]
        },
        {
          typ: "text",
          html: "<p>Der Superlativ ist einfach: <strong>са́мый</strong> + Adjektiv, beide mit derselben Endung. са́мый dekliniert mit: в са́мом большо́м до́ме. " +
            "Bei Verben und Adverbien sagt man <strong>лу́чше всех</strong> (besser als alle) oder <strong>бо́льше всего́</strong> (am meisten). " +
            "лу́чший (der beste) kennst du schon.</p>"
        }
      ],
      merke: [
        "са́мый + Adjektiv: са́мый краси́вый.",
        "лу́чше всех = am besten (von Personen).",
        "бо́льше всего́ = am meisten."
      ],
      aufgaben: [
        { typ: "input", satz: "Ташке́нт – ___ большо́й го́род в Узбекиста́не.", frage: "„Taschkent ist die größte Stadt in Usbekistan.“ Schreibe са́мый in der richtigen Form.", antworten: ["са́мый"], erklaerung: "го́род ist männlich, Nominativ: са́мый (gleiche Endung wie большо́й)." },
        { typ: "mc", satz: "Э́то ___ вку́сное блю́до.", frage: "„Das ist das leckerste Gericht.“ Was passt?", optionen: ["са́мое", "са́мый", "са́мая"], richtig: 0, erklaerung: "блю́до ist sächlich: са́мое." },
        { typ: "mc", satz: "Ба́бушка гото́вит лу́чше ___ .", frage: "„Oma kocht am besten.“ Was passt?", optionen: ["всех", "всё", "все"], richtig: 0, erklaerung: "лу́чше всех = besser als alle." },
        { typ: "mc", satz: "Мне ___ всего́ нра́вится плов.", frage: "„Am meisten mag ich Plov.“ Was passt?", optionen: ["бо́льше", "лу́чше", "са́мый"], richtig: 0, erklaerung: "бо́льше всего́ = am meisten." },
        { typ: "input", satz: "Он мой лу́чший друг.", frage: "Übersetze ins Deutsche.", antworten: ["Er ist mein bester Freund"], erklaerung: "лу́чший = der beste." },
        { typ: "reihenfolge", frage: "Bilde: „Das ist das schönste Zimmer.“", teile: ["Э́то", "са́мая", "краси́вая", "ко́мната."], erklaerung: "ко́мната ist weiblich: са́мая краси́вая." }
      ]
    },
    {
      titel: "мой, э́тот, весь in allen Fällen",
      erklaerung: [
        {
          typ: "text",
          html: "<p>мой, твой, наш, ваш, э́тот und весь gehen in den Fällen fast wie Adjektive. Die Endung -его / -ого spricht man „-wo“: моего́ = „majewo“.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Fall", "männlich / sächlich", "weiblich", "Mehrzahl"],
          zeilen: [
            ["Nominativ", "мой, э́тот, весь", "моя́, э́та, вся", "мои́, э́ти, все"],
            ["Genitiv", "мо<b>его́</b>, э́т<b>ого</b>, вс<b>его́</b>", "мо<b>е́й</b>, э́т<b>ой</b>, вс<b>ей</b>", "мо<b>и́х</b>, э́т<b>их</b>, вс<b>ех</b>"],
            ["Dativ", "мо<b>ему́</b>, э́т<b>ому</b>, вс<b>ему́</b>", "мое́й, э́той, всей", "мо<b>и́м</b>, э́т<b>им</b>, вс<b>ем</b>"],
            ["Akkusativ", "Sache wie Nominativ, Person wie Genitiv", "мо<b>ю́</b>, э́т<b>у</b>, вс<b>ю</b>", "Sache wie Nominativ, Person wie Genitiv"],
            ["Instrumental", "мо<b>и́м</b>, э́т<b>им</b>, вс<b>ем</b>", "мое́й, э́той, всей", "мо<b>и́ми</b>, э́т<b>ими</b>, вс<b>е́ми</b>"],
            ["Präpositiv", "о мо<b>ём</b>, об э́т<b>ом</b>, обо вс<b>ём</b>", "мое́й, э́той, всей", "мо<b>и́х</b>, э́т<b>их</b>, вс<b>ех</b>"]
          ]
        },
        {
          typ: "text",
          html: "<p>твой geht wie мой (твоего́, твое́й …), наш und ваш mit betontem Stamm: на́шего, на́шему, на́шим, о на́шем; на́шей; на́ших.</p>"
        }
      ],
      merke: [
        "männlich: моего́, моему́, мои́м, о моём (э́того, э́тому, э́тим, об э́том).",
        "weiblich: überall мое́й / э́той / всей, nur Akkusativ мою́ / э́ту / всю.",
        "Mehrzahl: мои́х, мои́м, мои́ми (э́тих, всех, все́ми)."
      ],
      aufgaben: [
        { typ: "input", satz: "Я звоню́ ___ бра́ту.", frage: "„Ich rufe meinen Bruder an.“ Setze мой ein.", antworten: ["моему́"], erklaerung: "звони́ть + Dativ: моему́ бра́ту." },
        { typ: "input", satz: "Мы говори́ли с ___ ма́мой.", frage: "„Wir haben mit meiner Mama gesprochen.“ Setze мой ein.", antworten: ["мое́й"], erklaerung: "с + Instrumental, weiblich: мое́й." },
        { typ: "input", satz: "Он живёт в ___ до́ме.", frage: "„Er wohnt in diesem Haus.“ Setze э́тот ein.", antworten: ["э́том"], erklaerung: "в + Präpositiv: в э́том до́ме." },
        { typ: "input", satz: "У ___ бра́та есть маши́на.", frage: "„Mein Bruder hat ein Auto.“ Setze мой ein.", antworten: ["моего́"], erklaerung: "у + Genitiv: моего́ бра́та." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz ist falsch?", optionen: ["Я рабо́таю с мой брат.", "Я рабо́таю с мои́м бра́том.", "Я рабо́таю с мое́й сестро́й."], richtig: 0, wort: "мои́м", erklaerung: "с + Instrumental: с мои́м бра́том." },
        { typ: "input", satz: "Я ду́маю о ___ друзья́х.", frage: "„Ich denke an alle Freunde.“ Setze весь ein.", antworten: ["всех"], erklaerung: "о + Präpositiv Mehrzahl: о всех." }
      ]
    },
    {
      titel: "Der beste, etwas billiger: лу́чший, подеше́вле",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Form", "Bedeutung", "Beispiel"],
          zeilen: [
            ["лу́чший / ху́дший", "der beste / der schlechteste", "мой лу́чший друг"],
            ["по- + Komparativ", "etwas …", "побо́льше (etwas mehr), подеше́вле (etwas billiger)"],
            ["как мо́жно + Komparativ", "so … wie möglich", "как мо́жно скоре́е (so schnell wie möglich)"],
            ["-ейший / -айший", "äußerst, der …ste (eher schriftlich)", "интере́снейший, важне́йший"]
          ]
        },
        {
          typ: "text",
          html: "<p>Auf dem Basar nützlich: <strong>А мо́жно подеше́вле?</strong> (Geht es etwas billiger?) Die Formen auf -ейший liest du vor allem in Texten, im Gespräch nimmt man са́мый.</p>"
        }
      ],
      merke: [
        "лу́чший = der beste: мой лу́чший друг.",
        "по- + Komparativ = etwas …: побо́льше, подеше́вле.",
        "как мо́жно скоре́е = so schnell wie möglich."
      ],
      aufgaben: [
        { typ: "input", frage: "„mein bester Freund“ auf Russisch", antworten: ["мой лу́чший друг"], erklaerung: "лу́чший = der beste." },
        { typ: "input", satz: "Да́йте, пожа́луйста, ___ .", frage: "„Geben Sie bitte etwas mehr.“ Ergänze.", antworten: ["побо́льше"], erklaerung: "по- + бо́льше = etwas mehr." },
        { typ: "mc", frage: "Auf dem Basar: „Geht es etwas billiger?“", optionen: ["А мо́жно подеше́вле?", "А мо́жно деше́вле всех?", "А мо́жно са́мый дешёвый?"], richtig: 0, erklaerung: "подеше́вле = etwas billiger." },
        { typ: "input", satz: "Приходи́ как мо́жно скоре́е!", frage: "Übersetze ins Deutsche.", antworten: ["Komm so schnell wie möglich", "Komm möglichst schnell", "Komm so bald wie möglich"], erklaerung: "как мо́жно + Komparativ = so … wie möglich." },
        { typ: "input", wort: "интере́снейший", frage: "Was bedeutet das? (zwei Wörter)", antworten: ["sehr interessant", "höchst interessant", "äußerst interessant", "der interessanteste"], erklaerung: "-ейший = äußerst, der …ste." }
      ]
    }
  ],
  details: {
    adjpl: {
      titel: "Adjektive in der Mehrzahl",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Fall", "Mehrzahl (alle Geschlechter)"],
          zeilen: [
            ["Nominativ", "но́в<b>ые</b> дома́"],
            ["Genitiv", "но́в<b>ых</b> домо́в"],
            ["Dativ", "но́в<b>ым</b> дома́м"],
            ["Akkusativ", "но́в<b>ые</b> дома́ / но́в<b>ых</b> друзе́й"],
            ["Instrumental", "но́в<b>ыми</b> дома́ми"],
            ["Präpositiv", "о но́в<b>ых</b> дома́х"]
          ]
        },
        {
          typ: "text",
          html: "<p>In der Mehrzahl sind alle Geschlechter gleich. Typisch sind <strong>-ых</strong> und <strong>-ым</strong>, nach к, г, х, ж, ш, ч, щ: -их, -им (ста́рших, ма́леньких).</p>"
        }
      ],
      merke: ["Mehrzahl: -ые, -ых, -ым, -ыми."]
    }
  },
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Welcher Satz ist richtig?", optionen: ["На да́че гора́здо тепле́е, чем в го́роде.", "На да́че о́чень тепле́е, чем в го́роде.", "На да́че гора́здо тёплый, чем в го́роде."], richtig: 0, erklaerung: "гора́здо + Komparativ, чем." },
      { typ: "input", satz: "Моя́ сестра́ моло́же меня́ на два го́да.", frage: "Übersetze ins Deutsche.", antworten: ["Meine Schwester ist zwei Jahre jünger als ich", "Meine Schwester ist um zwei Jahre jünger als ich"], erklaerung: "моло́же меня́ = jünger als ich, на два го́да = um zwei Jahre." }
    ]
  },
  wiederholung: [
    { lektion: "28", typ: "mc", satz: "Я иду́ в ___ .", frage: "„Ich gehe in die Schule.“ Welche Form passt?", optionen: ["шко́лу", "шко́ле", "шко́ла", "шко́лы"], richtig: 0, erklaerung: "Wohin? в + Akkusativ." },
    { lektion: "28", typ: "mc", satz: "Вчера́ я ___ в парк.", frage: "„Gestern war ich im Park.“ Was passt?", optionen: ["ходи́л", "шёл", "иду́"], richtig: 0, erklaerung: "Hin und zurück: ходи́л." },
    { lektion: "D7", typ: "mc", wort: "нале́во", frage: "Was bedeutet das?", optionen: ["nach links", "nach rechts", "geradeaus", "zurück"], richtig: 0, erklaerung: "нале́во = nach links." },
    { lektion: "25", typ: "mc", wort: "купи́ть", frage: "Welches ist der imperfektive Partner?", optionen: ["покупа́ть", "купа́ть", "скупи́ть"], richtig: 0, erklaerung: "покупа́ть / купи́ть." }
  ]
});
