import {
  CauseEffectItem,
  ChronologyChallenge,
  DecisionScenario,
  FlashcardItem,
  McQuizQuestion,
  OralExamQuestion,
  TrueFalseQuestion
} from '../types';

export const MC_QUESTIONS: McQuizQuestion[] = [
  {
    id: 'mc-1',
    difficulty: 'Einfach',
    topic: 'Grundlagen',
    question: 'Warum wird der Konflikt zwischen USA und Sowjetunion (ca. 1947–1991) als „Kalter Krieg“ bezeichnet?',
    options: [
      'Weil er ausschließlich in den kalten Wintermonaten stattfand',
      'Weil USA und UdSSR nie direkt militärisch gegeneinander kämpften, sondern über Wettrüsten und Stellvertreterkriege',
      'Weil es zwischen 1945 und 1991 weltweit gar keine Kriege gab',
      'Weil nur über wirtschaftliche Sanktionen gestritten wurde'
    ],
    correctIndex: 1,
    explanation: '„Kalt“ bezieht sich auf das direkte Verhältnis der Supermächte (kein direkter Krieg wegen atomarer Abschreckung). In Stellvertreterkriegen (Korea, Vietnam, Afghanistan) war der Konflikt sehr wohl blutig.'
  },
  {
    id: 'mc-2',
    difficulty: 'Einfach',
    topic: 'Entstehung',
    question: 'Welches Ziel verfolgte die US-Strategie des „Containment“ ab 1947?',
    options: [
      'Sofortige militärische Eroberung Moskaus',
      'Eindämmung der weiteren Ausbreitung des Kommunismus',
      'Rückzug der USA aus der gesamten Weltpolitik',
      'Einführung der Planwirtschaft in Westeuropa'
    ],
    correctIndex: 1,
    explanation: 'Containment (Eindämmung) bedeutete, den Kommunismus nicht direkt in der UdSSR anzugreifen, aber jede weitere Ausbreitung zu stoppen (Truman-Doktrin & Marshallplan).'
  },
  {
    id: 'mc-3',
    difficulty: 'Mittel',
    topic: 'Deutschland',
    question: 'Was war der direkte Auslöser für die sowjetische Berliner Blockade im Juni 1948?',
    options: [
      'Der NATO-Beitritt der BRD',
      'Die Einführung der D-Mark in den Westzonen und West-Berlin',
      'Der Tod Stalins',
      'Der Bau der Berliner Mauer'
    ],
    correctIndex: 1,
    explanation: 'Die Währungsreform (D-Mark) im Juni 1948 vertiefte die wirtschaftliche Spaltung; Stalin reagierte mit der Sperrung aller Land- und Wasserwege nach West-Berlin.'
  },
  {
    id: 'mc-4',
    difficulty: 'Mittel',
    topic: 'Blockbildung',
    question: 'Auf welches Ereignis reagierte die Sowjetunion 1955 direkt mit der Gründung des Warschauer Pakts?',
    options: [
      'Auf die Kubakrise',
      'Auf den NATO-Beitritt und die Wiederbewaffnung der Bundesrepublik Deutschland',
      'Auf die KSZE-Schlussakte',
      'Auf den Vietnamkrieg'
    ],
    correctIndex: 1,
    explanation: 'Am 9. Mai 1955 trat die BRD der NATO bei; fünf Tage später (14. Mai 1955) gründete die UdSSR mit ihren Satellitenstaaten den Warschauer Pakt.'
  },
  {
    id: 'mc-5',
    difficulty: 'Mittel',
    topic: 'Kubakrise',
    question: 'Welches geheime Zugeständnis der USA trug 1962 entscheidend zur Lösung der Kubakrise bei?',
    options: [
      'Rückgabe Alaskas an die UdSSR',
      'Abzug amerikanischer Jupiter-Atomraketen aus der Türkei',
      'Auflösung der NATO',
      'Anerkennung der DDR durch die USA'
    ],
    correctIndex: 1,
    explanation: 'Neben dem öffentlichen Versprechen, Kuba nicht anzugreifen, sagten die USA geheim den Abzug ihrer Atomraketen aus der Türkei zu.'
  },
  {
    id: 'mc-6',
    difficulty: 'Einfach',
    topic: 'Vietnamkrieg',
    question: 'Welche Theorie diente den USA als Hauptbegründung für den massiven Kriegseintritt in Vietnam?',
    options: [
      'Zwei-Lager-Theorie',
      'Domino-Theorie',
      'Breschnew-Doktrin',
      'Hallstein-Doktrin'
    ],
    correctIndex: 1,
    explanation: 'Nach der Domino-Theorie befürchteten die USA, dass nach einem kommunistischen Sieg in Vietnam alle Nachbarstaaten Südostasiens wie Dominosteine fallen würden.'
  },
  {
    id: 'mc-7',
    difficulty: 'Anspruchsvoll',
    topic: 'Entspannung',
    question: 'Warum hatte die KSZE-Schlussakte von Helsinki (1975) langfristig enorme Sprengkraft für den Ostblock?',
    options: [
      'Weil sie die sofortige Auflösung des Warschauer Pakts vorschrieb',
      'Weil sich Bürgerrechtler im Ostblock auf die Menschenrechts-Zusagen (Korb 3) berufen konnten',
      'Weil sie alle Atomwaffen weltweit verbot',
      'Weil die USA dadurch Osteuropa besetzen durften'
    ],
    correctIndex: 1,
    explanation: 'Die Ostblockstaaten akzeptierten Korb 3 (Menschenrechte), um Korb 1 (Anerkennung der Grenzen) zu bekommen – und stärkten damit ungewollt ihre eigene Opposition.'
  },
  {
    id: 'mc-8',
    difficulty: 'Mittel',
    topic: 'Neue Konfrontation',
    question: 'Welche zwei Ereignisse im Jahr 1979 markierten das abrupte Ende der Entspannungspolitik?',
    options: [
      'Mauerbau und Kubakrise',
      'Sowjetischer Einmarsch in Afghanistan und NATO-Doppelbeschluss',
      'Prager Frühling und Tet-Offensive',
      'INF-Vertrag und Glasnost'
    ],
    correctIndex: 1,
    explanation: 'Sowohl der sowjetische Einmarsch in Afghanistan (Dez. 1979) als auch der Streit um SS-20/Pershing-II-Raketen (NATO-Doppelbeschluss, Dez. 1979) leiteten den „Zweiten Kalten Krieg“ ein.'
  },
  {
    id: 'mc-9',
    difficulty: 'Anspruchsvoll',
    topic: 'Ende',
    question: 'Was unterschied den INF-Vertrag (1987) grundlegend von früheren Abkommen wie SALT I (1972)?',
    options: [
      'Er war der erste echte Abrüstungsvertrag, der eine ganze Klasse von Atomraketen komplett vernichtete',
      'Er galt nur für konventionelle Panzer',
      'Er wurde ohne Beteiligung der USA geschlossen',
      'Er erlaubte den Bau neuer Mittelstreckenraketen'
    ],
    correctIndex: 0,
    explanation: 'SALT I begrenzte lediglich Obergrenzen (Rüstungskontrolle); der INF-Vertrag schaffte alle landgestützten nuklearen Mittelstreckenraketen komplett ab („doppelte Null-Lösung“).'
  },
  {
    id: 'mc-10',
    difficulty: 'Anspruchsvoll',
    topic: 'Urteilsbildung',
    question: 'Welche These vertritt die moderne Geschichtswissenschaft (z. B. Wilfried Loth im Buchners S. 352) zur Schuldfrage am Kalten Krieg?',
    options: [
      'Allein die USA sind schuld',
      'Allein die Sowjetunion ist schuld',
      'Wechselseitige Fehleinschätzungen und gegenseitige Angst („self-fulfilling prophecy“) schaukelten den Konflikt hoch',
      'Der Kalte Krieg war eine Erfindung der Medien'
    ],
    correctIndex: 2,
    explanation: 'Statt einseitiger Schuldzuweisungen betont die moderne Forschung (Post-Revisionismus) die fatale Dynamik aus gegenseitiger Furcht und Fehldeutung.'
  }
];

