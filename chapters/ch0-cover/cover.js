// =========================================================================
// CHAPTER 00 — MEDIEVAL EDITORIAL COVER (PAGE 1) + DARK PROLOGUE VN (PAGE 2)
//   - Page 1: Top 1.25/3 Jet-Black Banner + 60fps Animated Diagonal Creation-of-Adam Hands
//             (Lulu descending from top-left black corner, Citra ascending from lower-right white corner)
//   - Fixed 1-Step Fade Dissolve (Page 1 <-> Page 2)
//   - Page 2: Jet-Black Prologue Stage where frame/emblems emerge progressively,
//             Lulu walks in from the side to exact center with synthesized footsteps SFX,
//             wide centered medieval dark-gold textbox rises in, and Lulu shares the
//             backstage lore + a teaser of Chapter 1's famous all-capable detective!
// =========================================================================

const SOUND_PREF_KEY = "portfolio_sound_pref";

const pageOne = document.getElementById("pageOne");
const pageTwo = document.getElementById("pageTwo");
const handsCanvas = document.getElementById("handsCanvas");
const hctx = handsCanvas ? handsCanvas.getContext("2d") : null;
const scrollStartBtn = document.getElementById("scrollStartBtn");
const backCoverBtn = document.getElementById("backCoverBtn");
const voiceToggleBtn = document.getElementById("voiceToggleBtn");
const skipToCh1Btn = document.getElementById("skipToCh1Btn");
const vnTopBar = document.getElementById("vnTopBar");
const vnPrologueTitle = document.getElementById("vnPrologueTitle");
const vnBackdropMotif = document.getElementById("vnBackdropMotif");
const vnLuluWrap = document.getElementById("vnLuluWrap");
const vnLuluBob = document.getElementById("vnLuluBob");
const vnLuluImg = document.getElementById("vnLuluImg");
const vnDialogueArea = document.getElementById("vnDialogueArea");
const vnTextbox = document.getElementById("vnTextbox");
const vnLine = document.getElementById("vnLine");
const vnProgress = document.getElementById("vnProgress");
const vnClickCue = document.getElementById("vnClickCue");
const vnVoiceWave = document.getElementById("vnVoiceWave");
const beginCh1Btn = document.getElementById("beginCh1Btn");
const enterVeil = document.getElementById("enterVeil");

let currentPage = 0; // 0 = Page 1 (Cover), 1 = Page 2 (Dark Prologue VN)
let scrollLockedUntil = 0;
let soundEnabled = true;
let isEnteringCh1 = false;
let prologueReady = false;
let stageTimers = [];

try {
  if (localStorage.getItem(SOUND_PREF_KEY) === "off") soundEnabled = false;
} catch (_) {}

// =========================================================================
// PAGE 1: 60FPS ANIMATED DIAGONAL HANDS + FLOATING HAIR + CELESTIAL LIGHT RAYS
// =========================================================================
const HAND_ASSETS = {
  handLulu:  "assets/cover_hand_lulu.png?v=1",
  handCitra: "assets/cover_hand_citra.png?v=1",
  hairLulu:  "assets/cover_hair_lulu.png?v=1",
  hairCitra: "assets/cover_hair_citra.png?v=1",
};
const handImgs = {};
Object.keys(HAND_ASSETS).forEach((k) => {
  const img = new Image();
  img.src = HAND_ASSETS[k];
  handImgs[k] = img;
});

// Preload all 5 Lulu VN expressions for instant zero-flicker swaps
const LULU_SPRITES = {
  proud:    "assets/lulu_vn_proud.png?v=1",
  tease:    "assets/lulu_vn_tease.png?v=1",
  confused: "assets/lulu_vn_confused.png?v=1",
  excited:  "assets/lulu_vn_excited.png?v=1",
  happy:    "assets/lulu_vn_happy.png?v=1",
};
Object.values(LULU_SPRITES).forEach((src) => {
  const im = new Image();
  im.src = src;
});

const mouse = { nx: 0, ny: 0, sx: 0, sy: 0 };
window.addEventListener("mousemove", (e) => {
  mouse.nx = (e.clientX / window.innerWidth - 0.5) * 2;
  mouse.ny = (e.clientY / window.innerHeight - 0.5) * 2;
});

