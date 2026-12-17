// Lesetexte (P8): je Dialog eine kurze Geschichte mit bekannten Wörtern. Selbst geschrieben, Personen erfunden.
// Wird nach allen Lektionen geladen und hängt jedem Dialog einen Abschnitt „Lesetext“ an (am Ende, damit
// die Nummern der übrigen Abschnitte für die Häkchen gleich bleiben). Format: design/lektionsformat.md.
// woerter: nur einzelne Wörter (antippbar), Bedeutung so, wie sie im Text gemeint ist.
(function () {
  const TEXTE = {
    D1: {
      titel: "Bei Oma",
      saetze: [
        ["Приве́т! Меня́ зову́т Макс.", "Hallo! Ich heiße Max."],
        ["Э́то ба́бушка. Её зову́т Ни́на Петро́вна.", "Das ist Oma. Sie heißt Nina Petrowna."],
        ["Здра́вствуйте, Ни́на Петро́вна!", "Guten Tag, Nina Petrowna!"],
        ["О́чень прия́тно, Макс!", "Sehr erfreut, Max!"],
        ["А э́то Ди́ма. Он её внук.", "Und das ist Dima. Er ist ihr Enkel."],
        ["Приве́т, Ди́ма! Как дела́?", "Hallo, Dima! Wie geht's?"],
        ["Хорошо́, спаси́бо. А у тебя́?", "Gut, danke. Und dir?"],
        ["То́же хорошо́!", "Auch gut!"]
      ],
      woerter: { "её": "sie, ihr (Её зову́т = sie heißt, её внук = ihr Enkel)", "внук": "Enkel", "то́же": "auch" },
      aufgaben: [
        { typ: "mc", frage: "Wie heißt die Oma?", optionen: ["Ни́на Петро́вна", "Ди́ма", "Макс"], richtig: 0, erklaerung: "Её зову́т Ни́на Петро́вна." },
        { typ: "input", frage: "Wie fragt Max Dima nach dem Befinden? (zwei Wörter)", antworten: ["Как дела́"], erklaerung: "Как дела́? = Wie geht's?" },
        { typ: "input", frage: "Wie geht es Dima? (deutsch)", antworten: ["gut", "Gut, danke", "Es geht ihm gut", "ihm geht es gut"], erklaerung: "Хорошо́, спаси́бо." }
      ]
    },
    D2: {
      titel: "Unsere Familie",
      saetze: [
        ["Э́то моя́ семья́.", "Das ist meine Familie."],
        ["Мы живём в Ташке́нте.", "Wir wohnen in Taschkent."],
        ["Мой па́па рабо́тает, а ма́ма гото́вит.", "Mein Papa arbeitet, und Mama kocht."],
        ["Ба́бушка мно́го чита́ет.", "Oma liest viel."],
        ["Мой брат Ди́ма у́чится.", "Mein Bruder Dima geht zur Schule."],
        ["Он говори́т по-ру́сски и по-узбе́кски.", "Er spricht Russisch und Usbekisch."],
        ["Я рабо́таю до́ма.", "Ich arbeite zu Hause."],
        ["Ве́чером мы вме́сте пьём чай.", "Abends trinken wir zusammen Tee."]
      ],
      woerter: { "у́чится": "lernt, geht zur Schule", "по-узбе́кски": "auf Usbekisch", "ве́чером": "abends", "вме́сте": "zusammen" },
      aufgaben: [
        { typ: "mc", frage: "Was macht Mama?", optionen: ["Sie kocht.", "Sie arbeitet zu Hause.", "Sie liest viel."], richtig: 0, erklaerung: "ма́ма гото́вит = Mama kocht." },
        { typ: "input", satz: "Ба́бушка мно́го ___ .", frage: "Ergänze aus dem Text.", antworten: ["чита́ет"], erklaerung: "Ба́бушка мно́го чита́ет." },
        { typ: "input", frage: "Was trinkt die Familie abends? (deutsch)", antworten: ["Tee", "Sie trinken Tee"], erklaerung: "Ве́чером мы вме́сте пьём чай." }
      ]
    },
    D3: {
      titel: "Plov bei Oma",
      saetze: [
        ["Сего́дня ба́бушка гото́вит плов.", "Heute kocht Oma Plov."],
        ["Макс и Ди́ма помога́ют.", "Max und Dima helfen."],
        ["На столе́ хлеб, сала́т и фру́кты.", "Auf dem Tisch sind Brot, Salat und Obst."],
        ["Ба́бушка говори́т: «Сади́тесь! Прия́тного аппети́та!»", "Oma sagt: „Setzt euch! Guten Appetit!“"],
        ["Плов о́чень вку́сный.", "Der Plov ist sehr lecker."],
        ["– Ещё плов? – Да, спаси́бо, немно́го.", "– Noch Plov? – Ja, danke, ein bisschen."],
        ["Пото́м мы пьём зелёный чай.", "Danach trinken wir grünen Tee."],
        ["Я сыт. Всё бы́ло о́чень вку́сно!", "Ich bin satt. Alles war sehr lecker!"]
      ],
      woerter: { "помога́ют": "helfen", "столе́": "Tisch (на столе́ = auf dem Tisch)", "зелёный": "grün", "бы́ло": "war" },
      aufgaben: [
        { typ: "mc", frage: "Was kocht Oma?", optionen: ["Plov", "Suppe", "Salat"], richtig: 0, erklaerung: "Сего́дня ба́бушка гото́вит плов." },
        { typ: "input", satz: "Плов о́чень ___ .", frage: "„Der Plov ist sehr lecker.“ Ergänze.", antworten: ["вку́сный"], erklaerung: "плов ist männlich: вку́сный." },
        { typ: "input", frage: "Welchen Tee trinken sie danach? (deutsch)", antworten: ["grünen Tee", "grünen", "grüner Tee", "Grüntee", "grün"], erklaerung: "зелёный чай = grüner Tee." }
      ]
    },
    D4: {
      titel: "Auf dem Basar",
      saetze: [
        ["В суббо́ту Макс и тётя Ло́ла иду́т на база́р.", "Am Samstag gehen Max und Tante Lola auf den Basar."],
        ["На база́ре мно́го фру́ктов и овоще́й.", "Auf dem Basar gibt es viel Obst und Gemüse."],
        ["Ло́ла хо́чет купи́ть помидо́ры.", "Lola will Tomaten kaufen."],
        ["– Ско́лько сто́ят помидо́ры? – Де́сять ты́сяч.", "– Was kosten die Tomaten? – Zehntausend."],
        ["– Э́то до́рого! Мо́жно деше́вле?", "– Das ist teuer! Geht es billiger?"],
        ["– Ну хорошо́, во́семь ты́сяч.", "– Na gut, achttausend."],
        ["Макс покупа́ет большу́ю ды́ню.", "Max kauft eine große Melone."],
        ["До́ма все говоря́т: «Кака́я сла́дкая ды́ня!»", "Zu Hause sagen alle: „Was für eine süße Melone!“"]
      ],
      woerter: { "овоще́й": "Gemüse (Genitiv Plural)", "помидо́ры": "Tomaten", "деше́вле": "billiger", "ды́ню": "Melone (Akkusativ)", "ды́ня": "Melone", "сла́дкая": "süß" },
      aufgaben: [
        { typ: "mc", frage: "Wohin gehen Max und Lola?", optionen: ["Auf den Basar", "Ins Café", "Zu Oma"], richtig: 0, erklaerung: "иду́т на база́р." },
        { typ: "input", satz: "Ско́лько ___ помидо́ры?", frage: "Ergänze aus dem Text.", antworten: ["сто́ят"], erklaerung: "Mehrere Dinge: сто́ят." },
        { typ: "input", frage: "Für wie viel (Sum) kauft Lola die Tomaten am Ende? Schreib die Zahl.", antworten: ["8000", "achttausend"], erklaerung: "во́семь ты́сяч = 8000." }
      ]
    },
    D5: {
      titel: "Zu Besuch bei Tante Lola",
      saetze: [
        ["В воскресе́нье Макс идёт в го́сти к тёте Ло́ле.", "Am Sonntag geht Max zu Tante Lola zu Besuch."],
        ["Он покупа́ет торт и цветы́.", "Er kauft eine Torte und Blumen."],
        ["Тётя открыва́ет дверь: «Проходи́, Макс! Как я ра́да!»", "Die Tante öffnet die Tür: „Komm herein, Max! Wie ich mich freue!“"],
        ["– Э́то вам, тётя Ло́ла.", "– Das ist für Sie, Tante Lola."],
        ["– Спаси́бо! Не на́до бы́ло!", "– Danke! Das wäre doch nicht nötig gewesen!"],
        ["На столе́ уже́ чай и сла́дости.", "Auf dem Tisch stehen schon Tee und Süßigkeiten."],
        ["Тётя спра́шивает Ма́кса о семье́.", "Die Tante fragt Max nach der Familie."],
        ["Ве́чером Макс говори́т: «Спаси́бо за всё! Мне пора́.»", "Am Abend sagt Max: „Danke für alles! Ich muss gehen.“"]
      ],
      woerter: { "го́сти": "Gäste (в го́сти = zu Besuch)", "открыва́ет": "öffnet", "сла́дости": "Süßigkeiten", "спра́шивает": "fragt", "пора́": "es ist Zeit (Мне пора́ = ich muss gehen)" },
      aufgaben: [
        { typ: "mc", frage: "Was kauft Max?", optionen: ["Eine Torte und Blumen", "Brot und Tee", "Obst"], richtig: 0, erklaerung: "Он покупа́ет торт и цветы́." },
        { typ: "input", satz: "Э́то ___ , тётя Ло́ла.", frage: "Was sagt Max beim Schenken? Ergänze.", antworten: ["вам"], erklaerung: "Э́то вам = Das ist für Sie (Dativ)." },
        { typ: "input", satz: "Мне пора́.", frage: "Was bedeutet das?", antworten: ["Ich muss gehen", "Ich muss los", "Es ist Zeit für mich", "Ich muss jetzt gehen", "Ich muss jetzt los"], erklaerung: "Мне пора́ = Ich muss gehen." }
      ]
    },
    D6: {
      titel: "Ins Kino",
      saetze: [
        ["Ди́ма звони́т Ма́ксу.", "Dima ruft Max an."],
        ["– Приве́т! Что ты де́лаешь в суббо́ту?", "– Hallo! Was machst du am Samstag?"],
        ["– Пока́ не зна́ю. А что?", "– Weiß ich noch nicht. Warum?"],
        ["– Дава́й пойдём в кино́!", "– Lass uns ins Kino gehen!"],
        ["– Хоро́шая иде́я! Во ско́лько?", "– Gute Idee! Um wie viel Uhr?"],
        ["– В семь часо́в. Я бу́ду ждать тебя́ у кинотеа́тра.", "– Um sieben. Ich warte am Kino auf dich."],
        ["– Хорошо́. Е́сли я опозда́ю, я позвоню́.", "– Gut. Wenn ich mich verspäte, rufe ich an."],
        ["– До суббо́ты!", "– Bis Samstag!"]
      ],
      woerter: { "пока́": "vorerst (пока́ не = noch nicht)", "кинотеа́тра": "Kino (Gebäude, Genitiv)", "е́сли": "wenn, falls", "опозда́ю": "ich verspäte mich" },
      aufgaben: [
        { typ: "mc", frage: "Wann treffen sie sich?", optionen: ["Am Samstag um sieben", "Am Sonntag um sieben", "Am Samstag um acht"], richtig: 0, erklaerung: "в суббо́ту, в семь часо́в." },
        { typ: "input", satz: "Я бу́ду ___ тебя́.", frage: "„Ich werde auf dich warten.“ Ergänze.", antworten: ["ждать"], erklaerung: "бу́ду + Infinitiv: бу́ду ждать." },
        { typ: "input", frage: "Wohin wollen sie gehen? (deutsch)", antworten: ["ins Kino", "Kino"], erklaerung: "в кино́ = ins Kino." }
      ]
    },
    D7: {
      titel: "Mit dem Bus zum Basar",
      saetze: [
        ["Макс хо́чет пое́хать на база́р.", "Max will zum Basar fahren."],
        ["Он спра́шивает же́нщину: «Извини́те, как дое́хать до база́ра?»", "Er fragt eine Frau: „Entschuldigung, wie komme ich zum Basar?“"],
        ["– Сади́тесь на авто́бус но́мер пять.", "– Nehmen Sie den Bus Nummer fünf."],
        ["– А где остано́вка?", "– Und wo ist die Haltestelle?"],
        ["– Вон там, ря́дом с апте́кой.", "– Dort drüben, neben der Apotheke."],
        ["В авто́бусе мно́го люде́й.", "Im Bus sind viele Leute."],
        ["Макс выхо́дит на тре́тьей остано́вке.", "Max steigt an der dritten Haltestelle aus."],
        ["База́р уже́ бли́зко, и он идёт пешко́м.", "Der Basar ist schon nah, und er geht zu Fuß."]
      ],
      woerter: { "дое́хать": "hinkommen (mit Fahrzeug)", "остано́вка": "Haltestelle", "остано́вке": "Haltestelle (Präpositiv)", "апте́кой": "Apotheke (Instrumental)", "вон": "dort (вон там = dort drüben)" },
      aufgaben: [
        { typ: "mc", frage: "Womit fährt Max?", optionen: ["Mit dem Bus", "Mit dem Taxi", "Mit der Metro"], richtig: 0, erklaerung: "Сади́тесь на авто́бус." },
        { typ: "input", satz: "Где ___ ?", frage: "„Wo ist die Haltestelle?“ Ergänze.", antworten: ["остано́вка"], erklaerung: "остано́вка = Haltestelle." },
        { typ: "input", frage: "Wie legt Max das letzte Stück zurück? (deutsch)", antworten: ["zu Fuß", "Er geht zu Fuß", "er läuft"], erklaerung: "он идёт пешко́м = er geht zu Fuß." }
      ]
    },
    D8: {
      titel: "Dima ist krank",
      saetze: [
        ["У Ди́мы боли́т голова́.", "Dima hat Kopfschmerzen."],
        ["Ма́ма говори́т: «У тебя́ температу́ра! Иди́ к врачу́!»", "Mama sagt: „Du hast Fieber! Geh zum Arzt!“"],
        ["Врач говори́т: «Ничего́ стра́шного. Э́то просту́да.»", "Der Arzt sagt: „Nichts Schlimmes. Das ist eine Erkältung.“"],
        ["«Пе́йте мно́го ча́я и отдыха́йте.»", "„Trinken Sie viel Tee und ruhen Sie sich aus.“"],
        ["В апте́ке Ди́ма покупа́ет лека́рство.", "In der Apotheke kauft Dima ein Medikament."],
        ["Че́рез три дня ему́ уже́ лу́чше.", "Nach drei Tagen geht es ihm schon besser."],
        ["В суббо́ту он опя́ть игра́ет в футбо́л с друзья́ми.", "Am Samstag spielt er wieder mit Freunden Fußball."]
      ],
      woerter: { "стра́шного": "schlimm (Ничего́ стра́шного = nichts Schlimmes)", "просту́да": "Erkältung", "отдыха́йте": "ruhen Sie sich aus", "че́рез": "nach, in (zeitlich)", "лу́чше": "besser", "опя́ть": "wieder" },
      aufgaben: [
        { typ: "mc", frage: "Was hat Dima?", optionen: ["Eine Erkältung", "Bauchschmerzen", "Zahnschmerzen"], richtig: 0, erklaerung: "Э́то просту́да." },
        { typ: "input", satz: "У Ди́мы ___ голова́.", frage: "Ergänze aus dem Text.", antworten: ["боли́т"], erklaerung: "Ein Körperteil: боли́т." },
        { typ: "input", frage: "Was macht Dima am Samstag? (deutsch)", antworten: ["Er spielt Fußball", "Fußball spielen", "Fußball", "Er spielt mit Freunden Fußball", "Er spielt wieder Fußball"], erklaerung: "игра́ет в футбо́л = spielt Fußball." }
      ]
    },
    D9: {
      titel: "Nouruz",
      saetze: [
        ["Два́дцать пе́рвого ма́рта – Навру́з.", "Am einundzwanzigsten März ist Nouruz."],
        ["Вся семья́ собира́ется у ба́бушки.", "Die ganze Familie kommt bei Oma zusammen."],
        ["Же́нщины гото́вят плов и сала́ты.", "Die Frauen kochen Plov und Salate."],
        ["Де́ти игра́ют во дворе́.", "Die Kinder spielen im Hof."],
        ["Де́душка говори́т тост: «За здоро́вье! За весну́!»", "Opa spricht einen Trinkspruch: „Auf die Gesundheit! Auf den Frühling!“"],
        ["Все поздравля́ют друг дру́га: «С Навру́зом!»", "Alle gratulieren einander: „Frohes Nouruz!“"],
        ["Макс говори́т ба́бушке: «Жела́ю вам здоро́вья и сча́стья!»", "Max sagt zu Oma: „Ich wünsche Ihnen Gesundheit und Glück!“"],
        ["Ба́бушка улыба́ется.", "Oma lächelt."]
      ],
      woerter: { "собира́ется": "kommt zusammen", "дворе́": "Hof (во дворе́ = im Hof)", "весну́": "Frühling (Akkusativ)", "дру́га": "einander (друг дру́га)", "улыба́ется": "lächelt" },
      aufgaben: [
        { typ: "mc", frage: "Wann ist Nouruz?", optionen: ["Am 21. März", "Am 8. März", "Am 1. Januar"], richtig: 0, erklaerung: "Два́дцать пе́рвого ма́рта." },
        { typ: "input", satz: "Жела́ю вам ___ и сча́стья!", frage: "Ergänze den Wunsch aus dem Text.", antworten: ["здоро́вья"], erklaerung: "жела́ть + Genitiv: здоро́вья." },
        { typ: "input", frage: "Wo spielen die Kinder? (deutsch)", antworten: ["im Hof", "Hof", "draußen im Hof"], erklaerung: "во дворе́ = im Hof." }
      ]
    },
    D10: {
      titel: "Oma erzählt",
      saetze: [
        ["Макс звони́т ба́бушке по ви́део.", "Max ruft Oma per Video an."],
        ["– Ба́бушка, расскажи́, как ты жила́ ра́ньше!", "– Oma, erzähl, wie du früher gelebt hast!"],
        ["– Когда́ я была́ ма́ленькой, мы жи́ли в дере́вне.", "– Als ich klein war, haben wir in einem Dorf gewohnt."],
        ["У нас был большо́й сад.", "Wir hatten einen großen Garten."],
        ["Ка́ждое у́тро я помога́ла ма́ме.", "Jeden Morgen habe ich Mama geholfen."],
        ["Ле́том мы е́ли фру́кты пря́мо из са́да.", "Im Sommer haben wir Obst direkt aus dem Garten gegessen."],
        ["Я ча́сто вспомина́ю то вре́мя.", "Ich denke oft an diese Zeit zurück."],
        ["– Я скуча́ю по тебе́, ба́бушка! – И я по тебе́!", "– Ich vermisse dich, Oma! – Und ich dich!"]
      ],
      woerter: { "ви́део": "Video (по ви́део = per Video)", "расскажи́": "erzähl", "дере́вне": "Dorf (Präpositiv)", "сад": "Garten", "са́да": "Garten (Genitiv)", "пря́мо": "direkt", "вспомина́ю": "ich erinnere mich an" },
      aufgaben: [
        { typ: "mc", frage: "Wo hat Oma als Kind gewohnt?", optionen: ["In einem Dorf", "In Taschkent", "In Moskau"], richtig: 0, erklaerung: "мы жи́ли в дере́вне." },
        { typ: "input", satz: "Когда́ я была́ ___ , …", frage: "Ergänze aus dem Text.", antworten: ["ма́ленькой"], erklaerung: "была́ + Instrumental: ма́ленькой." },
        { typ: "input", frage: "Was hatte die Familie? (deutsch)", antworten: ["einen großen Garten", "großen Garten", "einen Garten", "Garten", "großer Garten"], erklaerung: "У нас был большо́й сад." }
      ]
    }
  };
  (window.LEKTIONEN || []).forEach(function (l) {
    const t = TEXTE[l.id];
    if (!t) return;
    l.abschnitte.push({
      titel: "Lesetext: " + t.titel,
      erklaerung: [{ typ: "lesetext", saetze: t.saetze, woerter: t.woerter }],
      aufgaben: t.aufgaben
    });
  });
})();
