// Progress persistence in localStorage. Everything stays in the browser.

const KEY = 'iel.progress.v1';
const PASS_PCT = 70;

const empty = () => ({
  version: 1,
  reads: {}, // moduleId -> ISO date the lesson was read to the end
  tasks: {}, // taskId -> ISO date completed
  quizzes: {}, // moduleId -> { best, last, total, attempts, date }
  tools: {}, // toolId -> { uses, lastUsed }
  notes: {}, // moduleId -> string
  practice: {}, // practice-quiz key -> { best %, attempts }
  resources: {}, // url -> ISO date marked as read
  activity: {}, // YYYY-MM-DD -> number of actions
});

let state = load();
const listeners = new Set();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    return { ...empty(), ...JSON.parse(raw) };
  } catch {
    return empty();
  }
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('Could not save progress', e);
  }
  listeners.forEach((fn) => fn(state));
}

const today = () => new Date().toISOString().slice(0, 10);

function logActivity() {
  const d = today();
  state.activity[d] = (state.activity[d] || 0) + 1;
}

export const store = {
  get: () => state,
  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },

  isRead: (moduleId) => Boolean(state.reads[moduleId]),
  markRead(moduleId) {
    if (state.reads[moduleId]) return;
    state.reads[moduleId] = new Date().toISOString();
    logActivity();
    save();
  },

  isTaskDone: (id) => Boolean(state.tasks[id]),
  toggleTask(id) {
    if (state.tasks[id]) delete state.tasks[id];
    else {
      state.tasks[id] = new Date().toISOString();
      logActivity();
    }
    save();
  },

  isResourceRead: (url) => Boolean(state.resources[url]),
  toggleResource(url) {
    if (state.resources[url]) delete state.resources[url];
    else {
      state.resources[url] = new Date().toISOString();
      logActivity();
    }
    save();
  },

  recordQuiz(moduleId, score, total) {
    const prev = state.quizzes[moduleId] || { best: 0, attempts: 0 };
    state.quizzes[moduleId] = {
      best: Math.max(prev.best, score),
      last: score,
      total,
      attempts: prev.attempts + 1,
      date: new Date().toISOString(),
    };
    logActivity();
    save();
  },
  recordPracticeQuiz(key, score, total) {
    state.practice = state.practice || {};
    const prev = state.practice[key] || { best: 0, attempts: 0 };
    state.practice[key] = { best: Math.max(prev.best, Math.round((score / total) * 100)), attempts: prev.attempts + 1, date: new Date().toISOString() };
    logActivity();
    save();
  },
  quizPassed(moduleId) {
    const q = state.quizzes[moduleId];
    return Boolean(q && q.total && (q.best / q.total) * 100 >= PASS_PCT);
  },

  recordToolUse(toolId) {
    const prev = state.tools[toolId] || { uses: 0 };
    // count at most one use per minute so typing in inputs doesn't inflate counts
    if (prev.lastUsed && Date.now() - Date.parse(prev.lastUsed) < 60_000) return;
    state.tools[toolId] = { uses: prev.uses + 1, lastUsed: new Date().toISOString() };
    logActivity();
    save();
  },

  getTheme: () => localStorage.getItem('iel.theme') || 'dark',
  setTheme: (t) => localStorage.setItem('iel.theme', t),

  getNote: (moduleId) => state.notes[moduleId] || '',
  setNote(moduleId, text) {
    if (text) state.notes[moduleId] = text;
    else delete state.notes[moduleId];
    save();
  },

  streak() {
    let count = 0;
    const d = new Date();
    // allow streak to continue if today has no activity yet
    if (!state.activity[d.toISOString().slice(0, 10)]) d.setDate(d.getDate() - 1);
    while (state.activity[d.toISOString().slice(0, 10)]) {
      count++;
      d.setDate(d.getDate() - 1);
    }
    return count;
  },

  exportJson: () => JSON.stringify(state, null, 2),
  importJson(text) {
    const parsed = JSON.parse(text);
    if (typeof parsed !== 'object' || parsed === null || !parsed.tasks) throw new Error('Not a progress file');
    state = { ...empty(), ...parsed };
    save();
  },
  reset() {
    state = empty();
    save();
  },
};

export { PASS_PCT };
