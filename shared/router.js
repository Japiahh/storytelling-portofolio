// Master Multi-Chapter Portfolio Router
// Supports dual-iframe seamless underlay streaming, Escape deep-pause toggle,
// minimalist white 1/4 push-sidebar navbar, locked Lulu gimmick vs. unlocked
// 2-section menu (Dev Tools + Navigation), and Chapter 4 completion achievement.

const STORY_DONE_KEY = "ritrovare_all_explored_v1";
const SOUND_PREF_KEY = "portfolio_sound_pref";

const CHAPTERS = {
  0: {
    id: 0,
    shortLabel: "COVER // LULU",
    src: "chapters/ch0-cover/index.html?v=32",
    accent: "#ffd65c",
    luluQuip: "Scroll down for the backstage story~",
  },
  1: {
    id: 1,
    shortLabel: "CH.01 // CTRA",
    src: "chapters/ch1-detective/index.html?v=36",
    accent: "#e8b46c",
    luluQuip: "Ch.01: Careful with that dossier~",
  },
  2: {
    id: 2,
    shortLabel: "CH.02 // THE TRAIN",
    src: "chapters/ch2-train/index.html?v=65",
    accent: "#8db2ff",
    luluQuip: "Ch.02: Look! Rara is sleeping again!",
  },
  3: {
    id: 3,
    shortLabel: "CH.03 // WAKE UP",
    src: "chapters/ch3-wakeup/index.html?v=89",
    accent: "#6fb6ff",
    luluQuip: "Ch.03: 3 AM penthouse vibes~",
  },
  4: {
    id: 4,
    shortLabel: "CH.04 // CONTACT",
    src: "chapters/ch4-contact/index.html?v=25",
    accent: "#38a2ff",
    luluQuip: "Ch.04: She's finally just Citra!",
  },
  5: {
    id: 5,
    shortLabel: "CREDITS // LULU",
    src: "chapters/ch5-credits/index.html?v=5",
    accent: "#ffd65c",
    luluQuip: "Encore! Time to comment on the credits~",
  },
};

const CHAPTER_DEV_TOOLS = {
  0: [
    { label: "↑ COVER", action: "ch0_cover" },
    { label: "SKIP CH.01 →", action: "ch0_skip" },
  ],
  1: [
    { label: "P1: INTRO", action: "ch1_p1" },
    { label: "P2: DOSSIER", action: "ch1_p2" },
    { label: "P3: TWIST", action: "ch1_p3" },
    { label: "BLACKOUT", action: "ch1_blackout" },
  ],
  2: [
    { label: "SMK ERA", action: "ch2_smk" },
    { label: "SPLIT 50%", action: "ch2_split" },
    { label: "UNIV ERA", action: "ch2_uni" },
    { label: "PROP EDITOR", action: "ch2_dev" },
  ],
  3: [
    { label: "◀ PREV", action: "ch3_prev" },
    { label: "▶ ROOM 2", action: "ch3_room2" },
    { label: "SKIP / GITA", action: "ch3_r2skip" },
    { label: "✎ LAYOUT", action: "ch3_edit" },
    { label: "↺ REPLAY R2", action: "ch3_r2replay" },
    { label: "↺ RESET", action: "ch3_reset" },
  ],
  4: [
    { label: "FOCUS L2D", action: "ch4_focus" },
    { label: "ALL LINKS", action: "ch4_links" },
  ],
  5: [
    { label: "ROLL CREDITS", action: "ch5_roll" },
    { label: "↺ REPLAY", action: "ch5_replay" },
    { label: "→ COVER", action: "ch5_cover" },
  ],
};

let activeFrame = document.getElementById("frameA");
let underlayFrame = document.getElementById("frameB");
let stagedUnderlayCh = null;

const routerVeil = document.getElementById("routerVeil");
const chapterDock = document.getElementById("chapterDock");
const dockToggle = document.getElementById("dockToggle");
const dockMenu = document.getElementById("dockMenu");
const dockActiveLabel = document.getElementById("dockActiveLabel");
const dockDot = chapterDock.querySelector(".dock-dot");
const dockItems = Array.from(document.querySelectorAll(".dock-item"));
const chibiMascotBtn = document.getElementById("chibiMascotBtn");
const chibiTooltip = document.getElementById("chibiTooltip");

