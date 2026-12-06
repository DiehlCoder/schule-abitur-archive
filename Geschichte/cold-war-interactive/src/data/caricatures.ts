import { CaricatureItem } from '../types';

export const CARICATURES: CaricatureItem[] = [
  {
    id: 'kar-17',
    number: 'Nr. 17',
    title: '„Ungemütlicher Weideplatz“',
    artistAndDate: 'Beuth, 25. April 1950',
    imagePath: '/images/karikatur-17-weideplatz.png',
    imageNote: 'Hinweis zur Vorlage: Die Bildunterschrift ist am linken Rand leicht angeschnitten („[Kar]ikatur von Beuth …“), aber vollständig eindeutig.',
    feverTemp: '+8° bis +9° (Frühe Blockbildung)',
    relatedEventIds: ['berlin-blockade', 'nato-gruendung', 'brd-ddr', 'koreakrieg'],
    keySymbols: [
      { symbol: 'Massiger Bison (US-Flagge)', meaning: 'Hochgerüstete Supermacht USA' },
      { symbol: 'Großer Bär (Hammer & Sichel)', meaning: 'Hochgerüstete Supermacht Sowjetunion' },
      { symbol: 'Winziges Lamm („DEUTSCHLAND“)', meaning: 'Wehrloses, ohnmächtiges Deutschland' },
      { symbol: 'Seil & Pflock im Boden', meaning: 'Kein Ausweg – Deutschland ist geografisch und besatzungsrechtlich fixiert' },
      { symbol: 'Dunkler Gewitterhimmel', meaning: 'Unmittelbar drohende militärische Eskalation' }
    ],
    steps: {
      einleitung:
        'Die Karikatur „Ungemütlicher Weideplatz“ stammt vom Zeichner Beuth und erschien am 25. April 1950. Sie thematisiert die bedrohliche Lage Deutschlands zwischen den Supermächten im frühen Kalten Krieg.',
      beschreibung:
        'Unter einem dunklen Gewitterhimmel stehen sich auf einer Wiese zwei riesige Tiere feindselig gegenüber: links ein massiger Bison mit US-Flagge, rechts ein großer Bär mit Hammer und Sichel. Direkt zwischen ihnen steht ein winziges Lamm mit der Aufschrift „DEUTSCHLAND“, das mit einem kurzen Seil an einen Pflock gebunden ist.',
      analyse:
        'Durch den extremen Größenkontrast wirken USA und UdSSR übermächtig und bedrohlich, während Deutschland als winziges Lamm völlig hilflos erscheint. Der Pflock zeigt, dass Deutschland nicht fliehen kann. Der Titel „Ungemütlicher Weideplatz“ ist eine ironische Untertreibung für eine lebensgefährliche Lage.',
      einordnung:
        'April 1950: Kurz nach der Berliner Blockade (1948/49), der NATO-Gründung (April 1949) und der doppelten Staatsgründung von BRD und DDR (1949). Nur zwei Monate später (Juni 1950) brach der Koreakrieg aus und verstärkte die Angst, Deutschland könne das nächste Schlachtfeld werden.',
      intention:
        'Aus westdeutscher Perspektive will Beuth das Gefühl von Ohnmacht und Kriegsangst sichtbar machen: Deutschland ist kein eigener Akteur, sondern Spielball zwischen beiden feindlichen Blöcken.',
      bewertung:
        'Die reale Sicherheitsangst von 1950 wird treffend erfasst. Kritisch ist jedoch das Symbol des „unschuldigen Lamms“: Es blendet völlig aus, dass die Besatzung und Teilung Deutschlands eine Folge des von NS-Deutschland begonnenen Zweiten Weltkriegs waren.',
      fazit:
        'Die Karikatur zeigt eindrücklich, wie die frühe Blockbildung Deutschland genau auf die Konfliktlinie zwischen Ost und West zwang.'
    },
    sampleSpeech:
      'Vor mir liegt die Karikatur „Ungemütlicher Weideplatz“ von Beuth vom 25. April 1950. Auf der Bildebene sehen wir unter einem dunklen Gewitterhimmel links einen massigen Bison mit US-Flagge und rechts einen großen Bären mit Hammer und Sichel, die sich feindselig anstarren. Direkt dazwischen ist ein winziges Lamm mit der Aufschrift „DEUTSCHLAND“ an einem Pflock angebunden. Bison und Bär symbolisieren die Supermächte USA und UdSSR; das angepflockte Lamm steht für das wehrlose, politisch gebundene Deutschland ohne Ausweg. Historisch befinden wir uns kurz nach Berlin-Blockade, NATO-Gründung und doppelter Staatsgründung 1949 sowie unmittelbar vor dem Koreakrieg. Der Zeichner spiegelt die westdeutsche Angst wider, im Ernstfall zum ersten Schlachtfeld zu werden. Kritisch muss man aber anmerken, dass das Bild des „unschuldigen Lamms“ die deutsche Kriegsschuld aus dem Zweiten Weltkrieg ausblendet.',
    examinerQuestions: [
      {
        question: 'Warum ist das Symbol des „unschuldigen Lamms“ historisch problematisch?',
        answer: 'Es stellt Deutschland rein als unschuldiges Opfer dar und blendet aus, dass Besatzung und Teilung direkte Folgen des NS-Vernichtungskriegs waren.'
      },
      {
        question: 'Welche politische Debatte löste diese Angst 1950 in der BRD aus?',
        answer: 'Die heftige Debatte um die westdeutsche Wiederbewaffnung (Bundeswehr) und Adenauers Westbindung vs. Neutralität (SPD).'
      },
      {
        question: 'Was war unmittelbar vor April 1950 in Deutschland passiert?',
        answer: 'Währungsreform (1948), Berliner Blockade & Luftbrücke (1948/49), NATO-Gründung (April 1949) sowie Gründung von BRD (Mai) und DDR (Okt. 1949).'
      }
    ]
  },
  {
    id: 'kar-05',
    number: 'Nr. 5',
    title: 'Armdrücken auf Wasserstoffbomben',
    artistAndDate: 'Leslie G. Illingworth, Daily Mail, 29. Oktober 1962',
    imagePath: '/images/karikatur-05-kubakrise.png',
    imageNote: 'Bonus-Fakt: Genau diese Karikatur ist auch in beiden deiner Schulbücher abgedruckt (Buchners S. 334 & Cornelsen S. 403, M2)!',
    feverTemp: '+10° (Absolutes Maximum)',
    relatedEventIds: ['kubakrise', 'wettruesten-abschreckung'],
    keySymbols: [
      { symbol: 'Armdrücken am Tisch', meaning: 'Direkter Nervenkrieg der beiden Supermacht-Führer' },
      { symbol: 'H-Bombe „USA“ unter Chruschtschow & „USSR“ unter Kennedy', meaning: 'Gleichgewicht des Schreckens (MAD): Jeder kann den anderen sofort vernichten' },
      { symbol: 'Zündknöpfe + Kennedys schwebender Finger', meaning: 'Unmittelbare Atomkriegsgefahr und westliche Entschlossenheit' },
      { symbol: 'Schwitzender Chruschtschow', meaning: 'Sowjetischer Druck und Einlenken aus westlicher Perspektive' }
    ],
    steps: {
      einleitung:
        'Die Karikatur von Leslie Gilbert Illingworth erschien am 29. Oktober 1962 in der britischen Zeitung „Daily Mail“ mit der Unterschrift „Einverstanden, Herr Präsident, wir wollen verhandeln …“. Thema ist die Beilegung der Kubakrise.',
      beschreibung:
        'An einem kleinen Tisch machen Nikita Chruschtschow (links, stark schwitzend) und John F. Kennedy (rechts, ernst und entschlossen) Armdrücken. Beide sitzen auf Wasserstoffbomben („H“) – Chruschtschow auf der amerikanischen („USA“), Kennedy auf der sowjetischen („USSR“). Kabel führen zu Zündknöpfen auf der jeweils gegnerischen Tischseite; Kennedys Finger schwebt direkt über dem Auslöser.',
      analyse:
        'Das Armdrücken steht für das direkte Kräftemessen, das Sitzen auf den gegnerischen H-Bomben visualisiert genial das Gleichgewicht des Schreckens (MAD). Durch den stark schwitzenden Chruschtschow gegenüber dem kühlen Kennedy wird der Westen als Sieger im Nervenkrieg inszeniert.',
      einordnung:
        'Oktober 1962 (Kubakrise): Die USA entdeckten sowjetische Atomraketen auf Kuba und verhängten eine Seeblockade. Nach 13 Tagen akuter Atomkriegsgefahr einigten sich beide Seiten: Raketenabzug aus Kuba gegen US-Nichtangriffsversprechen – und geheimen US-Raketenabzug aus der Türkei.',
      intention:
        'Aus westlich-britischer Perspektive soll gezeigt werden, dass Kennedys kompromisslose Stärke den Weltfrieden gerettet und Chruschtschow zum Einlenken gezwungen hat.',
      bewertung:
        'Die Atomkriegsgefahr und MAD werden hervorragend getroffen. Die Karikatur ist aber klar einseitig: Sie verschweigt, dass auch Kennedy enorm unter Druck stand und die Lösung ein echter Kompromiss war (der geheime Türkei-Deal war 1962 noch nicht bekannt).',
      fazit:
        'Absoluter Höhepunkt der Fieberkurve (+10°), aber zugleich paradoxer Wendepunkt: Der Schock führte zum „Heißen Draht“ und zur Entspannungspolitik.'
    },
    sampleSpeech:
      'Diese berühmte Karikatur von Leslie Illingworth erschien am 29. Oktober 1962 in der britischen „Daily Mail“ und bezieht sich auf das Ende der Kubakrise. Zu sehen sind links der stark schwitzende Chruschtschow und rechts der entschlossene Kennedy beim Armdrücken. Beide sitzen auf der Wasserstoffbombe des Gegners, deren Zündknöpfe direkt vor ihnen auf dem Tisch liegen – Kennedys Finger schwebt unmittelbar über dem Auslöser. Das Bild veranschaulicht genial den Nervenkrieg und das Gleichgewicht des Schreckens (MAD). Historisch stand die Welt im Oktober 1962 wegen sowjetischer Raketen auf Kuba und der US-Seeblockade 13 Tage lang unmittelbar vor einem Atomkrieg. Kritisch muss man jedoch betonen, dass die Karikatur westlich-einseitig ist: Sie zeigt es als reinen Sieg Kennedys und lässt den geheimen US-Kompromiss – den Abzug amerikanischer Raketen aus der Türkei – weg.',
    examinerQuestions: [
      {
        question: 'Was lässt die Karikatur zur Lösung der Kubakrise weg?',
        answer: 'Das geheime US-Zugeständnis, die eigenen Jupiter-Atomraketen aus der Türkei abzuziehen – die Lösung war also ein Kompromiss, kein einseitiger Sieg.'
      },
      {
        question: 'Warum sitzt Chruschtschow auf der US-Bombe und Kennedy auf der UdSSR-Bombe?',
        answer: 'Weil jeder per Knopfdruck die Bombe unter dem Gegner zünden kann – aber in der Realität (MAD) damit sofort die eigene Vernichtung auslöst.'
      },
      {
        question: 'Welche konkreten Folgen hatte der Schock der Kubakrise?',
        answer: '1963 wurden der „Heiße Draht“ (Fernschreibverbindung Washington–Moskau) und der erste begrenzte Atomteststopp-Vertrag vereinbart.'
      }
    ]
  },
  {
    id: 'kar-13',
    number: 'Nr. 13',
    title: 'Blumenkästen auf der Mauer',
    artistAndDate: 'Walter Hanel, 1975',
    imagePath: '/images/karikatur-13-helsinki.png',
    imageNote: 'Originaltitel: „Bin gespannt, was denen drüben nach Helsinki noch alles einfällt“ (1975). Auf dem rechten Blumenkasten sind schemenhafte Striche, keine eindeutig lesbare Schrift.',
    feverTemp: '-8° (Tiefpunkt / Entspannung)',
    relatedEventIds: ['ksze-helsinki', 'ostpolitik', 'mauerbau'],
    keySymbols: [
      { symbol: 'Massive Betonmauer mit Stacheldraht', meaning: 'Abschottung, Gewalt und Unfreiheit der SED-Diktatur' },
      { symbol: 'Blühende Blumenkästen oben an der Mauer', meaning: 'Friedliche Ideen, Freiheit, Menschlichkeit und Menschenrechte (Korb 3)' },
      { symbol: 'Zwei verdutzte DDR-Grenzsoldaten mit Gewehren', meaning: 'Hilflosigkeit der Diktatur gegenüber friedlichem Wandel' }
    ],
    steps: {
      einleitung:
        'Die Karikatur „Bin gespannt, was denen drüben nach Helsinki noch alles einfällt“ stammt vom deutschen Zeichner Walter Hanel aus dem Jahr 1975. Sie greift die Folgen der KSZE-Schlussakte von Helsinki auf.',
      beschreibung:
        'Eine riesige, graue Betonmauer mit Stacheldrahtkrone dominiert das Bild. Ganz oben, direkt unter dem Stacheldraht, hängen plötzlich mehrere blühende Blumenkästen. Links unten stehen zwei bewaffnete DDR-Grenzsoldaten in Uniform und starren mit großen Augen verdutzt nach oben.',
      analyse:
        'Hanel arbeitet mit einem starken Kontrast: Harter Beton, Stacheldraht und Gewehre stehen für Repression und Abschottung, während die Blumen Frieden, Freiheit und Menschenrechte symbolisieren. Die komische Ratlosigkeit der Soldaten zeigt, dass man Ideen nicht mit Stacheldraht aussperren kann.',
      einordnung:
        '1. August 1975: 35 Staaten (inkl. USA, UdSSR, BRD und DDR) unterzeichneten die KSZE-Schlussakte von Helsinki – Höhepunkt der Entspannung nach Willy Brandts Neuer Ostpolitik. Der Osten erhielt die Anerkennung der Nachkriegsgrenzen (Korb 1) und verpflichtete sich im Gegenzug zur Achtung der Menschenrechte (Korb 3).',
      intention:
        'Aus westdeutscher Sicht verbindet Hanel Hoffnung auf menschliche Erleichterungen mit feinem Spott über die nervöse DDR-Führung, die nun mit den „unerwünschten“ Folgen von Helsinki umgehen muss.',
      bewertung:
        'Kurzfristig wirkt die Karikatur sehr optimistisch – die Mauer blieb noch 14 Jahre lang tödlich. Langfristig erwies sich Hanels Gedanke aber als prophetisch: Bürgerrechtler im gesamten Ostblock beriefen sich auf Helsinki (Korb 3) und untergruben die Diktaturen von innen.',
      fazit:
        'Markiert den Tiefpunkt deiner Fieberkurve (-8°) und zeigt die langfristige Sprengkraft der Entspannungspolitik.'
    },
    sampleSpeech:
      'Vor mir liegt die Karikatur „Bin gespannt, was denen drüben nach Helsinki noch alles einfällt“ von Walter Hanel aus dem Jahr 1975. Zu sehen ist die massive, graue Berliner Mauer mit Stacheldraht – doch ganz oben hängen plötzlich blühende Blumenkästen, zu denen zwei bewaffnete DDR-Grenzsoldaten völlig verdutzt hochblicken. Der Kontrast zwischen hartem Beton/Waffen und zarten Blumen zeigt: Gegen militärische Angriffe kann eine Diktatur Mauern bauen, gegen friedliche Ideen und Menschenrechte ist sie hilflos. Historisch bezieht sich das auf die KSZE-Schlussakte von Helsinki 1975, in der 35 Staaten neben den Nachkriegsgrenzen auch Menschenrechte (Korb 3) festschrieben. Zwar blieb die Mauer 1975 noch real gefährlich, doch langfristig hatte Hanel recht: Bürgerrechtsbewegungen im Ostblock beriefen sich später genau auf Helsinki.',
    examinerQuestions: [
      {
        question: 'Was waren die „drei Körbe“ der KSZE-Schlussakte von 1975?',
        answer: 'Korb 1: Sicherheit & Unverletzlichkeit der Grenzen; Korb 2: Wirtschaft & Wissenschaft; Korb 3: Menschenrechte, Informations- und Reisefreiheit.'
      },
      {
        question: 'Warum unterschrieb die DDR überhaupt ein Dokument mit Menschenrechten?',
        answer: 'Weil sie unbedingt Korb 1 (internationale Anerkennung der DDR und der Nachkriegsgrenzen) wollte und glaubte, Korb 3 innenpolitisch abblocken zu können.'
      },
      {
        question: 'Wie reagierte die SED konkret nach Helsinki?',
        answer: 'Sie baute die Stasi-Überwachung weiter aus, um Oppositionsgruppen zu kontrollieren – langfristig ließ sich der Druck aber nicht mehr stoppen.'
      }
    ]
  },
  {
    id: 'kar-14',
    number: 'Nr. 14',
    title: '„Willkommen in Vietghanistan“',
    artistAndDate: 'Unbekannter Zeichner (nicht auf Vorlage angegeben), Ende 1979 / 1980',
    imagePath: '/images/karikatur-14-vietghanistan.png',
    imageNote: 'Wichtiger Quellenhinweis: Auf deinem Arbeitsblatt fehlen Name des Zeichners und Zeitung – erwähne das in der Prüfung ehrlich!',
    feverTemp: '+8,5° (Rückfall in Konfrontation)',
    relatedEventIds: ['afghanistan-1979', 'vietnamkrieg', 'nato-doppelbeschluss'],
    keySymbols: [
      { symbol: 'Schild „WILLKOMMEN IN VIETGHANISTAN“', meaning: 'Kofferwort aus Vietnam + Afghanistan: Gleichsetzung mit dem US-Desaster in Vietnam' },
      { symbol: 'Schwerer Panzer „UdSSR“ im schroffen Gebirge', meaning: 'Konventionelle Großmacht-Technik scheitert im unwegsamen Guerilla-Gelände' },
      { symbol: 'Breschnew & Offizier ratlos über Landkarte', meaning: 'Strategische Orientierungslosigkeit und militärische Fehlkalkulation' }
    ],
    steps: {
      einleitung:
        'Die Karikatur trägt die Bildunterschrift „Bist du sicher, Leonid, dass wir uns nicht verfahren haben?“ und entstand Ende 1979/Anfang 1980 (ein Zeichnername ist auf der Vorlage nicht angegeben). Thema ist der sowjetische Einmarsch in Afghanistan.',
      beschreibung:
        'In einer kargen Gebirgslandschaft mit Explosionen am Horizont rollt ein schwerer Panzer mit der Aufschrift „UdSSR“. Aus dem Turm blicken Parteichef Leonid Breschnew (markante Augenbrauen) und ein Offizier ratlos auf eine Landkarte. Vor ihnen steht ein großes Holzschild: „WILLKOMMEN IN VIETGHANISTAN“.',
      analyse:
        'Das zentrale Stilmittel ist das Kunstwort „Vietghanistan“, das den sowjetischen Einmarsch mit dem gescheiterten US-Vietnamkrieg gleichsetzt. Der schwere Panzer im schroffen Gebirge und die Landkarte verspotten die strategische Selbstüberschätzung Moskaus.',
      einordnung:
        'Im Dezember 1979 marschierte die Rote Armee in Afghanistan ein, um das dortige kommunistische Regime gegen islamistische Aufständische (Mudschaheddin) zu stützen (nicht zu stürzen!). Die Entspannungspolitik brach abrupt ab; die USA verhängten Sanktionen und lieferten Waffen an die Mudschaheddin.',
      intention:
        'Aus westlicher Perspektive verbindet der Zeichner Alarmstimmung über die sowjetische Aggression mit beißendem Spott: Moskau tappt in dieselbe Guerilla-Falle wie zuvor die USA in Vietnam.',
      bewertung:
        'Die Prognose der Karikatur war historisch erschreckend treffend: Der Krieg dauerte fast 10 Jahre (bis 1989) und überforderte die UdSSR wirtschaftlich. Kritisch fehlt jedoch komplett das gewaltige Leid der afghanischen Zivilbevölkerung (über 1 Mio. Tote).',
      fazit:
        'Sorgt auf deiner Fieberkurve für den steilen Rückfall auf +8,5° und zeigt zugleich einen zentralen Grund für die spätere Erschöpfung der Sowjetunion.'
    },
    sampleSpeech:
      'Die Karikatur „Willkommen in Vietghanistan“ mit der Unterschrift „Bist du sicher, Leonid, dass wir uns nicht verfahren haben?“ entstand um 1979/80 – ein Zeichner ist auf meiner Vorlage nicht genannt. Zu sehen ist ein schwerer Panzer mit der Aufschrift „UdSSR“ im Gebirge unter Beschuss; Leonid Breschnew und ein Offizier starren ratlos auf eine Landkarte vor dem Schild „Willkommen in Vietghanistan“. Das Kunstwort verschmilzt Vietnam und Afghanistan und zieht eine spöttische Parallele zum US-Scheitern im Vietnamkrieg (bis 1975). Historisch marschierte die UdSSR im Dezember 1979 ein, um das kommunistische Regime in Kabul gegen die Mudschaheddin zu stützen. Die Prognose erwies sich als extrem treffend: Afghanistan wurde zum 10-jährigen sowjetischen Vietnam, beendete die Entspannung abrupt (+8,5°) und erschöpfte die UdSSR wirtschaftlich. Kritisch blendet das Bild aber das riesige Leid der afghanischen Bevölkerung aus.',
    examinerQuestions: [
      {
        question: 'Was hatten der US-Vietnamkrieg und der sowjetische Afghanistan-Krieg gemeinsam?',
        answer: 'In beiden Kriegen scheiterte eine hochgerüstete Supermacht im schwierigen Gelände an Guerillakämpfern (Vietcong bzw. Mudschaheddin), die von der gegnerischen Supermacht unterstützt wurden.'
      },
      {
        question: 'Warum beendete Afghanistan die Entspannungspolitik so plötzlich?',
        answer: 'Weil es die erste offene sowjetische Militärintervention außerhalb des Warschauer Pakts war und im Westen als klarer Vertrauensbruch gewertet wurde.'
      },
      {
        question: 'Wann und unter wem endete der sowjetische Afghanistan-Krieg?',
        answer: 'Unter Michail Gorbatschow zogen die letzten sowjetischen Truppen 1988/89 vollständig ab.'
      }
    ]
  },
  {
    id: 'kar-15',
    number: 'Nr. 15',
    title: '„Wettrüsten in Ost und West“',
    artistAndDate: 'Steve Kelley, USA, um 1980',
    imagePath: '/images/karikatur-15-wettruesten.png',
    imageNote: 'Hinweis zur Vorlage: Der linke Rand ist leicht abgeschnitten („[R]ATTLE!“, „[Stev]e Kelley“), aber eindeutig lesbar.',
    feverTemp: '+8,5° (Zweiter Kalter Krieg)',
    relatedEventIds: ['nato-doppelbeschluss', 'afghanistan-1979', 'inf-vertrag'],
    keySymbols: [
      { symbol: 'Sowjetischer Bär in Uniform & Uncle Sam (USA)', meaning: 'Beide Supermächte gleichermaßen als aggressive Großmächte' },
      { symbol: 'Säbelrasseln („RATTLE!“)', meaning: 'Militärische Drohgebärden und neues atomares Wettrüsten (SS-20 / Pershing II)' },
      { symbol: 'Winzige Figur „EUROPE“ mit schlotternden Knien („RATTLE!“)', meaning: 'Todesangst und Ohnmacht der Europäer zwischen den Blöcken' }
    ],
    steps: {
      einleitung:
        'Die Karikatur „Wettrüsten in Ost und West“ stammt vom US-amerikanischen Karikaturisten Steve Kelley und entstand um 1980. Sie behandelt das neu eskalierende Wettrüsten im „Zweiten Kalten Krieg“.',
      beschreibung:
        'Links steht ein großer sowjetischer Bär in Offiziersuniform, rechts der ebenso große Uncle Sam (USA). Beide starren sich wütend an und rasseln mit ihren Säbeln („RATTLE!“). Genau dazwischen steht ein winziges, schwitzendes Männchen mit der Aufschrift „EUROPE“, dem vor Angst die Knie schlottern – auch dort steht dreimal „RATTLE!“.',
      analyse:
        'Das geniale englische Wortspiel verbindet Ursache und Wirkung: „saber-rattling“ (Säbelrasseln/Drohungen) löst „rattling knees“ (schlotternde Knie/Angst) aus. Auffällig ist, dass der US-Zeichner beide Supermächte gleichermaßen kritisiert.',
      einordnung:
        'Um 1980: Nach dem Ende der Entspannung durch Afghanistan (1979), der Stationierung sowjetischer SS-20-Mittelstreckenraketen und dem NATO-Doppelbeschluss (Dez. 1979, Pershing II ab 1983) sowie Reagans „Politik der Stärke“ entstand in Europa massive Kriegsangst (Friedensbewegung).',
      intention:
        'Aus rüstungskritischer US-Perspektive will Kelley zeigen, dass das unverantwortliche Kräftemessen beider Supermächte vor allem Europa als mögliches atomares Schlachtfeld bedroht.',
      bewertung:
        'Die europäische Angststimmung (Friedensdemos mit Hunderttausenden Teilnehmern) ist sehr treffend erfasst. Differenzierend muss man aber sagen, dass Europa nicht nur passives Opfer war: Kanzler Helmut Schmidt hatte den NATO-Doppelbeschluss selbst mit angestoßen.',
      fazit:
        'Schlägt den Bogen zurück zu Karikatur Nr. 17 (1950): Noch 30 Jahre später ist Europa im Fokus der Supermächte – erst der INF-Vertrag (1987) durchbrach diese Spirale.'
    },
    sampleSpeech:
      'Die fünfte Karikatur „Wettrüsten in Ost und West“ stammt vom Amerikaner Steve Kelley aus der Zeit um 1980. Links rasselt der sowjetische Bär, rechts Uncle Sam drohend mit dem Säbel – begleitet von „RATTLE!“. Genau dazwischen steht eine winzige Figur „EUROPE“, der vor Angst die Knie schlottern – ebenfalls mit „RATTLE!“. Dieses englische Wortspiel verknüpft die militärischen Drohgebärden beider Supermächte direkt mit der europäischen Todesangst. Historisch befinden wir uns nach Afghanistan 1979 mitten im Streit um sowjetische SS-20-Raketen und den NATO-Doppelbeschluss (Pershing II). Bemerkenswert ist, dass ein US-Zeichner hier auch sein eigenes Land scharf kritisiert. Kritisch kann man ergänzen, dass Westeuropa nicht völlig passiv war, weil Kanzler Helmut Schmidt den Doppelbeschluss mit angeregt hatte. Erst der INF-Vertrag 1987 beendete diese gefährliche Spirale.',
    examinerQuestions: [
      {
        question: 'Vergleichen Sie diese Karikatur (1980) mit Karikatur Nr. 17 (1950)!',
        answer: 'Beide zeigen die beiden riesigen Supermächte außen und ein winziges Opfer dazwischen (1950 Deutschland als Lamm, 1980 ganz Europa). 1950 ging es um Besatzung/Teilung, 1980 um atomare Mittelstreckenraketen.'
      },
      {
        question: 'Welcher Vertrag löste genau das Problem dieser Karikatur?',
        answer: 'Der INF-Vertrag (Dezember 1987) zwischen Reagan und Gorbatschow zur kompletten Vernichtung aller nuklearen Mittelstreckenraketen.'
      },
      {
        question: 'Wie reagierte die westdeutsche Gesellschaft auf diese Bedrohung?',
        answer: 'Mit der größten Friedensbewegung der deutschen Geschichte (z. B. 300.000 Demonstranten im Bonner Hofgarten 1981).'
      }
    ]
  }
];
