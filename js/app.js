import finance from './data/finance.js';
import seo from './data/seo.js';
import marketing from './data/marketing.js';
import aiSeo from './data/ai-seo.js';
import pluginGroups from './data/plugins.js';
import { store, PASS_PCT } from './storage.js';
import { TOOLS, toolById } from './tools.js';
import { escapeHtml as esc, ring, bar, toast, mountQuiz, shuffle } from './ui.js';

const TRACKS = [finance, seo, marketing, aiSeo];
const trackById = Object.fromEntries(TRACKS.map((t) => [t.id, t]));
const moduleIndex = {};
TRACKS.forEach((t) => t.modules.forEach((m, i) => (moduleIndex[m.id] = { track: t, module: m, index: i })));

const app = document.getElementById('app');
let cleanup = [];

/* ---------------- theme ---------------- */
const THEMES = {
  dark: { icon: '🌙', label: 'Dark' },
  glass: { icon: '🔮', label: 'Glass' },
  light: { icon: '☀️', label: 'Light' },
};
const THEME_ORDER = Object.keys(THEMES);
const nextTheme = (t) => THEME_ORDER[(THEME_ORDER.indexOf(t) + 1) % THEME_ORDER.length];

function applyTheme(theme) {
  if (!THEMES[theme]) theme = 'dark';
  document.documentElement.dataset.theme = theme;
  const btn = document.getElementById('theme-toggle');
  if (btn) {
    const next = nextTheme(theme);
    btn.textContent = THEMES[next].icon;
    btn.setAttribute('aria-label', `Switch to ${THEMES[next].label.toLowerCase()} theme`);
    btn.title = btn.getAttribute('aria-label');
  }
}
applyTheme(store.getTheme());
document.getElementById('theme-toggle').addEventListener('click', () => {
  const next = nextTheme(document.documentElement.dataset.theme);
  store.setTheme(next);
  applyTheme(next);
});

/* ---------------- progress helpers ---------------- */
function moduleProgress(m) {
  const tasksDone = m.tasks.filter((t) => store.isTaskDone(t.id)).length;
  const read = store.isRead(m.id);
  const quiz = store.quizPassed(m.id);
  const total = m.tasks.length + 2;
  const done = tasksDone + (read ? 1 : 0) + (quiz ? 1 : 0);
  return { read, quiz, tasksDone, value: done / total, complete: done === total };
}

function trackProgress(t) {
  const ps = t.modules.map(moduleProgress);
  return {
    value: ps.reduce((a, p) => a + p.value, 0) / ps.length,
    completed: ps.filter((p) => p.complete).length,
    total: ps.length,
  };
}

function overall() {
  const all = TRACKS.flatMap((t) => t.modules.map(moduleProgress));
  return all.reduce((a, p) => a + p.value, 0) / all.length;
}

function nextModule() {
  for (const t of TRACKS) for (const m of t.modules) if (!moduleProgress(m).complete) return { t, m };
  return null;
}

/* ---------------- views ---------------- */

function viewDashboard() {
  const s = store.get();
  const stats = {
    lessons: Object.keys(s.reads).length,
    quizzes: Object.keys(s.quizzes).filter((id) => store.quizPassed(id)).length,
    tasks: Object.keys(s.tasks).length,
    tools: Object.keys(s.tools).length,
  };
  const totalModules = TRACKS.reduce((a, t) => a + t.modules.length, 0);
  const totalTasks = TRACKS.reduce((a, t) => a + t.modules.reduce((b, m) => b + m.tasks.length, 0), 0);
  const nm = nextModule();

  app.innerHTML = `
    <section class="hero card">
      <div>
        <h1>Learn by doing 🚀</h1>
        <p class="muted">Startup finance, SEO, AI SEO and digital marketing — read the lesson, practise with real calculators, pass the quiz. Progress is saved in this browser.</p>
        ${nm ? `<a class="btn" href="#/module/${nm.m.id}">${Object.keys(s.reads).length ? 'Continue' : 'Start'}: ${esc(nm.m.title)} →</a>` : '<p class="verdict good">🎓 You completed every module!</p>'}
        <a class="btn ghost" href="#/quiz/all">⚡ Quick quiz</a>
      </div>
      <div class="hero-ring">${ring(overall(), 130, 'Overall progress')}<span class="muted small">overall</span></div>
    </section>

    <section class="stats stats-4">
      <div class="stat"><span class="stat-label">🔥 Streak</span><span class="stat-value">${store.streak()} day${store.streak() === 1 ? '' : 's'}</span></div>
      <div class="stat"><span class="stat-label">📖 Lessons read</span><span class="stat-value">${stats.lessons} / ${totalModules}</span></div>
      <div class="stat"><span class="stat-label">🧠 Quizzes passed</span><span class="stat-value">${stats.quizzes} / ${totalModules}</span></div>
      <div class="stat"><span class="stat-label">✅ Practice tasks</span><span class="stat-value">${stats.tasks} / ${totalTasks}</span></div>
    </section>

    <section class="grid-3 grid-tracks">
      ${TRACKS.map((t) => {
        const p = trackProgress(t);
        return `<a class="card track-card" href="#/track/${t.id}" style="--track:${t.color}">
          <div class="track-icon">${t.icon}</div>
          <h2>${esc(t.title)}</h2>
          <p class="muted">${esc(t.tagline)}</p>
          ${bar(p.value, t.color)}
          <p class="small muted">${p.completed}/${p.total} modules complete · ${Math.round(p.value * 100)}%</p>
        </a>`;
      }).join('')}
    </section>

    <section class="card">
      <h3>Activity (last 12 weeks)</h3>
      ${heatmap(s.activity)}
    </section>`;
}

