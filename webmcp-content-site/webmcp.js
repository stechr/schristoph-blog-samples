/* WebMCP tools for a static content site (blog, docs, magazine).

   WebMCP is a proposed browser API (W3C Web Machine Learning Community Group draft;
   Chrome and Edge origin trials as of December 2026). A page registers tools that an
   AI agent in the visitor's browser can call instead of clicking through the page.
     Spec:        https://webmachinelearning.github.io/webmcp/
     Chrome docs: https://developer.chrome.com/docs/ai/webmcp

   Progressive enhancement: without document.modelContext this file does nothing.

   Tools:
   - search_posts (read-only): searches the site's Pagefind index (https://pagefind.app)
     in the page; returns title, date, URL and a one-line description per post.
   - get_post_summary (read-only): fetches one post page and returns its summary (a TL;DR
     element if present, else the meta description), date, tags and reading time. Never
     the article text: a reader who wants it opens the page.
   - counting for one optional declarative form tool (toolname attribute, see README).

   Counter: browser agents' tool calls look like ordinary visits in server logs. Each
   call sends one GET to a small static file with the tool name, the step and the page
   in the query string, and nothing the visitor or the agent typed. Count the requests
   in your CDN or server access logs.

   Edit the CONFIG block for your site, then load the file on every page:
     <script src="/js/webmcp.js" defer></script>                                        */
