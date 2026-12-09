import type { OriginalTaskItem } from '../types/learning';

export const ORIGINAL_TASKS: OriginalTaskItem[] = [
  {
    id: 'orig-abi-2011',
    moduleId: 'kap-4-gitter',
    moduleLabel: 'Kapitel 04 & 05 · Gitter & Dünne Schichten',
    title: 'Landesabitur Physik 2011 (Hessen) LK – Aufgabe B2: Interferenzen am Doppelspalt und Gitter',
    originLabel: 'Original-Abituraufgabe Hessen LK 2011 (40 BE)',
    taskFiles: [
      { label: 'Abiaufgabe.jpeg (S. 1)', file: 'Wellen/Abiaufgabe.jpeg' },
      { label: 'Abiaufgabe Seite 2.jpeg (S. 2 + Material 1–3)', file: 'Wellen/Abiaufgabe Seite 2.jpeg' },
      { label: 'Tipps und Hinweise.jpeg', file: 'Wellen/Tipps und Hinweise.jpeg' },
    ],
    solutionFiles: [
      { label: 'Lösung nr.1,2.jpeg', file: 'Wellen/Lösung nr.1,2.jpeg' },
      { label: 'Lösung Nr.3.jpeg', file: 'Wellen/Lösung Nr.3.jpeg' },
    ],
    status: 'komplett',
    level: 'LK-Abitur',
    relevance: 'Höchste Relevanz',
    promptBlocks: [
      {
        label: 'Teilaufgabe 1',
        points: '8 BE',
        text: 'Monochromatisches Licht der Wellenlänge $\\lambda$ trifft senkrecht auf einen Doppelspalt (Abstand $d$, Schirmabstand $e$). Skizzieren Sie den Versuchsaufbau und beschreiben Sie die Funktion der Bauteile: Abbildungslinse, Doppelspalt, Filter, Kohärenzspalt, Kondensor, Lampe, Schirm.',
      },
      {
        label: 'Teilaufgabe 2',
        points: '10 BE',
        text: 'Mit Rotfilter ($\\lambda = 750\\,\\text{nm}$) entsteht das Muster in Material 1 (Maßstab $50\\,\\text{mm}$). Mit Gelbfilter beträgt der Abstand der beiden fünften Helligkeitsmaxima $a_g = 36{,}6\\,\\text{mm}$. Berechnen Sie $\\lambda_{\\text{gelb}}$ (Kleinwinkelnäherung zulässig).',
      },
      {
        label: 'Teilaufgabe 3.1',
        points: '9 BE',
        text: 'Quader aus Plexiglas ($\\ell = 0{,}1\\,\\text{m}$), vorne optisches Gitter mit $570$ Einzelspalten pro $1\\,\\text{mm}$, HeNe-Laser ($\\lambda = 632{,}8\\,\\text{nm}$). Erklären Sie, welche Eigenschaften der Lichtwellen sich beim Übergang von Luft ($n_1=1$) in eine Flüssigkeit ($n_2>1$) ändern, wie sich der Abstand der 1. Maxima ändert und wie sich ein Gitter mit kleinerem Spaltabstand auswirkt.',
      },
      {
        label: 'Teilaufgabe 3.2',
        points: '7 BE',
        text: 'In Luft: gegenseitiger Abstand der beiden 1. Maxima $a = 7{,}2\\,\\text{cm}$; in Glyzerin: $a^* = 4{,}9\\,\\text{cm}$. Berechnen Sie den Brechungsindex $n$ von Glyzerin.',
      },
      {
        label: 'Teilaufgabe 3.3',
        points: '6 BE',
        text: 'Etwa $40\\,\\%$ des Laserlichts werden an der Quader-Oberfläche hinter dem Gitter reflektiert. Zur Ausschaltung wird ein Material mit $n_M = 1{,}2$ aufgebracht. Begründen Sie die Wirkung und ermitteln Sie die erforderliche Schichtdicke.',
      },
    ],
    notes:
      'In der gedruckten Musterlösung (`Lösung Nr.3.jpeg`) wird bei 3.3 nur allgemein „ein Viertel der Wellenlänge“ angegeben; der konkrete Zahlenwert in der Beschichtung lautet $d = \\frac{632{,}8\\,\\text{nm}}{4 \\cdot 1{,}2} \\approx 131{,}8\\,\\text{nm}$.',
    workedSolution: [
      '**1:** Reihenfolge: Lampe → Kondensor → Filter → Kohärenzspalt → Abbildungslinse → Doppelspalt → Schirm.',
      '**2:** Aus Material 1: $b_{5,\\text{rot}} = 22{,}9\\,\\text{mm}$, $b_{5,\\text{gelb}} = 18{,}3\\,\\text{mm} \\Rightarrow \\lambda_{\\text{gelb}} = 750\\,\\text{nm} \\cdot \\frac{18{,}3}{22{,}9} = 599\\,\\text{nm}$.',
      '**3.1:** $c$ sinkt ($c_2 = c_1/n_2$), $f$ bleibt konstant $\\Rightarrow \\lambda$ sinkt $\\Rightarrow$ Beugungswinkel kleiner $\\Rightarrow$ Maxima dichter zusammen. Kleineres $d$ (Gitterkonstante) $\\Rightarrow$ größerer Abstand.',
      '**3.2:** Exakt mit $g = 1{,}7544\\cdot 10^{-6}\\,\\text{m}$: $\\alpha_{1,L} = 19{,}8^\\circ$ ($\\lambda_L \\approx 594\\,\\text{nm}$), $\\alpha_{1,G} = 13{,}8^\\circ$ ($\\lambda_G \\approx 418\\,\\text{nm}$) $\\Rightarrow n_G = 1{,}42$ (Kleinwinkelnäherung: $7{,}2/4{,}9 = 1{,}47$).',
      '**3.3:** Beide Reflexionen ($n_L < n_M < n_{Fl}$) mit Phasensprung $\\pi$ (heben sich auf). Destruktive Interferenz bei $\\Delta s = 2d = \\lambda_M/2 \\Rightarrow d = \\lambda_M/4 = \\frac{632{,}8\\,\\text{nm}}{4\\cdot 1{,}2} \\approx 131{,}8\\,\\text{nm}$.',
    ],
  },
  {
    id: 'orig-leifi-1997',
    moduleId: 'kap-4-gitter',
    moduleLabel: 'Kapitel 04 · Optisches Gitter',
    title: 'Interferenz mit Laserlicht (LEIFI · Nach GK-Abitur Bayern 1997-II-2)',
    originLabel: 'Arbeitsblatt + Erweiterung HA (a–f komplett mit Musterlösung)',
    taskFiles: [
      { label: 'Aufgabe Interferenz mit Laserlicht.jpeg (a–d)', file: 'Wellen/Aufgabe Interferenz mit Laserlicht.jpeg' },
      { label: 'Tafelbilder/Erweiterung HA.jpeg (e–f)', file: 'Wellen/Tafelbilder/Erweiterung HA.jpeg' },
    ],
    solutionFiles: [
      { label: 'Lösung Leifi Aufgabe.jpeg (a–d)', file: 'Wellen/Lösung Leifi Aufgabe.jpeg' },
      { label: 'Lösung leifi e,f.jpeg (e–f)', file: 'Wellen/Lösung leifi e,f.jpeg' },
      { label: 'Tafelbilder/18_11_2026.jpeg', file: 'Wellen/Tafelbilder/18_11_2026.jpeg' },
    ],
    status: 'komplett',
    level: 'Standard–LK',
    relevance: 'Sehr hoch',
    promptBlocks: [
      { label: 'a)', text: 'Leiten Sie anhand einer Skizze den Zusammenhang zwischen $\\lambda$, Gitterkonstante $b$ ($g$) und den Winkeln $\\alpha_k$ für die Hauptmaxima her.' },
      { label: 'b)', text: 'Beschreiben Sie die Lage der Maxima auf dem Schirm (Spalte parallel zur $y$-Achse). Welchen Einfluss hat eine leichte Drehung um die $z$-Achse bzw. um die $y$-Achse?' },
      { label: 'c) & d)', text: 'Gitter mit $1000\\text{ Strichen/cm}$, Laser $\\lambda_1 = 694\\,\\text{nm}$, Schirmabstand $a = 2{,}50\\,\\text{m}$. Welche Farbe hat das Licht? Welchen Abstand haben die beiden Maxima 1. Ordnung?' },
      { label: 'e) & f)', text: 'Ein Kristall verdoppelt die Frequenz ($f_2 = 2f_1$). Zu welchem Spektralbereich gehört $f_2$, wie macht man das Muster sichtbar, und wie ändert sich der Abstand der beiden Maxima 1. Ordnung?' },
    ],
    workedSolution: [
      '**a)** Fernfeldnäherung: $\\Delta s = k\\lambda$ und $\\Delta s = b\\sin\\alpha_k \\Rightarrow b\\sin\\alpha_k = k\\lambda$.',
      '**b)** Rote Streifen auf einer zur $z$-Achse parallelen Geraden. Drehung um $z$-Achse: kaum Änderung. Drehung um $y$-Achse: wirksame Gitterkonstante wird kleiner $\\Rightarrow$ Maxima rücken weiter auseinander.',
      '**c)** $\\lambda_1 = 694\\,\\text{nm}$ liegt im **roten** Spektralbereich.',
      '**d)** $b = 10^{-5}\\,\\text{m}$; mit Kleinwinkelnäherung: $2d_1 \\approx \\frac{2\\cdot 2{,}50\\,\\text{m} \\cdot 694\\cdot 10^{-9}\\,\\text{m}}{10^{-5}\\,\\text{m}} = 0{,}35\\,\\text{m}$.',
      '**e)** $f_2 = 2f_1 \\Rightarrow \\lambda_2 = \\frac{1}{2}\\lambda_1 = 347\\,\\text{nm}$ (**UV-Strahlung**), sichtbar z. B. mit einem **Fluoreszenzschirm**.',
      '**f)** Wegen $d \\sim \\lambda$ halbiert sich der Abstand der Maxima (auf ca. $0{,}17\\,\\text{m}$).',
    ],
  },
  {
    id: 'orig-leifi-cd-1995',
    moduleId: 'kap-5-duenne-schichten',
    moduleLabel: 'Kapitel 05 · Reflexionsgitter (CD)',
    title: 'Compact-Disc als Reflexionsgitter (LEIFI · Abitur BY 1995 LK A2-4)',
    originLabel: 'Screenshot im Ordner (ACHTUNG: Lösung fehlt trotz Dateiname!)',
    taskFiles: [
      {
        label: 'Weitere Übungsaufgabe zum Reflexionsgitter bei CD laut Leifi mit Lösung.jpeg',
        file: 'Wellen/Weitere Übungsaufgabe zum Reflexionsgitter bei CD laut Leifi mit Lösung.jpeg',
      },
    ],
    solutionFiles: [],
    status: 'ohne_loesung',
    level: 'LK-Abitur',
    relevance: 'Sehr hoch',
    promptBlocks: [
      {
        label: 'a)',
        points: '7 BE',
        text: 'Laserlicht ($\\lambda = 633\\,\\text{nm}$) trifft senkrecht auf eine CD. Das Interferenzmaximum 2. Ordnung tritt unter dem Winkel $37{,}7^\\circ$ bezüglich der **Rillenebene** der CD auf. Fertige eine Skizze für den Gangunterschied an und berechne den Rillenabstand $b$.',
      },
      {
        label: 'b)',
        points: '4 BE',
        text: 'Erkläre das Auftreten von Farben bei der Betrachtung einer CD, die mit weißem Licht bestrahlt wird.',
      },
    ],
    notes: 'Originaldatei enthält keine Lösung. Nachfolgend der nachvollziehbare Lösungsweg (Didaktische Ergänzung).',
    workedSolution: [
      '**a)** Winkel zum Lot: $\\alpha_2 = 90^\\circ - 37{,}7^\\circ = 52{,}3^\\circ$ (bzw. $\\Delta s = b\\cdot\\cos(37{,}7^\\circ)$). Mit $b\\sin\\alpha_2 = 2\\lambda$ folgt $b = \\frac{2\\cdot 633\\cdot 10^{-9}\\,\\text{m}}{\\sin(52{,}3^\\circ)} = 1{,}60\\,\\mu\\text{m}$.',
      '**b)** Weißes Licht besteht aus vielen Wellenlängen ($400\\text{–}700\\,\\text{nm}$). Da $\\sin\\alpha_k = k\\lambda/b$ von $\\lambda$ abhängt, werden die verschiedenen Farben unter unterschiedlichen Winkeln konstruktiv reflektiert $\\Rightarrow$ Spektralfarben.',
    ],
  },
  {
    id: 'orig-cornelsen-226',
    moduleId: 'kap-5-duenne-schichten',
    moduleLabel: 'Kapitel 05 · Dünne Schichten',
    title: 'Cornelsen S. 226 – A1 bis A4: Interferenz an dünnen Schichten (Seifenblase, Ölfilm)',
    originLabel: 'Schulbuch S. 226 (irreführend benannt „Aufgabe Reflexionsgitter.jpeg“)',
    taskFiles: [
      { label: 'Aufgabe Reflexionsgitter.jpeg (Cornelsen S. 226)', file: 'Wellen/Aufgabe Reflexionsgitter.jpeg' },
    ],
    solutionFiles: [
      { label: 'Tafelbilder/04_12_2026.jpeg (Lösung A2)', file: 'Wellen/Tafelbilder/04_12_2026.jpeg' },
    ],
    status: 'teilweise',
    level: 'Standard–LK',
    relevance: 'Sehr hoch',
    promptBlocks: [
      { label: 'A1', text: 'Gedicht „Die kleine Fliege“ (Brockes, 1732): Erläutern Sie den physikalischen Hintergrund der je nach Blickwinkel wandelbaren Rot-/Blau-Färbung der Fliegenflügel.' },
      { label: 'A2', text: 'Seifenlamelle vor dunklem Hintergrund: a) Erklären Sie die schwarze Zone kurz vor dem Zerplatzen! b) Gelb ist Komplementärfarbe zu Violett ($\\lambda_{\\text{violett}} = 400\\,\\text{nm}$). Wie dick ist die Lamelle?' },
      { label: 'A3', text: 'Ölige Pfütze erscheint senkrecht violett, schräg blau (Komplementärfarben Gelb bzw. Orange). a) Erklären Sie; b) schätzen Sie den Blickwinkel ab.' },
      { label: 'A4', text: 'Laserstrahl auf langsam drehende Glimmerplatte: Beschreiben und erklären Sie die Beobachtung am Wandreflex.' },
    ],
    workedSolution: [
      '**A2 a) (Tafelbild 04.12.):** Bei $d \\approx 0$ ($k=0$) verschwindet der geometrische Wegunterschied; es bleibt nur der Phasensprung $\\pi$ an der Oberseite $\\Rightarrow$ alle Wellenlängen löschen sich destruktiv aus $\\to$ schwarz.',
      '**A2 b) (Tafelbild 04.12.):** $d = \\frac{1}{2} \\cdot 1 \\cdot \\frac{400\\,\\text{nm}}{1{,}33} \\approx 1{,}5 \\cdot 10^{-7}\\,\\text{m} = 150\\,\\text{nm}$.',
    ],
  },
  {
    id: 'orig-akustik-ls',
    moduleId: 'kap-3-interferenz-akustik',
    moduleLabel: 'Kapitel 03 · Akustische Interferenz',
    title: 'Interferenzen bei Lautsprechern (ohne Näherungen)',
    originLabel: 'Arbeitsblatt im Ordner (ohne Musterlösung)',
    taskFiles: [
      { label: 'Akustische Inteferenz.jpeg', file: 'Wellen/Akustische Inteferenz.jpeg' },
      { label: 'Mechanische Wellen.pdf (Hyperbel-Rechnung 14.11.)', file: 'Wellen/Mechanische Wellen.pdf' },
    ],
    solutionFiles: [],
    status: 'ohne_loesung',
    level: 'LK',
    relevance: 'Sehr hoch',
    promptBlocks: [
      { label: 'a)', text: 'Zwei Lautsprecher $L_1, L_2$ (Abstand $4{,}0\\,\\text{m}$, $c = 340\\,\\text{m/s}$). Wie groß ist die Wellenlänge für $f = 600\\,\\text{Hz}$?' },
      { label: 'b)', text: 'Welche Überlagerung registriert man in allen Punkten $P$, die von $L_1$ und $L_2$ gleich weit entfernt liegen (gleichphasige Membranen)?' },
      { label: 'c)', text: 'Mikrofon im Punkt $Q$ ($3{,}0\\,\\text{m}$ senkrecht unter $L_1$). Bei welchen Frequenzen $f$ registriert das Mikrofon ein Intensitätsmaximum?' },
    ],
    workedSolution: [
      '**a)** $\\lambda = \\frac{340\\,\\text{m/s}}{600\\,\\text{Hz}} \\approx 0{,}57\\,\\text{m}$.',
      '**b)** Für alle Punkte auf der Mittelsenkrechten gilt $\\Delta s = 0 \\Rightarrow$ stets **konstruktive Interferenz (Maximum)**.',
      '**c)** $s_1 = 3{,}0\\,\\text{m}$, $s_2 = \\sqrt{3^2+4^2}\\,\\text{m} = 5{,}0\\,\\text{m} \\Rightarrow \\Delta s = 2{,}0\\,\\text{m}$. Maxima bei $f_k = k\\cdot\\frac{c}{\\Delta s} = k \\cdot 170\\,\\text{Hz}$ ($170, 340, 510, \\dots\\,\\text{Hz}$).',
    ],
  },
  {
    id: 'orig-cornelsen-206',
    moduleId: 'kap-2-ausbreitung',
    moduleLabel: 'Kapitel 02 · Brechungsgesetz',
    title: 'Cornelsen S. 206 – A1 bis A8: Brechungsgesetz & Totalreflexion',
    originLabel: 'Lehrbuch-Aufgabenseite (nur A2 im Unterricht gelöst)',
    taskFiles: [
      { label: 'Aufgabe Brechungsgesetz.jpeg (A1–A8)', file: 'Wellen/Aufgabe Brechungsgesetz.jpeg' },
    ],
    solutionFiles: [
      { label: 'Tafelbilder/10_11_2026.jpeg (A2)', file: 'Wellen/Tafelbilder/10_11_2026.jpeg' },
      { label: 'Reflexion und Brechung.jpeg (A2 Knickwinkel)', file: 'Wellen/Reflexion und Brechung.jpeg' },
    ],
    status: 'teilweise',
    level: 'Basis–LK',
    relevance: 'Hoch (v. a. A2, A3, A4, A5, A7)',
    promptBlocks: [
      { label: 'A2 + HA', text: 'Um wie viel Grad wird ein Lichtbündel „geknickt“, das unter $\\alpha = 30^\\circ$ aus Luft auf Wasser ($n=1{,}33$) trifft? (HA 10.11.: Plexiglas $n=1{,}5$ statt Wasser).' },
      { label: 'A3 & A4', text: 'Grenzwinkel für Totalreflexion bei Diamant ($n=2{,}42$) und beim Blick eines Tauchers nach oben ($n=1{,}33$).' },
      { label: 'A5 & A7', text: 'Zeigen Sie $n_{12} = n_2 / n_1$ über eine gedachte Vakuumschicht; untersuchen Sie den Einfluss einer dünnen Eisschicht auf Wasser ($\\alpha=40^\\circ$).' },
    ],
    workedSolution: [
      '**A2:** $\\beta = \\sin^{-1}(\\sin 30^\\circ / 1{,}33) = 22{,}08^\\circ \\Rightarrow$ Knickwinkel $30^\\circ - 22{,}08^\\circ = 7{,}92^\\circ \\approx 8^\\circ$. (Plexiglas: $\\beta = 19{,}47^\\circ$, Knick $10{,}53^\\circ$.)',
      '**A3:** $\\alpha_g = \\sin^{-1}(1/2{,}42) \\approx 24{,}4^\\circ$. **A4:** $\\alpha_g = \\sin^{-1}(1/1{,}33) \\approx 48{,}8^\\circ$.',
    ],
  },
  {
    id: 'orig-wellen-ab',
    moduleId: 'kap-1-grundlagen',
    moduleLabel: 'Kapitel 01 & 02 · Mechanische Wellen',
    title: 'AB: Wellen (Nr. 1–6 inkl. Paetec S. 149 Wellengleichung & Huygens)',
    originLabel: 'Arbeitsblatt + Lehrbuchseiten S. 138 & 149',
    taskFiles: [
      { label: 'Mechanische Wellen AB.pdf (Nr. 1–6)', file: 'Wellen/Mechanische Wellen AB.pdf' },
      { label: 'Wellengleichung und Aufgabe.jpeg (Paetec S. 149)', file: 'Wellen/Wellengleichung und Aufgabe.jpeg' },
      { label: 'Berechnung mit Huygens.jpeg (Nr. 1–5)', file: 'Wellen/Berechnung mit Huygens.jpeg' },
    ],
    solutionFiles: [
      { label: 'Wellengleichung.jpeg (Endergebnisse Nr. 6)', file: 'Wellen/Wellengleichung.jpeg' },
    ],
    status: 'teilweise',
    level: 'Basis–LK',
    relevance: 'Hoch (Nr. 2, 5, 6)',
    promptBlocks: [
      { label: 'Nr. 1 & 2', text: 'Transversal-/Longitudinalwellen, Härte vs. Geschwindigkeit; Wellengleichung angeben und für $t=0$ sowie $t=T/4$ skizzieren.' },
      { label: 'Nr. 3 & 4', text: 'Reflexion am freien/festen Ende; stehende Wellen grafisch & algebraisch zeigen *(Klausurrelevanz klären!)*. ' },
      { label: 'Nr. 5', text: 'Wellenfronten sowie Reflexion und Brechung mithilfe des Huygens’schen Prinzips erklären.' },
      { label: 'Nr. 6 (Paetec S. 149)', text: 'Aus $y$-$t$- ($T=8\\,\\text{s}$) und $y$-$x$-Diagramm ($\\lambda=20\\,\\text{cm}$, $y_{\\max}=2\\,\\text{cm}$): a) $c$ berechnen; b) Elongation bei $x=50\\,\\text{cm}, t=40\\,\\text{s}$.' },
    ],
    workedSolution: [
      '**Nr. 6 a):** $c = \\frac{20\\,\\text{cm}}{8\\,\\text{s}} = 2{,}5\\,\\text{cm/s}$.',
      '**Nr. 6 b):** $A = 2\\,\\text{cm}\\cdot\\sin\\left[2\\pi\\left(\\frac{40}{8} - \\frac{50}{20}\\right)\\right] = 2\\,\\text{cm}\\cdot\\sin(2\\pi\\cdot 2{,}5) = 0\\,\\text{cm}$.',
    ],
  },
];