const sparkMotes = Array.from({ length: 32 }, () => ({
  x: 0.12 + Math.random() * 0.76,
  y: 0.14 + Math.random() * 0.72,
  r: 1.2 + Math.random() * 2.5,
  vx: (Math.random() - 0.5) * 0.012,
  vy: -0.008 - Math.random() * 0.014,
  ph: Math.random() * Math.PI * 2,
  gold: Math.random() < 0.55,
}));

let hcW = 1280;
let hcH = 720;
let hcDpr = 1;

function resizeHandsCanvas() {
  if (!handsCanvas || !hctx) return;
  hcW = window.innerWidth;
  hcH = window.innerHeight;
  hcDpr = Math.min(window.devicePixelRatio || 1, 1.5);
  handsCanvas.width = Math.round(hcW * hcDpr);
  handsCanvas.height = Math.round(hcH * hcDpr);
  hctx.setTransform(hcDpr, 0, 0, hcDpr, 0, 0);
}
window.addEventListener("resize", resizeHandsCanvas);
resizeHandsCanvas();

let lastFrameTime = performance.now();
function renderCoverHands(now) {
  const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
  lastFrameTime = now;
  const t = now * 0.001;

  mouse.sx += (mouse.nx - mouse.sx) * Math.min(1, dt * 4.5);
  mouse.sy += (mouse.ny - mouse.sy) * Math.min(1, dt * 4.5);

  if (hctx && currentPage === 0) {
    hctx.clearRect(0, 0, hcW, hcH);

    // Diagonal Creation-of-Adam composition:
    //   - Lulu's black-gloved hand & golden hair descend diagonally from the TOP-LEFT black corner!
    //   - Citra's plaid-cuff hand & cyan hair ascend diagonally from the LOWER-RIGHT white corner!
    const bannerBottomY = hcH * 0.4167;
    const diagAngle = (18.5 * Math.PI) / 180;
    const drawW = Math.max(hcW * 1.18, hcH * 1.98);
    const drawH = drawW * (9 / 16);
    const sparkX = hcW * 0.502 - mouse.sx * 6;
    const sparkY = bannerBottomY + hcH * 0.036 - mouse.sy * 4;
    const pulse = 0.72 + 0.28 * Math.sin(t * 2.1);

    // 1. Subtle Volumetric Celestial Light Rays radiating from between the fingertips
    hctx.save();
    for (let i = 0; i < 4; i++) {
      const ang = -0.52 + i * 0.35 + Math.sin(t * 0.65 + i * 1.3) * 0.05;
      hctx.save();
      hctx.translate(sparkX, sparkY);
      hctx.rotate(ang);
      const rayGrad = hctx.createLinearGradient(0, -drawH * 0.52, 0, drawH * 0.36);
      rayGrad.addColorStop(0.0, "rgba(255, 232, 168, 0)");
      rayGrad.addColorStop(0.42, `rgba(255, 236, 182, ${(0.11 * pulse).toFixed(3)})`);
      rayGrad.addColorStop(0.62, `rgba(174, 224, 255, ${(0.07 * pulse).toFixed(3)})`);
      rayGrad.addColorStop(1.0, "rgba(255, 255, 255, 0)");
      hctx.fillStyle = rayGrad;
      hctx.fillRect(-28, -drawH * 0.52, 56, drawH * 0.88);
      hctx.restore();
    }
    hctx.restore();

    const reachWave = Math.sin(t * 1.15);
    const breathPerp = Math.sin(t * 1.45) * 4.5;
    const hairWaveL = Math.sin(t * 1.65 + 0.4) * 6.5;
    const hairWaveR = Math.sin(t * 1.55 + 1.8) * 6.5;

    hctx.save();
    hctx.translate(sparkX, sparkY);
    hctx.rotate(diagAngle);

    const ox = -drawW * 0.5005;
    const oy = -drawH * 0.496;

    if (handImgs.hairLulu && handImgs.hairLulu.complete && handImgs.hairLulu.naturalWidth > 0) {
      hctx.save();
      hctx.translate(ox + reachWave * 3.5 - mouse.sx * 12, oy + hairWaveL - mouse.sy * 6);
      hctx.drawImage(handImgs.hairLulu, 0, 0, drawW, drawH);
      hctx.restore();
    }
    if (handImgs.hairCitra && handImgs.hairCitra.complete && handImgs.hairCitra.naturalWidth > 0) {
      hctx.save();
      hctx.translate(ox - reachWave * 3.5 - mouse.sx * 12, oy + hairWaveR - mouse.sy * 6);
      hctx.drawImage(handImgs.hairCitra, 0, 0, drawW, drawH);
      hctx.restore();
    }

    if (handImgs.handLulu && handImgs.handLulu.complete && handImgs.handLulu.naturalWidth > 0) {
      hctx.save();
      hctx.shadowColor = "rgba(12, 12, 18, 0.24)";
      hctx.shadowBlur = 16;
      hctx.shadowOffsetY = 8;
      hctx.translate(ox + reachWave * 6.5 - mouse.sx * 8, oy + breathPerp - mouse.sy * 4);
      hctx.drawImage(handImgs.handLulu, 0, 0, drawW, drawH);
      hctx.restore();
    }
    if (handImgs.handCitra && handImgs.handCitra.complete && handImgs.handCitra.naturalWidth > 0) {
      hctx.save();
      hctx.shadowColor = "rgba(12, 12, 18, 0.22)";
      hctx.shadowBlur = 16;
      hctx.shadowOffsetY = 8;
      hctx.translate(ox - reachWave * 6.5 - mouse.sx * 8, oy - breathPerp * 0.85 - mouse.sy * 4);
      hctx.drawImage(handImgs.handCitra, 0, 0, drawW, drawH);
      hctx.restore();
    }
    hctx.restore();

    // 4. Delicate Celestial Creation Spark
    hctx.save();
    const glowR = 46 + 14 * pulse;
    const spG = hctx.createRadialGradient(sparkX, sparkY, 1, sparkX, sparkY, glowR);
    spG.addColorStop(0.0, `rgba(255, 250, 232, ${(0.95 * pulse).toFixed(3)})`);
    spG.addColorStop(0.28, `rgba(255, 222, 134, ${(0.45 * pulse).toFixed(3)})`);
    spG.addColorStop(0.65, `rgba(148, 214, 255, ${(0.16 * pulse).toFixed(3)})`);
    spG.addColorStop(1.0, "rgba(255, 255, 255, 0)");
    hctx.fillStyle = spG;
    hctx.beginPath();
    hctx.arc(sparkX, sparkY, glowR, 0, Math.PI * 2);
    hctx.fill();

    const sr = 8 + 4 * pulse;
    hctx.fillStyle = `rgba(255, 252, 242, ${(0.88 * pulse).toFixed(3)})`;
    hctx.beginPath();
    hctx.moveTo(sparkX, sparkY - sr);
    hctx.quadraticCurveTo(sparkX, sparkY, sparkX + sr * 0.85, sparkY);
    hctx.quadraticCurveTo(sparkX, sparkY, sparkX, sparkY + sr);
    hctx.quadraticCurveTo(sparkX, sparkY, sparkX - sr * 0.85, sparkY);
    hctx.quadraticCurveTo(sparkX, sparkY, sparkX, sparkY - sr);
    hctx.fill();
    hctx.restore();

    // 5. Floating Gold & Cyan Dust Motes
    hctx.save();
    for (let i = 0; i < sparkMotes.length; i++) {
      const m = sparkMotes[i];
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      if (m.y < 0.06) { m.y = 0.88; m.x = 0.10 + Math.random() * 0.80; }
      if (m.x < 0.04) m.x = 0.96;
      if (m.x > 0.96) m.x = 0.04;
      const tw = 0.30 + 0.70 * (0.5 + 0.5 * Math.sin(t * 2.2 + m.ph));
      hctx.fillStyle = m.gold
        ? `rgba(246, 208, 114, ${(0.62 * tw).toFixed(3)})`
        : `rgba(126, 204, 248, ${(0.52 * tw).toFixed(3)})`;
      hctx.beginPath();
      hctx.arc(m.x * hcW, m.y * hcH, m.r, 0, Math.PI * 2);
      hctx.fill();
    }
    hctx.restore();
  }

  requestAnimationFrame(renderCoverHands);
}
requestAnimationFrame(renderCoverHands);

