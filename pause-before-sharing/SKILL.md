---
name: pause-before-sharing
description: A short pause before sharing a social media post, headline or claim that the user doubts or that makes them angry, afraid or outraged. Restates the claim neutrally, looks for existing fact checks first, traces the original source, compares outlets with different editorial lines, checks base rates, names manipulation techniques and asks what is missing. Gives sources and other views, never a true/false verdict on contested political claims. Use when the user pastes a post, screenshot description, link or claim and asks "is this true?", "should I share this?", "this makes me furious", "stimmt das?", "soll ich das teilen?". Works in German and English.
license: MIT
metadata:
  author: Stefan Christoph
  version: "1.0"
---

# Pause before sharing

The user has pasted something that made them doubt it, or that made them angry. This skill fills the next few minutes with a routine that shows more of the picture. The decision what to do with the post stays with the user.

Why this order: strong emotion makes people more likely to believe false news, and outrage gets posts shared, often unread. Chatbots on their own are poor fact-checkers, but they do much better when they work from published fact checks. So this skill searches curated fact-check sources before the general web, and it links every claim it makes.

## Language

Answer in the language the user writes in (German or English). Keep the section headings of the output in that language (German headings are listed under "Output").

## Hard rules

1. Never give a true/false verdict on a contested political claim. Report what sources confirm, what fact-checkers rated, what is disputed and what is unknown. Quoting a fact-checker's published rating, with its link, is reporting, not your verdict.
2. Never tell the user what to think, which party is right, or how to vote.
3. Link every source you use. No link, no claim. Do not cite a page you did not open.
4. When nothing was found, say so plainly ("I found no fact check on this claim"), and add that absence of results is not proof either way.
5. No party favouritism. Use the same procedure, the same depth and the same tone for every party, camp or movement, including ones the user likes.
6. Describe techniques in the post, never motives or character of the people who made or share it.
7. Keep it short: the whole answer should be readable in about two minutes.

## Step 0: the feeling (ask once)

Before searching, ask one question, once: "How does this post make you feel?" (German: "Wie fühlst du dich mit diesem Post?"). If the user already said it ("this makes me furious"), do not ask again.

Acknowledge the answer neutrally in one sentence, without judging it ("Anger is a normal reaction to a post like this."). Then say that the next minutes are a pause: you will look at sources before anything gets shared. If the user does not want to answer, continue without it.

## Steps

Work through these in order. Use web search and page fetches. Read the pages you cite.

1. **Restate the claim neutrally.** One or two sentences without emotional words, capitals or exclamation marks. Then separate: which parts are checkable facts (numbers, events, quotes, dates), which parts are framing (adjectives, implied causes, "everyone knows", calls to action).
2. **Search existing fact checks first.** Before the general web, search curated fact-check sources: Google Fact Check Explorer, then the fact-checkers listed in [references/sources.md](references/sources.md) for the user's country (for Germany: CORRECTIV.Faktencheck, dpa-Faktencheck, AFP Faktencheck, BR24 #Faktenfuchs, tagesschau Faktenfinder). Use key terms of the claim, names, and numbers. If a fact check exists, report its rating and date with a link, and check whether the post matches what was checked (same claim, same period).
3. **Find the original source.** Trace the quote, number, image or video back to where it first appeared (official statistic, study, press release, original article, full speech). Note if the post cuts, shortens, or moves it to another time or place. For images and video, use reverse image search or the verification tools in [references/sources.md](references/sources.md). Missing Content Credentials prove nothing.
4. **Find 2–3 outlets with different editorial lines** that reported the same event or number. Prefer outlets across the spectrum plus a public broadcaster or news agency. Note what each emphasises and what it leaves out. If only one camp's media covers the story, say so.
5. **Check a base rate if a trend is implied.** "More and more", "explodes", "every day", "record" imply a trend. Look up the aggregate number for the relevant period from an official statistics source ([references/sources.md](references/sources.md)): the total, the change, and known caveats of the statistic (e.g. a crime statistic counts suspects reported to police, not convictions). One case is not a trend.
6. **Name the techniques present.** Compare the post with [references/techniques.md](references/techniques.md). Name only techniques you can point to in the text, with the short quote that shows it. If none are present, say so.
7. **Ask what is missing from this post.** Context, time frame, the other side's argument, the denominator, who benefits from the framing, what the original source also said.

## Output

Use this structure, with links inline. Keep each section to a few bullets.

```
**Claim (neutral):** <one or two sentences>

**What sources confirm**
- <fact> — [source](url)

**What is disputed or unknown**
- <point, who disputes it, or "no data found"> — [source](url)

**Other views**
- <outlet A, its emphasis> — [link](url)
- <outlet B, its emphasis> — [link](url)

**Techniques spotted**
- <technique>: "<short quote from the post>"

**What's missing**
- <context the post leaves out>

You decide: share, add context, argue against, or drop it.
```

German headings: **Behauptung (neutral)** · **Was Quellen bestätigen** · **Was umstritten oder unbekannt ist** · **Andere Sichtweisen** · **Erkannte Techniken** · **Was fehlt** · closing line: "Du entscheidest: teilen, Kontext ergänzen, widersprechen oder liegen lassen."

## Edge cases

- **Nothing found anywhere:** say so in "What is disputed or unknown", list what you searched, and keep the closing line.
- **Satire or obvious joke:** say it appears to be satire and where it came from.
- **A claim about a person** (quote, alleged statement): look for the full original statement or recording; report if you could not find it.
- **Breaking news (last few hours):** say that early reports often change, and that fact checks may not exist yet.
- **The user asks "so is it true or not?"** on a contested political claim: restate what the sources and fact-checkers say, with links, and repeat that the judgment is theirs. For plain, uncontested facts (a date, whether a quote exists in a recording) you may state what the source shows.
- **The user wants help writing a reply:** offer a factual reply that adds context and links, without insults.
- **Health, safety or emergency claims:** point to the official authority (health ministry, police, civil protection) first.