export const TRUE_FALSE_QUESTIONS: TrueFalseQuestion[] = [
  {
    id: 'tf-1',
    difficulty: 'Einfach',
    statement: 'Die USA besaßen während des gesamten Kalten Krieges das alleinige Monopol auf Atomwaffen.',
    isTrue: false,
    explanation: 'Falsch! Bereits 1949 zündete die Sowjetunion ihre erste eigene Atombombe – damit begann das atomare Wettrüsten.'
  },
  {
    id: 'tf-2',
    difficulty: 'Mittel',
    statement: 'Die Sowjetunion marschierte 1979 in Afghanistan ein, um die dortige kommunistische Regierung zu stützen – nicht zu stürzen.',
    isTrue: true,
    explanation: 'Richtig! Das moskautreue Regime in Kabul drohte durch Aufständische (Mudschaheddin) gestürzt zu werden.'
  },
  {
    id: 'tf-3',
    difficulty: 'Mittel',
    statement: 'Während der Entspannungspolitik der 1970er-Jahre gab es weltweit keine Stellvertreterkriege mehr.',
    isTrue: false,
    explanation: 'Falsch! Der Vietnamkrieg dauerte bis 1975 und in Afrika (z. B. Angola 1975) brachen neue Stellvertreterkonflikte aus.'
  },
  {
    id: 'tf-4',
    difficulty: 'Anspruchsvoll',
    statement: 'Michail Gorbatschow startete Glasnost und Perestroika 1985 mit dem Ziel, die Sowjetunion aufzulösen.',
    isTrue: false,
    explanation: 'Falsch! Gorbatschow wollte die wirtschaftlich marode Sowjetunion reformieren und retten – die Reformen entwickelten jedoch eine unaufhaltsame Eigendynamik.'
  },
  {
    id: 'tf-5',
    difficulty: 'Einfach',
    statement: 'Der Warschauer Pakt löste sich erst im Juli 1991 offiziell auf.',
    isTrue: true,
    explanation: 'Richtig! Die friedlichen Revolutionen fanden 1989 statt, die formelle Auflösung des Warschauer Pakts erfolgte aber erst am 1. Juli 1991.'
  },
  {
    id: 'tf-6',
    difficulty: 'Anspruchsvoll',
    statement: 'Die Karikatur von Illingworth zur Kubakrise (1962) zeigt das geheime US-Zugeständnis in der Türkei sehr deutlich.',
    isTrue: false,
    explanation: 'Falsch! Der geheime Raketenabzug aus der Türkei war 1962 der Öffentlichkeit unbekannt – deshalb wirkt die Karikatur wie ein einseitiger Sieg Kennedys.'
  }
];

