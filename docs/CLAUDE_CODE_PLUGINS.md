# Claude Code plugins to automate the work

The dashboard teaches the concepts; these Claude Code plugins, skills and connectors can then do (or double-check) the real work. The same list is shown in the app under **🤖 Plugins**.

> Install plugins from inside Claude Code with `/plugin` (use the **Discover** tab to search the Anthropic plugin directory). Availability and names change over time — confirm there before installing. Third-party plugins that connect to ad accounts or analytics need you to sign in to those services.

## Digital Marketing

| Plugin | What it automates | Install | Try asking |
|---|---|---|---|
| **[Marketing (Anthropic)](https://github.com/anthropics/knowledge-work-plugins)**<br><sub>Anthropic · anthropics/knowledge-work-plugins</sub> | Campaign plans, content drafts, email sequences, competitive briefs, brand review, performance reports and an SEO audit skill. Bundles connectors such as HubSpot, Klaviyo, Ahrefs, Similarweb, Amplitude, Canva and Notion. | `/plugin marketplace add anthropics/knowledge-work-plugins`<br>`/plugin install marketing@knowledge-work-plugins` | _Use campaign-plan to plan a launch for my ICP, then email-sequence for a 3-email welcome flow._ |
| **[Supermetrics Ads & Marketing Analytics](https://github.com/supermetrics-public/claude-marketing-plugin)**<br><sub>Supermetrics (partner)</sub> | Pulls Google Ads, Meta, LinkedIn, TikTok, GA4, Search Console and 150+ sources. Skills for ROAS reports, wasted spend, budget pacing, ad fatigue, funnel audits and weekly performance summaries. | `Install from the Anthropic plugin directory: /plugin → Discover → "Supermetrics"` | _Run a weekly-performance report and flag campaigns below break-even ROAS._ |
| **AdCopilot (Google Ads, GA4, Search Console, GTM)**<br><sub>Atromx Intelligence (community)</sub> | Audits wasted spend, mines search terms for negatives, builds campaigns and fixes conversion tracking. Proposes each change before applying it. | `/plugin → Discover → "AdCopilot"` | _/audit my Google Ads account and suggest negative keywords._ |
| **[Analytics & Search Console Skills](https://github.com/email-marketing-skills-hub/analytics-search-console-skills)**<br><sub>Poptin (partner)</sub> | 20 skills for GA4 and Search Console: measurement plans, UTM & attribution, key events, funnels, explorations, indexing and performance reports. | `/plugin → Discover → "Analytics & Search Console Skills"` | _Create a GA4 measurement plan for my SaaS signup funnel._ |
| **analytics-skills**<br><sub>Clamp (community)</sub> | Teaches Claude to read analytics like a senior analyst: traffic-change diagnosis, funnel quality, experiment result reading, anomaly detection. | `/plugin → Discover → "analytics-skills"` | _Use experiment-result-reader on my A/B test export._ |

## SEO

| Plugin | What it automates | Install | Try asking |
|---|---|---|---|
| **HarborRank SEO**<br><sub>HarborRank (community)</sub> | Keyword research, competitor gaps, local SEO / Google Maps rank, site audit, backlink prospecting, content briefs and a beginner-friendly SEO coach — on live Google data plus your Search Console & GA. | `/plugin → Discover → "HarborRank SEO"` | _Use seo-coach to build my first keyword plan for an SEO learning site._ |
| **SEO-AEO-GEO Ultimate**<br><sub>community</sub> | 27 skills covering technical SEO, schema, sitemaps, hreflang, images, Core Web Vitals and AI-search (AEO/GEO) optimisation — runs locally against your files. | `/plugin → Discover → "SEO-AEO-GEO Ultimate"` | _Run seo-technical and seo-schema on this repo's index.html._ |
| **rampstack-seo**<br><sub>RampStack (community)</sub> | Focused skills for keyword research, on-page and technical audits, content audits, traffic diagnosis and programmatic SEO. | `/plugin → Discover → "rampstack-seo"` | _Use seo-onpage to audit a landing page and rewrite its title and meta description._ |

## AI SEO (GEO / AEO)

| Plugin | What it automates | Install | Try asking |
|---|---|---|---|
| **HarborRank SEO: ai-search-visibility**<br><sub>HarborRank (community)</sub> | Its ai-search-visibility skill checks how your brand shows up in AI search answers, alongside keyword, competitor and schema skills. | `/plugin → Discover → "HarborRank SEO"` | _Use ai-search-visibility to see which competitors AI engines recommend instead of us._ |
| **SEO-AEO-GEO Ultimate**<br><sub>community</sub> | Skills including seo-geo, seo-aeo, ai-search-research, ai-visibility-monitor and seo-agentic for optimising pages for AI answer engines. | `/plugin → Discover → "SEO-AEO-GEO Ultimate"` | _Run seo-geo on this landing page and rewrite it answer-first._ |
| **rampstack-seo: seo-aeo-geo**<br><sub>RampStack (community)</sub> | An AI-search optimisation skill with content and programmatic-SEO companions. | `/plugin → Discover → "rampstack-seo"` | _Audit this article for AI citability and suggest question-style headings._ |
| **Ask Claude directly**<br><sub>Claude Code built-in</sub> | No plugin needed to generate robots.txt rules for AI bots, an llms.txt, Organization JSON-LD, or a prompt panel for visibility tracking. Review the output before publishing. | `Built in` | _Create an llms.txt for this repo and add Organization JSON-LD to index.html._ |

## Startup Finance

| Plugin | What it automates | Install | Try asking |
|---|---|---|---|
| **[Finance (Anthropic)](https://github.com/anthropics/knowledge-work-plugins)**<br><sub>Anthropic · anthropics/knowledge-work-plugins</sub> | Finance workflows from the same knowledge-work marketplace as the Marketing plugin (e.g. variance analysis, statements and reconciliations). Pair with the built-in xlsx skill to build models. | `/plugin marketplace add anthropics/knowledge-work-plugins`<br>`/plugin install finance@knowledge-work-plugins` | _Build a 24-month SaaS financial model with base / upside / downside scenarios._ |
| **xlsx skill (built in)**<br><sub>Anthropic</sub> | Creates and edits real Excel models with formulas: runway, cap tables, unit economics, 3-statement models. | `Available by default — just ask Claude for a spreadsheet.` | _Create cap-table.xlsx modelling a $2M seed at $8M pre with a 10% pool._ |
| **pptx & dataviz skills (built in)**<br><sub>Anthropic</sub> | Turn your numbers into an investor pitch deck and consistent charts. | `Available by default.` | _Make a 10-slide seed pitch deck with a runway and MRR chart._ |

## Automating this learning repo

| Plugin | What it automates | Install | Try asking |
|---|---|---|---|
| **/loop & scheduled tasks**<br><sub>Claude Code built-in</sub> | Run a prompt on a schedule — e.g. every Monday generate 5 new quiz questions per track and open a PR. | `Ask Claude: "Schedule a weekly task that adds 5 new quiz questions per track and opens a PR"`<br>`/loop 30m <prompt>  — for short recurring checks within a session` | _Schedule a weekly content refresh._ |
| **Connectors: Canva, Figma, Product Hunt**<br><sub>MCP connectors</sub> | Canva/Figma for ad creatives and social images; Product Hunt to research competitors and plan a launch. | `claude.ai → Settings → Connectors, or `claude mcp add` in the CLI` | _Find 5 Product Hunt alternatives to my idea and summarise their positioning._ |
| **/code-review & /security-review**<br><sub>Claude Code built-in</sub> | Review changes to this dashboard before merging. | `Built in — run /code-review on a PR.` | _/code-review the latest PR._ |
| **skill-creator**<br><sub>Anthropic</sub> | Package your own repeatable workflow (e.g. "monthly SEO report for my site") as a reusable skill. | `Built in — ask Claude to "create a skill that…"` | _Create a skill that turns a Search Console CSV into my 5-line monthly SEO report._ |

## Suggested workflow

1. **Learn** a module in the dashboard (read → practise → quiz).
2. **Apply** it to your own startup with the matching plugin, e.g. after *On-Page SEO* run an SEO audit skill on your landing page; after *Paid Acquisition* run a ROAS / wasted-spend report.
3. **Check** the plugin's output against what you learned — the calculators in this app use the same formulas (LTV:CAC, ROAS, A/B significance…).
4. **Automate** the recurring parts (weekly marketing report, monthly SEO report) with scheduled tasks or a custom skill made with `skill-creator`.
