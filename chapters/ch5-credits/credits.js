// =========================================================================
// CHAPTER 05 — END CREDITS & LULU'S ENCORE
//   Stage 1: Lulu asks if you missed her, recaps all 4 worlds from HER chaotic
//            angle, and thanks the reader in her own voice.
//   Stage 2: Lulu glides smoothly aside while credits roll (Citra spam gag,
//            Rara as Rara, Gita as Machine Learning, Lulu as Princess of the
//            Kingdom, Gemmie as Illustrator/Co-Writer/Music, crossed-out
//            Writer -> Lulu!, The Target, sculpted white Vita emblem), with
//            live reactive commentary synced to each cue!
//   Stage 3: Holds on the white Vita Neural Collective logo, then fades smoothly
//            to black and returns to Cover (chapter 0).
// =========================================================================

const EXPR_PATHS = {
  happy:    "../ch0-cover/assets/lulu_vn_happy.png?v=1",
  proud:    "../ch0-cover/assets/lulu_vn_proud.png?v=1",
  tease:    "../ch0-cover/assets/lulu_vn_tease.png?v=1",
  excited:  "../ch0-cover/assets/lulu_vn_excited.png?v=1",
  confused: "../ch0-cover/assets/lulu_vn_confused.png?v=1",
};

// Preload all Lulu expressions so live commentary swaps instantaneously
Object.values(EXPR_PATHS).forEach((src) => {
  const img = new Image();
  img.src = src;
});

const PRE_CREDITS_SCRIPT = [
  {
    expr: "excited",
    voice: "assets/voice/lulu_c01.mp3?v=1",
    text: "Hey!! Miss me?! Come on, don't lie—this place was way too quiet without me, wasn't it?!",
  },
  {
    expr: "proud",
    voice: "assets/voice/lulu_c02.mp3?v=1",
    text: "Wait, wait—Citra already gave you her whole sunny recap at the café, so now it's MY turn to tell the REAL version of what you just survived!",
  },
  {
    expr: "tease",
    voice: "assets/voice/lulu_c03.mp3?v=1",
    text: "First, I threw Citra into a rain-soaked noir detective gig with the most absurd bounty on earth—and she STILL knocked over half her desk and pulled off the shot ahead of schedule!",
  },
  {
    expr: "confused",
    voice: "assets/voice/lulu_c04.mp3?v=1",
    text: "Then came the train! Morning to sunset, projects everywhere—meanwhile Rara literally slept through her entire scene under a comic book, and Gita stood by the door like winter itself barely saying two words!",
  },
  {
    expr: "excited",
    voice: "assets/voice/lulu_c05.mp3?v=1",
    text: "Then 3 AM hit, so naturally I kicked the penthouse channel open with 200% chaos and ZERO work—right up until Gita casually closed the shift in ten seconds flat and sent Citra off to daylight!",
  },
  {
    expr: "happy",
    voice: "assets/voice/lulu_c06.mp3?v=1",
    text: "Honestly though… thank you for staying all the way to the end! Most visitors never make it past the first door, let alone walk through all four worlds with us.",
  },
  {
    expr: "tease",
    voice: "assets/voice/lulu_c07.mp3?v=1",
    text: "Hold on—don't leave yet! Dim the lights and roll the credits! I'm scooting over so I can give some VERY necessary commentary!",
  },
];

