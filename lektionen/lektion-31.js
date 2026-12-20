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
            ["1", "пе́рв<b>ый</b>", "6", "шест<b>о́й</b>"],
            ["2", "втор<b>о́й</b>", "7", "седьм<b>о́й</b>"],
            ["3", "тре́т<b>ий</b>", "8", "восьм<b>о́й</b>"],
            ["4", "четвёрт<b>ый</b>", "9", "девя́т<b>ый</b>"],
            ["5", "пя́т<b>ый</b>", "10", "деся́т<b>ый</b>"]
          ]
        },
        {
          typ: "text",
          html: "<p>Ordnungszahlen sind <strong>Adjektive</strong> und bekommen deren Endungen: пе́рвый раз (das erste Mal), втора́я неде́ля, на пя́том этаже́ (im fünften Stock, russisch gezählt). " +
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
        { typ: "raster", frage: "Schreibe die Ordnungszahl (männlich).", kopf: ["Zahl", "der …"], zeilen: [["2", ["второ́й"]], ["3", ["тре́тий"]], ["5", ["пя́тый"]], ["7", ["седьмо́й"]], ["10", ["деся́тый"]]], erklaerung: "Ordnungszahlen sind Adjektive auf -ый / -о́й; тре́тий ist besonders, семь → седьмо́й mit д." },
        { typ: "mc", wort: "седьмо́й", frage: "Was bedeutet das?", optionen: ["der siebte", "der sechste", "der achte", "siebzig"], richtig: 0, erklaerung: "семь → седьмо́й (mit д)." },
        { typ: "mc", satz: "Я здесь ___ раз.", frage: "„Ich bin zum ersten Mal hier.“ Was passt?", optionen: ["пе́рвый", "оди́н", "пе́рвая"], richtig: 0, erklaerung: "раз ist männlich: пе́рвый раз." },
        { typ: "input", satz: "Мы живём на ___ этаже́.", frage: "„Wir wohnen im dritten Stock (russisch gezählt).“ Setze тре́тий in der richtigen Form ein.", antworten: ["тре́тьем"], erklaerung: "на + Präpositiv: на тре́тьем этаже́." },
        { typ: "input", satz: "Э́то моя́ ___ неде́ля в Москве́.", frage: "„Das ist meine zweite Woche in Moskau.“ Setze второ́й in der richtigen Form ein.", antworten: ["втора́я"], erklaerung: "неде́ля ist weiblich: втора́я (Adjektivendung -ая)." },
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
            ["Сего́дня пе́рв<b>ое</b> ма́<b>я</b>.", "Heute ist der erste Mai."],
            ["Сего́дня два́дцать пя́т<b>ое</b> декабр<b>я́</b>.", "Heute ist der 25. Dezember."],
            ["Когда́ у тебя́ день рожде́ния?", "Wann hast du Geburtstag?"],
            ["Пя́т<b>ого</b> ма́рт<b>а</b>.", "Am fünften März."],
            ["Я роди́лся деся́т<b>ого</b> ию́н<b>я</b>.", "Ich (Mann) bin am 10. Juni geboren."]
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
        { typ: "input", satz: "Сего́дня ___ ма́я.", frage: "„Heute ist der erste Mai.“ Setze die Ordnungszahl ein.", antworten: ["пе́рвое"], erklaerung: "Datum: sächlich (gemeint ist число́), пе́рвое." },
        { typ: "input", satz: "Сего́дня пя́тое ___ .", frage: "„Heute ist der 5. Juni.“ Setze ию́нь in der richtigen Form ein.", antworten: ["ию́ня"], erklaerung: "Monat im Genitiv: ию́нь → ию́ня." },
        { typ: "input", satz: "Мой день рожде́ния ___ ма́рта.", frage: "„Mein Geburtstag ist am achten März.“ Setze die Ordnungszahl ein.", antworten: ["восьмо́го"], erklaerung: "„am …“: Ordnungszahl im Genitiv, восьмо́го." },
        { typ: "mc", frage: "Wie fragst du nach dem Datum?", optionen: ["Како́е сего́дня число́?", "Ско́лько сего́дня?", "Како́й сего́дня день?"], richtig: 0, erklaerung: "Како́й сего́дня день? fragt nach dem Wochentag." },
        { typ: "mc", satz: "Сего́дня тре́тье ___ .", frage: "„Heute ist der 3. Januar.“ Welche Form passt?", optionen: ["января́", "янва́ря", "янва́рь", "январе́"], richtig: 0, erklaerung: "янва́рь → января́, Betonung auf der Endung." },
        { typ: "input", satz: "Сего́дня деся́тое ию́ля.", frage: "Übersetze ins Deutsche.", antworten: ["Heute ist der zehnte Juli", "Heute ist der 10. Juli", "Heute ist der 10 Juli"], erklaerung: "деся́тое = der zehnte." },
        { typ: "reihenfolge", frage: "Bilde: „Ich habe am zweiten Mai Geburtstag.“", teile: ["У", "меня́", "день", "рожде́ния", "второ́го", "ма́я."], alternativ: [["Второ́го", "ма́я", "у", "меня́", "день", "рожде́ния."]], erklaerung: "„am“: Genitiv, второ́го ма́я. Auch „Второ́го ма́я у меня́ день рожде́ния.“ ist möglich." },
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
            ["1", "одн<b>ого́</b> / одн<b>о́й</b>", "6", "шест<b>и́</b>"],
            ["2", "дв<b>ух</b>", "7", "сем<b>и́</b>"],
            ["3", "тр<b>ёх</b>", "8", "восьм<b>и́</b>"],
            ["4", "четыр<b>ёх</b>", "9", "девят<b>и́</b>"],
            ["5", "пят<b>и́</b>", "10", "десят<b>и́</b>"]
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
        { typ: "luecken", text: "Я рабо́таю с {1} до {2}.", frage: "„Ich arbeite von neun bis fünf.“ Setze die Zahlen ein.", luecken: [["девяти́"], ["пяти́"]], erklaerung: "с … до … + Genitiv: де́вять → девяти́, пять → пяти́." },
        { typ: "input", satz: "Магази́н рабо́тает до ___ .", frage: "„Der Laden hat bis acht geöffnet.“ Setze во́семь in der richtigen Form ein.", antworten: ["восьми́"], erklaerung: "до + Genitiv: во́семь → восьми́." },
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
            ["ты́сяча, две ты́сяч<b>и</b>, пять ты́сяч", "1000, 2000, 5000"],
            ["миллио́н, два миллио́н<b>а</b>, пять миллио́н<b>ов</b>", "1, 2, 5 Millionen"],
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
        { typ: "input", satz: "Э́то сто́ит три ___ рубле́й.", frage: "„Das kostet 3000 Rubel.“ Setze ты́сяча in der richtigen Form ein.", antworten: ["ты́сячи"], erklaerung: "2–4: Genitiv Einzahl, ты́сячи." },
        { typ: "mc", satz: "В Ташке́нте живёт бо́льше двух ___ челове́к.", frage: "„In Taschkent leben mehr als zwei Millionen Menschen.“ Welche Form passt?", optionen: ["миллио́нов", "миллио́на", "миллио́н"], richtig: 0, erklaerung: "Nach двух (Genitiv) folgt hier Genitiv Mehrzahl: миллио́нов." },
        { typ: "mc", satz: "У мое́й сестры́ ___ дете́й.", frage: "„Meine Schwester hat zwei Kinder.“ Was passt?", optionen: ["дво́е", "два", "две", "второ́й"], richtig: 0, erklaerung: "Bei Kindern: дво́е дете́й." },
        { typ: "mc", satz: "Ско́лько у вас дете́й? – ___ : ма́льчик и две де́вочки.", frage: "„Drei: ein Junge und zwei Mädchen.“ Was passt?", optionen: ["Тро́е", "Три", "Тре́тий"], richtig: 0, erklaerung: "Bei Kindern: тро́е." },
        { typ: "input", satz: "У нас дво́е дете́й.", frage: "Übersetze ins Deutsche.", antworten: ["Wir haben zwei Kinder"], erklaerung: "дво́е + Genitiv Mehrzahl." },
        { typ: "reihenfolge", frage: "Bilde: „Das kostet fünftausend Sum.“", teile: ["Э́то", "сто́ит", "пять", "ты́сяч", "сумо́в."], erklaerung: "Ab 5: Genitiv Mehrzahl, ты́сяч." }
      ]
    },
    {
      titel: "Halb drei, Viertel vor drei: Uhrzeit im Alltag",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Im Alltag sagt man die Uhrzeit oft anders als „два часа́ три́дцать мину́т“. Wie beim deutschen „halb drei“ zählt man auf die <strong>nächste Stunde</strong> hin, mit der Ordnungszahl im Genitiv.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Uhr", "Russisch", "wörtlich"],
          zeilen: [
            ["2:30", "полови́на тре́тьего", "Hälfte der dritten"],
            ["2:15", "че́тверть тре́тьего", "Viertel der dritten"],
            ["2:10", "де́сять мину́т тре́тьего", "zehn Minuten der dritten"],
            ["2:45", "без че́тверти три", "ohne Viertel drei"],
            ["2:55", "без пяти́ три", "ohne fünf drei"]
          ]
        },
        {
          typ: "text",
          html: "<p>um halb drei = <strong>в полови́не тре́тьего</strong>, um Viertel vor drei = без че́тверти три (ohne в). " +
            "Die Tageszeit steht im Genitiv dahinter: в семь часо́в <strong>ве́чера</strong> (19 Uhr), в три часа́ <strong>дня</strong> (15 Uhr), в шесть часо́в <strong>утра́</strong>.</p>"
        }
      ],
      merke: [
        "halb drei = полови́на тре́тьего (Ordnungszahl der nächsten Stunde im Genitiv).",
        "Viertel vor drei = без че́тверти три, fünf vor drei = без пяти́ три.",
        "um halb drei = в полови́не тре́тьего; в семь часо́в ве́чера = um 19 Uhr."
      ],
      aufgaben: [
        { typ: "input", frage: "Wie sagt man 4:30 im Alltag? (halb fünf)", antworten: ["полови́на пя́того"], erklaerung: "Hälfte der fünften: полови́на пя́того." },
        { typ: "input", frage: "Wie sagt man 5:45 im Alltag? (Viertel vor sechs)", antworten: ["без че́тверти шесть"], erklaerung: "без че́тверти + volle Stunde." },
        { typ: "mc", frage: "„um acht Uhr abends“", optionen: ["в во́семь часо́в ве́чера", "в во́семь часо́в ве́чер", "во́семь часо́в ве́чером"], richtig: 0, erklaerung: "Tageszeit im Genitiv: ве́чера." },
        { typ: "input", satz: "Сейча́с че́тверть второ́го.", frage: "Übersetze ins Deutsche.", antworten: ["Es ist Viertel nach eins", "Jetzt ist es Viertel nach eins", "Es ist viertel zwei", "Es ist jetzt Viertel nach eins"], erklaerung: "че́тверть второ́го = Viertel der zweiten Stunde = 1:15." },
        { typ: "input", satz: "Встре́тимся в ___ тре́тьего.", frage: "„Treffen wir uns um halb drei.“ Ergänze.", antworten: ["полови́не"], erklaerung: "um halb … = в полови́не …" }
      ]
    },
    {
      titel: "Jahreszahlen: в … году́",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Bei Jahreszahlen ist nur die <strong>letzte Zahl</strong> eine Ordnungszahl, alles davor bleibt unverändert. „im Jahr …“ = в + Präpositiv: в … году́.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Jahr", "im Jahr …"],
          zeilen: [
            ["2026", "в две ты́сячи два́дцать <b>шесто́м</b> году́"],
            ["2000", "в двухты́сячном году́"],
            ["1990", "в ты́сяча девятьсо́т <b>девяно́стом</b> году́"],
            ["1985", "в ты́сяча девятьсо́т во́семьдесят <b>пя́том</b> году́"]
          ]
        },
        {
          typ: "text",
          html: "<p>Я роди́лся в ты́сяча девятьсо́т девяно́стом году́. (Ich bin 1990 geboren, Frau: родила́сь.) Frage: <strong>В како́м году́?</strong> " +
            "Mit Datum steht das Jahr im Genitiv: пе́рвого ма́я две ты́сячи два́дцать шесто́го го́да.</p>"
        }
      ],
      merke: [
        "Nur die letzte Zahl ist Ordnungszahl: в две ты́сячи два́дцать шесто́м году́.",
        "В како́м году́? = In welchem Jahr?",
        "Я роди́лся / родила́сь в … году́."
      ],
      aufgaben: [
        { typ: "input", satz: "Я роди́лся в ты́сяча девятьсо́т ___ году́.", frage: "„Ich bin 1990 geboren.“ Ergänze die letzte Zahl.", antworten: ["девяно́стом"], erklaerung: "Ordnungszahl im Präpositiv: девяно́стом." },
        { typ: "input", frage: "„In welchem Jahr?“ Schreib es auf Russisch.", antworten: ["В како́м году́"], erklaerung: "в + Präpositiv: в како́м году́." },
        { typ: "mc", frage: "„im Jahr 2026“", optionen: ["в две ты́сячи два́дцать шесто́м году́", "в две ты́сячи два́дцать шесть году́", "в два́дцать шесто́й год"], richtig: 0, erklaerung: "Nur шесть wird zur Ordnungszahl: шесто́м." },
        { typ: "input", satz: "Она́ родила́сь в две ты́сячи пя́том году́.", frage: "Übersetze ins Deutsche.", antworten: ["Sie ist 2005 geboren", "Sie wurde 2005 geboren", "Sie ist im Jahr 2005 geboren", "Sie wurde im Jahr 2005 geboren"], erklaerung: "две ты́сячи пя́том = 2005." }
      ]
    },
    {
      titel: "о́ба, полтора́, полчаса́",
      erklaerung: [
        {
          typ: "tabelle",
          kopf: ["Russisch", "Deutsch", "Danach"],
          zeilen: [
            ["о́ба (m, n) / о́бе (f)", "beide", "wie два: о́ба бра́та, о́бе сестры́"],
            ["полтора́ (m, n) / полторы́ (f)", "anderthalb", "Genitiv Einzahl: полтора́ часа́, полторы́ неде́ли"],
            ["полчаса́, полго́да", "eine halbe Stunde, ein halbes Jahr", "ein Wort"],
            ["полови́на", "die Hälfte", "+ Genitiv: полови́на то́рта"]
          ]
        },
        {
          typ: "text",
          html: "<p>Мы о́ба из Герма́нии. (Wir sind beide aus Deutschland.) Я ждал полчаса́. (Ich habe eine halbe Stunde gewartet.)</p>"
        }
      ],
      merke: [
        "о́ба бра́та, о́бе сестры́ (wie два / две).",
        "полтора́ часа́, полторы́ неде́ли = anderthalb …",
        "полчаса́ = eine halbe Stunde, полови́на + Genitiv = die Hälfte."
      ],
      aufgaben: [
        { typ: "mc", frage: "„beide Schwestern“", optionen: ["о́бе сестры́", "о́ба сестры́", "о́бе сестёр"], richtig: 0, erklaerung: "weiblich: о́бе, danach Genitiv Einzahl wie bei две." },
        { typ: "input", frage: "„eine halbe Stunde“ auf Russisch", antworten: ["полчаса́"], erklaerung: "пол- + час im Genitiv: полчаса́." },
        { typ: "input", satz: "Я ждал ___ часа́.", frage: "„Ich habe anderthalb Stunden gewartet.“ Ergänze.", antworten: ["полтора́"], erklaerung: "час ist männlich: полтора́ часа́." },
        { typ: "input", satz: "У меня́ два бра́та, о́ба живу́т в Ташке́нте.", frage: "Übersetze ins Deutsche.", antworten: ["Ich habe zwei Brüder, beide wohnen in Taschkent", "Ich habe zwei Brüder, beide leben in Taschkent"], erklaerung: "о́ба = beide (männlich)." }
      ]
    },
    {
      titel: "Zahlen in allen Fällen: с двумя́, о пяти́",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Auch die Zahlen selbst haben Fälle. In diesen Fällen steht das Nomen danach im selben Fall in der Mehrzahl: <strong>с двумя́ сыновья́ми, о пяти́ кни́гах</strong>. Ab 5 gehen die Zahlen wie дверь (-и, -ью).</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Fall", "2", "3", "4", "5"],
          zeilen: [
            ["Nominativ", "два / две", "три", "четы́ре", "пять"],
            ["Genitiv", "двух", "трёх", "четырёх", "пяти́"],
            ["Dativ", "двум", "трём", "четырём", "пяти́"],
            ["Instrumental", "двумя́", "тремя́", "четырьмя́", "пятью́"],
            ["Präpositiv", "о двух", "о трёх", "о четырёх", "о пяти́"]
          ]
        },
        {
          typ: "text",
          html: "<p>Der Akkusativ ist bei Sachen wie der Nominativ (Я купи́л две кни́ги). Bei Personen von 2 bis 4 wie der Genitiv: Я ви́жу двух бра́тьев.</p>"
        }
      ],
      merke: [
        "двух, двум, двумя́, о двух (трёх, трём, тремя́ …).",
        "Ab 5 wie дверь: пяти́, пятью́.",
        "Nomen im selben Fall, Mehrzahl: с двумя́ сыновья́ми, о пяти́ кни́гах."
      ],
      aufgaben: [
        { typ: "raster", frage: "Setze два in den Fall.", kopf: ["Fall", "два"], zeilen: [["Genitiv", ["двух"]], ["Dativ", ["двум"]], ["Instrumental", ["двумя́"]], ["Präpositiv", ["двух"]]], erklaerung: "двух, двум, двумя́, о двух." },
        { typ: "input", satz: "Он живёт с ___ сыновья́ми.", frage: "„Er wohnt mit zwei Söhnen.“ Ergänze.", antworten: ["двумя́"], erklaerung: "с + Instrumental: двумя́." },
        { typ: "input", satz: "Мы говори́ли о ___ кни́гах.", frage: "„Wir sprachen über fünf Bücher.“ Ergänze.", antworten: ["пяти́"], erklaerung: "о + Präpositiv: пяти́." },
        { typ: "input", satz: "Я звоню́ ___ друзья́м.", frage: "„Ich rufe drei Freunde an.“ (звони́ть + Dativ)", antworten: ["трём"], erklaerung: "Dativ: трём друзья́м." },
        { typ: "mc", frage: "„mit vier Freunden“", optionen: ["с четырьмя́ друзья́ми", "с четы́ре друзья́ми", "с четырёх друзе́й"], richtig: 0, erklaerung: "с + Instrumental: четырьмя́ друзья́ми." }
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