function heatmap(activity) {
  const days = 84;
  const cells = [];
  const d = new Date();
  d.setDate(d.getDate() - (days - 1));
  for (let i = 0; i < days; i++) {
    const key = d.toISOString().slice(0, 10);
    const n = activity[key] || 0;
    const lvl = n === 0 ? 0 : n < 3 ? 1 : n < 6 ? 2 : n < 10 ? 3 : 4;
    cells.push(`<span class="hm l${lvl}" title="${key}: ${n} action${n === 1 ? '' : 's'}"></span>`);
    d.setDate(d.getDate() + 1);
  }
  return `<div class="heatmap">${cells.join('')}</div>`;
}

function viewTrack(id) {
  const t = trackById[id];
  if (!t) return notFound();
  const p = trackProgress(t);
  const tools = TOOLS.filter((x) => x.track === id);
  app.innerHTML = `
    <nav class="crumbs"><a href="#/">Dashboard</a> › ${esc(t.title)}</nav>
    <header class="track-head" style="--track:${t.color}">
      <span class="track-icon big">${t.icon}</span>
      <div><h1>${esc(t.title)}</h1><p class="muted">${esc(t.tagline)}</p></div>
      <div class="hero-ring">${ring(p.value, 96, t.title)}</div>
    </header>
    <div class="actions"><a class="btn ghost" href="#/quiz/${t.id}">⚡ Practice quiz (${t.title})</a></div>
    <ol class="module-list">
      ${t.modules
        .map((m, i) => {
          const mp = moduleProgress(m);
          return `<li><a class="card module-card ${mp.complete ? 'complete' : ''}" href="#/module/${m.id}" style="--track:${t.color}">
            <span class="module-num">${mp.complete ? '✓' : i + 1}</span>
            <div class="module-body">
              <h3>${esc(m.title)} <span class="badge">${m.level}</span></h3>
              <p class="muted small">${esc(m.summary.slice(0, 140))}…</p>
              <div class="pills">
                <span class="pill ${mp.read ? 'on' : ''}">📖 Read</span>
                <span class="pill ${mp.tasksDone === m.tasks.length ? 'on' : ''}">✅ Tasks ${mp.tasksDone}/${m.tasks.length}</span>
                <span class="pill ${mp.quiz ? 'on' : ''}">🧠 Quiz</span>
              </div>
            </div>
            <div class="module-bar">${bar(mp.value, t.color)}</div>
          </a></li>`;
        })
        .join('')}
    </ol>
    <h2>Practice tools</h2>
    <div class="grid-3">${tools.map(toolCard).join('')}</div>`;
}

function toolCard(tool) {
  const u = store.get().tools[tool.id];
  return `<a class="card tool-card" href="#/tool/${tool.id}"><h3>${esc(tool.title)}</h3><p class="muted small">${esc(tool.description)}</p>${u ? `<span class="badge good">Used ${u.uses}×</span>` : '<span class="badge">Not tried yet</span>'}</a>`;
}

