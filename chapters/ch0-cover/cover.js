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
const ch1IntroStage = document.getElementById("ch1IntroStage");
const ch1IntroVeil = document.getElementById("ch1IntroVeil");
const ch1IntroEyebrow = document.getElementById("ch1IntroEyebrow");
const ch1IntroLine = document.getElementById("ch1IntroLine");
const ch1IntroHint = document.getElementById("ch1IntroHint");
const ch1IntroSkip = document.getElementById("ch1IntroSkip");
const quickCvBtn = document.getElementById("quickCvBtn");
const quickCvModal = document.getElementById("quickCvModal");
const quickCvCard = document.getElementById("quickCvCard");
const quickCvBody = document.getElementById("quickCvBody");
const quickCvCloseBtn = document.getElementById("quickCvCloseBtn");
const quickCvCloseFootBtn = document.getElementById("quickCvCloseFootBtn");
const quickCvStoryBtn = document.getElementById("quickCvStoryBtn");
const quickCvCopyEmailBtn = document.getElementById("quickCvCopyEmailBtn");

let currentPage = 0; // 0 = Page 1 (Cover), 1 = Page 2 (Dark Prologue VN)
let scrollLockedUntil = 0;
let soundEnabled = true;
let isEnteringCh1 = false;
let prologueReady = false;
let stageTimers = [];
let introAdvanceResolve = null;
let introSkipRequested = false;
let quickCvOpen = false;
let quickCvCloseTimer = null;

try {
  if (localStorage.getItem(SOUND_PREF_KEY) === "off") soundEnabled = false;
} catch (_) {}

