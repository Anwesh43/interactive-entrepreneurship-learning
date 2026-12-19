// Claude Code plugins, skills and connectors that can automate work for each track.
// Availability changes over time — confirm in Claude Code with `/plugin` (Discover tab).

export default [
  {
    group: 'Digital Marketing',
    items: [
      {
        name: 'Marketing (Anthropic)',
        by: 'Anthropic · anthropics/knowledge-work-plugins',
        what: 'Campaign plans, content drafts, email sequences, competitive briefs, brand review, performance reports and an SEO audit skill. Bundles connectors such as HubSpot, Klaviyo, Ahrefs, Similarweb, Amplitude, Canva and Notion.',
        install: ['/plugin marketplace add anthropics/knowledge-work-plugins', '/plugin install marketing@knowledge-work-plugins'],
        try: 'Use campaign-plan to plan a launch for my ICP, then email-sequence for a 3-email welcome flow.',
        url: 'https://github.com/anthropics/knowledge-work-plugins',
      },
      {
        name: 'Supermetrics Ads & Marketing Analytics',
        by: 'Supermetrics (partner)',
        what: 'Pulls Google Ads, Meta, LinkedIn, TikTok, GA4, Search Console and 150+ sources. Skills for ROAS reports, wasted spend, budget pacing, ad fatigue, funnel audits and weekly performance summaries.',
        install: ['Install from the Anthropic plugin directory: /plugin → Discover → "Supermetrics"'],
        try: 'Run a weekly-performance report and flag campaigns below break-even ROAS.',
        url: 'https://github.com/supermetrics-public/claude-marketing-plugin',
      },
      {
        name: 'AdCopilot (Google Ads, GA4, Search Console, GTM)',
        by: 'Atromx Intelligence (community)',
        what: 'Audits wasted spend, mines search terms for negatives, builds campaigns and fixes conversion tracking. Proposes each change before applying it.',
        install: ['/plugin → Discover → "AdCopilot"'],
        try: '/audit my Google Ads account and suggest negative keywords.',
      },
      {
        name: 'Analytics & Search Console Skills',
        by: 'Poptin (partner)',
        what: '20 skills for GA4 and Search Console: measurement plans, UTM & attribution, key events, funnels, explorations, indexing and performance reports.',
        install: ['/plugin → Discover → "Analytics & Search Console Skills"'],
        try: 'Create a GA4 measurement plan for my SaaS signup funnel.',
        url: 'https://github.com/email-marketing-skills-hub/analytics-search-console-skills',
      },
      {
        name: 'analytics-skills',
        by: 'Clamp (community)',
        what: 'Teaches Claude to read analytics like a senior analyst: traffic-change diagnosis, funnel quality, experiment result reading, anomaly detection.',
        install: ['/plugin → Discover → "analytics-skills"'],
        try: 'Use experiment-result-reader on my A/B test export.',
      },
    ],
  },
  {
    group: 'SEO',
    items: [
      {
        name: 'HarborRank SEO',
        by: 'HarborRank (community)',
        what: 'Keyword research, competitor gaps, local SEO / Google Maps rank, site audit, backlink prospecting, content briefs and a beginner-friendly SEO coach — on live Google data plus your Search Console & GA.',
        install: ['/plugin → Discover → "HarborRank SEO"'],
        try: 'Use seo-coach to build my first keyword plan for an SEO learning site.',
      },
      {
        name: 'SEO-AEO-GEO Ultimate',
        by: 'community',
        what: '27 skills covering technical SEO, schema, sitemaps, hreflang, images, Core Web Vitals and AI-search (AEO/GEO) optimisation — runs locally against your files.',
        install: ['/plugin → Discover → "SEO-AEO-GEO Ultimate"'],
        try: 'Run seo-technical and seo-schema on this repo\'s index.html.',
      },
      {
        name: 'rampstack-seo',
        by: 'RampStack (community)',
        what: 'Focused skills for keyword research, on-page and technical audits, content audits, traffic diagnosis and programmatic SEO.',
        install: ['/plugin → Discover → "rampstack-seo"'],
        try: 'Use seo-onpage to audit a landing page and rewrite its title and meta description.',
      },
    ],
  },
  {
    group: 'AI SEO (GEO / AEO)',
    items: [
      {
        name: 'HarborRank SEO: ai-search-visibility',
        by: 'HarborRank (community)',
        what: 'Its ai-search-visibility skill checks how your brand shows up in AI search answers, alongside keyword, competitor and schema skills.',
        install: ['/plugin → Discover → "HarborRank SEO"'],
        try: 'Use ai-search-visibility to see which competitors AI engines recommend instead of us.',
      },
      {
        name: 'SEO-AEO-GEO Ultimate',
        by: 'community',
        what: 'Skills including seo-geo, seo-aeo, ai-search-research, ai-visibility-monitor and seo-agentic for optimising pages for AI answer engines.',
        install: ['/plugin → Discover → "SEO-AEO-GEO Ultimate"'],
        try: 'Run seo-geo on this landing page and rewrite it answer-first.',
      },
      {
        name: 'rampstack-seo: seo-aeo-geo',
        by: 'RampStack (community)',
        what: 'An AI-search optimisation skill with content and programmatic-SEO companions.',
        install: ['/plugin → Discover → "rampstack-seo"'],
        try: 'Audit this article for AI citability and suggest question-style headings.',
      },
      {
        name: 'Ask Claude directly',
        by: 'Claude Code built-in',
        what: 'No plugin needed to generate robots.txt rules for AI bots, an llms.txt, Organization JSON-LD, or a prompt panel for visibility tracking. Review the output before publishing.',
        install: ['Built in'],
        try: 'Create an llms.txt for this repo and add Organization JSON-LD to index.html.',
      },
    ],
  },
  {
    group: 'Startup Finance',
    items: [
      {
        name: 'Finance (Anthropic)',
        by: 'Anthropic · anthropics/knowledge-work-plugins',
        what: 'Finance workflows from the same knowledge-work marketplace as the Marketing plugin (e.g. variance analysis, statements and reconciliations). Pair with the built-in xlsx skill to build models.',
        install: ['/plugin marketplace add anthropics/knowledge-work-plugins', '/plugin install finance@knowledge-work-plugins'],
        try: 'Build a 24-month SaaS financial model with base / upside / downside scenarios.',
        url: 'https://github.com/anthropics/knowledge-work-plugins',
      },
      {
        name: 'xlsx skill (built in)',
        by: 'Anthropic',
        what: 'Creates and edits real Excel models with formulas: runway, cap tables, unit economics, 3-statement models.',
        install: ['Available by default — just ask Claude for a spreadsheet.'],
        try: 'Create cap-table.xlsx modelling a $2M seed at $8M pre with a 10% pool.',
      },
      {
        name: 'pptx & dataviz skills (built in)',
        by: 'Anthropic',
        what: 'Turn your numbers into an investor pitch deck and consistent charts.',
        install: ['Available by default.'],
        try: 'Make a 10-slide seed pitch deck with a runway and MRR chart.',
      },
    ],
  },
  {
    group: 'Automating this learning repo',
    items: [
      {
        name: '/loop & scheduled tasks',
        by: 'Claude Code built-in',
        what: 'Run a prompt on a schedule — e.g. every Monday generate 5 new quiz questions per track and open a PR.',
        install: ['Ask Claude: "Schedule a weekly task that adds 5 new quiz questions per track and opens a PR"', '/loop 30m <prompt>  — for short recurring checks within a session'],
        try: 'Schedule a weekly content refresh.',
      },
      {
        name: 'Connectors: Canva, Figma, Product Hunt',
        by: 'MCP connectors',
        what: 'Canva/Figma for ad creatives and social images; Product Hunt to research competitors and plan a launch.',
        install: ['claude.ai → Settings → Connectors, or `claude mcp add` in the CLI'],
        try: 'Find 5 Product Hunt alternatives to my idea and summarise their positioning.',
      },
      {
        name: '/code-review & /security-review',
        by: 'Claude Code built-in',
        what: 'Review changes to this dashboard before merging.',
        install: ['Built in — run /code-review on a PR.'],
        try: '/code-review the latest PR.',
      },
      {
        name: 'skill-creator',
        by: 'Anthropic',
        what: 'Package your own repeatable workflow (e.g. "monthly SEO report for my site") as a reusable skill.',
        install: ['Built in — ask Claude to "create a skill that…"'],
        try: 'Create a skill that turns a Search Console CSV into my 5-line monthly SEO report.',
      },
    ],
  },
];
