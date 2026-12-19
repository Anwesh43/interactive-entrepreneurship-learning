export default {
  id: 'seo',
  title: 'SEO',
  icon: '🔎',
  color: '#3b82f6',
  tagline: 'Get found on Google: intent, content, technical health and authority.',
  modules: [
    {
      id: 'seo-how-search-works',
      title: 'How Search Works',
      level: 'Beginner',
      summary:
        'Google discovers pages by crawling links and sitemaps, stores them in an index, and ranks indexed pages for each query. If a page is not crawlable and indexable, nothing else matters.',
      concepts: [
        ['Crawling', 'Googlebot follows links and sitemaps to discover URLs. robots.txt controls what can be crawled.'],
        ['Indexing', 'Google parses the page and decides whether to store it. noindex, duplicates and thin content may be excluded.'],
        ['Ranking', 'Hundreds of signals: relevance, quality/helpfulness, links, page experience, freshness, location.'],
        ['SERP features', 'Featured snippets, People Also Ask, local pack, images, video and AI overviews.'],
        ['E-E-A-T', 'Experience, Expertise, Authoritativeness, Trust — concepts from Google\'s quality rater guidelines.'],
      ],
      references: [
        { title: 'SEO Starter Guide', source: 'Google Search Central', url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide' },
        { title: 'In-depth guide to how Google Search works', source: 'Google Search Central', url: 'https://developers.google.com/search/docs/fundamentals/how-search-works' },
        { title: 'The Beginner\'s Guide to SEO', source: 'Moz', url: 'https://moz.com/beginners-guide-to-seo' },
      ],
      tasks: [
        { id: 'hs-1', text: 'Search "site:yourdomain.com" to see roughly how many pages Google indexed.' },
        { id: 'hs-2', text: 'Open any site\'s /robots.txt and explain each line.' },
        { id: 'hs-3', text: 'Set up Google Search Console for a site you own (or a free GitHub Pages site).' },
      ],
      quiz: [
        { q: 'Which file tells crawlers which paths they may crawl?', options: ['sitemap.xml', 'robots.txt', '.htaccess', 'manifest.json'], answer: 1, explain: 'robots.txt controls crawling; sitemaps help discovery.' },
        { q: 'A page with <meta name="robots" content="noindex"> will…', options: ['Rank higher', 'Be crawled but kept out of the index', 'Never be crawled', 'Show without a snippet'], answer: 1, explain: 'noindex removes it from results; Google must crawl it to see the tag.' },
        { q: 'What does the first "E" in E-E-A-T stand for?', options: ['Engagement', 'Experience', 'Efficiency', 'Exposure'], answer: 1, explain: 'Experience was added in 2022 to Expertise-Authoritativeness-Trust.' },
      ],
      tool: 'serp-preview',
    },
    {
      id: 'seo-keywords',
      title: 'Keyword Research & Search Intent',
      level: 'Beginner',
      summary:
        'Pick queries people actually search, that you can realistically rank for, and whose intent matches what your page offers. Intent beats volume.',
      concepts: [
        ['Search intent', 'Informational ("how to"), navigational (brand), commercial ("best X"), transactional ("buy X").'],
        ['Volume vs difficulty', 'High-volume head terms are competitive; long-tail terms convert well and are easier.'],
        ['SERP analysis', 'Look at what already ranks: format (list, guide, product page) reveals intent.'],
        ['Keyword clustering', 'Group closely related queries one page can satisfy; avoid cannibalisation.'],
        ['Traffic potential', 'Estimated clicks = volume × CTR at your expected position.'],
      ],
      references: [
        { title: 'Keyword Research for SEO: The Beginner\'s Guide', source: 'Ahrefs', url: 'https://ahrefs.com/blog/keyword-research/' },
        { title: 'Keyword research', source: 'Moz Beginner\'s Guide (Ch. 3)', url: 'https://moz.com/beginners-guide-to-seo/keyword-research' },
        { title: 'Google Trends', source: 'Google', url: 'https://trends.google.com/' },
        { title: 'Keyword Planner', source: 'Google Ads', url: 'https://ads.google.com/home/tools/keyword-planner/' },
      ],
      tasks: [
        { id: 'kw-1', text: 'List 20 seed keywords for a product idea and tag each with its intent.' },
        { id: 'kw-2', text: 'Check 3 of them in Google Trends and note seasonality.' },
        { id: 'kw-3', text: 'Use the Traffic Estimator to compare ranking #1 vs #5 for your best keyword.' },
      ],
      quiz: [
        { q: '"best project management software for startups" has which intent?', options: ['Navigational', 'Commercial investigation', 'Informational', 'Local'], answer: 1, explain: 'The searcher is comparing products before buying.' },
        { q: 'Why target long-tail keywords early?', options: ['Higher volume', 'Lower competition and clearer intent', 'Google prefers long URLs', 'They avoid robots.txt'], answer: 1, explain: 'Easier to rank and usually closer to a decision.' },
        { q: 'Best way to learn the intent for a keyword?', options: ['Guess', 'Look at the current top results', 'Count letters', 'Check domain age'], answer: 1, explain: 'Google already shows what format satisfies the query.' },
      ],
      tool: 'traffic-estimator',
    },
    {
      id: 'seo-on-page',
      title: 'On-Page SEO & Content',
      level: 'Intermediate',
      summary:
        'Help people and search engines understand a page: a descriptive title, a single clear H1, useful structured headings, descriptive alt text, internal links and content that genuinely answers the query.',
      concepts: [
        ['Title tag', 'Unique, descriptive, ~50–60 chars, primary topic near the start.'],
        ['Meta description', 'Not a ranking factor but affects CTR; ~120–160 chars, a pitch for the click.'],
        ['Headings', 'One H1 describing the page; H2/H3 outline the content.'],
        ['Helpful content', 'Written for people first: original, complete, demonstrates experience.'],
        ['Internal links', 'Descriptive anchor text passes context and helps discovery.'],
      ],
      references: [
        { title: 'Creating helpful, reliable, people-first content', source: 'Google Search Central', url: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content' },
        { title: 'Influencing your title links', source: 'Google Search Central', url: 'https://developers.google.com/search/docs/appearance/title-link' },
        { title: 'Control your snippets in search results', source: 'Google Search Central', url: 'https://developers.google.com/search/docs/appearance/snippet' },
        { title: 'On-Page SEO guide', source: 'Moz', url: 'https://moz.com/learn/seo/on-page-factors' },
      ],
      tasks: [
        { id: 'op-1', text: 'Paste the HTML of one of your pages into the On-Page Analyzer and fix 3 issues.' },
        { id: 'op-2', text: 'Rewrite a title and meta description in the SERP Preview until both are green.' },
        { id: 'op-3', text: 'Outline a 1,500-word article with H2/H3s for a keyword from the last module.' },
      ],
      quiz: [
        { q: 'How many H1s should a typical page have?', options: ['0', '1', '3', 'As many as possible'], answer: 1, explain: 'Multiple H1s aren\'t penalised, but one clear H1 is best practice.' },
        { q: 'The meta description mostly influences…', options: ['Ranking', 'Click-through rate', 'Crawl budget', 'Page speed'], answer: 1, explain: 'It is a snippet suggestion that sells the click.' },
        { q: 'Keyword stuffing is…', options: ['A ranking boost', 'A spam practice that can hurt', 'Required for indexing', 'The same as keyword research'], answer: 1, explain: 'Google\'s spam policies list keyword stuffing.' },
      ],
      tool: 'on-page',
    },
    {
      id: 'seo-technical',
      title: 'Technical SEO & Core Web Vitals',
      level: 'Intermediate',
      summary:
        'Technical SEO makes sure pages are fast, crawlable, indexable and not duplicated. Core Web Vitals measure real-user loading (LCP), responsiveness (INP) and visual stability (CLS).',
      concepts: [
        ['LCP', 'Largest Contentful Paint — good ≤ 2.5 s.'],
        ['INP', 'Interaction to Next Paint (replaced FID in 2024) — good ≤ 200 ms.'],
        ['CLS', 'Cumulative Layout Shift — good ≤ 0.1.'],
        ['Canonical tags', 'rel="canonical" names the preferred URL among duplicates.'],
        ['XML sitemap', 'Lists important URLs; submit in Search Console.'],
        ['Mobile-first indexing', 'Google uses the mobile version of a page for indexing and ranking.'],
      ],
      references: [
        { title: 'Web Vitals', source: 'web.dev', url: 'https://web.dev/articles/vitals' },
        { title: 'PageSpeed Insights', source: 'Google', url: 'https://pagespeed.web.dev/' },
        { title: 'Build and submit a sitemap', source: 'Google Search Central', url: 'https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap' },
        { title: 'Consolidate duplicate URLs (canonicalization)', source: 'Google Search Central', url: 'https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls' },
      ],
      tasks: [
        { id: 'ts-1', text: 'Run PageSpeed Insights on a site and note LCP, INP and CLS.' },
        { id: 'ts-2', text: 'Write a sitemap.xml by hand for a 5-page site.' },
        { id: 'ts-3', text: 'Find a duplicate-content example (http/https, www/non-www, ?utm) and choose the canonical.' },
      ],
      quiz: [
        { q: 'Which metric replaced FID as a Core Web Vital?', options: ['TTFB', 'INP', 'FCP', 'TBT'], answer: 1, explain: 'INP became a Core Web Vital in March 2024.' },
        { q: 'A "good" CLS score is at most…', options: ['0.1', '1', '2.5', '200'], answer: 0, explain: 'CLS ≤ 0.1 is good.' },
        { q: 'rel="canonical" is used to…', options: ['Block crawling', 'Indicate the preferred URL among duplicates', 'Speed up pages', 'Add structured data'], answer: 1, explain: 'It consolidates signals onto one URL.' },
      ],
      tool: 'on-page',
    },
    {
      id: 'seo-structured-data',
      title: 'Structured Data & Rich Results',
      level: 'Advanced',
      summary:
        'Schema.org markup in JSON-LD helps Google understand entities on a page and can make it eligible for rich results (FAQ, product, article, breadcrumbs, organization).',
      concepts: [
        ['JSON-LD', 'Google\'s recommended format: a <script type="application/ld+json"> block.'],
        ['schema.org types', 'Organization, Article, Product, FAQPage, BreadcrumbList, LocalBusiness…'],
        ['Rich results', 'Enhanced SERP appearances. Markup makes a page eligible, never guaranteed.'],
        ['Validation', 'Use the Rich Results Test and the Schema Markup Validator.'],
      ],
      references: [
        { title: 'Introduction to structured data markup', source: 'Google Search Central', url: 'https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data' },
        { title: 'Rich Results Test', source: 'Google', url: 'https://search.google.com/test/rich-results' },
        { title: 'Schema.org vocabulary', source: 'schema.org', url: 'https://schema.org/' },
        { title: 'Schema Markup Validator', source: 'schema.org', url: 'https://validator.schema.org/' },
      ],
      tasks: [
        { id: 'sd-1', text: 'Generate Organization JSON-LD for your startup with the Schema Generator.' },
        { id: 'sd-2', text: 'Validate it in the Rich Results Test or Schema Markup Validator.' },
        { id: 'sd-3', text: 'Find a competitor page with rich results and inspect its JSON-LD (view source).' },
      ],
      quiz: [
        { q: 'Google\'s recommended structured data format?', options: ['Microdata', 'RDFa', 'JSON-LD', 'XML'], answer: 2, explain: 'JSON-LD is easiest to maintain and recommended.' },
        { q: 'Adding valid structured data…', options: ['Guarantees rich results', 'Makes the page eligible for rich results', 'Is a direct ranking boost', 'Replaces the title tag'], answer: 1, explain: 'Eligibility only; Google decides whether to show them.' },
        { q: 'Which type marks up a company\'s logo and social profiles?', options: ['Article', 'Organization', 'Event', 'Recipe'], answer: 1, explain: 'Organization with logo and sameAs.' },
      ],
      tool: 'schema-generator',
    },
    {
      id: 'seo-links-measurement',
      title: 'Links, Authority & Measuring SEO',
      level: 'Advanced',
      summary:
        'Backlinks remain a strong signal of trust. Earn them with linkable assets, digital PR and partnerships. Measure impressions, clicks, CTR and position in Search Console, and conversions in analytics.',
      concepts: [
        ['Backlinks', 'Links from relevant, trusted sites act as votes. Quality ≫ quantity.'],
        ['Link spam', 'Buying links or link schemes violates Google spam policies.'],
        ['Linkable assets', 'Original research, free tools, templates and data studies attract links.'],
        ['Search Console Performance report', 'Queries, pages, impressions, clicks, CTR and average position.'],
        ['Low-CTR opportunities', 'High impressions + low CTR → rewrite titles/descriptions.'],
      ],
      references: [
        { title: 'Spam policies for Google web search', source: 'Google Search Central', url: 'https://developers.google.com/search/docs/essentials/spam-policies' },
        { title: 'Link building for SEO', source: 'Ahrefs', url: 'https://ahrefs.com/blog/link-building/' },
        { title: 'Search Console Performance report', source: 'Google Search Console Help', url: 'https://support.google.com/webmasters/answer/7576553' },
        { title: 'Google Search Console', source: 'Google', url: 'https://search.google.com/search-console/about' },
      ],
      tasks: [
        { id: 'lm-1', text: 'Brainstorm 3 linkable assets you could build for your startup.' },
        { id: 'lm-2', text: 'In Search Console, filter queries with >100 impressions and CTR <2 %.' },
        { id: 'lm-3', text: 'Write a 5-line monthly SEO report: clicks, impressions, top 3 queries, wins, next steps.' },
      ],
      quiz: [
        { q: 'Buying followed links to manipulate rankings is…', options: ['Recommended', 'A link scheme that violates spam policies', 'Required for new sites', 'Neutral'], answer: 1, explain: 'Paid links should be rel="sponsored".' },
        { q: 'A query with many impressions but low CTR suggests…', options: ['Remove the page', 'Improve the title/snippet', 'Block it in robots.txt', 'Nothing'], answer: 1, explain: 'You rank but aren\'t winning the click.' },
        { q: 'Which is a strong linkable asset?', options: ['A thin product page', 'An original data study', 'A login page', 'A 404 page'], answer: 1, explain: 'Original data gets cited and linked.' },
      ],
      tool: 'traffic-estimator',
    },
  ],
};
