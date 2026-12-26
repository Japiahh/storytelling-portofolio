// =========================================================================
// SHARED DEEP-PAUSE & ESCAPE-TOGGLE GUARD (loaded before each chapter JS)
//   - Wraps setTimeout / clearTimeout / setInterval / clearInterval so ALL
//     text typing, delayed chat beats, audio rings, and doomscroll timers
//     freeze at their EXACT remaining milliseconds when paused!
//   - Pauses all CSS animations via body.is-paused.
//   - Forwards unhandled Escape keydown to parent router to toggle pause/nav.
// =========================================================================
(function () {
  if (window.__PORTFOLIO_PAUSE_GUARD_INSTALLED__) return;
  window.__PORTFOLIO_PAUSE_GUARD_INSTALLED__ = true;

  const origSetTimeout = window.setTimeout.bind(window);
  const origClearTimeout = window.clearTimeout.bind(window);
  const origSetInterval = window.setInterval.bind(window);
  const origClearInterval = window.clearInterval.bind(window);

  let isPaused = false;
  let nextId = 100000;
  const timeouts = new Map();  // virtualId -> { fn, args, remaining, deadline, nativeId }
  const intervals = new Map(); // virtualId -> { fn, args, delay, remaining, deadline, nativeId }

  window.__PORTFOLIO_PAUSED__ = false;

  // Inject CSS rules to freeze all CSS keyframe animations while paused
  // and prevent accidental text selection / image ghost-dragging globally
  const styleEl = document.createElement("style");
  styleEl.textContent =
    "body.is-paused, body.is-paused *, body.is-paused *::before, body.is-paused *::after { animation-play-state: paused !important; }" +
    "html, body, body *, body *::before, body *::after { user-select: none !important; -webkit-user-select: none !important; -webkit-touch-callout: none !important; }" +
    "input, textarea { user-select: text !important; -webkit-user-select: text !important; }" +
    "img, svg, canvas, a, button { -webkit-user-drag: none !important; user-drag: none !important; }";
  (document.head || document.documentElement).appendChild(styleEl);

  ["selectstart", "dragstart"].forEach((evt) => {
    document.addEventListener(evt, (e) => {
      const tag = e.target && e.target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      e.preventDefault();
    });
  });

  function invokeCallback(fn, args) {
    if (typeof fn === "function") {
      fn.apply(window, args);
    } else if (typeof fn === "string") {
      // Legacy string callbacks
      // eslint-disable-next-line no-eval
      window.eval(fn);
    }
  }

  function scheduleNativeTimeout(id, rec) {
    const wait = Math.max(0, rec.remaining);
    rec.deadline = performance.now() + wait;
    rec.nativeId = origSetTimeout(() => {
      if (!timeouts.has(id)) return;
      if (isPaused) {
        rec.remaining = 0;
        rec.nativeId = null;
        return;
      }
      timeouts.delete(id);
      invokeCallback(rec.fn, rec.args);
    }, wait);
  }

  function scheduleNativeInterval(id, rec, waitMs) {
    const wait = Math.max(0, waitMs);
    rec.deadline = performance.now() + wait;
    rec.nativeId = origSetTimeout(() => {
      if (!intervals.has(id)) return;
      if (isPaused) {
        rec.remaining = 0;
        rec.nativeId = null;
        return;
      }
      invokeCallback(rec.fn, rec.args);
      // Re-check in case callback cleared itself or triggered pause
      if (!intervals.has(id)) return;
      if (isPaused) {
        rec.remaining = rec.delay;
        rec.nativeId = null;
      } else {
        scheduleNativeInterval(id, rec, rec.delay);
      }
    }, wait);
  }

  window.setTimeout = function (fn, delay = 0, ...args) {
    const ms = Math.max(0, Number(delay) || 0);
    const id = nextId++;
    const rec = { fn, args, remaining: ms, deadline: 0, nativeId: null };
    timeouts.set(id, rec);
    if (!isPaused) scheduleNativeTimeout(id, rec);
    return id;
  };

  window.clearTimeout = function (id) {
    const rec = timeouts.get(id);
    if (rec) {
      if (rec.nativeId !== null) origClearTimeout(rec.nativeId);
      timeouts.delete(id);
      return;
    }
    origClearTimeout(id);
  };

  window.setInterval = function (fn, delay = 0, ...args) {
    const ms = Math.max(4, Number(delay) || 0);
    const id = nextId++;
    const rec = { fn, args, delay: ms, remaining: ms, deadline: 0, nativeId: null };
    intervals.set(id, rec);
    if (!isPaused) scheduleNativeInterval(id, rec, ms);
    return id;
  };

  window.clearInterval = function (id) {
    const rec = intervals.get(id);
    if (rec) {
      if (rec.nativeId !== null) origClearTimeout(rec.nativeId);
      intervals.delete(id);
      return;
    }
    origClearInterval(id);
  };

  function applyPauseState(paused) {
    const next = Boolean(paused);
    if (next === isPaused) return;
    isPaused = next;
    window.__PORTFOLIO_PAUSED__ = isPaused;
    if (document.body) {
      document.body.classList.toggle("is-paused", isPaused);
    }

    const now = performance.now();
    if (isPaused) {
      timeouts.forEach((rec) => {
        if (rec.nativeId !== null) {
          origClearTimeout(rec.nativeId);
          rec.nativeId = null;
          rec.remaining = Math.max(0, rec.deadline - now);
        }
      });
      intervals.forEach((rec) => {
        if (rec.nativeId !== null) {
          origClearTimeout(rec.nativeId);
          rec.nativeId = null;
          rec.remaining = Math.max(0, rec.deadline - now);
        }
      });
    } else {
      timeouts.forEach((rec, id) => {
        if (rec.nativeId === null) scheduleNativeTimeout(id, rec);
      });
      intervals.forEach((rec, id) => {
        if (rec.nativeId === null) scheduleNativeInterval(id, rec, rec.remaining);
      });
    }
  }

  window.addEventListener("message", (e) => {
    if (e.data && e.data.type === "PORTFOLIO_PAUSE") {
      applyPauseState(Boolean(e.data.paused));
    }
  });

  // Bubble-phase Escape forwards to parent router to toggle pause + sidebar navbar
  window.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || e.defaultPrevented || e.repeat) return;
    if (window.parent && window.parent !== window) {
      e.preventDefault();
      window.parent.postMessage({ type: "PORTFOLIO_TOGGLE_NAV" }, "*");
    }
  });
})();
