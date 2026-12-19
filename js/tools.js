import * as C from './calc.js';
import { store } from './storage.js';
import { escapeHtml as esc } from './ui.js';

const money = (n, d = 0) => (Number.isFinite(n) ? n.toLocaleString(undefined, { style: 'currency', currency: 'USD', maximumFractionDigits: d }) : '—');
const num = (n, d = 1) => (Number.isFinite(n) ? n.toLocaleString(undefined, { maximumFractionDigits: d }) : '—');
const pct = (n, d = 1) => (Number.isFinite(n) ? `${num(n, d)} %` : '—');

const stat = (label, value, tone = '') => `<div class="stat ${tone}"><span class="stat-label">${label}</span><span class="stat-value">${value}</span></div>`;
const verdict = (ok, good, bad) => `<p class="verdict ${ok ? 'good' : 'bad'}">${ok ? '✅ ' + good : '⚠️ ' + bad}</p>`;

/** Simple inline SVG line chart (no dependencies). */
function lineChart(points, { height = 160, color = 'var(--accent)', zeroLine = true, label = '' } = {}) {
  if (points.length < 2) return '';
  const w = 600;
  const ys = points.map((p) => p.y);
  const min = Math.min(0, ...ys);
  const max = Math.max(...ys, 1);
  const x = (i) => (i / (points.length - 1)) * (w - 10) + 5;
  const y = (v) => height - 5 - ((v - min) / (max - min || 1)) * (height - 10);
  const d = points.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(p.y).toFixed(1)}`).join(' ');
  return `<svg class="chart" viewBox="0 0 ${w} ${height}" role="img" aria-label="${esc(label)}">
    ${zeroLine && min < 0 ? `<line x1="0" x2="${w}" y1="${y(0)}" y2="${y(0)}" class="chart-zero"/>` : ''}
    <path d="${d}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>
  </svg>`;
}

/* -------- generic numeric form tool -------- */
function numericTool(spec) {
  return {
    ...spec,
    render(el) {
      const values = Object.fromEntries(spec.inputs.map((i) => [i.key, i.value]));
      el.innerHTML = `
        <form class="tool-form" autocomplete="off">
          ${spec.inputs
            .map(
              (i) => `<label class="field"><span>${i.label}</span>
                <span class="input-wrap">${i.prefix ? `<em>${i.prefix}</em>` : ''}<input type="number" name="${i.key}" value="${i.value}" step="${i.step ?? 'any'}" min="${i.min ?? ''}">${i.suffix ? `<em>${i.suffix}</em>` : ''}</span>
                ${i.hint ? `<small>${i.hint}</small>` : ''}</label>`
            )
            .join('')}
        </form>
        <div class="tool-output" aria-live="polite"></div>`;
      const out = el.querySelector('.tool-output');
      const update = () => {
        out.innerHTML = spec.compute(values);
      };
      el.querySelector('form').addEventListener('input', (e) => {
        values[e.target.name] = parseFloat(e.target.value) || 0;
        update();
        store.recordToolUse(spec.id);
      });
      update();
    },
  };
}

/* ================= FINANCE ================= */

const runwayTool = numericTool({
  id: 'runway',
  track: 'finance',
  title: 'Runway Calculator',
  description: 'How many months until the bank account hits zero — and are you default alive?',
  inputs: [
    { key: 'cash', label: 'Cash in bank', prefix: '$', value: 500000 },
    { key: 'monthlyRevenue', label: 'Monthly revenue', prefix: '$', value: 8000 },
    { key: 'monthlyExpenses', label: 'Monthly expenses', prefix: '$', value: 45000 },
    { key: 'revenueGrowthPct', label: 'Revenue growth / month', suffix: '%', value: 10 },
    { key: 'expenseGrowthPct', label: 'Expense growth / month', suffix: '%', value: 2 },
  ],
  compute(v) {
    const r = C.runway(v);
    const tone = r.defaultAlive ? 'good' : r.months < 6 ? 'bad' : r.months < 12 ? 'warn' : 'good';
    return `<div class="stats">
      ${stat('Net burn (now)', money(r.netBurn))}
      ${stat('Runway', r.defaultAlive ? '∞ (default alive)' : `${num(r.months)} months`, tone)}
      ${stat('Simple runway (no growth)', r.netBurn > 0 ? `${num(v.cash / r.netBurn)} months` : '∞')}
    </div>
    ${lineChart(r.series.map((p) => ({ y: p.balance })), { label: 'Cash balance over time' })}
    <p class="muted small">Cash balance month by month (up to 10 years).</p>
    ${verdict(r.defaultAlive || r.months >= 12, r.defaultAlive ? 'Default alive: revenue overtakes expenses before cash runs out.' : 'Over 12 months of runway.', 'Under 12 months — start fundraising or cut burn. Rounds take 3–6 months.')}`;
  },
});

const unitEconomicsTool = numericTool({
  id: 'unit-economics',
  track: 'finance',
  title: 'Unit Economics (LTV / CAC)',
  description: 'Is each customer worth more than they cost to acquire?',
  inputs: [
    { key: 'arpa', label: 'ARPA (monthly revenue per customer)', prefix: '$', value: 40 },
    { key: 'grossMarginPct', label: 'Gross margin', suffix: '%', value: 80 },
    { key: 'churnPct', label: 'Monthly churn', suffix: '%', value: 3 },
    { key: 'cac', label: 'CAC (cost to acquire one customer)', prefix: '$', value: 600 },
  ],
  compute(v) {
    const r = C.unitEconomics(v);
    return `<div class="stats">
      ${stat('Customer lifetime', `${num(r.lifetimeMonths)} months`)}
      ${stat('LTV', money(r.ltv))}
      ${stat('LTV : CAC', `${num(r.ltvToCac, 2)}×`, r.ltvToCac >= 3 ? 'good' : r.ltvToCac >= 1 ? 'warn' : 'bad')}
      ${stat('CAC payback', `${num(r.paybackMonths)} months`, r.paybackMonths <= 12 ? 'good' : 'warn')}
    </div>
    ${verdict(r.ltvToCac >= 3 && r.paybackMonths <= 12, 'Healthy: LTV:CAC ≥ 3 and payback ≤ 12 months.', 'Below benchmark (LTV:CAC ≥ 3, payback ≤ 12 mo). Try raising price, cutting churn or lowering CAC.')}`;
  },
});

const breakEvenTool = numericTool({
  id: 'break-even',
  track: 'finance',
  title: 'Break-even Calculator',
  description: 'How many units do you need to sell to cover fixed costs?',
  inputs: [
    { key: 'fixedCosts', label: 'Fixed costs / month', prefix: '$', value: 20000 },
    { key: 'pricePerUnit', label: 'Price per unit', prefix: '$', value: 49 },
    { key: 'variableCostPerUnit', label: 'Variable cost per unit', prefix: '$', value: 12 },
  ],
  compute(v) {
    const r = C.breakEven(v);
    return `<div class="stats">
      ${stat('Contribution / unit', money(r.contribution, 2))}
      ${stat('Contribution margin', pct(r.contributionMarginPct))}
      ${stat('Break-even units', Number.isFinite(r.units) ? num(Math.ceil(r.units), 0) : 'never', Number.isFinite(r.units) ? '' : 'bad')}
      ${stat('Break-even revenue', money(r.revenue))}
    </div>
    ${r.contribution <= 0 ? verdict(false, '', 'Price is below variable cost — every sale loses money.') : ''}`;
  },
});

const mrrTool = numericTool({
  id: 'mrr-projection',
  track: 'finance',
  title: 'MRR Projection',
  description: 'Project recurring revenue with new MRR, expansion and churn.',
  inputs: [
    { key: 'startMrr', label: 'Starting MRR', prefix: '$', value: 5000 },
    { key: 'newMrrPerMonth', label: 'New MRR / month', prefix: '$', value: 1500 },
    { key: 'newMrrGrowthPct', label: 'New MRR growth / month', suffix: '%', value: 5 },
    { key: 'expansionPct', label: 'Expansion / month', suffix: '%', value: 1 },
    { key: 'churnPct', label: 'Revenue churn / month', suffix: '%', value: 3 },
    { key: 'months', label: 'Months', value: 24, step: 1, min: 1 },
  ],
  compute(v) {
    const r = C.mrrProjection({ ...v, months: Math.min(120, Math.max(1, Math.round(v.months))) });
    return `<div class="stats">
      ${stat('Ending MRR', money(r.endMrr))}
      ${stat('Run-rate ARR', money(r.arr))}
      ${stat('Implied annual NRR', pct(r.annualNrrPct, 0), r.annualNrrPct >= 100 ? 'good' : 'warn')}
    </div>
    ${lineChart(r.rows.map((x) => ({ y: x.mrr })), { label: 'MRR over time' })}`;
  },
});

const capTableTool = {
  id: 'cap-table',
  track: 'finance',
  title: 'Cap Table & Dilution',
  description: 'Model a priced round with the option-pool shuffle, or convert a post-money SAFE.',
  render(el) {
    const v = { preMoney: 8000000, investment: 2000000, preShares: 10000000, poolTargetPct: 10, safeInvestment: 500000, safeCap: 5000000, safeDiscount: 20, nextPre: 8000000 };
    const field = (k, label, pre = '', suf = '') => `<label class="field"><span>${label}</span><span class="input-wrap">${pre ? `<em>${pre}</em>` : ''}<input type="number" name="${k}" value="${v[k]}">${suf ? `<em>${suf}</em>` : ''}</span></label>`;
    el.innerHTML = `
      <h4>Priced round</h4>
      <form class="tool-form" data-f="round">${field('preMoney', 'Pre-money valuation', '$')}${field('investment', 'Investment', '$')}${field('preShares', 'Fully-diluted shares before round')}${field('poolTargetPct', 'Post-money option pool target', '', '%')}</form>
      <div class="tool-output" data-o="round"></div>
      <h4>Post-money SAFE</h4>
      <form class="tool-form" data-f="safe">${field('safeInvestment', 'SAFE amount', '$')}${field('safeCap', 'Post-money valuation cap', '$')}${field('safeDiscount', 'Discount', '', '%')}${field('nextPre', 'Next round pre-money', '$')}</form>
      <div class="tool-output" data-o="safe"></div>`;
    const update = () => {
      const r = C.pricedRound({ preMoney: v.preMoney, investment: v.investment, preShares: v.preShares, poolTargetPct: v.poolTargetPct });
      if (!(r.existingHoldersPct > 0) || v.preMoney <= 0 || v.investment < 0) {
        el.querySelector('[data-o=round]').innerHTML = verdict(false, '', 'Investor stake + option pool must be below 100 %. Check pre-money, investment and pool size.');
      } else el.querySelector('[data-o=round]').innerHTML = `<div class="stats">
        ${stat('Post-money', money(r.postMoney))}
        ${stat('Price / share', money(r.pricePerShare, 4))}
        ${stat('Existing holders', pct(r.existingHoldersPct * 100))}
        ${stat('Investors', pct(r.investorPct * 100))}
        ${stat('New option pool', pct(r.poolPct * 100))}
        ${stat('Effective pre-money', money(r.effectivePreMoney), 'warn')}
      </div>
      <div class="bar-stack" aria-label="Ownership after round">
        <span style="flex:${r.existingHoldersPct}" class="seg a">Founders & existing</span>
        <span style="flex:${r.investorPct}" class="seg b">Investors</span>
        ${r.poolPct > 0 ? `<span style="flex:${r.poolPct}" class="seg c">Pool</span>` : ''}
      </div>
      <p class="muted small">Effective pre-money is lower than headline because the new pool is carved out of pre-money (the "option pool shuffle").</p>`;
      const s = C.safeConversion({ investment: v.safeInvestment, valuationCap: v.safeCap, discountPct: v.safeDiscount, nextRoundPreMoney: v.nextPre });
      el.querySelector('[data-o=safe]').innerHTML = `<div class="stats">
        ${stat('Ownership via cap', pct(s.capOwnership * 100, 2))}
        ${stat('Ownership via discount', pct(s.discountOwnership * 100, 2))}
        ${stat('SAFE holder gets', pct(s.ownership * 100, 2), 'warn')}
      </div><p class="muted small">Investor gets whichever is better: ${s.usedCap ? 'the cap' : 'the discount'} applies here. (Simplified: ignores other SAFEs and pool.)</p>`;
    };
    el.addEventListener('input', (e) => {
      v[e.target.name] = parseFloat(e.target.value) || 0;
      update();
      store.recordToolUse('cap-table');
    });
    update();
  },
};

/* ================= SEO ================= */

const serpTool = {
  id: 'serp-preview',
  track: 'seo',
  title: 'SERP Snippet Preview',
  description: 'Preview how your title and meta description might look on Google.',
  render(el) {
    el.innerHTML = `
      <form class="tool-form one-col">
        <label class="field"><span>URL</span><input name="url" value="https://example.com/startup-finance-guide"></label>
        <label class="field"><span>Title tag</span><input name="title" value="Startup Finance Guide: Runway, Unit Economics & SAFEs"></label>
        <label class="field"><span>Meta description</span><textarea name="description" rows="3">Learn startup finance by doing: calculate runway, LTV:CAC and dilution with free interactive tools and quizzes.</textarea></label>
      </form>
      <div class="tool-output"></div>`;
    const f = el.querySelector('form');
    const update = () => {
      const title = f.elements.title.value;
      const description = f.elements.description.value;
      const r = C.serpCheck({ title, description });
      const badge = (s) => `<span class="badge ${s === 'good' ? 'good' : s === 'missing' ? 'bad' : 'warn'}">${s}</span>`;
      const cut = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);
      let host = f.elements.url.value;
      try {
        const u = new URL(f.elements.url.value);
        host = u.host + u.pathname.replace(/\/$/, '').split('/').join(' › ');
      } catch {}
      el.querySelector('.tool-output').innerHTML = `
        <div class="serp">
          <div class="serp-url">${esc(host)}</div>
          <div class="serp-title">${esc(cut(title, 60)) || '<i>No title</i>'}</div>
          <div class="serp-desc">${esc(cut(description, 160))}</div>
        </div>
        <div class="stats">
          ${stat('Title length', `${r.titleLength} chars ${badge(r.titleStatus)}`)}
          ${stat('Description length', `${r.descriptionLength} chars ${badge(r.descriptionStatus)}`)}
        </div>
        <p class="muted small">Google truncates by pixel width (~580 px for titles); 30–60 chars for titles and 70–160 for descriptions is a practical guide.</p>`;
    };
    f.addEventListener('input', () => {
      update();
      store.recordToolUse('serp-preview');
    });
    update();
  },
};

const SAMPLE_HTML = `<!doctype html>
<html lang="en"><head>
<title>Runway calculator for startups</title>
<meta name="description" content="Free runway calculator.">
<link rel="canonical" href="https://example.com/runway">
</head><body>
<h1>Runway calculator</h1>
<p>Use this runway calculator to see how many months of cash your startup has left. A runway calculator helps founders plan fundraising.</p>
<h2>How runway is calculated</h2>
<img src="chart.png">
<a href="/burn-rate">Learn about burn rate</a>
</body></html>`;

const onPageTool = {
  id: 'on-page',
  track: 'seo',
  title: 'On-Page SEO Analyzer',
  description: 'Paste a page\'s HTML (View Source) and a target keyword to get an on-page checklist.',
  render(el) {
    el.innerHTML = `
      <form class="tool-form one-col">
        <label class="field"><span>Target keyword</span><input name="kw" value="runway calculator"></label>
        <label class="field"><span>Page HTML</span><textarea name="html" rows="10" class="mono">${esc(SAMPLE_HTML)}</textarea></label>
      </form>
      <div class="tool-output"></div>`;
    const f = el.querySelector('form');
    const update = () => {
      const doc = new DOMParser().parseFromString(f.elements.html.value, 'text/html');
      const kw = f.elements.kw.value.trim().toLowerCase();
      const title = doc.querySelector('title')?.textContent.trim() || '';
      const desc = doc.querySelector('meta[name="description"]')?.getAttribute('content') || '';
      const h1s = [...doc.querySelectorAll('h1')];
      const imgs = [...doc.querySelectorAll('img')];
      const noAlt = imgs.filter((i) => !i.getAttribute('alt'));
      const canonical = doc.querySelector('link[rel="canonical"]');
      const robots = doc.querySelector('meta[name="robots"]')?.getAttribute('content') || '';
      const lang = doc.documentElement.getAttribute('lang');
      const viewport = doc.querySelector('meta[name="viewport"]');
      const jsonLd = doc.querySelectorAll('script[type="application/ld+json"]').length;
      const links = [...doc.querySelectorAll('a[href]')];
      const text = doc.body?.textContent || '';
      const density = C.keywordDensity(text, kw);
      const serp = C.serpCheck({ title, description: desc });
      const checks = [
        [serp.titleStatus === 'good', `Title tag is ${serp.titleLength} chars`, 'Aim for 30–60 characters.'],
        [kw && title.toLowerCase().includes(kw), 'Keyword appears in title', 'Put the primary keyword in the title.'],
        [serp.descriptionStatus === 'good', `Meta description is ${serp.descriptionLength} chars`, 'Aim for 70–160 characters.'],
        [h1s.length === 1, `${h1s.length} H1 heading(s)`, 'Use exactly one descriptive H1.'],
        [kw && h1s.some((h) => h.textContent.toLowerCase().includes(kw)), 'Keyword appears in H1', 'Include the keyword (or a close variant) in the H1.'],
        [noAlt.length === 0, `${imgs.length - noAlt.length}/${imgs.length} images have alt text`, 'Add descriptive alt text to every meaningful image.'],
        [Boolean(canonical), 'Canonical URL set', 'Add <link rel="canonical"> to avoid duplicates.'],
        [!/noindex/i.test(robots), 'Page is indexable', 'meta robots contains noindex!'],
        [Boolean(viewport), 'Mobile viewport meta tag', 'Add <meta name="viewport" content="width=device-width, initial-scale=1">.'],
        [Boolean(lang), 'html lang attribute', 'Add lang="en" (or your language) to <html>.'],
        [density.words >= 300, `${density.words} words of content`, 'Thin content: most ranking pages have substantially more useful text.'],
        [density.densityPct > 0 && density.densityPct <= 3, `Keyword density ${num(density.densityPct, 2)} %`, density.densityPct > 3 ? 'Looks stuffed — write naturally.' : 'Keyword not found in body text.'],
        [links.length > 0, `${links.length} link(s) on page`, 'Add internal links to related pages.'],
        [jsonLd > 0, `${jsonLd} JSON-LD block(s)`, 'Consider structured data (see Schema Generator).'],
      ];
      const passed = checks.filter((c) => c[0]).length;
      el.querySelector('.tool-output').innerHTML = `
        <div class="stats">${stat('Score', `${passed}/${checks.length}`, passed / checks.length > 0.8 ? 'good' : passed / checks.length > 0.5 ? 'warn' : 'bad')}</div>
        <ul class="checklist">${checks.map(([ok, label, fix]) => `<li class="${ok ? 'ok' : 'fail'}"><b>${ok ? '✓' : '✗'}</b> ${esc(label)}${ok ? '' : `<small>${esc(fix)}</small>`}</li>`).join('')}</ul>
        <h4>Top terms on the page</h4>
        <p class="chips">${C.topTerms(text, 2, 8).map(([t, c]) => `<span class="chip">${esc(t)} <b>${c}</b></span>`).join('') || '<span class="muted">Not enough text</span>'}</p>`;
    };
    f.addEventListener('input', () => {
      update();
      store.recordToolUse('on-page');
    });
    update();
  },
};

const trafficTool = numericTool({
  id: 'traffic-estimator',
  track: 'seo',
  title: 'Organic Traffic Estimator',
  description: 'Estimate monthly clicks from a keyword at a given Google position.',
  inputs: [
    { key: 'searchVolume', label: 'Monthly search volume', value: 4400 },
    { key: 'position', label: 'Ranking position', value: 3, step: 1, min: 1 },
    { key: 'convPct', label: 'Site conversion rate', suffix: '%', value: 2 },
    { key: 'valuePerConv', label: 'Value per conversion', prefix: '$', value: 50 },
  ],
  compute(v) {
    const r = C.organicTrafficEstimate(v);
    const conv = r.clicks * (v.convPct / 100);
    const rows = C.CTR_CURVE.map((ctr, i) => `<tr${i + 1 === Math.round(v.position) ? ' class="hl"' : ''}><td>#${i + 1}</td><td>${pct(ctr * 100, 1)}</td><td>${num(v.searchVolume * ctr, 0)}</td></tr>`).join('');
    return `<div class="stats">
      ${stat('Est. CTR', pct(r.ctr * 100))}
      ${stat('Clicks / month', num(r.clicks, 0))}
      ${stat('Conversions / month', num(conv, 1))}
      ${stat('Value / month', money(conv * v.valuePerConv))}
    </div>
    <table class="table"><thead><tr><th>Position</th><th>Approx. CTR</th><th>Clicks</th></tr></thead><tbody>${rows}</tbody></table>
    <p class="muted small">CTR curve is an approximation from public industry studies; real CTR varies with SERP features and brand.</p>`;
  },
});

