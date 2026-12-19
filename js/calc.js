// Pure calculation helpers used by the practice tools.
// Kept free of DOM access so they can be unit-tested with `node --test`.

const safeDiv = (a, b) => (b === 0 || !Number.isFinite(b) ? NaN : a / b);

/* ---------------- Startup finance ---------------- */

/** Net burn and runway in months. */
export function runway({ cash, monthlyRevenue, monthlyExpenses, revenueGrowthPct = 0, expenseGrowthPct = 0, maxMonths = 120 }) {
  const netBurn = monthlyExpenses - monthlyRevenue;
  let balance = cash;
  let rev = monthlyRevenue;
  let exp = monthlyExpenses;
  const series = [{ month: 0, balance }];
  let months = null;
  for (let m = 1; m <= maxMonths; m++) {
    balance += rev - exp;
    series.push({ month: m, balance });
    if (balance < 0 && months === null) {
      // fraction of the month the money lasted
      const prev = series[m - 1].balance;
      months = m - 1 + safeDiv(prev, prev - balance);
      break;
    }
    rev *= 1 + revenueGrowthPct / 100;
    exp *= 1 + expenseGrowthPct / 100;
  }
  const defaultAlive = months === null;
  return { netBurn, months, defaultAlive, series };
}

/** SaaS-style unit economics. churnPct is monthly logo churn. */
export function unitEconomics({ arpa, grossMarginPct, churnPct, cac }) {
  const monthlyGrossProfit = arpa * (grossMarginPct / 100);
  const lifetimeMonths = safeDiv(1, churnPct / 100);
  const ltv = monthlyGrossProfit * lifetimeMonths;
  const ltvToCac = safeDiv(ltv, cac);
  const paybackMonths = safeDiv(cac, monthlyGrossProfit);
  return { monthlyGrossProfit, lifetimeMonths, ltv, ltvToCac, paybackMonths };
}

/** Priced round dilution with an option pool created pre-money (the common "option pool shuffle"). */
export function pricedRound({ preMoney, investment, preShares, poolTargetPct = 0, existingPoolShares = 0 }) {
  const postMoney = preMoney + investment;
  const investorPct = investment / postMoney;
  const poolPct = poolTargetPct / 100;
  // Post-money shares S: investor owns investorPct*S, pool owns poolPct*S.
  // Pre-round shares (excluding any new pool) = preShares - existingPoolShares + existingPool topped up.
  const foundersAndOthers = preShares - existingPoolShares;
  const postShares = safeDiv(foundersAndOthers, 1 - investorPct - poolPct);
  const investorShares = investorPct * postShares;
  const poolShares = poolPct * postShares;
  const pricePerShare = safeDiv(investment, investorShares);
  const effectivePreMoney = pricePerShare * foundersAndOthers;
  return {
    postMoney,
    pricePerShare,
    postShares,
    investorShares,
    poolShares,
    existingHoldersPct: safeDiv(foundersAndOthers, postShares),
    investorPct,
    poolPct,
    effectivePreMoney,
  };
}

/** Post-money SAFE ownership at conversion (simplified YC post-money SAFE). */
export function safeConversion({ investment, valuationCap, discountPct = 0, nextRoundPreMoney = 0 }) {
  const capOwnership = safeDiv(investment, valuationCap);
  let discountOwnership = 0;
  if (discountPct > 0 && nextRoundPreMoney > 0) {
    discountOwnership = safeDiv(investment, nextRoundPreMoney * (1 - discountPct / 100));
  }
  const ownership = Math.max(capOwnership, discountOwnership);
  return { capOwnership, discountOwnership, ownership, usedCap: capOwnership >= discountOwnership };
}

/** Break-even units and revenue. */
export function breakEven({ fixedCosts, pricePerUnit, variableCostPerUnit }) {
  const contribution = pricePerUnit - variableCostPerUnit;
  const contributionMarginPct = safeDiv(contribution, pricePerUnit) * 100;
  const units = contribution > 0 ? fixedCosts / contribution : Infinity;
  return { contribution, contributionMarginPct, units, revenue: units * pricePerUnit };
}