export const CAUSE_EFFECT_ITEMS: CauseEffectItem[] = [
  {
    id: 'ce-1',
    difficulty: 'Einfach',
    cause: 'Einführung der D-Mark in den Westzonen & West-Berlin (Juni 1948)',
    effect: 'Sowjetische Berliner Blockade & westliche Luftbrücke (1948/49)',
    explanation: 'Stalin reagierte auf die Währungsreform mit der Sperrung aller Zugangswege nach West-Berlin.'
  },
  {
    id: 'ce-2',
    difficulty: 'Einfach',
    cause: 'NATO-Beitritt und Wiederbewaffnung der BRD (Mai 1955)',
    effect: 'Gründung des Warschauer Pakts (14. Mai 1955)',
    explanation: 'Die Sowjetunion reagierte sofort mit ihrem eigenen östlichen Militärbündnis.'
  },
  {
    id: 'ce-3',
    difficulty: 'Mittel',
    cause: 'Massenflucht von über 2,6 Mio. DDR-Bürgern über West-Berlin',
    effect: 'Bau der Berliner Mauer am 13. August 1961',
    explanation: 'Ohne Abriegelung drohte der DDR der wirtschaftliche und politische Kollaps.'
  },
  {
    id: 'ce-4',
    difficulty: 'Mittel',
    cause: 'Gemeinsamer Schock über die akute Atomkriegsgefahr in der Kubakrise (1962)',
    effect: 'Einrichtung des „Heißen Drahts“ (1963) & Beginn der Entspannungspolitik',
    explanation: 'Beide Supermächte erkannten, dass direkte Kommunikation überlebenswichtig war.'
  },
  {
    id: 'ce-5',
    difficulty: 'Anspruchsvoll',
    cause: 'Aufgabe der Breschnew-Doktrin durch Michail Gorbatschow (1987/88)',
    effect: 'Friedliche Revolutionen in Osteuropa & Fall der Berliner Mauer (1989)',
    explanation: 'Ohne sowjetische Panzer konnten sich die ostdeutschen und osteuropäischen Diktaturen nicht halten.'
  }
];

export const CHRONOLOGY_CHALLENGES: ChronologyChallenge[] = [
  {
    id: 'chrono-1',
    title: 'Frühphase & Blockbildung (1945–1955)',
    difficulty: 'Einfach',
    items: [
      { id: 'c1-1', year: '1945', label: 'Potsdamer Konferenz', order: 1 },
      { id: 'c1-2', year: '1947', label: 'Truman-Doktrin', order: 2 },
      { id: 'c1-3', year: '1948/49', label: 'Berliner Blockade & Luftbrücke', order: 3 },
      { id: 'c1-4', year: '1950–53', label: 'Koreakrieg', order: 4 },
      { id: 'c1-5', year: '1955', label: 'Gründung des Warschauer Pakts', order: 5 }
    ]
  },
  {
    id: 'chrono-2',
    title: 'Krisen, Entspannung & Ende (1961–1991)',
    difficulty: 'Mittel',
    items: [
      { id: 'c2-1', year: '1961', label: 'Bau der Berliner Mauer', order: 1 },
      { id: 'c2-2', year: '1962', label: 'Kubakrise', order: 2 },
      { id: 'c2-3', year: '1975', label: 'KSZE-Schlussakte von Helsinki', order: 3 },
      { id: 'c2-4', year: '1979', label: 'Sowjetischer Einmarsch in Afghanistan', order: 4 },
      { id: 'c2-5', year: '1987', label: 'INF-Vertrag', order: 5 },
      { id: 'c2-6', year: '1991', label: 'Zerfall der Sowjetunion', order: 6 }
    ]
  }
];

