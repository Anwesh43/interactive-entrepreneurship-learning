import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as C from '../js/calc.js';
import finance from '../js/data/finance.js';
import seo from '../js/data/seo.js';
import marketing from '../js/data/marketing.js';
import aiSeo from '../js/data/ai-seo.js';

const close = (a, b, eps = 1e-6) => assert.ok(Math.abs(a - b) < eps, `${a} ≈ ${b}`);

test('runway without growth', () => {
  const r = C.runway({ cash: 600000, monthlyRevenue: 20000, monthlyExpenses: 70000 });
  assert.equal(r.netBurn, 50000);
  close(r.months, 12);
  assert.equal(r.defaultAlive, false);
});

test('runway default alive when revenue grows fast', () => {
  const r = C.runway({ cash: 500000, monthlyRevenue: 20000, monthlyExpenses: 40000, revenueGrowthPct: 15 });
  assert.equal(r.defaultAlive, true);
});

test('unit economics', () => {
  const r = C.unitEconomics({ arpa: 100, grossMarginPct: 75, churnPct: 2.5, cac: 1000 });
  close(r.ltv, 3000);
  close(r.ltvToCac, 3);
  close(r.paybackMonths, 1000 / 75);
});

test('priced round with option pool shuffle', () => {
  const r = C.pricedRound({ preMoney: 8e6, investment: 2e6, preShares: 1e7, poolTargetPct: 10 });
  close(r.investorPct, 0.2);
  close(r.existingHoldersPct, 0.7);
  close(r.effectivePreMoney, 7e6, 1e-3);
});

test('post-money SAFE', () => {
  close(C.safeConversion({ investment: 1e6, valuationCap: 1e7 }).ownership, 0.1);
});

test('break-even', () => {
  const r = C.breakEven({ fixedCosts: 1000, pricePerUnit: 30, variableCostPerUnit: 10 });
  close(r.units, 50);
  assert.equal(C.breakEven({ fixedCosts: 1, pricePerUnit: 5, variableCostPerUnit: 6 }).units, Infinity);
});

test('mrr projection', () => {
  const r = C.mrrProjection({ startMrr: 10000, newMrrPerMonth: 3000, expansionPct: 10, churnPct: 5, months: 1 });
  close(r.endMrr, 13500);
});

test('serp and keyword density', () => {
  assert.equal(C.serpCheck({ title: 'x'.repeat(70), description: '' }).titleStatus, 'long');
  const d = C.keywordDensity('Runway calculator. The runway calculator is free.', 'runway calculator');
  assert.equal(d.occurrences, 2);
});

test('utm builder lowercases and keeps params', () => {
  const u = C.buildUtm({ url: 'example.com/a?x=1', source: 'News Letter', medium: 'email', campaign: 'Q1' });
  assert.equal(u, 'https://example.com/a?x=1&utm_source=news_letter&utm_medium=email&utm_campaign=q1');
  assert.equal(C.buildUtm({ url: '' }), '');
});

test('ad metrics', () => {
  const r = C.adMetrics({ spend: 500, impressions: 10000, clicks: 200, conversions: 10, revenue: 2000 });
  close(r.roas, 4);
  close(r.ctrPct, 2);
  close(r.cpa, 50);
});

test('funnel', () => {
  const out = C.funnel({ visitors: 10000, stages: [{ name: 's', ratePct: 5 }, { name: 'p', ratePct: 20 }] });
  close(out.at(-1).count, 100);
});

test('A/B test significance and sample size', () => {
  const sig = C.abTest({ visitorsA: 5000, conversionsA: 150, visitorsB: 5000, conversionsB: 190 });
  assert.ok(sig.pValue < 0.05);
  const ns = C.abTest({ visitorsA: 1000, conversionsA: 30, visitorsB: 1000, conversionsB: 32 });
  assert.equal(ns.significant, false);
  const n = C.abSampleSize({ baselinePct: 3, mdePct: 20 });
  assert.ok(n > 13000 && n < 15000, `n=${n}`); // matches Evan Miller's calculator (~13.9k)
});