// =========================================================================
// PAGE 2: LULU PROLOGUE VISUAL NOVEL (11 Beats + Ch.1 Detective Teaser!)
// =========================================================================
const LULU_VN_SCRIPT = [
  {
    expr: "happy",
    voice: "assets/voice/lulu_01.mp3?v=1",
    text: "Oh! Finally, a visitor! Hold on—before you step into Chapter 1, let me give you the backstage story on why this whole place is slightly unhinged.",
  },
  {
    expr: "proud",
    voice: "assets/voice/lulu_02.mp3?v=1",
    text: "This portfolio isn't a plain resume—it's built around storytelling. Originally, we planned a grand medieval stage play for everyone to act in!",
  },
  {
    expr: "tease",
    voice: "assets/voice/lulu_03.mp3?v=1",
    text: "Heh~ Naturally, I cast myself as the magnificent Queen! And Citra? Well... as a roadside tree! What? We never get along, and bullying her is way too much fun!",
  },
  {
    expr: "confused",
    voice: "assets/voice/lulu_04.mp3?v=1",
    text: "Then Rara insisted her only role should be sleeping—and somehow got stuck arguing a ridiculous contradiction about why medieval knights are always asleep on top of their horses?!",
  },
  {
    expr: "proud",
    voice: "assets/voice/lulu_05.mp3?v=1",
    text: "Eventually Gita stepped in and suggested we stop arguing and just dump every single idea inside our heads straight into this portfolio.",
  },
  {
    expr: "excited",
    voice: "assets/voice/lulu_06.mp3?v=1",
    text: "Turns out, 90% of the ideas that made it in came straight out of MY head! That's why every chapter has such a wildly contrasting theme!",
  },
  {
    expr: "tease",
    voice: "assets/voice/lulu_07.mp3?v=1",
    text: "Wondering why Citra got stuck starring in EVERY chapter? Hehehe~ Easy! Every time I brainstormed a scenario, my first thought was 'how do I mess with Citra here?'—so she got cast in all of them!",
  },
  {
    expr: "excited",
    voice: "assets/voice/lulu_10.mp3?v=1",
    text: "So let me give you a tiny peek at Chapter 1! Our story opens on a famous detective who can supposedly do just about anything—cracking every mystery, building wild AI systems, and handling whatever impossible case lands on her desk.",
  },
  {
    expr: "tease",
    voice: "assets/voice/lulu_11.mp3?v=1",
    text: "At least, that's the rumor! Tonight, a mysterious client sends her a sealed dossier—and let's just say, things are about to get very interesting for poor Citra~",
  },
  {
    expr: "happy",
    voice: "assets/voice/lulu_08.mp3?v=1",
    text: "Anyway, quick guide: click or press Enter to advance dialogue, scroll to move through scenes, and click highlighted objects or characters to inspect projects & certifications!",
  },
  {
    expr: "happy",
    voice: "assets/voice/lulu_09.mp3?v=1",
    text: "Keep sound ON for the full original soundtrack—and whenever you're ready, hit the button below to begin Chapter 1. I'll be watching from the navbar~ Have fun!",
  },
];

