# Formelsammlung – Physik LK (Wellen & Wellenoptik)

> **Wichtiger Hinweis zur Notation:** In deinen Unterrichtsmaterialien, den Lehrbüchern, LEIFI-Aufgaben, der Hessen-Abituraufgabe 2011 und der offiziellen **IQB-Formelsammlung (Stand 14.02.2024)** werden teilweise **unterschiedliche Formelzeichen** für dieselbe Größe verwendet. Diese Formelsammlung übernimmt primär die **Notation deiner Unterrichtsmaterialien** und zeigt alle Abweichungen direkt im Vergleich.

---

## 0. Achtung: Symbol-Übersetzungstabelle (Unterricht vs. Abi vs. IQB)

| Physikalische Größe | Tafelbilder / Unterricht | Hessen-Abi 2011 B2 | LEIFI (1997 / 1995) | IQB-Formelsammlung (2024) |
| :--- | :---: | :---: | :---: | :---: |
| Auslenkung / Elongation | $A(x,t)$ | – | – | $y(x,t)$ (Buch: $y$) |
| Amplitude | $A_0$ | – | – | $y_{\max}$ |
| Ausbreitungsgeschwindigkeit | $c$ (Buch auch $v$) | $c_1, c_2$ | $c$ | $c$ |
| Spaltabstand / Gitterkonstante | $g$ (auch $b$) | $d$ | $b$ | $g$ (Einzelspaltbreite: $d$) |
| Abstand Gitter/Spalt – Schirm | $E$ | $e$ (Quader: $\ell$) | $a$ | *(nicht benannt)* |
| Abstand 0. Max – $k$-tes Max | $A$ | $b_z$ ($2b_z = a, a^*, a_g$) | $d_1$ ($2d_1$) | *(nicht benannt)* |
| Ordnung des Maximums | $k$ | $z$ | $k$ | $k$ (Akustik-Präs.: $n$) |
| Einfalls- / Brechungswinkel | $\alpha$, $\beta$ | – | – | $\alpha$, $\beta$ (Buch: $\alpha_1, \alpha_2$) |
| Dämpfungskonstante (Klausur 1) | $k$ | – | – | $\delta$ |

---

## 1. Grundgrößen & Mechanische Wellen

| Formel (Unterrichtsnotation) | Bedeutung der Größen & Einheiten | Quelle | In IQB 2024? |
| :--- | :--- | :--- | :---: |
| $f = \frac{1}{T}$ | $f$: Frequenz $[\text{Hz} = \text{s}^{-1}]$, $T$: Periodendauer $[\text{s}]$ | `Diagramme.jpeg`, `Wellengleichung und Aufgabe.jpeg` | Ja (S. 21) |
| $\omega = \frac{2\pi}{T} = 2\pi \cdot f$ | $\omega$: Kreisfrequenz $[\text{s}^{-1}]$ (in Klausur 1 auch $[\text{Hz}]$) | `Lösung Klausur Nr. 1 (2).jpeg` | Ja (S. 21) |
| $c = \lambda \cdot f = \frac{\lambda}{T}$ | $c$ (auch $v$): Ausbreitungsgeschwindigkeit $[\text{m/s}]$, $\lambda$: Wellenlänge $[\text{m}]$, $f$: Frequenz $[\text{Hz}]$ | `zwei Wellenmodelle.jpeg`, `Wellengleichung.jpeg`, `10_11_2026.jpeg`, `18_11_2026.jpeg` | Ja (S. 22) |
| $A(x,t) = A_0 \cdot \sin\left[2\pi\left(\frac{t}{T} - \frac{x}{\lambda}\right)\right]$ | **Wellengleichung** einer linearen harmonischen Welle. $A(x,t)$: Auslenkung $[\text{m}]$, $A_0$: Amplitude $[\text{m}]$, $x$: Ort $[\text{m}]$, $t$: Zeit $[\text{s}]$. **Taschenrechner auf `RAD`!** | `Wellengleichung.jpeg`, `Wellengleichung und Aufgabe.jpeg` (Buch: $y, y_{\max}$) | Ja (S. 22: $y, y_{\max}$) |

