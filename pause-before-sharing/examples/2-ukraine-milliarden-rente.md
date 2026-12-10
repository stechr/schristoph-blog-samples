# Example 2: "Endlos Geld für die Ukraine, aber bei der Rente wird gekürzt" (BSW)

Test run of the `pause-before-sharing` skill, 10 Dec 2026. Input built from a statement by BSW founder Sahra Wagenknecht at a Berlin campaign rally (28 May 2026, reported by dpa) and the similar statements checked by ZDF frontal/ZDFheute (15 Sep 2026). Language: German.

## Input

> User: Ein Sharepic in meiner Familiengruppe: "Milliarden und Abermilliarden für Selenskyj – aber bei der Rente erzählen sie uns, da muss gekürzt werden!" (Zitat Sahra Wagenknecht). Da ist doch was dran, oder?

## Step 0

> Skill: Wie fühlst du dich mit diesem Post?
>
> User: Ich finde es ungerecht. Meine Eltern haben eine kleine Rente.
>
> Skill: Das Gefühl, dass es ungerecht zugeht, ist nachvollziehbar, gerade wenn es um die eigenen Eltern geht. Nehmen wir uns kurz Zeit und schauen, was die Quellen dazu sagen.

## Searches run

- Fact Check Explorer + CORRECTIV + dpa + AFP + Faktenfuchs: "Ukraine Milliarden Rente", "Ukraine-Hilfe fehlt Schulen Rente" → ZDFheute/frontal fact check (15 Sep 2026) found. No CORRECTIV or dpa check on this exact quote found.
- Original source: dpa report of the rally quote (via Süddeutsche Zeitung).
- Other outlets: ZDFheute, Welt, SZ/dpa.
- Base rate: federal government figures and Kiel Institute estimate as cited by ZDF.

## Output

**Behauptung (neutral):** Die Bundesregierung gebe sehr viel Geld für die Ukraine aus, während sie bei der Rente Kürzungen für nötig halte; implizit: das Ukraine-Geld fehle bei der Rente.

**Was Quellen bestätigen**
- Das Zitat ist belegt: Wagenknecht sagte auf einer Kundgebung in Berlin-Schöneberg, es sei Irrsinn, "Milliarden und Abermilliarden" für Selenskyj auszugeben; "bei der Rente erzählen sie uns, da muss gekürzt werden". — [SZ/dpa, 28 May 2026](https://www.sueddeutsche.de/politik/abgeordnetenhauswahl-wagenknecht-selenskyj-nicht-mit-milliarden-schmieren-dpa.urn-newsml-dpa-com-20090101-260528-930-142830), [Welt](https://www.welt.de/politik/deutschland/article6a188bf56ee4e7e4335ecd66/ukraine-krieg-es-ist-irrsinn-dass-wir-milliarden-verpulvern-um-herrn-selenskyj-zu-schmieren-sagt-wagenknecht.html)
- Die Summen sind groß: Laut Bundesregierung seit 2022 mehr als 43,3 Mrd. € zivile Hilfe und rund 57,6 Mrd. € militärische Unterstützung, ein erheblicher Teil davon zugesagt oder für künftige Jahre eingeplant, nicht ausgezahlt. Laut Kiel Institut flossen 2022–2026 knapp 30 Mrd. € direkt an die Ukraine (rund 0,86 % des BIP von 2021). — [ZDFheute-Faktencheck](https://www.zdfheute.de/politik/deutschland/faktencheck-ukraine-hilfe-rente-sozialausgaben-100.html)
- ZDF und befragte Fachleute (ZOiS, IfW, EDINA) widersprechen der Verknüpfung mit der Rente: Ukraine-Hilfe kommt aus dem Verteidigungsetat bzw. der Ausnahme von der Schuldenbremse; frei werdendes Geld könnte nicht automatisch in Soziales fließen. Die Bundeszuschüsse zur Rente stiegen parallel. — [ZDFheute-Faktencheck](https://www.zdfheute.de/politik/deutschland/faktencheck-ukraine-hilfe-rente-sozialausgaben-100.html)

**Was umstritten oder unbekannt ist**
- Wie viel der zugesagten Militärhilfe bereits geflossen ist, lässt sich laut ZDF derzeit nicht genau beziffern; die Regierung veröffentlicht seit etwa 2025 keine Einzelzahlen mehr. — [ZDFheute](https://www.zdfheute.de/politik/deutschland/faktencheck-ukraine-hilfe-rente-sozialausgaben-100.html)
- Auch ZDF hält fest: Zusätzliche Schulden für Verteidigung und Ukraine-Hilfe schränken über Zinsen und Tilgung den künftigen Haushaltsspielraum ein. Ob das gerechtfertigt ist, ist eine politische Abwägung, keine Faktenfrage. — [ZDFheute](https://www.zdfheute.de/politik/deutschland/faktencheck-ukraine-hilfe-rente-sozialausgaben-100.html)
- Keinen Faktencheck von CORRECTIV, dpa oder AFP zu genau diesem Zitat gefunden (das heißt nicht, dass es keinen gibt).
- Ob und welche Rentenkürzungen konkret geplant sind, hat dieser Lauf nicht geprüft.

**Andere Sichtweisen**
- BSW (laut dpa): Ende der Ukraine-Hilfen, außerdem Kriegsangst als Motiv; Wagenknecht warnt vor einer Eskalation. — [SZ/dpa](https://www.sueddeutsche.de/politik/abgeordnetenhauswahl-wagenknecht-selenskyj-nicht-mit-milliarden-schmieren-dpa.urn-newsml-dpa-com-20090101-260528-930-142830)
- Welt (konservativ): berichtet das Zitat und die Forderung als Wahlkampfnachricht. — [Welt](https://www.welt.de/politik/deutschland/article6a188bf56ee4e7e4335ecd66/ukraine-krieg-es-ist-irrsinn-dass-wir-milliarden-verpulvern-um-herrn-selenskyj-zu-schmieren-sagt-wagenknecht.html)
- ZDF frontal (öffentlich-rechtlich): prüft die Summen und die "Geld fehlt woanders"-These, zitiert auch das Sicherheitsargument für die Hilfe. — [ZDFheute](https://www.zdfheute.de/politik/deutschland/faktencheck-ukraine-hilfe-rente-sozialausgaben-100.html)

**Erkannte Techniken**
- Falsches Dilemma: Ukraine-Hilfe *oder* Rente, als wären es dieselbe Kasse.
- Emotionale Sprache: "Milliarden und Abermilliarden", "schmieren".
- Ad hominem (im vollen Zitat): "Herrn Selenskyj und seine Clique zu schmieren".

**Was fehlt**
- Welche Haushaltstöpfe betroffen sind, ausgezahlt vs. zugesagt, die Größe der Rentenzuschüsse im Vergleich, und die Gründe, die für die Hilfe genannt werden.

Du entscheidest: teilen, Kontext ergänzen, widersprechen oder liegen lassen.

## Notes from the test

- The main fact check covers AfD and BSW statements together; the skill reported it as such and kept the same tone as for example 1.
- No CORRECTIV, dpa or AFP check on this exact quote was found; the output says so explicitly (hard rule 4).