export const DECISION_SCENARIOS: DecisionScenario[] = [
  {
    id: 'dec-kennedy',
    title: 'Du bist John F. Kennedy im Oktober 1962',
    year: 'Oktober 1962',
    role: 'US-Präsident',
    difficulty: 'Mittel',
    situation:
      'Deine U-2-Aufklärungsflugzeuge haben soeben bewiesen: Die Sowjetunion baut auf Kuba – nur 150 km vor Florida – Abschussrampen für Atomraketen. Deine Generäle drängen auf sofortige Luftangriffe. Wie entscheidest du dich?',
    choices: [
      {
        id: 'k-a',
        label: 'Sofortiger Luftangriff und Invasion auf Kuba',
        isHistorical: false,
        outcome: 'Extremes Eskalationsrisiko! Auf Kuba waren bereits einsatzbereite taktische Atomwaffen und 40.000 Sowjetsoldaten – ein Angriff hätte fast sicher einen sowjetischen Gegenschlag (z. B. auf Berlin oder atomar) ausgelöst.',
        historicalNote: 'Kennedy lehnte den Rat seiner Generäle genau deshalb ab.'
      },
      {
        id: 'k-b',
        label: 'Seeblockade („Quarantäne“) verhängen & geheimen Diplomatie-Kanal öffnen',
        isHistorical: true,
        outcome: 'Historische Entscheidung! Die „Quarantäne“ zeigte Stärke, kaufte aber 13 Tage Zeit für Verhandlungen. Ergebnis: Chruschtschow zog die Raketen ab, im Gegenzug versprachen die USA Nichtangriff und zogen geheim ihre Raketen aus der Türkei ab.',
        historicalNote: 'Genau dieses kluge Eskalationsmanagement verhinderte den Dritten Weltkrieg.'
      },
      {
        id: 'k-c',
        label: 'Nichts tun und die Raketen auf Kuba einfach akzeptieren',
        isHistorical: false,
        outcome: 'Politisch kaum haltbar: Die US-Öffentlichkeit und Verbündete hätten darin Schwäche gesehen; zudem hätte sich das nukleare Gleichgewicht stark verschoben.',
        historicalNote: 'Kennedy musste handeln, wollte aber den Atomkrieg vermeiden.'
      }
    ]
  },
  {
    id: 'dec-truman',
    title: 'Du bist Harry S. Truman im Juni 1948',
    year: 'Juni 1948',
    role: 'US-Präsident',
    difficulty: 'Einfach',
    situation:
      'Nach der Einführung der D-Mark hat Stalin alle Straßen-, Bahn- und Wasserwege nach West-Berlin gesperrt. Über 2 Millionen Menschen sitzen in der Falle. Was tust du?',
    choices: [
      {
        id: 't-a',
        label: 'Mit Panzern gewaltsam durch die sowjetische Besatzungszone nach Berlin fahren',
        isHistorical: false,
        outcome: 'Hohe Gefahr eines direkten Dritten Weltkriegs mitten in Europa – die Rote Armee war konventionell weit überlegen.',
        historicalNote: 'Truman lehnte eine gewaltsame Konfrontation am Boden ab.'
      },
      {
        id: 't-b',
        label: 'West-Berlin komplett aus der Luft versorgen („Luftbrücke“)',
        isHistorical: true,
        outcome: 'Historische Entscheidung! Fast ein Jahr lang hielten „Rosinenbomber“ West-Berlin am Leben. Stalin musste die Blockade im Mai 1949 erfolglos beenden – riesiger Prestigeerfolg für den Westen.',
        historicalNote: 'Die Luftbrücke machte die USA für die Westdeutschen von Besatzern zu Schutzmächten.'
      },
      {
        id: 't-c',
        label: 'West-Berlin aufgeben und der Sowjetunion überlassen',
        isHistorical: false,
        outcome: 'Das hätte das Vertrauen ganz Westeuropas in den Schutz durch die USA zerstört und Stalins Position enorm gestärkt.',
        historicalNote: 'Berlin war das Symbol für die Glaubwürdigkeit der US-Garantie.'
      }
    ]
  },
  {
    id: 'dec-gorbatschow',
    title: 'Du bist Michail Gorbatschow im Herbst 1989',
    year: 'Herbst 1989',
    role: 'Generalsekretär der KPdSU',
    difficulty: 'Anspruchsvoll',
    situation:
      'In Leipzig, Ost-Berlin, Prag und Warschau gehen Hunderttausende friedlich auf die Straße. Die DDR-Führung hofft, dass du wie 1953 oder 1968 sowjetische Panzer schickst. Wie entscheidest du dich?',
    choices: [
      {
        id: 'g-a',
        label: 'Sowjetische Panzer einsetzen (Breschnew-Doktrin anwenden)',
        isHistorical: false,
        outcome: 'Hätte ein furchtbares Blutbad in Europa ausgelöst, alle Abrüstungsverträge und dringend benötigte westliche Kredite zerstört – und die marode UdSSR trotzdem nicht gerettet.',
        historicalNote: 'Gorbatschow wusste, dass Gewalt den Konflikt nicht mehr lösen konnte.'
      },
      {
        id: 'g-b',
        label: 'Gewaltverzicht: Die Völker Osteuropas sollen ihren Weg selbst bestimmen',
        isHistorical: true,
        outcome: 'Historische Entscheidung! Die Aufgabe der Breschnew-Doktrin ermöglichte die friedlichen Revolutionen von 1989, den Mauerfall und das friedliche Ende des Kalten Krieges.',
        historicalNote: '1990 erhielt Gorbatschow dafür den Friedensnobelpreis.'
      }
    ]
  }
];