let vnIdx = -1;
let currentVoiceAudio = null;
let vnTypeTimer = null;
let isVnTyping = false;
let sfxCtx = null;
let noiseBuf = null;

function ensureAudioCtx() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!sfxCtx) sfxCtx = new AC();
  if (sfxCtx.state === "suspended") sfxCtx.resume().catch(() => {});
  return sfxCtx;
}

function playVnClickSfx() {
  if (!soundEnabled) return;
  try {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "triangle";
    o.frequency.setValueAtTime(920, now);
    o.frequency.exponentialRampToValueAtTime(340, now + 0.035);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.06, now + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.042);
    o.connect(g).connect(ctx.destination);
    o.start(now);
    o.stop(now + 0.048);
  } catch (_) {}
}

// Crisp theatrical wooden-stage heel footsteps SFX as Lulu walks from side to center!
function playFootstepSfx(stepIdx, totalSteps) {
  if (!soundEnabled) return;
  try {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (!noiseBuf) {
      const len = Math.floor(ctx.sampleRate * 0.09);
      noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.28));
      }
    }

    // Approach curve: gets slightly closer & clearer as Lulu walks from right edge toward center
    const approach = 0.55 + 0.45 * ((stepIdx + 1) / totalSteps);
    const isAlt = stepIdx % 2 === 1;

    // 1. Crisp shoe-heel tap transient (bandpass-filtered noise)
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(isAlt ? 1280 : 1080, now);
    bp.Q.setValueAtTime(2.6, now);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.0001, now);
    nGain.gain.linearRampToValueAtTime(0.16 * approach, now + 0.005);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);

    // 2. Subtle warm wooden-stage low-end thump
    const thump = ctx.createOscillator();
    thump.type = "triangle";
    thump.frequency.setValueAtTime(isAlt ? 158 : 142, now);
    thump.frequency.exponentialRampToValueAtTime(64, now + 0.058);

    const tGain = ctx.createGain();
    tGain.gain.setValueAtTime(0.0001, now);
    tGain.gain.linearRampToValueAtTime(0.11 * approach, now + 0.004);
    tGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.072);

    // Subtle stereo panning from right (+0.55) toward center (0.0) if supported!
    let dest = ctx.destination;
    if (typeof ctx.createStereoPanner === "function") {
      const panner = ctx.createStereoPanner();
      const panVal = Math.max(0, 0.58 * (1 - (stepIdx + 1) / totalSteps));
      panner.pan.setValueAtTime(panVal, now);
      panner.connect(ctx.destination);
      dest = panner;
    }

    src.connect(bp).connect(nGain).connect(dest);
    thump.connect(tGain).connect(dest);

    src.start(now);
    src.stop(now + 0.075);
    thump.start(now);
    thump.stop(now + 0.08);
  } catch (_) {}
}