/** MRR projection with new MRR, expansion and churn. */
export function mrrProjection({ startMrr, newMrrPerMonth, newMrrGrowthPct = 0, churnPct = 0, expansionPct = 0, months = 12 }) {
  const rows = [];
  let mrr = startMrr;
  let newMrr = newMrrPerMonth;
  for (let m = 1; m <= months; m++) {
    const churned = mrr * (churnPct / 100);
    const expansion = mrr * (expansionPct / 100);
    mrr = mrr + newMrr + expansion - churned;
    rows.push({ month: m, mrr, newMrr, churned, expansion });
    newMrr *= 1 + newMrrGrowthPct / 100;
  }
  const nrr = (1 + (expansionPct - churnPct) / 100) ** 12 * 100;
  return { rows, endMrr: mrr, arr: mrr * 12, annualNrrPct: nrr };
}

/* ---------------- SEO ---------------- */

/** Rough SERP limits: Google truncates by pixel width; chars are a practical proxy. */
export function serpCheck({ title = '', description = '' }) {
  const t = title.trim().length;
  const d = description.trim().length;
  return {
    titleLength: t,
    descriptionLength: d,
    titleStatus: t === 0 ? 'missing' : t < 30 ? 'short' : t > 60 ? 'long' : 'good',
    descriptionStatus: d === 0 ? 'missing' : d < 70 ? 'short' : d > 160 ? 'long' : 'good',
  };
}

