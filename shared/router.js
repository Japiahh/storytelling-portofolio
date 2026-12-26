// Master Multi-Chapter Portfolio Router
// Supports dual-iframe seamless underlay streaming so Chapter 1 -> Chapter 2
// transitions with ZERO flash, ZERO reload gap, and ZERO audio interruption!

const CHAPTERS = {
  0: {
    id: 0,
    shortLabel: "COVER // LULU",
    src: "chapters/ch0-cover/index.html?v=18",
    accent: "#ffd65c",
    luluQuip: "Scroll down for the backstage story~",
  },
  1: {
    id: 1,
    shortLabel: "CH.01 // CTRA",
    src: "chapters/ch1-detective/index.html?v=29",
    accent: "#e8b46c",
    luluQuip: "Ch.01: Careful with that dossier~",
  },
  2: {
    id: 2,
    shortLabel: "CH.02 // THE TRAIN",
    src: "chapters/ch2-train/index.html?v=58",
    accent: "#8db2ff",
    luluQuip: "Ch.02: Look! Rara is sleeping again!",
  },
  3: {
    id: 3,
    shortLabel: "CH.03 // WAKE UP",
    src: "chapters/ch3-wakeup/index.html?v=82",
    accent: "#6fb6ff",
    luluQuip: "Ch.03: 3 AM penthouse vibes~",
  },
  4: {
    id: 4,
    shortLabel: "CH.04 // CONTACT",
    src: "chapters/ch4-contact/index.html?v=19",
    accent: "#38a2ff",
    luluQuip: "Ch.04: She's finally just Citra!",
  },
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

let activeChapterId = 0;
let isSwitching = false;
let globalDevMode = false;
let parentCtrlShiftArmed = false;
let navOpen = false;

function syncFramePause(frame) {
  if (!frame || !frame.contentWindow) return;
  try {
    frame.contentWindow.postMessage({ type: "PORTFOLIO_PAUSE", paused: navOpen }, "*");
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
  }
  syncFramePause(activeFrame);
  if (!navOpen && activeFrame && activeFrame.contentWindow) {
    try { activeFrame.contentWindow.focus(); } catch (_) {}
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

function syncFrameDevMode(frame) {
  if (!frame || !frame.contentWindow) return;
  try {
    frame.contentWindow.postMessage({ type: "PORTFOLIO_DEV_MODE", active: globalDevMode }, "*");
  } catch (_) {}
}

function setGlobalDevMode(on, fromChild = false) {
  globalDevMode = Boolean(on);
  document.body.classList.toggle("dev-mode-active", globalDevMode);
  if (!globalDevMode) setDockOpen(false);
  if (!fromChild) {
    syncFrameDevMode(activeFrame);
  }
}

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && navOpen) {
    e.preventDefault();
    setNavOpen(false);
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

function updateDockUI(chId) {
  const meta = CHAPTERS[chId] || CHAPTERS[0];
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

// Preload target chapter directly in the live underlay iframe behind the active chapter!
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

// Promote the already-rendered live underlay iframe straight to active with ZERO reload & ZERO audio cut!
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
    activeFrame.contentWindow.focus();
  } catch (_) {}

  // Cleanly unload the previous chapter right after promotion (already 100% transparent!)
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

  // Periodic cheerful idle smile-blink animation for Chibi Lulu mascot!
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

// Listen for seamless cross-chapter handoff & underlay streaming events
window.addEventListener("message", (e) => {
  if (!e.data || typeof e.data !== "object") return;
  const msg = e.data;
  if (msg.type === "PORTFOLIO_DEV_MODE") {
    setGlobalDevMode(Boolean(msg.active), true);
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

// Boot directly into requested chapter (default: Chapter 1 — Agent CTRA)
navigateToChapter(getRequestedChapterFromURL(), { instant: true, force: true });