function stopLuluVoice() {
  if (currentVoiceAudio) {
    try {
      currentVoiceAudio.pause();
      currentVoiceAudio.currentTime = 0;
    } catch (_) {}
    currentVoiceAudio = null;
  }
  if (vnVoiceWave) vnVoiceWave.classList.remove("is-speaking");
}

function playLuluVoice(src) {
  stopLuluVoice();
  if (!soundEnabled || !src) return;
  try {
    const audio = new Audio(src);
    audio.volume = 0.92;
    currentVoiceAudio = audio;
    audio.addEventListener("play", () => {
      if (currentVoiceAudio === audio && vnVoiceWave) {
        vnVoiceWave.classList.add("is-speaking");
      }
    });
    const onStop = () => {
      if (currentVoiceAudio === audio && vnVoiceWave) {
        vnVoiceWave.classList.remove("is-speaking");
      }
    };
    audio.addEventListener("ended", onStop);
    audio.addEventListener("error", onStop);
    audio.play().catch(onStop);
  } catch (_) {}
}

function syncSoundToggleUI() {
  if (voiceToggleBtn) {
    voiceToggleBtn.textContent = soundEnabled ? "VOICE & SOUND: ON" : "VOICE & SOUND: OFF";
    voiceToggleBtn.classList.toggle("is-active", soundEnabled);
  }
  try {
    localStorage.setItem(SOUND_PREF_KEY, soundEnabled ? "on" : "off");
  } catch (_) {}
}
syncSoundToggleUI();

if (voiceToggleBtn) {
  voiceToggleBtn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    syncSoundToggleUI();
    if (!soundEnabled) {
      stopLuluVoice();
    } else if (currentPage === 1 && prologueReady && vnIdx >= 0 && LULU_VN_SCRIPT[vnIdx]) {
      playLuluVoice(LULU_VN_SCRIPT[vnIdx].voice);
    }
  });
}