const vitaNavTrigger = document.getElementById("vitaNavTrigger");
const vitaNavDrawer = document.getElementById("vitaNavDrawer");
const vitaNavClose = document.getElementById("vitaNavClose");
const stagePauseScrim = document.getElementById("stagePauseScrim");
const vitaLockedView = document.getElementById("vitaLockedView");
const vitaUnlockedView = document.getElementById("vitaUnlockedView");
const vitaDevModeBtn = document.getElementById("vitaDevModeBtn");
const vitaSoundBtn = document.getElementById("vitaSoundBtn");
const vitaResetAchieveBtn = document.getElementById("vitaResetAchieveBtn");
const vitaChapterTools = document.getElementById("vitaChapterTools");
const vitaNavItems = Array.from(document.querySelectorAll(".vita-nav-item"));
const vitaAchievementToast = document.getElementById("vitaAchievementToast");
const achCloseBtn = document.getElementById("achCloseBtn");
const achOpenMenuBtn = document.getElementById("achOpenMenuBtn");

let activeChapterId = 0;
let isSwitching = false;
let globalDevMode = false;
let parentCtrlShiftArmed = false;
let navOpen = false;
let achHideTimer = null;

let storyCompleted = false;
let globalSoundOn = true;
try {
  storyCompleted = localStorage.getItem(STORY_DONE_KEY) === "1";
  if (localStorage.getItem(SOUND_PREF_KEY) === "off") globalSoundOn = false;
} catch (_) {}

function renderChapterDevTools() {
  if (!vitaChapterTools) return;
  const tools = CHAPTER_DEV_TOOLS[activeChapterId] || [];
  vitaChapterTools.innerHTML = "";
  tools.forEach((t) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "vita-tool-btn";
    btn.textContent = t.label;
    btn.addEventListener("click", () => {
      setNavOpen(false);
      // Wait briefly so iframe unpauses timers/animations before running action
      setTimeout(() => {
        if (activeFrame && activeFrame.contentWindow) {
          try {
            activeFrame.contentWindow.postMessage(
              { type: "PORTFOLIO_DEV_ACTION", action: t.action },
              "*"
            );
            activeFrame.contentWindow.focus();
          } catch (_) {}
        }
      }, 85);
    });
    vitaChapterTools.appendChild(btn);
  });
}

function updateVitaNavUI() {
  const unlocked = Boolean(globalDevMode || storyCompleted);
  if (vitaNavDrawer) vitaNavDrawer.classList.toggle("is-locked", !unlocked);
  if (vitaLockedView) vitaLockedView.hidden = unlocked;
  if (vitaUnlockedView) {
    vitaUnlockedView.hidden = false;
    vitaUnlockedView.setAttribute("aria-hidden", unlocked ? "false" : "true");
    vitaUnlockedView.inert = !unlocked;
  }

  if (vitaDevModeBtn) {
    vitaDevModeBtn.textContent = globalDevMode ? "DEV MODE: ON" : "DEV MODE: OFF";
    vitaDevModeBtn.classList.toggle("is-on", globalDevMode);
  }
  if (vitaSoundBtn) {
    vitaSoundBtn.textContent = globalSoundOn ? "SOUND: ON" : "SOUND: OFF";
    vitaSoundBtn.classList.toggle("is-on", globalSoundOn);
  }

  vitaNavItems.forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.ch) === activeChapterId);
  });

  renderChapterDevTools();
}

function syncFrameDevMode(frame) {
  if (!frame || !frame.contentWindow) return;
  try {
    frame.contentWindow.postMessage({ type: "PORTFOLIO_DEV_MODE", active: globalDevMode }, "*");
  } catch (_) {}
}

function syncFramePause(frame) {
  if (!frame || !frame.contentWindow) return;
  try {
    frame.contentWindow.postMessage({ type: "PORTFOLIO_PAUSE", paused: navOpen }, "*");
  } catch (_) {}
}

function syncFrameSound(frame) {
  if (!frame || !frame.contentWindow) return;
  try {
    frame.contentWindow.postMessage({ type: "PORTFOLIO_SET_SOUND", enabled: globalSoundOn }, "*");
  } catch (_) {}
}