function viewModule(id) {
  const entry = moduleIndex[id];
  if (!entry) return notFound();
  const { track: t, module: m, index } = entry;
  const prev = t.modules[index - 1];
  const next = t.modules[index + 1];
  const tool = toolById[m.tool];
  const words = (m.summary + m.concepts.flat().join(' ')).split(/\s+/).length;
  // minimum time on page before a lesson counts as read (≈ half normal reading speed of 230 wpm), at least 15 s
  const minSeconds = Math.max(15, Math.round((words / 230) * 60 * 0.5));

  app.innerHTML = `
    <div class="read-progress" aria-hidden="true"><span></span></div>
    <nav class="crumbs"><a href="#/">Dashboard</a> › <a href="#/track/${t.id}">${esc(t.title)}</a> › ${esc(m.title)}</nav>
    <article class="lesson card" style="--track:${t.color}">
      <header>
        <span class="badge">${m.level}</span> <span class="muted small">Module ${index + 1} of ${t.modules.length} · ~${Math.max(2, Math.round(words / 200))} min read</span>
        <h1>${esc(m.title)}</h1>
        <div class="read-status" data-read-status></div>
      </header>
      <p class="lead">${esc(m.summary)}</p>
      <h2>Key concepts</h2>
      <dl class="concepts">${m.concepts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      <h2>Learn more from the source</h2>
      <p class="muted small">These references were used to build this module. Tick them off as you read them.</p>
      <ul class="refs">
        ${m.references
          .map(
            (r) => `<li><label class="check"><input type="checkbox" data-ref="${esc(r.url)}" ${store.isResourceRead(r.url) ? 'checked' : ''}><span></span></label>
            <a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title)} ↗</a> <span class="muted small">— ${esc(r.source)}</span></li>`
          )
          .join('')}
      </ul>
      <div class="lesson-end" data-lesson-end>📍 End of lesson</div>
    </article>

    <section class="card">
      <h2>✅ Practice tasks</h2>
      <ul class="tasks">
        ${m.tasks.map((task) => `<li><label class="check"><input type="checkbox" data-task="${task.id}" ${store.isTaskDone(task.id) ? 'checked' : ''}><span></span></label><span>${esc(task.text)}</span></li>`).join('')}
      </ul>
      ${tool ? `<a class="btn ghost" href="#/tool/${tool.id}">🛠 Open ${esc(tool.title)}</a>` : ''}
    </section>

    <section class="card">
      <h2>🧠 Quiz</h2>
      <div data-quiz></div>
    </section>

    <section class="card">
      <h2>📝 My notes</h2>
      <textarea class="notes" data-notes rows="4" placeholder="Write what you learned, questions, ideas… (saved automatically)">${esc(store.getNote(m.id))}</textarea>
    </section>

    <nav class="pager">
      ${prev ? `<a class="btn ghost" href="#/module/${prev.id}">← ${esc(prev.title)}</a>` : '<span></span>'}
      ${next ? `<a class="btn" href="#/module/${next.id}">${esc(next.title)} →</a>` : `<a class="btn" href="#/track/${t.id}">Back to ${esc(t.title)}</a>`}
    </nav>`;

  // tasks, references, notes
  app.querySelectorAll('[data-task]').forEach((cb) =>
    cb.addEventListener('change', () => {
      store.toggleTask(cb.dataset.task);
      if (moduleProgress(m).complete) toast('🎉 Module complete!');
    })
  );
  app.querySelectorAll('[data-ref]').forEach((cb) => cb.addEventListener('change', () => store.toggleResource(cb.dataset.ref)));
  let noteTimer;
  app.querySelector('[data-notes]').addEventListener('input', (e) => {
    clearTimeout(noteTimer);
    noteTimer = setTimeout(() => store.setNote(m.id, e.target.value), 400);
  });

  // quiz (unlocked after the lesson is read to the end)
  const quizEl = app.querySelector('[data-quiz]');
  const renderQuiz = () => {
    const best = store.get().quizzes[m.id];
    if (!store.isRead(m.id)) {
      quizEl.innerHTML = `<p class="locked">🔒 Read the lesson to the end to unlock the quiz.</p>`;
      return;
    }
    quizEl.innerHTML = `${best ? `<p class="muted small">Best score: ${best.best}/${best.total} · ${best.attempts} attempt${best.attempts === 1 ? '' : 's'} ${store.quizPassed(m.id) ? '· <span class="badge good">Passed</span>' : ''}</p>` : ''}<div data-quiz-mount></div>`;
    mountQuiz(quizEl.querySelector('[data-quiz-mount]'), m.quiz, {
      title: m.title,
      passPct: PASS_PCT,
      onFinish: (score, total, passed) => {
        store.recordQuiz(m.id, score, total);
        if (passed && moduleProgress(m).complete) toast('🎉 Module complete!');
        else if (passed) toast('Quiz passed!');
      },
    });
  };
  renderQuiz();

  // read-to-end tracking: the end marker must be scrolled into view AND a minimum time must pass
  const statusEl = app.querySelector('[data-read-status]');
  const barEl = app.querySelector('.read-progress span');
  const lesson = app.querySelector('.lesson');
  const endEl = app.querySelector('[data-lesson-end]');
  const startedAt = Date.now();
  let reachedEnd = false;

  const setStatus = () => {
    if (store.isRead(m.id)) {
      statusEl.innerHTML = `<span class="badge good">✓ Lesson read</span>`;
      return;
    }
    const left = Math.max(0, minSeconds - Math.floor((Date.now() - startedAt) / 1000));
    statusEl.innerHTML = reachedEnd
      ? `<span class="badge warn">⏳ Take your time… ${left}s</span>`
      : `<span class="badge">📖 Read to the end to complete this lesson</span>`;
    if (reachedEnd && left === 0) {
      store.markRead(m.id);
      toast('📖 Lesson read — quiz unlocked!');
      endEl.classList.add('done');
      endEl.textContent = '✓ Lesson complete';
      setStatus();
      renderQuiz();
    }
  };
  if (store.isRead(m.id)) {
    endEl.classList.add('done');
    endEl.textContent = '✓ Lesson complete';
  }

  const onScroll = () => {
    const rect = lesson.getBoundingClientRect();
    const total = rect.height - window.innerHeight * 0.5;
    const progressed = Math.min(1, Math.max(0, (-rect.top + window.innerHeight * 0.5) / (total || 1)));
    barEl.style.width = `${store.isRead(m.id) ? 100 : progressed * 100}%`;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        reachedEnd = true;
        setStatus();
      }
    },
    { threshold: 1 }
  );
  io.observe(endEl);
  const timer = setInterval(setStatus, 1000);
  setStatus();

  cleanup.push(() => {
    window.removeEventListener('scroll', onScroll);
    io.disconnect();
    clearInterval(timer);
  });
}

