# webmcp-content-site: WebMCP tools and a test agent for a static content site

Code for the blog post "WebMCP Took an Hour. Deciding What Agents May Take Is the Real Work" on
[schristoph.online](https://schristoph.online/blog/webmcp-what-agents-may-take/).

[WebMCP](https://developer.chrome.com/docs/ai/webmcp) lets a web page register tools that an AI
agent in the visitor's browser can call instead of clicking through the page. It is a W3C Web
Machine Learning Community Group draft, available in Chrome and Edge as an origin trial
(status as of December 2026). This folder has two parts:

| File | What it is |
|---|---|
| `webmcp.js` | Two read-only tools for a static site with a [Pagefind](https://pagefind.app) search index, plus an in-page call counter |
| `test_agent.py` | A small agent that uses only the tools a page registers, to check how an agent uses your tools before a real one does |

## webmcp.js

| Tool | What the agent gets |
|---|---|
| `search_posts(query, limit)` | Title, date, URL and a one-line description per matching post |
| `get_post_summary(url)` | The post's summary (TL;DR element, else meta description), date, tags, reading time. Never the full text |

Both run entirely in the visitor's tab. `get_post_summary` only fetches URLs on the same origin that
match `CONFIG.postPath`. The search description tells the agent to call `get_post_summary` next,
and the `outputSchema` says the same in the `url` field.

### Set it up

1. Edit the `CONFIG` block at the top (site name, topics, post path pattern, selectors).
2. Expose description and date to Pagefind in your templates, so search results carry them:
   ```html
   <meta name="description" content="..." data-pagefind-meta="description[content]">
   <time datetime="2026-12-19" data-pagefind-meta="date[datetime]">19 Dec 2026</time>
   ```
3. Add a small static file for the counter, e.g. `static/wm/t.txt` with the content `ok`.
4. Load the script on every page: `<script src="/js/webmcp.js" defer></script>`.
5. Optional, a form as a tool: add `toolname` and `tooldescription` to the form and
   `toolparamdescription` to its fields. Without `toolautosubmit` the agent only fills the form,
   and the person presses submit. Set `CONFIG.formTool` to the same name to count fills and submits.
   ```html
   <form toolname="subscribe_newsletter"
         tooldescription="Sign the reader up for the weekly email. Fills in the email address; the reader then presses Subscribe.">
     <input type="email" name="email" required
            toolparamdescription="The reader's email address. Ask the reader for it; never guess it.">
   </form>
   ```
   If the form loads a spam check (captcha) on focus, load it on the first key press or click
   instead: rendering the widget when the browser focuses the form aborted the agent's fill in our tests.
6. Visitors' Chrome only exposes the API with an origin-trial token. Register your origin at
   [Chrome Origin Trials (WebMCP)](https://developer.chrome.com/origintrials/#/register_trial/4163014905550602241)
   and add the token to the page head:
   ```html
   <meta http-equiv="origin-trial" content="YOUR_TOKEN">
   ```
   For local tests, enable `chrome://flags/#enable-webmcp-testing` instead and relaunch Chrome.

### Count the calls

Each call sends `GET /wm/t.txt?tool=<name>&step=<call|filled|reader-submit|agent-submit|cancel>&page=<path>`.
Nothing the visitor or the agent typed is sent, and no cookies (`credentials: 'omit'`). With CloudFront
standard logs in Athena, for example:

```sql
SELECT cs_uri_query, count(*) AS calls
FROM cloudfront_logs
WHERE cs_uri_stem = '/wm/t.txt'
GROUP BY 1 ORDER BY 2 DESC;
```

Anyone can request the counter URL, so treat the numbers as a rough signal. Mention the counter in
your privacy policy.

### Check it in the browser

With the flag or token active, open DevTools > Application > WebMCP to see the page's tools, or call
one in the console:

```js
const [t] = (await document.modelContext.getTools()).filter(x => x.name === 'search_posts');
await document.modelContext.executeTool(t, { query: 'agents', limit: 2 });
```

## test_agent.py

The model never sees the page's HTML or a screenshot. Per step it gets the page URL and title, the
tools the page registered, and one built-in tool, `open_page`, limited to the start URL's origin.
Everything it does on the site goes through WebMCP. It runs Chrome with WebMCP enabled
(`--enable-features=WebMCP,WebMCPTesting`) and a model on Amazon Bedrock through the Converse API.

Requirements: Google Chrome, [uv](https://docs.astral.sh/uv/), AWS credentials with access to a
Bedrock model that supports tool use.

```bash
uv run --with playwright --with boto3 python test_agent.py \
  --start http://localhost:1313/blog/ \
  --task "Find the most relevant post on agent payments and tell me in three bullets what it covers."
```

Options: `--headed` shows the browser, `--video` records it, `--slow 2000` pauses after each tool call,
`--model` / `WEBMCP_AGENT_MODEL` picks the Bedrock model, `--region` / `AWS_REGION` the region,
`--profile` the AWS profile.

Each run writes `runs/<timestamp>/` with `transcript.md` (readable), `trace.jsonl` (every model turn
and tool call) and, with `--video`, a screen recording. The transcript ends with the counter requests
the page sent during the run.

A declarative form tool's call only settles when the person submits. The agent waits 6 seconds,
then reports the form as filled and tells the user to submit it.

## Notes

- WebMCP changes often. As of December 2026 Chrome uses `document.modelContext` (older guides use
  `navigator.modelContext`), `executeTool()` takes an object (Chrome 155+), `outputSchema` needs
  Chrome 159+, and the explainer already shows a redesigned API. Keep all WebMCP code in one file.
- Tool descriptions and results are read by the model: write them as the agent's only documentation,
  and keep them short (Chrome suggests at most 500 characters per tool description and 1,500 per output).
- Tool output goes to the agent's model provider. Decide per tool what an agent may take.

## License

MIT, see the repository's [LICENSE](../LICENSE).