function showVnBeat(index) {
  const beat = LULU_VN_SCRIPT[index];
  if (!beat) return;
  vnIdx = index;

  // Swap Lulu expression with crisp classic VN micro-hop!
  const targetSrc = LULU_SPRITES[beat.expr] || LULU_SPRITES.happy;
  if (vnLuluImg && !vnLuluImg.src.endsWith(targetSrc)) {
    vnLuluImg.src = targetSrc;
    if (vnLuluBob) {
      vnLuluBob.classList.remove("vn-hop");
      void vnLuluBob.offsetWidth;
      vnLuluBob.classList.add("vn-hop");
    }
  }

  const isLast = index >= LULU_VN_SCRIPT.length - 1;
  if (vnProgress) {
    vnProgress.textContent = `${String(index + 1).padStart(2, "0")} / ${String(LULU_VN_SCRIPT.length).padStart(2, "0")}`;
  }
  if (vnClickCue) vnClickCue.hidden = isLast;
  if (beginCh1Btn) beginCh1Btn.hidden = !isLast;

  if (vnTypeTimer) {
    clearInterval(vnTypeTimer);
    vnTypeTimer = null;
  }
  isVnTyping = true;
  let charPos = 0;
  vnLine.textContent = "";
  vnTypeTimer = setInterval(() => {
    charPos += 2;
    vnLine.textContent = beat.text.slice(0, charPos);
    if (charPos >= beat.text.length) {
      clearInterval(vnTypeTimer);
      vnTypeTimer = null;
      isVnTyping = false;
    }
  }, 18);

  playLuluVoice(beat.voice);
}

function triggerTextboxPressFeedback() {
  if (!vnTextbox) return;
  vnTextbox.classList.remove("is-pressed");
  void vnTextbox.offsetWidth;
  vnTextbox.classList.add("is-pressed");
  setTimeout(() => vnTextbox.classList.remove("is-pressed"), 115);
}

function advanceVnDialogue() {
  if (currentPage !== 1 || isEnteringCh1 || !prologueReady) return;
  triggerTextboxPressFeedback();
  playVnClickSfx();

  if (isVnTyping && vnIdx >= 0 && LULU_VN_SCRIPT[vnIdx]) {
    if (vnTypeTimer) {
      clearInterval(vnTypeTimer);
      vnTypeTimer = null;
    }
    vnLine.textContent = LULU_VN_SCRIPT[vnIdx].text;
    isVnTyping = false;
    return;
  }

  if (vnIdx < LULU_VN_SCRIPT.length - 1) {
    showVnBeat(vnIdx + 1);
  } else {
    enterChapter1();
  }
}

if (vnTextbox) {
  vnTextbox.addEventListener("click", (e) => {
    if (e.target && e.target.closest("#beginCh1Btn")) return;
    advanceVnDialogue();
  });
}

function enterChapter1() {
  if (isEnteringCh1) return;
  isEnteringCh1 = true;
  clearStageTimers();
  playVnClickSfx();
  stopLuluVoice();
  if (enterVeil) enterVeil.classList.add("active");
  setTimeout(() => {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: "PORTFOLIO_NAV", chapter: 1, instant: true }, "*");
    } else {
      window.location.href = "../ch1-detective/index.html";
    }
  }, 680);
}

if (beginCh1Btn) beginCh1Btn.addEventListener("click", enterChapter1);
if (skipToCh1Btn) skipToCh1Btn.addEventListener("click", enterChapter1);

// =========================================================================
// STAGGERED DARK PROLOGUE REVEAL + LULU WALKING TO CENTER WITH FOOTSTEPS
// =========================================================================
function clearStageTimers() {
  stageTimers.forEach((id) => clearTimeout(id));
  stageTimers = [];
}

function scheduleStage(fn, ms) {
  const id = setTimeout(fn, ms);
  stageTimers.push(id);
}

function resetPrologueStage() {
  clearStageTimers();
  prologueReady = false;
  if (pageTwo) pageTwo.classList.remove("stage-lit");
  if (vnTopBar) vnTopBar.classList.remove("is-revealed");
  if (vnPrologueTitle) vnPrologueTitle.classList.remove("is-revealed");
  if (vnBackdropMotif) vnBackdropMotif.classList.remove("is-revealed");
  if (vnDialogueArea) vnDialogueArea.classList.remove("is-revealed");
  if (vnLuluWrap) {
    vnLuluWrap.classList.remove("is-walking", "is-arrived");
  }
  if (vnLuluBob) {
    vnLuluBob.classList.remove("is-stepping", "vn-hop");
  }
}