**Wichtige Stoffwerte aus deinen Unterlagen:**
- Schallgeschwindigkeit in Luft: $c \approx 340\,\text{m/s}$ (`zwei Wellenmodelle.jpeg`, `Akustische Inteferenz.jpeg`) bzw. $c \approx 343\,\text{m/s}$ bei $20\,^\circ\text{C}$ (`Akustische Interferenz Präsentation.pdf`, IQB S. 59)
- Lichtgeschwindigkeit im Vakuum: $c = 2{,}99 \cdot 10^8\,\text{m/s}$ (`zwei Wellenmodelle.jpeg`; IQB S. 51: $2{,}9979\cdot 10^8\,\text{m/s}$)
- Sichtbares Licht: $\lambda \approx 400\,\text{nm}$ (Violett) bis $700\,\text{nm}$ (Rot) (`Beugung mit weißem Licht.jpeg`; IQB S. 65: $380\text{–}780\,\text{nm}$)

---

## 2. Reflexion, Brechung & Totalreflexion

| Formel (Unterrichtsnotation) | Bedeutung der Größen & Einheiten | Quelle | In IQB 2024? |
| :--- | :--- | :--- | :---: |
| $\alpha = \beta$ | **Reflexionsgesetz:** Einfallswinkel $\alpha$ = Ausfalls-/Reflexionswinkel $\beta$ $[{}^\circ]$, jeweils **zum Lot** gemessen! | `Reflexion mit Huygens.jpeg`, `Reflexion und Brechung.jpeg`, `10_11_2026.jpeg` | Ja (S. 34: $\alpha=\alpha'$) |
| $\frac{\sin\alpha}{\sin\beta} = \frac{c_1}{c_2} = \frac{n_2}{n_1} = n$ | **Brechungsgesetz (Snellius):** $\alpha$ (auch $\alpha_1$) Einfallswinkel, $\beta$ (auch $\alpha_2$) Brechungswinkel $[{}^\circ]$; $c_1, c_2$ Geschwindigkeiten $[\text{m/s}]$; $n_1, n_2$ absolute Brechzahlen (dimensionslos; Luft $\approx 1$); $n = n_{12} = \frac{n_2}{n_1}$ relative Brechzahl. | `Berechnung mit Huygens.jpeg`, `Brechungsgesetz.jpeg`, `10_11_2026.jpeg`, `11_11_2026.jpeg`, `24_11_2026.jpeg` | Ja (S. 34) |
| $n_{12} = \frac{n_2}{n_1}$ und $n_{12} = \frac{1}{n_{21}}$ | Relative Brechzahl & Umkehrbarkeit des Lichtwegs. | `Brechungsgesetz.jpeg` | Indirekt (S. 34) |
| $\sin\alpha_g = \frac{n_2}{n_1}$ (für $n_1 > n_2$) | **Grenzwinkel der Totalreflexion** $\alpha_g$ $[{}^\circ]$ beim Übergang vom optisch dichteren ($n_1$) ins dünnere Medium ($n_2$, z. B. Luft $n_2 = 1 \Rightarrow \sin\alpha_g = \frac{1}{n_1}$). | `Brechungsgesetz.jpeg` | Ja (S. 34: $\alpha_{\mathrm{G}}$) |
| $\lambda_M = \frac{\lambda_L}{n}$ bzw. $n = \frac{c_L}{c_M} = \frac{\lambda_L}{\lambda_M}$ | **Wellenlänge im Medium** (bei konstanter Frequenz $f$!): $\lambda_L$: Wellenlänge in Luft/Vakuum $[\text{m}]$, $\lambda_M$: Wellenlänge im Medium $[\text{m}]$, $n$: Brechzahl. | `Phasenursprung am festen Ende und Seifenblasen.jpeg`, `Lösung Nr.3.jpeg` | Nur $n = c_{\text{Vak}}/c_{\text{Med}}$ (S. 34) |

**Brechzahlen aus `Brechungsgesetz.jpeg` (und IQB S. 55):**
Luft/Vakuum: $1{,}00$ | Eis: $1{,}31$ | Wasser: $1{,}33$ | Plexiglas: $1{,}5$ | Glas: $1{,}53$ | Diamant: $2{,}42$

---

## 3. Interferenz (allgemein & ohne Näherung / Akustik)

| Formel (Unterrichtsnotation) | Bedeutung der Größen & Einheiten | Quelle | In IQB 2024? |
| :--- | :--- | :--- | :---: |
| $\Delta s = \overline{S_2 E} - \overline{S_1 E}$ (bzw. $s_2 - s_1$) | **Exakter Gangunterschied ohne Näherung** (z. B. bei Schall/Lautsprechern): Differenz der Weglängen von den Quellen $S_1, S_2$ zum Empfangspunkt $E$ $[\text{m}]$. | `04_12_2026.jpeg`, `Mechanische Wellen.pdf` | **Nein!** |
| $\Delta s = k \cdot \lambda \quad (k = 0, 1, 2, \dots)$ | **Konstruktive Interferenz (Maximum)** bei gleichphasigen Quellen. $k$: Ordnung (ganze Zahl). | `Überlagerung von Wellen.jpeg`, `14_11_2026.jpeg`, `04_12_2026.jpeg` | **Nein** (nur indirekt) |
| $\Delta s = \left(k + \frac{1}{2}\right) \cdot \lambda \quad (k = 0, 1, 2, \dots)$ | **Destruktive Interferenz (Minimum)** bei gleichphasigen Quellen. | `Überlagerung von Wellen.jpeg`, `14_11_2026.jpeg`, `04_12_2026.jpeg` | **Nein** (nur indirekt) |

*(Zusatzformeln aus `Akustische Interferenz Präsentation.pdf` – voraussichtlich nicht klausurrelevant, aber der Vollständigkeit halber erfasst):*
- Schalldruckpegel: $L = 20 \cdot \lg\left(\frac{p}{p_0}\right)$ mit $p_0 = 20\,\mu\text{Pa}$ *(auch in IQB S. 24)*
- Kammfilter-Auslöschungen: $f = (2n - 1) \cdot \frac{c}{2 \cdot \Delta s}$; Abstand der Löcher: $\Delta f = \frac{c}{\Delta s}$ *(nicht in IQB)*
- Laufzeitverzögerung (Delay): $\tau = \frac{d}{c}$ *(nicht in IQB)*

---

## 4. Beugung & Interferenz am Doppelspalt und optischen Gitter

| Formel (Unterrichtsnotation) | Bedeutung der Größen & Einheiten | Quelle | In IQB 2024? |
| :--- | :--- | :--- | :---: |
| $g = \frac{1\,\text{mm}}{\text{Striche pro mm}} = \frac{10^{-3}\,\text{m}}{N}$ | **Gitterkonstante** $g$ (Spaltabstand) $[\text{m}]$. Beispiel: $570\text{ Striche/mm} \Rightarrow g = 1{,}75\cdot 10^{-6}\,\text{m} = 1{,}75\,\mu\text{m}$. | `14_11_2026.jpeg`, `17_11_2026.jpeg`, `Lösung Nr.3.jpeg` | **Nein!** |
| $\sin\alpha_k = \frac{\Delta s}{g} = \frac{k \cdot \lambda}{g}$ | **Hauptmaxima am Doppelspalt und Gitter** (Fernfeldnäherung: parallele Strahlen, $E \gg g$). $k = 0, 1, 2, \dots$; $\alpha_k$: Beugungswinkel $[{}^\circ]$. | `14_11_2026.jpeg`, `17_11_2026.jpeg`, `04_12_2026.jpeg`, `Lösung Leifi Aufgabe.jpeg`, `Lösung nr.1,2.jpeg` | Ja (S. 35) |
| $\tan\alpha_k = \frac{A_k}{E}$ | **Strenge Schirmgeometrie:** $A_k$: Abstand des $k$-ten Maximums vom 0. Maximum $[\text{m}]$, $E$: Abstand Gitter–Schirm $[\text{m}]$. *(Achtung: Abstand zwischen beiden $k$-ten Maxima ist $2 A_k$!)* | `14_11_2026.jpeg`, `17_11_2026.jpeg`, `04_12_2026.jpeg`, `Lösung Nr.3.jpeg` | **Nein!** |
| $\frac{A_k}{E} \approx \frac{k \cdot \lambda}{g}$ (für $k=1$: $\frac{A}{E} \approx \frac{\lambda}{g}$) | **Kleinwinkelnäherung** ($\sin\alpha \approx \tan\alpha$, gilt für sehr kleine Winkel bzw. $E \gg A$). | `17_11_2026.jpeg`, `18_11_2026.jpeg`, `04_12_2026.jpeg`, `Lösung nr.1,2.jpeg`, `Lösung Leifi Aufgabe.jpeg` | **Nein!** |
| $\sin\alpha_k = \frac{(2k-1)\cdot\frac{\lambda}{2}}{g}$ ($k=1,2,\dots$) | **Minima am Doppelspalt** *(nur in IQB S. 35; beim Gitter liegen dazwischen breite dunkle Bereiche)*. | IQB S. 35 | Ja (S. 35) |

---

## 5. Reflexionsgitter & Interferenz an dünnen Schichten

> **Achtung – größte Fehlerquelle in Klausuren!** Prüfe bei dünnen Schichten und Reflexionsgittern immer zuerst, **wie viele Phasensprünge** auftreten!

| Fall | Formel (für **Auslöschung** bei senkrechtem Einfall) | Herkunft / Begründung | Quelle | In IQB 2024? |
| :--- | :--- | :--- | :--- | :---: |
| **Dünne Schicht mit 1 Phasensprung** (z. B. Seifenblase: Luft $\to$ Wasser $\to$ Luft) | $2 \cdot d = k \cdot \frac{\lambda}{n} \;\Leftrightarrow\; d = \frac{1}{2} \cdot k \cdot \frac{\lambda}{n}$ ($k = 0, 1, 2, \dots$) | Wegunterschied $2d$ im Medium ($\lambda_M = \lambda/n$) + **ein** Phasensprung ($\frac{\lambda_M}{2}$) an der Oberseite (festes Ende). Für $k=0$ ($d\approx 0$): schwarze Zone! | `Phasenursprung am festen Ende und Seifenblasen.jpeg`, `Reflexionsgitter.jpeg`, `04_12_2026.jpeg` | **Nein!** |
| **Entspiegelungsschicht mit 2 Phasensprüngen** (z. B. $n_L < n_M < n_{Fl}$ wie in Abi 2011 B2 Nr. 3.3) | $2 \cdot d = \left(k + \frac{1}{2}\right) \cdot \frac{\lambda}{n_M} \;\xrightarrow{k=0}\; d = \frac{\lambda}{4 \cdot n_M} = \frac{\lambda_M}{4}$ | Beide Reflexionen (Luft/Schicht und Schicht/Flüssigkeit) erfolgen am optisch dichteren Medium $\Rightarrow$ beide haben Phasensprung $\pi$ (heben sich auf). | `Abiaufgabe Seite 2.jpeg`, `Lösung Nr.3.jpeg` *(dort ohne Zahlenwert)* | **Nein!** |
| **Stufen-Reflexionsgitter ohne Phasensprung-Differenz** (z. B. CD-Vertiefung, senkrechter Einfall) | $2 \cdot d = \frac{k}{2} \cdot \lambda$ mit **ungeradem** $k = 1, 3, 5, \dots$ | Wegunterschied $\Delta s = 2d$ (Hin- und Rückweg); beide Strahlen werden gleich reflektiert (kein relativer Phasensprung). | `01_12_2026.jpeg` *(korrigiert ungenaue Notiz in `Reflexionsgitter.jpeg`!)* | **Nein!** |
| **CD als Beugungs-/Reflexionsgitter** (schräger Beobachtungswinkel) | $b \cdot \sin\alpha_k = k \cdot \lambda$ (bei senkrechtem Einfall, $\alpha_k$ zum Lot!) | Analog zum Transmissionsgitter; **Achtung in LEIFI-CD-Aufgabe:** Dort ist der Winkel $37{,}7^\circ$ zur **Rillenebene** gegeben $\Rightarrow \alpha = 90^\circ - 37{,}7^\circ = 52{,}3^\circ$ (oder $\cos(37{,}7^\circ)$)! | `Weitere Übungsaufgabe zum Reflexionsgitter bei CD laut Leifi mit Lösung.jpeg` | Indirekt (S. 35) |

---

## 6. Hertzscher Dipol & Elektromagnetische Wellen *(Status für 2. Klausur klären!)*

| Formel (Unterrichtsnotation) | Bedeutung der Größen & Einheiten | Quelle | In IQB 2024? |
| :--- | :--- | :--- | :---: |
| $f = \frac{1}{2\pi \cdot \sqrt{L \cdot C}}$ | **Thomson-Gleichung** für die Eigenfrequenz eines Schwingkreises / entarteten Schwingkreises (Dipol). $L$: Induktivität $[\text{H}]$, $C$: Kapazität $[\text{F}]$. | `Hertzscher Dipol.jpeg` | Ja (S. 32: $T=2\pi\sqrt{LC}$) |
| $l = \frac{k}{2} \cdot \lambda \quad (k = 1, 2, 3, \dots)$ | **Resonanzbedingung / stehende Welle am Dipol:** $l$: Dipollänge $[\text{m}]$, $\lambda$: Wellenlänge $[\text{m}]$. | `Hertzscher Dipol.jpeg`, `Hertzscher Dipol Bilder.jpeg` | Indirekt |
| $\lambda = 2 \cdot l$ bzw. $f = \frac{c}{2 \cdot l}$ | **Grundschwingung ($k=1$) des Hertzschen Dipols:** abgestrahlte Wellenlänge = doppelte Dipollänge. | `Hertzscher Dipol.jpeg`, `Hertzscher Dipol - Aussendung el. magn. Wellen.jpeg` | Ja (S. 33: $f = \frac{c}{2\ell}$) |

---

## 7. Was du auswendig wissen MUSST (steht NICHT in der IQB-Formelsammlung!)

Da die IQB-Formelsammlung diese zentralen Unterrichtsformeln **nicht** explizit aufführt, solltest du sie sicher auswendig beherrschen:
1. Konstruktive & destruktive Interferenz: $\Delta s = k\cdot\lambda$ und $\Delta s = \left(k+\frac{1}{2}\right)\cdot\lambda$
2. Schirmgeometrie & Kleinwinkelnäherung: $\tan\alpha_k = \frac{A_k}{E}$ und $\frac{A_k}{E} \approx \frac{k\cdot\lambda}{g}$
3. Umrechnung der Gitterkonstante: $g = \frac{1\,\text{mm}}{\text{Striche/mm}}$
4. Wellenlänge im Medium: $\lambda_M = \frac{\lambda_L}{n}$
5. Dünne Schichten (1 Phasensprung vs. 2 Phasensprünge): $2d = k\frac{\lambda}{n}$ (Seifenblase) vs. $d = \frac{\lambda}{4n_M}$ (Entspiegelung)
6. Stufen-Reflexionsgitter: $2d = \frac{k}{2}\lambda$ (ungerades $k$)
