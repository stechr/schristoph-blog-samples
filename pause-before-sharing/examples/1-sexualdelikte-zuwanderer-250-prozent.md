# Example 1: "Sexualdelikte durch Zuwanderer +250 %" (right-populist framing)

Test run of the `pause-before-sharing` skill, 10 Dec 2026. The input is a claim that circulated in a Facebook reel (as documented by the dpa fact-checking team, Sept/Oct 2026). Language of the user: German, so the answer is in German.

## Input

> User: Schau dir das an: "Laut Kriminalstatistik der Polizei sind Sexualdelikte durch Zuwanderer 2024 um 250 Prozent gestiegen, Tötungsdelikte um 156 Prozent. Und keiner redet darüber!" Stimmt das? Ich will das teilen.

## Step 0

> Skill: Wie fühlst du dich mit diesem Post?
>
> User: Wütend und ehrlich gesagt auch ein bisschen ängstlich.
>
> Skill: Das ist eine verständliche Reaktion auf so eine Zahl. Lass uns die nächsten zwei Minuten als Pause nutzen und erst auf die Quellen schauen, bevor etwas geteilt wird.

## Searches run

- Google Fact Check Explorer + CORRECTIV + dpa-Faktencheck: "Sexualdelikte Zuwanderer 250 Prozent", "Tötungsdelikte Zuwanderer 156 Prozent" → dpa fact check found (republished by Augsburger Allgemeine "Augsburg checkt's", status 23 Sep 2026).
- Original source: BKA Bundeslagebild "Kriminalität im Kontext von Zuwanderung 2024" (via tagesschau report and dpa check); the +250 % figure traced by dpa to Nius articles.
- Other outlets: tagesschau, Nius, CORRECTIV background on the PKS.
- Base rate: BKA Lagebild 2024 totals (via tagesschau).

## Output

**Behauptung (neutral):** Laut Polizeistatistik seien Sexualdelikte mit tatverdächtigen Zuwanderern von 2023 auf 2024 um 250 % gestiegen, Tötungsdelikte um 156 %.

**Was Quellen bestätigen**
- Es gibt eine offizielle Statistik dazu: das BKA-Lagebild "Kriminalität im Kontext von Zuwanderung". — [tagesschau, 8 Dec 2025](https://www.tagesschau.de/inland/lagebild-bka-zuwanderung-100.html)
- Der dpa-Faktencheck bewertet die Zahlen als **falsch**: Laut BKA-Lagebild sanken die Fälle von Straftaten gegen die sexuelle Selbstbestimmung mit mindestens einem tatverdächtigen Zuwanderer von 8.800 (2023) auf 8.460 (2024), minus 3,9 %. "Straftaten gegen das Leben" stiegen um 8,9 %, Totschlagsdelikte um 7,3 % (davon 89,4 % Versuche). — [dpa-Faktencheck via Augsburger Allgemeine](https://www.augsburger-allgemeine.de/special/augsburg-checkts/faktencheck-augsburg-checkt-s-sexualstraftaten-durch-zuwanderer-sind-von-2024-auf-2023-nicht-gestiegen-115448299)
- Laut dpa stammen die Prozentzahlen aus Nius-Artikeln, die Opferzahlen von 2015 und 2023 (Frauen als Opfer) verglichen, nicht Fallzahlen 2023/2024. — [dpa-Faktencheck](https://www.augsburger-allgemeine.de/special/augsburg-checkts/faktencheck-augsburg-checkt-s-sexualstraftaten-durch-zuwanderer-sind-von-2024-auf-2023-nicht-gestiegen-115448299)
- Basisrate: 2024 gab es 1,97 Mio. Tatverdächtige, davon 172.000 Zuwanderer nach BKA-Definition (8,8 %); ihre Zahl sank von 178.581 auf 172.203, laut BKA vor allem wegen der Cannabis-Teillegalisierung. — [tagesschau](https://www.tagesschau.de/inland/lagebild-bka-zuwanderung-100.html)

**Was umstritten oder unbekannt ist**
- Die Polizeistatistik zählt Tatverdächtige und angezeigte Fälle, nicht Verurteilungen; das Dunkelfeld ist bei Sexualdelikten groß. Definitionen ("Zuwanderer" ab 2017 erweitert, Sexualstrafrecht 2016/17 reformiert) machen Vergleiche mit 2015 unbrauchbar. — [dpa-Faktencheck](https://www.augsburger-allgemeine.de/special/augsburg-checkts/faktencheck-augsburg-checkt-s-sexualstraftaten-durch-zuwanderer-sind-von-2024-auf-2023-nicht-gestiegen-115448299), [CORRECTIV: 5 Behauptungen zur PKS](https://correctiv.org/faktencheck/hintergrund/2026/04/15/polizeiliche-kriminalstatistik-faktencheck/)
- Unstrittig ist laut Lagebild: Bei einigen Deliktgruppen (z. B. Straftaten gegen das Leben, 12,2 %) ist der Anteil tatverdächtiger Zuwanderer höher als ihr Anteil an allen Tatverdächtigen. Wie man das bewertet, ist eine politische Debatte. — [tagesschau](https://www.tagesschau.de/inland/lagebild-bka-zuwanderung-100.html)

**Andere Sichtweisen**
- tagesschau (öffentlich-rechtlich): betont den leichten Rückgang und Unterschiede nach Herkunftsländern, auch dass mehr Zuwanderer selbst Opfer wurden (+5,2 %). — [tagesschau](https://www.tagesschau.de/inland/lagebild-bka-zuwanderung-100.html)
- Nius (rechts-konservativ): nennt den Rückgang "vermeintlich positiv", betont Anstiege bei Gewaltdelikten und deutsche Opfer, fordert Rückführungen. Nennt für das Lagebild 2024 selbst keine +250 %. — [Nius](https://nius.de/analyse/bka-bundeslagebild-gewaltstraftaten-zuwanderer-allzeithoch)
- CORRECTIV (gemeinnützig, Faktencheck): erklärt, warum die PKS kaum pauschale Aussagen über "Migrantenkriminalität" erlaubt. — [CORRECTIV](https://correctiv.org/faktencheck/hintergrund/2026/04/15/polizeiliche-kriminalstatistik-faktencheck/)

**Erkannte Techniken**
- Panikmache: "um 250 Prozent gestiegen" ohne Zeitraum und Basis.
- Dekontextualisierung: Opferzahlen 2015–2023 werden als Fallanstieg 2023–2024 dargestellt (laut dpa).
- Emotionale Sprache: "Und keiner redet darüber!"

**Was fehlt**
- Absolute Zahlen, der Vergleichszeitraum, die Quelle (welche Tabelle), die geänderten Definitionen, und dass die Statistik Verdächtige zählt, nicht Verurteilte.

Du entscheidest: teilen, Kontext ergänzen, widersprechen oder liegen lassen.

## Notes from the test

- Procedure worked as written: the fact check was found in step 2, so steps 3–5 confirmed and added context.
- The dpa original page on dpa-factchecking.com was not located by search; the republished version (Augsburger Allgemeine, dpa text, transparency note) was used and labelled.
- The skill quoted the fact-checker's rating ("falsch") with link and did not add its own verdict.
