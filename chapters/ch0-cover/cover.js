// =========================================================================
// CHAPTER 00 — INTERACTIVE HARDCOVER STORYBOOK COVER
//   - Front Cover: Embossed midnight cloth book on a warm reading desk
//   - Open 2-Page Spread:
//       Page I  (Left):  Audio Permission (Enable Sound / Stay Muted) & Reading Notice
//       Page II (Right): Spoiler-Free Synopsis, Exploration Guide & Table of Contents
//   - Tactile Web Audio paper rustle & page-turn SFX (naturally unlocks browser audio!)
// =========================================================================

const SOUND_PREF_KEY = "portfolio_sound_pref";

const bookRig = document.getElementById("bookRig");
const coverFront = document.getElementById("coverFront");
const openBookBtn = document.getElementById("openBookBtn");
const closeBookBtn = document.getElementById("closeBookBtn");
const audioOnBtn = document.getElementById("audioOnBtn");
const audioOffBtn = document.getElementById("audioOffBtn");
const permDot = document.getElementById("permDot");
const permStatus = document.getElementById("permStatus");
const beginStoryBtn = document.getElementById("beginStoryBtn");
const turningLeaf = document.getElementById("turningLeaf");
const enterVeil = document.getElementById("enterVeil");
const deskCanvas = document.getElementById("deskCanvas");
const deskLampGlow = document.getElementById("deskLampGlow");
const tocLinks = Array.from(document.querySelectorAll(".toc-link"));

let isBookOpen = false;
let isEnteringChapter = false;
let soundEnabled = true;

try {
  const saved = localStorage.getItem(SOUND_PREF_KEY);
  if (saved === "off") soundEnabled = false;
} catch (_) {}

// =========================================================================
// TACTILE WEB AUDIO BOOK & PAPER SFX (Unlocks AudioContext on First Click!)
// =========================================================================
let sfxCtx = null;

function ensureAudioCtx() {
  if (!soundEnabled) return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sfxCtx) {
    sfxCtx = new AudioCtx();
  }
  if (sfxCtx.state === "suspended") {
    sfxCtx.resume().catch(() => {});
  }
  return sfxCtx;
}

function playPaperTurnSfx(heavy = false) {
  const ctx = ensureAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const dur = heavy ? 0.42 : 0.28;

  // Filtered warm cotton-paper noise swoosh
  const len = Math.floor(ctx.sampleRate * dur);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    const u = i / len;
    const env = Math.sin(u * Math.PI) * Math.pow(1 - u, 0.35);
    const white = Math.random() * 2 - 1;
    last = last * 0.62 + white * 0.38;
    data[i] = last * env * (heavy ? 0.24 : 0.18);
  }
  const src = ctx.createBufferSource();
  src.buffer = buf;

  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.setValueAtTime(heavy ? 760 : 1120, now);
  bp.frequency.exponentialRampToValueAtTime(heavy ? 1680 : 2100, now + dur * 0.65);
  bp.Q.value = 0.85;

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.65, now + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

  src.connect(bp).connect(gain).connect(ctx.destination);
  src.start(now);

  // Subtle soft hardcover thump when opening the front board
  if (heavy) {
    const osc = ctx.createOscillator();
    const og = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(118, now + 0.04);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.22);
    og.gain.setValueAtTime(0.0001, now + 0.04);
    og.gain.linearRampToValueAtTime(0.09, now + 0.06);
    og.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
    osc.connect(og).connect(ctx.destination);
    osc.start(now + 0.04);
    osc.stop(now + 0.26);
  }
}

function playSoftConfirmChime() {
  const ctx = ensureAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  [523.25, 659.25].forEach((hz, idx) => {
    const t = now + idx * 0.055;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(hz, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.042, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    o.connect(g).connect(ctx.destination);
    o.start(t);
    o.stop(t + 0.24);
  });
}

// =========================================================================
// AUDIO PERMISSION STATE
// =========================================================================
function syncAudioPrefUI() {
  if (audioOnBtn) audioOnBtn.classList.toggle("is-selected", soundEnabled);
  if (audioOffBtn) audioOffBtn.classList.toggle("is-selected", !soundEnabled);
  if (permDot) permDot.classList.toggle("is-muted", !soundEnabled);
  if (permStatus) {
    permStatus.classList.toggle("is-muted", !soundEnabled);
    permStatus.textContent = soundEnabled ? "SOUND ON" : "MUTED";
  }
  try {
    localStorage.setItem(SOUND_PREF_KEY, soundEnabled ? "on" : "off");
  } catch (_) {}
}

if (audioOnBtn) {
  audioOnBtn.addEventListener("click", () => {
    soundEnabled = true;
    syncAudioPrefUI();
    playSoftConfirmChime();
  });
}

if (audioOffBtn) {
  audioOffBtn.addEventListener("click", () => {
    soundEnabled = false;
    syncAudioPrefUI();
  });
}

syncAudioPrefUI();

// =========================================================================
// OPEN / CLOSE BOOK & TURN PAGE INTO SELECTED CHAPTER
// =========================================================================
function setBookOpen(open) {
  if (isEnteringChapter) return;
  if (open === isBookOpen) return;
  isBookOpen = open;
  bookRig.classList.toggle("is-open", isBookOpen);
  playPaperTurnSfx(true);
}

if (coverFront) {
  coverFront.addEventListener("click", () => {
    if (!isBookOpen) setBookOpen(true);
  });
  coverFront.addEventListener("keydown", (e) => {
    if (!isBookOpen && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      setBookOpen(true);
    }
  });
}

if (openBookBtn) {
  openBookBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    setBookOpen(true);
  });
}

