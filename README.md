# 🚀 Entrepreneurship Lab — Interactive Learning Dashboard

An online dashboard for **learning and practising startup finance, SEO, AI SEO and digital marketing**.
Each module has a lesson built from well-known online references, hands-on practice tasks, an interactive tool and a quiz. Progress is saved in your browser's **localStorage**: no account, no backend.

## Features

- **4 tracks, 24 modules**
  - 💰 **Startup Finance**: financial statements, burn & runway, unit economics, forecasting, fundraising & SAFEs, cap tables
  - 🔎 **SEO**: how search works, keyword research, on-page, technical SEO & Core Web Vitals, structured data, links & measurement
  - 📣 **Digital Marketing**: positioning & ICP, AARRR & Bullseye, paid ads, content & email, analytics & UTMs, A/B testing
  - ✨ **AI SEO (GEO/AEO)**: how AI search works, writing content AI will cite, AI crawlers & llms.txt, entities & trust, measuring AI visibility, using AI responsibly
- **Lessons you must actually read.** A lesson counts as read only after you scroll to the end marker *and* spend a minimum reading time on the page. A reading-progress bar shows how far you've got.
- **Interactive quizzes.** You get one question at a time with shuffled options and instant feedback with explanations. Press keys 1–4 to answer, then review your answers and retry. A module's quiz unlocks once you've read its lesson, and you need 70 % to pass. There's also a ⚡ practice quiz of 10 random questions per track or across all tracks.
- **18 practice tools**: runway, LTV/CAC, break-even, MRR projection, cap table & SAFE, SERP preview, on-page SEO analyzer, organic traffic estimator, JSON-LD schema generator, UTM builder, ad metrics (ROAS/CPA), AARRR funnel, A/B significance & sample size, email metrics, and for AI SEO: an AI-crawler robots.txt builder, llms.txt generator, AI citability checker and AI visibility tracker.
- **Progress tracking**: per-module checklist (read → tasks → quiz), overall progress ring, daily streak, 12-week activity heatmap, notes per module, references marked as read, and tool usage. You can export, import and reset your progress as JSON.
- **Three themes**: 🌙 Dark (default), 🔮 Glass (futuristic frosted glass with an aurora background and neon accents) and ☀️ Light. The header button cycles through them and ⚙️ Settings has a picker. Your choice is remembered.
- **🤖 Claude Code plugins page**: plugins, skills and connectors that can automate the real work. See [docs/CLAUDE_CODE_PLUGINS.md](docs/CLAUDE_CODE_PLUGINS.md).

## Screenshots

| Dashboard (dark, default) | Dashboard (light) |
|---|---|
| ![Dashboard dark](docs/screenshots/01-dashboard-dark.png) | ![Dashboard light](docs/screenshots/10-dashboard-light.png) |

| Glass theme | Glass theme: quiz |
|---|---|
| ![Glass dashboard](docs/screenshots/12-glass-dashboard.png) | ![Glass quiz](docs/screenshots/14-glass-quiz.png) |

| Lesson: read to the end to complete | Interactive quiz with instant feedback |
|---|---|
| ![Lesson](docs/screenshots/04-lesson-locked.png) | ![Quiz](docs/screenshots/05-quiz.png) |

| Track progress | Runway calculator | On-page SEO analyzer |
|---|---|---|
| ![Track](docs/screenshots/02-track.png) | ![Runway](docs/screenshots/06-tool-runway.png) | ![On-page SEO](docs/screenshots/07-tool-onpage-seo.png) |

| AI SEO track | AI crawler robots.txt builder | AI citability checker |
|---|---|---|
| ![AI SEO dashboard](docs/screenshots/17-ai-seo-dashboard.png) | ![AI robots](docs/screenshots/20-ai-robots-tool.png) | ![AI citability](docs/screenshots/21-ai-citability-tool.png) |

| A/B test tool | Claude Code plugins | Mobile |
|---|---|---|
| ![A/B](docs/screenshots/08-tool-ab-test.png) | ![Plugins](docs/screenshots/09-plugins.png) | ![Mobile](docs/screenshots/11-mobile-quiz.png) |

## Run locally

This is a static site with no build step. ES modules need to be served over HTTP, not opened from `file://`:

```bash
npm start            # serves on http://localhost:5173 (uses npx serve)
# or
python3 -m http.server 5173
```

## Tests

The calculation helpers (`js/calc.js`) and the curriculum data are covered by Node's built-in test runner:

```bash
npm test
```

## Deploy (GitHub Pages)

`.github/workflows/pages.yml` deploys the site on every push to `main`. To turn it on, open **Settings → Pages → Build and deployment** and set the source to **GitHub Actions**.

## Project structure

```
index.html              App shell (nav, theme toggle)
css/styles.css          Dark/light theme tokens and components
js/app.js               Hash router and views (dashboard, track, lesson, quiz, tools, plugins, settings)
js/storage.js           localStorage progress store (key: iel.progress.v1)
js/ui.js                Interactive quiz engine, progress ring, toast
js/tools.js             Practice tool UIs
js/calc.js              Pure finance/SEO/marketing formulas (unit-tested)
js/data/*.js            Curriculum: lessons, references, tasks, quizzes, and the plugins list
tests/                  node --test suites
```

## Adding content

Add a module object to `js/data/<track>.js` with `id`, `title`, `level`, `summary`, `concepts`, `references`, `tasks`, `quiz` and `tool`. Module and task IDs must be unique, and `npm test` checks this.

## References

Each module links to the sources it was built from. They include Google Search Central, web.dev, the GEO research paper (Aggarwal et al.), OpenAI/Anthropic/Perplexity crawler docs, llmstxt.org, Moz, Ahrefs, Y Combinator, Paul Graham, a16z, David Skok's *For Entrepreneurs*, Carta, Investopedia, HubSpot Academy, Google Skillshop, Meta Blueprint, Evan Miller and others. Read the originals: this dashboard summarises them and doesn't replace them.
