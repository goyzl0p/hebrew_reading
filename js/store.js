/* Progress, settings and statistics in localStorage. */
(function () {
  'use strict';

  var KEY = 'hebrew_reading_v1';
  var THEME_KEY = 'hebrew_theme_v1';
  var D = window.APP_DATA.defaults;

  function blank() {
    return {
      v: 1,
      settings: {
        lang: D.lang,
        font: D.font,
        sessionSize: D.sessionSize,
        startWithMistakes: D.startWithMistakes
      },
      progress: {},
      translate: {}
    };
  }

  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return blank();
      var parsed = JSON.parse(raw);
      var out = blank();
      if (parsed && typeof parsed === 'object') {
        if (parsed.settings) {
          Object.keys(out.settings).forEach(function (k) {
            if (parsed.settings[k] !== undefined) out.settings[k] = parsed.settings[k];
          });
        }
        if (parsed.progress && typeof parsed.progress === 'object') out.progress = parsed.progress;
        if (parsed.translate && typeof parsed.translate === 'object') out.translate = parsed.translate;
      }
      return out;
    } catch (e) {
      return blank();
    }
  }

  var state = read();

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  function blankMode() {
    return {
      passed: false,
      streak: 0,
      fails: 0,
      clean: 0,
      close: 0,
      best: 0,
      msSum: 0,
      msCount: 0,
      last: 0,
      reasons: {}
    };
  }

  function record(id, mode, kind, ms, reason, firstTry) {
    if (!state.progress[id]) state.progress[id] = {};
    var rec = state.progress[id][mode];
    if (!rec) {
      rec = blankMode();
      state.progress[id][mode] = rec;
    }
    var wasMistake = rec.fails > 0 && rec.streak < 2;

    if (kind === 'clean' || kind === 'close') {
      rec.clean += kind === 'clean' ? 1 : 0;
      rec.close += kind === 'close' ? 1 : 0;
      rec.streak++;
      rec.passed = true;
      if (kind === 'clean' && firstTry) {
        rec.msSum += ms;
        rec.msCount++;
        if (!rec.best || ms < rec.best) rec.best = ms;
      }
    } else {
      rec.fails++;
      rec.streak = 0;
      if (reason) rec.reasons[reason] = (rec.reasons[reason] || 0) + 1;
    }
    rec.last = Date.now();

    var closed = wasMistake && rec.streak >= 2;
    save();
    return { closed: closed };
  }

  function passed(id, mode) {
    var rec = state.progress[id] && state.progress[id][mode];
    return !!(rec && rec.passed);
  }

  function rec(id, mode) {
    return (state.progress[id] && state.progress[id][mode]) || null;
  }

  function mistakes(mode) {
    var out = [];
    Object.keys(state.progress).forEach(function (id) {
      var modes = state.progress[id];
      ['read', 'train'].forEach(function (m) {
        if (mode && m !== mode) return;
        var r = modes[m];
        if (r && r.fails > 0 && r.streak < 2) {
          out.push({ id: id, mode: m, fails: r.fails, streak: r.streak, last: r.last });
        }
      });
    });
    out.sort(function (a, b) { return b.fails - a.fails || b.last - a.last; });
    return out;
  }

  function totals() {
    var read = 0;
    var train = 0;
    var clean = 0;
    var close = 0;
    var fails = 0;
    var msSum = 0;
    var msCount = 0;
    var best = 0;
    var reasons = { vowel: 0, consonant: 0, typo: 0, word: 0 };

    Object.keys(state.progress).forEach(function (id) {
      ['read', 'train'].forEach(function (m) {
        var r = state.progress[id][m];
        if (!r) return;
        if (m === 'read' && r.passed) read++;
        if (m === 'train' && r.passed) train++;
        clean += r.clean;
        close += r.close;
        fails += r.fails;
        msSum += r.msSum;
        msCount += r.msCount;
        if (r.best && (!best || r.best < best)) best = r.best;
        Object.keys(r.reasons || {}).forEach(function (k) {
          if (reasons[k] === undefined) reasons[k] = 0;
          reasons[k] += r.reasons[k];
        });
      });
    });

    return {
      read: read,
      train: train,
      clean: clean,
      close: close,
      fails: fails,
      accuracy: clean + close + fails ? Math.round((clean / (clean + close + fails)) * 100) : 0,
      avg: msCount ? msSum / msCount : 0,
      best: best,
      reasons: reasons
    };
  }

  function topProblems(n) {
    var rows = [];
    Object.keys(state.progress).forEach(function (id) {
      var worst = null;
      ['read', 'train'].forEach(function (m) {
        var r = state.progress[id][m];
        if (r && (!worst || r.fails > worst.fails)) worst = { fails: r.fails, mode: m };
      });
      if (worst && worst.fails > 0) rows.push({ id: id, fails: worst.fails, mode: worst.mode });
    });
    rows.sort(function (a, b) { return b.fails - a.fails; });
    return rows.slice(0, n);
  }

  function translatePick(id, ok) {
    if (!state.translate[id]) state.translate[id] = { ok: 0, bad: 0 };
    if (ok) state.translate[id].ok++;
    else state.translate[id].bad++;
    save();
  }

  function translateTotals() {
    var ok = 0;
    var bad = 0;
    Object.keys(state.translate).forEach(function (id) {
      ok += state.translate[id].ok || 0;
      bad += state.translate[id].bad || 0;
    });
    return { ok: ok, bad: bad };
  }

  function prune(ids) {
    var changed = false;
    Object.keys(state.progress).forEach(function (id) {
      if (ids.indexOf(id) === -1) {
        delete state.progress[id];
        changed = true;
      }
    });
    Object.keys(state.translate).forEach(function (id) {
      if (ids.indexOf(id) === -1) {
        delete state.translate[id];
        changed = true;
      }
    });
    if (changed) save();
  }

  function resolve(id, mode) {
    var r = state.progress[id] && state.progress[id][mode];
    if (!r) return;
    r.fails = 0;
    r.streak = 0;
    save();
  }

  function setSetting(key, value) {
    state.settings[key] = value;
    save();
  }

  function reset() {
    var settings = state.settings;
    state = blank();
    state.settings = settings;
    save();
  }

  function clearMistakes() {
    Object.keys(state.progress).forEach(function (id) {
      ['read', 'train'].forEach(function (m) {
        var r = state.progress[id][m];
        if (r) {
          r.fails = 0;
          r.streak = 0;
        }
      });
    });
    save();
  }

  function getTheme() {
    try {
      var t = localStorage.getItem(THEME_KEY);
      if (t === 'dark' || t === 'light') return t;
    } catch (e) {}
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function setTheme(theme) {
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
  }

  window.STORE = {
    state: function () { return state; },
    settings: function () { return state.settings; },
    save: save,
    record: record,
    passed: passed,
    rec: rec,
    mistakes: mistakes,
    totals: totals,
    topProblems: topProblems,
    translatePick: translatePick,
    translateTotals: translateTotals,
    prune: prune,
    resolve: resolve,
    setSetting: setSetting,
    reset: reset,
    clearMistakes: clearMistakes,
    getTheme: getTheme,
    setTheme: setTheme
  };
})();
