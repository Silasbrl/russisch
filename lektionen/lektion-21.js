// Lektion 21: Instrumental (с, Beruf). Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 25 (с, ме́жду, над, под, пе́ред, за, врач, учи́тель, води́тель, профе́ссия, де́вушка, еда́ …) und früher.
// Neu eingeführt: Instrumentalformen, Pronomen мной … ни́ми, мы с бра́том, рабо́тать / быть + Instrumental.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "21",
  einleitung:
    "<p>Der <strong>Instrumental</strong> antwortet auf <strong>С кем?</strong> (mit wem?) und <strong>Чем?</strong> (womit?). " +
    "Du brauchst ihn für „mit“, für Berufe (Он рабо́тает <em>врачо́м</em>) und für einige Ortsangaben (unter, über, vor, hinter). " +
    "Zwei Formen kennst du schon: зимо́й und о́сенью.</p>",
  abschnitte: [
    {
      titel: "Die Endungen",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Grundform", "Instrumental", "Regel"],
          zeilen: [
            ["брат, стол", "бра́том, столо́м", "männlich, sächlich: + ом"],
            ["учи́тель, чай", "учи́телем, ча́ем", "-ь, -й: -ем"],
            ["молоко́", "молоко́м", "-о → -ом"],
            ["ма́ма, сестра́", "ма́мой, сестро́й", "-а → -ой"],
            ["Мари́я", "Мари́ей", "-я → -ей"],
            ["мать, дочь", "ма́терью, до́черью", "-ь → -ью"]
          ]
        },
        {
          typ: "text",
          html: "<p>Nach ж, ш, ч, щ, ц steht unbetont -ем statt -ом: с му́жем. Betont bleibt es -ом: с врачо́м. " +
            "Mehrzahl: <strong>-ами/-ями</strong> (с бра́тьями, с друзья́ми), Ausnahme: с детьми́.</p>"
        }
      ],
      merke: [
        "С кем? = mit wem? Чем? = womit?",
        "männlich/sächlich: -ом/-ем (бра́том, учи́телем), weiblich: -ой/-ей (ма́мой), -ь: -ью.",
        "Mehrzahl: -ами (с друзья́ми), с детьми́."
      ],
      aufgaben: [
        { typ: "mc", satz: "Я живу́ с ___ .", frage: "„Ich wohne mit dem Bruder.“ Welche Form passt?", optionen: ["бра́том", "бра́та", "бра́ту", "бра́те"], richtig: 0, erklaerung: "с + Instrumental, männlich: -ом." },
        { typ: "mc", satz: "Я гуля́ю с ___ .", frage: "„Ich gehe mit Mama spazieren.“ Welche Form passt?", optionen: ["ма́мой", "ма́му", "ма́ме", "ма́мы"], richtig: 0, erklaerung: "Weiblich: -а → -ой." },
        { typ: "mc", satz: "чай с ___", frage: "„Tee mit Milch“: Welche Form passt?", optionen: ["молоко́м", "молока́", "молоку́", "молоко́"], richtig: 0, erklaerung: "Sächlich: -ом." },
        { typ: "mc", satz: "Я говорю́ с ___ .", frage: "„Ich spreche mit dem Lehrer.“ Welche Form passt?", optionen: ["учи́телем", "учи́телом", "учи́телю", "учи́теля"], richtig: 0, erklaerung: "-ь → -ем." },
        { typ: "mc", satz: "Ба́бушка живёт с ___ .", frage: "„Oma wohnt mit der Tochter.“ Welche Form passt?", optionen: ["до́черью", "до́чью", "до́черой", "до́чери"], richtig: 0, erklaerung: "дочь → до́черью." },
        { typ: "mc", satz: "Мы отдыха́ем с ___ .", frage: "„Wir erholen uns mit den Kindern.“ Welche Form passt?", optionen: ["детьми́", "детя́ми", "дете́й", "де́тям"], richtig: 0, erklaerung: "Ausnahme: с детьми́." },
        { typ: "input", satz: "ко́фе с са́харом", frage: "Übersetze ins Deutsche.", antworten: ["Kaffee mit Zucker"], erklaerung: "с + Instrumental = mit." },
        { typ: "reihenfolge", frage: "Bilde: „Ich spreche mit der Schwester.“", teile: ["Я", "говорю́", "с", "сестро́й."], erklaerung: "сестра́ → сестро́й." },
        { typ: "mc", frage: "Fehler finden: Welche Instrumentalform ist falsch?", optionen: ["с ма́мом", "с ма́мой", "с бра́том", "с друзья́ми"], richtig: 0, erklaerung: "Weiblich auf -а: с ма́мой." }
      ]
    },
    {
      titel: "Mit wem? Pronomen und мы с …",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Person", "Instrumental", "Beispiel"],
          zeilen: [
            ["я", "мной", "Он со мной."],
            ["ты", "тобо́й", "Я с тобо́й."],
            ["он", "ним", "Я говорю́ с ним."],
            ["она́", "ней", "Я живу́ с ней."],
            ["мы", "на́ми", "Он с на́ми."],
            ["вы", "ва́ми", "С ва́ми хорошо́."],
            ["они́", "ни́ми", "Я с ни́ми рабо́таю."]
          ]
        },
        {
          typ: "text",
          html: "<p>Nach с bekommen он/она́/они́ ein <strong>н</strong>: с ним, с ней, с ни́ми. Vor мной sagt man <strong>со</strong>: со мной.</p>" +
            "<p>Eine russische Besonderheit: <strong>Мы с бра́том</strong> heißt „mein Bruder und ich“, nicht „wir mit dem Bruder“. " +
            "Мы с ма́мой гото́вим = Mama und ich kochen.</p>"
        }
      ],
      merke: [
        "со мной, с тобо́й, с ним, с ней, с на́ми, с ва́ми, с ни́ми.",
        "Мы с бра́том = mein Bruder und ich."
      ],
      aufgaben: [
        { typ: "mc", satz: "Я говорю́ с ___ .", frage: "„Ich spreche mit ihm.“ Was passt?", optionen: ["ним", "им", "его́", "ему́"], richtig: 0, erklaerung: "Nach с: ним (mit н)." },
        { typ: "mc", satz: "Ты рабо́таешь ___ ?", frage: "„Arbeitest du mit mir?“ Was passt?", optionen: ["со мной", "с мной", "с меня́", "со мне"], richtig: 0, erklaerung: "Vor мной: со." },
        { typ: "mc", satz: "Я живу́ с ___ .", frage: "„Ich wohne mit ihr.“ Was passt?", optionen: ["ней", "ей", "её", "она́"], richtig: 0, erklaerung: "Nach с: ней." },
        { typ: "mc", satz: "Мы с ма́мой гото́вим.", frage: "Was bedeutet das?", optionen: ["Mama und ich kochen.", "Wir kochen für Mama.", "Wir kochen Mamas Essen."], richtig: 0, erklaerung: "Мы с … = … und ich." },
        { typ: "input", satz: "Мы с бра́том живём в Москве́.", frage: "Übersetze ins Deutsche.", antworten: ["Mein Bruder und ich wohnen in Moskau", "Mein Bruder und ich leben in Moskau", "Ich und mein Bruder wohnen in Moskau", "Ich und mein Bruder leben in Moskau"], erklaerung: "Мы с бра́том = mein Bruder und ich." },
        { typ: "input", satz: "Я с тобо́й.", frage: "Übersetze ins Deutsche.", antworten: ["Ich bin bei dir", "Ich bin mit dir", "Ich bin für dich da"], erklaerung: "с тобо́й = mit dir." },
        { typ: "reihenfolge", frage: "Bilde: „Papa und ich arbeiten.“", teile: ["Мы", "с", "па́пой", "рабо́таем."], erklaerung: "па́па → па́пой (wie ма́ма)." }
      ]
    },
    {
      titel: "Berufe",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Beruf", "Он рабо́тает …"],
          zeilen: [
            ["врач (Arzt)", "врачо́м"],
            ["учи́тель (Lehrer)", "учи́телем"],
            ["води́тель (Fahrer)", "води́телем"],
            ["продаве́ц (Verkäufer)", "продавцо́м"]
          ]
        },
        {
          typ: "text",
          html: "<p>„Er arbeitet als Arzt“ heißt <strong>Он рабо́тает врачо́м</strong>, ohne „als“, mit Instrumental. " +
            "Für Frauen sagt man meist auch врач: Она́ рабо́тает врачо́м. Für Lehrerin gibt es учи́тельница → учи́тельницей.</p>" +
            "<p>In der Gegenwart ohne Verb steht die Grundform: <strong>Он врач.</strong> In der Vergangenheit und Zukunft meist Instrumental: <strong>Он был врачо́м.</strong> " +
            "Und: Я хочу́ быть учи́телем.</p>" +
            "<p>Fragen: <strong>Кто вы по профе́ссии?</strong> (Was sind Sie von Beruf?) – <strong>Кем вы рабо́таете?</strong> (Als was arbeiten Sie?)</p>"
        }
      ],
      merke: [
        "рабо́тать + Instrumental: рабо́тает врачо́м.",
        "Он врач. – Он был врачо́м.",
        "Кем вы рабо́таете? = Als was arbeiten Sie?"
      ],
      aufgaben: [
        { typ: "mc", satz: "Па́па рабо́тает ___ .", frage: "„Papa arbeitet als Fahrer.“ Welche Form passt?", optionen: ["води́телем", "води́тель", "води́теля", "води́телю"], richtig: 0, erklaerung: "рабо́тать + Instrumental." },
        { typ: "mc", satz: "Ма́ма рабо́тает ___ .", frage: "„Mama arbeitet als Ärztin.“ Welche Form passt?", optionen: ["врачо́м", "врач", "врача́", "врачу́"], richtig: 0, erklaerung: "врач → врачо́м (Betonung auf der Endung)." },
        { typ: "mc", satz: "Де́душка ___ учи́телем.", frage: "„Opa war Lehrer.“ Was passt?", optionen: ["был", "была́", "бы́ли"], richtig: 0, erklaerung: "де́душка = он: был." },
        { typ: "mc", frage: "„Er ist Arzt.“ (jetzt) Was ist richtig?", optionen: ["Он врач.", "Он врачо́м.", "Он есть врачо́м."], richtig: 0, erklaerung: "Gegenwart ohne Verb: Grundform." },
        { typ: "mc", frage: "Wie fragt man höflich nach dem Beruf?", optionen: ["Кем вы рабо́таете?", "Кто вы рабо́таете?", "Где вы рабо́таете кем?"], richtig: 0, erklaerung: "кем = Instrumental von кто." },
        { typ: "input", satz: "Я хочу́ быть врачо́м.", frage: "Übersetze ins Deutsche.", antworten: ["Ich will Arzt werden", "Ich möchte Arzt werden", "Ich will Arzt sein", "Ich möchte Arzt sein", "Ich will Ärztin werden", "Ich möchte Ärztin werden"], erklaerung: "быть + Instrumental." },
        { typ: "input", satz: "Кто вы по профе́ссии?", frage: "Übersetze ins Deutsche.", antworten: ["Was sind Sie von Beruf", "Was bist du von Beruf", "Was seid ihr von Beruf", "Was machen Sie beruflich"], erklaerung: "Feste Frage nach dem Beruf." },
        { typ: "reihenfolge", frage: "Bilde: „Mein Bruder arbeitet als Lehrer.“", teile: ["Мой", "брат", "рабо́тает", "учи́телем."], erklaerung: "рабо́тать + Instrumental." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz über den Beruf ist falsch?", optionen: ["Он рабо́тает врач.", "Он рабо́тает врачо́м.", "Он врач.", "Он был врачо́м."], richtig: 0, erklaerung: "Nach рабо́тать: Instrumental, врачо́м." }
      ]
    },
    {
      titel: "Wo? Unter, über, vor, hinter, zwischen",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Präposition", "Beispiel", "Deutsch"],
          zeilen: [
            ["под", "под столо́м", "unter dem Tisch"],
            ["над", "над столо́м", "über dem Tisch"],
            ["пе́ред", "пе́ред до́мом", "vor dem Haus"],
            ["за", "за до́мом", "hinter dem Haus"],
            ["ме́жду", "ме́жду до́мом и шко́лой", "zwischen Haus und Schule"]
          ]
        },
        {
          typ: "text",
          html: "<p>Diese fünf Präpositionen stehen auf die Frage „wo?“ mit Instrumental. Außerdem: Womit? ohne Präposition: <strong>есть ло́жкой</strong> (mit dem Löffel essen), <strong>писа́ть ру́чкой</strong>. " +
            "Hier steht kein с, weil der Löffel kein Begleiter ist, sondern ein Werkzeug.</p>"
        }
      ],
      merke: [
        "под, над, пе́ред, за, ме́жду + Instrumental (wo?).",
        "Werkzeug ohne с: есть ло́жкой.",
        "Begleiter mit с: с бра́том."
      ],
      aufgaben: [
        { typ: "mc", satz: "Соба́ка спит под ___ .", frage: "„Der Hund schläft unter dem Tisch.“ Welche Form passt?", optionen: ["столо́м", "стола́", "столе́", "стол"], richtig: 0, erklaerung: "под + Instrumental." },
        { typ: "mc", satz: "Маши́на стои́т пе́ред ___ .", frage: "„Das Auto steht vor dem Haus.“ Welche Form passt?", optionen: ["до́мом", "до́ма", "до́ме", "дом"], richtig: 0, erklaerung: "пе́ред + Instrumental." },
        { typ: "mc", wort: "за до́мом", frage: "Was bedeutet das?", optionen: ["hinter dem Haus", "vor dem Haus", "im Haus", "neben dem Haus"], richtig: 0, erklaerung: "за + Instrumental = hinter." },
        { typ: "mc", frage: "„Ich esse mit dem Löffel.“ Was ist richtig?", optionen: ["Я ем ло́жкой.", "Я ем с ло́жкой.", "Я ем ло́жку."], richtig: 0, erklaerung: "Werkzeug: Instrumental ohne с." },
        { typ: "input", satz: "над столо́м", frage: "Übersetze ins Deutsche.", antworten: ["über dem Tisch"], erklaerung: "над = über." },
        { typ: "reihenfolge", frage: "Bilde: „Die Katze ist unter dem Tisch.“", teile: ["Ко́шка", "под", "столо́м."], erklaerung: "под + Instrumental." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz mit Ortsangabe ist falsch?", optionen: ["Маши́на пе́ред до́ме.", "Маши́на пе́ред до́мом.", "Маши́на за до́мом.", "Маши́на в до́ме."], richtig: 0, erklaerung: "пе́ред + Instrumental: до́мом. в до́ме ist richtig (Präpositiv)." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Welche Reihe zeigt nur Instrumentalformen?", optionen: ["с бра́том, с ма́мой, со мной", "с бра́та, с ма́мы, с меня́", "с бра́ту, с ма́ме, с мне"], richtig: 0, erklaerung: "-ом, -ой, мной." },
      { typ: "input", satz: "Мы с сестро́й рабо́таем врача́ми.", frage: "Übersetze ins Deutsche.", antworten: ["Meine Schwester und ich arbeiten als Ärzte", "Meine Schwester und ich arbeiten als Ärztinnen", "Ich und meine Schwester arbeiten als Ärzte", "Ich und meine Schwester arbeiten als Ärztinnen", "Meine Schwester und ich sind Ärzte", "Meine Schwester und ich sind Ärztinnen"], erklaerung: "Мы с сестро́й = meine Schwester und ich, врача́ми = Instrumental Mehrzahl." }
    ]
  },
  wiederholung: [
    { lektion: "20", typ: "mc", satz: "Я звоню́ ___ .", frage: "„Ich rufe Mama an.“ Welche Form passt?", optionen: ["ма́ме", "ма́му", "ма́мы", "ма́ма"], richtig: 0, erklaerung: "Weiblich: -а → -е." },
    { lektion: "20", typ: "mc", satz: "Мне ___ я́блоки.", frage: "„Ich mag Äpfel.“ Was passt?", optionen: ["нра́вятся", "нра́вится", "нра́вишься"], richtig: 0, erklaerung: "Mehrere: нра́вятся." },
    { lektion: "19", typ: "mc", satz: "Вчера́ ___ жа́рко.", frage: "„Gestern war es heiß.“ Was passt?", optionen: ["бы́ло", "был", "была́", "бы́ли"], richtig: 0, erklaerung: "„es war“ = бы́ло (sächlich)." },
    { lektion: "D4", typ: "mc", satz: "Я ___ .", frage: "„Ich bezahle.“ Welche Form passt?", optionen: ["плачу́", "плати́ю", "пла́тит", "платю́"], richtig: 0, erklaerung: "т → ч in der я-Form: плачу́." }
  ]
});