// =========================================================================
// PAGE 1: 60FPS ANIMATED 4-CHARACTER STORYTELLING COVER GIMMICK
//   - Top-Left (Gita): hands over the "Ritrovare la Vita" paper manuscript
//     with violet-tipped hair, brooding gloomy vertical lines & shocked "?!"
//   - Mid-Right (Lulu): swoops in to hijack/intercept the manuscript mid-handoff
//     with golden-tipped hair & playful comic "XD" bubble
//   - Lower-Right (Citra): reaches up to receive the script, cut off by Lulu,
//     with cyan-tipped hair & throbbing anime anger vein emote
//   - Bottom-Left (Rara): quiet floating "Zzz" manifestation sleeping off-screen
// =========================================================================
const HAND_ASSETS = {
  handGita:  "assets/cover_hand_gita_script.png?v=1",
  hairGita:  "assets/cover_hair_gita.png?v=1",
  handLulu:  "assets/cover_hand_lulu_snatch.png?v=1",
  hairLulu:  "assets/cover_hair_lulu.png?v=1",
  handCitra: "assets/cover_hand_citra.png?v=1",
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

const sparkMotes = Array.from({ length: 30 }, (_, idx) => ({
  x: 0.08 + Math.random() * 0.84,
  y: 0.14 + Math.random() * 0.72,
  r: 1.2 + Math.random() * 2.3,
  vx: (Math.random() - 0.5) * 0.011,
  vy: -0.007 - Math.random() * 0.013,
  ph: Math.random() * Math.PI * 2,
  tone: idx % 3, // 0 = gold (Lulu), 1 = cyan (Citra), 2 = violet (Gita)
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

// --- Anime Emote 1: Gita's Gloomy Aura + Shocked/Confused "?!" + Sweatdrop ---
function drawGitaGloomAura(ctx, x, y, sc, t) {
  ctx.save();
  ctx.translate(x, y);

  // Brooding deep violet-indigo gloom cloud (visible on both dark banner & white page)
  const auraR = 165 * sc;
  const gGrad = ctx.createRadialGradient(0, 12 * sc, 8 * sc, 0, 12 * sc, auraR);
  gGrad.addColorStop(0.0, "rgba(44, 30, 88, 0.42)");
  gGrad.addColorStop(0.45, "rgba(74, 54, 138, 0.24)");
  gGrad.addColorStop(0.78, "rgba(92, 74, 152, 0.09)");
  gGrad.addColorStop(1.0, "rgba(28, 20, 56, 0)");
  ctx.fillStyle = gGrad;
  ctx.beginPath();
  ctx.arc(0, 12 * sc, auraR, 0, Math.PI * 2);
  ctx.fill();

  // Classic vertical manga gloom / dread lines drifting steadily downward
  const lineOffsets = [-86, -68, -50, -34, -18, -2, 14, 30, 48, 66, 84];
  for (let i = 0; i < lineOffsets.length; i++) {
    const lx = lineOffsets[i] * sc;
    const len = (58 + (i % 3) * 28) * sc;
    const drift = ((t * 15 + i * 21) % 42) * sc;
    const topY = -74 * sc + drift;
    const alpha = 0.52 + 0.30 * Math.sin(t * 2.2 + i * 0.85);
    const lGrad = ctx.createLinearGradient(lx, topY, lx, topY + len);
    lGrad.addColorStop(0.0, "rgba(72, 54, 142, 0)");
    lGrad.addColorStop(0.24, `rgba(62, 46, 126, ${alpha.toFixed(3)})`);
    lGrad.addColorStop(0.74, `rgba(34, 24, 76, ${(alpha * 0.96).toFixed(3)})`);
    lGrad.addColorStop(1.0, "rgba(24, 16, 56, 0)");
    ctx.strokeStyle = lGrad;
    ctx.lineWidth = (2.2 + (i % 2) * 0.9) * sc;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(lx, topY);
    ctx.lineTo(lx, topY + len);
    ctx.stroke();
  }
  ctx.restore();
}

function drawGitaShockEmote(ctx, x, y, sc, t) {
  const shiverX = Math.sin(t * 22) * 1.1 * sc;
  const bobY = Math.sin(t * 3.1) * 3.5 * sc;
  ctx.save();
  ctx.translate(x + shiverX, y + bobY);
  ctx.rotate(-0.11 + Math.sin(t * 2.4) * 0.03);

  // Subtle dark gloomy pill halo behind "?!" for crisp readability on black or white
  const halo = ctx.createRadialGradient(0, 0, 4 * sc, 0, 0, 46 * sc);
  halo.addColorStop(0.0, "rgba(28, 20, 56, 0.52)");
  halo.addColorStop(1.0, "rgba(28, 20, 56, 0)");
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, 0, 46 * sc, 0, Math.PI * 2);
  ctx.fill();

  // Sharp shocked "?!" manga glyph
  ctx.font = `700 ${Math.round(32 * sc)}px "Cinzel", Georgia, serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";
  ctx.lineWidth = 5.5 * sc;
  ctx.strokeStyle = "#19132e";
  ctx.strokeText("?!", 0, 0);

  const txtGrad = ctx.createLinearGradient(0, -18 * sc, 0, 16 * sc);
  txtGrad.addColorStop(0.0, "#f4efff");
  txtGrad.addColorStop(0.65, "#cfc0ff");
  txtGrad.addColorStop(1.0, "#8f75d8");
  ctx.fillStyle = txtGrad;
  ctx.fillText("?!", 0, 0);

  // Animated anime sweatdrop beside "?!"
  const dropPhase = (t * 0.72) % 1;
  const dropAlpha = dropPhase < 0.15 ? dropPhase / 0.15 : dropPhase > 0.78 ? (1 - dropPhase) / 0.22 : 1;
  const dx = 28 * sc;
  const dy = (-8 + dropPhase * 20) * sc;
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, dropAlpha * 0.92));
  ctx.translate(dx, dy);
  ctx.beginPath();
  ctx.moveTo(0, -11 * sc);
  ctx.bezierCurveTo(6.5 * sc, -2 * sc, 7.5 * sc, 5 * sc, 0, 9 * sc);
  ctx.bezierCurveTo(-7.5 * sc, 5 * sc, -6.5 * sc, -2 * sc, 0, -11 * sc);
  ctx.closePath();
  ctx.fillStyle = "#c8dcff";
  ctx.fill();
  ctx.lineWidth = 1.8 * sc;
  ctx.strokeStyle = "#262042";
  ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.beginPath();
  ctx.arc(-2 * sc, 1.5 * sc, 1.7 * sc, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.restore();
}

// --- Anime Emote 2: Lulu's Mischievous "XD" Speech Bubble ---
function drawLuluXdBubble(ctx, x, y, sc, t) {
  const bounceY = Math.sin(t * 3.8) * 4.5 * sc;
  const tilt = 0.08 + Math.sin(t * 2.9) * 0.045;
  const pop = 1 + 0.045 * Math.pow(Math.max(0, Math.sin(t * 2.8)), 4);

  ctx.save();
  ctx.translate(x, y + bounceY);
  ctx.rotate(tilt);
  ctx.scale(pop, pop);

  const bw = 78 * sc;
  const bh = 46 * sc;
  const r = 14 * sc;

  const traceBubble = (ox, oy) => {
    const lx = -bw * 0.5 + ox;
    const ty = -bh * 0.5 + oy;
    const rx = bw * 0.5 + ox;
    const by = bh * 0.5 + oy;
    ctx.beginPath();
    ctx.moveTo(lx + r, ty);
    ctx.lineTo(rx - r, ty);
    ctx.quadraticCurveTo(rx, ty, rx, ty + r);
    ctx.lineTo(rx, by - r);
    ctx.quadraticCurveTo(rx, by, rx - r, by);
    // Snappy comic tail pointing down-right toward Lulu's side
    ctx.lineTo(ox + 20 * sc, by);
    ctx.lineTo(ox + 28 * sc, by + 13 * sc);
    ctx.lineTo(ox + 8 * sc, by);
    ctx.lineTo(lx + r, by);
    ctx.quadraticCurveTo(lx, by, lx, by - r);
    ctx.lineTo(lx, ty + r);
    ctx.quadraticCurveTo(lx, ty, lx + r, ty);
    ctx.closePath();
  };

  // Golden chaotic comic offset shadow
  traceBubble(4 * sc, 4 * sc);
  ctx.fillStyle = "#ffd65c";
  ctx.fill();

  // Crisp parchment-white bubble fill + bold ink outline
  traceBubble(0, 0);
  ctx.fillStyle = "#fffdf6";
  ctx.fill();
  ctx.lineWidth = 2.6 * sc;
  ctx.strokeStyle = "#141418";
  ctx.lineJoin = "round";
  ctx.stroke();

  // Bold cheeky "XD"
  ctx.font = `700 ${Math.round(25 * sc)}px "Caveat", "Inter", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#141418";
  ctx.fillText("XD", -1 * sc, 1 * sc);

  // Tiny playful golden chaos sparkles dancing around the bubble
  const spPulse = 0.65 + 0.35 * Math.sin(t * 5.2);
  const drawMiniStar = (sx, sy, sr) => {
    ctx.save();
    ctx.translate(sx, sy);
    ctx.fillStyle = `rgba(255, 214, 92, ${spPulse.toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(0, -sr);
    ctx.quadraticCurveTo(0, 0, sr, 0);
    ctx.quadraticCurveTo(0, 0, 0, sr);
    ctx.quadraticCurveTo(0, 0, -sr, 0);
    ctx.quadraticCurveTo(0, 0, 0, -sr);
    ctx.fill();
    ctx.restore();
  };
  drawMiniStar(-bw * 0.56, -bh * 0.42, 7.5 * sc);
  drawMiniStar(bw * 0.56, -bh * 0.34, 5.5 * sc);

  ctx.restore();
}

// --- Anime Emote 3: Citra's Throbbing Crimson Anger Vein ("💢") ---
function drawCitraAngerEmote(ctx, x, y, sc, t) {
  // Sharp irritated heartbeat throb
  const beat = Math.pow(Math.max(0, Math.sin(t * 4.4)), 6);
  const pulse = 1 + 0.17 * beat;
  const jitterX = beat > 0.35 ? Math.sin(t * 48) * 1.4 * sc : 0;

  ctx.save();
  ctx.translate(x + jitterX, y);
  ctx.rotate(0.14);
  ctx.scale(pulse, pulse);

  const arm = 16 * sc;
  const gap = 4.6 * sc;

  const strokeVein = (color, width) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    // 4 classic symmetrical anime anger-vein corner arcs
    for (let q = 0; q < 4; q++) {
      ctx.save();
      ctx.rotate((q * Math.PI) / 2);
      ctx.beginPath();
      ctx.moveTo(gap, arm);
      ctx.quadraticCurveTo(gap, gap, arm, gap);
      ctx.stroke();
      ctx.restore();
    }
  };

  // White outer outline so it pops cleanly over plaid cuff or light backdrop
  strokeVein("#ffffff", 7.6 * sc);
  strokeVein("#8e1b26", 5.2 * sc);
  strokeVein("#ef3b4a", 3.2 * sc);

  // Subtle frustrated pop ticks on peak beat
  if (beat > 0.12) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, beat * 1.15);
    ctx.strokeStyle = "#e63946";
    ctx.lineWidth = 2.0 * sc;
    ctx.lineCap = "round";
    const r0 = 21 * sc;
    const r1 = 27 * sc;
    [0.75, 2.35, 3.9, 5.5].forEach((ang) => {
      ctx.beginPath();
      ctx.moveTo(Math.cos(ang) * r0, Math.sin(ang) * r0);
      ctx.lineTo(Math.cos(ang) * r1, Math.sin(ang) * r1);
      ctx.stroke();
    });
    ctx.restore();
  }

  ctx.restore();
}

// --- Anime Emote 4: Rara's Quiet Floating "Zzz" in Bottom-Left Corner ---
function drawRaraSleepZzz(ctx, baseX, baseY, sc, t) {
  ctx.save();
  // Keep all 3 letters ("Z", "z", "z") perpetually readable as a cohesive sleepy diagonal trail
  const letters = [
    { ch: "Z", ox: 0,  oy: 0,   size: 32, ph: 0.0,  rot: -0.14 },
    { ch: "z", ox: 22, oy: -20, size: 25, ph: 1.15, rot: -0.06 },
    { ch: "z", ox: 41, oy: -38, size: 19, ph: 2.3,  rot: 0.04 },
  ];

  for (let i = 0; i < letters.length; i++) {
    const item = letters[i];
    const waveY = Math.sin(t * 1.45 - item.ph) * 5.5 * sc;
    const waveX = Math.cos(t * 1.15 - item.ph) * 2.5 * sc;
    const pulseA = 0.72 + 0.24 * (0.5 + 0.5 * Math.sin(t * 1.45 - item.ph));

    ctx.save();
    ctx.globalAlpha = pulseA;
    ctx.translate(baseX + item.ox * sc + waveX, baseY + item.oy * sc + waveY);
    ctx.rotate(item.rot + Math.sin(t * 1.2 - item.ph) * 0.06);

    ctx.font = `700 ${Math.round(item.size * sc)}px "Caveat", Georgia, serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Subtle Rara crimson-red accent offset shadow
    ctx.fillStyle = "rgba(196, 42, 58, 0.52)";
    ctx.fillText(item.ch, 2.2 * sc, 2.2 * sc);

    // Crisp off-white halo + dark charcoal sleepy ink
    ctx.lineWidth = 3.0 * sc;
    ctx.strokeStyle = "rgba(246, 244, 238, 0.94)";
    ctx.strokeText(item.ch, 0, 0);
    ctx.fillStyle = "#261a20";
    ctx.fillText(item.ch, 0, 0);
    ctx.restore();
  }
  ctx.restore();
}

let lastFrameTime = performance.now();
let handsLoopActive = true;
let isPaused = false;
let voicePausedByNav = false;
function renderCoverHands(now) {
  if (!handsLoopActive || isEnteringCh1) return;
  if (isPaused) {
    lastFrameTime = now;
    requestAnimationFrame(renderCoverHands);
    return;
  }
  const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
  lastFrameTime = now;
  const t = now * 0.001;

  mouse.sx += (mouse.nx - mouse.sx) * Math.min(1, dt * 4.5);
  mouse.sy += (mouse.ny - mouse.sy) * Math.min(1, dt * 4.5);

  if (hctx && currentPage === 0) {
    hctx.clearRect(0, 0, hcW, hcH);

    const isPortrait = hcW < hcH;
    const isShortLandscape = !isPortrait && hcH <= 500;
    const bannerBottomY = hcH * (isPortrait ? 0.42 : isShortLandscape ? 0.44 : 0.4167);
    const sc = isPortrait
      ? Math.max(0.68, Math.min(0.92, hcW / 440))
      : Math.max(0.65, Math.min(1.18, Math.min(hcW / 1280, hcH / 720)));

    // Center focal point where Lulu intercepts Gita's "Ritrovare la Vita" script!
    const interceptX = hcW * (isPortrait ? 0.50 : 0.46) - mouse.sx * 5;
    const interceptY = bannerBottomY + hcH * (isPortrait ? 0.03 : 0.055) - mouse.sy * 4;
    const pulse = 0.72 + 0.28 * Math.sin(t * 2.4);

    // 1. Subtle Volumetric Celestial Rays behind the script handoff
    hctx.save();
    for (let i = 0; i < 4; i++) {
      const ang = -0.48 + i * 0.32 + Math.sin(t * 0.65 + i * 1.3) * 0.04;
      hctx.save();
      hctx.translate(interceptX, interceptY);
      hctx.rotate(ang);
      const rayH = Math.max(hcW, hcH) * 0.55;
      const rayGrad = hctx.createLinearGradient(0, -rayH * 0.72, 0, rayH * 0.5);
      rayGrad.addColorStop(0.0, "rgba(255, 232, 168, 0)");
      rayGrad.addColorStop(0.45, `rgba(255, 228, 152, ${(0.095 * pulse).toFixed(3)})`);
      rayGrad.addColorStop(0.68, `rgba(168, 146, 235, ${(0.065 * pulse).toFixed(3)})`);
      rayGrad.addColorStop(1.0, "rgba(255, 255, 255, 0)");
      hctx.fillStyle = rayGrad;
      hctx.fillRect(-24 * sc, -rayH * 0.72, 48 * sc, rayH * 1.22);
      hctx.restore();
    }
    hctx.restore();

    // Shared organic motion waves
    const gitaTremble = Math.sin(t * 14) * 0.9 * sc;
    const gitaBreathY = Math.sin(t * 1.35) * 3.8 * sc;
    const luluSnatchX = -Math.sin(t * 2.6) * 7.5 * sc;
    const luluSnatchY = Math.sin(t * 2.6 + 0.8) * 3.2 * sc;
    const citraBeat = Math.pow(Math.max(0, Math.sin(t * 4.4)), 6);
    const citraTwitch = citraBeat * 3.2 * sc;
    const citraBreathY = Math.sin(t * 1.5 + 1.4) * 3.5 * sc;

    // -----------------------------------------------------------------------
    // LAYER A: GITA (Top-Left — Gloomy Aura + Violet Hair + "Ritrovare la Vita" Script)
    // -----------------------------------------------------------------------
    const gitaW = isPortrait ? hcW * 0.98 : Math.min(hcW * 0.72, hcH * 1.28);
    const gitaH = gitaW * (9 / 16);
    const gitaX = isPortrait ? -hcW * 0.05 : -hcW * 0.015;
    const gitaY = isPortrait ? hcH * 0.20 : hcH * (isShortLandscape ? 0.04 : 0.05);
    const gitaRot = (isPortrait ? -3 : -6.5) * (Math.PI / 180);

    // A1. Gita's brooding violet gloom aura & vertical dread lines behind her sleeve & wrist
    drawGitaGloomAura(
      hctx,
      gitaX + gitaW * 0.23 - mouse.sx * 6,
      gitaY + gitaH * 0.48 - mouse.sy * 4,
      sc * (isPortrait ? 0.85 : 1.06),
      t
    );

    // A2. Gita's silver-to-violet hair anchored seamlessly off the top-left edge
    if (handImgs.hairGita && handImgs.hairGita.complete && handImgs.hairGita.naturalWidth > 0) {
      hctx.save();
      const hw = isPortrait ? hcW * 0.92 : gitaW * 0.96;
      const hh = hw * (9 / 16);
      hctx.translate(
        gitaX - mouse.sx * 11,
        (isPortrait ? hcH * 0.14 : -hh * 0.04) + Math.sin(t * 1.55 + 0.4) * 5 * sc - mouse.sy * 5
      );
      hctx.drawImage(handImgs.hairGita, 0, 0, hw, hh);
      hctx.restore();
    }

    // A3. Gita's diamond-blazer arm handing over the "Ritrovare la Vita" manuscript
    //     Rotated slightly upward so the paper stays 100% above the bottom epigraph!
    if (handImgs.handGita && handImgs.handGita.complete && handImgs.handGita.naturalWidth > 0) {
      hctx.save();
      hctx.translate(
        gitaX + gitaTremble - mouse.sx * 7,
        gitaY + gitaBreathY - mouse.sy * 4
      );
      hctx.rotate(gitaRot);
      hctx.drawImage(handImgs.handGita, 0, 0, gitaW, gitaH);
      hctx.restore();
    }

    // -----------------------------------------------------------------------
    // LAYER B: CITRA (Lower-Right — Cyan Hair + Plaid Arm Reaching Up, Annoyed!)
    // -----------------------------------------------------------------------
    const citraW = isPortrait ? hcW * 1.08 : Math.min(hcW * 0.84, hcH * 1.48);
    const citraH = citraW * (9 / 16);
    const citraAnchorX = isPortrait ? hcW * 0.08 : hcW * 0.23;
    const citraAnchorY = isPortrait ? hcH * 0.44 : hcH * (isShortLandscape ? 0.34 : 0.36);
    const citraRot = (isPortrait ? 13 : 11) * (Math.PI / 180);

    // B1. Citra's cyan-tipped hair flowing from lower-right
    if (handImgs.hairCitra && handImgs.hairCitra.complete && handImgs.hairCitra.naturalWidth > 0) {
      hctx.save();
      hctx.translate(citraAnchorX + citraW * 0.85 - mouse.sx * 11, citraAnchorY + citraH * 0.55 - mouse.sy * 6);
      hctx.rotate(citraRot * 0.6);
      hctx.drawImage(
        handImgs.hairCitra,
        -citraW * 0.85,
        -citraH * 0.52 + Math.sin(t * 1.6 + 1.9) * 5.5 * sc,
        citraW,
        citraH
      );
      hctx.restore();
    }

    // B2. Citra's plaid-cuffed hand reaching up toward the manuscript (halted & annoyed!)
    if (handImgs.handCitra && handImgs.handCitra.complete && handImgs.handCitra.naturalWidth > 0) {
      hctx.save();
      hctx.translate(
        citraAnchorX + citraW * 0.82 - citraTwitch - mouse.sx * 8,
        citraAnchorY + citraH * 0.52 + citraBreathY - mouse.sy * 4
      );
      hctx.rotate(citraRot);
      hctx.drawImage(handImgs.handCitra, -citraW * 0.82, -citraH * 0.52, citraW, citraH);
      hctx.restore();
    }

    // -----------------------------------------------------------------------
    // LAYER C: LULU (Mid-Right — Swooping Right In to Snatch the Script!)
    // -----------------------------------------------------------------------
    const luluW = isPortrait ? hcW * 1.06 : Math.min(hcW * 0.94, hcH * 1.66);
    const luluH = luluW * (9 / 16);
    const luluRightX = hcW + hcW * (isPortrait ? 0.04 : 0.02);
    const luluTopY = isPortrait ? hcH * 0.23 : hcH * (isShortLandscape ? 0.09 : 0.11);
    const luluRot = (isPortrait ? -2 : -3.5) * (Math.PI / 180);

    // C1. Lulu's golden-tipped hair mirrored on the right edge behind her snatching arm
    if (handImgs.hairLulu && handImgs.hairLulu.complete && handImgs.hairLulu.naturalWidth > 0) {
      hctx.save();
      hctx.translate(luluRightX - mouse.sx * 11, luluTopY + Math.sin(t * 1.7 + 0.8) * 5.5 * sc - mouse.sy * 5);
      hctx.scale(-1, 1);
      hctx.drawImage(handImgs.hairLulu, 0, luluH * 0.04, luluW * 0.78, luluH * 0.78);
      hctx.restore();
    }

    // C2. Lulu's black fingerless-gloved hand darting right onto the manuscript edge!
    if (handImgs.handLulu && handImgs.handLulu.complete && handImgs.handLulu.naturalWidth > 0) {
      hctx.save();
      hctx.translate(
        luluRightX + luluSnatchX - mouse.sx * 8,
        luluTopY + luluH * 0.48 + luluSnatchY - mouse.sy * 4
      );
      hctx.rotate(luluRot);
      hctx.drawImage(handImgs.handLulu, -luluW, -luluH * 0.48, luluW, luluH);
      hctx.restore();
    }

    // C3. Mischievous golden snatch spark right where Lulu's pinching fingers meet the script corner!
    const sparkX = gitaX + gitaW * (isPortrait ? 0.50 : 0.54) - mouse.sx * 6;
    const sparkY = gitaY + gitaH * (isPortrait ? 0.50 : 0.48) - mouse.sy * 4;
    hctx.save();
    const glowR = (30 + 10 * pulse) * sc;
    const spG = hctx.createRadialGradient(sparkX, sparkY, 1, sparkX, sparkY, glowR);
    spG.addColorStop(0.0, `rgba(255, 248, 218, ${(0.88 * pulse).toFixed(3)})`);
    spG.addColorStop(0.38, `rgba(255, 214, 92, ${(0.42 * pulse).toFixed(3)})`);
    spG.addColorStop(1.0, "rgba(255, 214, 92, 0)");
    hctx.fillStyle = spG;
    hctx.beginPath();
    hctx.arc(sparkX, sparkY, glowR, 0, Math.PI * 2);
    hctx.fill();

    const sr = (7 + 3.5 * pulse) * sc;
    hctx.fillStyle = `rgba(255, 250, 234, ${(0.9 * pulse).toFixed(3)})`;
    hctx.beginPath();
    hctx.moveTo(sparkX, sparkY - sr);
    hctx.quadraticCurveTo(sparkX, sparkY, sparkX + sr * 0.85, sparkY);
    hctx.quadraticCurveTo(sparkX, sparkY, sparkX, sparkY + sr);
    hctx.quadraticCurveTo(sparkX, sparkY, sparkX - sr * 0.85, sparkY);
    hctx.quadraticCurveTo(sparkX, sparkY, sparkX, sparkY - sr);
    hctx.fill();
    hctx.restore();

    // -----------------------------------------------------------------------
    // LAYER D: ALL 4 CHARACTER EMOTES (Foreground Crisp Anime Storytelling!)
    // -----------------------------------------------------------------------
    // 1. Gita's shocked/confused "?!" + sweatdrop near her forearm/wrist
    drawGitaShockEmote(
      hctx,
      gitaX + gitaW * (isPortrait ? 0.30 : 0.285) - mouse.sx * 6,
      gitaY + gitaH * (isPortrait ? 0.26 : 0.31) - mouse.sy * 4,
      sc * (isPortrait ? 0.88 : 1.0),
      t
    );

    // 2. Lulu's cheeky "XD" speech bubble from her side (right-upper, below DIRECT CV)
    drawLuluXdBubble(
      hctx,
      hcW * (isPortrait ? 0.77 : 0.785) - mouse.sx * 7,
      luluTopY + luluH * (isPortrait ? 0.16 : 0.21) - mouse.sy * 4,
      sc * (isPortrait ? 0.88 : 1.0),
      t
    );

    // 3. Citra's throbbing crimson anger vein ("💢") anchored cleanly beside Citra's plaid cuff/hand (below Lulu's sleeve!)
    drawCitraAngerEmote(
      hctx,
      citraAnchorX + citraW * (isPortrait ? 0.62 : 0.62) - mouse.sx * 7,
      citraAnchorY + citraH * (isPortrait ? 0.57 : 0.57) - mouse.sy * 4,
      sc * (isPortrait ? 0.90 : 1.02),
      t
    );

    // 4. Rara's quiet "Zzz" manifestation drifting lazily in the bottom-left corner
    drawRaraSleepZzz(
      hctx,
      hcW * (isPortrait ? 0.08 : 0.055),
      hcH * (isPortrait ? 0.71 : 0.89),
      sc * (isPortrait ? 0.92 : 1.06),
      t
    );

    // -----------------------------------------------------------------------
    // LAYER E: Floating Gold (Lulu), Cyan (Citra) & Violet (Gita) Dust Motes
    // -----------------------------------------------------------------------
    hctx.save();
    for (let i = 0; i < sparkMotes.length; i++) {
      const m = sparkMotes[i];
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      if (m.y < 0.06) { m.y = 0.88; m.x = 0.08 + Math.random() * 0.84; }
      if (m.x < 0.04) m.x = 0.96;
      if (m.x > 0.96) m.x = 0.04;
      const tw = 0.30 + 0.70 * (0.5 + 0.5 * Math.sin(t * 2.2 + m.ph));
      hctx.fillStyle =
        m.tone === 0
          ? `rgba(246, 208, 114, ${(0.58 * tw).toFixed(3)})`
          : m.tone === 1
          ? `rgba(126, 204, 248, ${(0.48 * tw).toFixed(3)})`
          : `rgba(168, 138, 242, ${(0.46 * tw).toFixed(3)})`;
      hctx.beginPath();
      hctx.arc(m.x * hcW, m.y * hcH, m.r, 0, Math.PI * 2);
      hctx.fill();
    }
    hctx.restore();
  }

  if (currentPage === 0) {
    requestAnimationFrame(renderCoverHands);
  } else {
    handsLoopActive = false;
  }
}
requestAnimationFrame(renderCoverHands);

function resumeHandsLoop() {
  if (handsLoopActive || isEnteringCh1) return;
  handsLoopActive = true;
  lastFrameTime = performance.now();
  requestAnimationFrame(renderCoverHands);
}

// =========================================================================
// PAGE 2: LULU PROLOGUE VISUAL NOVEL (11 Beats + Ch.1 Detective Teaser!)
// =========================================================================
const LULU_VN_SCRIPT = [
  {
    expr: "happy",
    voice: "assets/voice/lulu_01.mp3?v=1",
    text: "Oh! Finally, a visitor! Hold on—before you step into Chapter 1, let me give you the backstage rundown on why this whole place is slightly unhinged.",
  },
  {
    expr: "proud",
    voice: "assets/voice/lulu_02.mp3?v=1",
    text: "This portfolio isn't some stiff resume—it's a stage! Originally, the plan was a grand medieval play for everyone to act in!",
  },
  {
    expr: "tease",
    voice: "assets/voice/lulu_03.mp3?v=1",
    text: "Heh~ Naturally, I claimed the crown as the magnificent Queen—zero heavy lifting, maximum drama! And Citra? Roadside tree number three. Watching her scramble around trying to make a tree look productive would've been priceless!",
  },
  {
    expr: "confused",
    voice: "assets/voice/lulu_04.mp3?v=1",
    text: "Then Rara wouldn't even get off the couch—just glared at the script, demanded her only line be snoring, and muttered some grumpy rant about why medieval knights keep falling asleep on their horses.",
  },
  {
    expr: "proud",
    voice: "assets/voice/lulu_05.mp3?v=1",
    text: "Until Gita walked in, gave the room one freezing look, and settled the entire mess in four words: 'Stop bickering. Ship everything.'",
  },
  {
    expr: "excited",
    voice: "assets/voice/lulu_06.mp3?v=1",
    text: "Naturally, 90% of the wild ideas came straight out of MY head—and zero percent of the actual work! That's why every chapter jumps into a wildly contrasting theme!",
  },
  {
    expr: "tease",
    voice: "assets/voice/lulu_07.mp3?v=1",
    text: "Wondering why Citra got stuck starring in EVERY chapter? Hehehe~ Someone had to actually finish the job, and watching her trip over half the set and STILL finish ahead of schedule is peak comedy!",
  },
  {
    expr: "excited",
    voice: "assets/voice/lulu_10.mp3?v=1",
    text: "So here's a tiny peek at Chapter 1! Our story opens on a famously chaotic detective who knocks over half her desk yet somehow cracks every cipher, builds wild systems, and clears impossible cases before her coffee cools.",
  },
  {
    expr: "tease",
    voice: "assets/voice/lulu_11.mp3?v=1",
    text: "At least, that's the rumor! Tonight, a mysterious client slides a sealed dossier across her desk—and let's just say, things are about to get very interesting for poor Citra~",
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
    voiceToggleBtn.textContent = soundEnabled ? "Sound: On" : "Sound: Off";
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

// =========================================================================
// CINEMATIC COVER -> CHAPTER 1 TRANSITION
//   1. Pre-mount Chapter 1 silently in router's live underlay (?standby=1)
//   2. Fade to pitch black & narrate the absurd "Once upon a time..." noir tale
//   3. Crisp silver-coin flip & catch SFX ringing in the dark!
//   4. Dark veil slowly dissolves directly into Chapter 1's live rainy detective office!
// =========================================================================
const CH1_INTRO_NARRATION = [
  "Once upon a time, in a rain-soaked city that took itself far too seriously…",
  "…there lived a notoriously reckless detective who knocked over half her own office, yet still cracked encrypted ciphers, built wild algorithms, and cleared impossible cases before her coffee even cooled.",
  "Then came the most terrifying fugitive since Jeff the Killer—whispered of in trembling alleys, feared by every syndicate and intelligence bureau on earth.",
  "His crime, after three exhaustive federal investigations? Absolutely nothing. Not a single jaywalk. Not even an overdue library book.",
  "Naturally, the High Council panicked—and placed the highest “Dead Only” bounty in recorded history on his head.",
  "Tonight, that very contract slides across the desk of Agent CTRA.",
];

function waitMsOrAdvance(ms) {
  return new Promise((resolve) => {
    if (introSkipRequested) {
      resolve();
      return;
    }
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      clearTimeout(tid);
      if (introAdvanceResolve === finish) introAdvanceResolve = null;
      resolve();
    };
    introAdvanceResolve = finish;
    const tid = setTimeout(finish, ms);
  });
}

function waitMsFixed(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Iconic silver-coin thumb flick "TING!" + spinning shimmer + palm/desk catch!
function playCinematicCoinSfx() {
  if (!soundEnabled) return;
  try {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    // 1. Thumb-flick launch "TING!" (crisp multi-harmonic silver coin ring)
    [
      { f: 2640, a: 0.11, d: 0.48 },
      { f: 4186, a: 0.068, d: 0.34 },
      { f: 6420, a: 0.032, d: 0.22 },
    ].forEach(({ f, a, d }) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(f, now);
      o.frequency.exponentialRampToValueAtTime(f * 1.016, now + 0.16);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(a, now + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, now + d);
      o.connect(g).connect(ctx.destination);
      o.start(now);
      o.stop(now + d + 0.04);
    });

    // 2. Subtle high-metallic spinning flutter in mid-air (0.14s -> 0.56s)
    const spin = ctx.createOscillator();
    const spinMod = ctx.createOscillator();
    const spinModG = ctx.createGain();
    const spinG = ctx.createGain();
    spin.type = "sine";
    spin.frequency.setValueAtTime(5180, now + 0.10);
    spinMod.type = "sine";
    spinMod.frequency.setValueAtTime(19, now + 0.10);
    spinModG.gain.setValueAtTime(0.012, now + 0.10);
    spinG.gain.setValueAtTime(0.0001, now + 0.10);
    spinG.gain.linearRampToValueAtTime(0.016, now + 0.20);
    spinG.gain.exponentialRampToValueAtTime(0.0001, now + 0.58);
    spinMod.connect(spinModG).connect(spinG.gain);
    spin.connect(spinG).connect(ctx.destination);
    spin.start(now + 0.10);
    spinMod.start(now + 0.10);
    spin.stop(now + 0.62);
    spinMod.stop(now + 0.62);

    // 3. Crisp metallic catch / settle clink at +0.62s!
    const tCatch = now + 0.62;
    [
      { f: 3120, a: 0.075, d: 0.22 },
      { f: 4920, a: 0.042, d: 0.15 },
    ].forEach(({ f, a, d }) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(f, tCatch);
      g.gain.setValueAtTime(0.0001, tCatch);
      g.gain.linearRampToValueAtTime(a, tCatch + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, tCatch + d);
      o.connect(g).connect(ctx.destination);
      o.start(tCatch);
      o.stop(tCatch + d + 0.03);
    });

    const thud = ctx.createOscillator();
    const thudG = ctx.createGain();
    thud.type = "triangle";
    thud.frequency.setValueAtTime(190, tCatch);
    thud.frequency.exponentialRampToValueAtTime(68, tCatch + 0.055);
    thudG.gain.setValueAtTime(0.0001, tCatch);
    thudG.gain.linearRampToValueAtTime(0.085, tCatch + 0.004);
    thudG.gain.exponentialRampToValueAtTime(0.0001, tCatch + 0.065);
    thud.connect(thudG).connect(ctx.destination);
    thud.start(tCatch);
    thud.stop(tCatch + 0.075);
  } catch (_) {}
}

async function enterChapter1() {
  if (isEnteringCh1) return;
  isEnteringCh1 = true;
  introSkipRequested = false;
  if (window.parent && window.parent !== window) {
    window.parent.postMessage({ type: "PORTFOLIO_SCENE_MOOD", mood: "blackout" }, "*");
  }
  clearStageTimers();
  playVnClickSfx();
  stopLuluVoice();

  // Pre-warm audio context inside user gesture so silver coin SFX always rings cleanly!
  ensureAudioCtx();
  handsLoopActive = false;

  const hasRouter = Boolean(window.parent && window.parent !== window);

  if (!ch1IntroStage || !ch1IntroVeil) {
    if (hasRouter) {
      window.parent.postMessage({ type: "PORTFOLIO_NAV", chapter: 1, instant: true }, "*");
    } else {
      window.location.href = "../ch1-detective/index.html";
    }
    return;
  }

  // Stage 1: Unhurried 60fps fade to pure pitch black BEFORE mounting heavy Ch1 underlay!
  ch1IntroStage.hidden = false;
  ch1IntroVeil.style.transition = "none";
  ch1IntroVeil.style.opacity = "0";
  void ch1IntroVeil.offsetWidth;
  ch1IntroVeil.style.transition = "opacity 1.65s cubic-bezier(0.25, 0.1, 0.25, 1)";
  ch1IntroVeil.style.opacity = "1";

  await waitMsFixed(1750);

  // Now that the screen is 100% black, silently stage Chapter 1 in standby mode (paused 0% GPU!)
  if (hasRouter) {
    window.parent.postMessage({ type: "PORTFOLIO_STAGE_UNDERLAY", chapter: 1 }, "*");
  }

  // Make Cover document transparent behind #ch1IntroVeil (100% solid black)
  // so the final veil fade directly reveals Chapter 1's live rainy office with ZERO reload flash!
  document.documentElement.classList.add("in-ch1-reveal");
  document.body.classList.add("in-ch1-reveal");

  await waitMsFixed(900);

  // Stage 2: Unhurried Absurd Noir Fairy-Tale Narration ("Once upon a time...")
  if (ch1IntroEyebrow) ch1IntroEyebrow.classList.add("is-visible");
  if (ch1IntroHint) ch1IntroHint.classList.add("is-visible");
  if (ch1IntroSkip) ch1IntroSkip.classList.add("is-visible");

  await waitMsOrAdvance(1050);

  for (let i = 0; i < CH1_INTRO_NARRATION.length; i++) {
    if (introSkipRequested) break;
    const text = CH1_INTRO_NARRATION[i];
    if (ch1IntroLine) {
      ch1IntroLine.classList.remove("is-visible", "is-exiting");
      ch1IntroLine.textContent = text;
      void ch1IntroLine.offsetWidth;
      ch1IntroLine.classList.add("is-visible");
    }

    // Relaxed, cinematic reading pace (4.8s - 7.4s per line; click/Enter can still advance early)
    const readMs = Math.min(7400, Math.max(4800, 2900 + text.length * 36));
    await waitMsOrAdvance(readMs);
    if (introSkipRequested) break;

    if (ch1IntroLine) {
      ch1IntroLine.classList.remove("is-visible");
      ch1IntroLine.classList.add("is-exiting");
    }
    await waitMsFixed(1050);
  }

  // Clear narration chrome cleanly into pitch dark
  if (ch1IntroLine) {
    ch1IntroLine.classList.remove("is-visible");
    ch1IntroLine.classList.add("is-exiting");
  }
  if (ch1IntroEyebrow) ch1IntroEyebrow.classList.remove("is-visible");
  if (ch1IntroHint) ch1IntroHint.classList.remove("is-visible");
  if (ch1IntroSkip) ch1IntroSkip.classList.remove("is-visible");

  await waitMsFixed(1250);

  // Stage 3: Iconic Silver Coin Flip & Catch ringing in the dark!
  playCinematicCoinSfx();
  await waitMsFixed(1380);

  // Stage 4: Slow atmospheric 3.2s dark veil dissolve directly into live Chapter 1 + rain audio swell!
  const revealDurationMs = 3200;
  ch1IntroVeil.style.transition = `opacity ${revealDurationMs}ms cubic-bezier(0.22, 0.72, 0.32, 1)`;
  ch1IntroVeil.style.opacity = "0";

  if (hasRouter) {
    const t0 = performance.now();
    await new Promise((resolve) => {
      function tick(now) {
        const p = Math.min(1, (now - t0) / revealDurationMs);
        window.parent.postMessage(
          { type: "PORTFOLIO_UNDERLAY_AUDIO", level: p, soundOn: soundEnabled },
          "*"
        );
        if (p < 1) requestAnimationFrame(tick);
        else resolve();
      }
      requestAnimationFrame(tick);
    });
    window.parent.postMessage({ type: "PORTFOLIO_PROMOTE_UNDERLAY", chapter: 1 }, "*");
  } else {
    await waitMsFixed(revealDurationMs);
    window.location.href = "../ch1-detective/index.html";
  }
}

if (ch1IntroStage) {
  ch1IntroStage.addEventListener("click", (e) => {
    if (e.target && e.target.closest("#ch1IntroSkip")) return;
    if (introAdvanceResolve) introAdvanceResolve();
  });
}
if (ch1IntroSkip) {
  ch1IntroSkip.addEventListener("click", (e) => {
    e.stopPropagation();
    introSkipRequested = true;
    if (introAdvanceResolve) introAdvanceResolve();
  });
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
// RECRUITER QUICK VIEW MODAL (Cover Page 1 Direct CV Overlay)
// =========================================================================
function openQuickCvModal() {
  if (!quickCvModal || quickCvOpen || isEnteringCh1) return;
  if (quickCvCloseTimer) {
    clearTimeout(quickCvCloseTimer);
    quickCvCloseTimer = null;
  }
  quickCvOpen = true;
  playVnClickSfx();
  quickCvModal.hidden = false;
  if (quickCvBody) quickCvBody.scrollTop = 0;
  void quickCvModal.offsetWidth;
  quickCvModal.classList.add("is-open");
  if (quickCvCloseBtn) quickCvCloseBtn.focus({ preventScroll: true });
}

function closeQuickCvModal(silent = false) {
  if (!quickCvModal || !quickCvOpen) return;
  quickCvOpen = false;
  if (!silent) playVnClickSfx();
  quickCvModal.classList.remove("is-open");
  quickCvCloseTimer = setTimeout(() => {
    quickCvCloseTimer = null;
    if (!quickCvOpen && quickCvModal) quickCvModal.hidden = true;
  }, 270);
}

if (quickCvBtn) {
  quickCvBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openQuickCvModal();
  });
}

if (quickCvCloseBtn) {
  quickCvCloseBtn.addEventListener("click", () => closeQuickCvModal());
}

if (quickCvCloseFootBtn) {
  quickCvCloseFootBtn.addEventListener("click", () => closeQuickCvModal());
}

if (quickCvStoryBtn) {
  quickCvStoryBtn.addEventListener("click", () => {
    closeQuickCvModal(true);
    playVnClickSfx();
    goToPage(1);
  });
}

if (quickCvModal) {
  quickCvModal.addEventListener("click", (e) => {
    if (e.target === quickCvModal) closeQuickCvModal();
  });
}

if (quickCvCopyEmailBtn) {
  let copyResetTimer = null;
  quickCvCopyEmailBtn.addEventListener("click", () => {
    const email = "mochamadrizkyka@gmail.com";
    playVnClickSfx();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).catch(() => {});
    } else {
      try {
        const ta = document.createElement("textarea");
        ta.value = email;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      } catch (_) {}
    }
    quickCvCopyEmailBtn.textContent = "COPIED ✓";
    quickCvCopyEmailBtn.classList.add("is-copied");
    if (copyResetTimer) clearTimeout(copyResetTimer);
    copyResetTimer = setTimeout(() => {
      quickCvCopyEmailBtn.textContent = "COPY EMAIL";
      quickCvCopyEmailBtn.classList.remove("is-copied");
    }, 2200);
  });
}