function setNavOpen(open) {
  navOpen = Boolean(open);
  document.body.classList.toggle("nav-open", navOpen);
  if (vitaNavTrigger) {
    vitaNavTrigger.setAttribute("aria-expanded", navOpen ? "true" : "false");
  }
  if (vitaNavDrawer) {
    vitaNavDrawer.setAttribute("aria-hidden", navOpen ? "false" : "true");
  }
  if (navOpen) {
    setDockOpen(false);
    updateVitaNavUI();
  }
  syncFramePause(activeFrame);
  if (!navOpen && activeFrame && activeFrame.contentWindow) {
    try { activeFrame.contentWindow.focus(); } catch (_) {}
  }
}

function setGlobalDevMode(on, fromChild = false) {
  globalDevMode = Boolean(on);
  document.body.classList.toggle("dev-mode-active", globalDevMode);
  if (!globalDevMode) setDockOpen(false);
  updateVitaNavUI();
  if (!fromChild) {
    syncFrameDevMode(activeFrame);
  }
}

function playAchievementChime() {
  if (!globalSoundOn) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "triangle";
      o.frequency.setValueAtTime(freq, now + i * 0.085);
      g.gain.setValueAtTime(0.0001, now + i * 0.085);
      g.gain.linearRampToValueAtTime(0.075, now + i * 0.085 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.085 + 0.65);
      o.connect(g).connect(ctx.destination);
      o.start(now + i * 0.085);
      o.stop(now + i * 0.085 + 0.7);
    });
    setTimeout(() => { try { ctx.close(); } catch (_) {} }, 1400);
  } catch (_) {}
}

function hideAchievementToast() {
  if (achHideTimer) {
    clearTimeout(achHideTimer);
    achHideTimer = null;
  }
  if (!vitaAchievementToast) return;
  vitaAchievementToast.classList.remove("is-visible");
  setTimeout(() => {
    if (vitaAchievementToast && !vitaAchievementToast.classList.contains("is-visible")) {
      vitaAchievementToast.hidden = true;
    }
  }, 420);
}

function triggerStoryCompleted() {
  const firstTime = !storyCompleted;
  storyCompleted = true;
  try {
    localStorage.setItem(STORY_DONE_KEY, "1");
  } catch (_) {}
  updateVitaNavUI();

  if (vitaAchievementToast && (firstTime || vitaAchievementToast.hidden)) {
    vitaAchievementToast.hidden = false;
    void vitaAchievementToast.offsetWidth;
    vitaAchievementToast.classList.add("is-visible");
    playAchievementChime();
    if (achHideTimer) clearTimeout(achHideTimer);
    achHideTimer = setTimeout(hideAchievementToast, 11000);
  }
}

if (vitaNavTrigger) {
  vitaNavTrigger.addEventListener("click", (e) => {
    e.stopPropagation();
    setNavOpen(!navOpen);
  });
}
if (vitaNavClose) {
  vitaNavClose.addEventListener("click", () => setNavOpen(false));
}
if (stagePauseScrim) {
  stagePauseScrim.addEventListener("click", () => setNavOpen(false));
}
if (achCloseBtn) {
  achCloseBtn.addEventListener("click", hideAchievementToast);
}
if (achOpenMenuBtn) {
  achOpenMenuBtn.addEventListener("click", () => {
    hideAchievementToast();
    setNavOpen(true);
  });
}

if (vitaDevModeBtn) {
  vitaDevModeBtn.addEventListener("click", () => {
    setGlobalDevMode(!globalDevMode);
  });
}

if (vitaSoundBtn) {
  vitaSoundBtn.addEventListener("click", () => {
    globalSoundOn = !globalSoundOn;
    try {
      localStorage.setItem(SOUND_PREF_KEY, globalSoundOn ? "on" : "off");
    } catch (_) {}
    updateVitaNavUI();
    syncFrameSound(activeFrame);
  });
}

if (vitaResetAchieveBtn) {
  vitaResetAchieveBtn.addEventListener("click", () => {
    storyCompleted = false;
    try {
      localStorage.removeItem(STORY_DONE_KEY);
    } catch (_) {}
    hideAchievementToast();
    setGlobalDevMode(false);
  });
}

