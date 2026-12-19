export default {
  id: 'marketing',
  title: 'Digital Marketing',
  icon: '📣',
  color: '#e8590c',
  tagline: 'Find customers profitably: positioning, channels, campaigns and experiments.',
  modules: [
    {
      id: 'mkt-positioning',
      title: 'Positioning, ICP & Messaging',
      level: 'Beginner',
      summary:
        'Before choosing channels, know exactly who you serve and why they should pick you. April Dunford\'s positioning framework and a sharp Ideal Customer Profile make every later campaign cheaper.',
      concepts: [
        ['ICP', 'Ideal Customer Profile: the firmographics/demographics and pains of customers who get the most value.'],
        ['Positioning', 'Competitive alternatives → unique attributes → value → target customers → market category.'],
        ['Value proposition', 'A clear promise of the outcome, for whom, and why it\'s different.'],
        ['Jobs to be done', 'Customers "hire" a product to make progress in a specific situation.'],
        ['STP', 'Segmentation, Targeting, Positioning — the classic marketing sequence.'],
      ],
      references: [
        { title: 'Obviously Awesome (positioning)', source: 'April Dunford', url: 'https://www.aprildunford.com/books' },
        { title: 'HubSpot Academy – Inbound Marketing course', source: 'HubSpot Academy', url: 'https://academy.hubspot.com/courses/inbound-marketing' },
        { title: 'Jobs to Be Done theory', source: 'Christensen Institute', url: 'https://www.christenseninstitute.org/theory/jobs-to-be-done/' },
      ],
      tasks: [
        { id: 'po-1', text: 'Write an ICP for your idea: who, company size/role, top 3 pains, where they hang out.' },
        { id: 'po-2', text: 'Fill in Dunford\'s 5 positioning components for your product.' },
        { id: 'po-3', text: 'Write 3 headline variants of your value proposition (we\'ll A/B test later).' },
      ],
      quiz: [
        { q: 'What comes first in Dunford\'s positioning process?', options: ['Market category', 'Competitive alternatives', 'Pricing', 'Logo'], answer: 1, explain: 'Start with what customers would do if you didn\'t exist.' },
        { q: 'An ICP describes…', options: ['Your investors', 'Customers who get the most value and are best to target', 'Every possible user', 'Your team'], answer: 1, explain: 'Focus beats breadth early on.' },
        { q: 'STP stands for…', options: ['Sales, Traffic, Profit', 'Segmentation, Targeting, Positioning', 'SEO, Tags, Pages', 'Strategy, Tactics, Plan'], answer: 1, explain: 'Classic Kotler marketing framework.' },
      ],
      tool: 'funnel',
    },
    {
      id: 'mkt-growth-frameworks',
      title: 'Growth Frameworks: AARRR & Bullseye',
      level: 'Beginner',
      summary:
        'Dave McClure\'s pirate metrics (Acquisition, Activation, Retention, Referral, Revenue) map the customer journey. The Bullseye framework from "Traction" helps you test channels systematically and focus on the one that works.',
      concepts: [
        ['AARRR', 'Acquisition → Activation → Retention → Referral → Revenue.'],
        ['North Star Metric', 'The single metric that best captures value delivered to customers.'],
        ['Bullseye framework', 'Brainstorm all 19 traction channels, test the top 3 cheaply, focus on the winner.'],
        ['Funnel math', 'Overall conversion = product of stage conversions; fix the leakiest stage first.'],
      ],
      references: [
        { title: 'Startup Metrics for Pirates (AARRR)', source: 'Dave McClure / 500 Startups', url: 'https://www.slideshare.net/dmc500hats/startup-metrics-for-pirates-long-version' },
        { title: 'Traction – the Bullseye framework', source: 'Gabriel Weinberg & Justin Mares', url: 'https://www.tractionbook.com/' },
        { title: 'Every Product Needs a North Star Metric', source: 'Amplitude', url: 'https://amplitude.com/blog/product-north-star-metric' },
      ],
      tasks: [
        { id: 'gf-1', text: 'Map your product\'s AARRR funnel with one metric per stage.' },
        { id: 'gf-2', text: 'Model it in the Funnel Calculator and find the biggest leak.' },
        { id: 'gf-3', text: 'Pick 3 traction channels and design a <$100 test for each.' },
      ],
      quiz: [
        { q: 'In AARRR, "Activation" means…', options: ['First visit', 'Users experiencing the core value for the first time', 'Paying', 'Inviting friends'], answer: 1, explain: 'The "aha" moment.' },
        { q: '10,000 visitors, 5 % sign up, 20 % of signups pay. Paying customers?', options: ['500', '100', '200', '1,000'], answer: 1, explain: '10,000 × 0.05 × 0.2 = 100.' },
        { q: 'The Bullseye framework recommends…', options: ['Using every channel at once', 'Testing a few channels then focusing on the best one', 'Only paid ads', 'Only SEO'], answer: 1, explain: 'Focus wins once you find a working channel.' },
      ],
      tool: 'funnel',
    },
    {
      id: 'mkt-paid-ads',
      title: 'Paid Acquisition (Search & Social Ads)',
      level: 'Intermediate',
      summary:
        'Paid ads buy speed and learning. Understand auction basics, match types and audiences, and judge campaigns by CPA and ROAS — not clicks.',
      concepts: [
        ['CTR', 'Clicks ÷ impressions. A signal of ad relevance.'],
        ['CPC / CPM', 'Cost per click / cost per 1,000 impressions.'],
        ['CPA', 'Spend ÷ conversions. Compare with allowable CAC from your unit economics.'],
        ['ROAS', 'Revenue ÷ ad spend. Break-even ROAS = 1 ÷ gross margin.'],
        ['Quality Score', 'Google Ads rating of expected CTR, ad relevance and landing-page experience.'],
      ],
      references: [
        { title: 'Google Ads certifications & training', source: 'Google Skillshop', url: 'https://skillshop.withgoogle.com/' },
        { title: 'Meta Blueprint', source: 'Meta', url: 'https://www.facebook.com/business/learn' },
        { title: 'About Quality Score', source: 'Google Ads Help', url: 'https://support.google.com/google-ads/answer/6167118' },
        { title: 'LinkedIn Marketing Labs', source: 'LinkedIn', url: 'https://business.linkedin.com/marketing-solutions/marketing-labs' },
      ],
      tasks: [
        { id: 'pa-1', text: 'In Ad Metrics: $2,000 spend, 150k impressions, 3k clicks, 60 sales at $80. Is it profitable at 60 % margin?' },
        { id: 'pa-2', text: 'Compute your break-even ROAS from your gross margin.' },
        { id: 'pa-3', text: 'Write 3 ad variations (headline + description) for one keyword.' },
      ],
      quiz: [
        { q: 'Spend $500, revenue $2,000. ROAS?', options: ['0.25', '4', '1,500', '25 %'], answer: 1, explain: '2000 / 500 = 4×.' },
        { q: 'Gross margin 50 %. Break-even ROAS?', options: ['1', '2', '0.5', '5'], answer: 1, explain: '1 / 0.5 = 2× ROAS just to cover product costs.' },
        { q: '$1,200 spend, 40 conversions. CPA?', options: ['$48', '$30', '$40', '$3'], answer: 1, explain: '1200 / 40 = $30.' },
      ],
      tool: 'ad-metrics',
    },
    {
      id: 'mkt-content-email',
      title: 'Content, Social & Email Marketing',
      level: 'Intermediate',
      summary:
        'Owned channels compound. Content builds trust and SEO, social distributes it, and email turns attention into a relationship you own. Track opens carefully (Apple Mail Privacy inflates them) and focus on clicks and conversions.',
      concepts: [
        ['Content pillars', '3–5 themes your brand repeatedly covers for your ICP.'],
        ['Distribution', '"Create once, distribute forever": repurpose posts into threads, videos, newsletters.'],
        ['Lead magnet', 'Something valuable traded for an email address (template, checklist, mini-course).'],
        ['Email metrics', 'Delivery, open, CTR, click-to-open (CTOR), unsubscribe and conversion rates.'],
        ['Deliverability', 'SPF, DKIM and DMARC authentication; required by Gmail/Yahoo for bulk senders since 2024.'],
      ],
      references: [
        { title: 'Content Marketing Certification', source: 'HubSpot Academy', url: 'https://academy.hubspot.com/courses/content-marketing' },
        { title: 'Email marketing resources', source: 'Mailchimp', url: 'https://mailchimp.com/resources/' },
        { title: 'Email sender guidelines', source: 'Google Workspace Admin Help', url: 'https://support.google.com/a/answer/81126' },
        { title: 'Content Marketing Institute – Getting started', source: 'CMI', url: 'https://contentmarketinginstitute.com/' },
      ],
      tasks: [
        { id: 'ce-1', text: 'Define 3 content pillars and 5 post ideas for each.' },
        { id: 'ce-2', text: 'Plan a 3-email welcome sequence for a lead magnet.' },
        { id: 'ce-3', text: 'Enter a past (or sample) campaign in the Email Metrics tool and interpret CTOR.' },
      ],
      quiz: [
        { q: 'Click-to-open rate (CTOR) =', options: ['Clicks ÷ sent', 'Clicks ÷ opens', 'Opens ÷ delivered', 'Conversions ÷ clicks'], answer: 1, explain: 'It measures how compelling the email content is to people who opened.' },
        { q: 'Why are open rates less reliable since 2021?', options: ['Spam filters', 'Apple Mail Privacy Protection pre-loads images', 'Gmail tabs', 'Dark mode'], answer: 1, explain: 'MPP marks many emails as opened automatically.' },
        { q: 'Which records authenticate your sending domain?', options: ['A and CNAME', 'SPF, DKIM, DMARC', 'MX only', 'robots.txt'], answer: 1, explain: 'Bulk senders must authenticate with SPF/DKIM and publish DMARC.' },
      ],
      tool: 'email-metrics',
    },
    {
      id: 'mkt-analytics',
      title: 'Analytics, UTMs & Attribution',
      level: 'Intermediate',
      summary:
        'If you can\'t measure a channel you can\'t scale it. Tag every link with UTM parameters, define key events in GA4, and understand that every attribution model is a simplification.',
      concepts: [
        ['UTM parameters', 'utm_source, utm_medium, utm_campaign (+ term, content) tell analytics where a visit came from.'],
        ['GA4 events', 'Everything is an event; mark the important ones as key events (conversions).'],
        ['Attribution models', 'Last click, first click, linear, data-driven. GA4 defaults to data-driven.'],
        ['Naming conventions', 'Lowercase, consistent mediums (cpc, email, social) keep reports clean.'],
      ],
      references: [
        { title: 'Campaign URL Builder', source: 'Google Analytics', url: 'https://ga-dev-tools.google/campaign-url-builder/' },
        { title: '[GA4] Collect campaign data with custom URLs', source: 'Google Analytics Help', url: 'https://support.google.com/analytics/answer/10917952' },
        { title: '[GA4] Get started with attribution', source: 'Google Analytics Help', url: 'https://support.google.com/analytics/answer/10596866' },
        { title: 'Google Analytics Certification', source: 'Google Skillshop', url: 'https://skillshop.withgoogle.com/' },
      ],
      tasks: [
        { id: 'an-1', text: 'Build UTM links for a newsletter, a LinkedIn post and a Google ad.' },
        { id: 'an-2', text: 'Write a UTM naming convention doc (allowed sources/mediums).' },
        { id: 'an-3', text: 'Explore the GA4 demo account and find the top traffic source.' },
      ],
      quiz: [
        { q: 'Which UTM parameter is the channel type (e.g. email, cpc)?', options: ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'], answer: 1, explain: 'Source = where (google, newsletter); medium = type (cpc, email).' },
        { q: '"Facebook" vs "facebook" as utm_source will…', options: ['Merge automatically', 'Appear as two separate sources', 'Cause an error', 'Be ignored'], answer: 1, explain: 'UTMs are case-sensitive — use lowercase.' },
        { q: 'Last-click attribution gives credit to…', options: ['All touchpoints equally', 'The final touchpoint before conversion', 'The first touchpoint', 'Paid channels only'], answer: 1, explain: 'It ignores earlier influence.' },
      ],
      tool: 'utm-builder',
    },
    {
      id: 'mkt-experimentation',
      title: 'Experimentation & A/B Testing',
      level: 'Advanced',
      summary:
        'Test changes to learn what really moves conversion. Calculate sample size before starting, don\'t peek and stop early, and test one meaningful hypothesis at a time.',
      concepts: [
        ['Hypothesis', '"Because we saw X, we believe changing Y will cause Z, measured by M."'],
        ['Statistical significance', 'p < 0.05 means the result would be unlikely if there were no real difference.'],
        ['Minimum detectable effect', 'Smallest uplift worth detecting; smaller MDE needs more traffic.'],
        ['Peeking problem', 'Stopping when it first looks significant inflates false positives.'],
        ['ICE scoring', 'Impact × Confidence × Ease to prioritise test ideas.'],
      ],
      references: [
        { title: 'Sample Size Calculator', source: 'Evan Miller', url: 'https://www.evanmiller.org/ab-testing/sample-size.html' },
        { title: 'How Not To Run an A/B Test', source: 'Evan Miller', url: 'https://www.evanmiller.org/how-not-to-run-an-ab-test.html' },
        { title: 'A Refresher on A/B Testing', source: 'Harvard Business Review', url: 'https://hbr.org/2017/06/a-refresher-on-ab-testing' },
        { title: 'Trustworthy Online Controlled Experiments (book)', source: 'Kohavi, Tang & Xu', url: 'https://experimentguide.com/' },
      ],
      tasks: [
        { id: 'ex-1', text: 'Write 5 test hypotheses and ICE-score them.' },
        { id: 'ex-2', text: 'Compute sample size for a 3 % baseline and 20 % relative MDE.' },
        { id: 'ex-3', text: 'Enter A: 5,000 visitors/150 conv, B: 5,000/190 in the A/B tool. Ship it?' },
      ],
      quiz: [
        { q: 'Why decide sample size before the test?', options: ['Google requires it', 'To avoid stopping early on noise', 'It makes B win', 'It lowers cost per click'], answer: 1, explain: 'Pre-committing prevents the peeking problem.' },
        { q: 'A p-value of 0.30 means…', options: ['B is 30 % better', 'The result is not statistically significant at 95 %', 'B definitely lost', '30 % of users converted'], answer: 1, explain: 'p ≥ 0.05 → not significant.' },
        { q: 'Halving the MDE roughly does what to required sample size?', options: ['Halves it', 'Doubles it', 'Quadruples it', 'No change'], answer: 2, explain: 'Sample size scales with 1/MDE².' },
      ],
      tool: 'ab-test',
    },
  ],
};