(function () {
  'use strict';

  var CONFIG = {
    siteName: 'example.com',
    topics: 'web development, cloud architecture and AI agents',   // for the search description
    postPath: /^\/(blog|weekly)\/[^/]+\/?$/,                     // which URLs count as posts
    pagefindModule: '/pagefind/pagefind.js',                       // default Pagefind output
    counterUrl: '/wm/t.txt',                                       // any small static file
    select: { tldr: '.tldr', tldrPrefix: /^\s*TL;DR:\s*/, date: 'time[datetime]',
              body: '.prose', tags: '.tags a' },
    formTool: 'subscribe_newsletter'                               // '' if you have no form tool
  };

  var mc = document.modelContext;
  if (!mc || typeof mc.registerTool !== 'function') return;

  // ---- measurement ---------------------------------------------------------
  function report(tool, step) {
    try {
      fetch(CONFIG.counterUrl + '?tool=' + encodeURIComponent(tool) + '&step=' + encodeURIComponent(step) +
            '&page=' + encodeURIComponent(location.pathname),
            { method: 'GET', cache: 'no-store', credentials: 'omit', keepalive: true })
        .catch(function () {});
    } catch (e) { /* never break the page for a counter */ }
  }

  // ---- search_posts --------------------------------------------------------
  var pagefind = null;
  function loadPagefind() {
    if (!pagefind) {
      pagefind = import(CONFIG.pagefindModule).then(function (pf) {
        return (typeof pf.init === 'function') ? Promise.resolve(pf.init()).then(function () { return pf; }) : pf;
      });
      pagefind.catch(function () { pagefind = null; });
    }
    return pagefind;
  }

  function plain(html) {
    var d = document.createElement('div');
    d.innerHTML = html || '';
    return (d.textContent || '').replace(/\s+/g, ' ').trim();
  }

  function short(text, n) {
    text = (text || '').replace(/\s+/g, ' ').trim();
    return text.length > n ? text.slice(0, n - 3).replace(/\s+\S*$/, '') + '...' : text;
  }

  var searchTool = {
    name: 'search_posts',
    description: 'Search the posts on ' + CONFIG.siteName + ' (' + CONFIG.topics + ') by keywords. ' +
      'Returns matching posts ' +
      'with title, date, URL and a one-line description. To learn more about one post, call ' +
      'get_post_summary with its URL.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Search words, for example "agent evaluation".' },
        limit: { type: 'integer', minimum: 1, maximum: 5, default: 3,
                 description: 'How many posts to return (1-5).' }
      },
      required: ['query']
    },
    outputSchema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          title: { type: 'string' },
          date: { type: 'string', description: 'Publication date, YYYY-MM-DD' },
          url: { type: 'string', description: 'Pass this to get_post_summary' },
          description: { type: 'string' }
        },
        required: ['title', 'url']
      }
    },
    annotations: { readOnlyHint: true },
    execute: function (args) {
      var query = String((args && args.query) || '').trim();
      var limit = Math.min(5, Math.max(1, parseInt(args && args.limit, 10) || 3));
      report('search_posts', 'call');
      if (!query) return Promise.resolve([]);
      return loadPagefind()
        .then(function (pf) { return pf.search(query); })
        .then(function (res) {
          var hits = (res && res.results) || [];
          return Promise.all(hits.slice(0, limit * 2).map(function (r) { return r.data(); }));
        })
        .then(function (items) {
          return items
            .filter(function (it) { return it && it.url && CONFIG.postPath.test(it.url.split(/[?#]/)[0]); })
            .slice(0, limit)
            .map(function (it) {
              var m = it.meta || {};
              return {
                title: m.title || it.url,
                date: (m.date || '').slice(0, 10),
                url: new URL(it.url, location.origin).href,
                description: short(m.description || plain(it.excerpt), 160)
              };
            });
        });
    }
  };

  // ---- get_post_summary ----------------------------------------------------
  // Reads the post page the reader could open (same origin, CONFIG.postPath only)
  // and returns its own summary: the TL;DR box if the post has one, else the
  // description. Never the article text: a reader who wants the argument comes to
  // the page.
  var summaryTool = {
    name: 'get_post_summary',
    description: 'Get the summary of one post on ' + CONFIG.siteName + ': its TL;DR (or description), ' +
      'date, tags and reading time. Use a URL returned by search_posts. Returns no full text; ' +
      'send the reader to the URL to read the post.',
    inputSchema: {
      type: 'object',
      properties: {
        url: { type: 'string', description: 'Post URL or path, as returned by search_posts' }
      },
      required: ['url']
    },
    outputSchema: {
      type: 'object',
      properties: {
        title: { type: 'string' }, date: { type: 'string' }, url: { type: 'string' },
        summary: { type: 'string' }, tags: { type: 'array', items: { type: 'string' } },
        reading_minutes: { type: 'integer' }
      },
      required: ['title', 'url', 'summary']
    },
    annotations: { readOnlyHint: true },
    execute: function (args) {
      var u;
      try { u = new URL(String((args && args.url) || ''), location.origin); } catch (e) { u = null; }
      if (!u || u.origin !== location.origin || !CONFIG.postPath.test(u.pathname)) {
        return Promise.resolve({ error: 'Give the URL of a post on this site (from search_posts).' });
      }
      var path = u.pathname.replace(/\/?$/, '/');
      report('get_post_summary', 'call');
      return fetch(path, { credentials: 'omit' })
        .then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.text(); })
        .then(function (html) {
          var doc = new DOMParser().parseFromString(html, 'text/html');
          var q = function (sel) { return doc.querySelector(sel); };
          var tldr = q(CONFIG.select.tldr);
          var text = tldr ? tldr.textContent.replace(CONFIG.select.tldrPrefix, '').replace(/\s*\[\d+\]/g, '') : '';
          var meta = q('meta[name="description"]');
          var time = q(CONFIG.select.date);
          var words = ((q(CONFIG.select.body) || {}).textContent || '').split(/\s+/).filter(Boolean).length;
          return {
            title: ((q('h1') || {}).textContent || '').trim(),
            date: time ? time.getAttribute('datetime').slice(0, 10) : '',
            url: location.origin + path,
            summary: short(text || (meta && meta.getAttribute('content')) || '', 700),
            tags: Array.prototype.map.call(doc.querySelectorAll(CONFIG.select.tags), function (a) { return a.textContent.trim(); }).slice(0, 8),
            reading_minutes: Math.max(1, Math.round(words / 230))
          };
        })
        .catch(function () { return { error: 'No post found at ' + path }; });
    }
  };

  var ready = Promise.all([searchTool, summaryTool].map(function (t) {
    return Promise.resolve(mc.registerTool(t)).catch(function () {});
  }));
  if (typeof mc.waitForToolsUntil === 'function') { mc.waitForToolsUntil(ready); }

  // ---- counting a declarative form tool ------------------------------------
  // Chrome fires toolactivated / toolcancel on document.modelContext (Chrome 156+)
  // when an agent has filled or cancelled a declarative form.
  if (!CONFIG.formTool) return;
  var filled = false;
  if (typeof mc.addEventListener === 'function') {
    mc.addEventListener('toolactivated', function (e) {
      if (e && e.toolName === CONFIG.formTool) { filled = true; report(CONFIG.formTool, 'filled'); }
    });
    mc.addEventListener('toolcancel', function (e) {
      if (e && e.toolName === CONFIG.formTool) { filled = false; report(CONFIG.formTool, 'cancel'); }
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll('form[toolname="' + CONFIG.formTool + '"]'), function (form) {
    form.addEventListener('submit', function (e) {
      if (e.agentInvoked) { report(CONFIG.formTool, 'agent-submit'); }
      else if (filled) { report(CONFIG.formTool, 'reader-submit'); filled = false; }
    });
  });
})();