// Capture-phase Escape closes Quick CV without triggering parent Vita navbar toggle
window.addEventListener(
  "keydown",
  (e) => {
    if (!quickCvOpen) return;
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopImmediatePropagation();
      closeQuickCvModal();
    }
  },
  true
);

// =========================================================================
// FIXED 1-STEP CROSSFADE TRANSITION (Page 1 <-> Page 2)
// =========================================================================
function goToPage(pageIdx) {
  const next = pageIdx === 1 ? 1 : 0;
  if (next === currentPage || isEnteringCh1) return;
  if (quickCvOpen) closeQuickCvModal(true);
  currentPage = next;
  scrollLockedUntil = performance.now() + 920;

  if (pageOne) pageOne.classList.toggle("is-active", currentPage === 0);
  if (pageTwo) pageTwo.classList.toggle("is-active", currentPage === 1);

  if (currentPage === 1) {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: "PORTFOLIO_SCENE_MOOD", mood: "prologue" }, "*");
    }
    startPrologueSequence();
  } else {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: "PORTFOLIO_SCENE_MOOD", mood: "" }, "*");
    }
    stopLuluVoice();
    resetPrologueStage();
    resumeHandsLoop();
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

// One-way fixed wheel step: once descended to Page 2 (Prologue), never scroll back up!
window.addEventListener(
  "wheel",
  (e) => {
    if (quickCvOpen) return;
    e.preventDefault();
    const now = performance.now();
    if (now < scrollLockedUntil) return;
    if (e.deltaY > 14 && currentPage === 0) goToPage(1);
  },
  { passive: false }
);

