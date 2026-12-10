# Example 3: "Jedes Jahr wird Strom für drei Milliarden Euro einfach weggeworfen" (CDU, energy and climate policy costs)

Test run of the `pause-before-sharing` skill, 10 Dec 2026. Input: a statement by Federal Economics Minister Katherina Reiche (CDU) in a ministry clip on social media (March 2026), checked by CORRECTIV (23 Mar 2026). Language: German.

## Input

> User: Das Wirtschaftsministerium postet: "Jedes Jahr wird Strom für drei Milliarden Euro einfach weggeworfen." Das ist doch Wahnsinn, was die Energiewende kostet. Kann ich das so weiterschicken?

## Step 0

> Skill: Wie fühlst du dich mit diesem Post?
>
> User: Fassungslos. Das ist unser Geld.
>
> Skill: Verständlich, bei so einer Summe. Lass uns kurz innehalten und prüfen, woher die drei Milliarden kommen und was sie bedeuten.

## Searches run

- Fact Check Explorer + CORRECTIV + dpa: "Strom drei Milliarden weggeworfen", "Reiche Redispatch" → CORRECTIV fact check (23 Mar 2026) found. Also a detailed check on the energy blog Cleanthinking (not an EFCSN/IFCN member; labelled as such).
- Original source: ministry clip as quoted by CORRECTIV and Cleanthinking; ministry press release on the net package (blocked to scripts, not cited).
- Other outlets: CORRECTIV, Nordkurier, Cleanthinking. A FAZ article came up in search but was behind a paywall and not cited.
- Base rate: Bundesnetzagentur redispatch figures as cited by CORRECTIV and Cleanthinking.

## Output

**Behauptung (neutral):** Jedes Jahr werde in Deutschland Strom im Wert von drei Milliarden Euro nicht genutzt ("weggeworfen"), wegen der Abregelung erneuerbarer Energien.

**Was Quellen bestätigen**
- Die Gesamtkosten des Netzengpassmanagements (Redispatch) liegen in dieser Größenordnung: rund 2,8 Mrd. € (2024, vorläufig) laut CORRECTIV; 3,076 Mrd. € (2025) laut Cleanthinking mit Bezug auf die Bundesnetzagentur. — [CORRECTIV](https://correctiv.org/faktencheck/2026/03/23/katherina-reiche-strom-fuer-drei-milliarden-euro-weggeworfen-ist-irrefuehrend/), [Cleanthinking](https://www.cleanthinking.de/faktencheck-redispatch-drei-milliarden)
- CORRECTIV bewertet die Formulierung als **irreführend**: Die Entschädigung für abgeregelten Ökostrom betrug 2024 rund 554 Mio. €; den größten Teil der Kosten machen fossile Ersatzkraftwerke (~1,1 Mrd. €) und Reservekraftwerke (~1 Mrd. €) aus. Laut Bundesnetzagentur wird Strom nicht "weggeworfen", sondern geografisch umverteilt; 96,5 % des Ökostroms wurden 2024 genutzt. — [CORRECTIV](https://correctiv.org/faktencheck/2026/03/23/katherina-reiche-strom-fuer-drei-milliarden-euro-weggeworfen-ist-irrefuehrend/)
- Netzengpässe verursachen echte Kosten, die über Netzentgelte bei den Stromkunden landen; etwa 60 % der Redispatch-Kosten werden laut Fraunhofer IEE und Bundesnetzagentur den Erneuerbaren zugerechnet (~1,9 Mrd. €). — [CORRECTIV](https://correctiv.org/faktencheck/2026/03/23/katherina-reiche-strom-fuer-drei-milliarden-euro-weggeworfen-ist-irrefuehrend/)

**Was umstritten oder unbekannt ist**
- Welche Kosten man den Erneuerbaren "zurechnet", ist umstritten: Das Ministerium hält eine Aufschlüsselung für "praktisch kaum möglich", Fraunhofer und Bundesnetzagentur nennen etwa 60 %. — [CORRECTIV](https://correctiv.org/faktencheck/2026/03/23/katherina-reiche-strom-fuer-drei-milliarden-euro-weggeworfen-ist-irrefuehrend/)
- Ob das geplante Netzpaket (keine Entschädigung für neue Anlagen in Engpassgebieten) Kosten senkt oder den Ausbau bremst, ist eine politische Streitfrage. — [CORRECTIV](https://correctiv.org/faktencheck/2026/03/23/katherina-reiche-strom-fuer-drei-milliarden-euro-weggeworfen-ist-irrefuehrend/)

**Andere Sichtweisen**
- Nordkurier (regional, wirtschaftsliberal): stellt die Redispatch-Kosten als "doppelt abgezockt" dar und zitiert die AfD (Energiewende als "Milliardengrab") sowie die Antwort der Bundesregierung ("geografische Umverteilung"). — [Nordkurier](https://www.nordkurier.de/politik/doppelt-abgezockt-diese-kosten-landen-heimlich-auf-unserer-stromrechnung-4661302)
- Cleanthinking (Energiewende-Fachblog, pro Erneuerbare): nennt die Aussage "grob falsch" und kritisiert das Netzpaket; Bewertung einer Seite mit klarer Haltung, kein zertifizierter Faktenchecker. — [Cleanthinking](https://www.cleanthinking.de/faktencheck-redispatch-drei-milliarden)

**Erkannte Techniken**
- Dekontextualisierung: Gesamtkosten des Engpassmanagements werden als Wert des abgeregelten Stroms dargestellt.
- Emotionale Sprache: "einfach weggeworfen".

**Was fehlt**
- Wofür die drei Milliarden genau anfallen, wie viel Prozent des Ökostroms genutzt werden, dass die Kosten seit 2022 gesunken sind (laut CORRECTIV), und was der Netzausbau daran ändert.

Du entscheidest: teilen, Kontext ergänzen, widersprechen oder liegen lassen.

## Notes from the test

- Same procedure for a governing-party claim as for opposition claims; the skill kept the fact-checker's rating ("irreführend") and did not add a stronger word of its own, even though one source uses "grob falsch".
- A FAZ article was found but could not be read (paywall), so it was left out, following the rule "do not cite a page you did not open". The "Other views" section therefore has two outlets plus the fact-checker; a national outlet with a conservative line would round it off.
