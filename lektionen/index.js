// Lehrplan: alle Lektionen und Add-ons in Lernreihenfolge (Quelle: lehrplan.md).
// Titel, Ziel, Niveau und Wortblock stehen nur hier. Der Inhalt einer Lektion liegt in
// lektion-NN.js (Dialoge: lektion-d1.js …). Noch nicht gebaute Lektionen haben
// status: "geplant"; beim Bauen der Lektion den Status hier entfernen.
window.LEHRPLAN = {
  niveaus: ["Vor A1", "A1", "A2", "B1", "B2", "C1", "C2"],
  module: [
    { id: "m0", titel: "Modul 0: Vor A1" },
    { id: "m1", titel: "Modul 1: A1" },
    { id: "m2", titel: "Modul 2: A2" }
  ],
  lektionen: [
    { id: "1", modul: "m0", niveau: "Vor A1", block: 1, titel: "Alphabet und Lesen", ziel: "Du liest kyrillische Wörter und weißt, wie die Buchstaben klingen." },
    { id: "2", modul: "m0", niveau: "Vor A1", block: 2, status: "geplant", titel: "Zahlen 0 bis 20 und erste Sätze", ziel: "Du zählst bis 20 und fragst „Кто э́то?“ und „Что э́то?“." },
    { id: "3", modul: "m0", niveau: "Vor A1", block: 3, status: "geplant", titel: "Grammatik-Überblick", ziel: "Du weißt, was Genus, Fälle und Verbarten im Russischen sind." },
    { id: "4", modul: "m1", niveau: "A1", block: 4, status: "geplant", titel: "Vorstellen, Grüße, ты/вы", ziel: "Du begrüßt, stellst dich vor und wählst zwischen ты und вы." },
    { id: "D1", modul: "m1", niveau: "A1", block: 5, status: "geplant", titel: "Begrüßen und sich vorstellen", ziel: "Du führst ein erstes kurzes Kennenlern-Gespräch." },
    { id: "5", modul: "m1", niveau: "A1", block: 6, status: "geplant", titel: "Genus und Plural der Nomen", ziel: "Du erkennst das Genus eines Nomens und bildest den Plural." },
    { id: "6", modul: "m1", niveau: "A1", block: 7, status: "geplant", titel: "Personalpronomen, Possessiva, Familie", ziel: "Du sprichst über deine Familie mit мой, твой, наш." },
    { id: "7", modul: "m1", niveau: "A1", block: 8, status: "geplant", titel: "Präsens I (е-Konjugation)", ziel: "Du konjugierst Verben wie де́лать und рабо́тать im Präsens." },
    { id: "8", modul: "m1", niveau: "A1", block: 9, status: "geplant", titel: "Präsens II (и-Konjugation, Sonderverben)", ziel: "Du konjugierst Verben wie говори́ть und die wichtigsten Sonderverben." },
    { id: "D2", modul: "m1", niveau: "A1", block: 10, status: "geplant", titel: "Familie und Alltag", ziel: "Du erzählst, wer in deiner Familie was macht." },
    { id: "9", modul: "m1", niveau: "A1", block: 11, status: "geplant", titel: "Fragen und Verneinung", ziel: "Du stellst W-Fragen und verneinst Sätze." },
    { id: "10", modul: "m1", niveau: "A1", block: 12, status: "geplant", titel: "Wortstellung, и/а/но/или", ziel: "Du verbindest Sätze mit и, а, но und и́ли." },
    { id: "11", modul: "m1", niveau: "A1", block: 13, status: "geplant", titel: "Präpositiv (в/на, где?, о)", ziel: "Du sagst, wo du wohnst und worüber du sprichst." },
    { id: "12", modul: "m1", niveau: "A1", block: 14, status: "geplant", titel: "Akkusativ (Pronomen, Nomen)", ziel: "Du sagst, was du siehst, kaufst oder möchtest." },
    { id: "D3", modul: "m1", niveau: "A1", block: 15, status: "geplant", titel: "Essen und Trinken am Tisch", ziel: "Du kommst bei Tisch zurecht: anbieten, ablehnen, loben." },
    { id: "13", modul: "m1", niveau: "A1", block: 16, status: "geplant", titel: "Adjektive I", ziel: "Du beschreibst Dinge und Menschen mit Adjektiven." },
    { id: "14", modul: "m1", niveau: "A1", block: 17, status: "geplant", titel: "у меня́ есть / нет", ziel: "Du sagst, was und wen du hast oder nicht hast." },
    { id: "15", modul: "m1", niveau: "A1", block: 18, status: "geplant", titel: "Genitiv I (у, нет, из, Besitz)", ziel: "Du bildest den Genitiv nach у, нет und из." },
    { id: "16", modul: "m1", niveau: "A1", block: 19, status: "geplant", titel: "Genitiv II (Plural, Mengen)", ziel: "Du sprichst über Mengen: мно́го, ма́ло, килогра́мм." },
    { id: "17", modul: "m1", niveau: "A1", block: 20, status: "geplant", titel: "Wiederholung der Fälle, Wetter", ziel: "Du wählst sicher zwischen Präpositiv, Akkusativ und Genitiv." },
    { id: "D4", modul: "m1", niveau: "A1", block: 21, status: "geplant", titel: "Einkaufen", ziel: "Du kaufst auf dem Markt ein und fragst nach dem Preis." },
    { id: "18", modul: "m1", niveau: "A1", block: 22, status: "geplant", titel: "Zahlen bis 1000, Uhrzeit, Datum", ziel: "Du nennst Preise, Uhrzeiten und Wochentage." },
    { id: "19", modul: "m1", niveau: "A1", block: 23, status: "geplant", titel: "Präteritum", ziel: "Du erzählst, was gestern war." },
    { id: "20", modul: "m1", niveau: "A1", block: 24, status: "geplant", titel: "Dativ (Adressat, мне нра́вится)", ziel: "Du sagst, wem du etwas gibst und was dir gefällt." },
    { id: "21", modul: "m1", niveau: "A1", block: 25, status: "geplant", titel: "Instrumental (с, Beruf)", ziel: "Du sagst, mit wem du etwas tust und was du beruflich machst." },
    { id: "D5", modul: "m1", niveau: "A1", block: 26, status: "geplant", titel: "Besuch, Einladung, Gastgeschenk", ziel: "Du bist zu Besuch, bedankst dich und überreichst ein Geschenk." },
    { id: "22", modul: "m1", niveau: "A1", block: 27, status: "geplant", titel: "Modalwörter (хоте́ть, мочь, ну́жно)", ziel: "Du sagst, was du willst, kannst und musst." },
    { id: "23", modul: "m1", niveau: "A1", block: 28, status: "geplant", titel: "A1-Wiederholung", ziel: "Du festigst den Stoff von Modul 1." },
    { id: "D6", modul: "m1", niveau: "A1", block: 29, status: "geplant", titel: "Verabreden und Telefonieren", ziel: "Du verabredest dich am Telefon mit Tag und Uhrzeit." },
    { id: "24", modul: "m2", niveau: "A2", block: 30, status: "geplant", titel: "Futur", ziel: "Du sprichst über Pläne und die Zukunft." },
    { id: "25", modul: "m2", niveau: "A2", block: 31, status: "geplant", titel: "Aspekte I", ziel: "Du verstehst den Unterschied zwischen imperfektiv und perfektiv." },
    { id: "26", modul: "m2", niveau: "A2", block: 32, status: "geplant", titel: "Aspekte II", ziel: "Du wählst den passenden Aspekt in Vergangenheit und Zukunft." },
    { id: "27", modul: "m2", niveau: "A2", block: 33, status: "geplant", titel: "Imperativ und Höflichkeit", ziel: "Du bittest höflich und gibst einfache Aufforderungen." },
    { id: "28", modul: "m2", niveau: "A2", block: 34, status: "geplant", titel: "Bewegungsverben", ziel: "Du unterscheidest идти́/ходи́ть und е́хать/е́здить." },
    { id: "D7", modul: "m2", niveau: "A2", block: 35, status: "geplant", titel: "Unterwegs, Verkehr, Wege", ziel: "Du fragst nach dem Weg und fährst mit Bus und Taxi." },
    { id: "29", modul: "m2", niveau: "A2", block: 36, status: "geplant", titel: "Adjektive II, Komparativ", ziel: "Du vergleichst Dinge und Menschen." },
    { id: "30", modul: "m2", niveau: "A2", block: 37, status: "geplant", titel: "Reflexive Verben, Pronomen", ziel: "Du benutzt Verben auf -ся und Pronomen in allen Fällen." },
    { id: "31", modul: "m2", niveau: "A2", block: 38, status: "geplant", titel: "Zahlen mit Fällen", ziel: "Du verbindest Zahlen richtig mit Nomen." },
    { id: "32", modul: "m2", niveau: "A2", block: 39, status: "geplant", titel: "Präpositionen im Überblick", ziel: "Du wählst die richtige Präposition und den passenden Fall." },
    { id: "D8", modul: "m2", niveau: "A2", block: 40, status: "geplant", titel: "Arzt, Apotheke, Smalltalk", ziel: "Du beschreibst Beschwerden und plauderst über Hobbys." },
    { id: "33", modul: "m2", niveau: "A2", block: 41, status: "geplant", titel: "Nebensätze (что, когда́, потому́ что, е́сли)", ziel: "Du bildest Nebensätze mit что, когда́, потому́ что und е́сли." },
    { id: "34", modul: "m2", niveau: "A2", block: 42, status: "geplant", titel: "Wortbildung", ziel: "Du erkennst häufige Vorsilben und Endungen." },
    { id: "35", modul: "m2", niveau: "A2", block: 43, status: "geplant", titel: "A2-Wiederholung", ziel: "Du festigst den Stoff von Modul 2." }
  ],
  // Add-ons: nur vorbereitet, Aufträge in prompts/ (nur auf ausdrücklichen Befehl bauen)
  addons: [
    { id: "schreiben", status: "geplant", titel: "Schreiben mit Apple Pencil", ziel: "Buchstaben in Druck- und Schreibschrift nachziehen.", auftrag: "prompts/addon-pencil.md" },
    { id: "wiederholung", status: "geplant", titel: "Wiederholung nach Wochen", ziel: "Alte Lektionen kommen nach einigen Wochen als kurze Runde zurück.", auftrag: "prompts/addon-wiederholung.md" },
    { id: "melden", status: "geplant", titel: "Aufgabe melden", ziel: "Fehlerhafte Aufgaben markieren und exportieren.", auftrag: "prompts/addon-melden.md" },
    { id: "tts", status: "geplant", titel: "Zusatzkarten mit Computerstimme", ziel: "Eigene Anki-Karten mit Audio für fehlende Wörter.", auftrag: "prompts/addon-tts-zusatzkarten.md" },
    { id: "decks", status: "geplant", titel: "Alphabet- und Verben-Deck", ziel: "Zusätzliche Anki-Decks einbinden.", auftrag: "prompts/addon-decks.md" },
    { id: "sync", status: "geplant", titel: "Geräte-Synchronisierung", ziel: "Fortschritt zwischen Geräten abgleichen.", auftrag: "prompts/addon-sync.md" }
  ]
};