if (closeBookBtn) {
  closeBookBtn.addEventListener("click", () => setBookOpen(false));
}

function enterChapter(chapterId) {
  if (isEnteringChapter) return;
  isEnteringChapter = true;
  playPaperTurnSfx(false);

  if (turningLeaf) turningLeaf.classList.add("is-flipping");
  bookRig.classList.add("is-entering");

  setTimeout(() => {
    if (enterVeil) enterVeil.classList.add("active");
  }, 260);

  setTimeout(() => {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: "PORTFOLIO_NAV", chapter: chapterId, instant: true }, "*");
    } else {
      const map = {
        1: "../ch1-detective/index.html",
        2: "../ch2-train/index.html",
        3: "../ch3-wakeup/index.html",
        4: "../ch4-contact/index.html",
      };
      window.location.href = map[chapterId] || map[1];
    }
  }, 940);
}

if (beginStoryBtn) {
  beginStoryBtn.addEventListener("click", () => enterChapter(1));
}

tocLinks.forEach((btn) => {
  btn.addEventListener("click", () => {
    const ch = Number(btn.dataset.targetCh || 1);
    enterChapter(ch);
  });
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    if (!isBookOpen) setBookOpen(true);
    else enterChapter(1);
  } else if (e.key === "Escape" && isBookOpen) {
    setBookOpen(false);
  }
});

// =========================================================================
// SUBTLE 3D DESK PARALLAX + WARM FLOATING DUST MOTES
// =========================================================================
window.addEventListener("mousemove", (e) => {
  const nx = (e.clientX / window.innerWidth - 0.5) * 2;
  const ny = (e.clientY / window.innerHeight - 0.5) * 2;
  const maxTilt = isBookOpen ? 1.8 : 4.2;
  bookRig.style.setProperty("--tilt-y", `${(nx * maxTilt).toFixed(2)}deg`);
  bookRig.style.setProperty("--tilt-x", `${(-ny * maxTilt * 0.7).toFixed(2)}deg`);
  if (deskLampGlow) {
    deskLampGlow.style.transform = `translate(${(-nx * 18).toFixed(1)}px, ${(-ny * 12).toFixed(1)}px)`;
  }
});

// Ambient floating dust specs in the desk lamp beam
const dctx = deskCanvas ? deskCanvas.getContext("2d") : null;
const dust = Array.from({ length: 28 }, () => ({
  x: Math.random(),
  y: Math.random(),
  r: 1.0 + Math.random() * 2.1,
  vx: (Math.random() - 0.35) * 0.008,
  vy: -0.005 - Math.random() * 0.009,
  ph: Math.random() * Math.PI * 2,
}));

function resizeDesk() {
  if (!deskCanvas) return;
  deskCanvas.width = window.innerWidth;
  deskCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeDesk);
resizeDesk();

let lastT = performance.now();
function tickDesk(now) {
  const dt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000));
  lastT = now;
  if (dctx && deskCanvas) {
    const w = deskCanvas.width;
    const h = deskCanvas.height;
    dctx.clearRect(0, 0, w, h);
    const t = now * 0.001;
    for (let i = 0; i < dust.length; i++) {
      const p = dust[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.x > 1.05) p.x = -0.05;
      if (p.x < -0.05) p.x = 1.05;
      if (p.y < -0.05) { p.y = 1.05; p.x = Math.random(); }
      const a = (0.12 + 0.20 * (0.5 + 0.5 * Math.sin(t * 1.4 + p.ph))) * (1 - p.x * 0.35);
      dctx.fillStyle = `rgba(242, 214, 160, ${a.toFixed(3)})`;
      dctx.beginPath();
      dctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
      dctx.fill();
    }
  }
  requestAnimationFrame(tickDesk);
}
requestAnimationFrame(tickDesk);
