// Dialog 3: Essen und Trinken am Tisch. Titel, Ziel, Niveau und Block stehen in index.js.
// Nur Grammatik aus Lektion 1 bis 12. Wörter: Block 1 bis 15 (neu aus Block 15: мя́со, рис, плов, сала́т, ко́фе, таре́лка,
// ча́шка, ло́жка, ви́лка, нож, вку́сно, обе́д, у́жин, ку́шать, лепёшка, голо́дный, сы́тый).
// Als feste Wendungen eingeführt: Сади́тесь, Бери́те, Ку́шайте, Прия́тного аппети́та, сыт/сыта́, Ещё?
// Personen und Namen sind erfunden.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "D3",
  einleitung:
    "<p>Essen ist in russischsprachigen und usbekischen Familien ein großes Thema: Gäste werden reichlich bewirtet, und es wird oft mehrmals angeboten. " +
    "Hier lernst du, wie du bei Tisch annimmst, höflich ablehnst und das Essen lobst. Grammatisch brauchst du vor allem den Akkusativ aus Lektion 12.</p>",
  abschnitte: [
    {
      titel: "Zu Gast beim Abendessen",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Max ist bei Natalja Iwanowna zum Abendessen eingeladen. Sie siezen sich.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["", "Russisch", "Deutsch"],
          zeilen: [
            ["N. I.", "Макс, сади́тесь, пожа́луйста!", "Max, setzen Sie sich bitte!"],
            ["Max", "Спаси́бо! О, плов!", "Danke! Oh, Plov!"],
            ["N. I.", "Вы лю́бите плов?", "Mögen Sie Plov?"],
            ["Max", "Да, о́чень люблю́!", "Ja, sehr gern!"],
            ["N. I.", "Бери́те лепёшку, сала́т. Ку́шайте!", "Nehmen Sie Fladenbrot, Salat. Greifen Sie zu!"],
            ["Max", "Спаси́бо. О́чень вку́сно!", "Danke. Sehr lecker!"],
            ["N. I.", "Ещё плов?", "Noch Plov?"],
            ["Max", "Нет, спаси́бо, я уже́ сыт.", "Nein, danke, ich bin schon satt."],
            ["N. I.", "А чай и́ли ко́фе?", "Und Tee oder Kaffee?"],
            ["Max", "Чай, пожа́луйста.", "Tee, bitte."]
          ]
        },
        {
          typ: "text",
          html: "<p><strong>Сади́тесь</strong>, <strong>Бери́те</strong> und <strong>Ку́шайте</strong> sind höfliche Aufforderungen (Befehlsform mit вы). Lerne sie als feste Wendungen. " +
            "ку́шать ist ein freundliches, familiäres Wort für „essen“, typisch für Gastgeber.</p>" +
            "<p><strong>сыт</strong> (satt) sagt ein Mann, eine Frau sagt <strong>сыта́</strong>. Das ist eine Kurzform von сы́тый, wie рад (froh) in Lektion 13.</p>"
        }
      ],
      merke: [
        "Сади́тесь! Бери́те! Ку́шайте! = Setzen Sie sich! Nehmen Sie! Greifen Sie zu!",
        "О́чень вку́сно! = Sehr lecker!",
        "Нет, спаси́бо, я уже́ сыт (Frau: сыта́)."
      ],
      links: [{ typ: "detail", ziel: "gast", text: "Ausführlich erklärt: Gast sein in russisch-usbekischen Familien" }],
      aufgaben: [
        { typ: "mc", satz: "Макс, сади́тесь, пожа́луйста!", frage: "Was bedeutet das?", optionen: ["Max, setzen Sie sich bitte!", "Max, essen Sie bitte!", "Max, kommen Sie bitte!"], richtig: 0, erklaerung: "Сади́тесь = Setzen Sie sich." },
        { typ: "mc", satz: "Ещё плов?", frage: "Max ist satt. Was antwortet er höflich?", optionen: ["Нет, спаси́бо, я уже́ сыт.", "Нет, не вку́сно.", "Да, я голо́дный."], richtig: 0, erklaerung: "Höflich ablehnen: Нет, спаси́бо, я уже́ сыт." },
        { typ: "mc", frage: "Lena ist satt. Was sagt sie?", optionen: ["Я уже́ сыта́.", "Я уже́ сыт.", "Я уже́ сы́тый."], richtig: 0, erklaerung: "Frauen sagen сыта́, Männer сыт." },
        { typ: "mc", satz: "Бери́те лепёшку!", frage: "Warum heißt es лепёшку und nicht лепёшка?", optionen: ["Akkusativ: was nimmt man?", "Mehrzahl", "Präpositiv nach Бери́те"], richtig: 0, erklaerung: "Was soll man nehmen? Akkusativ: -а → -у." },
        { typ: "mc", satz: "Вы лю́бите плов?", frage: "Warum bleibt плов unverändert?", optionen: ["Männliches Ding: Akkusativ wie Grundform", "Weil es ein Fremdwort ist", "Weil es Mehrzahl ist"], richtig: 0, erklaerung: "Männliche Dinge ändern sich im Akkusativ nicht." },
        { typ: "input", satz: "О́чень вку́сно!", frage: "Übersetze ins Deutsche.", antworten: ["Sehr lecker", "Sehr gut", "Sehr köstlich", "Schmeckt sehr gut", "Das schmeckt sehr gut", "Das ist sehr lecker"], erklaerung: "вку́сно = lecker." },
        { typ: "input", satz: "Чай и́ли ко́фе?", frage: "Übersetze ins Deutsche.", antworten: ["Tee oder Kaffee"], erklaerung: "и́ли = oder." },
        { typ: "reihenfolge", frage: "Bilde: „Nein, danke, ich bin schon satt.“ (Mann)", teile: ["Нет,", "спаси́бо,", "я", "уже́", "сыт."], erklaerung: "уже́ = schon, сыт = satt." },
        { typ: "reihenfolge", frage: "Bring den Gesprächsteil in die richtige Reihenfolge.", teile: ["Вы лю́бите плов?", "Да, о́чень люблю́!", "Бери́те лепёшку, сала́т. Ку́шайте!"], erklaerung: "Frage, Antwort, Aufforderung." }
      ]
    },
    {
      titel: "Frühstück mit dem Cousin",
      erklaerung: [
        {
          typ: "text",
          html: "<p>Am nächsten Morgen frühstückt Max mit Dima. Die beiden duzen sich.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["", "Russisch", "Deutsch"],
          zeilen: [
            ["Dima", "До́брое у́тро! Ты голо́дный?", "Guten Morgen! Hast du Hunger?"],
            ["Max", "Да, о́чень! Что есть?", "Ja, sehr! Was gibt es?"],
            ["Dima", "Есть лепёшка, сала́т и ко́фе.", "Es gibt Fladenbrot, Salat und Kaffee."],
            ["Max", "Отли́чно! А где нож?", "Super! Und wo ist das Messer?"],
            ["Dima", "Вот он. И ви́лка на столе́.", "Hier ist es. Und die Gabel liegt auf dem Tisch."],
            ["Max", "Спаси́бо. Ты не ешь?", "Danke. Isst du nicht?"],
            ["Dima", "Нет, я пью то́лько ко́фе.", "Nein, ich trinke nur Kaffee."],
            ["Max", "Прия́тного аппети́та!", "Guten Appetit!"]
          ]
        },
        {
          typ: "text",
          html: "<p><strong>Есть …</strong> am Satzanfang heißt hier „Es gibt …“ (Lektion 8). Ты не ешь? kommt dagegen von есть „essen“. " +
            "<strong>Прия́тного аппети́та!</strong> heißt „Guten Appetit!“. <strong>Отли́чно!</strong> = Super, ausgezeichnet.</p>" +
            "<p>Die Mahlzeiten: <strong>за́втрак</strong> (Frühstück), <strong>обе́д</strong> (Mittagessen), <strong>у́жин</strong> (Abendessen).</p>"
        }
      ],
      merke: [
        "Ты голо́дный? = Hast du Hunger? (wörtlich „Bist du hungrig?“)",
        "Что есть? – Есть … = Was gibt es? – Es gibt …",
        "Прия́тного аппети́та! = Guten Appetit!"
      ],
      aufgaben: [
        { typ: "mc", satz: "Ты голо́дный?", frage: "Was bedeutet das?", optionen: ["Hast du Hunger?", "Bist du satt?", "Isst du gern?"], richtig: 0, erklaerung: "голо́дный = hungrig." },
        { typ: "mc", satz: "Есть лепёшка, сала́т и ко́фе.", frage: "Was bedeutet есть hier?", optionen: ["es gibt", "essen", "ist"], richtig: 0, erklaerung: "Am Satzanfang vor Dingen: есть = es gibt." },
        { typ: "mc", satz: "А где нож? – Вот ___ .", frage: "Welches Pronomen passt?", optionen: ["он", "она́", "оно́"], richtig: 0, erklaerung: "нож ist männlich: Вот он." },
        { typ: "mc", satz: "А где ви́лка? – Вот ___ .", frage: "Welches Pronomen passt?", optionen: ["она́", "он", "оно́"], richtig: 0, erklaerung: "ви́лка ist weiblich: Вот она́." },
        { typ: "mc", frage: "Was sagt man, bevor alle anfangen zu essen?", optionen: ["Прия́тного аппети́та!", "Споко́йной но́чи!", "До свида́ния!"], richtig: 0, erklaerung: "Прия́тного аппети́та! = Guten Appetit!" },
        { typ: "mc", wort: "у́жин", frage: "Was bedeutet das?", optionen: ["Abendessen", "Frühstück", "Mittagessen", "Teller"], richtig: 0, erklaerung: "за́втрак – обе́д – у́жин: Frühstück – Mittag – Abend." },
        { typ: "input", satz: "Я пью то́лько ко́фе.", frage: "Übersetze ins Deutsche.", antworten: ["Ich trinke nur Kaffee"], erklaerung: "то́лько = nur." },
        { typ: "input", satz: "Ты не ешь?", frage: "Übersetze ins Deutsche.", antworten: ["Isst du nicht", "Isst du nichts"], erklaerung: "есть (essen) → ты ешь." },
        { typ: "reihenfolge", frage: "Bilde: „Die Gabel liegt auf dem Tisch.“", teile: ["Ви́лка", "на", "столе́."], erklaerung: "на столе́ (Präpositiv). „liegt“ fällt weg." },
        { typ: "mc", frage: "Fehler finden: Welcher Satz ist falsch?", optionen: ["Я ем мя́су.", "Я ем мя́со.", "Я беру́ лепёшку.", "Я пью ко́фе."], richtig: 0, erklaerung: "мя́со ist sächlich und bleibt im Akkusativ gleich: Я ем мя́со." }
      ]
    }
  ],
  details: {
    gast: {
      titel: "Gast sein in russisch-usbekischen Familien",
      erklaerung: [
        {
          typ: "text",
          html: "<p>In vielen Familien aus Usbekistan ist Gastfreundschaft sehr wichtig. Typisch sind Brot (лепёшка), Tee und ein großes Gericht wie плов. " +
            "Gastgeber bieten oft mehrmals an. Ein einfaches „nein“ wirkt schnell unhöflich, besser ist ein Dank mit Lob.</p>"
        },
        {
          typ: "tabelle",
          kopf: ["Situation", "Russisch", "Deutsch"],
          zeilen: [
            ["annehmen", "Да, спаси́бо!", "Ja, danke!"],
            ["ablehnen", "Спаси́бо, я уже́ сыт / сыта́.", "Danke, ich bin schon satt."],
            ["loben", "Всё о́чень вку́сно!", "Alles ist sehr lecker!"],
            ["nach dem Essen", "Спаси́бо, бы́ло о́чень вку́сно!", "Danke, es war sehr lecker!"]
          ]
        },
        {
          typ: "text",
          html: "<p>бы́ло (war) ist Vergangenheit, die kommt später. Den ganzen Satz kannst du aber schon jetzt als Wendung benutzen. " +
            "Wie es in deiner Familie genau läuft, weißt du am besten. Diese Hinweise sind nur allgemein.</p>"
        }
      ],
      merke: [
        "Ablehnen immer mit Dank: Спаси́бо, я уже́ сыт.",
        "Loben: Всё о́чень вку́сно!",
        "Nach dem Essen: Спаси́бо, бы́ло о́чень вку́сно!"
      ]
    }
  },
  festigung: {
    runde: 12,
    aufgaben: [
      { typ: "mc", frage: "Die Gastgeberin bietet zum dritten Mal Plov an, du bist satt. Was passt am besten?", optionen: ["Спаси́бо, всё о́чень вку́сно, но я уже́ сыт.", "Нет.", "Я не люблю́ плов."], richtig: 0, erklaerung: "Ablehnen mit Dank und Lob wirkt höflich." },
      { typ: "input", satz: "Спаси́бо, бы́ло о́чень вку́сно!", frage: "Übersetze ins Deutsche.", antworten: ["Danke, es war sehr lecker", "Danke, das war sehr lecker", "Danke, es hat sehr gut geschmeckt", "Danke, es war sehr gut"], erklaerung: "бы́ло = es war." }
    ]
  },
  wiederholung: [
    { lektion: "12", typ: "mc", satz: "Я люблю́ ___ .", frage: "„Ich liebe meinen Bruder.“ Welche Form passt?", optionen: ["бра́та", "брат", "бра́ту", "бра́те"], richtig: 0, erklaerung: "Person, männlich: + а." },
    { lektion: "12", typ: "mc", satz: "Ты ___ понима́ешь?", frage: "„Verstehst du mich?“ Was passt?", optionen: ["меня́", "я", "мне", "мой"], richtig: 0, erklaerung: "я → меня́." },
    { lektion: "11", typ: "mc", satz: "Ма́ма ___ ку́хне.", frage: "„Mama ist in der Küche.“ Was passt?", optionen: ["на", "в"], richtig: 0, erklaerung: "Fest: на ку́хне." },
    { lektion: "D2", typ: "mc", wort: "до́ма", frage: "Was bedeutet das?", optionen: ["zu Hause", "Häuser", "nach Hause"], richtig: 0, erklaerung: "до́ма (Betonung vorn) = zu Hause. дома́ = Häuser." }
  ]
});