// One-way touch swipe: only Page 1 -> Page 2
let touchStartY = 0;
window.addEventListener("touchstart", (e) => {
  if (quickCvOpen) return;
  if (e.touches.length === 1) touchStartY = e.touches[0].clientY;
}, { passive: true });
window.addEventListener("touchend", (e) => {
  if (quickCvOpen) return;
  if (e.changedTouches.length !== 1) return;
  const dy = touchStartY - e.changedTouches[0].clientY;
  if (dy > 40 && currentPage === 0) goToPage(1);
}, { passive: true });

let devMode = false;
let ctrlShiftArmed = false;

function setDevMode(on, fromParent = false) {
  devMode = Boolean(on);
  document.body.classList.toggle("dev-mode-active", devMode);
  if (!fromParent && window.parent && window.parent !== window) {
    window.parent.postMessage({ type: "PORTFOLIO_DEV_MODE", active: devMode }, "*");
  }
}

window.addEventListener("message", (e) => {
  if (!e.data || typeof e.data !== "object") return;
  if (e.data.type === "PORTFOLIO_DEV_MODE") {
    setDevMode(Boolean(e.data.active), true);
  } else if (e.data.type === "PORTFOLIO_SET_SOUND") {
    soundEnabled = Boolean(e.data.enabled);
    syncSoundToggleUI();
    if (!soundEnabled) {
      stopLuluVoice();
      if (sfxCtx && sfxCtx.state === "running") sfxCtx.suspend().catch(() => {});
    } else if (!isPaused) {
      if (sfxCtx && sfxCtx.state === "suspended") sfxCtx.resume().catch(() => {});
      if (currentPage === 1 && prologueReady && vnIdx >= 0 && LULU_VN_SCRIPT[vnIdx]) {
        playLuluVoice(LULU_VN_SCRIPT[vnIdx].voice);
      }
    }
  } else if (e.data.type === "PORTFOLIO_DEV_ACTION") {
    if (e.data.action === "ch0_cover") {
      if (quickCvOpen) return;

  if (isEnteringCh1) {
        window.location.reload();
      } else {
        goToPage(0);
      }
    } else if (e.data.action === "ch0_skip") {
      enterChapter1();
    }
  } else if (e.data.type === "PORTFOLIO_PAUSE") {
    isPaused = Boolean(e.data.paused);
    if (isPaused) {
      if (currentVoiceAudio && !currentVoiceAudio.paused) {
        try { currentVoiceAudio.pause(); voicePausedByNav = true; } catch (_) {}
      }
      if (sfxCtx && sfxCtx.state === "running") {
        sfxCtx.suspend().catch(() => {});
      }
    } else {
      lastFrameTime = performance.now();
      if (sfxCtx && sfxCtx.state === "suspended" && soundEnabled) {
        sfxCtx.resume().catch(() => {});
      }
      if (voicePausedByNav && currentVoiceAudio && soundEnabled) {
        voicePausedByNav = false;
        currentVoiceAudio.play().catch(() => {});
      } else {
        voicePausedByNav = false;
      }
    }
  }
});

