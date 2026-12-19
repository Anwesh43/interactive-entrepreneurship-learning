export function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Circular progress ring as SVG. value in 0..1 */
export function ring(value, size = 84, label = '') {
  const r = size / 2 - 7;
  const c = 2 * Math.PI * r;
  const pct = Math.round(value * 100);
  return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${escapeHtml(label)} ${pct}%">
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-bg"/>
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-fg" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - value)}" transform="rotate(-90 ${size / 2} ${size / 2})"/>
    <text x="50%" y="50%" dominant-baseline="central" text-anchor="middle" class="ring-text">${pct}%</text>
  </svg>`;
}

export function bar(value, color) {
  return `<div class="bar" role="progressbar" aria-valuenow="${Math.round(value * 100)}" aria-valuemin="0" aria-valuemax="100"><span style="width:${value * 100}%;${color ? `background:${color}` : ''}"></span></div>`;
}

let toastTimer;
export function toast(msg) {
  let el = document.getElementById('toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    el.setAttribute('role', 'status');
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

/**
 * Interactive quiz: one question at a time, shuffled options, instant feedback
 * with explanation, keyboard support (1-4 to answer, Enter for next), review + retry.
 * questions: [{ q, options, answer, explain, tag? }]
 */
export function mountQuiz(el, questions, { onFinish, title = 'Quiz', passPct = 70 } = {}) {
  let order, idx, score, answers;

  const start = () => {
    order = shuffle(questions).map((q) => {
      const opts = shuffle(q.options.map((text, i) => ({ text, correct: i === q.answer })));
      return { ...q, opts };
    });
    idx = 0;
    score = 0;
    answers = [];
    renderQuestion();
  };

  const renderQuestion = () => {
    const q = order[idx];
    el.innerHTML = `
      <div class="quiz" tabindex="-1">
        <div class="quiz-head">
          <span class="quiz-title">${escapeHtml(title)}</span>
          <span class="quiz-count">Question ${idx + 1} / ${order.length}</span>
        </div>
        <div class="quiz-dots">${order.map((_, i) => `<span class="dot ${i < idx ? (answers[i] ? 'right' : 'wrong') : i === idx ? 'current' : ''}"></span>`).join('')}</div>
        ${q.tag ? `<span class="badge">${escapeHtml(q.tag)}</span>` : ''}
        <p class="quiz-q">${escapeHtml(q.q)}</p>
        <div class="quiz-options" role="radiogroup">
          ${q.opts.map((o, i) => `<button type="button" class="quiz-opt" data-i="${i}"><kbd>${i + 1}</kbd>${escapeHtml(o.text)}</button>`).join('')}
        </div>
        <div class="quiz-feedback" aria-live="polite"></div>
      </div>`;
    const box = el.querySelector('.quiz');
    box.focus({ preventScroll: true });
    el.querySelectorAll('.quiz-opt').forEach((b) => b.addEventListener('click', () => choose(+b.dataset.i)));
  };

  const choose = (i) => {
    const q = order[idx];
    if (answers.length > idx) return;
    const ok = q.opts[i].correct;
    answers.push(ok);
    if (ok) score++;
    el.querySelectorAll('.quiz-opt').forEach((b, j) => {
      b.disabled = true;
      if (q.opts[j].correct) b.classList.add('correct');
      else if (j === i) b.classList.add('incorrect');
    });
    const dot = el.querySelectorAll('.quiz-dots .dot')[idx];
    dot.className = `dot ${ok ? 'right' : 'wrong'}`;
    const last = idx === order.length - 1;
    el.querySelector('.quiz-feedback').innerHTML = `
      <div class="feedback ${ok ? 'good' : 'bad'}">
        <strong>${ok ? '🎉 Correct!' : '❌ Not quite.'}</strong> ${escapeHtml(q.explain || '')}
      </div>
      <button type="button" class="btn" data-next>${last ? 'See results' : 'Next question →'}</button>`;
    const next = el.querySelector('[data-next]');
    next.addEventListener('click', () => {
      if (last) finish();
      else {
        idx++;
        renderQuestion();
      }
    });
    next.focus({ preventScroll: true });
  };

  const finish = () => {
    const p = Math.round((score / order.length) * 100);
    const passed = p >= passPct;
    el.innerHTML = `
      <div class="quiz quiz-result ${passed ? 'passed' : ''}">
        <div class="result-score">${ring(score / order.length, 110, 'Score')}</div>
        <h3>${passed ? 'Great job! 🏆' : 'Keep practising 💪'}</h3>
        <p>You scored <b>${score} / ${order.length}</b>. ${passed ? '' : `You need ${passPct}% to pass.`}</p>
        <details><summary>Review answers</summary>
          <ol class="review">${order
            .map((q, i) => `<li class="${answers[i] ? 'ok' : 'fail'}"><b>${escapeHtml(q.q)}</b><br>✔ ${escapeHtml(q.opts.find((o) => o.correct).text)}<small>${escapeHtml(q.explain || '')}</small></li>`)
            .join('')}</ol>
        </details>
        <button type="button" class="btn" data-retry>↻ Try again</button>
      </div>`;
    el.querySelector('[data-retry]').addEventListener('click', start);
    onFinish?.(score, order.length, passed);
  };

  // keyboard shortcuts while quiz has focus
  el.addEventListener('keydown', (e) => {
    if (!order || idx >= order.length) return;
    const n = parseInt(e.key, 10);
    if (n >= 1 && n <= order[idx].opts.length && answers.length === idx) {
      e.preventDefault();
      choose(n - 1);
    }
  });

  start();
}
