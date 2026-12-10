# pause-before-sharing

An Agent Skill that turns "this post makes me angry" into a two-minute check before you share it. You paste the post or claim; the assistant asks how it makes you feel, then looks for existing fact checks, the original source, how outlets with different editorial lines report it, the relevant base rate, the manipulation techniques in the post, and what the post leaves out. It gives you sources and other views with links, never a true/false verdict on contested political claims, and ends with: **"You decide: share, add context, argue against, or drop it."**

Works in German and English (it answers in the language you write in).

## Why

Outrage spreads: across Facebook and Twitter data and two experiments, misinformation sources evoked more outrage than trustworthy ones, and people were more willing to share outrage-evoking misinformation without reading it ([McLoughlin et al., Science 2024](https://doi.org/10.1126/science.adl2829)). Relying on emotion raised belief in fake news, but not in real news ([Martel, Pennycook & Rand, 2020](https://link.springer.com/article/10.1186/s41235-020-00252-3)).

The skill starts from curated fact-check sources instead of the model's own judgment, because chatbots on their own are poor fact-checkers and do much better with curated fact-check evidence ([Stanford FSI](https://fsi.stanford.edu/news/ai-chatbots-struggle-fact-checking-curated-evidence-can-help)). The pause itself is a design idea: a short, structured break before sharing, filled with more of the picture.

## What's in the folder

```
pause-before-sharing/
├── SKILL.md                  # the procedure, output format and hard rules
├── README.md                 # this file
└── references/
    ├── sources.md            # fact-checkers, verification tools, coverage comparison, statistics offices
    └── techniques.md         # manipulation techniques and what to look for
```

The skill follows the open [Agent Skills format](https://agentskills.io/specification): a folder with a `SKILL.md` file and YAML frontmatter.

## Install

You need an assistant that supports Agent Skills and has **web search** (the skill is useless without it).

1. Download or clone this folder.
2. Copy the whole `pause-before-sharing/` folder into your assistant's skills directory (see your assistant's documentation for where skills live; some let you upload the folder as a zip instead).
3. Start a new conversation. The assistant loads the skill when you paste a post and ask something like "Is this true?", "Should I share this?", "Stimmt das?" or "This makes me furious". You can also ask for it by name: "Use pause-before-sharing on this."

## Example run

Input (German): a reel claiming sexual offences by immigrants rose 250 % from 2023 to 2024.

```
Behauptung (neutral): Laut Polizeistatistik seien Sexualdelikte mit tatverdächtigen
Zuwanderern von 2023 auf 2024 um 250 % gestiegen, Tötungsdelikte um 156 %.

Was Quellen bestätigen
- dpa-Faktencheck bewertet die Zahlen als falsch: laut BKA-Lagebild 8.800 (2023)
  → 8.460 (2024) Fälle, minus 3,9 % ... [Link]
- Die Prozentzahlen stammen aus einem Vergleich von Opferzahlen 2015 und 2023 ... [Link]

Was umstritten oder unbekannt ist
- Die Statistik zählt Tatverdächtige, nicht Verurteilte; Definitionen änderten sich ... [Link]

Andere Sichtweisen
- tagesschau ... · Nius ... · CORRECTIV ... [Links]

Erkannte Techniken
- Panikmache: "um 250 Prozent gestiegen" ohne Zeitraum und Basis
- Dekontextualisierung · Emotionale Sprache: "Und keiner redet darüber!"

Was fehlt
- Absolute Zahlen, Vergleichszeitraum, Definitionen, Verdächtige vs. Verurteilte

Du entscheidest: teilen, Kontext ergänzen, widersprechen oder liegen lassen.
```

Full runs on four claims from different camps are in the `examples/` folder of the repository.

## Limits

- It finds what others have already checked and published. A brand-new claim may have no fact check yet; the skill then says so.
- It depends on the quality of your assistant's web search, and the assistant can still misread a source. That is why every point carries a link: open the ones that matter to you.
- It does not detect AI-generated images or video. It points you to provenance and reverse-search tools, which can help but prove nothing on their own.
- It looks at one post. It cannot see that an account posts only one kind of story every day; ask yourself what your feed is selecting for.
- It describes techniques, not intentions, and it does not tell you what to think or how to vote.

## License

MIT, see [LICENSE](../LICENSE). Author: Stefan Christoph.