function viewTools() {
  app.innerHTML = `<nav class="crumbs"><a href="#/">Dashboard</a> › Tools</nav><h1>🛠 Practice tools</h1>
    ${TRACKS.map((t) => `<h2>${t.icon} ${esc(t.title)}</h2><div class="grid-3">${TOOLS.filter((x) => x.track === t.id).map(toolCard).join('')}</div>`).join('')}`;
}

function viewTool(id) {
  const tool = toolById[id];
  if (!tool) return notFound();
  const t = trackById[tool.track];
  const related = t.modules.filter((m) => m.tool === id);
  app.innerHTML = `
    <nav class="crumbs"><a href="#/">Dashboard</a> › <a href="#/tools">Tools</a> › ${esc(tool.title)}</nav>
    <section class="card tool" style="--track:${t.color}">
      <h1>${esc(tool.title)}</h1>
      <p class="muted">${esc(tool.description)}</p>
      <div data-tool></div>
    </section>
    ${related.length ? `<p class="muted small">Used in: ${related.map((m) => `<a href="#/module/${m.id}">${esc(m.title)}</a>`).join(', ')}</p>` : ''}`;
  tool.render(app.querySelector('[data-tool]'));
}

function viewPracticeQuiz(scope) {
  const tracks = scope === 'all' ? TRACKS : [trackById[scope]].filter(Boolean);
  if (!tracks.length) return notFound();
  const pool = tracks.flatMap((t) => t.modules.flatMap((m) => m.quiz.map((q) => ({ ...q, tag: `${t.icon} ${m.title}` }))));
  const questions = shuffle(pool).slice(0, 10);
  const label = scope === 'all' ? 'Mixed quiz' : `${tracks[0].title} quiz`;
  const best = store.get().practice?.[scope];
  app.innerHTML = `
    <nav class="crumbs"><a href="#/">Dashboard</a> › ${esc(label)}</nav>
    <h1>⚡ ${esc(label)}</h1>
    <p class="muted">10 random questions from ${scope === 'all' ? 'every track' : 'this track'}. Press 1–4 to answer. ${best ? `Best: ${best.best}% (${best.attempts} attempts)` : ''}</p>
    <div class="quiz-picker">
      <a class="btn ${scope === 'all' ? '' : 'ghost'}" href="#/quiz/all">All</a>
      ${TRACKS.map((t) => `<a class="btn ${scope === t.id ? '' : 'ghost'}" href="#/quiz/${t.id}">${t.icon} ${esc(t.title)}</a>`).join('')}
    </div>
    <section class="card"><div data-quiz></div></section>`;
  mountQuiz(app.querySelector('[data-quiz]'), questions, {
    title: label,
    passPct: PASS_PCT,
    onFinish: (score, total) => store.recordPracticeQuiz(scope, score, total),
  });
}