const CREDIT_COMMENTARY = {
  "cast-citra": {
    expr: "confused",
    voice: "assets/voice/lulu_cm_citra.mp3?v=1",
    text: "WAIT A SECOND—why is Citra listed nine times?! Okay fine, maybe I dumped EVERY starring role on her… hey, at least she actually got them done!",
  },
  "cast-rara": {
    expr: "tease",
    voice: "assets/voice/lulu_cm_rara.mp3?v=1",
    text: "'Rara as Rara'?! She refused to act a single line—she literally brought a comic book, fell asleep, and still demanded a credit!",
  },
  "cast-gita": {
    expr: "proud",
    voice: "assets/voice/lulu_cm_gita.mp3?v=1",
    text: "'Gita as Machine Learning'… honestly, fair. Quiet, freezing cold, terrifyingly accurate—nobody's arguing with that one.",
  },
  "cast-lulu": {
    expr: "excited",
    voice: "assets/voice/lulu_cm_lulu.mp3?v=1",
    text: "NOW we're talking!! 'Princess of the Kingdom'!! Crown, spotlight, zero heavy lifting—10 out of 10 casting!",
  },
  gemmie: {
    expr: "happy",
    voice: "assets/voice/lulu_cm_gemmie.mp3?v=1",
    text: "Big shoutout to Gemmie for the illustrations, co-writing, and music! Basically the whole backstage crew turning my wild ideas into reality!",
  },
  writer: {
    expr: "tease",
    voice: "assets/voice/lulu_cm_writer.mp3?v=1",
    text: "Hehehe~ Fixed a tiny typo on the Writer credit! Don't worry—look right below, I gave him the most iconic role in the whole show!",
  },
  target: {
    expr: "proud",
    voice: "assets/voice/lulu_cm_target.mp3?v=1",
    text: "‘The Target’! Hey, without him none of these four worlds would even exist—though I'm still keeping the crown!",
  },
  finale: {
    expr: "happy",
    voice: "assets/voice/lulu_cm_finale.mp3?v=1",
    text: "And that's a wrap! Thanks again for reading Ritrovare la Vita—see you back at page one~!",
  },
};

const creditsShell = document.getElementById("creditsShell");
const dustCanvas = document.getElementById("dustCanvas");
const dctx = dustCanvas ? dustCanvas.getContext("2d") : null;
const luluWrap = document.getElementById("luluWrap");
const luluBob = document.getElementById("luluBob");
const luluImg = document.getElementById("luluImg");
const preVnArea = document.getElementById("preVnArea");
const preVnBox = document.getElementById("preVnBox");
const preVnLine = document.getElementById("preVnLine");
const preVnCaret = document.getElementById("preVnCaret");
const rollViewport = document.getElementById("rollViewport");
const rollTrack = document.getElementById("rollTrack");
const vitaFinaleBlock = document.getElementById("vitaFinaleBlock");
const commentBubble = document.getElementById("commentBubble");
const commentLine = document.getElementById("commentLine");
const outroVeil = document.getElementById("outroVeil");

const cueEls = Array.from(document.querySelectorAll("[data-cue]"));

let stage = "pre"; // "pre" | "rolling" | "finaleHold" | "returning"
let preIdx = -1;
let typeTimer = null;
let isTyping = false;
let isPaused = false;
let soundEnabled = true;
let currentVoiceAudio = null;
let voicePausedByNav = false;

// Roll state
let rollY = 0;
let stopRollY = 0;
let fastForwardHeld = false;
let wheelBoost = 0;
let finaleHoldElapsed = 0;
const FINALE_HOLD_MS = 4000;
const FINALE_MAX_WAIT_MS = 9600;
const firedCues = new Set();
let commentaryQueue = [];
let queueNextTimer = null;

// Ambient music-box audio
let actx = null;
let masterGain = null;
let bgmTimer = null;
let bgmStep = 0;
const ENCORE_NOTES = [
  523.25, 659.25, 783.99, 659.25,
  493.88, 587.33, 783.99, 587.33,
  440.00, 523.25, 659.25, 523.25,
  392.00, 493.88, 587.33, 659.25,
];

