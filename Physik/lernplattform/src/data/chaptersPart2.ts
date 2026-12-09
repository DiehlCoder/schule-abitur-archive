import type { ChapterData } from '../types/learning';

export const CHAPTERS_PART_2: ChapterData[] = [
  {
    id: 'kap-4-gitter',
    number: '04',
    shortTitle: 'Doppelspalt & Optisches Gitter',
    title: 'Wellenoptik: Beugung & Interferenz am Doppelspalt und Gitter',
    subtitle: 'Herleitung, Kleinwinkelnäherung, weißes Licht, Gitterdrehung & Licht in Medien',
    relevance: 'sehr_hoch',
    relevanceNote: 'ABSOLUTER HAUPTSCHWERPUNKT! Tafelbilder 14.11., 17.11., 18.11., 24.11., 04.12. + LEIFI 1997 + Hessen-Abi 2011 B2.',
    curricularTag: 'Q3.1 · KCGO Regulär + LK-Kern',
    estimatedMinutes: 75,
    simulationIds: ['grating-interference'],
    learningGoals: {
      canDo: [
        'Den Versuchsaufbau für Doppelspalt/Gitter (inkl. Funktion von Kondensor, Filter, Kohärenzspalt, Abbildungslinse) skizzieren und erklären.',
        'Die Gitterformel $\\sin\\alpha_k = \\frac{k\\cdot\\lambda}{g}$ sowie die Schirmgeometrie $\\tan\\alpha_k = \\frac{A_k}{E}$ sauber herleiten und die beiden Näherungen nennen.',
        'Die Gitterkonstante $g$ aus Strichen pro mm oder cm fehlerfrei in Meter umrechnen.',
        'Alle Einflussgrößen ($E, g, \\lambda$, Drehung um $y$/$z$-Achse, Frequenzverdopplung, Übergang in dichteres Medium $n$) qualitativ und quantitativ begründen.',
        'Das Gitterspektrum bei weißem Licht (Violett innen, Rot außen) erklären und vom Prismenspektrum abgrenzen.',
      ],
      prerequisites: [
        'Huygens’sches Prinzip & Beugung (Kapitel 02)',
        'Interferenzbedingungen $\\Delta s = k\\lambda$ (Kapitel 03)',
        'Wellenlänge im Medium $\\lambda_M = \\lambda_L / n$ (Kapitel 02)',
      ],
      examImportance:
        'Höchste Priorität! Mindestens 50 % deiner Klausurvorbereitung sollte sicher auf diesem Kapitel und Kapitel 05 liegen.',
    },
    intuitiveIntro: {
      everydayExample:
        'Wenn du durch die schmalen Finger deiner Hand oder durch einen feinen Regenschirmstoff auf eine entfernte Straßenlaterne schaust, siehst du plötzlich mehrere leuchtende Lichtpunkte nebeneinander – und bei weißem Licht sogar kleine Regenbögen!',
      physicalProblem:
        'Wie können aus einem einzigen Laserstrahl hinter einem Gitter plötzlich viele scharfe Lichtpunkte entstehen, und wie lässt sich damit die winzige Wellenlänge des Lichts (Millionstel Meter!) mit einem einfachen Lineal messen?',
      whyRelevant:
        'Die Beugung am optischen Gitter ist die Standardmethode der Spektroskopie (z. B. zur Analyse von Sternenlicht) und das Herzstück fast jeder Q3-LK-Klausur und vieler hessischer Physik-Abituraufgaben.',
      source: {
        label: 'Beugung mit weißem Licht.jpeg & Tafelbild 14.11.2026',
        file: 'Wellen/Tafelbilder/14_11_2026.jpeg',
        kind: 'unterricht',
      },
    },
    theory: [
      {
        heading: '1. Herleitung der Gitterformel & die zwei Näherungen',
        level: 'grundlagen',
        paragraphs: [
          'Hinter jedem Spalt eines Doppelspalts oder optischen Gitters (Spaltabstand = **Gitterkonstante $g$**) breitet sich nach Huygens eine Elementarwelle aus. Auf einem Schirm im Abstand $E$ entstehen helle **Hauptmaxima**, wenn der Gangunterschied benachbarter Strahlen $\\Delta s = k \\cdot \\lambda$ beträgt.',
          '**1. Näherung (Fernfeldnäherung, $E \\gg g$):** Die Strahlen von benachbarten Spalten zum selben Schirmpunkt verlaufen nahezu **parallel**. Im kleinen rechtwinkligen Dreieck am Gitter gilt daher: $$\\sin\\alpha_k = \\frac{\\Delta s}{g} = \\frac{k \\cdot \\lambda}{g} \\qquad (k = 0, 1, 2, \\dots)$$',
          '**Schirmgeometrie (streng):** Im großen rechtwinkligen Dreieck zwischen Gitter und Schirm gilt für den Abstand $A_k$ des $k$-ten Maximums vom 0. Maximum: $$\\tan\\alpha_k = \\frac{A_k}{E}$$',
          '**2. Näherung (Kleinwinkelnäherung, $E \\gg A_k$):** Für sehr kleine Winkel $\\alpha_k$ gilt $\\sin\\alpha_k \\approx \\tan\\alpha_k$, sodass man direkt schreiben darf: $$\\frac{A_k}{E} \\approx \\frac{k \\cdot \\lambda}{g}$$',
        ],
        callout: {
          type: 'merksatz',
          title: 'Doppelspalt vs. Optisches Gitter (Didaktische Ergänzung)',
          content:
            'Die **Lage** der Hauptmaxima ($\\sin\\alpha_k = k\\lambda/g$) ist bei Doppelspalt und Gitter identisch! Beim **Gitter** (sehr viele Spalte) sind die Hauptmaxima jedoch extrem **scharf und hell**, während dazwischen breite dunkle Zonen liegen (weil bereits bei kleinster Abweichung von $\\Delta s = k\\lambda$ eine destruktive Überlagerung mit weiter entfernten Spalten stattfindet; vgl. Tafelbild 14.11.2026).',
        },
        source: {
          label: 'Tafelbilder 14.11., 17.11., 04.12.2026',
          file: 'Wellen/Tafelbilder/17_11_2026.jpeg',
          kind: 'unterricht',
        },
      },
      {
        heading: '2. Einflussgrößen, Gitterdrehung & Weißes Licht',
        level: 'vertiefung',
        paragraphs: [
          'Aus $\\sin\\alpha_k = \\frac{k\\cdot\\lambda}{g}$ und $A_k = E \\cdot \\tan\\alpha_k$ folgen die 3 zentralen Parameterabhängigkeiten (Tafelbild 18.11.2026):',
        ],
        bulletPoints: [
          '**Entfernung $E$ größer** $\\Rightarrow$ Abstand $A$ auf dem Schirm **größer** ($A \\propto E$).',
          '**Gitterkonstante $g$ größer** (weniger Striche/mm) $\\Rightarrow$ Winkel $\\alpha$ und Abstand $A$ **kleiner** ($A \\propto 1/g$).',
          '**Wellenlänge $\\lambda$ größer** (z. B. Rot statt Grün) $\\Rightarrow$ Winkel $\\alpha$ und Abstand $A$ **größer** ($A \\propto \\lambda$).',
          '**Weißes Licht am Gitter (24.11.2026):** Das 0. Maximum ($\\Delta s = 0$) ist für alle Farben am selben Ort $\\to$ **weiß**. Im Gitterspektrum 1. Ordnung liegt **kurzwelliges Violett/Blau ($400\\,\\text{nm}$) innen** und **langwelliges Rot ($700\\,\\text{nm}$) außen**!',
          '**Drehung des Gitters (LEIFI 1997):** Eine leichte Drehung um die $z$-Achse (quer zu den Spalten) ändert das Muster kaum; eine Drehung um die $y$-Achse (parallel zu den Spalten) verkleinert die **wirksame Gitterkonstante** ($g_{\\text{eff}} = g \\cos\\varphi$) $\\Rightarrow$ die Maxima rücken **weiter auseinander**!',
        ],
        source: {
          label: 'Tafelbild 18.11.2026 & Lösung Leifi Aufgabe.jpeg',
          file: 'Wellen/Tafelbilder/18_11_2026.jpeg',
          kind: 'unterricht',
        },
      },
      {
        heading: '3. LK-Vertiefung: Interferenz im optisch dichteren Medium (Hessen-Abi 2011 B2)',
        level: 'lk',
        paragraphs: [
          'Füllt man den Raum zwischen Gitter und Schirm statt mit Luft ($n_1 = 1$) mit einer Flüssigkeit wie Glycerin ($n_2 > 1$), sinkt die Ausbreitungsgeschwindigkeit auf $c_2 = \\frac{c_1}{n_2}$. Da die **Frequenz $f$ konstant bleibt** (Farbe unverändert), verkürzt sich die Wellenlänge im Medium auf:',
          '$$\\lambda_M = \\frac{\\lambda_L}{n}$$',
          'Wegen $\\sin\\alpha_k = \\frac{k\\cdot\\lambda_M}{g}$ werden die Beugungswinkel kleiner $\\Rightarrow$ die **Maxima rücken dichter zusammen**. Umgekehrt lässt sich aus den gemessenen Winkeln (oder im Kleinwinkelfall aus $a / a^*$) der Brechungsindex bestimmen: $n = \\frac{\\lambda_L}{\\lambda_M}$.',
        ],
        source: {
          label: 'Abiaufgabe.jpeg & Lösung Nr.3.jpeg (Hessen LK 2011)',
          file: 'Wellen/Abiaufgabe.jpeg',
          kind: 'unterricht',
        },
      },
    ],
    formulas: [
      {
        id: 'f-gitter-sin',
        title: 'Beugungsformel (Hauptmaxima Doppelspalt & Gitter)',
        tex: '\\sin\\alpha_k = \\frac{k \\cdot \\lambda}{g}',
        variables: [
          { symbol: '\\alpha_k', meaning: 'Beugungswinkel des k-ten Hauptmaximums', unit: '^\\circ' },
          { symbol: 'k', meaning: 'Ordnung (Abi 2011: z), k = 0, 1, 2, ...', unit: '1' },
          { symbol: '\\lambda', meaning: 'Wellenlänge im Ausbreitungsmedium', unit: '\\text{m}' },
          { symbol: 'g', meaning: 'Gitterkonstante / Spaltabstand (auch b oder d)', unit: '\\text{m}' },
        ],
        rearrangements: [
          '\\lambda = \\frac{g \\cdot \\sin\\alpha_k}{k}',
          'g = \\frac{k \\cdot \\lambda}{\\sin\\alpha_k}',
          'k_{\\max} = \\left\\lfloor \\frac{g}{\\lambda} \\right\\rfloor',
        ],
        validity: 'Fernfeldnäherung ($E \\gg g$, parallele Strahlen) bei senkrechtem Lichteinfall.',
        inIQB: true,
        example: {
          given: '570\\text{ Striche/mm} \\Rightarrow g = 1{,}754\\cdot 10^{-6}\\,\\text{m},\\; \\lambda = 700\\,\\text{nm},\\; k = 1',
          calculation: '\\sin\\alpha_1 = \\frac{700\\cdot 10^{-9}\\,\\text{m}}{1{,}754\\cdot 10^{-6}\\,\\text{m}} = 0{,}399 \\Rightarrow \\alpha_1 = \\sin^{-1}(0{,}399)',
          result: '\\alpha_1 \\approx 23{,}5^\\circ',
        },
        commonMistakes: [
          'Striche pro mm direkt als $g$ einsetzen statt $g = \\frac{1\\cdot 10^{-3}\\,\\text{m}}{N}$ zu rechnen!',
          'Abstand der **beiden** $k$-ten Maxima ($2A_k$) mit dem Abstand zum 0. Maximum ($A_k$) verwechseln!',
        ],
        source: {
          label: 'Tafelbild 14.11.2026 & Beugung mit weißem Licht.jpeg',
          file: 'Wellen/Beugung mit weißem Licht.jpeg',
          kind: 'unterricht',
        },
      },
      {
        id: 'f-schirmgeometrie',
        title: 'Schirmgeometrie & Kleinwinkelnäherung',
        tex: '\\tan\\alpha_k = \\frac{A_k}{E} \\qquad \\text{und für } E \\gg A_k: \\quad \\frac{A_k}{E} \\approx \\frac{k \\cdot \\lambda}{g}',
        variables: [
          { symbol: 'A_k', meaning: 'Abstand 0. Max bis k-tes Max (Abi 2011: b_z; LEIFI: d_1)', unit: '\\text{m}' },
          { symbol: 'E', meaning: 'Abstand Gitter–Schirm (Abi 2011: e; LEIFI: a)', unit: '\\text{m}' },
        ],
        rearrangements: ['A_k = E \\cdot \\tan\\alpha_k', 'A_k \\approx \\frac{k \\cdot \\lambda \\cdot E}{g}'],
        validity: 'Exakt gilt stets $\\tan\\alpha_k = A_k / E$. Die Kleinwinkelnäherung ($\\sin\\alpha \\approx \\tan\\alpha$) ist nur für kleine Winkel (ca. $\\alpha < 10^\\circ$) genau!',
        inIQB: false,
        example: {
          given: 'g = 10^{-5}\\,\\text{m}\\,(1000/\\text{cm}),\\; \\lambda = 694\\,\\text{nm},\\; E = 2{,}50\\,\\text{m},\\; k = 1',
          calculation: '2 A_1 \\approx \\frac{2 \\cdot 2{,}50\\,\\text{m} \\cdot 694\\cdot 10^{-9}\\,\\text{m}}{10^{-5}\\,\\text{m}}',
          result: '2 A_1 \\approx 0{,}35\\,\\text{m}',
        },
        commonMistakes: [
          'Bei großen Winkeln (z. B. $20^\\circ$ wie in Abi 2011 Nr. 3.2) entsteht durch die Kleinwinkelnäherung bereits eine spürbare Abweichung ($n_G = 1{,}47$ statt $1{,}42$).',
        ],
        source: {
          label: 'Tafelbild 17.11.2026 & Lösung Leifi Aufgabe.jpeg',
          file: 'Wellen/Lösung Leifi Aufgabe.jpeg',
          kind: 'unterricht',
        },
      },
    ],
    examKnowledge: {
      definitions: [
        {
          term: 'Kohärenzspalt',
          definition: 'Schränkt den Bereich der Lichtquelle räumlich ein, sodass eine feste Phasenbeziehung zwischen den Teilwellen entsteht, und blendet Streulicht aus.',
          source: { label: 'Lösung nr.1,2.jpeg (Abi 2011)', file: 'Wellen/Lösung nr.1,2.jpeg', kind: 'unterricht' },
        },
        {
          term: 'Gitterkonstante $g$',
          definition: 'Abstand benachbarter Spaltmitten eines optischen Gitters ($g = \\frac{1\\,\\text{mm}}{\\text{Striche/mm}}$).',
          source: { label: 'Tafelbild 14.11.2026', file: 'Wellen/Tafelbilder/14_11_2026.jpeg', kind: 'unterricht' },
        },
      ],
      operators: [
        { operator: 'Herleiten', expectation: 'Skizze mit zwei Spalten (Abstand $g$), parallelen Strahlen, Lot, rechtwinkligem Dreieck ($\\Delta s = g\\sin\\alpha_k$), Gleichsetzen mit $\\Delta s = k\\lambda$.' },
        { operator: 'Erläutern / Erklären', expectation: 'Immer über die Formel argumentieren (z. B. „da $g$ kleiner wird, wird $\\sin\\alpha_k = k\\lambda/g$ größer $\\Rightarrow$ größerer Abstand“).' },
      ],
      typicalTasks: [
        'Bauteile des Doppelspalt-Aufbaus in richtiger Reihenfolge skizzieren und erklären (Abi 2011 Nr. 1).',
        'Unbekannte Wellenlänge oder Brechungsindex einer Flüssigkeit aus Interferenzbildern bestimmen (Abi 2011 Nr. 2 & 3.2).',
        'Auswirkung von Gitterdrehung oder Frequenzverdopplung (UV + Fluoreszenzschirm) begründen (LEIFI 1997).',
      ],
      commonErrors: [
        'Faktor 2 vergessen oder doppelt gerechnet (gegenseitiger Abstand beider $k$-ter Maxima ist $2 A_k$!).',
        'Striche pro cm vs. Striche pro mm verwechselt ($1000\\,\\text{Striche/cm} = 100\\,\\text{Striche/mm} \\Rightarrow g = 10^{-5}\\,\\text{m}$).',
      ],
      lkExpectation:
        'Sicheres Beherrschen der exakten Rechnung über $\\arctan$ und $\\sin$ (nicht blind auf Kleinwinkelnäherung verlassen!), klare Angabe von Gültigkeitsbedingungen und fehlerfreie Zehnerpotenzen.',
    },
    exercises: [
      {
        id: 'ex-4-1',
        chapterId: 'kap-4-gitter',
        title: 'Gitterkonstante & Schirmabstand (Tafelbild 17.11.2026)',
        difficulty: 1,
        kind: 'numeric',
        cognitiveType: 'knowledge',
        isOriginal: true,
        source: {
          label: 'Tafelbild 17.11.2026',
          file: 'Wellen/Tafelbilder/17_11_2026.jpeg',
          kind: 'unterricht',
        },
        prompt:
          'Im Tafelbild vom 17.11.2026 wurde die Rechnung $E = \\frac{A \\cdot g}{\\lambda}$ mit $A = 0{,}01\\,\\text{m}$, $g = 2{,}5 \\cdot 10^{-4}\\,\\text{m}$ (40 Striche/cm) und $\\lambda = 6{,}6 \\cdot 10^{-7}\\,\\text{m}$ aufgestellt, aber nicht zu Ende gerechnet. Berechne das Endergebnis für $E$ in Metern (auf 2 Nachkommastellen).',
        given: ['A = 0{,}01\\,\\text{m}', 'g = 2{,}5\\cdot 10^{-4}\\,\\text{m}', '\\lambda = 6{,}6\\cdot 10^{-7}\\,\\text{m}'],
        sought: ['E \\text{ in m}'],
        expectedValue: 3.79,
        tolerancePercent: 2,
        unit: 'm',
        hints: ['Rechne $\\frac{0{,}01 \\cdot 2{,}5 \\cdot 10^{-4}}{6{,}6 \\cdot 10^{-7}} = \\frac{2{,}5 \\cdot 10^{-6}}{6{,}6 \\cdot 10^{-7}}$.'],
        solutionSteps: [
          '$E = \\frac{0{,}01 \\cdot 2{,}5 \\cdot 10^{-4}}{6{,}6 \\cdot 10^{-7}}\\,\\text{m} = \\frac{2{,}5 \\cdot 10^{-6}}{6{,}6 \\cdot 10^{-7}}\\,\\text{m} \\approx 3{,}79\\,\\text{m}$',
        ],
        explanationWhy:
          'Bei einem relativ groben Gitter ($40\\text{ Striche/cm}$) benötigt man fast $4\\,\\text{m}$ Schirmabstand, damit das 1. Maximum $1\\,\\text{cm}$ vom 0. Maximum entfernt liegt.',
        maxPoints: 2,
        errorTag: 'Zehnerpotenzen / Gitterformel',
      },
      {
        id: 'ex-4-2',
        chapterId: 'kap-4-gitter',
        title: 'Brechungsindex von Glycerin exakt bestimmen (Hessen-Abi 2011 Nr. 3.2)',
        difficulty: 2,
        kind: 'numeric',
        cognitiveType: 'understanding',
        isOriginal: true,
        source: {
          label: 'Abiaufgabe.jpeg (Hessen LK 2011 B2, Nr. 3.2)',
          file: 'Wellen/Abiaufgabe.jpeg',
          kind: 'unterricht',
        },
        prompt:
          'Ein Quader der Länge $\\ell = 0{,}10\\,\\text{m}$ hat vorne ein Gitter mit $570\\text{ Strichen/mm}$. In Luft beträgt der gegenseitige Abstand der beiden 1. Maxima $a = 7{,}2\\,\\text{cm}$, in Glycerin $a^* = 4{,}9\\,\\text{cm}$. Berechne den Brechungsindex $n_G$ von Glycerin **exakt** (ohne Kleinwinkelnäherung, auf 2 Nachkommastellen).',
        given: ['\\ell = 0{,}10\\,\\text{m}', 'g = 1{,}7544\\cdot 10^{-6}\\,\\text{m}', 'a = 7{,}2\\,\\text{cm}', 'a^* = 4{,}9\\,\\text{cm}'],
        sought: ['n_G'],
        expectedValue: 1.42,
        tolerancePercent: 1.5,
        unit: '',
        hints: [
          'Achtung: $b_1 = a/2$! Berechne $\\alpha_{1,L} = \\arctan\\left(\\frac{0{,}072}{2\\cdot 0{,}10}\\right)$ und $\\alpha_{1,G} = \\arctan\\left(\\frac{0{,}049}{2\\cdot 0{,}10}\\right)$.',
          'Da $\\lambda = g \\cdot \\sin\\alpha_1$, gilt exakt $n_G = \\frac{\\lambda_L}{\\lambda_G} = \\frac{\\sin\\alpha_{1,L}}{\\sin\\alpha_{1,G}}$.',
        ],
        solutionSteps: [
          '$\\alpha_{1,L} = \\arctan(0{,}36) \\approx 19{,}80^\\circ$, $\\alpha_{1,G} = \\arctan(0{,}245) \\approx 13{,}77^\\circ$',
          '$\\lambda_L = g \\cdot \\sin(19{,}80^\\circ) \\approx 594\\,\\text{nm}$, $\\lambda_G = g \\cdot \\sin(13{,}77^\\circ) \\approx 418\\,\\text{nm}$',
          '$n_G = \\frac{\\lambda_L}{\\lambda_G} = \\frac{594\\,\\text{nm}}{418\\,\\text{nm}} \\approx 1{,}42$',
        ],
        explanationWhy:
          'Bei fast $20^\\circ$ Beugungswinkel weicht die Kleinwinkelnäherung ($7{,}2/4{,}9 = 1{,}47$) bereits deutlich vom exakten Wert $1{,}42$ ab!',
        maxPoints: 5,
        errorTag: 'Exakte Winkelrechnung vs. Kleinwinkelnäherung',
      },
      {
        id: 'ex-4-3',
        chapterId: 'kap-4-gitter',
        title: 'LK-Transfer: Maximale sichtbare Ordnung am Gitter',
        difficulty: 3,
        kind: 'numeric',
        cognitiveType: 'understanding',
        isOriginal: false,
        source: {
          label: 'Eigene LK-Transferaufgabe',
          kind: 'eigene_uebung',
        },
        prompt:
          'Laserlicht mit $\\lambda = 632{,}8\\,\\text{nm}$ fällt senkrecht auf ein optisches Gitter mit $570\\text{ Strichen/mm}$. Wie viele **Hauptmaxima insgesamt** (0. Ordnung + alle linken und rechten Ordnungen) sind theoretisch maximal auf einem halbkreisförmigen Schirm beobachtbar?',
        given: ['\\lambda = 632{,}8\\,\\text{nm}', '570\\text{ Striche/mm}'],
        sought: ['\\text{Gesamtanzahl der Hauptmaxima}'],
        expectedValue: 5,
        tolerancePercent: 0.1,
        unit: 'Maxima',
        hints: [
          'Es muss stets $\\sin\\alpha_k = \\frac{k\\cdot\\lambda}{g} < 1$ gelten (höchstens $90^\\circ$).',
          'Berechne $k_{\\max} = \\lfloor g / \\lambda \\rfloor = \\lfloor 1754{,}4 / 632{,}8 \\rfloor = 2$.',
          'Zähle alle Maxima: $k = -2, -1, 0, +1, +2 \\Rightarrow 2 \\cdot k_{\\max} + 1$.',
        ],
        solutionSteps: [
          '$g = \\frac{1\\cdot 10^{-3}\\,\\text{m}}{570} = 1{,}7544\\cdot 10^{-6}\\,\\text{m}$',
          '$k < \\frac{g}{\\lambda} = \\frac{1754{,}4\\,\\text{nm}}{632{,}8\\,\\text{nm}} \\approx 2{,}77 \\Rightarrow k_{\\max} = 2$',
          'Gesamtanzahl auf dem halbkreisförmigen Schirm: $2 \\cdot 2 + 1 = 5$ Hauptmaxima ($k \\in \\{-2,-1,0,1,2\\}$).',
        ],
        explanationWhy:
          'Weil $\\sin\\alpha_k$ niemals größer als $1$ sein kann, bricht die Serie nach $k=2$ ab; symmetrisch zu $k=0$ ergeben sich insgesamt $5$ Punkte.',
        maxPoints: 4,
        errorTag: 'Maximale Ordnung k_max & Symmetrie',
      },
    ],
  },

  {
    id: 'kap-5-duenne-schichten',
    number: '05',
    shortTitle: 'Reflexionsgitter & Dünne Schichten',
    title: 'Reflexionsgitter & Interferenz an dünnen Schichten',
    subtitle: 'Phasensprung am festen Ende, Seifenblasen, Entspiegelung & CD-Rillen',
    relevance: 'sehr_hoch',
    relevanceNote: 'Aktuellster Unterrichtsstoff (Tafelbilder 01.12. & 04.12.2026) + Abi 2011 B2 Nr. 3.3 + LEIFI CD-Aufgabe.',
    curricularTag: 'Q3.1 · KCGO LK-Vertiefung',
    estimatedMinutes: 60,
    simulationIds: ['thin-film'],
    learningGoals: {
      canDo: [
        'Zwischen Reflexion am festen Ende (optisch dünner $\\to$ dichter: Phasensprung $\\pi \\mathrel{\\widehat{=}} \\lambda/2$) und losem Ende (kein Phasensprung) unterscheiden.',
        'Für jede Anordnung systematisch zählen, ob 0, 1 oder 2 Phasensprünge auftreten, und daraus die passende Auslöschungsbedingung aufstellen.',
        'Schwarze Zone und Komplementärfarben bei Seifenblasen (Cornelsen A2) sowie Antireflexionsbeschichtungen (Abi 2011 Nr. 3.3) berechnen und erklären.',
        'Ein CD-Reflexionsgitter (Stufengitter vs. schräger Beobachtungswinkel) physikalisch korrekt auswerten.',
      ],
      prerequisites: [
        'Wellenlänge im Medium $\\lambda_M = \\lambda_L / n$ (Kapitel 02)',
        'Konstruktive und destruktive Interferenz (Kapitel 03)',
      ],
      examImportance:
        'Sehr hoch! Da deine Lehrkraft das Thema am 01.12. und 04.12.2026 unmittelbar vor der Klausur vertieft hat und es Teil von Abi 2011 B2 (Nr. 3.3) ist, solltest du die Phasensprung-Logik perfekt beherrschen.',
    },
    intuitiveIntro: {
      everydayExample:
        'Eine Seifenblase besteht aus völlig durchsichtigem Seifenwasser – trotzdem schillert sie in leuchtendem Gelb, Blau und Violett, und kurz vor dem Platzen wird sie ganz oben plötzlich pechschwarz!',
      physicalProblem:
        'Wie kann durchsichtiges Wasser Farben erzeugen, und warum reflektiert eine fast unendlich dünne Seifenlamelle gar kein Licht mehr (schwarz)?',
      whyRelevant:
        'Dasselbe Prinzip erklärt schillernde Pfauenfedern, Ölfilme auf Pfützen, das Regenbogen-Schimmern einer CD und die Entspiegelung von Brillengläsern und Kameraobjektiven!',
      source: {
        label: 'Phasenursprung am festen Ende und Seifenblasen.jpeg',
        file: 'Wellen/Phasenursprung am festen Ende und Seifenblasen.jpeg',
        kind: 'unterricht',
      },
    },
    theory: [
      {
        heading: '1. Der Phasensprung bei Reflexion (Feder-Analogie)',
        level: 'grundlagen',
        paragraphs: [
          'Genau wie bei einer Spiralfeder an einem festen oder losen Ende gibt es bei Licht an einer Grenzfläche zwei Fälle:',
        ],
        bulletPoints: [
          '**Optisch dünner $\\to$ optisch dichter ($n_1 < n_2$, „festes Ende“):** Es tritt ein **Phasensprung von $\\pi$** (entspricht einem zusätzlichen Gangunterschied von **$\\frac{\\lambda}{2}$**) auf – aus einem Wellenberg wird ein Wellental!',
          '**Optisch dichter $\\to$ optisch dünner ($n_1 > n_2$, „loses Ende“):** **Kein Phasensprung** – ein Wellenberg bleibt ein Wellenberg.',
        ],
        source: {
          label: 'Phasenursprung am festen Ende und Seifenblasen.jpeg',
          file: 'Wellen/Phasenursprung am festen Ende und Seifenblasen.jpeg',
          kind: 'unterricht',
        },
      },
      {
        heading: '2. Die 3 Fälle: Systematisch Phasensprünge zählen! (LK)',
        level: 'lk',
        paragraphs: [
          'Bei senkrechtem Einfall legt der an der Unterseite reflektierte Strahl den zusätzlichen Weg $2 \\cdot d$ im Medium (mit Wellenlänge $\\lambda_M = \\frac{\\lambda}{n}$) zurück. Welche Formel für **Auslöschung (destruktive Interferenz)** gilt, hängt allein von der Anzahl der Phasensprünge ab:',
        ],
        bulletPoints: [
          '**Fall A – Genau 1 Phasensprung (Seifenblase: Luft $\\to$ Wasser $\\to$ Luft):** Oben (Luft $\\to$ Wasser) entsteht ein Phasensprung $\\lambda_M/2$, unten (Wasser $\\to$ Luft) keiner. Daher löschen sich die Wellen aus, wenn der geometrische Weg $2d$ ein ganzzahliges Vielfaches von $\\lambda_M$ ist: $$2 \\cdot d = k \\cdot \\frac{\\lambda}{n} \\qquad (k = 0, 1, 2, \\dots)$$ Für $k=0$ ($d \\approx 0$ kurz vor dem Platzen) bleibt nur der Phasensprung übrig $\\Rightarrow$ **alle Wellenlängen löschen sich aus $\\to$ schwarze Zone!** Wird Violett ($400\\,\\text{nm}$) ausgelöscht, sieht das Auge die **Komplementärfarbe Gelb**.',
          '**Fall B – 2 Phasensprünge (Entspiegelung: $n_L < n_M < n_{Fl}$, Abi 2011 Nr. 3.3):** An beiden Grenzflächen tritt ein Phasensprung $\\pi$ auf – sie heben sich gegenseitig auf! Für Auslöschung braucht man daher $2d = (k + \\frac{1}{2})\\frac{\\lambda}{n_M}$, minimal also die **Viertelwellenlängen-Schicht**: $$d_{\\min} = \\frac{\\lambda_M}{4} = \\frac{\\lambda}{4 \\cdot n_M}$$',
          '**Fall C – 0 Phasensprung-Differenz (Stufen-Reflexionsgitter, Tafelbild 01.12.2026):** Beide Strahlen werden am selben Material reflektiert (kein relativer Phasensprung), Wegunterschied $\\Delta s = 2d$ in Luft $\\Rightarrow$ Auslöschung bei $$2 \\cdot d = \\frac{k}{2} \\cdot \\lambda \\quad (k = 1, 3, 5, \\dots \\text{ ungerade})$$',
        ],
        callout: {
          type: 'achtung',
          title: 'Korrekturhinweis zu Reflexionsgitter.jpeg!',
          content:
            'In deiner handschriftlichen Vorlage `Reflexionsgitter.jpeg` steht links unsauber $2d = k\\lambda$ („ungerad Vielfaches“). Im Tafelbild vom **01.12.2026** wurde dies korrekt zu $2d = \\frac{k}{2}\\lambda$ (ungerades $k$) berichtigt!',
        },
        source: {
          label: 'Tafelbilder 01.12. & 04.12.2026 + Lösung Nr.3.jpeg',
          file: 'Wellen/Tafelbilder/04_12_2026.jpeg',
          kind: 'unterricht',
        },
      },
      {
        heading: '3. CD als Reflexions-Beugungsgitter (LEIFI BY 1995)',
        level: 'lk',
        paragraphs: [
          'Fällt Laserlicht senkrecht auf eine CD (Rillenabstand $b$), wirkt jede Rille als Ausgangspunkt einer reflektierten Elementarwelle. Für Maxima unter dem Winkel $\\alpha_k$ zum **Lot** gilt wie beim Transmissionsgitter: $b \\cdot \\sin\\alpha_k = k \\cdot \\lambda$.',
          '**Winkelfalle in der LEIFI-Aufgabe:** Dort ist der Winkel $37{,}7^\\circ$ **bezüglich der Rillenebene** (Oberfläche der CD) angegeben! Der Winkel zum Lot ist daher $\\alpha_2 = 90^\\circ - 37{,}7^\\circ = 52{,}3^\\circ$ (bzw. man verwendet $\\cos(37{,}7^\\circ)$).',
        ],
        source: {
          label: 'Weitere Übungsaufgabe zum Reflexionsgitter bei CD laut Leifi mit Lösung.jpeg',
          file: 'Wellen/Weitere Übungsaufgabe zum Reflexionsgitter bei CD laut Leifi mit Lösung.jpeg',
          kind: 'unterricht',
        },
      },
    ],
    formulas: [
      {
        id: 'f-seifenblase',
        title: 'Auslöschung an dünner Schicht (1 Phasensprung, z. B. Seifenblase)',
        tex: '2 \\cdot d = k \\cdot \\frac{\\lambda}{n} \\;\\Leftrightarrow\\; d = \\frac{1}{2} \\cdot k \\cdot \\frac{\\lambda}{n}',
        variables: [
          { symbol: 'd', meaning: 'Schichtdicke', unit: '\\text{m}' },
          { symbol: 'k', meaning: 'Ordnung (k = 0, 1, 2, ...)', unit: '1' },
          { symbol: '\\lambda', meaning: 'Wellenlänge in Luft/Vakuum', unit: '\\text{m}' },
          { symbol: 'n', meaning: 'Brechzahl der dünnen Schicht (Wasser: 1,33)', unit: '1' },
        ],
        rearrangements: ['\\lambda = \\frac{2 \\cdot d \\cdot n}{k}'],
        validity: 'Senkrechter Lichteinfall und genau **ein** Phasensprung ($n_1 < n_2 > n_3$).',
        inIQB: false,
        example: {
          given: '\\lambda_{\\text{violett}} = 400\\,\\text{nm},\\; n = 1{,}33,\\; k = 1',
          calculation: 'd = \\frac{1}{2} \\cdot 1 \\cdot \\frac{400\\cdot 10^{-9}\\,\\text{m}}{1{,}33}',
          result: 'd \\approx 1{,}50 \\cdot 10^{-7}\\,\\text{m} = 150\\,\\text{nm}',
        },
        commonMistakes: [
          'Vergessen, durch $n$ zu teilen (Wellenlänge im Medium ist kürzer!).',
          'Faktor 2 für Hin- und Rückweg vergessen.',
          'Diese Formel blind auf Entspiegelungsschichten anwenden (dort gibt es **2** Phasensprünge!).',
        ],
        source: {
          label: 'Tafelbild 04.12.2026',
          file: 'Wellen/Tafelbilder/04_12_2026.jpeg',
          kind: 'unterricht',
        },
      },
      {
        id: 'f-entspiegelung',
        title: 'Minimale Dicke einer Entspiegelungsschicht (2 Phasensprünge)',
        tex: 'd_{\\min} = \\frac{\\lambda_M}{4} = \\frac{\\lambda}{4 \\cdot n_M}',
        variables: [
          { symbol: 'd_{\\min}', meaning: 'Minimale Schichtdicke für destruktive Interferenz', unit: '\\text{m}' },
          { symbol: 'n_M', meaning: 'Brechzahl der Beschichtung ($n_L < n_M < n_{Fl}$)', unit: '1' },
        ],
        rearrangements: ['\\lambda = 4 \\cdot n_M \\cdot d_{\\min}'],
        validity: 'Senkrechter Einfall und $n_1 < n_M < n_3$ (beide Reflexionen mit Phasensprung $\\pi$).',
        inIQB: false,
        example: {
          given: '\\lambda = 632{,}8\\,\\text{nm}\\,(\\text{HeNe-Laser}),\\; n_M = 1{,}2\\;(\\text{Abi 2011 Nr. 3.3})',
          calculation: 'd_{\\min} = \\frac{632{,}8\\,\\text{nm}}{4 \\cdot 1{,}2}',
          result: 'd_{\\min} \\approx 131{,}8\\,\\text{nm}',
        },
        commonMistakes: [
          'Vergessen, dass in der Beschichtung $\\lambda_M = \\lambda / n_M$ gilt (auch die gedruckte Musterlösung in `Lösung Nr.3.jpeg` rechnet den Zahlenwert nicht explizit aus!).',
        ],
        source: {
          label: 'Abiaufgabe Seite 2.jpeg & Lösung Nr.3.jpeg',
          file: 'Wellen/Abiaufgabe Seite 2.jpeg',
          kind: 'unterricht',
        },
      },
    ],
    examKnowledge: {
      definitions: [
        {
          term: 'Phasensprung am festen Ende',
          definition: 'Bei Reflexion am optisch dichteren Medium erfährt die Welle eine Phasenverschiebung um $\\pi$ (entspricht $\\lambda/2$).',
          source: { label: 'Phasenursprung am festen Ende und Seifenblasen.jpeg', file: 'Wellen/Phasenursprung am festen Ende und Seifenblasen.jpeg', kind: 'unterricht' },
        },
      ],
      operators: [
        { operator: 'Begründen (dünne Schicht)', expectation: '1) Beide Reflexionsorte nennen, 2) Phasensprünge an jeder Grenzfläche prüfen, 3) geometrischen Weg $2d$ + $\\lambda_M = \\lambda/n$ kombinieren, 4) Auslöschung/Komplementärfarbe folgern.' },
      ],
      typicalTasks: [
        'Schwarze Zone und gelbe Färbung einer Seifenblase erklären & Dicke berechnen (Cornelsen S. 226 A2).',
        'Antireflexionsschicht auf Quader/Glas begründen & minimale Dicke berechnen (Hessen-Abi 2011 Nr. 3.3).',
        'CD-Rillenabstand aus Laser-Beugungswinkel berechnen (LEIFI BY 1995).',
      ],
      commonErrors: [
        'Nicht geprüft, ob an der 2. Grenzfläche auch ein Phasensprung stattfindet.',
        'Bei der CD-Aufgabe den Winkel zur Oberfläche statt zum Lot in $\\sin\\alpha$ eingesetzt.',
      ],
      lkExpectation:
        'Du musst die Anzahl der Phasensprünge aus der Reihenfolge der Brechzahlen ($n_1, n_2, n_3$) selbstständig ableiten – niemals Formeln blind auswendig raten!',
    },
    exercises: [
      {
        id: 'ex-5-1',
        chapterId: 'kap-5-duenne-schichten',
        title: 'Seifenlamelle A2b (Tafelbild 04.12.2026)',
        difficulty: 1,
        kind: 'numeric',
        cognitiveType: 'knowledge',
        isOriginal: true,
        source: {
          label: 'Aufgabe Reflexionsgitter.jpeg (A2b) & Tafelbild 04.12.2026',
          file: 'Wellen/Aufgabe Reflexionsgitter.jpeg',
          kind: 'unterricht',
        },
        prompt:
          'Eine dünne Seifenlamelle ($n = 1{,}33$) schimmert gelb, weil die Komplementärfarbe Violett ($\\lambda_{\\text{violett}} = 400\\,\\text{nm}$) für $k = 1$ ausgelöscht wird. Berechne die Schichtdicke $d$ in Nanometern (auf ganze nm gerundet).',
        given: ['\\lambda = 400\\,\\text{nm}', 'n = 1{,}33', 'k = 1'],
        sought: ['d \\text{ in nm}'],
        expectedValue: 150,
        tolerancePercent: 2,
        unit: 'nm',
        hints: ['Nutze $2\\cdot d = k \\cdot \\frac{\\lambda}{n} \\Rightarrow d = \\frac{400\\,\\text{nm}}{2 \\cdot 1{,}33}$.'],
        solutionSteps: ['$d = \\frac{1}{2} \\cdot 1 \\cdot \\frac{400\\,\\text{nm}}{1{,}33} \\approx 150{,}4\\,\\text{nm} \\approx 150\\,\\text{nm} = 1{,}5 \\cdot 10^{-7}\\,\\text{m}$'],
        explanationWhy:
          'Wegen genau einem Phasensprung an der Oberseite führt ein Hin- und Rückweg von $2d = \\lambda_M$ zur Auslöschung von Violett.',
        maxPoints: 3,
        errorTag: 'Dünne Schicht (1 Phasensprung)',
      },
      {
        id: 'ex-5-2',
        chapterId: 'kap-5-duenne-schichten',
        title: 'Antireflexionsbeschichtung (Hessen-Abi 2011 B2 Nr. 3.3 – Zahlenwert)',
        difficulty: 2,
        kind: 'numeric',
        cognitiveType: 'understanding',
        isOriginal: true,
        source: {
          label: 'Abiaufgabe Seite 2.jpeg (Nr. 3.3)',
          file: 'Wellen/Abiaufgabe Seite 2.jpeg',
          kind: 'unterricht',
        },
        prompt:
          'Ein HeNe-Laser ($\\lambda = 632{,}8\\,\\text{nm}$) trifft aus Luft ($n_L = 1{,}0$) auf eine Antireflexionsbeschichtung ($n_M = 1{,}2$) vor einer Flüssigkeit ($n_{Fl} = 1{,}42$). Berechne die minimale Schichtdicke $d$ in Nanometern (auf 1 Nachkommastelle).',
        given: ['\\lambda = 632{,}8\\,\\text{nm}', 'n_L = 1{,}0 < n_M = 1{,}2 < n_{Fl} = 1{,}42'],
        sought: ['d_{\\min} \\text{ in nm}'],
        expectedValue: 131.8,
        tolerancePercent: 1.5,
        unit: 'nm',
        hints: [
          'An beiden Grenzflächen erfolgt Reflexion am optisch dichteren Medium $\\Rightarrow$ 2 Phasensprünge (heben sich auf).',
          'Für Auslöschung muss $2d = \\frac{\\lambda_M}{2} \\Rightarrow d = \\frac{\\lambda}{4 \\cdot n_M}$ gelten.',
        ],
        solutionSteps: [
          'Wellenlänge in der Beschichtung: $\\lambda_M = \\frac{632{,}8\\,\\text{nm}}{1{,}2} \\approx 527{,}3\\,\\text{nm}$',
          'Minimale Dicke: $d = \\frac{\\lambda_M}{4} = \\frac{632{,}8\\,\\text{nm}}{4 \\cdot 1{,}2} \\approx 131{,}8\\,\\text{nm}$',
        ],
        explanationWhy:
          'Da sich die beiden Phasensprünge aufheben, muss allein der geometrische Hin- und Rückweg $2d$ eine halbe Medium-Wellenlänge betragen.',
        maxPoints: 4,
        errorTag: 'Entspiegelung (2 Phasensprünge)',
      },
      {
        id: 'ex-5-3',
        chapterId: 'kap-5-duenne-schichten',
        title: 'LK-Abituraufgabe: CD-Rillenabstand (LEIFI BY 1995 A2-4)',
        difficulty: 3,
        kind: 'numeric',
        cognitiveType: 'understanding',
        isOriginal: true,
        source: {
          label: 'Weitere Übungsaufgabe zum Reflexionsgitter bei CD laut Leifi mit Lösung.jpeg',
          file: 'Wellen/Weitere Übungsaufgabe zum Reflexionsgitter bei CD laut Leifi mit Lösung.jpeg',
          kind: 'unterricht',
        },
        prompt:
          'Laserlicht ($\\lambda = 633\\,\\text{nm}$) fällt senkrecht auf eine CD. Das Interferenzmaximum **2. Ordnung** tritt unter dem Winkel $37{,}7^\\circ$ **bezüglich der Rillenebene der CD** auf. Berechne den Abstand $b$ benachbarter CD-Rillen in Mikrometern ($\\mu\\text{m}$, auf 2 Nachkommastellen).',
        given: ['\\lambda = 633\\,\\text{nm}', 'k = 2', '\\gamma = 37{,}7^\\circ\\text{ zur Rillenebene}'],
        sought: ['b \\text{ in } \\mu\\text{m}'],
        expectedValue: 1.6,
        tolerancePercent: 2,
        unit: 'µm',
        hints: [
          'Achtung Winkelfalle! Der Beugungswinkel zum Lot beträgt $\\alpha_2 = 90^\\circ - 37{,}7^\\circ = 52{,}3^\\circ$ (also $\\Delta s = b \\cdot \\cos(37{,}7^\\circ) = b \\cdot \\sin(52{,}3^\\circ)$).',
          'Setze $b = \\frac{2 \\cdot 633\\,\\text{nm}}{\\sin(52{,}3^\\circ)}$ an.',
        ],
        solutionSteps: [
          'Winkel zum Lot: $\\alpha_2 = 90^\\circ - 37{,}7^\\circ = 52{,}3^\\circ$',
          'Bedingung für 2. Maximum: $b \\cdot \\sin\\alpha_2 = 2 \\cdot \\lambda \\Rightarrow b = \\frac{2 \\cdot 633\\cdot 10^{-9}\\,\\text{m}}{\\sin(52{,}3^\\circ)}$',
          '$b = \\frac{1{,}266\\cdot 10^{-6}\\,\\text{m}}{0{,}7912} \\approx 1{,}60\\cdot 10^{-6}\\,\\text{m} = 1{,}60\\,\\mu\\text{m}$ (Standard-Spurabstand einer Audio-CD!).',
        ],
        explanationWhy:
          'Eine Audio-CD hat tatsächlich den genormten Spurabstand von $1{,}6\\,\\mu\\text{m}$! Hätte man fälschlich $\\sin(37{,}7^\\circ)$ verwendet, ergäbe sich der falsche Wert $2{,}07\\,\\mu\\text{m}$.',
        maxPoints: 5,
        errorTag: 'Winkel zum Lot vs. zur Oberfläche (CD)',
      },
    ],
  },

  {
    id: 'kap-6-dipol-polarisation',
    number: '06',
    shortTitle: 'Hertzscher Dipol & Polarisation',
    title: 'Elektromagnetische Wellen: Hertzscher Dipol & Polarisation',
    subtitle: 'Entarteter Schwingkreis, Feldablösung, Dipolstrahlung & Polfilter',
    relevance: 'klaeren',
    relevanceNote: 'WICHTIG: Dateien im Ordner vorhanden, aber NICHT in den Tafelbildern 10.11.–04.12.2026! Klausurrelevanz zwingend mit Lehrkraft klären.',
    curricularTag: 'Q3.1 · KCGO Regulär + LK (Status klären)',
    estimatedMinutes: 45,
    simulationIds: ['polarization-dipole'],
    learningGoals: {
      canDo: [
        'Den Hertzschen Dipol als entarteten Schwingkreis ($f = \\frac{1}{2\\pi\\sqrt{LC}}$) erklären und seine stehende Welle ($l = \\frac{k}{2}\\lambda$) mit Knoten/Bäuchen von $U$ und $I$ beschreiben.',
        'Die 4 wesentlichen Eigenschaften der Dipolstrahlung (transversal, polarisiert, $\\lambda = 2l$, rotationssymmetrisch, $\\vec{E}\\perp\\vec{B}$) wiedergeben.',
        'Den Polfilter-Versuch (parallel vs. gekreuzt, reflektiertes Licht) auswerten und begründen, warum Polarisation ein Beleg für Transversalwellen ist.',
      ],
      prerequisites: [
        'LC-Schwingkreis, Induktion & Resonanz (Q2.2)',
        'Transversalwellen & stehende Wellen (Kapitel 01)',
      ],
      examImportance:
        'Unklar für die bevorstehende 2. Klausur (unbedingt Lehrkraft fragen!). Für das schriftliche Abitur Q3.1 jedoch zentrales Pflichtthema.',
    },
    intuitiveIntro: {
      everydayExample:
        'Eine polarisierte Sonnenbrille schluckt störende Spiegelungen auf nassen Straßen oder Wasseroberflächen – drehst du zwei Polfilter um $90^\\circ$ gegeneinander, wird es plötzlich komplett schwarz!',
      physicalProblem:
        'Wie erzeugt eine einfache Metallantenne überhaupt unsichtbare Radiowellen, die sich ohne Luft durchs Weltall ausbreiten, und wie beweisen Polfilter, dass Licht quer zu seiner Ausbreitungsrichtung schwingt?',
      whyRelevant:
        'Ohne den Hertzschen Dipol gäbe es kein WLAN, kein Mobilfunknetz und kein Radio; und Polarisation ist der entscheidende experimentelle Beweis, dass elektromagnetische Wellen Transversalwellen sind.',
      source: {
        label: 'Hertzscher Dipol.jpeg & Polarisiertes Licht.jpeg',
        file: 'Wellen/Hertzscher Dipol.jpeg',
        kind: 'unterricht',
      },
    },
    theory: [
      {
        heading: '1. Vom Schwingkreis zum Hertzschen Dipol',
        level: 'grundlagen',
        paragraphs: [
          'Ein **Hertzscher Dipol** (gerader Metallstab) entsteht gedanklich, indem man die Kondensatorplatten eines LC-Schwingkreises weit aufbiegt (sehr kleines $C$) und die Spule zu einem geraden Draht abwickelt (sehr kleines $L$). Als **entarteter Schwingkreis** hat er wegen $f = \\frac{1}{2\\pi\\sqrt{LC}}$ eine sehr hohe Eigenfrequenz.',
          'Er wird **induktiv** an einen ungedämpften Hochfrequenz-Schwingkreis gekoppelt und auf **Resonanz** abgestimmt. Im Stab wandert kein einzelnes Elektron mit Lichtgeschwindigkeit von unten nach oben, sondern eine **Ladungsverdichtung**.',
        ],
        bulletPoints: [
          '**Stehende Welle am Dipol:** An den Stabenden kann kein Strom abfließen ($I = 0 \\Rightarrow B$-Knoten), während die Ladungsanhäufung und Spannung dort maximal wechseln ($U$-Bauch / $E$-Bauch). In der Mitte ist $I$ maximal ($B$-Bauch) und $U = 0$ ($U$-Knoten).',
          '**Resonanzlänge:** $l = \\frac{k}{2} \\cdot \\lambda$ ($k = 1, 2, 3, \\dots$); in der Grundschwingung ($k=1$) gilt **$\\lambda = 2 \\cdot l$**.',
        ],
        source: {
          label: 'Hertzscher Dipol.jpeg & Cornelsen S. 295',
          file: 'Wellen/Hertzscher Dipol Bilder.jpeg',
          kind: 'unterricht',
        },
      },
      {
        heading: '2. Ablösung der Felder & Eigenschaften der Dipolstrahlung',
        level: 'vertiefung',
        paragraphs: [
          'Schwingt der Dipol mit sehr hoher Frequenz, können die elektrischen und magnetischen Felder den schnellen Richtungswechseln nicht mehr schnell genug folgen: Geschlossene Feldlinienschleifen schnüren sich ab und breiten sich mit Lichtgeschwindigkeit $c$ als selbstständige **elektromagnetische Welle** ohne Medium im Raum aus.',
        ],
        bulletPoints: [
          '**Transversalwelle:** $\\vec{E}$ und $\\vec{B}$ stehen senkrecht zur Ausbreitungsrichtung und senkrecht aufeinander ($\\vec{E} \\perp \\vec{B}$).',
          '**Linear polarisiert:** Der elektrische Feldvektor schwingt parallel zur Dipolachse und behält seine Ebene bei.',
          '**Wellenlänge:** Bei einem $\\lambda/2$-Dipol gilt $\\lambda = 2 \\cdot l$ bzw. $f = \\frac{c}{2l}$.',
          '**Rotationssymmetrisch** um den Dipol (in Richtung der Dipolachse selbst wird keine Energie abgestrahlt!).',
        ],
        source: {
          label: 'Hertzscher Dipol - Aussendung el. magn. Wellen.jpeg (Cornelsen S. 296)',
          file: 'Wellen/Hertzscher Dipol - Aussendung el. magn. Wellen.jpeg',
          kind: 'unterricht',
        },
      },
      {
        heading: '3. Polarisiertes Licht als Transversalwellen-Beleg',
        level: 'grundlagen',
        paragraphs: [
          'Natürliches Sonnenlicht ist unpolarisiert (alle Schwingungsebenen kommen vor). **Linear polarisiertes Licht** besitzt nur noch eine einzige Schwingungsebene (Modell: Seilwelle durch Gitterstäbe).',
          'Hält man zwei Polfilter **parallel**, bleibt das Bild hell; hält man sie **gekreuzt ($90^\\circ$)**, wird das Licht fast vollständig ausgelöscht (schwarz). **Reflektiertes Licht** (z. B. Fensterbank, Projektor) ist bereits teilweise polarisiert. Da Longitudinalwellen (wie Schall) **nicht** polarisierbar sind, beweist Polarisation den Transversalwellencharakter des Lichts.',
        ],
        source: {
          label: 'Polarisiertes Licht.jpeg',
          file: 'Wellen/Polarisiertes Licht.jpeg',
          kind: 'unterricht',
        },
      },
    ],
    formulas: [
      {
        id: 'f-dipol',
        title: 'Dipollänge & Grundfrequenz des Hertzschen Dipols',
        tex: 'l = \\frac{k}{2} \\cdot \\lambda \\quad (k=1,2,3,\\dots) \\qquad \\text{Grundschwingung: } \\lambda = 2\\cdot l,\\; f = \\frac{c}{2\\cdot l}',
        variables: [
          { symbol: 'l', meaning: 'Länge des Dipolstabs', unit: '\\text{m}' },
          { symbol: '\\lambda', meaning: 'Wellenlänge der abgestrahlten EM-Welle', unit: '\\text{m}' },
          { symbol: 'c', meaning: 'Lichtgeschwindigkeit ($\\approx 3{,}0\\cdot 10^8\\,\\text{m/s}$)', unit: '\\text{m/s}' },
        ],
        rearrangements: ['l = \\frac{c}{2\\cdot f}', 'f = \\frac{c}{2\\cdot l}'],
        validity: 'Idealer gerader Stabdipol im Vakuum/Luft.',
        inIQB: true,
        example: {
          given: 'f = 100\\,\\text{MHz} = 1{,}0\\cdot 10^8\\,\\text{Hz}\\,(\\text{UKW-Radio}),\\; c = 3{,}0\\cdot 10^8\\,\\text{m/s}',
          calculation: '\\lambda = \\frac{c}{f} = 3{,}0\\,\\text{m} \\Rightarrow l = \\frac{\\lambda}{2}',
          result: 'l = 1{,}5\\,\\text{m}',
        },
        commonMistakes: [
          'Faktor 2 vergessen ($l = \\lambda$ statt $l = \\lambda/2$ in der Grundschwingung).',
          'MHz ($10^6$) oder GHz ($10^9$) falsch umgerechnet.',
        ],
        source: {
          label: 'Hertzscher Dipol.jpeg & IQB S. 33',
          file: 'Wellen/Hertzscher Dipol.jpeg',
          kind: 'unterricht',
        },
      },
    ],
    examKnowledge: {
      definitions: [
        {
          term: 'Linear polarisiertes Licht',
          definition: 'Licht, bei dem die elektrischen Feldvektoren nur noch in einer einzigen Schwingungsebene schwingen.',
          source: { label: 'Polarisiertes Licht.jpeg', file: 'Wellen/Polarisiertes Licht.jpeg', kind: 'unterricht' },
        },
      ],
      operators: [
        { operator: 'Beschreiben / Erklären', expectation: 'Übergang Schwingkreis $\\to$ Dipol (kleines $L, C \\to$ hohes $f$), Knoten/Bäuche von $I$ und $U$, Abschnürung der Felder.' },
      ],
      typicalTasks: [
        'Dipollänge für eine gegebene Senderfrequenz (z. B. UKW, WLAN) berechnen.',
        'Begründen, warum Polarisation nur bei Transversalwellen möglich ist.',
      ],
      commonErrors: [
        'Annahme, einzelne Elektronen würden mit Lichtgeschwindigkeit durch den Stab rasen (falsch: nur die Ladungsverdichtung wandert so schnell!).',
      ],
      lkExpectation:
        'Saubere Trennung zwischen Nahfeld/Stehender Welle am Stab ($U$ und $I$ um $90^\\circ$ phasenverschoben) und abgestrahlter Welle im Fernfeld ($\\vec{E}$ und $\\vec{B}$ in Phase, senkrecht zueinander).',
    },
    exercises: [
      {
        id: 'ex-6-1',
        chapterId: 'kap-6-dipol-polarisation',
        title: 'Länge einer UKW-Dipolantenne berechnen',
        difficulty: 1,
        kind: 'numeric',
        cognitiveType: 'knowledge',
        isOriginal: false,
        source: {
          label: 'Eigene Übungsaufgabe nach Hertzscher Dipol.jpeg',
          kind: 'eigene_uebung',
        },
        prompt:
          'Ein Rundfunksender sendet auf der Frequenz $f = 100\\,\\text{MHz}$ ($c = 3{,}00 \\cdot 10^8\\,\\text{m/s}$). Berechne die erforderliche Länge $l$ eines $\\lambda/2$-Dipols in Metern.',
        given: ['f = 100\\,\\text{MHz} = 10^8\\,\\text{Hz}', 'c = 3{,}00\\cdot 10^8\\,\\text{m/s}'],
        sought: ['l \\text{ in m}'],
        expectedValue: 1.5,
        tolerancePercent: 1,
        unit: 'm',
        hints: ['Berechne zuerst $\\lambda = c / f = 3{,}0\\,\\text{m}$, dann $l = \\lambda / 2$.'],
        solutionSteps: ['$\\lambda = \\frac{3{,}00\\cdot 10^8\\,\\text{m/s}}{1{,}00\\cdot 10^8\\,\\text{s}^{-1}} = 3{,}00\\,\\text{m}$', '$l = \\frac{\\lambda}{2} = 1{,}50\\,\\text{m}$'],
        explanationWhy: 'In der Grundschwingung entspricht die Dipollänge genau einer halben Wellenlänge.',
        maxPoints: 2,
        errorTag: 'Hertzscher Dipol λ = 2l',
      },
      {
        id: 'ex-6-2',
        chapterId: 'kap-6-dipol-polarisation',
        title: 'Verständnischeck: Knoten und Bäuche am Dipol',
        difficulty: 2,
        kind: 'choice',
        cognitiveType: 'understanding',
        isOriginal: false,
        source: {
          label: 'Eigene Verständnisaufgabe nach Cornelsen S. 295',
          kind: 'eigene_uebung',
        },
        prompt:
          'Wo befinden sich bei einem in Grundschwingung ($l = \\lambda/2$) angeregten Hertzschen Dipol die Bäuche der Stromstärke $I$ bzw. des Magnetfelds $B$?',
        options: [
          'An beiden Enden des Stabes.',
          'Genau in der Mitte des Stabes, während an beiden Enden $I = 0$ (Knoten) gilt.',
          'Überall gleich stark entlang des gesamten Stabes.',
          'Nur im Hauptschwingkreis, nicht im Dipol.',
        ],
        correctOptionIndex: 1,
        hints: ['An den Stabenden können Elektronen nicht weiterfließen $\\Rightarrow I = 0$.'],
        solutionSteps: [
          'An den offenen Enden ist die Stromstärke stets $I = 0$ (Knoten von $I$ und $B$), während die Ladungsanhäufung und Spannung $U$ dort maximal wechseln (Bauch von $U$ und $E$).',
          'In der Mitte schwingen die Elektronen mit größter Amplitude $\\Rightarrow$ Strombauch und maximales $B$-Ringfeld.',
        ],
        explanationWhy: 'Strom und Spannung verhalten sich räumlich genau komplementär zueinander (vgl. Cornelsen S. 295 Bild 8).',
        maxPoints: 3,
        errorTag: 'Stehende Welle am Hertzschen Dipol',
      },
      {
        id: 'ex-6-3',
        chapterId: 'kap-6-dipol-polarisation',
        title: 'LK-Transfer: Polarisation als Ausschlusskriterium',
        difficulty: 3,
        kind: 'choice',
        cognitiveType: 'understanding',
        isOriginal: false,
        source: {
          label: 'Eigene LK-Aufgabe nach Polarisiertes Licht.jpeg',
          kind: 'eigene_uebung',
        },
        prompt:
          'Warum kann man Schallwellen in Luft **nicht** wie Lichtwellen durch zwei gekreuzte Filter vollständig auslöschen (polarisieren)?',
        options: [
          'Weil Schallwellen sich zu langsam ausbreiten.',
          'Weil Schallwellen in Luft Longitudinalwellen sind – ihre Schwingungsrichtung fällt mit der Ausbreitungsrichtung zusammen, sodass es keine verschiedenen Schwingungsebenen quer zur Ausbreitung gibt.',
          'Weil Schallwellen keine Energie transportieren.',
          'Weil Schallwellen eine zu kleine Wellenlänge haben.',
        ],
        correctOptionIndex: 1,
        hints: ['Vergleiche die Schwingungsrichtung von Transversal- und Longitudinalwellen.'],
        solutionSteps: [
          'Polarisation selektiert eine bestimmte Schwingungsebene **senkrecht** zur Ausbreitungsrichtung.',
          'Longitudinalwellen schwingen ausschließlich **parallel** zur Ausbreitungsrichtung – es gibt keine quer stehende Ebene, die man herausfiltern könnte.',
        ],
        explanationWhy: 'Deshalb beweist der Polfilter-Versuch eindeutig, dass Licht eine Transversalwelle ist.',
        maxPoints: 3,
        errorTag: 'Polarisation & Transversalwellen',
      },
    ],
  },
];