const schemaTool = {
  id: 'schema-generator',
  track: 'seo',
  title: 'Schema (JSON-LD) Generator',
  description: 'Generate structured data for Organization, Article or FAQPage.',
  render(el) {
    el.innerHTML = `
      <form class="tool-form one-col">
        <label class="field"><span>Type</span><select name="type"><option>Organization</option><option>Article</option><option>FAQPage</option></select></label>
        <div data-fields></div>
      </form>
      <div class="tool-output"></div>`;
    const f = el.querySelector('form');
    const fieldsFor = {
      Organization: [['name', 'Name', 'Acme Analytics'], ['url', 'Website', 'https://acme.example'], ['logo', 'Logo URL', 'https://acme.example/logo.png'], ['sameAs', 'Social profiles (one per line)', 'https://www.linkedin.com/company/acme\nhttps://x.com/acme', true]],
      Article: [['headline', 'Headline', 'How to calculate startup runway'], ['author', 'Author name', 'Jane Founder'], ['datePublished', 'Date published', new Date().toISOString().slice(0, 10)], ['image', 'Image URL', 'https://acme.example/runway.png']],
      FAQPage: [['faq', 'Q&A pairs — "Question? | Answer" one per line', 'What is runway? | The number of months until cash runs out.\nWhat is burn rate? | Monthly net cash spent.', true]],
    };
    const renderFields = () => {
      el.querySelector('[data-fields]').innerHTML = fieldsFor[f.elements.type.value]
        .map(([k, label, val, multi]) => `<label class="field"><span>${label}</span>${multi ? `<textarea name="${k}" rows="3">${esc(val)}</textarea>` : `<input name="${k}" value="${esc(val)}">`}</label>`)
        .join('');
    };
    const update = () => {
      const g = (k) => f.elements[k]?.value.trim() || '';
      let data;
      if (f.elements.type.value === 'Organization') data = { '@context': 'https://schema.org', '@type': 'Organization', name: g('name'), url: g('url'), logo: g('logo'), sameAs: g('sameAs').split('\n').map((s) => s.trim()).filter(Boolean) };
      else if (f.elements.type.value === 'Article') data = { '@context': 'https://schema.org', '@type': 'Article', headline: g('headline'), author: { '@type': 'Person', name: g('author') }, datePublished: g('datePublished'), image: [g('image')] };
      else
        data = {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: g('faq').split('\n').filter((l) => l.includes('|')).map((l) => {
            const [q, a] = l.split('|').map((s) => s.trim());
            return { '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } };
          }),
        };
      const code = `<script type="application/ld+json">\n${JSON.stringify(data, null, 2)}\n</script>`;
      el.querySelector('.tool-output').innerHTML = `<pre class="code"><code>${esc(code)}</code></pre><button type="button" class="btn" data-copy>Copy</button>
        <a class="btn ghost" href="https://validator.schema.org/" target="_blank" rel="noopener">Validate at schema.org ↗</a>`;
      el.querySelector('[data-copy]').onclick = (e) => navigator.clipboard?.writeText(code).then(() => (e.target.textContent = 'Copied!'));
    };
    f.addEventListener('change', (e) => {
      if (e.target.name === 'type') renderFields();
      update();
    });
    f.addEventListener('input', () => {
      update();
      store.recordToolUse('schema-generator');
    });
    renderFields();
    update();
  },
};

/* ================= MARKETING ================= */

const utmTool = {
  id: 'utm-builder',
  track: 'marketing',
  title: 'UTM Link Builder',
  description: 'Tag links so analytics knows which campaign drove each visit.',
  render(el) {
    const fields = [
      ['url', 'Website URL *', 'https://example.com/pricing'],
      ['source', 'utm_source * (e.g. newsletter, google, linkedin)', 'newsletter'],
      ['medium', 'utm_medium * (e.g. email, cpc, social)', 'email'],
      ['campaign', 'utm_campaign *', 'spring_launch'],
      ['term', 'utm_term (paid keyword)', ''],
      ['content', 'utm_content (variant)', 'cta_button'],
    ];
    el.innerHTML = `<form class="tool-form">${fields.map(([k, l, v]) => `<label class="field"><span>${l}</span><input name="${k}" value="${v}"></label>`).join('')}</form><div class="tool-output"></div>`;
    const f = el.querySelector('form');
    const update = () => {
      const vals = Object.fromEntries(fields.map(([k]) => [k, f.elements[k].value]));
      const url = C.buildUtm(vals);
      const warn = [];
      if (/[A-Z]/.test(vals.source + vals.medium + vals.campaign)) warn.push('Uppercase letters are converted to lowercase — UTMs are case-sensitive in GA4.');
      if (!vals.source || !vals.medium || !vals.campaign) warn.push('source, medium and campaign are all recommended.');
      el.querySelector('.tool-output').innerHTML = url
        ? `<pre class="code wrap"><code>${esc(url)}</code></pre><button type="button" class="btn" data-copy>Copy link</button>${warn.map((w) => `<p class="verdict bad">⚠️ ${w}</p>`).join('')}`
        : '<p class="verdict bad">Enter a valid URL.</p>';
      const b = el.querySelector('[data-copy]');
      if (b) b.onclick = () => navigator.clipboard?.writeText(url).then(() => (b.textContent = 'Copied!'));
    };
    f.addEventListener('input', () => {
      update();
      store.recordToolUse('utm-builder');
    });
    update();
  },
};

const adTool = numericTool({
  id: 'ad-metrics',
  track: 'marketing',
  title: 'Ad Campaign Metrics',
  description: 'CTR, CPC, CPA and ROAS — and whether the campaign is profitable.',
  inputs: [
    { key: 'spend', label: 'Ad spend', prefix: '$', value: 2000 },
    { key: 'impressions', label: 'Impressions', value: 150000 },
    { key: 'clicks', label: 'Clicks', value: 3000 },
    { key: 'conversions', label: 'Conversions', value: 60 },
    { key: 'revenue', label: 'Revenue', prefix: '$', value: 4800 },
    { key: 'margin', label: 'Gross margin', suffix: '%', value: 60 },
  ],
  compute(v) {
    const r = C.adMetrics(v);
    const breakEvenRoas = 100 / (v.margin || 100);
    const grossProfit = v.revenue * (v.margin / 100) - v.spend;
    return `<div class="stats">
      ${stat('CTR', pct(r.ctrPct, 2))}
      ${stat('CPC', money(r.cpc, 2))}
      ${stat('CPM', money(r.cpm, 2))}
      ${stat('Conversion rate', pct(r.cvrPct, 2))}
      ${stat('CPA', money(r.cpa, 2))}
      ${stat('ROAS', `${num(r.roas, 2)}×`, r.roas >= breakEvenRoas ? 'good' : 'bad')}
      ${stat('Break-even ROAS', `${num(breakEvenRoas, 2)}×`)}
      ${stat('Gross profit after ads', money(grossProfit), grossProfit >= 0 ? 'good' : 'bad')}
    </div>
    ${verdict(grossProfit >= 0, 'Profitable on a gross-margin basis.', 'Losing money after product costs — improve CVR, AOV or targeting (or accept it only if LTV justifies it).')}`;
  },
});

const funnelTool = {
  id: 'funnel',
  track: 'marketing',
  title: 'Funnel Calculator (AARRR)',
  description: 'Multiply stage conversions to find the leakiest step.',
  render(el) {
    const stages = [
      ['Signed up', 5],
      ['Activated', 40],
      ['Retained (month 2)', 50],
      ['Paying', 30],
    ];
    el.innerHTML = `<form class="tool-form">
      <label class="field"><span>Visitors / month</span><input type="number" name="visitors" value="20000"></label>
      ${stages.map(([n, r], i) => `<label class="field"><span>${n} (% of previous)</span><span class="input-wrap"><input type="number" name="s${i}" value="${r}"><em>%</em></span></label>`).join('')}
      <label class="field"><span>Revenue per paying customer / month</span><span class="input-wrap"><em>$</em><input type="number" name="arpa" value="30"></span></label>
    </form><div class="tool-output"></div>`;
    const f = el.querySelector('form');
    const update = () => {
      const out = C.funnel({ visitors: +f.elements.visitors.value || 0, stages: stages.map(([name], i) => ({ name, ratePct: +f.elements['s' + i].value || 0 })) });
      const max = out[0].count || 1;
      const leakiest = out.slice(1).reduce((a, b) => (b.ratePct < a.ratePct ? b : a));
      const payers = out[out.length - 1].count;
      el.querySelector('.tool-output').innerHTML = `
        <div class="funnel">${out.map((s) => `<div class="funnel-row"><span class="funnel-name">${s.name}</span><span class="funnel-bar" style="width:${Math.max(2, (s.count / max) * 100)}%"></span><span class="funnel-count">${num(s.count, 0)}${s.name !== 'Visitors' ? ` <small>(${s.ratePct}%)</small>` : ''}</span></div>`).join('')}</div>
        <div class="stats">${stat('Overall conversion', pct((payers / max) * 100, 3))}${stat('Paying customers', num(payers, 0))}${stat('New MRR', money(payers * (+f.elements.arpa.value || 0)))}</div>
        <p class="verdict bad">🔍 Lowest-converting stage: <b>${leakiest.name}</b> (${leakiest.ratePct}%). A +10 pt improvement there adds ${num(payers * ((leakiest.ratePct + 10) / leakiest.ratePct) - payers, 0)} paying customers.</p>`;
    };
    f.addEventListener('input', () => {
      update();
      store.recordToolUse('funnel');
    });
    update();
  },
};

const abTool = {
  id: 'ab-test',
  track: 'marketing',
  title: 'A/B Test Significance & Sample Size',
  description: 'Is variant B really better? How much traffic do you need?',
  render(el) {
    el.innerHTML = `
      <h4>Plan: sample size</h4>
      <form class="tool-form" data-f="plan">
        <label class="field"><span>Baseline conversion</span><span class="input-wrap"><input type="number" name="baselinePct" value="3"><em>%</em></span></label>
        <label class="field"><span>Minimum detectable effect (relative)</span><span class="input-wrap"><input type="number" name="mdePct" value="20"><em>%</em></span></label>
      </form>
      <div class="tool-output" data-o="plan"></div>
      <h4>Analyse: results</h4>
      <form class="tool-form" data-f="res">
        <label class="field"><span>A visitors</span><input type="number" name="visitorsA" value="5000"></label>
        <label class="field"><span>A conversions</span><input type="number" name="conversionsA" value="150"></label>
        <label class="field"><span>B visitors</span><input type="number" name="visitorsB" value="5000"></label>
        <label class="field"><span>B conversions</span><input type="number" name="conversionsB" value="190"></label>
      </form>
      <div class="tool-output" data-o="res"></div>`;
    const plan = el.querySelector('[data-f=plan]');
    const res = el.querySelector('[data-f=res]');
    const update = () => {
      const n = C.abSampleSize({ baselinePct: +plan.elements.baselinePct.value, mdePct: +plan.elements.mdePct.value });
      el.querySelector('[data-o=plan]').innerHTML = `<div class="stats">${stat('Visitors per variant', Number.isFinite(n) ? num(n, 0) : '—')}${stat('Total visitors', Number.isFinite(n) ? num(n * 2, 0) : '—')}</div><p class="muted small">Two-sided test, 95 % confidence, 80 % power.</p>`;
      const r = C.abTest(Object.fromEntries([...res.elements].map((i) => [i.name, +i.value])));
      el.querySelector('[data-o=res]').innerHTML = `<div class="stats">
        ${stat('A conversion', pct(r.rateA, 2))}${stat('B conversion', pct(r.rateB, 2))}
        ${stat('Relative uplift', pct(r.upliftPct), r.upliftPct > 0 ? 'good' : 'bad')}
        ${stat('p-value', num(r.pValue, 4), r.significant ? 'good' : 'warn')}
      </div>
      ${verdict(r.significant, `Statistically significant at 95 % (z = ${num(r.z, 2)}).`, 'Not significant — keep collecting data (until your planned sample size) or treat as no difference.')}`;
    };
    el.addEventListener('input', () => {
      update();
      store.recordToolUse('ab-test');
    });
    update();
  },
};

const emailTool = numericTool({
  id: 'email-metrics',
  track: 'marketing',
  title: 'Email Campaign Metrics',
  description: 'Delivery, open, click-to-open and conversion rates for a campaign.',
  inputs: [
    { key: 'sent', label: 'Emails sent', value: 10000 },
    { key: 'bounced', label: 'Bounced', value: 150 },
    { key: 'opens', label: 'Unique opens', value: 3800 },
    { key: 'clicks', label: 'Unique clicks', value: 420 },
    { key: 'unsubscribes', label: 'Unsubscribes', value: 25 },
    { key: 'conversions', label: 'Conversions', value: 38 },
  ],
  compute(v) {
    const r = C.emailMetrics(v);
    return `<div class="stats">
      ${stat('Delivery rate', pct(r.deliveryPct), r.deliveryPct >= 98 ? 'good' : 'warn')}
      ${stat('Open rate', pct(r.openPct))}
      ${stat('Click rate', pct(r.ctrPct, 2))}
      ${stat('Click-to-open', pct(r.ctorPct), r.ctorPct >= 10 ? 'good' : 'warn')}
      ${stat('Unsubscribe rate', pct(r.unsubPct, 2), r.unsubPct <= 0.5 ? 'good' : 'bad')}
      ${stat('Click → conversion', pct(r.convPct))}
    </div>
    <p class="muted small">Open rates are inflated by Apple Mail Privacy Protection — judge content by clicks and CTOR.</p>`;
  },
});

export const TOOLS = [runwayTool, unitEconomicsTool, breakEvenTool, mrrTool, capTableTool, serpTool, onPageTool, trafficTool, schemaTool, utmTool, adTool, funnelTool, abTool, emailTool];
export const toolById = Object.fromEntries(TOOLS.map((t) => [t.id, t]));