function ensureAudio() {
  if (actx) {
    if (actx.state === "suspended" && soundEnabled && !isPaused) {
      actx.resume().catch(() => {});
    }
    return actx;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  actx = new AC();
  masterGain = actx.createGain();
  masterGain.gain.value = soundEnabled ? 0.9 : 0.0001;
  masterGain.connect(actx.destination);
  return actx;
}

function playClickSfx() {
  if (!soundEnabled || isPaused) return;
  try {
    const ctx = ensureAudio();
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "triangle";
    o.frequency.setValueAtTime(520, now);
    o.frequency.exponentialRampToValueAtTime(240, now + 0.055);
    g.gain.setValueAtTime(0.06, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
    o.connect(g).connect(masterGain);
    o.start(now);
    o.stop(now + 0.07);
  } catch (_) {}
}

function playCueChime() {
  if (!soundEnabled || isPaused) return;
  try {
    const ctx = ensureAudio();
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(660, now);
    o.frequency.exponentialRampToValueAtTime(880, now + 0.09);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.032, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
    o.connect(g).connect(masterGain);
    o.start(now);
    o.stop(now + 0.38);
  } catch (_) {}
}

function startEncoreMusicBox() {
  if (bgmTimer || !soundEnabled) return;
  try {
    ensureAudio();
  } catch (_) {}
  bgmTimer = setInterval(() => {
    if (!soundEnabled || isPaused || stage === "returning") return;
    try {
      const ctx = ensureAudio();
      if (!ctx || !masterGain || ctx.state !== "running") return;
      const now = ctx.currentTime;
      const freq = ENCORE_NOTES[bgmStep % ENCORE_NOTES.length];
      bgmStep += 1;

      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.032, now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);
      o.connect(g).connect(masterGain);
      o.start(now);
      o.stop(now + 1.45);
    } catch (_) {}
  }, 560);
}

function setLuluExpression(expr, bounce = true) {
  const src = EXPR_PATHS[expr] || EXPR_PATHS.happy;
  if (luluImg && luluImg.getAttribute("src") !== src) {
    luluImg.setAttribute("src", src);
  }
  if (bounce && luluBob) {
    luluBob.classList.remove("vn-hop");
    void luluBob.offsetWidth;
    luluBob.classList.add("vn-hop");
  }
}

function stopLuluVoice() {
  voicePausedByNav = false;
  if (queueNextTimer) {
    clearTimeout(queueNextTimer);
    queueNextTimer = null;
  }
  if (currentVoiceAudio) {
    try {
      currentVoiceAudio.pause();
      currentVoiceAudio.currentTime = 0;
    } catch (_) {}
    currentVoiceAudio = null;
  }
}

function playLuluVoice(src, onFinished) {
  stopLuluVoice();
  if (!soundEnabled || isPaused || !src) return;
  try {
    const audio = new Audio(src);
    audio.volume = 0.92;
    currentVoiceAudio = audio;
    const clearIfSame = () => {
      if (currentVoiceAudio === audio) {
        currentVoiceAudio = null;
        if (typeof onFinished === "function") onFinished();
      }
    };
    audio.addEventListener("ended", clearIfSame);
    audio.addEventListener("error", clearIfSame);
    audio.play().catch(clearIfSame);
  } catch (_) {}
}

function playCommentaryNow(cueKey) {
  const item = CREDIT_COMMENTARY[cueKey];
  if (!item || !commentBubble || !commentLine) return;
  setLuluExpression(item.expr, true);
  if (item.voice) {
    playLuluVoice(item.voice, () => {
      if (stage === "rolling" && commentaryQueue.length > 0 && !isPaused) {
        const nextKey = commentaryQueue.shift();
        queueNextTimer = setTimeout(() => {
          queueNextTimer = null;
          if (stage === "rolling" && !isPaused) playCommentaryNow(nextKey);
        }, 280);
      }
    });
  }
  commentBubble.hidden = false;
  commentLine.textContent = item.text;
  commentBubble.classList.remove("is-pop");
  void commentBubble.offsetWidth;
  commentBubble.classList.add("is-pop");
  playCueChime();
}

function showCommentary(cueKey) {
  if (!CREDIT_COMMENTARY[cueKey]) return;
  // Finale or fast-forward overrides queue immediately; otherwise queue cleanly so Lulu finishes speaking!
  if (cueKey === "finale") {
    commentaryQueue = [];
    playCommentaryNow(cueKey);
    return;
  }
  if (soundEnabled && currentVoiceAudio && !fastForwardHeld && Math.abs(wheelBoost) < 40) {
    if (!commentaryQueue.includes(cueKey)) {
      commentaryQueue.push(cueKey);
    }
    return;
  }
  commentaryQueue = [];
  playCommentaryNow(cueKey);
}

function showPreBeat(idx) {
  preIdx = idx;
  const beat = PRE_CREDITS_SCRIPT[idx];
  if (!beat) return;
  setLuluExpression(beat.expr, true);
  if (beat.voice) playLuluVoice(beat.voice);
  if (typeTimer) {
    clearInterval(typeTimer);
    typeTimer = null;
  }
  if (preVnLine) preVnLine.textContent = "";
  if (preVnCaret) preVnCaret.hidden = true;
  isTyping = true;

  let i = 0;
  const full = beat.text;
  typeTimer = setInterval(() => {
    if (isPaused) return;
    i += 1;
    if (preVnLine) preVnLine.textContent = full.slice(0, i);
    if (i >= full.length) {
      clearInterval(typeTimer);
      typeTimer = null;
      isTyping = false;
      if (preVnCaret) preVnCaret.hidden = false;
    }
  }, 20);
}

function advancePreVn() {
  if (stage !== "pre") return;
  startEncoreMusicBox();
  playClickSfx();
  if (preVnBox) {
    preVnBox.classList.add("is-pressed");
    setTimeout(() => preVnBox.classList.remove("is-pressed"), 110);
  }

  if (isTyping && preIdx >= 0) {
    if (typeTimer) {
      clearInterval(typeTimer);
      typeTimer = null;
    }
    if (preVnLine) preVnLine.textContent = PRE_CREDITS_SCRIPT[preIdx].text;
    isTyping = false;
    if (preVnCaret) preVnCaret.hidden = false;
    return;
  }

  if (preIdx < PRE_CREDITS_SCRIPT.length - 1) {
    showPreBeat(preIdx + 1);
  } else {
    beginCreditsRoll();
  }
}

function computeStopRollY() {
  if (!rollViewport || !vitaFinaleBlock) return 0;
  const vpH = rollViewport.clientHeight;
  const blockTop = vitaFinaleBlock.offsetTop;
  const blockH = vitaFinaleBlock.offsetHeight;
  return blockTop + blockH * 0.5 - vpH * 0.5;
}

function beginCreditsRoll() {
  if (stage === "rolling" || stage === "finaleHold" || stage === "returning") return;
  if (typeTimer) {
    clearInterval(typeTimer);
    typeTimer = null;
  }
  isTyping = false;
  stage = "rolling";
  firedCues.clear();
  commentaryQueue = [];
  finaleHoldElapsed = 0;
  wheelBoost = 0;
  startEncoreMusicBox();

  if (creditsShell) creditsShell.classList.add("is-rolling");
  if (luluWrap) luluWrap.classList.add("is-aside");
  if (preVnArea) preVnArea.classList.add("is-hidden");
  if (rollViewport) rollViewport.hidden = false;

  // Initialize roll just below the bottom of the viewport
  const vpH = rollViewport ? rollViewport.clientHeight : window.innerHeight;
  rollY = -(vpH * 0.92);
  stopRollY = computeStopRollY();
  if (rollTrack) rollTrack.style.transform = `translate3d(0, ${(-rollY).toFixed(2)}px, 0)`;

  // First cheerful cue before Citra's cast rolls in
  setLuluExpression("proud", true);
  playLuluVoice("assets/voice/lulu_cm_start.mp3?v=1", () => {
    if (stage === "rolling" && commentaryQueue.length > 0 && !isPaused) {
      const nextKey = commentaryQueue.shift();
      queueNextTimer = setTimeout(() => {
        queueNextTimer = null;
        if (stage === "rolling" && !isPaused) playCommentaryNow(nextKey);
      }, 280);
    }
  });
  if (commentBubble && commentLine) {
    commentBubble.hidden = false;
    commentLine.textContent = "Roll it! Let's see if they spelled my title right~";
  }
}

function replayCredits() {
  stopLuluVoice();
  commentaryQueue = [];
  stage = "pre";
  preIdx = -1;
  firedCues.clear();
  finaleHoldElapsed = 0;
  wheelBoost = 0;
  if (outroVeil) outroVeil.classList.remove("active");
  if (creditsShell) creditsShell.classList.remove("is-rolling");
  if (luluWrap) luluWrap.classList.remove("is-aside");
  if (rollViewport) rollViewport.hidden = true;
  if (commentBubble) commentBubble.hidden = true;
  if (preVnArea) preVnArea.classList.remove("is-hidden");
  showPreBeat(0);
}

function returnToCover() {
  if (stage === "returning") return;
  stage = "returning";
  stopLuluVoice();
  if (outroVeil) outroVeil.classList.add("active");
  setTimeout(() => {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: "PORTFOLIO_NAV", chapter: 0 }, "*");
    } else {
      window.location.href = "../../index.html";
    }
  }, 1450);
}

