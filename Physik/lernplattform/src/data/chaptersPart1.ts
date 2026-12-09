import type { ChapterData } from '../types/learning';

export const CHAPTERS_PART_1: ChapterData[] = [
  {
    id: 'kap-1-grundlagen',
    number: '01',
    shortTitle: 'Mechanische Wellen & Wellengleichung',
    title: 'Mechanische Wellen, Diagramme & Wellengleichung',
    subtitle: 'Transversal- vs. Longitudinalwellen, x-A-/t-A-Diagramme und A(x,t)',
    relevance: 'hoch',
    relevanceNote: 'Fundament für alle Folgekapitel (Q2.3, im Kurs vorgezogen behandelt).',
    curricularTag: 'Q2.3 · KCGO Regulär + LK',
    estimatedMinutes: 45,
    simulationIds: ['wave-equation'],
    learningGoals: {
      canDo: [
        'Transversal- und Longitudinalwellen sicher unterscheiden und Alltagsbeispiele nennen.',
        'Aus $x$-$A$-Diagrammen („Foto“) Amplitude $A_0$ und Wellenlänge $\\lambda$ sowie aus $t$-$A$-Diagrammen („Video“) Periodendauer $T$ und Frequenz $f$ ablesen.',
        'Die Grundgleichung $c = \\lambda \\cdot f = \\frac{\\lambda}{T}$ sicher anwenden und in SI-Einheiten umrechnen.',
        'Die Wellengleichung $A(x,t) = A_0 \\cdot \\sin\\left[2\\pi\\left(\\frac{t}{T} - \\frac{x}{\\lambda}\\right)\\right]$ im Bogenmaß (RAD) berechnen und Momentaufnahmen skizzieren.',
      ],
      prerequisites: [
        'Harmonische Schwingung $s(t) = s_0 \\cdot \\sin(\\omega t)$ (Klausur Nr. 1)',
        'Zusammenhang $f = \\frac{1}{T}$ und $\\omega = \\frac{2\\pi}{T}$',
        'Taschenrechner-Umstellung zwischen Bogenmaß (RAD) und Gradmaß (DEG)',
      ],
      examImportance:
        'Hohe Grundrelevanz: Die Wellengleichung und $c = \\lambda \\cdot f$ bilden das rechnerische Fundament der gesamten Wellenlehre. Einheitenfehler kosteten in Klausur 1 direkt Punkte ($-1\\,\\text{BE}$).',
    },
    intuitiveIntro: {
      everydayExample:
        'Stell dir eine La-Ola-Welle im Stadion vor: Kein einziger Zuschauer rennt durch das Stadion – jeder steht nur kurz auf und setzt sich wieder hin (Schwingung am Ort). Trotzdem wandert die Welle sichtbar rund um das Stadion!',
      physicalProblem:
        'Wie beschreibt man einen Vorgang mathematisch, der sich gleichzeitig an verschiedenen Orten $x$ und zu verschiedenen Zeiten $t$ verändert? Ein einzelnes Diagramm reicht dafür nicht mehr aus.',
      whyRelevant:
        'Ob Erdbeben, Ultraschall bei Fledermäusen, Musik oder Laserlicht: Alle Wellen gehorchen demselben Zusammenhang $c = \\lambda \\cdot f$ und derselben Struktur der Wellengleichung.',
      source: {
        label: 'zwei Wellenmodelle.jpeg & Diagramme.jpeg',
        file: 'Wellen/zwei Wellenmodelle.jpeg',
        kind: 'unterricht',
      },
    },
    theory: [
      {
        heading: '1. Wellenarten & Ausbreitung im Medium',
        level: 'grundlagen',
        paragraphs: [
          'Eine mechanische Welle entsteht, wenn gekoppelte Oszillatoren (Teilchen) eine Störung über Wechselwirkungskräfte zeitverzögert an ihre Nachbarn weitergeben. Dabei wird **Energie** transportiert, aber **keine Materie** dauerhaft verschoben.',
        ],
        bulletPoints: [
          '**Transversalwellen (Querwellen):** Die Auslenkung erfolgt **quer (senkrecht)** zur Ausbreitungsrichtung (z. B. Seilwellen, elektromagnetische Wellen). Nur Transversalwellen sind polarisierbar!',
          '**Longitudinalwellen (Längswellen):** Die Auslenkung erfolgt **längs (parallel)** zur Ausbreitungsrichtung (z. B. Schallwellen als Luftverdichtung/Überdruck und Luftverdünnung/Unterdruck).',
          '**Wasserwellen:** Mischform (Kreisbewegung der Wassermoleküle an der Oberfläche, keine reine Transversalwelle).',
          '**Kopplung & Geschwindigkeit:** Je stärker die Kopplung (Härte) zwischen den Teilchen, desto schneller breitet sich die Störung aus: $c_{\\text{Luft}} < c_{\\text{Wasser}} < c_{\\text{fest}}$ (Schall in Luft: ca. $340\\,\\text{m/s}$, Licht im Vakuum: $c \\approx 2{,}99\\cdot 10^8\\,\\text{m/s}$).',
        ],
        source: {
          label: 'zwei Wellenmodelle.jpeg',
          file: 'Wellen/zwei Wellenmodelle.jpeg',
          kind: 'unterricht',
        },
      },
      {
        heading: '2. Die zwei Diagramme: Foto ($x$-$A$) vs. Video ($t$-$A$)',
        level: 'grundlagen',
        paragraphs: [
          'Weil eine Welle von Ort $x$ **und** Zeit $t$ abhängt, hält man in einem 2D-Diagramm immer eine der beiden Größen fest:',
        ],
        bulletPoints: [
          '**$x$-$A$-Diagramm („Foto“ zu einem festen Zeitpunkt $t$):** Zeigt die räumliche Ausbreitung. Der Abstand zweier benachbarter Wellenberge ist die **Wellenlänge $\\lambda$** (in $\\text{m}$).',
          '**$t$-$A$-Diagramm („Video / Stroboskop“ an einem festen Ort $x_0$):** Zeigt die Schwingung eines einzelnen Teilchens über die Zeit. Der zeitliche Abstand zweier Maxima ist die **Periodendauer $T$** (in $\\text{s}$), mit $f = \\frac{1}{T}$.',
        ],
        callout: {
          type: 'merksatz',
          title: 'Grundgleichung der Wellenlehre',
          content:
            'In genau einer Periodendauer $T$ wandert ein Wellenberg genau eine Wellenlänge $\\lambda$ weiter. Deshalb gilt universell: $$c = \\frac{\\lambda}{T} = \\lambda \\cdot f$$',
        },
        source: {
          label: 'Diagramme.jpeg',
          file: 'Wellen/Diagramme.jpeg',
          kind: 'unterricht',
        },
      },
      {
        heading: '3. Die Wellengleichung einer linearen harmonischen Welle (LK)',
        level: 'lk',
        paragraphs: [
          'Ein Oszillator am Ort $x$ beginnt seine Schwingung gegenüber dem Erreger ($x=0$) um die Laufzeit $\\Delta t = \\frac{x}{c}$ verspätet. Setzt man $t - \\frac{x}{c}$ in $A(t) = A_0 \\cdot \\sin\\left(2\\pi \\frac{t}{T}\\right)$ ein und nutzt $c \\cdot T = \\lambda$, erhält man die **Wellengleichung**:',
          '$$A(x,t) = A_0 \\cdot \\sin\\!\\left[2\\pi\\left(\\frac{t}{T} - \\frac{x}{\\lambda}\\right)\\right]$$',
          'Hinweis zur Notation: In deinen Tafelbildern und Mitschriften steht $A(x,t)$ und $A_0$, während im Lehrbuch und in der IQB-Formelsammlung $y(x,t)$ und $y_{\\max}$ verwendet werden. Beide meinen physikalisch dasselbe.',
        ],
        callout: {
          type: 'achtung',
          title: 'Häufigste Klausurfalle: RAD vs. DEG!',
          content:
            'Da in der Wellengleichung der Faktor $2\\pi$ steht, ist das Argument des Sinus im **Bogenmaß (RAD)** angegeben! Vergisst du den Rechner auf `RAD` zu stellen, liefert der Sinus falsche Zahlenwerte.',
        },
        source: {
          label: 'Wellengleichung.jpeg & Paetec S. 149',
          file: 'Wellen/Wellengleichung.jpeg',
          kind: 'unterricht',
        },
      },
    ],
    formulas: [
      {
        id: 'f-grundgleichung',
        title: 'Ausbreitungsgeschwindigkeit einer Welle',
        tex: 'c = \\lambda \\cdot f = \\frac{\\lambda}{T}',
        variables: [
          { symbol: 'c', meaning: 'Ausbreitungsgeschwindigkeit (Buch auch v)', unit: '\\text{m/s}' },
          { symbol: '\\lambda', meaning: 'Wellenlänge', unit: '\\text{m}' },
          { symbol: 'f', meaning: 'Frequenz', unit: '\\text{Hz} = \\text{s}^{-1}' },
          { symbol: 'T', meaning: 'Periodendauer', unit: '\\text{s}' },
        ],
        rearrangements: ['\\lambda = \\frac{c}{f} = c \\cdot T', 'f = \\frac{c}{\\lambda}', 'T = \\frac{\\lambda}{c}'],
        validity: 'Gilt für alle periodischen mechanischen und elektromagnetischen Wellen (im Medium jeweils mit dortigem $c$ und $\\lambda$).',
        inIQB: true,
        example: {
          given: '\\lambda = 40\\,\\text{cm} = 0{,}40\\,\\text{m},\\; T = 10\\,\\text{s}',
          calculation: 'c = \\frac{\\lambda}{T} = \\frac{0{,}40\\,\\text{m}}{10\\,\\text{s}}',
          result: 'c = 0{,}04\\,\\frac{\\text{m}}{\\text{s}} = 4\\,\\frac{\\text{cm}}{\\text{s}}',
        },
        commonMistakes: [
          'Zentimeter oder Nanometer nicht in Meter umrechnen ($1\\,\\text{nm} = 10^{-9}\\,\\text{m}$).',
          'Schwingungsgeschwindigkeit der Teilchen mit Ausbreitungsgeschwindigkeit $c$ der Welle verwechseln.',
        ],
        source: {
          label: 'Wellengleichung.jpeg',
          file: 'Wellen/Wellengleichung.jpeg',
          kind: 'unterricht',
        },
      },
      {
        id: 'f-wellengleichung',
        title: 'Wellengleichung (lineare harmonische Welle)',
        tex: 'A(x,t) = A_0 \\cdot \\sin\\!\\left[2\\pi\\left(\\frac{t}{T} - \\frac{x}{\\lambda}\\right)\\right]',
        variables: [
          { symbol: 'A(x,t)', meaning: 'Auslenkung (Elongation) am Ort x zur Zeit t (IQB: y)', unit: '\\text{m}' },
          { symbol: 'A_0', meaning: 'Amplitude (IQB: y_{\\max})', unit: '\\text{m}' },
          { symbol: 't', meaning: 'Zeit seit Start der Erregung', unit: '\\text{s}' },
          { symbol: 'x', meaning: 'Entfernung vom Erreger (x \\le c \\cdot t)', unit: '\\text{m}' },
        ],
        rearrangements: [
          '\\frac{t}{T} - \\frac{x}{\\lambda} = \\frac{1}{2\\pi}\\arcsin\\!\\left(\\frac{A(x,t)}{A_0}\\right)',
        ],
        validity: 'Gilt für ungedämpfte, harmonische, in $+x$-Richtung fortschreitende Wellen für $t \\ge x/c$ (wenn die Welle den Ort $x$ bereits erreicht hat!).',
        inIQB: true,
        example: {
          given: 'A_0 = 5\\,\\text{cm},\\; \\lambda = 40\\,\\text{cm},\\; T = 10\\,\\text{s},\\; x = 10\\,\\text{cm},\\; t = 15\\,\\text{s}',
          calculation: 'A = 5\\,\\text{cm} \\cdot \\sin\\!\\left[2\\pi\\left(\\frac{15}{10} - \\frac{10}{40}\\right)\\right] = 5\\,\\text{cm} \\cdot \\sin(2\\pi \\cdot 1{,}25)',
          result: 'A = 5\\,\\text{cm}',
        },
        commonMistakes: [
          'Taschenrechner auf DEG statt RAD eingestellt.',
          'Einheiten von $x$ und $\\lambda$ stimmen nicht überein (im Bruch $x/\\lambda$ müssen beide dieselbe Längeneinheit haben!).',
          'Nicht geprüft, ob die Welle den Ort $x$ zur Zeit $t$ überhaupt schon erreicht hat ($x \\le c \\cdot t$).',
        ],
        source: {
          label: 'Wellengleichung.jpeg',
          file: 'Wellen/Wellengleichung.jpeg',
          kind: 'unterricht',
        },
      },
    ],
    examKnowledge: {
      definitions: [
        {
          term: 'Wellenlänge $\\lambda$',
          definition: 'Räumlicher Abstand zweier benachbarter phasengleicher Punkte (z. B. zweier Wellenberge) in einem $x$-$A$-Diagramm.',
          source: { label: 'Diagramme.jpeg', file: 'Wellen/Diagramme.jpeg', kind: 'unterricht' },
        },
        {
          term: 'Transversal- vs. Longitudinalwelle',
          definition: 'Bei Transversalwellen schwingen die Teilchen senkrecht, bei Longitudinalwellen parallel zur Ausbreitungsrichtung.',
          source: { label: 'zwei Wellenmodelle.jpeg', file: 'Wellen/zwei Wellenmodelle.jpeg', kind: 'unterricht' },
        },
      ],
      operators: [
        { operator: 'Ermitteln / Ablesen', expectation: 'Werte aus $x$-$A$- oder $t$-$A$-Diagrammen mit korrekter Einheit und ggf. Zwischenschritt angeben.' },
        { operator: 'Berechnen', expectation: 'Formel allgemein notieren, ggf. umstellen, Werte mit SI-Einheiten einsetzen, sinnvoll runden.' },
        { operator: 'Skizzieren', expectation: 'Beide Achsen mit Größe & Einheit beschriften, Skala angeben, markante Punkte ($0, \\lambda/4, \\lambda/2, \\dots$) sauber treffen.' },
      ],
      typicalTasks: [
        'Aus gegebenem $y$-$t$- und $y$-$x$-Diagramm $T$, $\\lambda$, $f$, $c$ und $A(x,t)$ bestimmen (vgl. Paetec S. 149).',
        'Momentaufnahme einer fortschreitenden Welle zu $t=0$ und $t=T/4$ zeichnen (vgl. AB Nr. 2).',
        'Begründen, warum Schall sich in Festkörpern schneller ausbreitet als in Luft.',
      ],
      commonErrors: [
        'Ablesen der halben statt der ganzen Wellenlänge bzw. Periodendauer im Diagramm.',
        'Vorzeichenfehler in der Wellengleichung: Für eine nach rechts laufende Welle steht ein MINUS ($\\frac{t}{T} - \\frac{x}{\\lambda}$).',
      ],
      lkExpectation:
        'Im LK musst du sicher zwischen Orts- und Zeitabhängigkeit wechseln, den Taschenrechner gezielt auf RAD umstellen und die physikalische Bedeutung (Laufzeitverzögerung $\\Delta t = x/c$) begründen können.',
    },
    exercises: [
      {
        id: 'ex-1-1',
        chapterId: 'kap-1-grundlagen',
        title: 'Ausbreitungsgeschwindigkeit aus Diagrammdaten',
        difficulty: 1,
        kind: 'numeric',
        cognitiveType: 'knowledge',
        isOriginal: true,
        source: {
          label: 'Paetec S. 149 / AB Nr. 6',
          file: 'Wellen/Wellengleichung und Aufgabe.jpeg',
          kind: 'unterricht',
        },
        prompt:
          'Aus einem $y$-$t$-Diagramm liest du $T = 8\\,\\text{s}$ ab, aus dem zugehörigen $y$-$x$-Diagramm $\\lambda = 20\\,\\text{cm}$. Berechne die Ausbreitungsgeschwindigkeit $c$ in $\\text{cm/s}$.',
        given: ['T = 8\\,\\text{s}', '\\lambda = 20\\,\\text{cm}'],
        sought: ['c \\text{ in cm/s}'],
        expectedValue: 2.5,
        tolerancePercent: 2,
        unit: 'cm/s',
        hints: [
          'Nutze den Zusammenhang zwischen Ausbreitungsgeschwindigkeit, Wellenlänge und Periodendauer.',
          'Formel: $c = \\frac{\\lambda}{T}$.',
        ],
        solutionSteps: [
          'Formel: $c = \\frac{\\lambda}{T}$',
          'Einsetzen: $c = \\frac{20\\,\\text{cm}}{8\\,\\text{s}} = 2{,}5\\,\\frac{\\text{cm}}{\\text{s}} = 0{,}025\\,\\frac{\\text{m}}{\\text{s}}$',
        ],
        explanationWhy:
          'In einer vollen Periode $T = 8\\,\\text{s}$ legt die Welle genau eine Wellenlänge $\\lambda = 20\\,\\text{cm}$ zurück.',
        maxPoints: 2,
        errorTag: 'Grundgleichung c = λ/T',
      },
      {
        id: 'ex-1-2',
        chapterId: 'kap-1-grundlagen',
        title: 'Elongation mit der Wellengleichung berechnen',
        difficulty: 2,
        kind: 'numeric',
        cognitiveType: 'understanding',
        isOriginal: false,
        source: {
          label: 'Eigene Übungsaufgabe nach Wellengleichung.jpeg',
          kind: 'eigene_uebung',
        },
        prompt:
          'Eine harmonische Seilwelle hat $A_0 = 4{,}0\\,\\text{cm}$, $\\lambda = 0{,}80\\,\\text{m}$ und $T = 2{,}0\\,\\text{s}$. Berechne die Auslenkung $A(x,t)$ eines Punktes in der Entfernung $x = 1{,}0\\,\\text{m}$ zur Zeit $t = 3{,}0\\,\\text{s}$ (in $\\text{cm}$).',
        given: ['A_0 = 4{,}0\\,\\text{cm}', '\\lambda = 0{,}80\\,\\text{m}', 'T = 2{,}0\\,\\text{s}', 'x = 1{,}0\\,\\text{m}', 't = 3{,}0\\,\\text{s}'],
        sought: ['A(1{,}0\\,\\text{m},\\, 3{,}0\\,\\text{s}) \\text{ in cm}'],
        expectedValue: 4.0,
        tolerancePercent: 2,
        unit: 'cm',
        hints: [
          'Prüfe zuerst, ob die Welle den Ort $x$ bereits erreicht hat: $c = \\lambda/T = 0{,}40\\,\\text{m/s} \\Rightarrow c \\cdot t = 1{,}2\\,\\text{m} > 1{,}0\\,\\text{m}$ (ja!).',
          'Berechne den Klammerausdruck $\\frac{t}{T} - \\frac{x}{\\lambda} = \\frac{3{,}0}{2{,}0} - \\frac{1{,}0}{0{,}80} = 1{,}5 - 1{,}25 = 0{,}25$.',
          'Mit $2\\pi \\cdot 0{,}25 = \\frac{\\pi}{2}$ folgt $\\sin(\\pi/2) = 1$.',
        ],
        solutionSteps: [
          'Laufzeitcheck: $c = \\frac{0{,}80\\,\\text{m}}{2{,}0\\,\\text{s}} = 0{,}40\\,\\text{m/s}$, zurückgelegte Strecke $s = c\\cdot t = 1{,}2\\,\\text{m} \\ge 1{,}0\\,\\text{m}$.',
          'Einsetzen in $A(x,t) = A_0 \\cdot \\sin\\left[2\\pi\\left(\\frac{t}{T} - \\frac{x}{\\lambda}\\right)\\right]$:',
          '$A = 4{,}0\\,\\text{cm} \\cdot \\sin\\left[2\\pi(1{,}5 - 1{,}25)\\right] = 4{,}0\\,\\text{cm} \\cdot \\sin\\left(\\frac{\\pi}{2}\\right) = 4{,}0\\,\\text{cm}$.',
        ],
        explanationWhy:
          'Die Phasendifferenz beträgt genau eine Viertelperiode ($0{,}25$), weshalb der Sinus sein Maximum $+1$ erreicht.',
        maxPoints: 4,
        errorTag: 'Wellengleichung / Bogenmaß (RAD)',
      },
      {
        id: 'ex-1-3',
        chapterId: 'kap-1-grundlagen',
        title: 'LK-Transfer: Vorzeichen & Ausbreitungsrichtung',
        difficulty: 3,
        kind: 'choice',
        cognitiveType: 'understanding',
        isOriginal: false,
        source: {
          label: 'Eigene LK-Verständnisaufgabe',
          kind: 'eigene_uebung',
        },
        prompt:
          'Eine Welle wird beschrieben durch $A(x,t) = A_0 \\cdot \\sin\\left[2\\pi\\left(\\frac{t}{T} - \\frac{x}{\\lambda}\\right)\\right]$. Wohin bewegt sich ein Wellenberg, wenn die Zeit $t$ zunimmt, und warum?',
        options: [
          'Nach links ($-x$-Richtung), weil vor dem $x$-Term ein Minuszeichen steht.',
          'Nach rechts ($+x$-Richtung), weil für eine konstante Phase ($\\frac{t}{T} - \\frac{x}{\\lambda} = \\text{konst.}$) mit steigendem $t$ auch $x$ größer werden muss.',
          'Gar nicht – es handelt sich um eine stehende Welle.',
          'Abwechselnd nach links und rechts, weil der Sinus periodisch ist.',
        ],
        correctOptionIndex: 1,
        hints: [
          'Ein Wellenberg bleibt dort, wo das Argument des Sinus konstant bleibt (z. B. $\\frac{t}{T} - \\frac{x}{\\lambda} = 0{,}25$).',
          'Wenn $t$ wächst, muss $x$ ebenfalls wachsen, damit die Differenz gleich bleibt!',
        ],
        solutionSteps: [
          'Bedingung für konstante Phase (z. B. Wellenberg): $\\frac{t}{T} - \\frac{x}{\\lambda} = \\text{konst.}$',
          'Auflösen nach $x$: $x(t) = \\frac{\\lambda}{T} \\cdot t - \\text{konst.} = c \\cdot t - \\text{konst.}$',
          'Da $c > 0$, wandert der Wellenberg mit steigendem $t$ in $+x$-Richtung (nach rechts).',
        ],
        explanationWhy:
          'Das Minuszeichen vor $\\frac{x}{\\lambda}$ spiegelt die Laufzeitverzögerung $\\Delta t = x/c$ wider: Weiter rechts liegende Oszillatoren schwingen zeitlich später.',
        maxPoints: 3,
        errorTag: 'Phasenverständnis der Wellengleichung',
      },
    ],
  },

  {
    id: 'kap-2-ausbreitung',
    number: '02',
    shortTitle: 'Huygens, Reflexion, Brechung & Dispersion',
    title: 'Ausbreitung von Wellen: Huygens, Reflexion, Brechung & Dispersion',
    subtitle: 'Wellenwanne, geometrische Herleitung nach Huygens, Snellius & Prisma',
    relevance: 'sehr_hoch',
    relevanceNote: 'Zentral in den Tafelbildern 10.11., 11.11. und 24.11.2026 sowie verknüpft mit Abi 2011 B2.',
    curricularTag: 'Q2.3 + Q3.1 · KCGO Regulär + LK',
    estimatedMinutes: 55,
    simulationIds: ['refraction-huygens'],
    learningGoals: {
      canDo: [
        'Das Huygens’sche Prinzip formulieren und damit Beugung, Reflexionsgesetz und Brechungsgesetz geometrisch herleiten.',
        'Das Brechungsgesetz $\\frac{\\sin\\alpha}{\\sin\\beta} = \\frac{c_1}{c_2} = \\frac{n_2}{n_1} = n$ sowie den Grenzwinkel der Totalreflexion $\\sin\\alpha_g = \\frac{n_2}{n_1}$ anwenden.',
        'Erklären, warum beim Medienübergang $c$ und $\\lambda$ sich ändern, die Frequenz $f$ aber konstant bleibt.',
        'Dispersion am Prisma (blau stärker gebrochen als rot) erklären und klar vom Gitterspektrum abgrenzen.',
      ],
      prerequisites: [
        'Grundgleichung $c = \\lambda \\cdot f$ (Kapitel 01)',
        'Sinus im rechtwinkligen Dreieck und Umkehrfunktion $\\sin^{-1}$ (Taschenrechner auf DEG!)',
      ],
      examImportance:
        'Sehr hoch: Das Brechungsgesetz und die Wellenlängenänderung im Medium ($\\lambda_M = \\lambda_L / n$) sind nicht nur eigenes Thema, sondern auch der Schlüssel für Interferenz in Flüssigkeiten (Hessen-Abi 2011 B2 Nr. 3.1/3.2) und dünne Schichten.',
    },
    intuitiveIntro: {
      everydayExample:
        'Stell dir ein Auto vor, das schräg von trockenem Asphalt auf tiefen Sand fährt: Das rechte Vorderrad erreicht den Sand zuerst und wird abgebremst, während das linke Rad auf dem Asphalt noch schnell weiterrollt – dadurch dreht sich die Fahrtrichtung automatisch zum Lot hin!',
      physicalProblem:
        'Wie lässt sich diese Richtungsänderung (Brechung) – und ebenso die Reflexion und Beugung in den Schattenraum – aus einem einzigen Wellenmodell erklären?',
      whyRelevant:
        'Mit dem Huygens’schen Prinzip erklären wir nicht nur Wasserwellen und Glasprismen, sondern auch Glasfaserkabel (Totalreflexion) und warum Licht in Glycerin kleinere Interferenzabstände erzeugt.',
      source: {
        label: 'Reflexion und Brechung.jpeg & Brechungsgesetz.jpeg',
        file: 'Wellen/Reflexion und Brechung.jpeg',
        kind: 'unterricht',
      },
    },
    theory: [
      {
        heading: '1. Das Huygens’sche Prinzip & Beugung',
        level: 'grundlagen',
        paragraphs: [
          '**Huygens’sches Prinzip:** Jeder Punkt einer Welle lässt sich als Ausgangspunkt einer kreis- bzw. kugelförmigen **Elementarwelle** betrachten. Die neue **Wellenfront** entsteht durch Überlagerung der Elementarwellen als deren **Einhüllende**.',
          '**Beugung** ist die Ablenkung einer Welle an einer Öffnung oder einem Hindernis in den geometrischen Schattenraum (nicht durch Reflexion, Brechung oder Streuung verursacht). Sie ist nur merklich, wenn die Öffnungs- bzw. Hindernisgröße in der **Größenordnung der Wellenlänge $\\lambda$** liegt.',
        ],
        callout: {
          type: 'merksatz',
          title: 'Wellenbeweis für Licht (Tafelbild 04.12.2026)',
          content:
            'Beugung lässt sich **nur** mit dem Modell der Huygens’schen Elementarwellen erklären und ist deshalb ein direkter **Beweis für die Wellennatur des Lichts**.',
        },
        source: {
          label: 'Huygensches Prinzip.jpeg & Tafelbild 04.12.2026',
          file: 'Wellen/Tafelbilder/04_12_2026.jpeg',
          kind: 'unterricht',
        },
      },
      {
        heading: '2. Herleitung von Reflexion und Brechung nach Huygens (LK)',
        level: 'lk',
        paragraphs: [
          'Trifft eine ebene Wellenfront $\\overline{AB}$ schräg unter dem Winkel $\\alpha$ (zum Lot!) auf eine Grenzfläche, erreicht Randstrahl 1 den Punkt $A$ früher als Randstrahl 3 den Punkt $D$. Während Randstrahl 3 noch die Strecke $a = \\overline{BD} = c_1 \\cdot t_1$ zurücklegt, breitet sich von $A$ bereits eine Elementarwelle mit Radius $d = c_2 \\cdot t_1$ aus.',
        ],
        bulletPoints: [
          '**Reflexion:** Bleibt im selben Medium ($c_2 = c_1 \\Rightarrow d = a$). Die beiden rechtwinkligen Dreiecke $ADB$ und $ADE$ sind kongruent $\\Rightarrow \\alpha = \\beta$ (**Einfallswinkel = Ausfallswinkel**).',
          '**Brechung:** In Medium 2 gilt eine andere Geschwindigkeit $c_2 \\neq c_1$. Aus $\\sin\\alpha = \\frac{a}{\\overline{AD}}$ und $\\sin\\beta = \\frac{d}{\\overline{AD}}$ folgt durch Division: $$\\frac{\\sin\\alpha}{\\sin\\beta} = \\frac{a}{d} = \\frac{c_1}{c_2} = \\frac{n_2}{n_1} = n$$',
          '**Frequenz bleibt konstant!** Da die Welle an der Grenzfläche im selben Takt weiterschwingt, gilt $f_1 = f_2 = f$. Mit $c = \\lambda \\cdot f$ folgt unmittelbar: $$\\frac{\\lambda_1}{\\lambda_2} = \\frac{c_1}{c_2} = \\frac{n_2}{n_1} \\;\\Rightarrow\\; \\lambda_M = \\frac{\\lambda_L}{n}$$',
        ],
        source: {
          label: 'Berechnung mit Huygens.jpeg & Tafelbild 10.11.2026',
          file: 'Wellen/Berechnung mit Huygens.jpeg',
          kind: 'unterricht',
        },
      },
      {
        heading: '3. Totalreflexion & Dispersion am Prisma',
        level: 'vertiefung',
        paragraphs: [
          '**Optisch dichter $\\to$ dünner ($n_1 > n_2$):** Der Strahl wird **vom Lot weg** gebrochen. Überschreitet $\\alpha$ den **Grenzwinkel $\\alpha_g$** (bei dem $\\beta = 90^\\circ$ wäre), tritt kein Licht mehr aus – es erfolgt **Totalreflexion** ($\\sin\\alpha_g = \\frac{n_2}{n_1}$).',
          '**Dispersion (Tafelbild 24.11.2026):** Die Ausbreitungsgeschwindigkeit in Glas hängt leicht von der Wellenlänge ab. Bei der Lichtbrechung am Prisma wird **kurzwelliges (blaues/violettes) Licht stärker gebrochen** als langwelliges (rotes) Licht. Es entsteht ein kontinuierliches Spektralband.',
        ],
        callout: {
          type: 'achtung',
          title: 'Nicht verwechseln: Prisma vs. Gitter!',
          content:
            'Am **Prisma** (Brechung/Dispersion) wird **Blau stärker abgelenkt** als Rot. Am **optischen Gitter** (Beugung/Interferenz) wird **Rot stärker abgelenkt** als Blau (weil $\\sin\\alpha = \\frac{k\\lambda}{g}$ proportional zu $\\lambda$ ist)!',
        },
        source: {
          label: 'Brechungsgesetz.jpeg & Tafelbild 24.11.2026',
          file: 'Wellen/Tafelbilder/24_11_2026.jpeg',
          kind: 'unterricht',
        },
      },
    ],
    formulas: [
      {
        id: 'f-snellius',
        title: 'Brechungsgesetz von Snellius',
        tex: '\\frac{\\sin\\alpha}{\\sin\\beta} = \\frac{c_1}{c_2} = \\frac{n_2}{n_1} = n',
        variables: [
          { symbol: '\\alpha', meaning: 'Einfallswinkel (zum Lot gemessen!)', unit: '^\\circ' },
          { symbol: '\\beta', meaning: 'Brechungswinkel (zum Lot gemessen!)', unit: '^\\circ' },
          { symbol: 'c_1, c_2', meaning: 'Ausbreitungsgeschwindigkeiten in Medium 1 bzw. 2', unit: '\\text{m/s}' },
          { symbol: 'n_1, n_2', meaning: 'Absolute Brechzahlen (Luft ≈ 1)', unit: '1' },
        ],
        rearrangements: [
          '\\sin\\beta = \\frac{n_1}{n_2}\\sin\\alpha',
          '\\beta = \\sin^{-1}\\!\\left(\\frac{n_1}{n_2}\\sin\\alpha\\right)',
          'n_{12} = \\frac{n_2}{n_1}',
        ],
        validity: 'Winkel stets zum Einfallslot messen! Taschenrechner auf DEG.',
        inIQB: true,
        example: {
          given: '\\alpha = 30^\\circ,\\; n_1 = 1{,}00\\,(\\text{Luft}),\\; n_2 = 1{,}33\\,(\\text{Wasser})',
          calculation: '\\beta = \\sin^{-1}\\!\\left(\\frac{\\sin 30^\\circ}{1{,}33}\\right) = 22{,}08^\\circ \\Rightarrow \\text{Knickwinkel} = 30^\\circ - 22{,}08^\\circ',
          result: '\\beta = 22{,}08^\\circ \\;(\\text{Ablenkung um } 7{,}92^\\circ)',
        },
        commonMistakes: [
          'Winkel zur Grenzfläche statt zum Lot gemessen.',
          'Zähler und Nenner bei $n_2 / n_1$ verwechselt (Merke: $n_1 \\sin\\alpha = n_2 \\sin\\beta$!).',
          'Bei der Frage nach dem „Knickwinkel“ (Aufgabe A2) vergessen, $\\alpha - \\beta$ zu subtrahieren.',
        ],
        source: {
          label: 'Tafelbild 10.11.2026 & 11.11.2026',
          file: 'Wellen/Tafelbilder/10_11_2026.jpeg',
          kind: 'unterricht',
        },
      },
      {
        id: 'f-totalreflexion',
        title: 'Grenzwinkel der Totalreflexion',
        tex: '\\sin\\alpha_g = \\frac{n_2}{n_1}',
        variables: [
          { symbol: '\\alpha_g', meaning: 'Grenzwinkel der Totalreflexion', unit: '^\\circ' },
          { symbol: 'n_1', meaning: 'Brechzahl des optisch dichteren Mediums', unit: '1' },
          { symbol: 'n_2', meaning: 'Brechzahl des optisch dünneren Mediums', unit: '1' },
        ],
        rearrangements: ['\\alpha_g = \\sin^{-1}\\!\\left(\\frac{n_2}{n_1}\\right)'],
        validity: 'Nur beim Übergang vom optisch dichteren ins dünnere Medium ($n_1 > n_2$)!',
        inIQB: true,
        example: {
          given: 'n_1 = 2{,}42\\,(\\text{Diamant}),\\; n_2 = 1{,}00\\,(\\text{Luft})',
          calculation: '\\alpha_g = \\sin^{-1}\\!\\left(\\frac{1{,}00}{2{,}42}\\right)',
          result: '\\alpha_g \\approx 24{,}4^\\circ',
        },
        commonMistakes: [
          'Versuch, Totalreflexion beim Übergang Luft → Wasser zu berechnen ($\\sin\\alpha_g > 1$ unmöglich!).',
        ],
        source: {
          label: 'Brechungsgesetz.jpeg',
          file: 'Wellen/Brechungsgesetz.jpeg',
          kind: 'unterricht',
        },
      },
    ],
    examKnowledge: {
      definitions: [
        {
          term: 'Huygens’sches Prinzip',
          definition: 'Jeder Punkt einer Welle ist Ausgangspunkt einer Elementarwelle. Wellenfronten sind die Einhüllenden dieser Elementarwellen.',
          source: { label: 'Huygensches Prinzip.jpeg', file: 'Wellen/Huygensches Prinzip.jpeg', kind: 'unterricht' },
        },
        {
          term: 'Beugung',
          definition: 'Ablenkung einer Welle an einem Hindernis/einer Öffnung, die nicht durch Reflexion, Brechung oder Streuung verursacht wird; merklich bei Öffnungsgröße $\\approx \\lambda$.',
          source: { label: 'Tafelbild 04.12.2026', file: 'Wellen/Tafelbilder/04_12_2026.jpeg', kind: 'unterricht' },
        },
      ],
      operators: [
        { operator: 'Herleiten (Huygens)', expectation: 'Saubere Skizze mit einfallender/gebrochener Wellenfront, Strecken $a=c_1 t$ und $d=c_2 t$, rechtwinklige Dreiecke mit gemeinsamer Hypotenuse $\\overline{AD}$.' },
        { operator: 'Erklären', expectation: 'Ursache ($c_2 < c_1$, $f$ konstant) $\\to$ kleinere Wellenlänge $\\lambda_2$ $\\to$ Brechung zum Lot.' },
      ],
      typicalTasks: [
        'Brechungsgesetz mithilfe des Huygens’schen Prinzips herleiten (AB Nr. 5b).',
        'Knickwinkel oder Grenzwinkel der Totalreflexion (Taucher, Diamant, Plexiglas) berechnen.',
        'Unterschied zwischen Prismenspektrum und Gitterspektrum begründen.',
      ],
      commonErrors: [
        'Verwechslung der Farbreihenfolge am Prisma vs. am Gitter.',
        'Behauptung, die Frequenz ändere sich im dichteren Medium (FALSCH: Frequenz bleibt konstant, Wellenlänge wird kleiner!).',
      ],
      lkExpectation:
        'Die vollständige geometrische Herleitung des Brechungsgesetzes nach Huygens (inkl. sauberer Beschriftung von Lot, $\\alpha$, $\\beta$, $a$, $d$) ist klassischer LK-Stoff.',
    },
    exercises: [
      {
        id: 'ex-2-1',
        chapterId: 'kap-2-ausbreitung',
        title: 'Hausaufgabe 10.11.: Brechung Luft → Plexiglas',
        difficulty: 1,
        kind: 'numeric',
        cognitiveType: 'knowledge',
        isOriginal: true,
        source: {
          label: 'Tafelbild 10.11.2026 (HA) & Brechungsgesetz.jpeg',
          file: 'Wellen/Tafelbilder/10_11_2026.jpeg',
          kind: 'unterricht',
        },
        prompt:
          'Ein Lichtstrahl fällt unter $\\alpha = 30^\\circ$ aus Luft ($n_1 = 1{,}00$) auf Plexiglas ($n_2 = 1{,}50$). Berechne den Brechungswinkel $\\beta$ in Grad (auf 1 Nachkommastelle).',
        given: ['\\alpha = 30^\\circ', 'n_1 = 1{,}00', 'n_2 = 1{,}50'],
        sought: ['\\beta \\text{ in } ^\\circ'],
        expectedValue: 19.5,
        tolerancePercent: 2,
        unit: '°',
        hints: [
          'Stelle $\\frac{\\sin\\alpha}{\\sin\\beta} = \\frac{n_2}{n_1}$ nach $\\sin\\beta$ um.',
          '$\\sin\\beta = \\frac{\\sin 30^\\circ}{1{,}50} = \\frac{0{,}5}{1{,}5} = \\frac{1}{3}$.',
        ],
        solutionSteps: [
          '$\\sin\\beta = \\frac{\\sin 30^\\circ}{1{,}50} = 0{,}3333$',
          '$\\beta = \\sin^{-1}(0{,}3333) \\approx 19{,}47^\\circ \\approx 19{,}5^\\circ$',
        ],
        explanationWhy:
          'Plexiglas ($n=1{,}50$) ist optisch dichter als Wasser ($n=1{,}33$), daher wird der Strahl noch stärker zum Lot gebrochen ($19{,}5^\\circ < 22{,}1^\\circ$).',
        maxPoints: 2,
        errorTag: 'Brechungsgesetz Snellius',
      },
      {
        id: 'ex-2-2',
        chapterId: 'kap-2-ausbreitung',
        title: 'Grenzwinkel der Totalreflexion für Diamant (Cornelsen A3)',
        difficulty: 2,
        kind: 'numeric',
        cognitiveType: 'knowledge',
        isOriginal: true,
        source: {
          label: 'Aufgabe Brechungsgesetz.jpeg (A3)',
          file: 'Wellen/Aufgabe Brechungsgesetz.jpeg',
          kind: 'unterricht',
        },
        prompt:
          'Berechne den Grenzwinkel $\\alpha_g$ für Totalreflexion beim Übergang von Diamant ($n_1 = 2{,}42$) in Luft ($n_2 = 1{,}00$) in Grad.',
        given: ['n_1 = 2{,}42', 'n_2 = 1{,}00'],
        sought: ['\\alpha_g \\text{ in } ^\\circ'],
        expectedValue: 24.4,
        tolerancePercent: 2,
        unit: '°',
        hints: [
          'Bei Totalreflexion gilt $\\beta = 90^\\circ$, also $\\sin\\alpha_g = \\frac{n_2}{n_1}$.',
          'Rechne $\\sin^{-1}(1 / 2{,}42)$ im DEG-Modus.',
        ],
        solutionSteps: [
          '$\\sin\\alpha_g = \\frac{1{,}00}{2{,}42} \\approx 0{,}4132$',
          '$\\alpha_g = \\sin^{-1}(0{,}4132) \\approx 24{,}4^\\circ$',
        ],
        explanationWhy:
          'Weil der Grenzwinkel extrem klein ist, wird fast jedes im Diamanten schräg auftreffende Lichtbündel mehrfach totalreflektiert – daher das typische Funkeln.',
        maxPoints: 3,
        errorTag: 'Totalreflexion Grenzwinkel',
      },
      {
        id: 'ex-2-3',
        chapterId: 'kap-2-ausbreitung',
        title: 'LK-Transfer: Eisschicht auf Wasser (Cornelsen A7)',
        difficulty: 3,
        kind: 'choice',
        cognitiveType: 'understanding',
        isOriginal: true,
        source: {
          label: 'Aufgabe Brechungsgesetz.jpeg (A7)',
          file: 'Wellen/Aufgabe Brechungsgesetz.jpeg',
          kind: 'unterricht',
        },
        prompt:
          'Ein Lichtstrahl trifft unter $\\alpha = 40^\\circ$ aus Luft einmal direkt auf Wasser ($n=1{,}33$) und einmal auf Wasser, das von einer planparallelen dünnen Eisschicht ($n=1{,}31$) bedeckt ist. Wie ändert sich der Brechungswinkel im Wasser?',
        options: [
          'Er wird kleiner, weil das Licht zweimal zum Lot gebrochen wird.',
          'Er wird größer, weil Eis eine kleinere Brechzahl als Wasser hat.',
          'Er bleibt exakt gleich! Durch die planparallelen Grenzflächen kürzt sich $n_{\\text{Eis}}$ heraus.',
          'Es tritt an der Grenzfläche Eis–Wasser Totalreflexion auf.',
        ],
        correctOptionIndex: 2,
        hints: [
          'Schreibe beide Brechungsgesetze hintereinander: $n_{\\text{Luft}}\\sin\\alpha = n_{\\text{Eis}}\\sin\\beta_1$ und $n_{\\text{Eis}}\\sin\\beta_1 = n_{\\text{Wasser}}\\sin\\beta_2$.',
        ],
        solutionSteps: [
          '1. Grenzfläche Luft → Eis: $n_{\\text{Luft}} \\cdot \\sin\\alpha = n_{\\text{Eis}} \\cdot \\sin\\beta_1$',
          '2. Grenzfläche Eis → Wasser (Wechselwinkel!): $n_{\\text{Eis}} \\cdot \\sin\\beta_1 = n_{\\text{Wasser}} \\cdot \\sin\\beta_2$',
          'Gleichsetzen liefert $n_{\\text{Luft}} \\cdot \\sin\\alpha = n_{\\text{Wasser}} \\cdot \\sin\\beta_2 \\Rightarrow \\beta_2 \\approx 28{,}9^\\circ$ – unabhängig von der Eisschicht! (Lediglich ein kleiner Parallelversatz entsteht.)',
        ],
        explanationWhy:
          'Bei planparallelen Schichten hebt sich der mittlere Brechungsindex exakt heraus, sodass der Endwinkel im Wasser identisch bleibt.',
        maxPoints: 4,
        errorTag: 'Mehrfachbrechung / Snellius-Kettenregel',
      },
    ],
  },

  {
    id: 'kap-3-interferenz-akustik',
    number: '03',
    shortTitle: 'Superposition & Akustische Interferenz',
    title: 'Superposition & Interferenz ohne Näherung (Akustik)',
    subtitle: 'Gangunterschied Δs, konstruktive/destruktive Überlagerung & Pythagoras-Rechnung',
    relevance: 'sehr_hoch',
    relevanceNote: 'Explizit auf Zusammenfassungs-Tafelbild 04.12.2026 („ohne Näherung, z. B. Schall“) und Rechnung 14.11.2026.',
    curricularTag: 'Q2.3 · KCGO Regulär + LK',
    estimatedMinutes: 45,
    simulationIds: ['superposition'],
    learningGoals: {
      canDo: [
        'Das Superpositionsprinzip, den Begriff Interferenz und den Gangunterschied $\\Delta s$ präzise definieren.',
        'Die Bedingungen für konstruktive ($\\Delta s = k\\cdot\\lambda$) und destruktive Interferenz ($\\Delta s = (k+\\frac{1}{2})\\cdot\\lambda$) sicher anwenden.',
        'Bei großen Wellenlängen (Schall) den Gangunterschied **ohne Fernfeldnäherung** exakt per Satz des Pythagoras berechnen ($\\Delta s = \\overline{S_2 E} - \\overline{S_1 E}$).',
        'Bei zwei Lautsprechern bestimmen, bei welchen Frequenzen an einem Punkt $Q$ ein Maximum oder Minimum auftritt.',
      ],
      prerequisites: [
        'Grundgleichung $c = \\lambda \\cdot f$ mit $c_{\\text{Schall}} \\approx 340\\,\\text{m/s}$',
        'Satz des Pythagoras und Lösen einfacher Wurzelgleichungen',
      ],
      examImportance:
        'Sehr hoch: Auf dem Tafelbild vom 04.12.2026 unterscheidet deine Lehrkraft ausdrücklich zwischen „ohne Näherung, z. B. Schall“ und „mit Näherung, oft Licht“. Eine Lautsprecher-Aufgabe ist daher ein sehr wahrscheinlicher Klausurbaustein.',
    },
    intuitiveIntro: {
      everydayExample:
        'Wenn zwei Lautsprecher denselben Sinuston (z. B. 400 Hz) abspielen und du langsam quer vor ihnen entlangläufst, hörst du abwechselnd laute Stellen und fast völlige Stille – obwohl beide Boxen unverändert laut spielen!',
      physicalProblem:
        'Warum können zwei gleich laute Schallquellen zusammen plötzlich Stille erzeugen? Und warum darf man bei Lautsprechern im Klassenraum **nicht** die einfache Gitterformel $\\sin\\alpha = \\frac{k\\lambda}{g}$ verwenden?',
      whyRelevant:
        'Weil Schallwellenlängen (ca. $0{,}5\\text{–}2\\,\\text{m}$) genauso groß sind wie der Abstand zwischen den Lautsprechern und dem Hörer, verlaufen die Schallstrahlen **nicht parallel**. Deshalb braucht man die exakte Weglängendifferenz.',
      source: {
        label: 'Akustische Inteferenz.jpeg & Akustische Interferenz Präsentation.pdf',
        file: 'Wellen/Akustische Inteferenz.jpeg',
        kind: 'unterricht',
      },
    },
    theory: [
      {
        heading: '1. Superpositionsprinzip & Interferenz',
        level: 'grundlagen',
        paragraphs: [
          'Treffen zwei Wellen an einem Ort zusammen, durchdringen sie sich **ungestört** (Frequenz und Geschwindigkeit bleiben unverändert). Die resultierende Auslenkung ist in jedem Moment die **Summe** der einzelnen Auslenkungen (**Superpositionsprinzip**).',
          '**Interferenz** nennt man die Überlagerung zweier (oder mehrerer) Wellen **gleicher Frequenz und fester Phasenbeziehung (Kohärenz)**. Entscheidend dafür, ob sich die Wellen an einem Punkt verstärken oder auslöschen, ist der **Gangunterschied $\\Delta s$** (Weglängenunterschied beider Wellenzüge).',
        ],
        bulletPoints: [
          '**Konstruktive Interferenz (Maximum / laut):** Wellenberg trifft auf Wellenberg $\\Rightarrow \\Delta s = k \\cdot \\lambda$ mit $k = 0, 1, 2, \\dots$',
          '**Destruktive Interferenz (Minimum / leise):** Wellenberg trifft auf Wellental $\\Rightarrow \\Delta s = \\left(k + \\frac{1}{2}\\right) \\cdot \\lambda$ mit $k = 0, 1, 2, \\dots$',
        ],
        callout: {
          type: 'achtung',
          title: 'Wichtig: Steht NICHT explizit in der IQB-Formelsammlung!',
          content:
            'Die allgemeinen Bedingungen $\\Delta s = k\\cdot\\lambda$ und $\\Delta s = (k+\\frac{1}{2})\\cdot\\lambda$ musst du sicher auswendig kennen.',
        },
        source: {
          label: 'Überlagerung von Wellen.jpeg & Tafelbild 11.11.2026',
          file: 'Wellen/Überlagerung von Wellen.jpeg',
          kind: 'unterricht',
        },
      },
      {
        heading: '2. Berechnung ohne Näherung (Pythagoras & Hyperbel)',
        level: 'lk',
        paragraphs: [
          'Wenn der Abstand zum Empfänger $E$ **nicht** viel größer als der Quellenabstand ist (z. B. Lautsprecher im Raum), berechnet man die beiden Strecken $s_1 = \\overline{S_1 E}$ und $s_2 = \\overline{S_2 E}$ direkt über den **Satz des Pythagoras** und bildet die Differenz:',
          '$$\\Delta s = |\\overline{S_2 E} - \\overline{S_1 E}|$$',
          'In deiner Mitschrift vom 14.11.2026 (`Mechanische Wellen.pdf`) wurde sogar der umgekehrte Fall exakt durchgerechnet: Gegeben sind $\\Delta s = 0{,}78\\,\\text{m}$, Quellenabstand $1{,}0\\,\\text{m}$ und Beobachtungsabstand $3{,}0\\,\\text{m}$ $\\to$ durch zweimaliges Quadrieren der Wurzelgleichung erhält man die exakte Position $x \\approx \\pm 3{,}76\\,\\text{m}$.',
        ],
        callout: {
          type: 'zusammenhang',
          title: 'Exkurs: Tontechnik (Akustische Interferenz Präsentation.pdf)',
          content:
            'In der Präsentation wurden Kammfilter ($f = (2n-1)\\frac{c}{2\\Delta s}$), Schalldruckpegel ($L = 20\\lg(p/p_0)$) sowie Cardioid-/End-fire-Subwoofer gezeigt. Kläre mit deiner Lehrkraft, ob davon etwas klausurrelevant ist – die Basis ($\\Delta s = k\\lambda$ bzw. $(k+\\frac{1}{2})\\lambda$) ist es auf jeden Fall!',
        },
        source: {
          label: 'Mechanische Wellen.pdf (14.11.2026) & Tafelbild 04.12.2026',
          file: 'Wellen/Mechanische Wellen.pdf',
          kind: 'unterricht',
        },
      },
    ],
    formulas: [
      {
        id: 'f-gangunterschied',
        title: 'Exakter Gangunterschied & Interferenzbedingungen',
        tex: '\\Delta s = |\\overline{S_2 E} - \\overline{S_1 E}|',
        variables: [
          { symbol: '\\Delta s', meaning: 'Gangunterschied (Weglängendifferenz)', unit: '\\text{m}' },
          { symbol: '\\overline{S_1 E}, \\overline{S_2 E}', meaning: 'Abstände von Quelle 1 bzw. 2 zum Empfangspunkt E', unit: '\\text{m}' },
        ],
        rearrangements: [
          '\\text{Konstruktiv: } \\Delta s = k \\cdot \\lambda \\;\\Rightarrow\\; f_k = k \\cdot \\frac{c}{\\Delta s}',
          '\\text{Destruktiv: } \\Delta s = \\left(k + \\tfrac{1}{2}\\right) \\cdot \\lambda',
        ],
        validity: 'Gilt immer exakt (ohne Kleinwinkel- oder Fernfeldnäherung) für gleichphasig schwingende Quellen.',
        inIQB: false,
        example: {
          given: '\\overline{L_1 L_2} = 4{,}0\\,\\text{m},\\; \\overline{L_1 Q} = 3{,}0\\,\\text{m}\\; (\\text{rechter Winkel}),\\; c = 340\\,\\text{m/s}',
          calculation: 's_1 = 3{,}0\\,\\text{m},\\; s_2 = \\sqrt{3^2 + 4^2}\\,\\text{m} = 5{,}0\\,\\text{m} \\Rightarrow \\Delta s = 2{,}0\\,\\text{m} \\Rightarrow f_k = k \\cdot \\frac{340}{2{,}0}\\,\\text{Hz}',
          result: 'f_k = k \\cdot 170\\,\\text{Hz} \\;\\;(170\\,\\text{Hz},\\, 340\\,\\text{Hz},\\, 510\\,\\text{Hz},\\,\\dots)',
        },
        commonMistakes: [
          'Unzulässige Anwendung der Gitterformel $\\sin\\alpha = k\\lambda/g$ obwohl $E$ und $g$ fast gleich groß sind.',
          'Vergessen, dass auch alle ganzzahligen Vielfachen $k=1, 2, 3, \\dots$ ein Maximum ergeben.',
        ],
        source: {
          label: 'Akustische Inteferenz.jpeg & Tafelbild 04.12.2026',
          file: 'Wellen/Akustische Inteferenz.jpeg',
          kind: 'unterricht',
        },
      },
    ],
    examKnowledge: {
      definitions: [
        {
          term: 'Interferenz',
          definition: 'Überlagerung zweier Wellen mit gleicher Frequenz und Wellenlänge (feste Phasenbeziehung).',
          source: { label: 'Tafelbild 11.11.2026', file: 'Wellen/Tafelbilder/11_11_2026.jpeg', kind: 'unterricht' },
        },
        {
          term: 'Gangunterschied $\\Delta s$',
          definition: 'Der Weglängenunterschied zweier Wellenzüge von den Quellen bis zum Beobachtungspunkt.',
          source: { label: 'Tafelbild 11.11.2026', file: 'Wellen/Tafelbilder/11_11_2026.jpeg', kind: 'unterricht' },
        },
      ],
      operators: [
        { operator: 'Bestimmen / Berechnen (ohne Näherung)', expectation: 'Skizze mit rechtwinkligem Dreieck, Pythagoras für $s_1$ und $s_2$, $\\Delta s = |s_2 - s_1|$, dann Vergleich mit $k\\cdot\\lambda$ oder $(k+0{,}5)\\cdot\\lambda$.' },
      ],
      typicalTasks: [
        'Zwei Lautsprecher im Abstand $4\\,\\text{m}$, Punkt $Q$ im Abstand $3\\,\\text{m}$ unter $L_1$: Frequenzen für Maxima/Minima bestimmen (`Akustische Inteferenz.jpeg`).',
        'Überlagerung auf der Mittelsenkrechten begründen ($\\Delta s = 0 \\Rightarrow$ immer Maximum bei Gleichphasigkeit).',
      ],
      commonErrors: [
        'Bei gegenphasigen Lautsprechern (verpolt) vergessen, dass sich Maximum- und Minimumbedingung vertauschen!',
      ],
      lkExpectation:
        'Du musst selbstständig erkennen, wann die Fernfeldnäherung **nicht** gilt, und den exakten Pythagoras-Ansatz sauber aufstellen.',
    },
    exercises: [
      {
        id: 'ex-3-1',
        chapterId: 'kap-3-interferenz-akustik',
        title: 'Wellenlänge eines Tons (Originalaufgabe a)',
        difficulty: 1,
        kind: 'numeric',
        cognitiveType: 'knowledge',
        isOriginal: true,
        source: {
          label: 'Akustische Inteferenz.jpeg (a)',
          file: 'Wellen/Akustische Inteferenz.jpeg',
          kind: 'unterricht',
        },
        prompt:
          'Zwei Lautsprecher erzeugen einen Sinuston mit $f = 600\\,\\text{Hz}$ bei $c = 340\\,\\text{m/s}$. Wie groß ist die Wellenlänge $\\lambda$ in Metern (auf 2 Nachkommastellen)?',
        given: ['f = 600\\,\\text{Hz}', 'c = 340\\,\\text{m/s}'],
        sought: ['\\lambda \\text{ in m}'],
        expectedValue: 0.57,
        tolerancePercent: 2,
        unit: 'm',
        hints: ['Nutze $c = \\lambda \\cdot f \\Rightarrow \\lambda = \\frac{c}{f}$.'],
        solutionSteps: ['$\\lambda = \\frac{340\\,\\text{m/s}}{600\\,\\text{s}^{-1}} \\approx 0{,}567\\,\\text{m} \\approx 0{,}57\\,\\text{m}$'],
        explanationWhy: 'Bei $600\\,\\text{Hz}$ ist die Schallwellenlänge etwas größer als ein halber Meter.',
        maxPoints: 2,
        errorTag: 'Grundgleichung c = λ·f',
      },
      {
        id: 'ex-3-2',
        chapterId: 'kap-3-interferenz-akustik',
        title: 'Niedrigste Maximum-Frequenz im Punkt Q (Originalaufgabe c)',
        difficulty: 2,
        kind: 'numeric',
        cognitiveType: 'understanding',
        isOriginal: true,
        source: {
          label: 'Akustische Inteferenz.jpeg (c)',
          file: 'Wellen/Akustische Inteferenz.jpeg',
          kind: 'unterricht',
        },
        prompt:
          'Die gleichphasigen Lautsprecher $L_1$ und $L_2$ haben den Abstand $4{,}0\\,\\text{m}$. Ein Mikrofon steht im Punkt $Q$ exakt $3{,}0\\,\\text{m}$ senkrecht unter $L_1$ ($c = 340\\,\\text{m/s}$). Berechne die **kleinste positive Frequenz $f_1$** (in $\\text{Hz}$), bei der in $Q$ ein Intensitätsmaximum auftritt.',
        given: ['\\overline{L_1 L_2} = 4{,}0\\,\\text{m}', '\\overline{L_1 Q} = 3{,}0\\,\\text{m}', 'c = 340\\,\\text{m/s}'],
        sought: ['f_1 \\text{ in Hz}'],
        expectedValue: 170,
        tolerancePercent: 1,
        unit: 'Hz',
        hints: [
          'Berechne $\\overline{L_2 Q}$ mit dem Satz des Pythagoras: $\\sqrt{3^2 + 4^2} = 5{,}0\\,\\text{m}$.',
          'Der Gangunterschied ist $\\Delta s = 5{,}0\\,\\text{m} - 3{,}0\\,\\text{m} = 2{,}0\\,\\text{m}$.',
          'Für das 1. Maximum ($k=1$) gilt $\\Delta s = 1 \\cdot \\lambda = \\frac{c}{f_1}$.',
        ],
        solutionSteps: [
          '$s_1 = 3{,}0\\,\\text{m}$, $s_2 = \\sqrt{(3{,}0\\,\\text{m})^2 + (4{,}0\\,\\text{m})^2} = 5{,}0\\,\\text{m}$',
          '$\\Delta s = s_2 - s_1 = 2{,}0\\,\\text{m}$',
          'Maximum: $\\Delta s = k \\cdot \\lambda = k \\cdot \\frac{c}{f} \\Rightarrow f_k = k \\cdot \\frac{c}{\\Delta s} = k \\cdot \\frac{340\\,\\text{m/s}}{2{,}0\\,\\text{m}} = k \\cdot 170\\,\\text{Hz}$.',
          'Kleinste positive Frequenz ($k=1$): $f_1 = 170\\,\\text{Hz}$ (weitere Maxima bei $340\\,\\text{Hz}, 510\\,\\text{Hz}, \\dots$).',
        ],
        explanationWhy:
          'Wenn $\\lambda = 2{,}0\\,\\text{m}$, passt genau eine volle Wellenlänge in den Umweg von $2{,}0\\,\\text{m}$ – beide Schallwellen treffen in Phase aufeinander.',
        maxPoints: 4,
        errorTag: 'Pythagoras-Gangunterschied ohne Näherung',
      },
      {
        id: 'ex-3-3',
        chapterId: 'kap-3-interferenz-akustik',
        title: 'LK-Transfer: Gegenphasige Lautsprecher auf der Mittelsenkrechten',
        difficulty: 3,
        kind: 'choice',
        cognitiveType: 'understanding',
        isOriginal: false,
        source: {
          label: 'Eigene LK-Transferaufgabe (vgl. Akustische Inteferenz.jpeg b)',
          kind: 'eigene_uebung',
        },
        prompt:
          'Angenommen, einer der beiden Lautsprecher wird verpolt, sodass $L_1$ und $L_2$ exakt **gegenphasig** schwingen. Was beobachtet man nun in allen Punkten $P$ auf der Mittelsenkrechten?',
        options: [
          'Weiterhin ein Maximum, weil $\\Delta s = 0$ ist.',
          'Überall ein Minimum (Auslöschung), weil zu $\\Delta s = 0$ noch der feste Phasenunterschied von $\\lambda/2$ (Gegenphase) hinzukommt.',
          'Abwechselnd Maxima und Minima je nach Abstand zu den Lautsprechern.',
          'Die doppelte Frequenz $2f$.',
        ],
        correctOptionIndex: 1,
        hints: ['Auf der Mittelsenkrechten sind beide Wege gleich lang ($s_1 = s_2 \\Rightarrow \\Delta s = 0$). Was passiert, wenn die Quellen genau entgegengesetzt schwingen?'],
        solutionSteps: [
          'Auf der Mittelsenkrechten gilt $\\Delta s = 0$.',
          'Da die Quellen gegenphasig schwingen (Phasenverschiebung $\\pi \\mathrel{\\widehat{=}} \\lambda/2$), treffen stets Überdruck und Unterdruck gleichzeitig ein $\\Rightarrow$ destruktive Interferenz für alle Frequenzen!',
        ],
        explanationWhy:
          'Die Bedingung $\\Delta s = k\\lambda$ für Maxima gilt nur bei **gleichphasigen** Quellen – bei Gegenphase kehren sich Maximum- und Minimumbedingung um.',
        maxPoints: 3,
        errorTag: 'Gleichphasige vs. gegenphasige Quellen',
      },
    ],
  },
];