function startPrologueSequence() {
  resetPrologueStage();
  // Ensure fresh layout before triggering CSS transitions
  if (vnLuluWrap) void vnLuluWrap.offsetWidth;

  // 1. Spotlight & medieval gold-noir border fade in on the black stage
  scheduleStage(() => {
    if (currentPage !== 1) return;
    if (pageTwo) pageTwo.classList.add("stage-lit");
  }, 180);

  // 2. Prologue emblem ("PROLOGUE · ACT 00 / Behind the Curtain"), watermark, and top bar emerge
  scheduleStage(() => {
    if (currentPage !== 1) return;
    if (vnPrologueTitle) vnPrologueTitle.classList.add("is-revealed");
    if (vnBackdropMotif) vnBackdropMotif.classList.add("is-revealed");
    if (vnTopBar) vnTopBar.classList.add("is-revealed");
  }, 440);

  // 3. Lulu walks in from the right edge to exact center (5 footsteps @ 310ms = 1.55s!)
  const walkStartMs = 680;
  const totalSteps = 5;
  const stepIntervalMs = 310;

  scheduleStage(() => {
    if (currentPage !== 1) return;
    if (vnLuluWrap) vnLuluWrap.classList.add("is-walking");
    if (vnLuluBob) vnLuluBob.classList.add("is-stepping");
  }, walkStartMs);

  for (let s = 0; s < totalSteps; s++) {
    scheduleStage(() => {
      if (currentPage !== 1) return;
      playFootstepSfx(s, totalSteps);
    }, walkStartMs + 90 + s * stepIntervalMs);
  }

  // 4. Lulu arrives at exact center -> Wide VN Textbox rises smoothly & she begins speaking!
  scheduleStage(() => {
    if (currentPage !== 1) return;
    if (vnLuluWrap) {
      vnLuluWrap.classList.remove("is-walking");
      vnLuluWrap.classList.add("is-arrived");
    }
    if (vnLuluBob) vnLuluBob.classList.remove("is-stepping");
    if (vnDialogueArea) vnDialogueArea.classList.add("is-revealed");
    prologueReady = true;

    if (vnIdx < 0) showVnBeat(0);
    else showVnBeat(vnIdx);
  }, walkStartMs + totalSteps * stepIntervalMs + 60);
}

// =========================================================================
// FIXED 1-STEP CROSSFADE TRANSITION (Page 1 <-> Page 2)
// =========================================================================
function goToPage(pageIdx) {
  const next = pageIdx === 1 ? 1 : 0;
  if (next === currentPage || isEnteringCh1) return;
  currentPage = next;
  scrollLockedUntil = performance.now() + 920;

  if (pageOne) pageOne.classList.toggle("is-active", currentPage === 0);
  if (pageTwo) pageTwo.classList.toggle("is-active", currentPage === 1);

  if (currentPage === 1) {
    startPrologueSequence();
  } else {
    stopLuluVoice();
    resetPrologueStage();
  }
}

if (scrollStartBtn) {
  scrollStartBtn.addEventListener("click", () => {
    playVnClickSfx();
    goToPage(1);
  });
}
if (backCoverBtn) {
  backCoverBtn.addEventListener("click", () => {
    playVnClickSfx();
    goToPage(0);
  });
}

// Single fixed wheel step (Page 1 -> Page 2 fade, Page 2 -> Page 1 fade)
window.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    const now = performance.now();
    if (now < scrollLockedUntil) return;
    if (e.deltaY > 14 && currentPage === 0) goToPage(1);
    else if (e.deltaY < -14 && currentPage === 1) goToPage(0);
  },
  { passive: false }
);

// Touch swipe 1-step snap
let touchStartY = 0;
window.addEventListener("touchstart", (e) => {
  if (e.touches.length === 1) touchStartY = e.touches[0].clientY;
}, { passive: true });
window.addEventListener("touchend", (e) => {
  if (e.changedTouches.length !== 1) return;
  const dy = touchStartY - e.changedTouches[0].clientY;
  if (dy > 40 && currentPage === 0) goToPage(1);
  else if (dy < -40 && currentPage === 1) goToPage(0);
}, { passive: true });

window.addEventListener("keydown", (e) => {
  if (currentPage === 0) {
    if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      playVnClickSfx();
      goToPage(1);
    }
  } else {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      goToPage(0);
    } else if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") {
      e.preventDefault();
      advanceVnDialogue();
    }
  }
});