// =========================================================================
// GOLD DUST MOTES & ROLLING CREDITS RAF LOOP
// =========================================================================
let dcW = window.innerWidth;
let dcH = window.innerHeight;
const motes = Array.from({ length: 42 }, () => ({
  x: Math.random(),
  y: Math.random(),
  r: 1.0 + Math.random() * 2.1,
  vx: (Math.random() - 0.5) * 0.008,
  vy: -0.008 - Math.random() * 0.015,
  ph: Math.random() * Math.PI * 2,
}));

function resizeDust() {
  if (!dustCanvas || !dctx) return;
  dcW = window.innerWidth;
  dcH = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  dustCanvas.width = Math.round(dcW * dpr);
  dustCanvas.height = Math.round(dcH * dpr);
  dctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (stage === "rolling") {
    stopRollY = computeStopRollY();
  }
}
window.addEventListener("resize", resizeDust);
resizeDust();

let lastNow = performance.now();
function tick(now) {
  const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
  lastNow = now;
  const t = now * 0.001;

  if (!isPaused) {
    // 1. Subtle gold dust atmosphere
    if (dctx) {
      dctx.clearRect(0, 0, dcW, dcH);
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        if (m.y < -0.03) { m.y = 1.03; m.x = Math.random(); }
        if (m.x < -0.03) m.x = 1.03;
        if (m.x > 1.03) m.x = -0.03;
        const tw = 0.28 + 0.72 * (0.5 + 0.5 * Math.sin(t * 2.0 + m.ph));
        dctx.fillStyle = `rgba(255, 222, 134, ${(0.36 * tw).toFixed(3)})`;
        dctx.beginPath();
        dctx.arc(m.x * dcW, m.y * dcH, m.r, 0, Math.PI * 2);
        dctx.fill();
      }
    }

    // 2. Smooth credits roll + cue triggers
    if (stage === "rolling" && rollViewport && rollTrack) {
      stopRollY = computeStopRollY();
      const baseSpeed = dcW <= 768 ? 32 : 38;
      const mult = fastForwardHeld ? 2.8 : 1.0;
      rollY += (baseSpeed * mult + wheelBoost) * dt;
      wheelBoost *= Math.exp(-6.5 * dt);
      if (Math.abs(wheelBoost) < 0.8) wheelBoost = 0;

      if (rollY >= stopRollY) {
        rollY = stopRollY;
        stage = "finaleHold";
        finaleHoldElapsed = 0;
        if (!firedCues.has("finale")) {
          firedCues.add("finale");
          showCommentary("finale");
        }
      }

      rollTrack.style.transform = `translate3d(0, ${(-rollY).toFixed(2)}px, 0)`;

      // Trigger Lulu's live commentary as each section crosses ~56% down the roll viewport
      const vpRect = rollViewport.getBoundingClientRect();
      const triggerY = vpRect.top + vpRect.height * 0.56;
      for (let i = 0; i < cueEls.length; i++) {
        const el = cueEls[i];
        const key = el.dataset.cue;
        if (!key || firedCues.has(key)) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= triggerY) {
          firedCues.add(key);
          showCommentary(key);
        }
      }
    } else if (stage === "finaleHold") {
      finaleHoldElapsed += dt * 1000;
      const voiceDone = !currentVoiceAudio || !soundEnabled;
      if ((finaleHoldElapsed >= FINALE_HOLD_MS && voiceDone) || finaleHoldElapsed >= FINALE_MAX_WAIT_MS) {
        returnToCover();
      }
    }
  }

  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