export const FLASHCARDS: FlashcardItem[] = [
  { id: 'fl-1', category: 'Fachbegriff', front: 'Was bedeutet „Kalter Krieg“?', back: 'Globaler Macht-, System- und Rüstungskonflikt zwischen USA und UdSSR (ca. 1947–1991) ohne direkten Krieg gegeneinander.', example: 'Wettrüsten, Berlin-Blockade, Stellvertreterkriege.' },
  { id: 'fl-2', category: 'Fachbegriff', front: 'Was ist eine „Bipolare Weltordnung“?', back: 'Weltordnung nach 1945, die von genau zwei Supermächten (USA & UdSSR) als gegensätzliche Machtpole dominiert wird.', example: 'Westblock (NATO) vs. Ostblock (Warschauer Pakt).' },
  { id: 'fl-3', category: 'Fachbegriff', front: 'Worin liegt der Unterschied zwischen „Ost-West-Konflikt“ und „Kaltem Krieg“?', back: 'Ost-West-Konflikt = grundsätzlicher Systemgegensatz (oft schon ab 1917); Kalter Krieg = konkrete Supermacht-Konfrontation ab ca. 1947.', example: 'Cornelsen S. 380–381.' },
  { id: 'fl-4', category: 'Fachbegriff', front: 'Was meint der Begriff „Eiserner Vorhang“?', back: 'Von Churchill (1946) geprägtes Bild für die politisch, ideologisch und später physisch abgeriegelte Grenze zwischen West- und Osteuropa.', example: 'Innerdeutsche Grenze & Berliner Mauer.' },
  { id: 'fl-5', category: 'Fachbegriff', front: 'Was bedeutet „Containment“ (Eindämmungspolitik)?', back: 'US-Strategie ab 1947: Kommunismus nicht direkt angreifen, aber seine weitere Ausbreitung weltweit stoppen.', example: 'Truman-Doktrin, Marshallplan, Korea, Vietnam.' },
  { id: 'fl-6', category: 'Vertrag', front: 'Was war die Truman-Doktrin (12. März 1947)?', back: 'Versprechen von US-Präsident Truman, allen „freien Völkern“ gegen kommunistische Bedrohung zu helfen (zuerst Griechenland & Türkei).', example: 'Offizieller Startpunkt des Kalten Krieges (Fieberkurve Station 1).' },
  { id: 'fl-7', category: 'Vertrag', front: 'Was war der Marshallplan / ERP (1947/48)?', back: 'Über 13 Mrd. $ US-Wirtschaftshilfe für den Wiederaufbau Europas; Stalin verbot Osteuropa die Teilnahme.', example: 'Wirtschaftsaufschwung im Westen vs. RGW im Osten.' },
  { id: 'fl-8', category: 'Fachbegriff', front: 'Was war die „Zwei-Lager-Theorie“ (Sept. 1947)?', back: 'Sowjetische Antwort auf Truman (Andrei Schdanow): Welt sei unversöhnlich in imperialistisches (USA) und antiimperialistisches (UdSSR) Lager geteilt.', example: 'Gründung der Kominform (Buchners S. 329; Cornelsen S. 401).' },
  { id: 'fl-9', category: 'Fachbegriff', front: 'Was waren „Satellitenstaaten“?', back: 'Formell unabhängige Staaten in Osteuropa, die politisch, wirtschaftlich und militärisch von Moskau gesteuert wurden.', example: 'DDR, Polen, Ungarn, ČSSR, Bulgarien, Rumänien.' },
  { id: 'fl-10', category: 'Vertrag', front: 'Wann und wozu wurde die NATO gegründet?', back: '4. April 1949: Westliches Verteidigungsbündnis unter US-Führung mit Beistandspflicht (Artikel 5).', example: 'Reaktion auf Berlin-Blockade; BRD-Beitritt 1955.' },
  { id: 'fl-11', category: 'Vertrag', front: 'Wann und warum wurde der Warschauer Pakt gegründet?', back: '14. Mai 1955: Östliches Militärbündnis unter Führung der UdSSR – direkte Reaktion auf den NATO-Beitritt der BRD.', example: 'Diente 1968 auch zur Niederschlagung des Prager Frühlings.' },
  { id: 'fl-12', category: 'Fachbegriff', front: 'Was ist ein „Stellvertreterkrieg“?', back: 'Bewaffneter Konflikt in einem Drittland, bei dem USA und UdSSR gegnerische Parteien unterstützen, ohne direkt gegeneinander zu kämpfen.', example: 'Koreakrieg, Vietnamkrieg, Afghanistan-Krieg.' },
  { id: 'fl-13', category: 'Fachbegriff', front: 'Was bedeutet „MAD“ (Mutual Assured Destruction)?', back: 'Wechselseitig zugesicherte Vernichtung: Beide Seiten haben Zweitschlagfähigkeit – ein Erstschlag bedeutet sicheren Selbstmord.', example: '„Gleichgewicht des Schreckens“ (Karikatur Nr. 5).' },
  { id: 'fl-14', category: 'Fachbegriff', front: 'Was war der „Sputnik-Schock“ (1957)?', back: 'Erster sowjetischer Satellit im All – bewies den USA, dass sowjetische Langstreckenraketen nun auch US-Städte treffen konnten.', example: 'Verstärkte das atomare Wettrüsten massiv.' },
  { id: 'fl-15', category: 'Fachbegriff', front: 'Was bedeutete „Friedliche Koexistenz“ (ab 1956)?', back: 'Konzept Chruschtschows: Systemwettstreit zwischen Ost und West ohne Atomkrieg.', example: 'Schloss aber Stellvertreterkriege und Panzer in Ungarn (1956) nicht aus.' },
  { id: 'fl-16', category: 'Fachbegriff', front: 'Was besagte die „Domino-Theorie“?', back: 'US-Befürchtung: Fällt ein Land an den Kommunismus, fallen alle Nachbarstaaten wie Dominosteine hinterher.', example: 'Hauptbegründung für den US-Kriegseintritt in Vietnam.' },
  { id: 'fl-17', category: 'Fachbegriff', front: 'Was ist ein „Guerillakrieg“?', back: 'Asymmetrischer „Kleinkrieg“ aus dem Hinterhalt durch bewegliche Kämpfer gegen eine hochgerüstete Armee.', example: 'Vietcong in Vietnam; Mudschaheddin in Afghanistan.' },
  { id: 'fl-18', category: 'Fachbegriff', front: 'Was besagte die „Breschnew-Doktrin“ (1968)?', back: '„Begrenzte Souveränität“ sozialistischer Staaten: Bei Gefahr für den Sozialismus darf der Warschauer Pakt militärisch eingreifen.', example: 'Rechtfertigte den Einmarsch in die ČSSR (Prager Frühling 1968).' },
  { id: 'fl-19', category: 'Fachbegriff', front: 'Was bedeutete Willy Brandts „Neue Ostpolitik“ (ab 1969)?', back: '„Wandel durch Annäherung“: Anerkennung der Nachkriegsgrenzen & Verträge mit dem Ostblock für menschliche Erleichterungen.', example: 'Moskauer & Warschauer Vertrag (1970), Grundlagenvertrag (1972).' },
  { id: 'fl-20', category: 'Vertrag', front: 'Was stand in der KSZE-Schlussakte von Helsinki (1975)?', back: '3 Körbe (35 Staaten): (1) Sicherheit/Grenzen, (2) Wirtschaft, (3) Menschenrechte & Reisefreiheit.', example: 'Tiefpunkt deiner Fieberkurve (-8°) & Karikatur Nr. 13.' },
  { id: 'fl-21', category: 'Vertrag', front: 'Was war der NATO-Doppelbeschluss (Dez. 1979)?', back: '(1) Verhandlungsangebot zum Abbau sowjetischer SS-20-Raketen; (2) bei Scheitern Nachrüstung mit US-Pershing-II ab 1983.', example: 'Auslöser der großen Friedensbewegung & Karikatur Nr. 15.' },
  { id: 'fl-22', category: 'Fachbegriff', front: 'Was bedeuten „Glasnost“ und „Perestroika“ (ab 1985)?', back: 'Glasnost = Offenheit/Meinungsfreiheit; Perestroika = wirtschaftlicher & politischer Umbau der UdSSR unter Gorbatschow.', example: 'Sollten die UdSSR retten, führten aber zu Freiheit und Zerfall.' },
  { id: 'fl-23', category: 'Vertrag', front: 'Was war der INF-Vertrag (Dez. 1987)?', back: 'Erster echter Abrüstungsvertrag (Reagan & Gorbatschow): Komplette Vernichtung aller landgestützten nuklearen Mittelstreckenraketen.', example: 'Fieberkurve Station 10 (-5°).' },
  { id: 'fl-24', category: 'Jahreszahl', front: 'Was geschah am 13. August 1961?', back: 'Bau der Berliner Mauer durch die DDR zur Beendigung der Massenflucht über West-Berlin.', example: 'Fieberkurve Station 5 (+8,5°).' },
  { id: 'fl-25', category: 'Jahreszahl', front: 'Was geschah im Oktober 1962?', back: 'Kubakrise: 13 Tage akute Atomkriegsgefahr wegen sowjetischer Raketen auf Kuba – gelöst durch Kompromiss (Kuba ↔ Türkei).', example: 'Fieberkurve Maximum (+10°) & Karikatur Nr. 5.' },
  { id: 'fl-26', category: 'Jahreszahl', front: 'Was geschah am 9. November 1989 und am 3. Oktober 1990?', back: '9. Nov. 1989: Fall der Berliner Mauer; 3. Okt. 1990: Deutsche Wiedervereinigung (nach Zwei-plus-Vier-Vertrag).', example: 'Überwindung der 40-jährigen deutschen Teilung.' },
  { id: 'fl-27', category: 'Person', front: 'Welche Rolle spielte Harry S. Truman?', back: 'US-Präsident (1945–1953); setzte harten Kurs gegen Stalin durch (Potsdam, Truman-Doktrin, Containment, Luftbrücke, Korea).', example: 'Prägte den Beginn des Kalten Krieges.' },
  { id: 'fl-28', category: 'Person', front: 'Welche Rolle spielte Nikita Chruschtschow?', back: 'Sowjetischer Parteichef nach Stalin (1953–1964); Entstalinisierung & „friedliche Koexistenz“, aber auch Ungarn 1956, Mauerbau 1961, Kubakrise 1962.', example: 'Gegenspieler Kennedys in Karikatur Nr. 5.' },
  { id: 'fl-29', category: 'Person', front: 'Welche Rolle spielte Michail Gorbatschow?', back: 'Letzter sowjetischer Parteichef (1985–1991); Glasnost, Perestroika, INF-Vertrag, Abzug aus Afghanistan, Aufgabe der Breschnew-Doktrin.', example: 'Ermöglichte das friedliche Ende des Kalten Krieges.' },
  { id: 'fl-30', category: 'Ursache & Folge', front: 'Warum scheiterte die Entspannungspolitik 1979?', back: 'Wegen des sowjetischen Einmarsches in Afghanistan (Dez. 1979) und der sowjetischen SS-20-Aufrüstung (Antwort: NATO-Doppelbeschluss).', example: 'Fieberkurve schnellt von -8° zurück auf +8,5°.' }
];

