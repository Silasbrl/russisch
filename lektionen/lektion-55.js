// Lektion 55 (Modul 5, C1): Textarbeit, Forumsdiskussion. Ergänzung ohne Wortblock. Text und Personen erfunden.
(window.LEKTIONEN = window.LEKTIONEN || []).push({
  id: "55",
  einleitung:
    "<p>Zum Abschluss eine Diskussion in einem Forum: eine Frage und mehrere Antworten mit verschiedenen Meinungen. Typische Klausuraufgabe: Wer vertritt welche Position, und mit welchem Argument?</p>",
  abschnitte: [
    {
      titel: "Text, Beitrag und erste Antwort",
      erklaerung: [
        {
          typ: "lesetext", titel: "Сва́дьба: ско́лько госте́й приглаша́ть?", absatz: 1,
          saetze: [
            ["Ни́гора: Всем приве́т! Мы с Русла́ном поже́нимся в сентябре́, и у нас пробле́ма.", "Nigora: Hallo zusammen! Ruslan und ich heiraten im September, und wir haben ein Problem."],
            ["Мы хоти́м ма́ленькую сва́дьбу на пятьдеся́т челове́к, а мои́ роди́тели соста́вили спи́сок на четы́реста госте́й.", "Wir wollen eine kleine Hochzeit mit fünfzig Personen, aber meine Eltern haben eine Liste mit vierhundert Gästen aufgestellt."],
            ["Ма́ма говори́т, что е́сли не пригласи́ть всех ро́дственников и сосе́дей, они́ оби́дятся на всю жизнь.", "Mama sagt, wenn man nicht alle Verwandten und Nachbarn einlädt, sind sie ein Leben lang beleidigt."],
            ["Как вы реша́ли э́тот вопро́с?", "Wie habt ihr diese Frage gelöst?"]
          ],
          woerter: { "поже́нимся": "werden heiraten (Paar)", "соста́вили": "haben aufgestellt", "спи́сок": "Liste", "пригласи́ть": "einladen", "ро́дственников": "Verwandte", "оби́дятся": "werden beleidigt sein" }
        },
        {
          typ: "lesetext", titel: "Сва́дьба: ско́лько госте́й приглаша́ть?", absatz: 2,
          saetze: [
            ["Ди́ло: Знако́мая ситуа́ция!", "Dilo: Kenne ich!"],
            ["У нас бы́ло три́ста госте́й, полови́ну из кото́рых я ви́дела впервы́е.", "Bei uns waren es dreihundert Gäste, von denen ich die Hälfte zum ersten Mal gesehen habe."],
            ["Но тепе́рь я понима́ю роди́телей: для них сва́дьба – э́то пра́здник для всего́ райо́на, а не то́лько для молоды́х.", "Aber jetzt verstehe ich die Eltern: Für sie ist die Hochzeit ein Fest für das ganze Viertel und nicht nur für das Brautpaar."],
            ["Сове́тую уступи́ть: оди́н день мо́жно потерпе́ть ра́ди ми́ра в семье́.", "Ich rate dir nachzugeben: Einen Tag kann man dem Familienfrieden zuliebe aushalten."]
          ],
          woerter: { "Знако́мая": "bekannt", "полови́ну": "Hälfte", "впервы́е": "zum ersten Mal", "молоды́х": "das Brautpaar", "уступи́ть": "nachgeben", "потерпе́ть": "aushalten", "ра́ди": "um … willen", "ми́ра": "Frieden" }
        }
      ],
      aufgaben: [
        { typ: "mc", frage: "В чём пробле́ма Ни́горы?", optionen: ["Она́ хо́чет ма́ленькую сва́дьбу, а роди́тели – большу́ю.", "Роди́тели не хотя́т, что́бы она́ выходи́ла за́муж.", "У неё нет де́нег на сва́дьбу."], richtig: 0, erklaerung: "пятьдеся́т челове́к ↔ четы́реста госте́й." },
        { typ: "raster", frage: "Wie viele Gäste? (Zahl)", kopf: ["Wer?", "Gäste"], zeilen: [["Nigora und Ruslan wollen", ["50", "fünfzig"]], ["Nigoras Eltern planen", ["400", "vierhundert"]], ["bei Dilos Hochzeit", ["300", "dreihundert"]]], erklaerung: "пятьдеся́т, четы́реста, три́ста." },
        { typ: "mc", frage: "Richtig, falsch oder steht nicht im Text? „Nigoras Mutter befürchtet, dass sich die Verwandten beleidigt fühlen.“", optionen: ["richtig", "falsch", "steht nicht im Text"], richtig: 0, erklaerung: "они́ оби́дятся на всю жизнь." },
        { typ: "mc", frage: "Richtig, falsch oder steht nicht im Text? „Ruslans Eltern unterstützen das junge Paar.“", optionen: ["richtig", "falsch", "steht nicht im Text"], richtig: 2, erklaerung: "Über Ruslans Eltern steht nichts im Text." },
        { typ: "mc", frage: "Что сове́тует Ди́ло?", optionen: ["уступи́ть роди́телям ра́ди ми́ра в семье́", "пригласи́ть то́лько друзе́й", "перенести́ сва́дьбу"], richtig: 0, erklaerung: "Сове́тую уступи́ть." },
        { typ: "input", frage: "Finde im Text das Wort für „nachgeben“.", antworten: ["уступи́ть"], erklaerung: "уступи́ть = nachgeben." },
        { typ: "input", satz: "… полови́ну из кото́рых я ви́дела впервы́е.", frage: "Übersetze ins Deutsche.", antworten: ["von denen ich die Hälfte zum ersten Mal gesehen habe", "von denen ich die Hälfte zum ersten Mal sah", "die Hälfte davon habe ich zum ersten Mal gesehen", "die Hälfte von ihnen sah ich zum ersten Mal", "von denen ich die Hälfte noch nie gesehen hatte"], erklaerung: "полови́ну из кото́рых = von denen die Hälfte." }
      ]
    },
    {
      titel: "Text, weitere Antworten",
      erklaerung: [
        {
          typ: "lesetext", titel: "Сва́дьба: ско́лько госте́й приглаша́ть?", absatz: 3,
          saetze: [
            ["Серге́й: А я счита́ю, что э́то ва́ша сва́дьба, а не роди́телей.", "Sergej: Ich finde dagegen, dass es eure Hochzeit ist und nicht die der Eltern."],
            ["Четы́реста госте́й – э́то огро́мные расхо́ды, кото́рые пото́м года́ми прихо́дится возвраща́ть.", "Vierhundert Gäste – das sind riesige Ausgaben, die man danach jahrelang abbezahlen muss."],
            ["Лу́чше потра́тить э́ти де́ньги на кварти́ру и́ли на путеше́ствие.", "Besser gibt man das Geld für eine Wohnung oder eine Reise aus."]
          ],
          woerter: { "огро́мные": "riesig", "расхо́ды": "Ausgaben", "года́ми": "jahrelang", "прихо́дится": "man muss", "возвраща́ть": "zurückzahlen", "потра́тить": "ausgeben" }
        },
        {
          typ: "lesetext", titel: "Сва́дьба: ско́лько госте́й приглаша́ть?", absatz: 4,
          saetze: [
            ["Зари́на: Мо́жно найти́ компроми́сс.", "Zarina: Man kann einen Kompromiss finden."],
            ["Мы устро́или два пра́здника: у́тром большо́й плов для ро́дственников и сосе́дей, а ве́чером ма́ленький ве́чер для друзе́й.", "Wir haben zwei Feiern gemacht: morgens einen großen Plov für Verwandte und Nachbarn und abends einen kleinen Abend für Freunde."],
            ["И роди́тели бы́ли дово́льны, и мы повесели́лись так, как хоте́ли.", "Die Eltern waren zufrieden, und wir haben so gefeiert, wie wir wollten."]
          ],
          woerter: { "компроми́сс": "Kompromiss", "устро́или": "haben veranstaltet", "дово́льны": "zufrieden", "повесели́лись": "haben gefeiert, Spaß gehabt" }
        },
        {
          typ: "lesetext", titel: "Сва́дьба: ско́лько госте́й приглаша́ть?", absatz: 5,
          saetze: [
            ["Ни́гора: Спаси́бо всем за сове́ты!", "Nigora: Danke an alle für die Ratschläge!"],
            ["Иде́я с двумя́ пра́здниками мне о́чень нра́вится, попро́бую обсуди́ть её с роди́телями.", "Die Idee mit zwei Feiern gefällt mir sehr, ich versuche, sie mit meinen Eltern zu besprechen."]
          ],
          woerter: { "сове́ты": "Ratschläge", "двумя́": "zwei (Instrumental)", "попро́бую": "ich versuche" }
        }
      ],
      aufgaben: [
        { typ: "mc", frage: "Како́й аргуме́нт приво́дит Серге́й?", optionen: ["Больша́я сва́дьба сто́ит сли́шком до́рого.", "Роди́тели всегда́ пра́вы.", "Друзья́ важне́е ро́дственников."], richtig: 0, erklaerung: "огро́мные расхо́ды, кото́рые пото́м года́ми прихо́дится возвраща́ть." },
        { typ: "input", frage: "Wofür sollte man das Geld laut Sergej besser ausgeben? Nenne eine Sache. (deutsch)", antworten: ["für eine Wohnung", "eine Wohnung", "Wohnung", "für eine Reise", "eine Reise", "Reise", "für eine Wohnung oder eine Reise"], erklaerung: "на кварти́ру и́ли на путеше́ствие." },
        { typ: "mc", frage: "Wie sah Zarinas Kompromiss aus?", optionen: ["morgens Plov für Verwandte, abends ein kleines Fest für Freunde", "zwei Hochzeiten in zwei Jahren", "nur die Hälfte der Verwandten einladen"], richtig: 0, erklaerung: "у́тром большо́й плов … а ве́чером ма́ленький ве́чер для друзе́й." },
        { typ: "mc", frage: "Richtig, falsch oder steht nicht im Text? „Nigora hat sich am Ende gegen ihre Eltern entschieden.“", optionen: ["richtig", "falsch", "steht nicht im Text"], richtig: 1, erklaerung: "попро́бую обсуди́ть её с роди́телями: Sie will reden, nicht sich durchsetzen." },
        { typ: "input", frage: "Finde im Text das Wort für „Ausgaben“.", antworten: ["расхо́ды"], erklaerung: "расхо́ды = Ausgaben, Kosten." },
        { typ: "input", frage: "Finde im Text das Wort für „jahrelang“.", antworten: ["года́ми"], erklaerung: "Instrumental Mehrzahl als Zeitangabe: года́ми, часа́ми." },
        { typ: "luecken", frage: "„Die Eltern waren zufrieden, und wir auch.“", text: "{1} роди́тели бы́ли дово́льны, {2} мы повесели́лись.", luecken: [["И"], ["и"]], erklaerung: "и …, и … = sowohl … als auch …" }
      ]
    },
    {
      titel: "Die Diskussion verstehen",
      erklaerung: [
        { typ: "text", html: "<p>Positionen vergleichen: Wer ist wofür, mit welchem Argument? Achte auch auf den Ton im Forum.</p>" }
      ],
      merke: ["Forumssprache ist locker: Всем приве́т!, Знако́мая ситуа́ция!, А я счита́ю … In einer Klausur-Zusammenfassung schreibt man neutral."],
      aufgaben: [
        { typ: "raster", frage: "Wer vertritt welche Position? (Name wie im Text, Russisch)", kopf: ["Position", "Wer?"], zeilen: [["Den Eltern nachgeben", ["Ди́ло"]], ["Eigene Entscheidung, Geld sparen", ["Серге́й"]], ["Zwei Feiern als Kompromiss", ["Зари́на"]]], erklaerung: "Positionen zuordnen: typische Aufgabe bei Diskussionen." },
        { typ: "mc", frage: "Wessen Meinung gefällt Nigora am besten?", optionen: ["Zarinas", "Sergejs", "Dilos"], richtig: 0, erklaerung: "Иде́я с двумя́ пра́здниками мне о́чень нра́вится." },
        { typ: "mc", frage: "Welche Rolle spielt Dilos Antwort in der Diskussion?", optionen: ["Sie zeigt die Sicht der Eltern und rät zur Anpassung.", "Sie widerspricht allen anderen mit Zahlen.", "Sie macht sich über Nigora lustig."], richtig: 0, erklaerung: "тепе́рь я понима́ю роди́телей … Сове́тую уступи́ть." },
        { typ: "luecken", frage: "Ergänze die neutrale Zusammenfassung.", text: "Ни́гора хо́чет ма́ленькую сва́дьбу, а её роди́тели – {1}. Ди́ло сове́тует {2} роди́телям. Серге́й счита́ет, что больша́я сва́дьба сто́ит сли́шком {3}. Зари́на предлага́ет {4}: два пра́здника.", luecken: [["большу́ю"], ["уступи́ть"], ["до́рого"], ["компроми́сс"]], erklaerung: "Neutral, in der 3. Person." }
      ]
    },
    {
      titel: "Antworten und Stellung nehmen",
      erklaerung: [
        { typ: "text", html: "<p>Schreib einen eigenen Beitrag. Im Forum duzt man sich meist.</p>" }
      ],
      aufgaben: [
        { typ: "frei", frage: "Fasse die Diskussion neutral in vier Sätzen zusammen.", muster: ["На фо́руме Ни́гора спра́шивает, как реши́ть конфли́кт с роди́телями из-за коли́чества госте́й на сва́дьбе. Ди́ло сове́тует уступи́ть ра́ди ми́ра в семье́. Серге́й, наоборо́т, счита́ет, что лу́чше сэконо́мить де́ньги. Зари́на предлага́ет компроми́сс – два пра́здника, и Ни́горе э́та иде́я нра́вится."], pruefliste: ["neutral, 3. Person", "alle drei Positionen", "наоборо́т für den Gegensatz"], erklaerung: "Diskussion zusammenfassen: Frage, Positionen, Ergebnis." },
        { typ: "frei", frage: "Schreib Nigora eine eigene Antwort im Forum (3 bis 4 Sätze, du-Form).", muster: ["Приве́т, Ни́гора! По-мо́ему, гла́вное – что́бы вы с Русла́ном бы́ли сча́стливы. Поговори́ с роди́телями споко́йно и объясни́, почему́ вам ва́жна ма́ленькая сва́дьба. Мо́жет быть, они́ соглася́тся на компроми́сс."], pruefliste: ["Anrede (Приве́т, …!)", "eigene Meinung", "Rat im Imperativ (поговори́, объясни́)"], erklaerung: "Forumsbeitrag: locker, aber höflich." },
        { typ: "frei", frage: "Große oder kleine Hochzeit? Nimm Stellung (5 Sätze, mit Gegenargument).", muster: ["Я за ма́ленькую сва́дьбу. Во-пе́рвых, э́то деше́вле, и де́ньги мо́жно потра́тить на что́-то поле́зное. Во-вторы́х, с бли́зкими людьми́ пра́здник ую́тнее. С друго́й стороны́, для ста́ршего поколе́ния больша́я сва́дьба – ва́жная тради́ция. Поэ́тому компроми́сс, как у Зари́ны, мне ка́жется лу́чшим реше́нием."], pruefliste: ["Position", "zwei Argumente", "Gegenargument", "Schluss"], erklaerung: "Stellungnahme mit Bezug auf den Text." }
      ]
    }
  ],
  details: {},
  festigung: {
    runde: 15,
    aufgaben: [
      { typ: "input", frage: "Was bedeutet впервы́е? (deutsch)", antworten: ["zum ersten Mal", "erstmals", "das erste Mal"], erklaerung: "впервы́е = zum ersten Mal." },
      { typ: "mc", frage: "„dem Familienfrieden zuliebe“", optionen: ["ра́ди ми́ра в семье́", "ра́ди миру в семье́", "ра́ди мир в семье́"], richtig: 0, erklaerung: "ра́ди + Genitiv." },
      { typ: "input", satz: "Мы с Русла́ном поже́нимся в сентябре́.", frage: "Übersetze ins Deutsche.", antworten: ["Ruslan und ich heiraten im September", "Ruslan und ich werden im September heiraten", "Wir heiraten im September, Ruslan und ich", "Ich und Ruslan heiraten im September"], erklaerung: "мы с Русла́ном = Ruslan und ich." },
      { typ: "luecken", frage: "„Sie werden ein Leben lang beleidigt sein.“", text: "Они́ {1} на всю {2}.", luecken: [["оби́дятся"], ["жизнь"]], erklaerung: "оби́деться = beleidigt sein; на всю жизнь = für immer." }
    ]
  },
  wiederholung: [
    { lektion: "54", typ: "input", frage: "Was bedeutet постепе́нно? (deutsch)", antworten: ["allmählich", "nach und nach", "schrittweise"], erklaerung: "постепе́нно = allmählich." },
    { lektion: "46", typ: "input", satz: "Я сде́лал э́то ра́ди ___ .", frage: "„Ich habe das dir zuliebe getan.“", antworten: ["тебя́"], erklaerung: "ра́ди + Genitiv." },
    { lektion: "50", typ: "luecken", frage: "„Erstens …, zweitens …“", text: "Во-{1} …, во-{2} …", luecken: [["пе́рвых"], ["вторы́х"]], erklaerung: "Argumente aufzählen." }
  ]
});