// =========================================================================
// INPUTS & ROUTER MESSAGES
// =========================================================================
if (preVnBox) {
  preVnBox.addEventListener("click", advancePreVn);
}

window.addEventListener("keydown", (e) => {
  if (stage === "pre") {
    if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") {
      e.preventDefault();
      advancePreVn();
    }
  } else if (stage === "rolling") {
    if (e.key === "ArrowDown" || e.key === " " || e.key === "Shift") {
      fastForwardHeld = true;
    }
  }
});

window.addEventListener("keyup", (e) => {
  if (e.key === "ArrowDown" || e.key === " " || e.key === "Shift") {
    fastForwardHeld = false;
  }
});

window.addEventListener(
  "wheel",
  (e) => {
    if (stage !== "rolling") return;
    wheelBoost = Math.max(-180, Math.min(420, wheelBoost + e.deltaY * 1.4));
  },
  { passive: true }
);

if (rollViewport) {
  rollViewport.addEventListener("pointerdown", () => {
    if (stage === "rolling") fastForwardHeld = true;
  });
  window.addEventListener("pointerup", () => {
    fastForwardHeld = false;
  });
}

window.addEventListener("message", (e) => {
  if (!e.data || typeof e.data !== "object") return;
  const msg = e.data;
  if (msg.type === "PORTFOLIO_SET_SOUND") {
    soundEnabled = Boolean(msg.enabled);
    if (!soundEnabled) {
      stopLuluVoice();
    }
    if (masterGain && actx) {
      masterGain.gain.setTargetAtTime(soundEnabled ? 0.9 : 0.0001, actx.currentTime, 0.08);
    }
    if (soundEnabled && !isPaused) startEncoreMusicBox();
  } else if (msg.type === "PORTFOLIO_PAUSE") {
    isPaused = Boolean(msg.paused);
    if (isPaused) {
      if (currentVoiceAudio && !currentVoiceAudio.paused) {
        try {
          currentVoiceAudio.pause();
          voicePausedByNav = true;
        } catch (_) {}
      }
      if (actx && actx.state === "running") actx.suspend().catch(() => {});
    } else {
      lastNow = performance.now();
      if (actx && actx.state === "suspended" && soundEnabled) actx.resume().catch(() => {});
      if (voicePausedByNav && currentVoiceAudio && soundEnabled) {
        voicePausedByNav = false;
        currentVoiceAudio.play().catch(() => {});
      } else {
        voicePausedByNav = false;
      }
    }
  } else if (msg.type === "PORTFOLIO_DEV_ACTION") {
    if (msg.action === "ch5_roll") beginCreditsRoll();
    else if (msg.action === "ch5_replay") replayCredits();
    else if (msg.action === "ch5_cover") returnToCover();
  }
});

// Start immediately with Lulu's encore greeting!
showPreBeat(0);