test('curriculum data is well-formed', () => {
  const ids = new Set();
  for (const track of [finance, seo, marketing, aiSeo]) {
    assert.ok(track.modules.length >= 5);
    for (const m of track.modules) {
      assert.ok(!ids.has(m.id), `duplicate module id ${m.id}`);
      ids.add(m.id);
      assert.ok(m.references.length >= 3, `${m.id} needs references`);
      for (const r of m.references) assert.match(r.url, /^https?:\/\//);
      for (const t of m.tasks) {
        assert.ok(!ids.has(t.id), `duplicate task id ${t.id}`);
        ids.add(t.id);
      }
      for (const q of m.quiz) assert.ok(q.answer >= 0 && q.answer < q.options.length, `${m.id}: bad answer index`);
    }
  }
});

test('AI robots.txt builder', () => {
  const r = C.aiRobotsTxt({ policy: { GPTBot: 'block', 'OAI-SearchBot': 'allow' }, sitemap: 'https://x.dev/sitemap.xml' });
  assert.match(r.text, /User-agent: GPTBot\nDisallow: \//);
  assert.match(r.text, /User-agent: OAI-SearchBot\nAllow: \//);
  assert.match(r.text, /Sitemap: https:\/\/x.dev\/sitemap.xml/);
  assert.deepEqual(r.warnings, []); // blocking a training bot has no visibility cost
  const s = C.aiRobotsTxt({ policy: { PerplexityBot: 'block' } });
  assert.equal(s.warnings.length, 1);
  const p = C.aiRobotsTxt({ policy: {}, disallowPaths: ['/admin'] });
  assert.match(p.text, /User-agent: ClaudeBot\nDisallow: \/admin/);
});

test('llms.txt generator', () => {
  const t = C.llmsTxt({ name: 'Acme', summary: 'Analytics for startups', sections: [{ title: 'Docs', links: C.parseLinkLines('Start | https://a.dev/start.md | 5 min\nbad line') }, { title: 'Empty', links: [] }] });
  assert.equal(t, '# Acme\n\n> Analytics for startups\n\n## Docs\n\n- [Start](https://a.dev/start.md): 5 min\n');
});

test('citability rewards answer-first, facts and sources', () => {
  const good = C.citability('## What is runway?\n\nRunway is the number of months a startup can operate before cash runs out. According to [YC](https://ycombinator.com) most raise with 6 months left; 40% of seed startups have under 12 months.\n\n- Burn: $50k\n\nUpdated: May 2026', 'what is startup runway');
  const bad = C.citability('We love helping founders. Our team is passionate and our journey started years ago in a garage.', 'what is startup runway');
  assert.ok(good.score > bad.score + 30, `${good.score} vs ${bad.score}`);
  assert.equal(good.checks.find((c) => c.id === 'answer-first').ok, true);
  assert.equal(bad.checks.find((c) => c.id === 'answer-first').ok, false);
  const byline = (t) => C.citability(t).checks.find((c) => c.id === 'author').ok;
  assert.equal(byline('Updated 2026 · By Jane Founder'), true);
  assert.equal(byline('Author: Sam Lee'), true);
  assert.equal(byline('Sorted by the date of the event'), false);
});

test('AI visibility share of voice', () => {
  const r = C.aiVisibility([{ name: 'A', prompts: 20, mentioned: 12, cited: 6, competitorMentions: 36 }]);
  assert.equal(r.total.sovPct, 25);
  assert.equal(r.total.mentionRatePct, 60);
  assert.ok(new RegExp(C.AI_REFERRAL_REGEX).test('chatgpt.com'));
  assert.ok(!new RegExp(C.AI_REFERRAL_REGEX).test('google.com'));
});
