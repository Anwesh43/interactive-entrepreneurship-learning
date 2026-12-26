export default {
  id: 'ai-seo',
  title: 'AI SEO',
  icon: '✨',
  color: '#8b5cf6',
  tagline: 'Get cited by AI search: Google AI Overviews, ChatGPT, Perplexity and Claude.',
  modules: [
    {
      id: 'ai-how-it-works',
      title: 'How AI Search Works',
      level: 'Beginner',
      summary:
        'AI search engines answer with a generated summary and a few cited sources instead of ten blue links. Most use retrieval-augmented generation: they search an index (their own, Google\'s or Bing\'s), pull passages from top pages, and have a language model write an answer that links to the passages it used.',
      concepts: [
        ['AI Overviews & AI Mode', 'Google\'s generated answers at the top of results, and a conversational search mode. Both draw on Google\'s normal index and ranking systems.'],
        ['Retrieval-augmented generation (RAG)', 'The model retrieves fresh web passages, then writes an answer grounded in them. If you are not retrieved, you cannot be cited.'],
        ['Query fan-out', 'One question is split into many sub-queries in the background. Pages that answer specific sub-questions clearly can be cited even if they don\'t rank for the main query.'],
        ['Citations vs. clicks', 'Being cited builds visibility and trust, but AI answers often satisfy the user without a click. Track both.'],
        ['Training data vs. live retrieval', 'What a model "knows" comes from training data (months old); what it cites comes from live retrieval. They have different crawlers and opt-outs.'],
      ],
      references: [
        { title: 'AI features and your website', source: 'Google Search Central', url: 'https://developers.google.com/search/docs/appearance/ai-features' },
        { title: 'Top ways to ensure your content performs well in Google\'s AI experiences on Search', source: 'Google Search Central Blog', url: 'https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search' },
        { title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks', source: 'Lewis et al. (arXiv)', url: 'https://arxiv.org/abs/2005.11401' },
      ],
      tasks: [
        { id: 'aw-1', text: 'Ask the same question in Google (AI Overview), ChatGPT search and Perplexity. List which sites each one cites.' },
        { id: 'aw-2', text: 'For one cited page, find the exact passage the AI used. What made it easy to quote?' },
        { id: 'aw-3', text: 'Write 5 sub-questions a fan-out might generate for "best CRM for a 5-person startup".' },
      ],
      quiz: [
        { q: 'In retrieval-augmented generation, what happens before the model writes its answer?', options: ['It trains on your page', 'It retrieves relevant passages from an index', 'It asks the user for sources', 'It checks your robots.txt for keywords'], answer: 1, explain: 'RAG retrieves documents first and grounds the generated answer in them, which is why retrieval = eligibility for citation.' },
        { q: 'Google\'s AI Overviews select sources from…', options: ['A separate AI-only index', 'Google\'s regular Search index and ranking systems', 'Only Wikipedia', 'Paid placements'], answer: 1, explain: 'Google says pages must be indexed and eligible for a snippet in Search to appear as a supporting link; there are no extra technical requirements.' },
        { q: '"Query fan-out" means…', options: ['Spamming many keywords', 'Splitting one question into many background sub-queries', 'Sharing results on social media', 'Showing ads for related queries'], answer: 1, explain: 'AI Mode and similar systems issue related sub-queries and combine the results.' },
      ],
      tool: 'ai-citability',
    },
    {
      id: 'ai-geo',
      title: 'GEO & AEO: Writing Content AI Will Cite',
      level: 'Intermediate',
      summary:
        'Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO) are about making your content the easiest, most trustworthy passage to quote. The 2023 GEO research paper found that adding citations, quotations from experts and statistics noticeably increased how often a source appeared in generated answers, while keyword stuffing did not help.',
      concepts: [
        ['Answer first', 'Put a direct, self-contained answer (40–60 words) right under the heading that asks the question, then expand.'],
        ['Quotable facts', 'Specific numbers, dates, definitions and named sources are easier for a model to extract and attribute.'],
        ['Question-shaped headings', 'H2/H3s that mirror how people ask ("How much runway do I need?") map cleanly to sub-queries.'],
        ['Structure', 'Short paragraphs, lists, tables and comparison sections can be lifted as standalone chunks.'],
        ['Original information', 'First-hand experience, proprietary data and unique examples give AI a reason to cite you over a generic page.'],
        ['Freshness signals', 'Visible "last updated" dates and current figures matter for time-sensitive questions.'],
      ],
      references: [
        { title: 'GEO: Generative Engine Optimization', source: 'Aggarwal et al., KDD 2024 (arXiv)', url: 'https://arxiv.org/abs/2311.09735' },
        { title: 'Creating helpful, reliable, people-first content', source: 'Google Search Central', url: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content' },
        { title: 'AI SEO guide', source: 'Ahrefs', url: 'https://ahrefs.com/blog/ai-seo/' },
        { title: 'What is generative engine optimization (GEO)?', source: 'Search Engine Land', url: 'https://searchengineland.com/guide/what-is-generative-engine-optimization' },
      ],
      tasks: [
        { id: 'geo-1', text: 'Rewrite the intro of one of your pages so the first 50 words directly answer its main question.' },
        { id: 'geo-2', text: 'Run the page through the AI Citability Checker and fix the two weakest checks.' },
        { id: 'geo-3', text: 'Add one original statistic or example you can personally vouch for, with its source.' },
      ],
      quiz: [
        { q: 'According to the GEO paper, which edits tended to increase visibility in generative answers?', options: ['Keyword stuffing', 'Adding statistics, quotations and cited sources', 'Longer meta keywords tags', 'Hiding text for bots'], answer: 1, explain: 'Statistics, quotations and citations improved visibility; keyword stuffing did not.' },
        { q: 'What is the "answer-first" pattern?', options: ['Putting the FAQ at the bottom', 'A direct, self-contained answer right after the question heading', 'Answering in the meta description only', 'Starting every page with "Answer:"'], answer: 1, explain: 'A concise answer near the top is easy to retrieve and quote; details follow.' },
        { q: 'Why does original information help with AI citations?', options: ['AI only cites new domains', 'It gives the model a unique fact it can\'t get from other pages', 'It bypasses robots.txt', 'It is required for indexing'], answer: 1, explain: 'If ten pages say the same thing, any one can be cited; a unique data point makes you the source.' },
      ],
      tool: 'ai-citability',
    },
    {
      id: 'ai-crawlers',
      title: 'AI Crawlers, robots.txt & llms.txt',
      level: 'Intermediate',
      summary:
        'Each AI company runs different bots for different jobs: some collect training data, some fetch pages for live search answers, and some fetch a page when a user asks about it. You can allow or block each one in robots.txt. Blocking a search bot removes you from that engine\'s answers; blocking a training bot doesn\'t.',
      concepts: [
        ['Search / answer bots', 'OAI-SearchBot (ChatGPT search), PerplexityBot, Claude-SearchBot. Block them and you won\'t appear as a source in those products.'],
        ['User-triggered fetchers', 'ChatGPT-User, Perplexity-User, Claude-User fetch a page because a user asked. They may not follow robots.txt the same way, since they act for a person.'],
        ['Training crawlers', 'GPTBot (OpenAI), ClaudeBot (Anthropic), CCBot (Common Crawl), Applebot-Extended. Blocking opts out of future model training.'],
        ['Google-Extended', 'A robots.txt token, not a separate crawler. It controls use of your content for Gemini training and grounding; it does not affect Google Search or AI Overviews.'],
        ['JavaScript rendering', 'Many AI crawlers don\'t run JavaScript. Server-render important content or it may be invisible to them.'],
        ['llms.txt', 'A proposed Markdown file at /llms.txt that summarizes your site and links key pages for LLMs. It\'s an emerging convention; Google says you don\'t need it for AI Overviews.'],
      ],
      references: [
        { title: 'Overview of OpenAI crawlers', source: 'OpenAI', url: 'https://platform.openai.com/docs/bots' },
        { title: 'Google\'s common crawlers (incl. Google-Extended)', source: 'Google Search Central', url: 'https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers' },
        { title: 'Perplexity crawlers', source: 'Perplexity', url: 'https://docs.perplexity.ai/guides/bots' },
        { title: 'Does Anthropic crawl data from the web, and how can site owners block the crawler?', source: 'Anthropic Help Center', url: 'https://support.anthropic.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler' },
        { title: 'The /llms.txt file proposal', source: 'llmstxt.org', url: 'https://llmstxt.org/' },
      ],
      tasks: [
        { id: 'cr-1', text: 'Open the robots.txt of three sites you know. Which AI bots does each allow or block?' },
        { id: 'cr-2', text: 'Use the AI Crawler robots.txt Builder to write a policy: allow search bots, decide on training bots.' },
        { id: 'cr-3', text: 'Disable JavaScript in your browser and load your homepage. Is the main content still there?' },
        { id: 'cr-4', text: 'Draft an llms.txt for your site with the llms.txt Generator.' },
      ],
      quiz: [
        { q: 'You block GPTBot but allow OAI-SearchBot. What happens?', options: ['You disappear from ChatGPT search', 'Your content is opted out of OpenAI training but can still appear in ChatGPT search', 'Nothing — they are the same bot', 'Google de-indexes you'], answer: 1, explain: 'GPTBot is for training; OAI-SearchBot fetches pages for ChatGPT search results.' },
        { q: 'Blocking Google-Extended in robots.txt…', options: ['Removes you from Google Search', 'Removes you from AI Overviews', 'Opts out of Gemini model training/grounding without affecting Search', 'Blocks Googlebot from images'], answer: 2, explain: 'Google-Extended doesn\'t affect inclusion or ranking in Google Search, including AI Overviews.' },
        { q: 'Why does server-side rendering matter for AI crawlers?', options: ['It makes pages longer', 'Many AI crawlers don\'t execute JavaScript', 'It is required by llms.txt', 'It changes your robots.txt'], answer: 1, explain: 'Content injected only by client-side JS may never be seen by those bots.' },
      ],
      tool: 'ai-robots',
    },
    {
      id: 'ai-entities',
      title: 'Entities, Brand & Trust Signals for LLMs',
      level: 'Intermediate',
      summary:
        'Language models answer in terms of entities: companies, products, people and concepts, and how they relate. The clearer and more consistent the web\'s picture of your brand, the more likely an AI describes and recommends it accurately.',
      concepts: [
        ['Entity clarity', 'Say plainly what you are, for whom, and in which category, using the same wording everywhere.'],
        ['Structured data', 'Organization, Product, Person and sameAs links in JSON-LD connect your site to your profiles and knowledge-graph entries.'],
        ['Third-party mentions', 'Reviews, comparisons, podcasts, Reddit threads and press. AI answers often lean on what others say about you, not just your own site.'],
        ['Knowledge bases', 'Wikidata, Wikipedia (only if genuinely notable), Crunchbase and industry directories help disambiguate your brand.'],
        ['E-E-A-T', 'Named authors with real credentials, first-hand experience and transparent sourcing make content safer for an AI to cite.'],
      ],
      references: [
        { title: 'Introduction to structured data markup', source: 'Google Search Central', url: 'https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data' },
        { title: 'Organization structured data', source: 'Google Search Central', url: 'https://developers.google.com/search/docs/appearance/structured-data/organization' },
        { title: 'Wikidata: Introduction', source: 'Wikidata', url: 'https://www.wikidata.org/wiki/Wikidata:Introduction' },
        { title: 'Search Quality Rater Guidelines (E-E-A-T)', source: 'Google', url: 'https://services.google.com/fh/files/misc/hsw-sqrg.pdf' },
      ],
      tasks: [
        { id: 'en-1', text: 'Ask ChatGPT, Claude and Perplexity "What is <your brand>?" Note anything wrong or missing.' },
        { id: 'en-2', text: 'Write a one-sentence brand definition and use it identically on your site, LinkedIn and directories.' },
        { id: 'en-3', text: 'Add Organization JSON-LD with sameAs links (use the Schema Generator in the SEO track).' },
      ],
      quiz: [
        { q: 'What does the sameAs property in Organization schema do?', options: ['Marks duplicate pages', 'Links your entity to its official profiles elsewhere', 'Sets the canonical URL', 'Translates the page'], answer: 1, explain: 'sameAs points to your social and knowledge-base profiles, helping systems connect them to one entity.' },
        { q: 'Why do third-party mentions matter for AI answers?', options: ['They are paid links', 'AI systems often summarize what reviews and comparisons say about a brand', 'They replace robots.txt', 'They increase crawl budget'], answer: 1, explain: '"Best X for Y" answers frequently draw on comparisons, reviews and forums.' },
        { q: 'When should a startup create a Wikipedia page about itself?', options: ['Always, on day one', 'Only if it meets Wikipedia\'s notability guidelines with independent coverage', 'Whenever it launches a feature', 'Never mention Wikipedia'], answer: 1, explain: 'Self-promotional articles get deleted; independent, reliable coverage is required.' },
      ],
      tool: 'ai-visibility',
    },
    {
      id: 'ai-measurement',
      title: 'Measuring AI Search Visibility',
      level: 'Advanced',
      summary:
        'AI visibility is harder to measure than rankings. Combine three views: referral traffic from AI assistants in your analytics, Google\'s AI feature data inside Search Console, and a fixed panel of prompts you re-test regularly to track mention rate, citation rate and share of voice versus competitors.',
      concepts: [
        ['AI referral traffic', 'Segment GA4 sessions whose source matches chatgpt.com, perplexity.ai, claude.ai, gemini.google.com or copilot.microsoft.com.'],
        ['Search Console', 'Clicks and impressions from AI Overviews and AI Mode are counted in the regular Web search-type Performance report.'],
        ['Prompt panel', 'A fixed list of 20–50 buyer-style prompts, run monthly on each engine, logging whether you are mentioned and cited.'],
        ['Share of voice', 'Your mentions ÷ (your mentions + competitor mentions) across the panel.'],
        ['Variance', 'AI answers vary run to run. Repeat prompts and look at trends, not single results.'],
      ],
      references: [
        { title: 'AI features and your website (reporting section)', source: 'Google Search Central', url: 'https://developers.google.com/search/docs/appearance/ai-features' },
        { title: 'Search Console Performance report', source: 'Google Search Console Help', url: 'https://support.google.com/webmasters/answer/7576553' },
        { title: '[GA4] Create and edit segments', source: 'Google Analytics Help', url: 'https://support.google.com/analytics/answer/9304353' },
        { title: 'Bing Webmaster Tools', source: 'Microsoft Bing', url: 'https://www.bing.com/webmasters/about' },
      ],
      tasks: [
        { id: 'me-1', text: 'Create a GA4 exploration segment using the AI referral regex from the Visibility Tracker.' },
        { id: 'me-2', text: 'Write a 20-prompt panel that a buyer in your market might ask.' },
        { id: 'me-3', text: 'Run the panel on two engines and enter the results in the AI Visibility Tracker.' },
      ],
      quiz: [
        { q: 'Where do AI Overview clicks appear in Google Search Console?', options: ['A separate "AI" property', 'Inside the regular Web search-type Performance report', 'They are not reported at all', 'Only in Google Ads'], answer: 1, explain: 'Google includes AI feature traffic in the overall Web search data.' },
        { q: 'You were mentioned in 12 answers; competitors in 36. Share of voice?', options: ['33 %', '25 %', '12 %', '48 %'], answer: 1, explain: '12 / (12 + 36) = 25 %.' },
        { q: 'Why repeat the same prompts several times?', options: ['To train the model', 'AI answers vary between runs, so single results are noisy', 'Engines charge per prompt', 'It improves your ranking'], answer: 1, explain: 'Generated answers are non-deterministic; trends over repeated runs are more reliable.' },
      ],
      tool: 'ai-visibility',
    },
    {
      id: 'ai-tools-responsibly',
      title: 'Using AI for SEO, Responsibly',
      level: 'Advanced',
      summary:
        'AI is a powerful SEO assistant for research, clustering, outlines, schema and audits. Google\'s position is that how content is made matters less than whether it\'s helpful, but mass-producing pages mainly to manipulate rankings is "scaled content abuse", whether a human or AI writes them.',
      concepts: [
        ['Google on AI content', 'Rewards helpful, original content however it\'s produced; AI used primarily to manipulate rankings violates spam policies.'],
        ['Scaled content abuse', 'Generating many low-value pages (AI, templates or people) to rank is a spam-policy violation.'],
        ['Good AI uses', 'Keyword clustering, content briefs, outline drafts, FAQ ideas, schema generation, log and audit analysis.'],
        ['Human in the loop', 'Fact-check every claim, add first-hand experience, and edit for your voice before publishing.'],
        ['Disclosure', 'Consider telling readers how AI was used, especially where they\'d reasonably expect to know (Google suggests "Who, How, Why").'],
      ],
      references: [
        { title: 'Google Search\'s guidance about AI-generated content', source: 'Google Search Central Blog', url: 'https://developers.google.com/search/blog/2023/02/google-search-and-ai-content' },
        { title: 'Spam policies: scaled content abuse', source: 'Google Search Central', url: 'https://developers.google.com/search/docs/essentials/spam-policies#scaled-content' },
        { title: 'Using generative AI content on your website', source: 'Google Search Central', url: 'https://developers.google.com/search/docs/fundamentals/using-gen-ai-content' },
      ],
      tasks: [
        { id: 'rt-1', text: 'Use an AI assistant to cluster 30 keywords into topics. Check and correct its groupings by hand.' },
        { id: 'rt-2', text: 'Generate a content brief with AI, then add 3 things only you know from experience.' },
        { id: 'rt-3', text: 'Write a short "How we create content" note for your site (who, how, why).' },
      ],
      quiz: [
        { q: 'What is Google\'s stance on AI-generated content?', options: ['Always penalized', 'Judged on helpfulness; using it mainly to manipulate rankings is spam', 'Always ranked higher', 'Must be labeled or it is de-indexed'], answer: 1, explain: 'Google focuses on quality, not production method, but scaled manipulative content violates policy.' },
        { q: '"Scaled content abuse" applies to…', options: ['Only AI-written pages', 'Many low-value pages made mainly to rank, by any method', 'Any site over 1,000 pages', 'Translated content'], answer: 1, explain: 'The policy is method-agnostic: AI, templates or people.' },
        { q: 'Which is a good, low-risk use of AI in SEO?', options: ['Publishing 500 unedited AI articles', 'Drafting a content brief that a human expert edits', 'Generating fake reviews', 'Auto-spinning competitor articles'], answer: 1, explain: 'AI assists, a human adds expertise and accountability.' },
      ],
      tool: 'llms-txt',
    },
  ],
};