vitaNavItems.forEach((btn) => {
  btn.addEventListener("click", () => {
    const ch = Number(btn.dataset.ch);
    setNavOpen(false);
    if (ch !== activeChapterId) {
      navigateToChapter(ch);
    }
  });
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !e.repeat) {
    e.preventDefault();
    setNavOpen(!navOpen);
    return;
  }
  if ((e.ctrlKey && e.key === "Shift") || (e.shiftKey && e.key === "Control")) {
    if (!e.repeat && !parentCtrlShiftArmed) {
      parentCtrlShiftArmed = true;
      setGlobalDevMode(!globalDevMode);
    }
  }
});
window.addEventListener("keyup", (e) => {
  if (e.key === "Control" || e.key === "Shift") parentCtrlShiftArmed = false;
});

function getRequestedChapterFromURL() {
  const params = new URLSearchParams(window.location.search);
  const rawParam = params.get("ch");
  if (rawParam !== null && rawParam !== "") {
    const raw = Number(rawParam);
    if (CHAPTERS[raw]) return raw;
  }
  return 0;
}

function setSceneMood(mood) {
  document.body.dataset.sceneMood = mood ? String(mood) : "";
}

function updateDockUI(chId) {
  const meta = CHAPTERS[chId] || CHAPTERS[0];
  document.body.dataset.chapter = String(chId);
  setSceneMood("");
  dockActiveLabel.textContent = meta.shortLabel;
  if (dockDot) {
    dockDot.style.background = meta.accent;
    dockDot.style.boxShadow = `0 0 8px ${meta.accent}`;
  }
  if (chibiTooltip && meta.luluQuip) {
    chibiTooltip.textContent = meta.luluQuip;
  }
  dockItems.forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.ch) === chId);
  });
  updateVitaNavUI();
}

function syncUrl(chId) {
  try {
    const url = new URL(window.location.href);
    if (chId === 0) url.searchParams.delete("ch");
    else url.searchParams.set("ch", String(chId));
    window.history.replaceState({}, "", url.toString());
  } catch (_) {}
}

function clearUnderlay() {
  stagedUnderlayCh = null;
  if (!underlayFrame) return;
  underlayFrame.hidden = true;
  underlayFrame.className = "chapter-frame is-underlay";
  if (underlayFrame.src && underlayFrame.src !== "about:blank") {
    underlayFrame.src = "about:blank";
  }
}

function stageUnderlayChapter(chId) {
  const target = CHAPTERS[chId];
  if (!target || !underlayFrame) return;
  if (stagedUnderlayCh === chId) return;
  stagedUnderlayCh = chId;
  underlayFrame.className = "chapter-frame is-underlay";
  underlayFrame.hidden = false;
  const sep = target.src.includes("?") ? "&" : "?";
  underlayFrame.src = `${target.src}${sep}standby=1`;
}

function promoteUnderlayChapter(chId) {
  if (stagedUnderlayCh !== chId || !underlayFrame || underlayFrame.hidden) {
    navigateToChapter(chId, { instant: true, force: true });
    return;
  }

  const oldActive = activeFrame;
  activeFrame = underlayFrame;
  underlayFrame = oldActive;
  stagedUnderlayCh = null;

  activeFrame.className = "chapter-frame is-active";
  activeFrame.hidden = false;
  underlayFrame.className = "chapter-frame is-underlay";
  underlayFrame.hidden = true;

  activeChapterId = chId;
  updateDockUI(chId);
  syncUrl(chId);

  try {
    const activateType = chId === 1 ? "CH1_ACTIVATE" : chId === 3 ? "CH3_ACTIVATE" : "CH2_ACTIVATE";
    activeFrame.contentWindow.postMessage({ type: activateType }, "*");
    syncFrameDevMode(activeFrame);
    syncFrameSound(activeFrame);
    if (navOpen) syncFramePause(activeFrame);
    activeFrame.contentWindow.focus();
  } catch (_) {}

  setTimeout(() => {
    if (underlayFrame && stagedUnderlayCh === null) {
      underlayFrame.src = "about:blank";
    }
  }, 120);
}