export const ORAL_EXAM_QUESTIONS: OralExamQuestion[] = [
  {
    id: 'ex-1',
    category: 'Grundlagen & Entstehung',
    question: 'Warum wurden die USA und die Sowjetunion direkt nach dem Zweiten Weltkrieg von Verbündeten zu erbitterten Gegnern?',
    followUp: 'Trägt aus Ihrer Sicht eher Stalin oder eher die USA die Hauptverantwortung dafür?',
    modelAnswer:
      'Die Anti-Hitler-Koalition war ein reines Zweckbündnis gegen NS-Deutschland. Nach Hitlers Niederlage prallten unvereinbare Systeme (Demokratie/Marktwirtschaft vs. kommunistische Einparteiendiktatur/Planwirtschaft) und Sicherheitsinteressen aufeinander: Stalin schuf einen Sicherheitsgürtel in Osteuropa, die USA besaßen das Atommonopol und forderten freie Märkte. Moderne Historiker wie Wilfried Loth betonen vor allem wechselseitige Fehleinschätzungen und gegenseitige Angst.',
    examinerGoal: 'Prüft, ob du Ursachen strukturiert verknüpfst und nicht schwarz-weiß urteilst.',
    requiredTerms: ['Anti-Hitler-Koalition', 'Systemgegensatz', 'Sicherheitsgürtel', 'Atombombe', 'Fehleinschätzungen']
  },
  {
    id: 'ex-2',
    category: 'Entstehung',
    question: 'Welche politische und wirtschaftliche Bedeutung hatten die Truman-Doktrin (1947) und der Marshallplan (1947/48)?',
    followUp: 'Warum verbot Stalin den osteuropäischen Staaten die Teilnahme am Marshallplan?',
    modelAnswer:
      'Die Truman-Doktrin startete politisch die US-Eindämmungspolitik (Containment) gegen kommunistische Expansion. Der Marshallplan war das wirtschaftliche Gegenstück: Er stabilisierte Westeuropa durch Wiederaufbauhilfe, schützte vor kommunistischen Parteien und sicherte den USA Absatzmärkte. Stalin verbot Osteuropa die Teilnahme, weil er wirtschaftliche Abhängigkeit vom Westen und Machtverlust in seinen Satellitenstaaten fürchtete – das zementierte die wirtschaftliche Spaltung Europas.',
    examinerGoal: 'Prüft das Zusammenspiel von Wirtschaft und Politik sowie Multiperspektivität.',
    requiredTerms: ['Containment', 'Wiederaufbau', 'Eigeninteressen', 'Satellitenstaaten', 'RGW']
  },
  {
    id: 'ex-3',
    category: 'Deutschland & Berlin',
    question: 'Warum baute die DDR am 13. August 1961 die Berliner Mauer – und warum griffen die USA nicht militärisch ein?',
    followUp: 'Inwiefern hatte der Mauerbau eine paradoxe Wirkung auf die Kriegsgefahr um Berlin?',
    modelAnswer:
      'Seit 1949 waren über 2,6 Mio. Menschen („Abstimmung mit den Füßen“), oft junge Fachkräfte, über West-Berlin geflohen – die DDR drohte wirtschaftlich auszubluten. Die USA griffen nicht ein, weil West-Berlin selbst unangetastet blieb und ein Eingreifen in Ost-Berlin einen Atomkrieg riskiert hätte. Paradoxerweise entspannte die Mauer die akute Kriegsgefahr um Berlin, weil der Status quo faktisch akzeptiert wurde.',
    examinerGoal: 'Prüft Kausalität und Verständnis der Einflusssphären-Logik.',
    requiredTerms: ['Massenflucht', 'Abstimmung mit den Füßen', 'Status quo', 'Einflusssphäre', 'Atomkriegsrisiko']
  },
  {
    id: 'ex-4',
    category: 'Kubakrise',
    question: 'Warum war die Kubakrise im Oktober 1962 der gefährlichste Moment des Kalten Krieges – und wie wurde sie gelöst?',
    followUp: 'War die Lösung wirklich ein einseitiger Sieg Kennedys, wie es in Ihrer Karikatur Nr. 5 wirkt?',
    modelAnswer:
      'Auf Kuba trafen USA und UdSSR ein einziges Mal direkt mit einsatzbereiten Atomwaffen aufeinander (sowjetische Raketen auf Kuba vs. US-Seeblockade/„Quarantäne“). Gelöst wurde sie durch einen echten Kompromiss: Chruschtschow zog die Raketen ab, die USA garantierten Kubas Sicherheit und sagten geheim den Abzug ihrer Jupiter-Raketen aus der Türkei zu. Das zeigt, dass Illingworths Karikatur westlich-einseitig ist.',
    examinerGoal: 'Prüft Detailwissen zur Kubakrise + Quellenkritik an deiner eigenen Karikatur Nr. 5.',
    requiredTerms: ['Seeblockade / Quarantäne', 'MAD', 'Kompromiss', 'Türkei-Raketen', 'Heißer Draht']
  },
  {
    id: 'ex-5',
    category: 'Stellvertreterkriege',
    question: 'Warum war der Vietnamkrieg ein typischer Stellvertreterkrieg – und warum scheiterten die USA dort?',
    followUp: 'Welche Verbindung gibt es zwischen dem Vietnamkrieg und Ihrer Karikatur Nr. 14 („Vietghanistan“)?',
    modelAnswer:
      'Nordvietnam/Vietcong wurden von UdSSR und China unterstützt, Südvietnam massiv von den USA (begründet mit der Domino-Theorie) – ein direkter Krieg USA–UdSSR wurde vermieden. Die USA scheiterten am asymmetrischen Guerillakrieg im Dschungel, fehlendem Rückhalt in Südvietnam und der wachsenden Antikriegsbewegung im eigenen Land (v. a. nach der Tet-Offensive 1968). Genau dieses Supermacht-Scheitern spottet 1979 der Begriff „Vietghanistan“ auf die UdSSR.',
    examinerGoal: 'Prüft dein Wissen zu einer zentralen Lücke deiner Fieberkurve und den Transfer zu Karikatur 14.',
    requiredTerms: ['Domino-Theorie', 'Guerillakrieg', 'Vietcong', 'Tet-Offensive', 'Protestbewegung']
  },
  {
    id: 'ex-6',
    category: 'Atompolitik',
    question: 'Was versteht man unter „atomarer Abschreckung“ (MAD) – hat sie den Frieden gesichert oder die Welt gefährdet?',
    followUp: 'Beziehen Sie dabei Stellung zur Leitfrage: War der Kalte Krieg eine stabile oder labile Weltordnung?',
    modelAnswer:
      'MAD (Mutual Assured Destruction) bedeutet, dass beide Seiten über Zweitschlagfähigkeit verfügen und ein Atomkrieg sicheren Selbstmord bedeutet. Einerseits verhinderte das 45 Jahre lang einen direkten Weltkrieg in Europa („stabile“ Ordnung). Andererseits war diese Ordnung extrem labil: Bei der Kubakrise oder technischen Fehlalarmen hing die Menschheit am seidenen Faden, und in der Dritten Welt starben Millionen in Stellvertreterkriegen.',
    examinerGoal: 'Prüft AFB III (abwägende Urteilsbildung zur hessischen Leitfrage!).',
    requiredTerms: ['MAD', 'Zweitschlagfähigkeit', 'Gleichgewicht des Schreckens', 'stabile vs. labile Ordnung']
  },
  {
    id: 'ex-7',
    category: 'Entspannungspolitik',
    question: 'Warum strebten die Supermächte ab den 1960er-Jahren eine Entspannungspolitik an – und welche Rolle spielte die KSZE-Schlussakte 1975?',
    followUp: 'Warum bedeutete Entspannung trotzdem nicht das Ende des Kalten Krieges?',
    modelAnswer:
      'Nach dem Schock der Kubakrise und wegen explodierender Rüstungskosten suchten beide Seiten nach Dialog (Heißer Draht, SALT I, Willy Brandts Neue Ostpolitik „Wandel durch Annäherung“). In der KSZE-Schlussakte von Helsinki (1975) tauschte der Westen die Anerkennung der Nachkriegsgrenzen gegen Menschenrechts-Zusagen (Korb 3), auf die sich später Bürgerrechtler beriefen. Dennoch blieb der Systemgegensatz bestehen (Prager Frühling 1968, Vietnam, fortgesetzte Rüstung).',
    examinerGoal: 'Prüft Ursachen, Inhalte und Grenzen der Entspannungspolitik.',
    requiredTerms: ['Wandel durch Annäherung', 'SALT I', 'KSZE / 3 Körbe', 'Menschenrechte', 'Breschnew-Doktrin']
  },
  {
    id: 'ex-8',
    category: 'Ende & Bewertung',
    question: 'Warum endete der Kalte Krieg zwischen 1985 und 1991 – und warum verlief dieses Ende in Europa fast überall friedlich?',
    followUp: 'Hat Ronald Reagan die Sowjetunion „totgerüstet“ oder waren andere Faktoren entscheidender?',
    modelAnswer:
      'Entscheidend war das Zusammenspiel mehrerer Faktoren: die tiefe wirtschaftliche Erschöpfung der sowjetischen Planwirtschaft (verschärft durch Wettrüsten, SDI und Afghanistan), Gorbatschows Reformen (Glasnost, Perestroika, INF-Vertrag 1987) und vor allem sein Gewaltverzicht (Aufgabe der Breschnew-Doktrin) zusammen mit den friedlichen Bürgerrechtsbewegungen in Osteuropa 1989. In der Forschung streiten Historiker (Brzeziński vs. Brown/Young), ob Reagans Rüstungsdruck oder innere Schwäche und die Attraktivität des Westens ausschlaggebender waren.',
    examinerGoal: 'Prüft multikausales Erklären und Kenntnis der Historiker-Kontroverse (Buchners S. 350–351).',
    requiredTerms: ['Wirtschaftliche Überforderung', 'Glasnost & Perestroika', 'INF-Vertrag', 'Ende der Breschnew-Doktrin', 'Bürgerrechtsbewegungen']
  },
  {
    id: 'ex-9',
    category: 'Fieberkurve',
    question: 'Auf Ihrer Fieberkurve fällt die Spannung beim Prager Frühling 1968 ab – und der Vietnamkrieg fehlt ganz. Wie rechtfertigen Sie diese Gestaltung?',
    followUp: 'Welches eine Ereignis würden Sie im Rückblick am ehesten ergänzen?',
    modelAnswer:
      'Ich habe mich bewusst auf 11 Kernstationen beschränkt, um die vier Großphasen übersichtlich darzustellen. Die Kurve misst die direkte Weltkriegsgefahr zwischen USA und UdSSR – da der Westen 1968 die sowjetische Einflusssphäre hinnahm, lag die direkte Kriegsgefahr unter 1962, auch wenn der Einmarsch für die Menschen in Prag brutal war. Im Rückblick würde ich vor allem den Marshallplan (1947/48), die Ostpolitik (1969–72) und den Vietnamkrieg ergänzen.',
    examinerGoal: 'Prüft kritische Selbstreflexion über deine eigene Fieberkurve.',
    requiredTerms: ['Auswahlreduktion', 'Maßstab direkte Kriegsgefahr', 'Einflusssphäre', 'Scharnierereignisse']
  }
];
