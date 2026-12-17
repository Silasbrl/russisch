// Lektion 31: Zahlen mit Fällen. Titel, Ziel, Niveau und Block stehen in index.js.
// Wörter: Block 38 (ма́льчик, де́вочка, снача́ла, мо́ре, блю́до, спа́льня, обы́чный, похо́жий …) und früher.
// Neu eingeführt: Ordnungszahlen bis 10 und 20, Datum (пе́рвое ма́я, пе́рвого ма́я), Genitiv der Zahlen (с девяти́ до пяти́), дво́е / тро́е, эта́ж, число́.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "31",
  einleitung:
    "<p>Die Grundregel kennst du: оди́н брат, два бра́та, пять бра́тьев. Jetzt kommen die Zahlen, die man im Alltag ständig braucht: " +
    "<strong>der erste, zweite, dritte</strong>, das <strong>Datum</strong>, Uhrzeiten „von … bis …“ und Wendungen wie „wir haben zwei Kinder“.</p>",
  abschnitte: [
    {
      titel: "Ordnungszahlen",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Zahl", "der …", "Zahl", "der …"],
          zeilen: [
            ["1", "пе́рвый", "6", "шесто́й"],
            ["2", "второ́й", "7", "седьмо́й"],
            ["3", "тре́тий", "8", "восьмо́й"],
            ["4", "четвёртый", "9", "девя́тый"],
            ["5", "пя́тый", "10", "деся́тый"]
          ]
        },
        {
          typ: "text",
          html: "<p>Ordnungszahlen sind <strong>Adjektive</strong> und bekommen deren Endungen: пе́рвый раз (das erste Mal), втора́я неде́ля, на пя́том этаже́ (im fünften Stock). " +
            "Ab 11 meist die Grundzahl + -ый: двадца́тый (20.). тре́тий hat eigene Formen: тре́тья, тре́тье.</p>" +
            "<p>Achtung beim Stockwerk: Russisch zählt das Erdgeschoss mit. пе́рвый эта́ж = Erdgeschoss, второ́й эта́ж = 1. Stock.</p>"
        }
      ],
      merke: [
        "пе́рвый, второ́й, тре́тий, четвёртый, пя́тый …",
        "Ordnungszahlen = Adjektive: на второ́м этаже́.",
        "тре́тий, тре́тья, тре́тье."
      ],
      aufgaben: [
        { typ: "mc", wort: "второ́й", frage: "Was bedeutet das?", optionen: ["der zweite", "zwei", "zweimal", "der zwölfte"], richtig: 0, erklaerung: "второ́й = der zweite." },
        { typ: "mc", wort: "седьмо́й", frage: "Was bedeutet das?", optionen: ["der siebte", "der sechste", "der achte", "siebzig"], richtig: 0, erklaerung: "семь → седьмо́й (mit д)." },
        { typ: "mc", satz: "Я здесь ___ раз.", frage: "„Ich bin zum ersten Mal hier.“ Was passt?", optionen: ["пе́рвый", "оди́н", "пе́рвая"], richtig: 0, erklaerung: "раз ist männlich: пе́рвый раз." },
        { typ: "mc", satz: "Мы живём на ___ этаже́.", frage: "„Wir wohnen im dritten Stock.“ Welche Form passt?", optionen: ["тре́тьем", "тре́тий", "тре́тьего", "три"], richtig: 0, erklaerung: "на + Präpositiv: на тре́тьем этаже́." },
        { typ: "mc", satz: "Э́то моя́ ___ неде́ля в Москве́.", frage: "„Das ist meine zweite Woche in Moskau.“ Welche Form passt?", optionen: ["втора́я", "второ́й", "второ́е", "две"], richtig: 0, erklaerung: "неде́ля ist weiblich: втора́я." },
        { typ: "input", wort: "пя́тый", frage: "Was bedeutet das? (auf Deutsch)", antworten: ["der fünfte", "fünfter", "der Fünfte", "fünfte"], erklaerung: "пять → пя́тый." },
        { typ: "reihenfolge", frage: "Ordne: der erste, der zweite, der dritte.", teile: ["пе́рвый", "второ́й", "тре́тий"], erklaerung: "Die ersten drei Ordnungszahlen." },
        { typ: "mc", frage: "Fehler finden: Welche Ordnungszahl ist falsch?", optionen: ["семо́й (7.)", "шесто́й (6.)", "восьмо́й (8.)", "девя́тый (9.)"], richtig: 0, erklaerung: "Der siebte heißt седьмо́й." }
      ]
    },
    {
      titel: "Das Datum",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["Како́е сего́дня число́?", "Der Wievielte ist heute?"],
            ["Сего́дня пе́рвое ма́я.", "Heute ist der erste Mai."],
            ["Сего́дня два́дцать пя́тое декабря́.", "Heute ist der 25. Dezember."],
            ["Когда́ у тебя́ день рожде́ния?", "Wann hast du Geburtstag?"],
            ["Пя́того ма́рта.", "Am fünften März."],
            ["Я роди́лся деся́того ию́ня.", "Ich (Mann) bin am 10. Juni geboren."]
          ]
        },
        {
          typ: "text",
          html: "<p>Das Datum ist eine sächliche Ordnungszahl (gemeint ist число́, die Zahl) und der Monat im <strong>Genitiv</strong>: пе́рвое ма́я. " +
            "„Am …“ heißt: die Ordnungszahl auch in den <strong>Genitiv</strong>, ohne Präposition: <strong>пе́рвого ма́я</strong>. " +
            "Monate auf -ь und -й: янва́рь → января́, май → ма́я.</p>"
        }
      ],
      merke: [
        "Сего́дня пе́рвое ма́я. (sächlich + Monat im Genitiv)",
        "am 1. Mai = пе́рвого ма́я (alles Genitiv).",
        "Како́е сего́дня число́? = Der Wievielte ist heute?"
      ],
      aufgaben: [
        { typ: "mc", satz: "Сего́дня ___ ма́я.", frage: "„Heute ist der erste Mai.“ Was passt?", optionen: ["пе́рвое", "пе́рвый", "пе́рвого", "оди́н"], richtig: 0, erklaerung: "Datum: sächlich, пе́рвое." },
        { typ: "mc", satz: "Сего́дня пя́тое ___ .", frage: "„Heute ist der 5. Juni.“ Welche Form passt?", optionen: ["ию́ня", "ию́нь", "ию́не", "ию́ню"], richtig: 0, erklaerung: "Monat im Genitiv: ию́ня." },
        { typ: "mc", satz: "Мой день рожде́ния ___ ма́рта.", frage: "„Mein Geburtstag ist am achten März.“ Was passt?", optionen: ["восьмо́го", "восьмо́е", "во́семь", "восьмо́м"], richtig: 0, erklaerung: "„am …“: Genitiv, восьмо́го." },
        { typ: "mc", frage: "Wie fragst du nach dem Datum?", optionen: ["Како́е сего́дня число́?", "Ско́лько сего́дня?", "Како́й сего́дня день?"], richtig: 0, erklaerung: "Како́й сего́дня день? fragt nach dem Wochentag." },
        { typ: "mc", satz: "Сего́дня тре́тье ___ .", frage: "„Heute ist der 3. Januar.“ Welche Form passt?", optionen: ["января́", "янва́ря", "янва́рь", "январе́"], richtig: 0, erklaerung: "янва́рь → января́, Betonung auf der Endung." },
        { typ: "input", satz: "Сего́дня деся́тое ию́ля.", frage: "Übersetze ins Deutsche.", antworten: ["Heute ist der zehnte Juli", "Heute ist der 10. Juli", "Heute ist der 10 Juli"], erklaerung: "деся́тое = der zehnte." },
        { typ: "reihenfolge", frage: "Bilde: „Ich habe am zweiten Mai Geburtstag.“", teile: ["У", "меня́", "день", "рожде́ния", "второ́го", "ма́я."], erklaerung: "„am“: Genitiv, второ́го ма́я. Auch „Второ́го ма́я у меня́ день рожде́ния.“ ist möglich." },
        { typ: "mc", frage: "Fehler finden: Welche Datumsangabe ist falsch?", optionen: ["Сего́дня пе́рвый ма́я.", "Сего́дня пе́рвое ма́я.", "Пе́рвого ма́я я до́ма.", "Сего́дня второ́е ма́я."], richtig: 0, erklaerung: "Das Datum ist sächlich: пе́рвое." }
      ]
    },
    {
      titel: "Von … bis …: Zahlen im Genitiv",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Zahl", "Genitiv", "Zahl", "Genitiv"],
          zeilen: [
            ["1", "одного́ / одно́й", "6", "шести́"],
            ["2", "двух", "7", "семи́"],
            ["3", "трёх", "8", "восьми́"],
            ["4", "четырёх", "9", "девяти́"],
            ["5", "пяти́", "10", "десяти́"]
          ]
        },
        {
          typ: "text",
          html: "<p>Auch Zahlen haben Fälle. Am häufigsten brauchst du den Genitiv bei Uhrzeiten: <strong>с девяти́ до пяти́</strong> (von neun bis fünf), " +
            "<strong>до двух часо́в</strong> (bis zwei Uhr). Die Zahlen 5 bis 10 enden im Genitiv einfach auf <strong>-и</strong>.</p>"
        }
      ],
      merke: [
        "с … до … + Genitiv: с девяти́ до пяти́.",
        "двух, трёх, четырёх; пяти́, шести́ … (-и)."
      ],
      aufgaben: [
        { typ: "mc", satz: "Я рабо́таю с ___ до пяти́.", frage: "„Ich arbeite von neun bis fünf.“ Welche Form passt?", optionen: ["девяти́", "де́вять", "девя́тый", "девятью́"], richtig: 0, erklaerung: "с … до … + Genitiv." },
        { typ: "mc", satz: "Магази́н рабо́тает до ___ .", frage: "„Der Laden hat bis acht geöffnet.“ Welche Form passt?", optionen: ["восьми́", "во́семь", "восьмо́й"], richtig: 0, erklaerung: "до + Genitiv." },
        { typ: "mc", satz: "Я бу́ду до́ма по́сле ___ .", frage: "„Ich bin nach drei zu Hause.“ Welche Form passt?", optionen: ["трёх", "три", "тре́тий", "тро́е"], richtig: 0, erklaerung: "по́сле + Genitiv: трёх." },
        { typ: "input", satz: "с семи́ до десяти́", frage: "Übersetze ins Deutsche.", antworten: ["von sieben bis zehn", "von 7 bis 10", "von sieben bis zehn Uhr", "von 7 bis 10 Uhr"], erklaerung: "семь → семи́, де́сять → десяти́." },
        { typ: "reihenfolge", frage: "Bilde: „Von zwei bis vier.“", teile: ["С", "двух", "до", "четырёх."], erklaerung: "Genitiv: двух, четырёх." }
      ]
    },
    {
      titel: "Große Zahlen und дво́е, тро́е",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch"],
          zeilen: [
            ["ты́сяча, две ты́сячи, пять ты́сяч", "1000, 2000, 5000"],
            ["миллио́н, два миллио́на, пять миллио́нов", "1, 2, 5 Millionen"],
            ["У нас дво́е дете́й.", "Wir haben zwei Kinder."],
            ["У них тро́е дете́й.", "Sie haben drei Kinder."],
            ["Нас бы́ло че́тверо.", "Wir waren zu viert."]
          ]
        },
        {
          typ: "text",
          html: "<p>ты́сяча und миллио́н sind Nomen und zählen wie alle Nomen: две ты́сячи, пять ты́сяч. " +
            "Bei <strong>Kindern</strong> und Personengruppen sagt man oft <strong>дво́е, тро́е, че́тверо</strong> + Genitiv Mehrzahl: дво́е дете́й. " +
            "Das hörst du in jeder Familie, wenn nach den Kindern gefragt wird.</p>"
        }
      ],
      merke: [
        "две ты́сячи, пять ты́сяч.",
        "У нас дво́е / тро́е дете́й. = Wir haben zwei / drei Kinder."
      ],
      aufgaben: [
        { typ: "mc", satz: "Э́то сто́ит три ___ рубле́й.", frage: "„Das kostet 3000 Rubel.“ Was passt?", optionen: ["ты́сячи", "ты́сяч", "ты́сяча"], richtig: 0, erklaerung: "2–4: Genitiv Einzahl, ты́сячи." },
        { typ: "mc", satz: "В Ташке́нте живёт бо́льше двух ___ челове́к.", frage: "„In Taschkent leben mehr als zwei Millionen Menschen.“ Welche Form passt?", optionen: ["миллио́нов", "миллио́на", "миллио́н"], richtig: 0, erklaerung: "Nach двух (Genitiv) folgt hier Genitiv Mehrzahl: миллио́нов." },
        { typ: "mc", satz: "У мое́й сестры́ ___ дете́й.", frage: "„Meine Schwester hat zwei Kinder.“ Was passt?", optionen: ["дво́е", "два", "две", "второ́й"], richtig: 0, erklaerung: "Bei Kindern: дво́е дете́й." },
        { typ: "mc", satz: "Ско́лько у вас дете́й? – ___ : ма́льчик и две де́вочки.", frage: "„Drei: ein Junge und zwei Mädchen.“ Was passt?", optionen: ["Тро́е", "Три", "Тре́тий"], richtig: 0, erklaerung: "Bei Kindern: тро́е." },
        { typ: "input", satz: "У нас дво́е дете́й.", frage: "Übersetze ins Deutsche.", antworten: ["Wir haben zwei Kinder"], erklaerung: "дво́е + Genitiv Mehrzahl." },
        { typ: "reihenfolge", frage: "Bilde: „Das kostet fünftausend Sum.“", teile: ["Э́то", "сто́ит", "пять", "ты́сяч", "сумо́в."], erklaerung: "Ab 5: Genitiv Mehrzahl, ты́сяч." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Welche Angabe ist richtig?", optionen: ["Пя́того ма́я с девяти́ до пяти́.", "Пя́тое ма́я с де́вять до пять.", "Пя́тый май с девя́того до пя́того."], richtig: 0, erklaerung: "„am“: Genitiv; с … до … + Genitiv." },
      { typ: "input", satz: "Сего́дня пе́рвое января́.", frage: "Übersetze ins Deutsche.", antworten: ["Heute ist der erste Januar", "Heute ist der 1. Januar", "Heute ist Neujahr"], erklaerung: "пе́рвое января́ = der 1. Januar." }
    ]
  },
  wiederholung: [
    { lektion: "30", typ: "mc", satz: "Я ___ в шко́ле.", frage: "„Ich lerne in der Schule.“ Welche Form passt?", optionen: ["учу́сь", "учу́ся", "у́чится", "учу́"], richtig: 0, erklaerung: "Nach Vokal: -сь." },
    { lektion: "29", typ: "mc", satz: "Мой брат ___ меня́.", frage: "„Mein Bruder ist jünger als ich.“ Was passt?", optionen: ["моло́же", "молоде́е", "ста́рше", "молодо́й"], richtig: 0, erklaerung: "молодо́й → моло́же, dann Genitiv меня́." },
    { lektion: "18", typ: "mc", satz: "Мне два́дцать оди́н ___ .", frage: "„Ich bin 21.“ Was passt?", optionen: ["год", "го́да", "лет"], richtig: 0, erklaerung: "Endet auf 1: Grundform год." },
    { lektion: "16", typ: "mc", satz: "У меня́ пять ___ .", frage: "„Ich habe fünf Brüder.“ Welche Form passt?", optionen: ["бра́тьев", "бра́та", "брат", "бра́тья"], richtig: 0, erklaerung: "5–20: Genitiv Mehrzahl: пять бра́тьев." }
  ]
});
