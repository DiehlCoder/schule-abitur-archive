import { HistoricalEvent } from '../types';

export const HISTORICAL_EVENTS: HistoricalEvent[] = [
  {
    id: 'jalta-potsdam',
    year: '1945',
    sortYear: 1945,
    title: 'Konferenzen von Jalta & Potsdam',
    phase: 'phase1',
    categories: ['crises', 'germany', 'treaties'],
    examRelevant: true,
    sourceTag: 'Schulbuch & Unterricht',
    textbookRef: 'Buchners S. 320–323 | Cornelsen S. 384–385, 410–411',
    tensionLevel: 1,
    mapType: 'germany-division',
    imageCaption: 'Aufteilung Deutschlands in vier Besatzungszonen nach 1945',
    whatHappened:
      'Auf den Konferenzen von Jalta (Feb. 1945) und Potsdam (Juli/Aug. 1945) berieten die Siegermächte USA, Großbritannien und Sowjetunion über die Nachkriegsordnung. Deutschland und Berlin wurden in vier Besatzungszonen aufgeteilt und die „4 Ds“ beschlossen.',
    causes: [
      'Der bevorstehende bzw. erreichte Sieg über NS-Deutschland erforderte eine neue Ordnung für Europa.',
      'Beide Supermächte verfolgten gegensätzliche Sicherheits- und Gesellschaftsziele.',
      'Die USA testeten während Potsdam erstmals die Atombombe – das Misstrauen Stalins wuchs massiv.'
    ],
    consequences: [
      'Deutschland wurde in vier Zonen (USA, UdSSR, Großbritannien, Frankreich) geteilt; Polen nach Westen verschoben.',
      'Streit über Reparationen und unterschiedliche Demokratiebegriffe lähmten den Alliierten Kontrollrat.',
      'Die Anti-Hitler-Koalition begann unmittelbar nach dem Sieg zu zerfallen.'
    ],
    whyImportant:
      'Jalta und Potsdam zeigen den genauen Übergang von Kriegskooperation zu Nachkriegskonfrontation und legten ungewollt das Fundament für die Teilung Deutschlands.',
    merksatz: 'Sobald der gemeinsame Feind Hitler besiegt war, brachen die Gegensätze zwischen USA und UdSSR sofort auf.',
    actors: ['Harry S. Truman', 'Josef Stalin', 'Winston Churchill', 'Franklin D. Roosevelt'],
    relatedIds: ['eiserner-vorhang', 'truman-doktrin', 'brd-ddr'],
    causeEffectChain: [
      'Ende des Zweiten Weltkriegs (Mai 1945)',
      'Unterschiedliche Interessen: US-Demokratie/Freihandel vs. sowjetischer Sicherheitsgürtel',
      'US-Atombombe & Streit um Osteuropa/Reparationen',
      'Zerfall der Anti-Hitler-Koalition'
    ],
    deepDive: {
      context:
        'Die „4 Ds“ standen für Demokratisierung, Denazifizierung, Demilitarisierung und Dezentralisierung. Während die USA darunter freie Wahlen und Marktwirtschaft verstanden, baute die UdSSR in ihrer Zone ein kommunistisches System auf.',
      details: [
        'Jalta (4.–11. Feb. 1945): Beschluss zur Gründung der UNO und zu Besatzungszonen.',
        'Potsdam (17. Juli–2. Aug. 1945): Truman ersetzte den verstorbenen Roosevelt; Reparationskompromiss (jede Macht entnimmt aus ihrer eigenen Zone).'
      ],
      controversy:
        'Historiker streiten bis heute, ob Stalin 1945 bereits einen festen Plan zur Spaltung Europas hatte oder vor allem aus Furcht vor einem neuen Angriff aus dem Westen handelte (Buchners S. 346–353).'
    },
    checkQuestion: {
      question: 'Wofür standen die „4 Ds“ der Potsdamer Konferenz (1945)?',
      options: [
        'Demokratisierung, Denazifizierung, Demilitarisierung, Dezentralisierung',
        'Diplomatie, Diktatur, Dollar-Hilfe, Dekolonisation',
        'Demontage, D-Mark, Doppelbeschluss, Détente',
        'Dreiteilung, Demokratie, Durchgriff, Dauerfrieden'
      ],
      correctIndex: 0,
      explanation:
        'Die „4 Ds“ (Demokratisierung, Denazifizierung, Demilitarisierung, Dezentralisierung) waren die gemeinsamen Grundsätze für das besetzte Deutschland – wurden aber in Ost und West völlig verschieden ausgelegt.'
    }
  },
  {
    id: 'eiserner-vorhang',
    year: '1946',
    sortYear: 1946,
    title: 'Sowjetisierung & „Eiserner Vorhang“',
    phase: 'phase1',
    categories: ['crises', 'germany'],
    examRelevant: true,
    sourceTag: 'Schulbuch & Unterricht',
    textbookRef: 'Buchners S. 322, 325 | Cornelsen S. 380',
    tensionLevel: 3,
    mapType: 'nato-warsaw',
    imageCaption: 'Die politische Trennlinie quer durch Europa ab 1946',
    whatHappened:
      'Zwischen 1945 und 1948 installierte Stalin in den von der Roten Armee besetzten Ländern Osteuropas kommunistische Diktaturen (Satellitenstaaten). Am 5. März 1946 warnte Winston Churchill in seiner Fulton-Rede vor einem „Eisernen Vorhang“ quer durch Europa.',
    causes: [
      'Stalin wollte nach 27 Mio. sowjetischen Kriegstoten einen kontrollierten Sicherheitsgürtel in Osteuropa.',
      'Kommunistische Parteien schalteten mit sowjetischer Hilfe demokratische Gegner aus (Wahlterror, Zwangsvereinigungen).',
      'Im Westen wuchs die Angst vor einer weiteren sowjetischen Expansion.'
    ],
    consequences: [
      'Europa wurde politisch und ideologisch in zwei gegensätzliche Sphären geteilt.',
      'In der SBZ wurden SPD und KPD 1946 zwangsweise zur SED vereinigt.',
      'Der Begriff „Eiserner Vorhang“ wurde zum weltweiten Symbol der Spaltung.'
    ],
    whyImportant:
      'Churchills Rede machte öffentlich klar, dass die Zusammenarbeit der Siegermächte gescheitert war und Europa in Ost und West zerfiel.',
    merksatz: 'Der „Eiserne Vorhang“ war die unsichtbare – und später reale – Grenze zwischen westlicher Freiheit und sowjetischem Machtbereich.',
    actors: ['Winston Churchill', 'Josef Stalin', 'George F. Kennan'],
    relatedIds: ['jalta-potsdam', 'truman-doktrin', 'mauerbau'],
    deepDive: {
      context:
        'Fast zeitgleich schickte der US-Diplomat George F. Kennan sein berühmtes „Langes Telegramm“ aus Moskau (Feb. 1946, Buchners S. 328), das die Grundlage für die US-Eindämmungspolitik (Containment) lieferte.',
      details: [
        'Ausnahme im Ostblock war Jugoslawien unter Tito, das 1948 mit Stalin brach.',
        'Churchill benutzte das Bild „Iron Curtain“ bereits im Mai 1945 in einem Telegramm an Truman (Buchners S. 322).'
      ]
    },
    checkQuestion: {
      question: 'Was meinte Winston Churchill 1946 mit dem Begriff „Eiserner Vorhang“?',
      options: [
        'Eine bereits 1946 fertig gebaute Betonmauer quer durch Deutschland',
        'Die politische und ideologische Abriegelung Osteuropas unter sowjetischer Kontrolle',
        'Ein geplantes Handelsabkommen zwischen Großbritannien und den USA',
        'Die Seeblockade um Kuba'
      ],
      correctIndex: 1,
      explanation:
        'Churchill beschrieb damit die zunehmende politische, militärische und ideologische Abschottung der osteuropäischen Staaten im sowjetischen Einflussbereich.'
    }
  },
  {
    id: 'truman-doktrin',
    year: '1947',
    sortYear: 1947.2,
    title: 'Truman-Doktrin & Containment',
    phase: 'phase1',
    categories: ['crises', 'treaties'],
    examRelevant: true,
    sourceTag: 'Schulbuch & Unterricht',
    textbookRef: 'Buchners S. 325, 329 | Cornelsen S. 384, 400–401',
    tensionLevel: 4,
    mapType: 'nato-warsaw',
    imageCaption: 'Beginn der US-Eindämmungspolitik (Containment) – Fieberkurve Station 1',
    whatHappened:
      'Am 12. März 1947 versprach US-Präsident Harry S. Truman vor dem Kongress allen „freien Völkern“ wirtschaftliche und militärische Hilfe gegen kommunistische Bedrohung – konkret zuerst für Griechenland und die Türkei.',
    causes: [
      'Großbritannien konnte Griechenland (Bürgerkrieg) und die Türkei finanziell nicht mehr stützen.',
      'Die USA fürchteten, dass weitere europäische Länder unter sowjetischen Einfluss geraten.',
      'Die USA gaben ihren früheren Isolationismus endgültig auf.'
    ],
    consequences: [
      'Start der Containment-Politik (Eindämmung des Kommunismus) als US-Leitlinie.',
      'Die UdSSR antwortete im Sept. 1947 mit Schdanows Zwei-Lager-Theorie und der Kominform.',
      'Offener Beginn des Kalten Krieges zwischen zwei unversöhnlichen Blöcken.'
    ],
    whyImportant:
      'Die Truman-Doktrin markiert den offiziellen politischen Startpunkt des Kalten Krieges und steht deshalb als Station 1 auf deiner Fieberkurve (+4°).',
    merksatz: 'Mit der Truman-Doktrin 1947 erklärten die USA den Schutz vor der Ausbreitung des Kommunismus (Containment) zu ihrer weltweiten Aufgabe.',
    actors: ['Harry S. Truman', 'Andrei Schdanow', 'Josef Stalin'],
    relatedIds: ['marshallplan', 'berlin-blockade', 'koreakrieg'],
    causeEffectChain: [
      'Sowjetisierung Osteuropas & Krise in Griechenland/Türkei',
      'Truman-Doktrin (März 1947): Containment',
      'Sowjetische Antwort: Zwei-Lager-Theorie (Sept. 1947)',
      'Offene Blockkonfrontation'
    ],
    deepDive: {
      context:
        'In Cornelsen (S. 400–401) werden die Reden von Truman (März 1947) und dem sowjetischen Chefideologen Schdanow (Sept. 1947) direkt verglichen: Beide Seiten stellten sich als Verteidiger von Freiheit und Frieden dar und dämonisierten den Gegner.',
      details: [
        'Truman sprach von „zwei Lebensweisen“ (Freiheit vs. Terror/Unterdrückung).',
        'Containment bedeutete Eindämmung – nicht militärische Befreiung („Roll Back“) Osteuropas.'
      ]
    },
    checkQuestion: {
      question: 'Was war die sowjetische Antwort auf die Truman-Doktrin im September 1947?',
      options: [
        'Die Gründung der NATO',
        'Die Zwei-Lager-Theorie (Schdanow) und Gründung der Kominform',
        'Die Unterzeichnung der KSZE-Schlussakte',
        'Der Abzug aus Osteuropa'
      ],
      correctIndex: 1,
      explanation:
        'Moskau reagierte mit der Zwei-Lager-Theorie (imperialistisches vs. antiimperialistisches Lager) und bündelte die kommunistischen Parteien in der Kominform.'
    }
  },
  {
    id: 'marshallplan',
    year: '1947/48',
    sortYear: 1947.6,
    title: 'Marshallplan (ERP)',
    phase: 'phase1',
    categories: ['treaties', 'germany'],
    examRelevant: true,
    sourceTag: 'Schulbuch & Unterricht',
    textbookRef: 'Buchners S. 325 | Cornelsen S. 385, 412',
    tensionLevel: 5,
    mapType: 'nato-warsaw',
    imageCaption: 'Wirtschaftliche Spaltung Europas: ERP im Westen vs. RGW im Osten',
    whatHappened:
      'US-Außenminister George C. Marshall startete 1947/48 ein riesiges Wiederaufbauprogramm (ERP) mit über 13 Milliarden Dollar für das zerstörte Europa. Stalin verbot den osteuropäischen Staaten die Teilnahme.',
    causes: [
      'Europa lag nach dem Zweiten Weltkrieg wirtschaftlich in Trümmern – Hunger und Armut machten kommunistische Parteien attraktiv.',
      'Die USA brauchten stabile Handelspartner und Absatzmärkte für ihre eigene Wirtschaft.',
      'Wirtschaftlicher Wohlstand sollte Westeuropa gegen den Kommunismus immunisieren.'
    ],
    consequences: [
      'Schneller wirtschaftlicher Aufschwung in Westeuropa („Wirtschaftswunder“ in Westdeutschland).',
      'Endgültige wirtschaftliche Spaltung Europas: Der Ostblock gründete 1949 als Gegenstück den RGW (COMECON).',
      'Starke Bindung Westeuropas an die USA.'
    ],
    whyImportant:
      'Der Marshallplan war der wirtschaftliche Arm der Containment-Politik – er fehlt auf deiner ursprünglichen Fieberkurve und ist eine der wichtigsten Ergänzungen!',
    merksatz: 'Der Marshallplan rettete Westeuropas Wirtschaft, schützte vor Kommunismus – und besiegelte die wirtschaftliche Teilung Europas.',
    actors: ['George C. Marshall', 'Harry S. Truman', 'Josef Stalin'],
    relatedIds: ['truman-doktrin', 'berlin-blockade', 'brd-ddr'],
    deepDive: {
      context:
        'Offiziell war der Marshallplan auch der Sowjetunion und Osteuropa angeboten worden – aber an marktwirtschaftliche Bedingungen und Offenlegung von Wirtschaftsdaten geknüpft, was Stalin ablehnte.',
      details: [
        'Tschechoslowakei und Polen wollten anfangs teilnehmen, wurden aber von Moskau zurückgepfiffen.',
        'Wichtige Ergänzung für deine Fieberkurve zwischen Truman-Doktrin (1947) und Berlin-Blockade (1948).'
      ]
    },
    checkQuestion: {
      question: 'Warum verfolgten die USA mit dem Marshallplan neben Hilfe auch klare Eigeninteressen?',
      options: [
        'Sie wollten ganz Europa in ein sozialistisches Planwirtschaftsgebiet verwandeln.',
        'Sie wollten Absatzmärkte sichern und Westeuropa durch Wohlstand vor dem Kommunismus schützen.',
        'Sie wollten die Sowjetunion zum NATO-Beitritt bewegen.',
        'Sie wollten Reparationen aus Frankreich eintreiben.'
      ],
      correctIndex: 1,
      explanation:
        'Wohlstand verhinderte den Erfolg kommunistischer Parteien in Westeuropa und schuf gleichzeitig kaufkräftige Handelspartner für US-Exportgüter.'
    }
  },
  {
    id: 'berlin-blockade',
    year: '1948/49',
    sortYear: 1948.5,
    title: 'Berliner Blockade & Luftbrücke',
    phase: 'phase1',
    categories: ['crises', 'germany'],
    examRelevant: true,
    sourceTag: 'Schulbuch & Unterricht',
    textbookRef: 'Buchners S. 326 | Cornelsen S. 412, 419 (M12)',
    tensionLevel: 8,
    mapType: 'berlin-airlift',
    imageCaption: 'Drei Luftkorridore nach West-Berlin (Juni 1948 – Mai 1949)',
    whatHappened:
      'Als die Westalliierten im Juni 1948 die D-Mark einführten, sperrte die Sowjetunion alle Straßen-, Bahn- und Wasserwege nach West-Berlin. Fast ein Jahr lang versorgten westliche „Rosinenbomber“ die Stadt komplett aus der Luft.',
    causes: [
      'Währungsreform (D-Mark) im Westen ohne Abstimmung mit der UdSSR.',
      'Stalin wollte die Westmächte aus der „Insel“ West-Berlin herausdrängen.',
      'Machtprobe um die Zukunft Deutschlands.'
    ],
    consequences: [
      'Stalin gab die Blockade im Mai 1949 erfolglos auf – klarer Prestigeerfolg der USA.',
      'Aus den ehemaligen Besatzern wurden in westdeutschen Augen verlässliche Schutzmächte.',
      'Beschleunigte direkt die Gründung der NATO (April 1949) sowie von BRD und DDR (1949).'
    ],
    whyImportant:
      'Die erste große, direkte Machtprobe des Kalten Krieges in Europa (+8° auf deiner Fieberkurve), die ohne Krieg gelöst wurde, aber die Teilung unumkehrbar machte.',
    merksatz: 'Stalin wollte West-Berlin aushungern – doch die US-Luftbrücke machte den Westen zu Verbündeten und beschleunigte die Teilung.',
    actors: ['Josef Stalin', 'Harry S. Truman', 'Ernst Reuter'],
    relatedIds: ['marshallplan', 'nato-gruendung', 'brd-ddr'],
    causeEffectChain: [
      'Währungsreform (D-Mark, Juni 1948)',
      'Sowjetische Blockade West-Berlins',
      'Westliche Luftbrücke (11 Monate)',
      'Gründung von NATO, BRD und DDR (1949)'
    ],
    deepDive: {
      context:
        'Bis zu alle 2–3 Minuten landete ein Transportflugzeug in Berlin-Tempelhof, Gatow oder Tegel. Insgesamt flogen die Westalliierten rund 277.000 Einsätze mit über 2,2 Mio. Tonnen Kohle und Lebensmitteln.',
      details: [
        'Stalin scheute den Abschuss von US-Flugzeugen, weil das den Dritten Weltkrieg bedeutet hätte.',
        'Quellenvergleich im Cornelsen S. 419 (M12): Notenwechsel Juli 1948.'
      ]
    },
    checkQuestion: {
      question: 'Was war der unmittelbare Auslöser für die sowjetische Berliner Blockade im Juni 1948?',
      options: [
        'Der Bau der Berliner Mauer',
        'Die Einführung der D-Mark in den Westzonen und West-Berlin',
        'Der Ausbruch des Koreakrieges',
        'Der Tod Stalins'
      ],
      correctIndex: 1,
      explanation:
        'Die Einführung der D-Mark im Juni 1948 besiegelte die wirtschaftliche Trennung und veranlasste Stalin, alle Land- und Wasserwege nach West-Berlin zu sperren.'
    }
  },
  {
    id: 'nato-gruendung',
    year: '1949',
    sortYear: 1949.3,
    title: 'Gründung der NATO',
    phase: 'phase1',
    categories: ['treaties', 'arms'],
    examRelevant: true,
    sourceTag: 'Schulbuch & Unterricht',
    textbookRef: 'Buchners S. 326 | Cornelsen S. 385, 422',
    tensionLevel: 7.5,
    mapType: 'nato-warsaw',
    imageCaption: 'Das westliche Verteidigungsbündnis (4. April 1949)',
    whatHappened:
      'Am 4. April 1949 gründeten zwölf westliche Staaten (darunter USA, Großbritannien und Frankreich) die NATO als gemeinsames Militär- und Verteidigungsbündnis gegen die Sowjetunion.',
    causes: [
      'Schock durch den kommunistischen Putsch in Prag (1948) und die Berliner Blockade (1948/49).',
      'Westeuropa war militärisch allein zu schwach gegenüber der riesigen Roten Armee.',
      'Die USA wollten ihre Sicherheitsgarantie für Westeuropa dauerhaft absichern.'
    ],
    consequences: [
      'Militärische Institutionalisierung des Westblocks (Beistandspflicht nach Artikel 5).',
      '1955 trat die Bundesrepublik der NATO bei – was sofort den Warschauer Pakt auslöste.',
      'Dauerhafte Stationierung von US-Truppen in Europa.'
    ],
    whyImportant:
      'Die NATO schuf den militärischen Schutzschirm des Westens – und machte zusammen mit dem späteren Warschauer Pakt die Blockbildung endgültig.',
    merksatz: 'NATO (1949): „Ein Angriff auf einen ist ein Angriff auf alle“ – das militärische Rückgrat des Westblocks.',
    actors: ['USA', 'Großbritannien', 'Frankreich', '12 Gründungsstaaten'],
    relatedIds: ['berlin-blockade', 'brd-ddr', 'warschauer-pakt'],
    deepDive: {
      context:
        'Im selben Jahr 1949 zündete die Sowjetunion ihre erste eigene Atombombe und Mao Zedong rief die kommunistische Volksrepublik China aus – der Kalte Krieg erreichte eine neue globale Dimension.',
      details: [
        'Artikel 5 des NATO-Vertrags regelt den Bündnisfall (kollektive Selbstverteidigung).',
        'Westdeutschland trat erst 1955 mit den Pariser Verträgen bei.'
      ]
    },
    checkQuestion: {
      question: 'Welches Kernprinzip verbindet alle NATO-Mitgliedsstaaten seit 1949?',
      options: [
        'Gemeinsame Planwirtschaft',
        'Kollektive Beistandspflicht (Artikel 5): Ein Angriff auf einen gilt als Angriff auf alle',
        'Verzicht auf jegliche Atomwaffen',
        'Völlige Neutralität im Kalten Krieg'
      ],
      correctIndex: 1,
      explanation:
        'Artikel 5 garantierte Westeuropa den Schutz durch die USA und schreckte die Sowjetunion von einem Angriff ab.'
    }
  },
  {
    id: 'brd-ddr',
    year: '1949',
    sortYear: 1949.7,
    title: 'Gründung von BRD & DDR',
    phase: 'phase1',
    categories: ['germany'],
    examRelevant: true,
    sourceTag: 'Schulbuch & Unterricht',
    textbookRef: 'Buchners S. 326 | Cornelsen S. 413–416',
    tensionLevel: 8,
    mapType: 'germany-division',
    imageCaption: 'Zwei deutsche Staaten an der Frontlinie des Kalten Krieges (Karikatur Nr. 17!)',
    whatHappened:
      'Am 23. Mai 1949 trat im Westen das Grundgesetz der Bundesrepublik Deutschland (BRD) in Kraft. Am 7. Oktober 1949 folgte im Osten die Gründung der Deutschen Demokratischen Republik (DDR) als SED-Staat.',
    causes: [
      'Unvereinbare Vorstellungen der Westalliierten und der UdSSR über Deutschlands Zukunft.',
      'Frankfurter Dokumente (1948) im Westen und Volkskongressbewegung in der SBZ.',
      'Der Kalte Krieg machte ein gemeinsames neutrales Deutschland für beide Seiten zu riskant.'
    ],
    consequences: [
      'Deutschland blieb über 40 Jahre lang in Demokratie (BRD) und Einparteiendiktatur (DDR) geteilt.',
      'Beide Staaten wurden als „Frontstaaten“ fest in West- bzw. Ostblock integriert.',
      'Tiefe Ohnmacht und Kriegsangst in der deutschen Bevölkerung (vgl. deine Karikatur Nr. 17, 1950!).'
    ],
    whyImportant:
      'Die doppelte Staatsgründung 1949 war das sichtbarste Ergebnis der Blockbildung in Europa – und bildet den exakten Kontext deiner Karikatur Nr. 17 („Ungemütlicher Weideplatz“).',
    merksatz: '1949 wurde aus dem besetzten Deutschland das geteilte Frontgebiet zweier feindlicher Weltsysteme.',
    actors: ['Konrad Adenauer', 'Walter Ulbricht', 'Parlamentarischer Rat', 'SED'],
    relatedIds: ['berlin-blockade', 'nato-gruendung', 'mauerbau'],
    deepDive: {
      context:
        'Das Grundgesetz war bewusst als Provisorium gedacht (bis zur Wiedervereinigung). In der BRD setzte Adenauer auf Westbindung und Soziale Marktwirtschaft; in der DDR sicherte die SED ihre Macht durch Einheitslisten und ab 1950 durch die Stasi (Cornelsen S. 431).',
      details: [
        'BRD: 23. Mai 1949 (Grundgesetz), zunächst noch unter Besatzungsstatut bis 1955.',
        'DDR: 7. Oktober 1949, ab 1950 Mitglied im RGW und ab 1955 im Warschauer Pakt.'
      ]
    },
    checkQuestion: {
      question: 'Warum passt deine Karikatur Nr. 17 („Ungemütlicher Weideplatz“, April 1950) genau in diese Phase?',
      options: [
        'Weil Deutschland 1950 gerade wiedervereinigt wurde',
        'Weil Deutschland nach 1949 ohne eigene Macht direkt auf der Konfliktlinie zwischen USA und UdSSR festsaß',
        'Weil 1950 die Berliner Mauer fiel',
        'Weil Deutschland 1950 eigene Atomraketen besaß'
      ],
      correctIndex: 1,
      explanation:
        'Kurz nach der Teilung 1949 fühlten sich viele Deutsche wie ein angepflocktes Lamm zwischen den hochgerüsteten Supermächten.'
    }
  },
  {
    id: 'koreakrieg',
    year: '1950–1953',
    sortYear: 1950.5,
    title: 'Koreakrieg (Erster Stellvertreterkrieg)',
    phase: 'phase2',
    categories: ['proxy', 'crises'],
    examRelevant: true,
    sourceTag: 'Schulbuch & Unterricht',
    textbookRef: 'Buchners S. 331 | Cornelsen S. 388, 403 (M3)',
    tensionLevel: 9,
    mapType: 'korea',
    imageCaption: 'Teilung am 38. Breitengrad – Fieberkurve Station 3',
    whatHappened:
      'Im Juni 1950 griff das kommunistische Nordkorea den pro-westlichen Süden an. Die USA griffen unter einem UN-Mandat ein, woraufhin China hunderttausende Soldaten zur Rettung Nordkoreas schickte. 1953 endete der Krieg mit einem Waffenstillstand an der alten Grenze.',
    causes: [
      'Teilung Koreas am 38. Breitengrad seit 1945 in zwei gegensätzliche Staaten.',
      'Nordkoreas Machthaber Kim Il-sung wollte das Land mit Stalins Billigung gewaltsam vereinigen.',
      'Die USA fürchteten nach dem Sieg Maos in China (1949) den Verlust ganz Asiens.'
    ],
    consequences: [
      '3 bis 4 Millionen Tote – doch die Grenze blieb am 38. Breitengrad (bis heute!).',
      'Massive globale Aufrüstung; Westeuropa fürchtete einen ähnlichen Angriff auf Deutschland.',
      'Beschleunigte die westdeutsche Wiederbewaffnung (Bundeswehr ab 1955/56).'
    ],
    whyImportant:
      'Der Koreakrieg war der erste große „heiße“ Stellvertreterkrieg (+9° auf deiner Fieberkurve) und zeigte, dass der Kalte Krieg weltweit eskalieren konnte.',
    merksatz: 'Korea 1950–53: Erster blutiger Stellvertreterkrieg – ohne Atomwaffen, aber mit weltweiter Aufrüstung als Folge.',
    actors: ['Harry S. Truman', 'Kim Il-sung', 'Mao Zedong', 'Douglas MacArthur', 'Josef Stalin'],
    relatedIds: ['wettruesten-abschreckung', 'warschauer-pakt', 'vietnamkrieg'],
    deepDive: {
      context:
        'US-General MacArthur wollte sogar Atombomben gegen China einsetzen – Präsident Truman entließ ihn 1951 und hielt den Krieg bewusst „begrenzt“ (Cornelsen S. 388).',
      details: [
        'Die UdSSR unterstützte Nordkorea mit Waffen und heimlich auch Kampfpiloten, vermied aber eine offene Kriegserklärung an die USA.',
        'Ein offizieller Friedensvertrag existiert bis heute nicht – nur ein Waffenstillstand.'
      ]
    },
    checkQuestion: {
      question: 'Welche direkte Folge hatte der Koreakrieg (1950–1953) für Westdeutschland?',
      options: [
        'Die sofortige Wiedervereinigung Deutschlands',
        'Die Debatte und Entscheidung zur westdeutschen Wiederbewaffnung (Bundeswehr)',
        'Der Austritt der BRD aus der EWG',
        'Der Abbau aller US-Truppen in Europa'
      ],
      correctIndex: 1,
      explanation:
        'Die Parallele zwischen dem geteilten Korea und dem geteilten Deutschland löste in Westeuropa große Angst aus und beschleunigte die Wiederbewaffnung der BRD.'
    }
  },
  {
    id: 'wettruesten-abschreckung',
    year: '1949–1957',
    sortYear: 1953,
    title: 'Wettrüsten, H-Bombe & Atomares Patt',
    phase: 'phase2',
    categories: ['arms'],
    examRelevant: true,
    sourceTag: 'Schulbuch & Unterricht',
    textbookRef: 'Buchners S. 326 | Cornelsen S. 388, 392–393',
    tensionLevel: 8,
    mapType: 'none',
    imageCaption: 'Vom US-Atommonopol zum „Gleichgewicht des Schreckens“ (MAD)',
    whatHappened:
      'Nach der ersten sowjetischen Atombombe (1949) entwickelten beide Seiten die noch viel stärkere Wasserstoffbombe (USA 1952, UdSSR 1953). Mit dem sowjetischen Satelliten „Sputnik“ (1957) wurde klar: Beide konnten sich nun weltweit atomar vernichten.',
    causes: [
      'Tiefes gegenseitiges Misstrauen: Keine Seite wollte militärisch unterlegen sein.',
      'Ende des US-Atommonopols 1949 startete eine ungebremste Rüstungsspirale.',
      'Technologische Konkurrenz im All und bei Trägerraketen.'
    ],
    consequences: [
      'Entstehung des „Gleichgewichts des Schreckens“ (MAD – gegenseitig zugesicherte Vernichtung).',
      'Ein direkter Krieg zwischen USA und UdSSR wurde zum Selbstmord – das verhinderte paradoxerweise den 3. Weltkrieg.',
      'Gigantische Rüstungskosten überforderten langfristig vor allem die sowjetische Wirtschaft.'
    ],
    whyImportant:
      'Ohne das Prinzip der atomaren Abschreckung (MAD) versteht man weder, warum der Kalte Krieg „kalt“ blieb, noch deine Karikatur Nr. 5 (Armdrücken auf H-Bomben)!',
    merksatz: 'Atomares Patt (MAD): Wer zuerst schießt, stirbt als Zweiter – Abschreckung sicherte einen extrem gefährlichen Nicht-Frieden.',
    actors: ['USA', 'Sowjetunion', 'Dwight D. Eisenhower', 'Nikita Chruschtschow'],
    relatedIds: ['koreakrieg', 'kubakrise', 'nato-doppelbeschluss'],
    deepDive: {
      context:
        'US-Präsident Eisenhower warnte 1961 selbst vor dem wachsenden Einfluss des „militärisch-industriellen Komplexes“ (Cornelsen S. 392–393, inkl. Diagramm der Verteidigungsausgaben).',
      details: [
        'Sputnik-Schock (4. Okt. 1957): Die USA waren erstmals auf eigenem Boden durch sowjetische Interkontinentalraketen verwundbar.',
        'Übergang von „massiver Vergeltung“ zu „flexible response“ in den 1960er-Jahren.'
      ]
    },
    checkQuestion: {
      question: 'Was bedeutete der „Sputnik-Schock“ im Jahr 1957 für die USA?',
      options: [
        'Die Sowjetunion hatte die erste Mondlandung geschafft.',
        'Die USA erkannten, dass sowjetische Langstreckenraketen nun auch das US-Festland erreichen konnten.',
        'Die NATO löste sich auf.',
        'Alle Atomwaffen wurden verboten.'
      ],
      correctIndex: 1,
      explanation:
        'Die Trägerrakete von Sputnik bewies, dass die UdSSR Interkontinentalraketen bauen konnte – die USA waren nicht mehr unverwundbar.'
    }
  },
  {
    id: 'stalin-tod-entstalinisierung',
    year: '1953–1956',
    sortYear: 1954.2,
    title: 'Stalins Tod, Chruschtschow & 17. Juni 1953',
    phase: 'phase3',
    categories: ['crises', 'germany'],
    examRelevant: true,
    sourceTag: 'Schulbuch & Unterricht',
    textbookRef: 'Buchners S. 326 | Cornelsen S. 390, 432–433',
    tensionLevel: 6.5,
    mapType: 'germany-division',
    imageCaption: '„Tauwetter“ nach Stalins Tod – aber Panzer gegen Aufstände im Ostblock',
    whatHappened:
      'Nach Stalins Tod (März 1953) übernahm Nikita Chruschtschow die Führung, rechnete 1956 mit Stalins Terror ab (Entstalinisierung) und rief die „friedliche Koexistenz“ aus. Aufstände im Ostblock (DDR 17. Juni 1953) wurden dennoch mit Panzern zerschlagen.',
    causes: [
      'Tod des Diktators Stalin (5. März 1953) löste Machtkämpfe und Hoffnungen auf Freiheit aus.',
      'In der DDR lösten wirtschaftliche Not und erhöhte Arbeitsnormen den Volksaufstand vom 17. Juni 1953 aus.',
      'Chruschtschow wollte das System modernisieren und einen Atomkrieg vermeiden.'
    ],
    consequences: [
      'Leichtes „Tauwetter“ im Ost-West-Verhältnis (erste Gipfeltreffen).',
      'Sowjetische Panzer schlugen den 17. Juni 1953 nieder – der Westen griff nicht ein.',
      'Entstalinisierung weckte in Osteuropa (Polen, Ungarn 1956) weitere Freiheitsbewegungen.'
    ],
    whyImportant:
      'Zeigt die Doppelgesichtigkeit nach 1953: Nach außen „friedliche Koexistenz“, nach innen eiserne Kontrolle des Ostblocks.',
    merksatz: 'Nach Stalins Tod gab es mehr Dialog mit dem Westen – doch im eigenen Machtbereich duldete Moskau keinen Aufstand.',
    actors: ['Josef Stalin', 'Nikita Chruschtschow', 'Walter Ulbricht'],
    relatedIds: ['warschauer-pakt', 'ungarn-1956', 'mauerbau'],
    deepDive: {
      context:
        'In Cornelsen (S. 432–433, 439) wird der 17. Juni 1953 ausführlich behandelt: Was als Bauarbeiterstreik begann, wurde schnell zu einem landesweiten Aufstand für freie Wahlen und deutsche Einheit.',
      details: [
        'In der BRD war der 17. Juni bis 1990 der „Tag der Deutschen Einheit“.',
        '„Friedliche Koexistenz“ (1956) hieß nicht Freundschaft, sondern Systemwettstreit ohne Atomkrieg.'
      ]
    },
    checkQuestion: {
      question: 'Was bedeutete Chruschtschows Prinzip der „friedlichen Koexistenz“ (1956)?',
      options: [
        'Die Sowjetunion gab den Kommunismus auf.',
        'Systemwettstreit zwischen Kapitalismus und Kommunismus ohne direkten Atomkrieg',
        'Freie Wahlen in allen Ländern des Ostblocks',
        'Sofortige Auflösung von NATO und Warschauer Pakt'
      ],
      correctIndex: 1,
      explanation:
        'Chruschtschow wollte den Atomkrieg vermeiden, war aber überzeugt, dass der Sozialismus im friedlichen Wettbewerb siegen würde.'
    }
  },
  {
    id: 'warschauer-pakt',
    year: '1955',
    sortYear: 1955.4,
    title: 'Gründung des Warschauer Pakts',
    phase: 'phase3',
    categories: ['treaties', 'arms'],
    examRelevant: true,
    sourceTag: 'Schulbuch & Unterricht',
    textbookRef: 'Buchners S. 326 | Cornelsen S. 385, 432',
    tensionLevel: 6.5,
    mapType: 'nato-warsaw',
    imageCaption: 'Endgültige militärische Zweiteilung Europas – Fieberkurve Station 4',
    whatHappened:
      'Am 14. Mai 1955 schlossen die Sowjetunion und sieben osteuropäische Satellitenstaaten (darunter die DDR) den Warschauer Pakt – ein gemeinsames Militärbündnis unter sowjetischem Oberbefehl.',
    causes: [
      'Direkte Reaktion auf den NATO-Beitritt und die Wiederbewaffnung der Bundesrepublik (Mai 1955).',
      'Die UdSSR wollte die militärische Kontrolle über ihre osteuropäischen Verbündeten festigen.',
      'Reaktion auf die Ablehnung von Neutralitätsplänen für Deutschland.'
    ],
    consequences: [
      'Europa war nun in zwei hochgerüstete, fest organisierte Militärblöcke geteilt.',
      'Die DDR gründete 1956 die Nationale Volksarmee (NVA).',
      'Der Pakt diente Moskau später auch zur gewaltsamen Disziplinierung eigener Mitglieder (z. B. Prag 1968).'
    ],
    whyImportant:
      'Station 4 deiner Fieberkurve: Auch wenn die akute Weltkriegsangst nach Korea leicht sank (+6,5°), zementierte der Warschauer Pakt die Spaltung Europas auf 36 Jahre.',
    merksatz: 'BRD in die NATO (1955) → UdSSR gründet Warschauer Pakt (1955): Europas militärische Zweiteilung ist komplett.',
    actors: ['Sowjetunion', 'DDR', 'Polen', 'Ungarn', 'ČSSR'],
    relatedIds: ['nato-gruendung', 'ungarn-1956', 'prager-fruehling'],
    deepDive: {
      context:
        'Anders als die NATO war der Warschauer Pakt kein Bündnis gleichberechtigter Partner, sondern klar auf die Führung der Roten Armee ausgerichtet.',
      details: [
        'Tipp für deine Fieberkurve: Erkläre in der Prüfung ruhig, dass die Kurve von +9° (Korea) auf +6,5° sank, weil kein aktiver Krieg mehr tobte, aber die Blockspannung hoch blieb.'
      ]
    },
    checkQuestion: {
      question: 'Was war der direkte Anlass für die Gründung des Warschauer Pakts im Mai 1955?',
      options: [
        'Die Kubakrise',
        'Der NATO-Beitritt der Bundesrepublik Deutschland',
        'Der Einmarsch in Afghanistan',
        'Die KSZE-Schlussakte'
      ],
      correctIndex: 1,
      explanation:
        'Nur wenige Tage nach dem NATO-Beitritt der BRD (9. Mai 1955) gründete Moskau am 14. Mai 1955 den Warschauer Pakt.'
    }
  },
  {
    id: 'ungarn-1956',
    year: '1956',
    sortYear: 1956.8,
    title: 'Volksaufstand in Ungarn',
    phase: 'phase3',
    categories: ['crises'],
    examRelevant: true,
    sourceTag: 'Schulbuch & Unterricht',
    textbookRef: 'Buchners S. 326 | Cornelsen S. 390',
    tensionLevel: 7.5,
    mapType: 'nato-warsaw',
    imageCaption: 'Sowjetische Panzer stoppen Ungarns Austritt aus dem Ostblock',
    whatHappened:
      'Im Oktober/November 1956 erhoben sich Studenten und Bürger in Ungarn gegen die kommunistische Diktatur. Als Ministerpräsident Imre Nagy freie Wahlen und den Austritt aus dem Warschauer Pakt ankündigte, schlug die Rote Armee den Aufstand blutig nieder.',
    causes: [
      'Hoffnung auf echte Freiheit nach Chruschtschows Entstalinisierungs-Rede (Feb. 1956).',
      'Tiefe Unzufriedenheit mit sowjetischer Bevormundung und wirtschaftlicher Not.',
      'Der angekündigte Austritt aus dem Warschauer Pakt bedrohte Moskaus Sicherheitsgürtel.'
    ],
    consequences: [
      'Über 2.500 Tote, rund 200.000 Ungarn flohen in den Westen; Imre Nagy wurde hingerichtet.',
      'Der Westen protestierte nur verbal (auch abgelenkt durch die gleichzeitige Suez-Krise) – kein militärisches Eingreifen.',
      'Klare Botschaft: Die USA respektierten die sowjetische Einflusssphäre, um keinen Atomkrieg zu riskieren.'
    ],
    whyImportant:
      'Beweist schon 1956, dass die Sowjetunion jeden Ausbruch aus dem Ostblock gewaltsam stoppte – und der Westen nicht militärisch helfen würde.',
    merksatz: 'Ungarn 1956: Freiheit war im Ostblock tabu – und der Westen griff wegen der Atomkriegsgefahr nicht ein.',
    actors: ['Imre Nagy', 'Nikita Chruschtschow', 'Rote Armee'],
    relatedIds: ['stalin-tod-entstalinisierung', 'warschauer-pakt', 'prager-fruehling'],
    deepDive: {
      context:
        'Zeitgleich fand im Herbst 1956 die Suez-Krise im Nahen Osten statt (Großbritannien, Frankreich und Israel gegen Ägypten), was den Westen zusätzlich spaltete und von Ungarn ablenkte.',
      details: [
        'Trotz der damaligen US-Rhetorik vom „Roll Back“ (Zurückdrängen des Kommunismus) blieb die reale Politik vorsichtig.'
      ]
    },
    checkQuestion: {
      question: 'Warum griffen die USA beim blutigen Ungarn-Aufstand 1956 nicht militärisch ein?',
      options: [
        'Sie hatten 1956 keine Armee mehr in Europa.',
        'Sie wollten keinen direkten Atomkrieg mit der Sowjetunion in deren Einflusssphäre riskieren.',
        'Sie unterstützten die sowjetische Regierung in Ungarn.',
        'Ungarn war Mitglied der NATO.'
      ],
      correctIndex: 1,
      explanation:
        'Beide Supermächte vermieden militärische Eingriffe in der direkten Einflusssphäre des anderen, weil dies das Risiko eines Atomkriegs bedeutet hätte.'
    }
  },
  {
    id: 'mauerbau',
    year: '1961',
    sortYear: 1961.6,
    title: 'Zweite Berlin-Krise & Bau der Berliner Mauer',
    phase: 'phase3',
    categories: ['crises', 'germany'],
    examRelevant: true,
    sourceTag: 'Schulbuch & Unterricht',
    textbookRef: 'Buchners S. 331 | Cornelsen S. 388, 434–436, 442',
    tensionLevel: 8.5,
    mapType: 'germany-division',
    imageCaption: '13. August 1961: Abriegelung West-Berlins – Fieberkurve Station 5',
    whatHappened:
      'In der Nacht zum 13. August 1961 riegelten DDR-Sicherheitskräfte mit sowjetischer Rückendeckung alle Sektorengrenzen nach West-Berlin ab und errichteten die Berliner Mauer.',
    causes: [
      'Massenflucht („Abstimmung mit den Füßen“): Über 2,6 Mio. DDR-Bürger – meist junge Fachkräfte – waren seit 1949 geflohen.',
      'Die DDR stand wirtschaftlich und politisch vor dem Ausbluten.',
      'Chruschtschows Berlin-Ultimatum (1958) hatte die Krise um West-Berlin jahrelang angeheizt.'
    ],
    consequences: [
      'Familien und eine ganze Stadt wurden über 28 Jahre lang brutal zerrissen; an der Grenze gab es Schießbefehl.',
      'Die DDR konnte sich wirtschaftlich stabilisieren, verlor aber jede moralische Glaubwürdigkeit.',
      'Paradox: Da die USA den Status quo in Ost-Berlin hinnahmen, sank danach die akute Kriegsgefahr um Berlin.'
    ],
    whyImportant:
      'Station 5 deiner Fieberkurve (+8,5°): Das wohl stärkste sichtbare Symbol des Eisernen Vorhangs und der Unfreiheit im Ostblock.',
    merksatz: 'Die Mauer rettete 1961 die SED-Diktatur vor der Massenflucht – und wurde zum weltweiten Symbol der Teilung.',
    actors: ['Walter Ulbricht', 'Erich Honecker', 'Nikita Chruschtschow', 'John F. Kennedy'],
    relatedIds: ['brd-ddr', 'kubakrise', 'mauerfall'],
    causeEffectChain: [
      'Unfreiheit & Mangelwirtschaft in der DDR',
      'Massenflucht über West-Berlin (2,6 Mio. Menschen)',
      '13. August 1961: Bau der Berliner Mauer',
      'Zementierung der Teilung für 28 Jahre'
    ],
    deepDive: {
      context:
        'Noch zwei Monate vorher hatte Walter Ulbricht behauptet: „Niemand hat die Absicht, eine Mauer zu errichten.“ Organisiert wurde der geheime Bau von Erich Honecker. Im Cornelsen S. 442 (M1) siehst du echte Stimmungsberichte aus Ost-Berlin vom 13. August 1961.',
      details: [
        'Kennedy sagte privat: „Eine Mauer ist verdammt noch mal besser als ein Krieg.“',
        'Oktober 1961: Panzer-Konfrontation am Checkpoint Charlie – letzte direkte Berlin-Eskalation.'
      ]
    },
    checkQuestion: {
      question: 'Was war der eigentliche Hauptgrund für den Bau der Berliner Mauer am 13. August 1961?',
      options: [
        'Abwehr eines unmittelbar bevorstehenden NATO-Angriffs auf Ost-Berlin',
        'Stopp der Massenflucht von Millionen DDR-Bürgern („Abstimmung mit den Füßen“) über West-Berlin',
        'Vorbereitung der deutschen Wiedervereinigung',
        'Umsetzung der KSZE-Schlussakte'
      ],
      correctIndex: 1,
      explanation:
        'Offiziell nannte die SED sie „antifaschistischen Schutzwall“ – in Wahrheit diente sie dazu, die eigene Bevölkerung am Weglaufen zu hindern.'
    }
  },
  {
    id: 'kubakrise',
    year: '1962',
    sortYear: 1962.8,
    title: 'Die Kubakrise (13 Tage am Abgrund)',
    phase: 'phase3',
    categories: ['crises', 'arms'],
    examRelevant: true,
    sourceTag: 'Schulbuch & Unterricht',
    textbookRef: 'Buchners S. 331–335 | Cornelsen S. 388–391, 403',
    tensionLevel: 10,
    mapType: 'cuba',
    imageCaption: 'Sowjetische Raketen auf Kuba & US-Seeblockade – Fieberkurve Maximum (+10°) & Karikatur Nr. 5',
    whatHappened:
      'Im Oktober 1962 entdeckten US-Aufklärungsflugzeuge heimlich stationierte sowjetische Atomraketen auf Kuba. US-Präsident Kennedy verhängte eine Seeblockade („Quarantäne“). 13 Tage lang stand die Welt unmittelbar vor einem Atomkrieg, bis beide Seiten einen Kompromiss fanden.',
    causes: [
      'Nach Fidel Castros Revolution (1959) und der gescheiterten US-Invasion in der Schweinebucht (1961) suchte Kuba sowjetischen Schutz.',
      'Chruschtschow wollte ein Gegengewicht zu den US-Jupiter-Atomraketen in der Türkei und Italien schaffen.',
      'Machtprobe der beiden Supermächte im atomaren Wettrüsten.'
    ],
    consequences: [
      'Öffentlich: UdSSR zieht Raketen aus Kuba ab, USA versprechen, Kuba nicht anzugreifen.',
      'Geheim: USA ziehen im Gegenzug ihre Jupiter-Atomraketen aus der Türkei ab!',
      'Schock über die Nähe zum Atomkrieg führt zum „Heißen Draht“ (1963), Atomteststopp und Beginn der Entspannungspolitik.'
    ],
    whyImportant:
      'Absolutes Maximum deiner Fieberkurve (+10°) und Thema deiner Karikatur Nr. 5 (Illingworth): Der einzige Moment, in dem die Supermächte direkt mit einsatzbereiten Atomwaffen aufeinandertrafen – und zugleich der Wendepunkt!',
    merksatz: 'Kubakrise 1962: Höchste Atomkriegsgefahr (+10°) – gelöst durch Kompromiss (Kuba gegen Türkei), ausgelöst wurde die Entspannung.',
    actors: ['John F. Kennedy', 'Nikita Chruschtschow', 'Fidel Castro'],
    relatedIds: ['wettruesten-abschreckung', 'mauerbau', 'ostpolitik'],
    causeEffectChain: [
      'Castro-Revolution (1959) + Schweinebucht (1961) + US-Raketen in der Türkei',
      'UdSSR stationiert heimlich Atomraketen auf Kuba (Okt. 1962)',
      'US-Seeblockade („Quarantäne“) → 13 Tage akute Atomkriegsgefahr',
      'Kompromiss (Raketenabzug Kuba ↔ Türkei) → „Heißer Draht“ & Entspannung'
    ],
    deepDive: {
      context:
        'In beiden deiner Schulbücher (Buchners S. 334, Cornelsen S. 403) ist genau deine Karikatur Nr. 5 (Illingworth, Daily Mail) abgedruckt! Dort wirkt es wie ein reiner Sieg Kennedys, weil der geheime Türkei-Deal 1962 noch nicht bekannt war.',
      details: [
        'Warum „Quarantäne“? Eine „Blockade“ wäre völkerrechtlich ein Kriegsakt gewesen.',
        'Am „Schwarzen Samstag“ (27. Okt. 1962) wurde ein US-U2-Flugzeug über Kuba abgeschossen – und ein sowjetischer U-Boot-Offizier (Wassili Archipow) verhinderte persönlich den Abschuss eines Atomtorpedos.'
      ],
      controversy:
        'War Kennedys harter Kurs mutiges Krisenmanagement oder unverantwortliches Pokern mit der Menschheit?'
    },
    checkQuestion: {
      question: 'Welches wichtige geheime Zugeständnis machten die USA zur Lösung der Kubakrise 1962?',
      options: [
        'Sie übergaben West-Berlin an die DDR.',
        'Sie sagten den Abzug ihrer eigenen Jupiter-Atomraketen aus der Türkei zu.',
        'Sie traten aus der NATO aus.',
        'Sie lieferten Waffen an Fidel Castro.'
      ],
      correctIndex: 1,
      explanation:
        'Neben dem öffentlichen Nichtangriffsversprechen für Kuba versprachen die USA geheim den Abzug ihrer Atomraketen aus der Türkei – ein Detail, das in westlichen Karikaturen von 1962 fehlt!'
    }
  },
  {
    id: 'vietnamkrieg',
    year: '1955–1975',
    sortYear: 1965,
    title: 'Der Vietnamkrieg (Domino-Theorie & Guerillakrieg)',
    phase: 'phase4',
    categories: ['proxy', 'crises'],
    examRelevant: true,
    sourceTag: 'Schulbuch & Unterricht',
    textbookRef: 'Buchners S. 332–333 | Cornelsen S. 389–390',
    tensionLevel: 7,
    mapType: 'vietnam',
    imageCaption: 'Teilung am 17. Breitengrad & Ho-Chi-Minh-Pfad – wichtig für Karikatur Nr. 14!',
    whatHappened:
      'Nach dem Abzug Frankreichs (1954) war Vietnam in den kommunistischen Norden (Ho Chi Minh) und den pro-westlichen Süden geteilt. Ab 1964/65 griffen die USA mit über 500.000 Soldaten massiv ein, scheiterten aber am Guerillakrieg des Vietcong und zogen sich 1973 geschlagen zurück; 1975 siegte Nordvietnam.',
    causes: [
      'US-Domino-Theorie: Fällt Südvietnam an den Kommunismus, fallen alle Nachbarstaaten Südostasiens hinterher.',
      'Tonkin-Zwischenfall (August 1964) diente US-Präsident Johnson als Anlass für den offenen Kriegseintritt.',
      'Unterstützung Nordvietnams und des Vietcong durch die Sowjetunion und China.'
    ],
    consequences: [
      'Ca. 3 Millionen vietnamesische und über 58.000 US-Tote; massive Zerstörung durch Napalm und Agent Orange.',
      'Nach der Tet-Offensive (1968) wuchs die weltweite Antikriegs- und Studentenbewegung massiv.',
      'Schwerstes militärisches und moralisches Trauma der USA („Vietnam-Syndrom“); 1975 kommunistisches Gesamt-Vietnam.'
    ],
    whyImportant:
      'Fehlt auf deiner ursprünglichen Fieberkurve – ist aber ZWINGEND für deine Prüfung, weil deine Karikatur Nr. 14 („Willkommen in Vietghanistan“) direkt auf dieses US-Scheitern anspielt!',
    merksatz: 'Vietnam (1955–75): Selbst eine hochgerüstete Supermacht scheiterte im Dschungel an Guerillakämpfern und der eigenen Öffentlichkeit.',
    actors: ['Ho Chi Minh', 'Lyndon B. Johnson', 'Richard Nixon', 'Vietcong'],
    relatedIds: ['koreakrieg', 'afghanistan-1979', 'ostpolitik'],
    causeEffectChain: [
      'Teilung Vietnams (1954) & Domino-Theorie',
      'Tonkin-Zwischenfall (1964) → US-Massenintervention',
      'Guerillakrieg & Tet-Offensive (1968) → US-Protestbewegung',
      'US-Rückzug (1973) & kommunistischer Sieg (1975)'
    ],
    deepDive: {
      context:
        'Der Vietnamkrieg lief zeitgleich zur Entspannungspolitik in Europa! Das beweist, dass „Entspannung“ zwischen Washington und Moskau keineswegs Weltfrieden bedeutete.',
      details: [
        'Tet-Offensive (Jan. 1968): Militärisch abgewehrt, aber medial ein Schock für die US-Bevölkerung.',
        'Ho-Chi-Minh-Pfad: Nachschubroute durch Laos und Kambodscha für den Vietcong.'
      ]
    },
    checkQuestion: {
      question: 'Warum war die Tet-Offensive (1968) ein entscheidender Wendepunkt im Vietnamkrieg?',
      options: [
        'Weil Nordvietnam sofort kapitulierte',
        'Weil die Fernsehbilder in den USA die Illusion zerstörten, der Krieg sei bald gewonnen',
        'Weil die Sowjetunion Atombomben einsetzte',
        'Weil die UNO Vietnam wiedervereinigte'
      ],
      correctIndex: 1,
      explanation:
        'Obwohl die USA die Offensive militärisch zurückschlugen, kippte die Stimmung in der amerikanischen Öffentlichkeit endgültig gegen den Krieg.'
    }
  },
  {
    id: 'prager-fruehling',
    year: '1968',
    sortYear: 1968.6,
    title: 'Prager Frühling & Breschnew-Doktrin',
    phase: 'phase4',
    categories: ['crises'],
    examRelevant: true,
    sourceTag: 'Schulbuch & Unterricht',
    textbookRef: 'Buchners S. 333, 335 (M2) | Cornelsen S. 390',
    tensionLevel: 3.5,
    mapType: 'nato-warsaw',
    imageCaption: 'Einmarsch des Warschauer Pakts in die ČSSR – Fieberkurve Station 7',
    whatHappened:
      '1968 versuchte der tschechoslowakische Parteichef Alexander Dubček einen „Sozialismus mit menschlichem Antlitz“ (Pressefreiheit, Reformen). Im August 1968 marschierten Truppen des Warschauer Pakts ein und beendeten die Reformen gewaltsam.',
    causes: [
      'Reformbewegung in der ČSSR forderte Meinungsfreiheit, mehr Demokratie und wirtschaftliche Reformen.',
      'Moskau fürchtete, die Reformwelle könne auf DDR, Polen und andere Ostblockstaaten überspringen.',
      'Sicherung des kommunistischen Machtmonopols.'
    ],
    consequences: [
      'Verkündung der Breschnew-Doktrin („begrenzte Souveränität“ sozialistischer Staaten).',
      'Der Westen mischte sich militärisch nicht ein → keine direkte Weltkriegsgefahr.',
      'Entspannungspolitik wurde kurz verzögert, aber ab 1969 dennoch fortgesetzt.'
    ],
    whyImportant:
      'Station 7 deiner Fieberkurve: Zeigt, warum deine Kurve hier niedriger liegt als 1962 – brutal für die ČSSR, aber keine direkte Konfrontation zwischen USA und UdSSR.',
    merksatz: 'Prag 1968 & Breschnew-Doktrin: Moskau hielt den Ostblock mit Panzern zusammen – der Westen schaute wegen der Entspannung zu.',
    actors: ['Alexander Dubček', 'Leonid Breschnew', 'Warschauer Pakt'],
    relatedIds: ['ungarn-1956', 'ostpolitik', 'gorbatschow-reformen'],
    deepDive: {
      context:
        'Die Breschnew-Doktrin (Buchners S. 335, M2) legte fest, dass kein Land den Sozialismus verlassen darf. Erst als Gorbatschow diese Doktrin 1987/88 aufgab, wurden die friedlichen Revolutionen von 1989 möglich!',
      details: [
        'Rund 500.000 Soldaten des Warschauer Pakts besetzten am 20./21. August 1968 die ČSSR.'
      ]
    },
    checkQuestion: {
      question: 'Was besagte die nach dem Prager Frühling 1968 formulierte „Breschnew-Doktrin“?',
      options: [
        'Alle Ostblockstaaten dürfen frei über ihre Regierungsform abstimmen.',
        'Sozialistische Staaten haben nur eine begrenzte Souveränität – bei Gefahr für den Sozialismus darf der Ostblock militärisch eingreifen.',
        'Die Sowjetunion rüstet alle Atomwaffen ab.',
        'Die USA und UdSSR teilen sich Europa neu auf.'
      ],
      correctIndex: 1,
      explanation:
        'Mit der Breschnew-Doktrin rechtfertigte Moskau den Einmarsch in die ČSSR und schreckte weitere Reformversuche im Ostblock ab.'
    }
  },
  {
    id: 'ostpolitik',
    year: '1969–1972',
    sortYear: 1971,
    title: 'Neue Ostpolitik & SALT I',
    phase: 'phase4',
    categories: ['detente', 'germany', 'treaties'],
    examRelevant: true,
    sourceTag: 'Abitur Hessen 2027',
    textbookRef: 'Cornelsen S. 392–393 | (Buchners S. 336–339 fehlen im Scan)',
    tensionLevel: -4,
    mapType: 'germany-division',
    imageCaption: '„Wandel durch Annäherung“ – Brücke zwischen 1968 und Helsinki 1975',
    whatHappened:
      'Bundeskanzler Willy Brandt (SPD) startete ab 1969 die Neue Ostpolitik („Wandel durch Annäherung“) und schloss Verträge mit Moskau, Warschau (1970) und der DDR (Grundlagenvertrag 1972). Parallel begrenzten USA und UdSSR 1972 mit SALT I erstmals strategische Atomwaffen.',
    causes: [
      'Die bisherige westdeutsche Blockadehaltung (Hallstein-Doktrin) hatte die Teilung nicht überwunden.',
      'Beide Supermächte suchten nach Kuba und angesichts hoher Rüstungskosten nach Stabilität.',
      'Wunsch nach menschlichen Erleichterungen (Besuche, Familienzusammenführung).'
    ],
    consequences: [
      'Anerkennung der Nachkriegsgrenzen (Oder-Neiße-Linie) und faktische Anerkennung der DDR als Staat.',
      'Mehr Reise- und Besuchsmöglichkeiten für Deutsche; beide deutsche Staaten traten 1973 der UNO bei.',
      'SALT I & ABM-Vertrag (1972) schufen Vertrauen und machten die KSZE (1975) erst möglich.'
    ],
    whyImportant:
      'Schließt die große Lücke auf deiner Fieberkurve zwischen 1968 (+2,5°) und 1975 (-8°): Ohne Ostpolitik und SALT I wäre die KSZE-Schlussakte nie zustande gekommen!',
    merksatz: 'Brandts Ostpolitik & SALT I: Realitäten anerkennen, um Vertrauen zu schaffen und den Ostblock friedlich zu öffnen.',
    actors: ['Willy Brandt', 'Egon Bahr', 'Richard Nixon', 'Leonid Breschnew'],
    relatedIds: ['kubakrise', 'ksze-helsinki', 'prager-fruehling'],
    deepDive: {
      context:
        'Zuvor gab es bereits 1963 den „Heißen Draht“ und den Atomteststopp sowie 1968 den Atomwaffensperrvertrag. In der BRD war Brandts Ostpolitik anfangs heftig umstritten (CDU/CSU warfen ihm „Ausverkauf“ vor).',
      details: [
        'Moskauer Vertrag (Aug. 1970) & Warschauer Vertrag (Dez. 1970, Kniefall Brandts in Warschau).',
        'Grundlagenvertrag BRD–DDR (Dez. 1972): BRD hielt im „Brief zur deutschen Einheit“ trotzdem am Ziel der Wiedervereinigung fest.'
      ]
    },
    checkQuestion: {
      question: 'Was war die Leitidee hinter Willy Brandts Neuer Ostpolitik („Wandel durch Annäherung“)?',
      options: [
        'Militärische Eroberung der DDR',
        'Durch Anerkennung der bestehenden Grenzen und Verträge menschliche Erleichterungen und langfristigen Wandel im Osten erreichen',
        'Abbruch aller Kontakte zur Sowjetunion',
        'Austritt der BRD aus der NATO'
      ],
      correctIndex: 1,
      explanation:
        'Brandt und Egon Bahr erkannten, dass Konfrontation die Mauer nur verhärtete – Dialog und Verträge sollten die Teilung erträglicher machen und den Ostblock langfristig öffnen.'
    }
  },
  {
    id: 'ksze-helsinki',
    year: '1975',
    sortYear: 1975.6,
    title: 'KSZE-Schlussakte von Helsinki',
    phase: 'phase4',
    categories: ['detente', 'treaties'],
    examRelevant: true,
    sourceTag: 'Schulbuch & Unterricht',
    textbookRef: 'Buchners S. 343 (M1) | Cornelsen S. 394–395',
    tensionLevel: -8,
    mapType: 'nato-warsaw',
    imageCaption: 'Höhepunkt der Entspannung – Fieberkurve Tiefpunkt (-8°) & Karikatur Nr. 13',
    whatHappened:
      'Am 1. August 1975 unterzeichneten 35 Staaten (USA, UdSSR, Kanada und fast ganz Europa inkl. BRD & DDR) die KSZE-Schlussakte von Helsinki. Sie bestand aus drei „Körben“: Sicherheit/Grenzen, Wirtschaft und Menschenrechte.',
    causes: [
      'Der Ostblock wollte unbedingt die völkerrechtliche Anerkennung der Nachkriegsgrenzen (Korb 1).',
      'Der Westen forderte im Gegenzug verbindliche Zusagen zu Menschenrechten und Reisefreiheit (Korb 3).',
      'Beide Seiten wollten wirtschaftliche Kooperation und Entspannung in Europa absichern.'
    ],
    consequences: [
      'Tiefpunkt der Ost-West-Spannung (-8° auf deiner Fieberkurve) – Höhepunkt der Entspannungspolitik.',
      'Riesige langfristige Sprengkraft: Bürgerrechtler im Ostblock (Charta 77, Solidarność, DDR-Opposition) beriefen sich fortan auf Korb 3!',
      'Die SED-Führung reagierte nervös mit verstärkter Stasi-Überwachung (vgl. Karikatur Nr. 13!).'
    ],
    whyImportant:
      'Station 8 deiner Fieberkurve (-8°) und direkter Kontext deiner Karikatur Nr. 13 (Walter Hanel: Blumenkästen auf der Mauer): Zeigt, wie friedliche Ideen Diktaturen langfristig untergraben.',
    merksatz: 'Helsinki 1975: Der Osten bekam seine Grenzen – der Westen die Menschenrechte, die den Ostblock später von innen sprengten.',
    actors: ['35 KSZE-Staaten', 'Helmut Schmidt', 'Erich Honecker', 'Gerald Ford', 'Leonid Breschnew'],
    relatedIds: ['ostpolitik', 'afghanistan-1979', 'mauerfall'],
    deepDive: {
      context:
        'Völkerrechtlich war die Schlussakte kein bindender Vertrag, sondern eine politische Absichtserklärung. Gerade deshalb unterschrieb Moskau Korb 3 – und unterschätzte die moralische Wucht der Menschenrechte völlig.',
      details: [
        'Korb 1: Souveränität, Gewaltverzicht, Unverletzlichkeit der Grenzen (aber friedliche Grenzänderung blieb möglich!).',
        'Korb 2: Zusammenarbeit in Wirtschaft, Wissenschaft, Umwelt.',
        'Korb 3: Menschenrechte, Informations-, Meinungs- und Reisefreiheit.'
      ]
    },
    checkQuestion: {
      question: 'Warum erwies sich die KSZE-Schlussakte von Helsinki (1975) langfristig als „Bumerang“ für die Sowjetunion?',
      options: [
        'Weil die USA danach sofort in Osteuropa einmarschierten',
        'Weil sich Bürgerrechtsgruppen im Ostblock auf die Menschenrechts-Zusagen (Korb 3) berufen konnten',
        'Weil die UdSSR alle Atomwaffen abgeben musste',
        'Weil die DDR 1975 sofort aufgelöst wurde'
      ],
      correctIndex: 1,
      explanation:
        'Die Regime im Ostblock hatten Korb 3 unterschrieben, um Korb 1 (Grenzen) zu bekommen – damit gaben sie der eigenen Opposition eine internationale Berufungsgrundlage.'
    }
  },
  {
    id: 'afghanistan-1979',
    year: '1979–1989',
    sortYear: 1979.9,
    title: 'Sowjetischer Einmarsch in Afghanistan',
    phase: 'phase5',
    categories: ['proxy', 'crises'],
    examRelevant: true,
    sourceTag: 'Schulbuch & Unterricht',
    textbookRef: 'Buchners S. 340 | Cornelsen S. 393',
    tensionLevel: 8.5,
    mapType: 'afghanistan',
    imageCaption: '„Vietghanistan“ – Fieberkurve Spike (+8,5°) & Karikatur Nr. 14',
    whatHappened:
      'Im Dezember 1979 marschierten sowjetische Truppen in Afghanistan ein, um die dortige kommunistische Regierung gegen islamistische Aufständische (Mudschaheddin) zu stützen. Der Krieg dauerte fast zehn Jahre und wurde zum „sowjetischen Vietnam“.',
    causes: [
      'Das moskautreue kommunistische Regime in Kabul drohte durch Aufstände gestürzt zu werden.',
      'Moskau fürchtete einen islamistischen Umsturz direkt an seiner Südgrenze.',
      'Anwendung einer erweiterten Breschnew-Doktrin außerhalb des Warschauer Pakts.'
    ],
    consequences: [
      'Abruptes Ende der Entspannungspolitik: US-Getreideembargo, Boykott der Olympischen Spiele 1980, SALT II gestoppt.',
      'Die USA belieferten die Mudschaheddin heimlich mit Waffen (Stellvertreterkrieg!).',
      'Rund 15.000 tote Sowjetsoldaten, über 1 Mio. tote Afghanen und massive wirtschaftliche Überforderung der UdSSR.'
    ],
    whyImportant:
      'Station 9 deiner Fieberkurve (+8,5°) und direkter Hintergrund deiner Karikatur Nr. 14 („Willkommen in Vietghanistan“): Beendete die Entspannung schlagartig und beschleunigte den Niedergang der UdSSR.',
    merksatz: 'Afghanistan 1979: Moskau stützte das dortige Regime – und verstrickte sich in seinem eigenen, ruinösen „Vietnam“.',
    actors: ['Leonid Breschnew', 'Mudschaheddin', 'Jimmy Carter', 'Ronald Reagan'],
    relatedIds: ['vietnamkrieg', 'nato-doppelbeschluss', 'gorbatschow-reformen'],
    causeEffectChain: [
      'Krise der kommunistischen Regierung in Kabul',
      'Sowjetischer Einmarsch (Dez. 1979)',
      'Abruptes Ende der Entspannung + US-Waffen für Mudschaheddin',
      '10-jähriger Guerillakrieg → wirtschaftliche Erschöpfung der UdSSR'
    ],
    deepDive: {
      context:
        'Achte in der Prüfung auf den wichtigen Unterschied: Die UdSSR marschierte ein, um die kommunistische Regierung zu STÜTZEN (nicht zu stürzen!). Erst unter Gorbatschow zogen die letzten Truppen 1989 ab.',
      details: [
        'Langfristige Folge bis ins 21. Jahrhundert: Aus Teilen der von USA/Pakistan unterstützten islamistischen Kämpfer gingen später Taliban und Al-Qaida hervor.'
      ]
    },
    checkQuestion: {
      question: 'Warum zog deine Karikatur Nr. 14 („Willkommen in Vietghanistan“) 1979 den Vergleich mit Vietnam?',
      options: [
        'Weil beide Länder in Europa liegen',
        'Weil sich die hochgerüstete UdSSR wie zuvor die USA in Vietnam in einem aussichtslosen Guerillakrieg verkalkulierte',
        'Weil Vietnam 1979 in Afghanistan einmarschierte',
        'Weil beide Kriege in wenigen Tagen gewonnen wurden'
      ],
      correctIndex: 1,
      explanation:
        'In beiden Fällen scheiterte eine konventionell überlegene Supermacht im unwegsamen Gelände an hochmotivierten Guerillakämpfern.'
    }
  },
  {
    id: 'nato-doppelbeschluss',
    year: '1979–1983',
    sortYear: 1980.5,
    title: 'NATO-Doppelbeschluss & Reagans Hochrüstung',
    phase: 'phase5',
    categories: ['arms', 'crises', 'germany'],
    examRelevant: true,
    sourceTag: 'Schulbuch & Unterricht',
    textbookRef: 'Buchners S. 340, 343 (M2) | Cornelsen S. 394',
    tensionLevel: 8.5,
    mapType: 'nato-warsaw',
    imageCaption: 'SS-20 vs. Pershing II – Kontext deiner Karikatur Nr. 15 („Wettrüsten“, um 1980)',
    whatHappened:
      'Als Antwort auf neue sowjetische SS-20-Mittelstreckenraketen fasste die NATO im Dez. 1979 den Doppelbeschluss: Verhandlungsangebot an Moskau, aber bei Scheitern ab 1983 Stationierung amerikanischer Pershing-II-Raketen in Westeuropa. Ab 1981 verschärfte US-Präsident Reagan den Kurs weiter (SDI).',
    causes: [
      'Sowjetische Aufrüstung mit modernen, mobilen SS-20-Raketen gegen Westeuropa.',
      'Westeuropäische Angst (v. a. Kanzler Helmut Schmidt) vor einer „Sicherheitslücke“.',
      'Ab 1981: Ronald Reagans „Politik der Stärke“ gegen das „Reich des Bösen“.'
    ],
    consequences: [
      'Abbruch der Abrüstungsgespräche 1983 und Stationierung von Pershing-II-Raketen in der BRD.',
      'Riesige Friedensbewegung in Westeuropa (z. B. 300.000 Demonstranten im Bonner Hofgarten 1981).',
      'Enormer finanzieller Rüstungsdruck (inkl. Weltraumprogramm SDI) auf die marode sowjetische Wirtschaft.'
    ],
    whyImportant:
      'Direkter Kontext deiner Karikatur Nr. 15 (Steve Kelley, um 1980): Zeigt, warum den Europäern zwischen beiden säbelrasselnden Supermächten vor Angst die Knie schlotterten!',
    merksatz: 'NATO-Doppelbeschluss (1979): Erst verhandeln, sonst nachrüsten – löste Kriegsangst und Friedensbewegung in Europa aus.',
    actors: ['Helmut Schmidt', 'Ronald Reagan', 'Leonid Breschnew', 'Friedensbewegung'],
    relatedIds: ['afghanistan-1979', 'inf-vertrag', 'wettruesten-abschreckung'],
    deepDive: {
      context:
        'In Buchners S. 350–351 wird kontrovers diskutiert, ob Reagans Hochrüstung (und SDI) die Sowjetunion „totgerüstet“ hat (Brzeziński) oder ob innere Schwäche und Entspannung entscheidender waren (Brown/Young).',
      details: [
        'Mittelstreckenraketen waren für Europäer so bedrohlich, weil sie genau Europa treffen konnten – Angst vor einem auf Europa begrenzten Atomkrieg.'
      ]
    },
    checkQuestion: {
      question: 'Woraus bestanden die zwei Teile des NATO-Doppelbeschlusses von 1979?',
      options: [
        'Sofortiger Atomschlag und Auflösung der UNO',
        '(1) Verhandlungsangebot zum Abbau sowjetischer SS-20-Raketen und (2) Nachrüstung mit US-Pershing-II-Raketen bei Scheitern',
        'Beitritt der DDR zur NATO und Abzug aus Afghanistan',
        'Wirtschaftssanktionen und Mauerbau'
      ],
      correctIndex: 1,
      explanation:
        'Deshalb „Doppel“-Beschluss: Verhandeln + Drohung mit Nachrüstung ab 1983, falls Moskau nicht abrüstet.'
    }
  },
  {
    id: 'gorbatschow-reformen',
    year: '1985',
    sortYear: 1985.3,
    title: 'Michail Gorbatschow: Glasnost & Perestroika',
    phase: 'phase6',
    categories: ['detente', 'end'],
    examRelevant: true,
    sourceTag: 'Schulbuch & Unterricht',
    textbookRef: 'Buchners S. 341 | Cornelsen S. 395',
    tensionLevel: 1,
    mapType: 'none',
    imageCaption: 'Reformkurs im Kreml: Umbau (Perestroika), Offenheit (Glasnost) & „Neues Denken“',
    whatHappened:
      'Als Michail Gorbatschow 1985 Generalsekretär der KPdSU wurde, leitete er tiefgreifende Reformen ein: Perestroika (wirtschaftlicher/politischer Umbau), Glasnost (Offenheit/Meinungsfreiheit) und „Neues Denken“ in der Außenpolitik.',
    causes: [
      'Die sowjetische Planwirtschaft war völlig marode (Mangelversorgung, technologischer Rückstand).',
      'Die Kosten für Wettrüsten, Satellitenstaaten und Afghanistan drohten das Land zu ruinieren.',
      'Gorbatschow wollte den Sozialismus modernisieren und retten (nicht abschaffen!).'
    ],
    consequences: [
      'Durchbruch bei echten Abrüstungsverträgen (INF-Vertrag 1987) und Abzug aus Afghanistan (1988/89).',
      'Aufgabe der Breschnew-Doktrin: Moskau schickt keine Panzer mehr nach Osteuropa.',
      'Unbeabsichtigte Eigendynamik: Glasnost machte das Scheitern des Systems sichtbar und stärkte Freiheitsbewegungen.'
    ],
    whyImportant:
      'Ohne Gorbatschows Reformkurs und Gewaltverzicht wäre der Kalte Krieg kaum friedlich zu Ende gegangen.',
    merksatz: 'Gorbatschow wollte den Sozialismus mit Glasnost & Perestroika retten – und öffnete damit ungewollt das Tor zur Freiheit.',
    actors: ['Michail Gorbatschow', 'Ronald Reagan'],
    relatedIds: ['inf-vertrag', 'mauerfall', 'ende-udssr'],
    deepDive: {
      context:
        'Gorbatschow sprach vom „gemeinsamen europäischen Haus“ und beendete die Politik des Klassenkampfes in der Außenpolitik.',
      details: [
        'Tschernobyl (April 1986) wurde zum großen Katalysator für Glasnost und das Misstrauen der Bevölkerung gegenüber dem alten Apparat.'
      ]
    },
    checkQuestion: {
      question: 'Was war Michail Gorbatschows ursprüngliches Ziel mit „Glasnost“ und „Perestroika“ ab 1985?',
      options: [
        'Die sofortige Auflösung der Sowjetunion in 15 Einzelstaaten',
        'Die Reformierung und Rettung der wirtschaftlich angeschlagenen Sowjetunion',
        'Die Eroberung Westeuropas',
        'Die Verschärfung der Breschnew-Doktrin'
      ],
      correctIndex: 1,
      explanation:
        'Gorbatschow war überzeugter Sozialist – er wollte das System modernisieren, löste aber eine nicht mehr stoppbare Freiheitsdynamik aus.'
    }
  },
  {
    id: 'inf-vertrag',
    year: '1987',
    sortYear: 1987.9,
    title: 'INF-Vertrag (Echte Abrüstung)',
    phase: 'phase6',
    categories: ['detente', 'treaties', 'arms', 'end'],
    examRelevant: true,
    sourceTag: 'Schulbuch & Unterricht',
    textbookRef: 'Buchners S. 341 | Cornelsen S. 395',
    tensionLevel: -5,
    mapType: 'nato-warsaw',
    imageCaption: 'Vernichtung aller nuklearen Mittelstreckenraketen – Fieberkurve Station 10 (-5°)',
    whatHappened:
      'Am 8. Dezember 1987 unterzeichneten Ronald Reagan und Michail Gorbatschow in Washington den INF-Vertrag zur vollständigen Vernichtung aller landgestützten nuklearen Mittelstreckenraketen (SS-20 und Pershing II).',
    causes: [
      'Gorbatschows „Neues Denken“ und wirtschaftlicher Zwang zur Senkung der Rüstungsausgaben.',
      'Wachsendes persönliches Vertrauen zwischen Reagan und Gorbatschow nach Gipfeltreffen (Genf 1985, Reykjavík 1986).',
      'Wunsch, die gefährliche Raketenkonfrontation in Europa zu entschärfen.'
    ],
    consequences: [
      'Erster echter Abrüstungsvertrag der Geschichte („doppelte Null-Lösung“ statt bloßer Obergrenzen).',
      'Gegenseitige Vor-Ort-Kontrollen schufen völlig neues Vertrauen zwischen USA und UdSSR.',
      'Wegbereiter für weitere Abrüstungsverträge (KSE 1990, START I 1991).'
    ],
    whyImportant:
      'Station 10 deiner Fieberkurve (-5°): Durchbrach die gefährliche Rüstungsspirale aus Karikatur Nr. 15 und markierte den Beginn vom Ende des Kalten Krieges.',
    merksatz: 'INF-Vertrag 1987: Zum ersten Mal wurden Atomwaffen nicht nur begrenzt, sondern eine ganze Waffenklasse komplett verschrottet.',
    actors: ['Michail Gorbatschow', 'Ronald Reagan'],
    relatedIds: ['nato-doppelbeschluss', 'gorbatschow-reformen', 'mauerfall'],
    deepDive: {
      context:
        'Unterschied zu SALT I (1972): SALT begrenzte nur den weiteren Ausbau (Rüstungskontrolle) – der INF-Vertrag schaffte erstmals tausende fertige Raketen real ab (echte Abrüstung)!',
      details: [
        '2019 wurde der INF-Vertrag leider wieder aufgekündigt – ein Beispiel für die langfristige Aktualität des Themas.'
      ]
    },
    checkQuestion: {
      question: 'Was machte den INF-Vertrag (1987) historisch so besonders gegenüber früheren Verträgen wie SALT I?',
      options: [
        'Er erlaubte erstmals den Bau von Wasserstoffbomben.',
        'Er vernichtete erstmals eine gesamte Kategorie von Atomwaffen (Mittelstreckenraketen) statt sie nur zu begrenzen.',
        'Er gründete den Warschauer Pakt.',
        'Er galt nur für Asien.'
      ],
      correctIndex: 1,
      explanation:
        'Der INF-Vertrag war der erste echte Abrüstungsvertrag mit vollständiger Vernichtung aller landgestützten Mittelstreckenraketen.'
    }
  },
  {
    id: 'mauerfall',
    year: '1989',
    sortYear: 1989.8,
    title: 'Friedliche Revolutionen & Fall der Berliner Mauer',
    phase: 'phase6',
    categories: ['germany', 'end'],
    examRelevant: true,
    sourceTag: 'Schulbuch & Unterricht',
    textbookRef: 'Buchners S. 342 | Cornelsen S. 396–397',
    tensionLevel: -8.5,
    mapType: 'germany-division',
    imageCaption: '9. November 1989: Das Ende des Eisernen Vorhangs',
    whatHappened:
      '1989 stürzten friedliche Massenproteste die kommunistischen Regime in Polen, Ungarn, der ČSSR und der DDR. Nach der Öffnung der ungarischen Grenze und den Montagsdemonstrationen fiel am 9. November 1989 die Berliner Mauer.',
    causes: [
      'Gorbatschow gab die Breschnew-Doktrin auf – keine sowjetischen Panzer mehr gegen Demonstranten.',
      'Tiefe wirtschaftliche Krise, Wahlfälschungen (Mai 1989) und Ausreisewelle über Ungarn/Prag.',
      'Mutige Bürgerrechtsbewegungen (Solidarność in Polen, Montagsdemos in Leipzig: „Wir sind das Volk!“).'
    ],
    consequences: [
      'Zusammenbruch der SED-Diktatur und aller kommunistischen Regime in Osteuropa.',
      'Freie Wahlen in der DDR (März 1990) und Weg zur Deutschen Wiedervereinigung (3. Oktober 1990).',
      'Symbolisches Ende der Teilung Europas.'
    ],
    whyImportant:
      'Der sichtbarste Wendepunkt des gesamten 20. Jahrhunderts: Das Ende der Berliner Mauer besiegelte das Ende des Eisernen Vorhangs – fast überall friedlich!',
    merksatz: '1989: Ohne sowjetische Panzer und gegen friedliche Millionenproteste brachen die Ostblock-Diktaturen wie Kartenhäuser zusammen.',
    actors: ['Bürgerrechtsbewegungen', 'Lech Wałęsa', 'Michail Gorbatschow', 'Helmut Kohl'],
    relatedIds: ['mauerbau', 'gorbatschow-reformen', 'wiedervereinigung'],
    causeEffectChain: [
      'Wirtschaftskrise + KSZE-Menschenrechte + Gorbatschows Gewaltverzicht',
      'Grenzöffnung Ungarn (1989) & Montagsdemonstrationen in der DDR',
      '9. November 1989: Fall der Berliner Mauer',
      '3. Oktober 1990: Deutsche Wiedervereinigung'
    ],
    deepDive: {
      context:
        'In Cornelsen (S. 396–397) werden die Umbrüche in Polen (Solidarność), Ungarn (Grenzabbau), der ČSSR („Samtene Revolution“) und Rumänien (einzige blutige Ausnahme: Sturz Ceaușescus) anschaulich dargestellt.',
      details: [
        'Günter Schabowski verlas am Abend des 9. Nov. 1989 auf einer Pressekonferenz versehentlich die Reiseregelung mit „sofort, unverzüglich“ → zehntausende Ost-Berliner strömten an die Grenzübergänge.'
      ]
    },
    checkQuestion: {
      question: 'Warum verliefen die Revolutionen 1989 in der DDR, Polen und der ČSSR friedlich – anders als 1953, 1956 oder 1968?',
      options: [
        'Weil die USA in Osteuropa einmarschierten',
        'Weil Gorbatschow die Breschnew-Doktrin aufgegeben hatte und keine sowjetischen Panzer mehr schickte',
        'Weil die Mauer schon 1975 abgerissen worden war',
        'Weil es 1989 keine Armeen mehr gab'
      ],
      correctIndex: 1,
      explanation:
        'Gorbatschows Gewaltverzicht in Kombination mit den friedlichen Massenprotesten der Bevölkerung verhinderte ein Blutvergießen.'
    }
  },
  {
    id: 'wiedervereinigung',
    year: '1990',
    sortYear: 1990.7,
    title: 'Deutsche Wiedervereinigung & Charta von Paris',
    phase: 'phase6',
    categories: ['germany', 'treaties', 'end'],
    examRelevant: true,
    sourceTag: 'Schulbuch & Unterricht',
    textbookRef: 'Buchners S. 342, 344 (M3) | Cornelsen S. 405',
    tensionLevel: -9,
    mapType: 'germany-division',
    imageCaption: '3. Oktober 1990: Zwei-plus-Vier-Vertrag und Ende der deutschen Teilung',
    whatHappened:
      'Nach dem Zwei-plus-Vier-Vertrag (Zustimmung aller vier Siegermächte) trat die DDR am 3. Oktober 1990 der Bundesrepublik bei. Im November 1990 erklärte die „Charta von Paris“ den Kalten Krieg offiziell für beendet.',
    causes: [
      'Eindeutiger Wunsch der DDR-Bevölkerung nach Freiheit, Demokratie und wirtschaftlicher Einheit („Wir sind ein Volk!“).',
      'Zustimmung Gorbatschows zur deutschen Einheit – sogar mit voller NATO-Mitgliedschaft (Kaukasus-Treffen mit Helmut Kohl).',
      'Absicherung der polnischen Westgrenze (Oder-Neiße-Linie) und Begrenzung der Bundeswehr.'
    ],
    consequences: [
      'Deutschland erhielt erstmals seit 1945 volle staatliche Souveränität.',
      'Die deutsche Teilung als Kernkonflikt des Kalten Krieges war friedlich überwunden.',
      'Beginn der europäischen Integration nach Osten (EU- und NATO-Osterweiterung).'
    ],
    whyImportant:
      'Schließt den historischen Bogen, der 1945 in Potsdam und 1949 mit der doppelten Staatsgründung begann.',
    merksatz: '3. Oktober 1990: Der Zwei-plus-Vier-Vertrag gab Deutschland Einheit und Souveränität im Einvernehmen mit Ost und West.',
    actors: ['Helmut Kohl', 'Hans-Dietrich Genscher', 'Michail Gorbatschow', 'George H. W. Bush'],
    relatedIds: ['mauerfall', 'ende-udssr', 'brd-ddr'],
    deepDive: {
      context:
        'In Buchners S. 344 siehst du die berühmte Karikatur von Horst Haitzinger (Nov. 1990): Kohl, Mitterrand, Bush und Gorbatschow tragen gemeinsam den Sarg „Kalter Krieg“ mit der Schleife „In höchster Freude“.',
      details: [
        'Zwei-plus-Vier-Vertrag (12. Sept. 1990): BRD + DDR sowie USA, UdSSR, Großbritannien und Frankreich.'
      ]
    },
    checkQuestion: {
      question: 'Wer verhandelte 1990 den „Zwei-plus-Vier-Vertrag“ zur deutschen Wiedervereinigung?',
      options: [
        'NATO und Warschauer Pakt',
        'Die beiden deutschen Staaten (BRD & DDR) sowie die vier Siegermächte des Zweiten Weltkriegs',
        'Nur USA und Sowjetunion ohne deutsche Beteiligung',
        'Die 35 KSZE-Staaten'
      ],
      correctIndex: 1,
      explanation:
        '„Zwei“ = BRD und DDR; „Vier“ = USA, UdSSR, Großbritannien und Frankreich. Dieser Vertrag ersetzte faktisch einen Friedensvertrag.'
    }
  },
  {
    id: 'ende-udssr',
    year: '1991',
    sortYear: 1991.9,
    title: 'Auflösung Warschauer Pakt & Zerfall der Sowjetunion',
    phase: 'phase6',
    categories: ['end', 'treaties'],
    examRelevant: true,
    sourceTag: 'Schulbuch & Unterricht',
    textbookRef: 'Buchners S. 342, 345 | Cornelsen S. 395–398',
    tensionLevel: -10,
    mapType: 'nato-warsaw',
    imageCaption: 'Endgültiges Ende der bipolaren Weltordnung – Fieberkurve Minimum (-10°)',
    whatHappened:
      'Im Juli 1991 löste sich der Warschauer Pakt offiziell auf. Nach einem gescheiterten Putsch kommunistischer Hardliner im August erklärten die Sowjetrepubliken ihre Unabhängigkeit – im Dezember 1991 trat Gorbatschow zurück und die UdSSR zerfiel in 15 Staaten.',
    causes: [
      'Wirtschaftlicher Kollaps der Planwirtschaft und jahrelange Überforderung durch das Wettrüsten.',
      'Wachsende Unabhängigkeitsbewegungen der Sowjetrepubliken (z. B. Baltikum, Ukraine, Russland unter Boris Jelzin).',
      'Gescheiterter August-Putsch 1991 entmachtete die KPdSU endgültig.'
    ],
    consequences: [
      'Endgültiges Ende der bipolaren Weltordnung und des Kalten Krieges.',
      'Entstehung von 15 unabhängigen Staaten (u. a. Russland, Ukraine, Baltikum; Gründung der GUS).',
      'USA blieben als einzige Supermacht zurück – doch neue regionale Konflikte (z. B. Jugoslawien) entstanden.'
    ],
    whyImportant:
      'Station 11 deiner Fieberkurve (-10°): Der Schlusspunkt einer 45-jährigen Epoche – und Ausgangspunkt für die heutige multipolare Welt.',
    merksatz: '1991: Mit Warschauer Pakt und Sowjetunion verschwand der Ostblock – der Kalte Krieg war endgültig Geschichte.',
    actors: ['Michail Gorbatschow', 'Boris Jelzin', 'George H. W. Bush'],
    relatedIds: ['gorbatschow-reformen', 'mauerfall', 'wiedervereinigung'],
    deepDive: {
      context:
        'Achte auf die präzise Jahreszahl auf deiner Fieberkurve: Der Warschauer Pakt löste sich erst am 1. Juli 1991 auf (als Folge der Revolutionen von 1989). Am 25./26. Dez. 1991 wurde die rote Fahne über dem Kreml eingeholt.',
      details: [
        'Historiker-Debatte (Cornelsen S. 398): Francis Fukuyama sprach optimistisch vom „Ende der Geschichte“ (Sieg der Demokratie), während Samuel Huntington vor einem neuen „Kampf der Kulturen“ warnte.'
      ]
    },
    checkQuestion: {
      question: 'Wann wurde der Warschauer Pakt offiziell aufgelöst?',
      options: [
        'Direkt am Abend des Mauerfalls im November 1989',
        'Im Juli 1991, wenige Monate vor dem Zerfall der Sowjetunion',
        'Bereits 1975 in Helsinki',
        'Er existiert bis heute'
      ],
      correctIndex: 1,
      explanation:
        'Wichtige Präzisierung zu deiner Fieberkurve: Die Revolutionen waren 1989, aber die formelle Auflösung des Warschauer Pakts erfolgte am 1. Juli 1991.'
    }
  }
];