function navigateToChapter(chId, opts = {}) {
  const target = CHAPTERS[chId];
  if (!target) return;
  if (isSwitching && !opts.force) return;

  const instant = Boolean(opts.instant);
  isSwitching = true;
  activeChapterId = chId;
  updateDockUI(chId);
  syncUrl(chId);
  clearUnderlay();

  const loadSrc = () => {
    activeFrame.className = "chapter-frame is-active";
    activeFrame.hidden = false;
    activeFrame.onload = () => {
      try {
        syncFrameDevMode(activeFrame);
        syncFrameSound(activeFrame);
        if (navOpen) syncFramePause(activeFrame);
        activeFrame.contentWindow.focus();
      } catch (_) {}
      setTimeout(() => {
        routerVeil.classList.remove("active");
        isSwitching = false;
      }, instant ? 40 : 220);
    };
    activeFrame.src = target.src;
  };

  if (instant) {
    loadSrc();
  } else {
    routerVeil.classList.add("active");
    setTimeout(loadSrc, 340);
  }
}

function setDockOpen(open) {
  chapterDock.classList.toggle("open", open);
  dockToggle.setAttribute("aria-expanded", open ? "true" : "false");
  dockMenu.hidden = !open;
}

dockToggle.addEventListener("click", (e) => {
  e.stopPropagation();
  setDockOpen(dockMenu.hidden);
});

if (chibiMascotBtn) {
  chibiMascotBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    chibiMascotBtn.classList.remove("is-hop");
    void chibiMascotBtn.offsetWidth;
    chibiMascotBtn.classList.add("is-hop");
    setDockOpen(dockMenu.hidden);
  });

  function scheduleChibiBlink() {
    const wait = 3200 + Math.random() * 2800;
    setTimeout(() => {
      if (chibiMascotBtn && !chapterDock.classList.contains("open")) {
        chibiMascotBtn.classList.add("is-happy");
        setTimeout(() => chibiMascotBtn.classList.remove("is-happy"), 480);
      }
      scheduleChibiBlink();
    }, wait);
  }
  scheduleChibiBlink();
}

dockItems.forEach((btn) => {
  btn.addEventListener("click", () => {
    const ch = Number(btn.dataset.ch);
    setDockOpen(false);
    if (ch !== activeChapterId) {
      navigateToChapter(ch);
    }
  });
});

window.addEventListener("click", (e) => {
  if (!chapterDock.contains(e.target)) {
    setDockOpen(false);
  }
});

// Listen for seamless cross-chapter handoff, pause toggle & achievement unlock
window.addEventListener("message", (e) => {
  if (!e.data || typeof e.data !== "object") return;
  const msg = e.data;
  if (msg.type === "PORTFOLIO_DEV_MODE") {
    setGlobalDevMode(Boolean(msg.active), true);
  } else if (msg.type === "PORTFOLIO_SCENE_MOOD") {
    setSceneMood(msg.mood);
  } else if (msg.type === "PORTFOLIO_TOGGLE_NAV") {
    setNavOpen(!navOpen);
  } else if (msg.type === "PORTFOLIO_STORY_COMPLETED") {
    triggerStoryCompleted();
  } else if (msg.type === "PORTFOLIO_NAV" && CHAPTERS[msg.chapter]) {
    navigateToChapter(msg.chapter, { instant: Boolean(msg.instant) });
  } else if (msg.type === "PORTFOLIO_STAGE_UNDERLAY" && CHAPTERS[msg.chapter]) {
    stageUnderlayChapter(msg.chapter);
  } else if (msg.type === "PORTFOLIO_CLEAR_UNDERLAY") {
    clearUnderlay();
  } else if (msg.type === "PORTFOLIO_UNDERLAY_AUDIO" && underlayFrame && !underlayFrame.hidden) {
    try {
      const volType =
        stagedUnderlayCh === 1
          ? "CH1_SET_STANDBY_VOLUME"
          : stagedUnderlayCh === 3
            ? "CH3_SET_STANDBY_VOLUME"
            : "CH2_SET_STANDBY_VOLUME";
      underlayFrame.contentWindow.postMessage(
        { type: volType, level: Number(msg.level) || 0, soundOn: msg.soundOn !== false },
        "*"
      );
    } catch (_) {}
  } else if (msg.type === "PORTFOLIO_PROMOTE_UNDERLAY" && CHAPTERS[msg.chapter]) {
    promoteUnderlayChapter(msg.chapter);
  }
});

// Prevent accidental text selection & ghost dragging across master shell
["selectstart", "dragstart"].forEach((evt) => {
  document.addEventListener(evt, (e) => {
    const tag = e.target && e.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    e.preventDefault();
  });
});

updateVitaNavUI();
navigateToChapter(getRequestedChapterFromURL(), { instant: true, force: true });