export function keywordDensity(text, keyword) {
  const words = (text.toLowerCase().match(/[\p{L}\p{N}']+/gu) || []);
  const kw = keyword.toLowerCase().trim();
  if (!kw || words.length === 0) return { words: words.length, occurrences: 0, densityPct: 0 };
  const kwWords = kw.split(/\s+/);
  let occurrences = 0;
  for (let i = 0; i <= words.length - kwWords.length; i++) {
    if (kwWords.every((w, j) => words[i + j] === w)) occurrences++;
  }
  return { words: words.length, occurrences, densityPct: (occurrences * kwWords.length / words.length) * 100 };
}

/** Top n-grams, useful for spotting what a page is "about". */
export function topTerms(text, n = 1, limit = 10) {
  const stop = new Set('a an and are as at be but by for from has have i in is it its of on or that the this to was were will with you your we our'.split(' '));
  const words = (text.toLowerCase().match(/[\p{L}\p{N}']+/gu) || []).filter((w) => w.length > 1);
  const counts = new Map();
  for (let i = 0; i <= words.length - n; i++) {
    const gram = words.slice(i, i + n);
    if (gram.every((w) => stop.has(w))) continue;
    if (n === 1 && stop.has(gram[0])) continue;
    const key = gram.join(' ');
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, limit);
}

/** Estimated organic clicks from rank using an approximate CTR curve. */
export const CTR_CURVE = [0.28, 0.15, 0.11, 0.08, 0.06, 0.045, 0.035, 0.03, 0.025, 0.02];
export function organicTrafficEstimate({ searchVolume, position }) {
  const ctr = position >= 1 && position <= 10 ? CTR_CURVE[Math.round(position) - 1] : 0.005;
  return { ctr, clicks: searchVolume * ctr };
}

/* ---------------- Digital marketing ---------------- */

export function buildUtm({ url, source, medium, campaign, term, content }) {
  if (!url || /\s/.test(url.trim())) return '';
  let u;
  try {
    u = new URL(url.match(/^https?:\/\//) ? url : `https://${url}`);
  } catch {
    return '';
  }
  const params = { utm_source: source, utm_medium: medium, utm_campaign: campaign, utm_term: term, utm_content: content };
  for (const [k, v] of Object.entries(params)) {
    if (v && v.trim()) u.searchParams.set(k, v.trim().toLowerCase().replace(/\s+/g, '_'));
  }
  return u.toString();
}

export function adMetrics({ spend, impressions, clicks, conversions, revenue }) {
  return {
    ctrPct: safeDiv(clicks, impressions) * 100,
    cpc: safeDiv(spend, clicks),
    cpm: safeDiv(spend, impressions) * 1000,
    cvrPct: safeDiv(conversions, clicks) * 100,
    cpa: safeDiv(spend, conversions),
    roas: safeDiv(revenue, spend),
    profit: revenue - spend,
  };
}

/** Funnel: visitors then a list of stage conversion rates (%). */
export function funnel({ visitors, stages }) {
  let count = visitors;
  const out = [{ name: 'Visitors', count, ratePct: 100 }];
  for (const s of stages) {
    count = count * (s.ratePct / 100);
    out.push({ name: s.name, count, ratePct: s.ratePct });
  }
  return out;
}

function normCdf(z) {
  // Abramowitz-Stegun approximation
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp((-z * z) / 2);
  const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return z > 0 ? 1 - p : p;
}

/** Two-proportion z-test for an A/B test. */
export function abTest({ visitorsA, conversionsA, visitorsB, conversionsB }) {
  const pA = safeDiv(conversionsA, visitorsA);
  const pB = safeDiv(conversionsB, visitorsB);
  const pPool = safeDiv(conversionsA + conversionsB, visitorsA + visitorsB);
  const se = Math.sqrt(pPool * (1 - pPool) * (1 / visitorsA + 1 / visitorsB));
  const z = safeDiv(pB - pA, se);
  const pValue = 2 * (1 - normCdf(Math.abs(z)));
  return {
    rateA: pA * 100,
    rateB: pB * 100,
    upliftPct: safeDiv(pB - pA, pA) * 100,
    z,
    pValue,
    significant: Number.isFinite(pValue) && pValue < 0.05,
  };
}

/** Sample size per variant (two-sided alpha=0.05, power=0.8). */
export function abSampleSize({ baselinePct, mdePct }) {
  const p1 = baselinePct / 100;
  const p2 = p1 * (1 + mdePct / 100);
  const zA = 1.959964;
  const zB = 0.841621;
  const pBar = (p1 + p2) / 2;
  const n = ((zA * Math.sqrt(2 * pBar * (1 - pBar)) + zB * Math.sqrt(p1 * (1 - p1) + p2 * (1 - p2))) ** 2) / (p2 - p1) ** 2;
  return Math.ceil(n);
}

export function emailMetrics({ sent, bounced, opens, clicks, unsubscribes, conversions }) {
  const delivered = Math.max(0, sent - bounced);
  return {
    delivered,
    deliveryPct: safeDiv(delivered, sent) * 100,
    openPct: safeDiv(opens, delivered) * 100,
    ctrPct: safeDiv(clicks, delivered) * 100,
    ctorPct: safeDiv(clicks, opens) * 100,
    unsubPct: safeDiv(unsubscribes, delivered) * 100,
    convPct: safeDiv(conversions, clicks) * 100,
  };
}

/* ---------------- AI SEO ---------------- */

/** Known AI user agents. purpose: search (live answers), user (fetch on a user's request), training. */
export const AI_BOTS = [
  { agent: 'OAI-SearchBot', company: 'OpenAI', purpose: 'search', product: 'ChatGPT search results' },
  { agent: 'ChatGPT-User', company: 'OpenAI', purpose: 'user', product: 'Pages ChatGPT visits when a user asks' },
  { agent: 'GPTBot', company: 'OpenAI', purpose: 'training', product: 'Training OpenAI models' },
  { agent: 'Claude-SearchBot', company: 'Anthropic', purpose: 'search', product: 'Claude search results' },
  { agent: 'Claude-User', company: 'Anthropic', purpose: 'user', product: 'Pages Claude visits when a user asks' },
  { agent: 'ClaudeBot', company: 'Anthropic', purpose: 'training', product: 'Training Anthropic models' },
  { agent: 'PerplexityBot', company: 'Perplexity', purpose: 'search', product: 'Perplexity answers and citations' },
  { agent: 'Perplexity-User', company: 'Perplexity', purpose: 'user', product: 'Pages Perplexity visits when a user asks' },
  { agent: 'Google-Extended', company: 'Google', purpose: 'training', product: 'Gemini training & grounding (not Google Search / AI Overviews)' },
  { agent: 'Applebot-Extended', company: 'Apple', purpose: 'training', product: 'Training Apple foundation models' },
  { agent: 'CCBot', company: 'Common Crawl', purpose: 'training', product: 'Open web dataset used by many model trainers' },
];

/**
 * Build robots.txt rules for AI bots.
 * policy: { [agent]: 'allow' | 'block' }, sitemap?: string, disallowPaths?: string[] (applied to allowed bots)
 */
export function aiRobotsTxt({ policy = {}, sitemap = '', disallowPaths = [] }) {
  const lines = ['# AI crawler policy (generated)', ''];
  const blocked = [];
  for (const bot of AI_BOTS) {
    const rule = policy[bot.agent] || 'allow';
    if (rule === 'block') blocked.push(bot);
    lines.push(`# ${bot.company} – ${bot.product}`);
    lines.push(`User-agent: ${bot.agent}`);
    if (rule === 'block') lines.push('Disallow: /');
    else if (disallowPaths.length) disallowPaths.forEach((p) => lines.push(`Disallow: ${p}`));
    else lines.push('Allow: /');
    lines.push('');
  }
  if (sitemap.trim()) lines.push(`Sitemap: ${sitemap.trim()}`);
  const warnings = [];
  for (const b of blocked) {
    if (b.purpose === 'search') warnings.push(`Blocking ${b.agent} removes you from ${b.product}.`);
    if (b.purpose === 'user') warnings.push(`Blocking ${b.agent} stops ${b.company} fetching your pages when users ask about them.`);
  }
  return { text: lines.join('\n').trim() + '\n', blocked: blocked.map((b) => b.agent), warnings };
}

/** Generate an llms.txt file following the llmstxt.org format. sections: [{ title, links: [{ title, url, note }] }] */
export function llmsTxt({ name, summary = '', details = '', sections = [] }) {
  const out = [`# ${name || 'Your site'}`, ''];
  if (summary.trim()) out.push(`> ${summary.trim().replace(/\n+/g, ' ')}`, '');
  if (details.trim()) out.push(details.trim(), '');
  for (const s of sections) {
    const links = s.links.filter((l) => l.title && l.url);
    if (!s.title || links.length === 0) continue;
    out.push(`## ${s.title}`, '');
    links.forEach((l) => out.push(`- [${l.title}](${l.url})${l.note ? `: ${l.note}` : ''}`));
    out.push('');
  }
  return out.join('\n').trim() + '\n';
}

/** Parse "Title | URL | note" lines into link objects. */
export function parseLinkLines(text) {
  return text
    .split('\n')
    .map((l) => l.split('|').map((s) => s.trim()))
    .filter(([title, url]) => title && url)
    .map(([title, url, note = '']) => ({ title, url, note }));
}

const STOP = new Set('a an and are as at be by can do does for from how i in is it my of on or should the to what when where which who why will with you your'.split(' '));
const contentWords = (s) => (s.toLowerCase().match(/[\p{L}\p{N}]+/gu) || []).filter((w) => w.length > 2 && !STOP.has(w));

/**
 * Heuristic "AI citability" score for a passage of Markdown/plain text and a target question.
 * Checks the patterns AI answer engines tend to quote: direct answers, facts, sources, structure.
 */
export function citability(text, question = '') {
  const body = text.trim();
  const lines = body.split('\n');
  const headings = lines.filter((l) => /^#{1,6}\s/.test(l));
  const paragraphs = body.split(/\n\s*\n/).map((p) => p.trim()).filter((p) => p && !/^#{1,6}\s/.test(p));
  const prose = paragraphs.filter((p) => !/^([-*]|\d+\.|\|)/.test(p));
  const words = (body.match(/[\p{L}\p{N}']+/gu) || []).length;
  const firstChunk = (prose[0] || '').split(/\s+/).slice(0, 60).join(' ');
  const qWords = [...new Set(contentWords(question))];
  const overlap = qWords.length ? qWords.filter((w) => firstChunk.toLowerCase().includes(w)).length / qWords.length : 0;
  const stats = (body.match(/\b\d[\d,.]*\s?(%|percent|x\b|×|\$|usd|million|billion|k\b)|\$\s?\d[\d,.]*/gi) || []).length;
  const sources = (body.match(/\[[^\]]+\]\(https?:\/\/[^)]+\)|https?:\/\/\S+|according to|source:|study|survey|report(ed)? by/gi) || []).length;
  const quotes = (body.match(/[“"][^”"]{15,}[”"]/g) || []).length;
  const questionHeadings = headings.filter((h) => /\?\s*$/.test(h) || /^#{1,6}\s+(how|what|why|when|which|who|can|should|is|are|do|does)\b/i.test(h)).length;
  const hasList = /^\s*([-*]|\d+\.)\s+/m.test(body);
  const hasTable = /^\s*\|.+\|\s*$/m.test(body);
  const avgParaWords = prose.length ? prose.reduce((a, p) => a + p.split(/\s+/).length, 0) / prose.length : 0;
  const dated = /(updated|published|as of)\s*:?\s*(\w+\s+)?\d{4}|\b20\d{2}-\d{2}-\d{2}\b/i.test(body);
  const author = /\b[Bb]y\s+[A-Z][a-z]+/.test(body) || /\bauthor:/i.test(body);
  const definition = /\b(is|are|means|refers to)\b\s+(a|an|the)\b/i.test(firstChunk);

  const checks = [
    { id: 'answer-first', ok: qWords.length ? overlap >= 0.5 : prose.length > 0, weight: 3, label: 'Answers the question in the first ~60 words', fix: 'Open with a direct, self-contained answer that repeats the key terms of the question.' },
    { id: 'definition', ok: definition, weight: 1, label: 'Opening sentence defines the topic clearly', fix: 'Use an "X is a …" or "X means …" sentence early on.' },
    { id: 'stats', ok: stats >= 2, weight: 2, label: `${stats} specific statistic(s) or figure(s)`, fix: 'Add concrete numbers (%, $, counts, dates) that can be quoted.' },
    { id: 'sources', ok: sources >= 1, weight: 2, label: `${sources} cited source(s)`, fix: 'Link to or name the sources behind your claims ("according to …").' },
    { id: 'quotes', ok: quotes >= 1, weight: 1, label: `${quotes} expert quote(s)`, fix: 'Include a short quotation from a named expert or customer.' },
    { id: 'q-headings', ok: questionHeadings >= 1, weight: 2, label: `${questionHeadings} question-style heading(s)`, fix: 'Phrase H2/H3s as the questions people ask.' },
    { id: 'structure', ok: hasList || hasTable, weight: 1, label: 'Uses a list or table', fix: 'Break steps, options or comparisons into a list or table.' },
    { id: 'short-paras', ok: avgParaWords > 0 && avgParaWords <= 80, weight: 1, label: `Average paragraph ${Math.round(avgParaWords)} words`, fix: 'Keep paragraphs under ~80 words so each can stand alone as a quote.' },
    { id: 'depth', ok: words >= 300, weight: 1, label: `${words} words`, fix: 'Cover the topic in enough depth to answer follow-up sub-questions.' },
    { id: 'fresh', ok: dated, weight: 1, label: 'Shows a published/updated date', fix: 'Add "Updated: <month year>" for time-sensitive topics.' },
    { id: 'author', ok: author, weight: 1, label: 'Names an author', fix: 'Add a byline with a real person and their relevant experience.' },
  ];
  const total = checks.reduce((a, c) => a + c.weight, 0);
  const got = checks.filter((c) => c.ok).reduce((a, c) => a + c.weight, 0);
  return { score: Math.round((got / total) * 100), checks, words };
}

/** AI visibility from a prompt panel. engines: [{ name, prompts, mentioned, cited, competitorMentions }] */
export function aiVisibility(engines) {
  const rows = engines.map((e) => ({
    ...e,
    mentionRatePct: safeDiv(e.mentioned, e.prompts) * 100,
    citationRatePct: safeDiv(e.cited, e.prompts) * 100,
    sovPct: safeDiv(e.mentioned, e.mentioned + e.competitorMentions) * 100,
  }));
  const sum = (k) => engines.reduce((a, e) => a + (e[k] || 0), 0);
  return {
    rows,
    total: {
      prompts: sum('prompts'),
      mentionRatePct: safeDiv(sum('mentioned'), sum('prompts')) * 100,
      citationRatePct: safeDiv(sum('cited'), sum('prompts')) * 100,
      sovPct: safeDiv(sum('mentioned'), sum('mentioned') + sum('competitorMentions')) * 100,
    },
  };
}

/** GA4 regex for sessions referred by AI assistants. */
export const AI_REFERRAL_REGEX = '^(chatgpt\\.com|chat\\.openai\\.com|perplexity\\.ai|www\\.perplexity\\.ai|claude\\.ai|gemini\\.google\\.com|copilot\\.microsoft\\.com|you\\.com)$';