function viewPlugins() {
  app.innerHTML = `
    <nav class="crumbs"><a href="#/">Dashboard</a> › Claude Code plugins</nav>
    <h1>🤖 Automate with Claude Code</h1>
    <p class="muted">Plugins, skills and connectors that can do (or check) the real work once you understand it. Install via <code>/plugin</code> in Claude Code. Availability changes — confirm in the Discover tab.</p>
    ${pluginGroups
      .map(
        (g) => `<h2>${esc(g.group)}</h2><div class="grid-2">${g.items
          .map(
            (p) => `<div class="card plugin">
            <h3>${esc(p.name)}</h3>
            <p class="muted small">${esc(p.by)}</p>
            <p>${esc(p.what)}</p>
            <pre class="code">${p.install.map(esc).join('\n')}</pre>
            <p class="small"><b>Try:</b> <i>${esc(p.try)}</i></p>
            ${p.url ? `<a class="small" href="${esc(p.url)}" target="_blank" rel="noopener">Source ↗</a>` : ''}
          </div>`
          )
          .join('')}</div>`
      )
      .join('')}`;
}

function viewSettings() {
  app.innerHTML = `
    <nav class="crumbs"><a href="#/">Dashboard</a> › Settings</nav>
    <h1>⚙️ Settings & data</h1>
    <section class="card">
      <h2>Theme</h2>
      <div class="actions">${THEME_ORDER.map((t) => `<button class="btn ${store.getTheme() === t ? '' : 'ghost'}" data-theme="${t}">${THEMES[t].icon} ${THEMES[t].label}</button>`).join('')}</div>
      <p class="muted small">Glass is a futuristic frosted-glass look. It falls back to solid panels if your browser doesn't support blur or you've asked for reduced transparency.</p>
    </section>
    <section class="card">
      <h2>Your progress</h2>
      <p class="muted">Progress is stored only in this browser's localStorage (key <code>iel.progress.v1</code>). Export it to back up or move to another device.</p>
      <div class="actions">
        <button class="btn" data-export>⬇ Export JSON</button>
        <label class="btn ghost">⬆ Import JSON<input type="file" accept="application/json" data-import hidden></label>
        <button class="btn danger" data-reset>Reset all progress</button>
      </div>
    </section>`;
  app.querySelectorAll('[data-theme]').forEach((b) =>
    b.addEventListener('click', () => {
      store.setTheme(b.dataset.theme);
      applyTheme(b.dataset.theme);
      viewSettings();
    })
  );
  app.querySelector('[data-export]').addEventListener('click', () => {
    const blob = new Blob([store.exportJson()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `learning-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  });
  app.querySelector('[data-import]').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      store.importJson(await file.text());
      toast('Progress imported');
    } catch (err) {
      toast(`Import failed: ${err.message}`);
    }
  });
  app.querySelector('[data-reset]').addEventListener('click', () => {
    if (confirm('Delete all progress, quiz scores and notes? This cannot be undone.')) {
      store.reset();
      toast('Progress reset');
    }
  });
}

function notFound() {
  app.innerHTML = `<section class="card"><h1>Not found</h1><p><a href="#/">Back to dashboard</a></p></section>`;
}

/* ---------------- router ---------------- */
function route() {
  cleanup.forEach((fn) => fn());
  cleanup = [];
  const [, view = '', arg] = location.hash.replace(/^#/, '').split('/');
  document.querySelectorAll('.nav a').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#/${view}${arg && view === 'track' ? '/' + arg : ''}`));
  const views = {
    '': viewDashboard,
    track: () => viewTrack(arg),
    module: () => viewModule(arg),
    tools: viewTools,
    tool: () => viewTool(arg),
    quiz: () => viewPracticeQuiz(arg || 'all'),
    plugins: viewPlugins,
    settings: viewSettings,
  };
  (views[view] || notFound)();
  window.scrollTo(0, 0);
  document.title = `${app.querySelector('h1')?.textContent.trim() || 'Dashboard'} · Entrepreneurship Lab`;
}

window.addEventListener('hashchange', route);
// re-render the dashboard/track pages when progress changes elsewhere (e.g. import, another tab)
window.addEventListener('storage', (e) => {
  if (e.key === 'iel.progress.v1') location.reload();
});
store.subscribe(() => {
  const view = location.hash.split('/')[1] || '';
  if (view === '' || view === 'settings') route();
});
route();
