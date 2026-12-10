# Example 4: "€1,450 a month for anyone diagnosed with depression" (non-party viral claim)

Test run of the `pause-before-sharing` skill, 10 Dec 2026. Input: a TikTok claim checked by CORRECTIV (29 Jan 2026). The user writes in English, so the answer is in English, even though the claim is German.

## Input

> User: My cousin sent me a TikTok: "New law! The Deutsche Rentenversicherung now pays up to €1,450 a month if you have anxiety or depression. All you need is a diagnosis." Is that real? I know people who need this.

## Step 0

> Skill: How does this post make you feel?
>
> User: Hopeful, honestly. And a bit suspicious.
>
> Skill: Both reactions make sense: it sounds like help for people you care about. Let's take a short pause and check the sources before you pass it on.

## Searches run

- Fact Check Explorer + CORRECTIV + dpa + Mimikama: "1450 Euro Rente Depression", "Rente Angststörung TikTok" → CORRECTIV fact check (29 Jan 2026) found. The Deutsche Rentenversicherung also published its own fact check (search result, Feb 2026); its page could not be opened from the test environment, so it is not cited.
- Original source: no single origin found; CORRECTIV says it is unclear who first made the claim.
- Context: BR24 #Faktenfuchs on AI avatars spreading pension misinformation (28 Aug 2026).
- Base rate: DRV figures on disability pensions as quoted by CORRECTIV.

## Output

**Claim (neutral):** A new rule supposedly lets people with anxiety or depression receive up to €1,450 a month from the German pension insurance, based on a diagnosis alone.

**What sources confirm**
- CORRECTIV rates it a **false report** ("Falschmeldung"): there is no unconditional pension for depression or anxiety, and none is planned. The labour ministry and the pension insurance both told CORRECTIV that no pension is paid on a diagnosis alone. — [CORRECTIV, 29 Jan 2026](https://correctiv.org/faktencheck/2026/01/29/wer-psychisch-erkrankt-ist-bekommt-keine-bedingungslose-rente/)
- What does exist: a reduced earning capacity pension (Erwerbsminderungsrente) for people who can no longer work, or only for fewer than six hours a day, after a medical assessment, with at least 36 months of contributions in the five years before applying. The amount is calculated individually; there is no flat €1,450. — [CORRECTIV](https://correctiv.org/faktencheck/2026/01/29/wer-psychisch-erkrankt-ist-bekommt-keine-bedingungslose-rente/)
- One video with the claim had 1.7 million views; several accounts labelled it "satirical" in the description. — [CORRECTIV](https://correctiv.org/faktencheck/2026/01/29/wer-psychisch-erkrankt-ist-bekommt-keine-bedingungslose-rente/)

**What is disputed or unknown**
- Who first posted the claim is unknown. — [CORRECTIV](https://correctiv.org/faktencheck/2026/01/29/wer-psychisch-erkrankt-ist-bekommt-keine-bedingungslose-rente/)
- Rejection rates for these pensions are not published in the data CORRECTIV cites; mental illness is named as the most common reason for approved disability pensions. — [CORRECTIV](https://correctiv.org/faktencheck/2026/01/29/wer-psychisch-erkrankt-ist-bekommt-keine-bedingungslose-rente/)

**Other views**
- This is not a party claim, so outlets with different editorial lines add little here. Relevant context: BR24 #Faktenfuchs found 20 TikTok and YouTube accounts posting mass-produced AI-avatar videos on pension topics, mixed with false claims, built to get clicks and interaction. — [BR24 #Faktenfuchs, 28 Aug 2026](https://www.br.de/nachrichten/netzwelt/faktenfuchs-wie-ki-avatare-luegen-ueber-die-rente-verbreiten,VTUL6kt)

**Techniques spotted**
- Emotional language: "New law!", a promise aimed at people in a hard situation.
- Decontextualisation: a real benefit (disability pension) presented without its conditions.

**What's missing**
- The conditions (medical assessment, contribution periods), the fact that the amount varies, a link to any law or official source, and the "satire" label some posters added.

You decide: share, add context, argue against, or drop it.

If you or someone you know is struggling, the German Telefonseelsorge is available around the clock at 0800 1110 111 (as listed by CORRECTIV).

## Notes from the test

- English answer to an English question about a German claim worked; German sources were summarised in English.
- The "health, safety" edge case was applied: helpline listed from the fact check.