window.addEventListener("keydown", (e) => {
  if ((e.ctrlKey && e.key === "Shift") || (e.shiftKey && e.key === "Control")) {
    if (!e.repeat && !ctrlShiftArmed) {
      ctrlShiftArmed = true;
      setDevMode(!devMode);
    }
    return;
  }

  if (quickCvOpen) return;

  if (isEnteringCh1) {
    if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") {
      e.preventDefault();
      if (introAdvanceResolve) introAdvanceResolve();
    }
    return;
  }

  if (currentPage === 0) {
    if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      playVnClickSfx();
      goToPage(1);
    }
  } else {
    if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") {
      e.preventDefault();
      advanceVnDialogue();
    }
  }
});

window.addEventListener("keyup", (e) => {
  if (e.key === "Control" || e.key === "Shift") ctrlShiftArmed = false;
});

// =========================================================================
// PAGE 1 COLOPHON: LIVE VISITOR COUNTER (Abacus) + VERSION TAG
// =========================================================================
function formatVisitorCount(n) {
  const num = Number(n);
  if (!Number.isFinite(num) || num < 0) return "0001";
  const intVal = Math.floor(num);
  return intVal < 1000 ? String(intVal).padStart(4, "0") : intVal.toLocaleString("en-US");
}

function initCoverColophon() {
  const VISITOR_NS = "japiahh-ritrovare-la-vita";
  const VISITOR_KEY = "visitors";
  const PORTFOLIO_VERSION = "v1.0.0";
  const SESSION_KEY = "ritrovare_visit_counted_v1";
  const CACHE_KEY = "ritrovare_visit_cache_v1";

  const countEl = document.getElementById("coverVisitorCount");
  const versionEl = document.getElementById("coverVersionTag");
  if (versionEl) versionEl.textContent = PORTFOLIO_VERSION;
  if (!countEl) return;

  let cached = null;
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (raw !== null) {
      const parsed = Number(raw);
      if (Number.isFinite(parsed) && parsed > 0) {
        cached = Math.floor(parsed);
        countEl.textContent = formatVisitorCount(cached);
      }
    }
  } catch (_) {}

  const isLocal =
    /^(localhost|127\.0\.0\.1|0\.0\.0\.0)$/.test(window.location.hostname) ||
    window.location.protocol === "file:";

  let alreadyCounted = false;
  try {
    alreadyCounted = sessionStorage.getItem(SESSION_KEY) === "1";
  } catch (_) {}

  const shouldHit = !isLocal && !alreadyCounted;
  const endpoint = shouldHit
    ? `https://abacus.jasoncameron.dev/hit/${VISITOR_NS}/${VISITOR_KEY}`
    : `https://abacus.jasoncameron.dev/get/${VISITOR_NS}/${VISITOR_KEY}`;

  fetch(endpoint, { method: "GET", mode: "cors", cache: "no-store" })
    .then((res) => {
      if (res.status === 404) {
        countEl.textContent = formatVisitorCount(cached || 1);
        return null;
      }
      if (!res.ok) throw new Error("counter unavailable");
      return res.json();
    })
    .then((data) => {
      if (!data || !Number.isFinite(Number(data.value))) return;
      const val = Math.floor(Number(data.value));
      countEl.textContent = formatVisitorCount(val);
      try {
        localStorage.setItem(CACHE_KEY, String(val));
        if (shouldHit) sessionStorage.setItem(SESSION_KEY, "1");
      } catch (_) {}
    })
    .catch(() => {
      let fallback = cached;
      if (!fallback) {
        fallback = 1;
        try {
          if (!alreadyCounted) {
            localStorage.setItem(CACHE_KEY, String(fallback));
            sessionStorage.setItem(SESSION_KEY, "1");
          }
        } catch (_) {}
      }
      countEl.textContent = formatVisitorCount(fallback);
    });
}

initCoverColophon();
