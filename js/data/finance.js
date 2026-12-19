export default {
  id: 'finance',
  title: 'Startup Finance',
  icon: '💰',
  color: '#2f9e6b',
  tagline: 'Read the numbers, extend runway, and raise money on good terms.',
  modules: [
    {
      id: 'fin-statements',
      title: 'Financial Statements 101',
      level: 'Beginner',
      summary:
        'The income statement, balance sheet and cash-flow statement are three views of the same business. Startups die from running out of cash, not from accounting losses, so learn how profit and cash differ.',
      concepts: [
        ['Income statement (P&L)', 'Revenue − COGS = gross profit; − operating expenses = operating income. Shows performance over a period.'],
        ['Balance sheet', 'Assets = Liabilities + Equity at a point in time. Cash, receivables, debt, and what shareholders own.'],
        ['Cash-flow statement', 'Operating, investing and financing cash flows. Explains why profit ≠ change in cash.'],
        ['Accrual vs. cash', 'Annual prepaid contracts bring cash in early; revenue is recognised monthly (deferred revenue).'],
        ['Gross margin', '(Revenue − COGS) / Revenue. Software often 70–85 %, marketplaces and hardware much lower.'],
      ],
      references: [
        { title: 'Khan Academy – Accounting and financial statements', source: 'Khan Academy', url: 'https://www.khanacademy.org/economics-finance-domain/core-finance/accounting-and-financial-stateme' },
        { title: 'Financial statements explained', source: 'Investopedia', url: 'https://www.investopedia.com/terms/f/financial-statements.asp' },
        { title: 'Startup School – Startup finance & metrics videos', source: 'Y Combinator', url: 'https://www.startupschool.org/' },
      ],
      tasks: [
        { id: 'fs-1', text: 'Sketch a one-page P&L for an imaginary SaaS: 100 customers × $50/mo, $1k hosting, $15k salaries.' },
        { id: 'fs-2', text: 'Explain in two sentences why a profitable company can still run out of cash.' },
        { id: 'fs-3', text: 'Download a public company 10-K (e.g. from SEC EDGAR) and find gross margin.' },
      ],
      quiz: [
        { q: 'A customer prepays $12,000 for a 12-month contract in January. How much revenue is recognised in January?', options: ['$12,000', '$1,000', '$0', '$6,000'], answer: 1, explain: 'Revenue is recognised as the service is delivered: $1,000/month. The other $11,000 sits as deferred revenue (a liability).' },
        { q: 'Which statement shows a snapshot at a single point in time?', options: ['Income statement', 'Cash-flow statement', 'Balance sheet', 'Cap table'], answer: 2, explain: 'The balance sheet is a snapshot; the P&L and cash-flow statements cover a period.' },
        { q: 'Revenue $200k, COGS $50k. Gross margin?', options: ['25 %', '75 %', '50 %', '150 %'], answer: 1, explain: '(200 − 50) / 200 = 75 %.' },
      ],
      tool: 'break-even',
    },
    {
      id: 'fin-runway',
      title: 'Burn Rate & Runway',
      level: 'Beginner',
      summary:
        'Runway is how many months you can survive at the current burn. Paul Graham\'s "default alive vs. default dead" asks: if nothing changes, do revenues catch expenses before the cash runs out?',
      concepts: [
        ['Gross burn', 'Total monthly cash out.'],
        ['Net burn', 'Cash out − cash in. The number that actually drains the bank.'],
        ['Runway', 'Cash ÷ net burn (months). Start raising with 6–9 months left; a round takes 3–6 months.'],
        ['Default alive', 'Current growth + expense trajectory reaches profitability before cash hits zero.'],
        ['Burn multiple', 'Net burn ÷ net new ARR. Below ~1.5 is efficient (David Sacks).'],
      ],
      references: [
        { title: 'Default Alive or Default Dead?', source: 'Paul Graham', url: 'http://paulgraham.com/aord.html' },
        { title: 'Burn rate', source: 'Investopedia', url: 'https://www.investopedia.com/terms/b/burnrate.asp' },
        { title: 'The Burn Multiple', source: 'David Sacks / Craft Ventures', url: 'https://sacks.substack.com/p/the-burn-multiple-51a7e43cb200' },
      ],
      tasks: [
        { id: 'rw-1', text: 'Use the Runway Calculator with $500k cash, $8k revenue and $45k expenses. Record the runway.' },
        { id: 'rw-2', text: 'Find the revenue growth rate that makes that company default alive.' },
        { id: 'rw-3', text: 'List three expense cuts and recompute runway after each.' },
      ],
      quiz: [
        { q: 'Cash $600k, revenue $20k/mo, expenses $70k/mo. Runway (no growth)?', options: ['8.6 months', '12 months', '30 months', '6 months'], answer: 1, explain: 'Net burn = 70 − 20 = $50k. 600 / 50 = 12 months.' },
        { q: '"Default alive" means…', options: ['You raised a round recently', 'At current trajectory you reach profitability before cash runs out', 'You have more than 12 months of runway', 'Your burn multiple is below 1'], answer: 1, explain: 'It is about trajectory, not the size of the bank balance.' },
        { q: 'Net burn $300k/quarter, net new ARR $200k/quarter. Burn multiple?', options: ['0.67', '1.5', '3', '0.5'], answer: 1, explain: '300 / 200 = 1.5.' },
      ],
      tool: 'runway',
    },
    {
      id: 'fin-unit-economics',
      title: 'Unit Economics: LTV, CAC, Payback',
      level: 'Intermediate',
      summary:
        'A business scales profitably only if a customer is worth more than it costs to acquire. David Skok\'s SaaS Metrics 2.0 is the classic reference: LTV:CAC > 3 and CAC payback < 12 months.',
      concepts: [
        ['ARPA', 'Average revenue per account per month.'],
        ['CAC', 'Total sales & marketing spend ÷ new customers acquired (fully loaded, including salaries).'],
        ['LTV', 'ARPA × gross margin ÷ monthly churn.'],
        ['CAC payback', 'CAC ÷ (ARPA × gross margin). Months to earn back acquisition cost.'],
        ['Contribution margin', 'Revenue minus all variable costs for one unit/customer.'],
      ],
      references: [
        { title: 'SaaS Metrics 2.0 – A Guide to Measuring and Improving What Matters', source: 'For Entrepreneurs (David Skok)', url: 'https://www.forentrepreneurs.com/saas-metrics-2/' },
        { title: '16 Startup Metrics', source: 'a16z', url: 'https://a16z.com/16-startup-metrics/' },
        { title: 'Customer acquisition cost (CAC)', source: 'Investopedia', url: 'https://www.investopedia.com/terms/c/customer-acquisition-cost.asp' },
      ],
      tasks: [
        { id: 'ue-1', text: 'Model a product with $40 ARPA, 80 % margin, 3 % churn, $600 CAC. Is it healthy?' },
        { id: 'ue-2', text: 'Change one input at a time to reach LTV:CAC ≥ 3. Which lever moved it most?' },
        { id: 'ue-3', text: 'Pick a real startup you use and estimate its ARPA, churn and CAC.' },
      ],
      quiz: [
        { q: 'ARPA $100, 75 % gross margin, 2.5 % monthly churn. LTV?', options: ['$4,000', '$3,000', '$7,500', '$2,500'], answer: 1, explain: '100 × 0.75 / 0.025 = $3,000.' },
        { q: 'Which is the common healthy benchmark?', options: ['LTV:CAC ≥ 3, payback < 12 mo', 'LTV:CAC ≥ 1, payback < 36 mo', 'LTV:CAC ≥ 10, payback < 1 mo', 'CAC > LTV'], answer: 0, explain: 'Skok\'s rule of thumb: LTV > 3 × CAC and recover CAC in under 12 months.' },
        { q: 'CAC $900, ARPA $150, 60 % margin. Payback?', options: ['6 months', '10 months', '15 months', '9 months'], answer: 1, explain: '900 / (150 × 0.6) = 10 months.' },
      ],
      tool: 'unit-economics',
    },
    {
      id: 'fin-modeling',
      title: 'Forecasting & Financial Models',
      level: 'Intermediate',
      summary:
        'A model is a set of assumptions you can argue with. Build bottom-up (leads → customers → revenue), separate inputs from calculations, and track MRR movements: new, expansion, churn.',
      concepts: [
        ['Bottom-up vs top-down', 'Bottom-up starts from capacity (ad spend, reps, conversion). Top-down "1 % of a $10B market" is not a plan.'],
        ['MRR bridge', 'Starting MRR + new + expansion − contraction − churn = ending MRR.'],
        ['Net revenue retention (NRR)', 'Revenue kept from a cohort after a year including expansion. >100 % means growth without new customers.'],
        ['Scenario planning', 'Base / upside / downside cases with explicit assumptions.'],
        ['T2D3', 'Triple, triple, double, double, double — a benchmark growth path for top SaaS.'],
      ],
      references: [
        { title: 'How to Build a Startup Financial Model', source: 'Y Combinator Library', url: 'https://www.ycombinator.com/library' },
        { title: 'SaaS financial plan template', source: 'Christoph Janz (Point Nine)', url: 'https://christophjanz.blogspot.com/' },
        { title: 'Net revenue retention', source: 'Investopedia', url: 'https://www.investopedia.com/terms/n/net-revenue-retention.asp' },
      ],
      tasks: [
        { id: 'fm-1', text: 'Use the MRR Projection tool to model 24 months from $5k MRR.' },
        { id: 'fm-2', text: 'Build a 3-scenario spreadsheet (base/upside/downside) for the same company.' },
        { id: 'fm-3', text: 'Write down the 5 assumptions your model is most sensitive to.' },
      ],
      quiz: [
        { q: 'Start MRR $10k, new $3k, expansion $1k, churn $0.5k. End MRR?', options: ['$14.5k', '$13.5k', '$13k', '$14k'], answer: 1, explain: '10 + 3 + 1 − 0.5 = 13.5k.' },
        { q: 'NRR of 120 % means…', options: ['You grew customers 20 %', 'Existing customers pay 20 % more a year later, net of churn', 'Revenue grew 120 %', 'Churn is 20 %'], answer: 1, explain: 'NRR measures revenue from an existing cohort.' },
        { q: 'Which forecast is more defensible to investors?', options: ['1 % of a huge market', 'Funnel-based bottom-up model', 'Last year × 10', 'Competitor revenue ÷ 2'], answer: 1, explain: 'Bottom-up ties revenue to concrete, testable drivers.' },
      ],
      tool: 'mrr-projection',
    },
    {
      id: 'fin-fundraising',
      title: 'Fundraising & SAFEs',
      level: 'Intermediate',
      summary:
        'Most early rounds use SAFEs (Simple Agreements for Future Equity) from Y Combinator. Understand valuation caps, discounts, post-money vs pre-money, and how a fundraising process actually runs.',
      concepts: [
        ['SAFE', 'Not debt; converts to equity at the next priced round. YC\'s post-money SAFE makes ownership = investment ÷ post-money cap.'],
        ['Valuation cap', 'Maximum valuation at which the SAFE converts.'],
        ['Discount', 'SAFE converts at a % discount to the next round price (cap or discount, whichever is better for the investor).'],
        ['Pre- vs post-money', 'Post-money = pre-money + new investment.'],
        ['Pro rata', 'Right to invest in future rounds to maintain ownership.'],
      ],
      references: [
        { title: 'A Guide to Seed Fundraising', source: 'Y Combinator', url: 'https://www.ycombinator.com/library/4A-a-guide-to-seed-fundraising' },
        { title: 'SAFE financing documents', source: 'Y Combinator', url: 'https://www.ycombinator.com/documents' },
        { title: 'How to Raise Money', source: 'Paul Graham', url: 'http://paulgraham.com/fr.html' },
        { title: 'Venture Deals (book)', source: 'Brad Feld & Jason Mendelson', url: 'https://www.venturedeals.com/' },
      ],
      tasks: [
        { id: 'fr-1', text: 'Read the YC seed fundraising guide and write your 3-line pitch.' },
        { id: 'fr-2', text: 'In the Cap Table tool, convert a $500k SAFE at a $5M post-money cap.' },
        { id: 'fr-3', text: 'Draft an investor target list of 20 names with stage and check size.' },
      ],
      quiz: [
        { q: '$1M post-money SAFE with a $10M cap. Ownership at conversion?', options: ['9.1 %', '10 %', '11.1 %', '1 %'], answer: 1, explain: 'Post-money SAFE: 1 / 10 = 10 %.' },
        { q: 'Pre-money $8M, raising $2M. Post-money?', options: ['$6M', '$8M', '$10M', '$16M'], answer: 2, explain: '8 + 2 = $10M.' },
        { q: 'A SAFE is best described as…', options: ['A loan with interest', 'A right to future equity', 'Common stock', 'A grant'], answer: 1, explain: 'It has no interest or maturity; it converts at a priced round.' },
      ],
      tool: 'cap-table',
    },
    {
      id: 'fin-cap-table',
      title: 'Cap Tables & Dilution',
      level: 'Advanced',
      summary:
        'Every round dilutes existing holders. The "option pool shuffle" (creating the pool pre-money) lowers your effective valuation. Model rounds before you sign a term sheet.',
      concepts: [
        ['Fully diluted shares', 'All issued shares + options + warrants + converting instruments.'],
        ['Option pool shuffle', 'Investors ask for a post-round pool sized pre-money, so only existing holders are diluted by it.'],
        ['Effective pre-money', 'Pre-money minus the value of the new pool.'],
        ['Liquidation preference', '1× non-participating is standard: investors get money back OR convert, not both.'],
        ['Vesting', 'Typically 4 years with a 1-year cliff for founders and employees.'],
      ],
      references: [
        { title: 'What is a cap table?', source: 'Carta', url: 'https://carta.com/learn/startups/equity-management/cap-table/' },
        { title: 'The Option Pool Shuffle', source: 'Venture Hacks', url: 'https://venturehacks.com/option-pool-shuffle' },
        { title: 'Startup equity & dilution', source: 'Holloway Guide to Equity Compensation', url: 'https://www.holloway.com/g/equity-compensation' },
      ],
      tasks: [
        { id: 'ct-1', text: 'Model a $2M raise at $8M pre with a 10 % post-money pool. What do founders own?' },
        { id: 'ct-2', text: 'Compare: same raise with no new pool. How much did the pool cost founders?' },
        { id: 'ct-3', text: 'Explain 1× non-participating liquidation preference to a friend.' },
      ],
      quiz: [
        { q: 'Founders own 100 %. They raise at 20 % investor ownership + 10 % new pool. Founders own after?', options: ['80 %', '72 %', '70 %', '90 %'], answer: 2, explain: '1 − 0.20 − 0.10 = 70 % (pool created pre-money).' },
        { q: 'The option pool shuffle mainly dilutes…', options: ['New investors', 'Existing shareholders', 'Employees', 'Nobody'], answer: 1, explain: 'The pool is counted in pre-money, so only existing holders bear it.' },
        { q: 'Standard employee vesting is…', options: ['1 year, no cliff', '4 years with 1-year cliff', 'Immediate', '10 years'], answer: 1, explain: '4-year vesting with a 1-year cliff is the norm.' },
      ],
      tool: 'cap-table',
    },
  ],
};
