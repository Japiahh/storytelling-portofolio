// =========================================================================
// CHAPTER 01 — AGENT CTRA (Detective · Bounty Hunter · Fixer)
// Smooth 60fps Anime Layered-Rig Engine + Spring/Jiggle Physics +
// 3-Part Story Flow:
//   Part 1: PRA-MULAI (Playful / Goofy CTRA beats)
//   Part 2: DOKUMEN   (Tactile CV / Bounty Contract inspection)
//   Part 3: TWIST     (Handover -> Realization -> Smooth Non-Startling Shot
//                      -> Blackout Philosophy -> 2-Stage Scroll into Bab 2)
// =========================================================================

// Monumental Porter Robinson "Nurture"-style philosophical lines for post-shot pure blackout
const PHILOSOPHY_LINES = [
  { text: "I am him,...", cls: "" },
  { text: "He is me.", cls: "" },
  { text: "We are still different.", cls: "accent-final" },
];

// Part 1 Goofy / Playful Beats before handing over the dossier
const PRA_BEATS = [
  {
    id: "slouch",
    hud: "01 // OFF THE CLOCK",
    speaker: "CTRA",
    line: "“Three hours of rain and zero cases? I'm literally bouncing off the walls—heads I reorganize the evidence cabinet by color, tails I break my own coin-flip record.”",
    pose: "slouch",
    impulse: { bodyY: 8, hairX: -14, coin: 1.0 },
  },
  {
    id: "startled",
    hud: "02 // WAIT—A CLIENT?!",
    speaker: "CTRA",
    line: "“WHOA—ack, my elbow! Okay, totally fine, that lamp was already crooked! Ahem—welcome! You caught me right in the middle of very serious detective work!”",
    pose: "startled",
    impulse: { bodyY: -24, hairX: 28, coat: 22 },
  },
  {
    id: "smug",
    hud: "03 // AGENT CTRA",
    speaker: "CTRA",
    line: "“Code name CTRA—detective, bounty hunter, fixer. Might look chaotic, sure, but hand me a messy problem and I'll clear it twice as fast as anyone else.”",
    pose: "smug",
    impulse: { bodyY: -10, hairX: -12, coat: 10 },
  },
  {
    id: "invite",
    hud: "04 // THE CONTRACT",
    speaker: "CTRA",
    line: "“Go on, slide the dossier over. Let's see what kind of trouble you dragged in from the rain.”",
    pose: "wait",
    impulse: { bodyY: 6, hairX: 8, coat: 6 },
  },
];

// =========================================================================
// HIGH-RES SMOOTH ANIME LAYERED ASSETS (Chroma-Keyed & Despilled!)
// =========================================================================
const CH1_ASSET_PATHS = {
  bgOffice:    "assets/bg_noir_office.png?v=3",
  fgDesk:      "assets/fg_desk.png?v=3",
  rigCoin:     "assets/rig_coin.png?v=8",
  slouch:      "assets/ctra_pose1_slouch.png?v=8",
  startled:    "assets/ctra_pose2_startled.png?v=3",
  smug:        "assets/ctra_pose3_smug.png?v=3",
  wait:        "assets/ctra_pose3_smug.png?v=3",
  handover:    "assets/ctra_pose3_smug.png?v=3",
  reading:     "assets/ctra_pose4_reading.png?v=3",
  realization: "assets/ctra_pose5_realization.png?v=3",
  aim:         "assets/ctra_pose6_aim.png?v=3",
  fired:       "assets/ctra_pose6_aim.png?v=3",
};

const ch1Imgs = {};
let ch1AssetsReady = false;
let bgBlurredCache = null;

function buildBlurredBgCache(img) {
  if (!img || !img.naturalWidth) return;
  // Pre-bake the soft shallow depth-of-field blur ONCE (instead of per-frame CPU blur!) for locked 60fps!
  const cw = Math.min(1280, img.naturalWidth);
  const ch = Math.round((img.naturalHeight / img.naturalWidth) * cw);
  const c = document.createElement("canvas");
  c.width = cw;
  c.height = ch;
  const g = c.getContext("2d");
  g.filter = "blur(2.2px)";
  g.drawImage(img, 0, 0, cw, ch);
  g.filter = "none";
  bgBlurredCache = c;
}

function loadCh1Assets() {
  const uniqueUrls = [...new Set(Object.values(CH1_ASSET_PATHS))];
  const imgByUrl = {};
  let loaded = 0;
  uniqueUrls.forEach((url) => {
    const img = new Image();
    img.onload = () => {
      if (url === CH1_ASSET_PATHS.bgOffice) buildBlurredBgCache(img);
      loaded += 1;
      if (loaded === uniqueUrls.length) ch1AssetsReady = true;
    };
    img.onerror = () => {
      loaded += 1;
      if (loaded === uniqueUrls.length) ch1AssetsReady = true;
    };
    img.src = url;
    imgByUrl[url] = img;
  });
  Object.keys(CH1_ASSET_PATHS).forEach((k) => {
    ch1Imgs[k] = imgByUrl[CH1_ASSET_PATHS[k]];
  });
}

// Smooth cross-blend state between CTRA anime poses (zero jarring instant jumps!)
let prevPoseKey = "slouch";
let activePoseKey = "slouch";
let poseBlend = 1.0;

function setActivePose(nextKey) {
  if (nextKey === activePoseKey) return;
  prevPoseKey = activePoseKey;
  activePoseKey = nextKey;
  poseBlend = 0.0;
}

// =========================================================================
// SPRING-DAMPER JIGGLE PHYSICS (Smooth 60fps Live2D-lite motion)
// =========================================================================
class Spring1D {
  constructor(value = 0, stiffness = 135, damping = 12) {
    this.value = value;
    this.target = value;
    this.vel = 0;
    this.stiffness = stiffness;
    this.damping = damping;
  }
  impulse(v) {
    this.vel += v;
  }
  update(dt) {
    const force = (this.target - this.value) * this.stiffness;
    const damp = -this.vel * this.damping;
    this.vel += (force + damp) * dt;
    this.value += this.vel * dt;
    return this.value;
  }
}

// =========================================================================
// DOM REFS
// =========================================================================
const canvas = document.getElementById("ch1Canvas");
// 3 separated offscreen 2D layer buffers so ONLY Background + Desk receive WebGL Fisheye,
// while CTRA renders 100% crisp & un-warped right between them!
const bgBuf = document.createElement("canvas");
const bgCtx = bgBuf.getContext("2d");
const charBuf = document.createElement("canvas");
const charCtx = charBuf.getContext("2d");
const deskBuf = document.createElement("canvas");
const deskCtx = deskBuf.getContext("2d");
let ctx = bgCtx; // active drawing context helper

// Real-time 60fps WebGL 3-Pass Fisheye Compositor (Background [Fisheye] -> CTRA [Pure Crisp] -> Desk [Fisheye])
let gl = null;
let glProg = null;
let glTex = null;
let glLocs = null;
let ctx2dFallback = null;

function initFisheyeWebGL() {
  gl = canvas.getContext("webgl", { alpha: false, antialias: true, preserveDrawingBuffer: true }) ||
       canvas.getContext("experimental-webgl", { alpha: false, antialias: true, preserveDrawingBuffer: true });
  if (!gl) {
    ctx2dFallback = canvas.getContext("2d");
    return;
  }

  const vsSrc = `
    attribute vec2 a_pos;
    varying vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      v_uv.y = 1.0 - v_uv.y;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const fsSrc = `
    precision mediump float;
    uniform sampler2D u_tex;
    uniform float u_aspect;
    uniform float u_fisheye;
    uniform float u_caAmount;
    uniform float u_vigAmount;
    uniform vec2 u_center;
    varying vec2 v_uv;

    vec2 barrelUV(vec2 uv, float k) {
      if (k <= 0.0001) return uv;
      vec2 d = uv - u_center;
      vec2 da = vec2(d.x * u_aspect, d.y);
      float r2 = dot(da, da);
      float maxDx = max(u_center.x, 1.0 - u_center.x) * u_aspect;
      float maxDy = max(u_center.y, 1.0 - u_center.y);
      float r2Max = maxDx * maxDx + maxDy * maxDy;
      float zoomComp = 1.0 / (1.0 + k * r2Max);
      return u_center + d * (1.0 + k * r2) * zoomComp;
    }

    void main() {
      vec2 d = v_uv - u_center;
      vec2 da = vec2(d.x * u_aspect, d.y);
      float r2 = dot(da, da);

      vec2 uvG = barrelUV(v_uv, u_fisheye);
      if (uvG.x < 0.0 || uvG.x > 1.0 || uvG.y < 0.0 || uvG.y > 1.0) {
        gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
        return;
      }

      vec4 base = texture2D(u_tex, uvG);
      vec3 col = base.rgb;

      if (u_caAmount > 0.0001 && u_fisheye > 0.001) {
        float ca = r2 * u_fisheye * u_caAmount;
        vec2 uvR = clamp(barrelUV(v_uv, u_fisheye + ca * 4.8), 0.001, 0.999);
        vec2 uvB = clamp(barrelUV(v_uv, max(0.0, u_fisheye - ca * 4.8)), 0.001, 0.999);
        col.r = texture2D(u_tex, uvR).r;
        col.b = texture2D(u_tex, uvB).b;
      }

      if (u_vigAmount > 0.0001) {
        float vig = 1.0 - smoothstep(0.24, 1.30, r2) * u_vigAmount;
        col *= vig;
      }

      gl_FragColor = vec4(col, base.a);
    }
  `;

  function compile(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  }

  const vs = compile(gl.VERTEX_SHADER, vsSrc);
  const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
  glProg = gl.createProgram();
  gl.attachShader(glProg, vs);
  gl.attachShader(glProg, fs);
  gl.linkProgram(glProg);
  gl.useProgram(glProg);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(glProg, "a_pos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  glTex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, glTex);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  glLocs = {
    aspect: gl.getUniformLocation(glProg, "u_aspect"),
    fisheye: gl.getUniformLocation(glProg, "u_fisheye"),
    caAmount: gl.getUniformLocation(glProg, "u_caAmount"),
    vigAmount: gl.getUniformLocation(glProg, "u_vigAmount"),
    center: gl.getUniformLocation(glProg, "u_center"),
  };
}

function drawWebGLLayer(srcCanvas, fisheye, caAmount, vigAmount, centerX, centerY) {
  gl.bindTexture(gl.TEXTURE_2D, glTex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, srcCanvas);
  gl.uniform1f(glLocs.aspect, canvas.width / Math.max(1, canvas.height));
  gl.uniform1f(glLocs.fisheye, fisheye);
  gl.uniform1f(glLocs.caAmount, caAmount);
  gl.uniform1f(glLocs.vigAmount, vigAmount);
  gl.uniform2f(glLocs.center, centerX, centerY);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}

function presentCompositedFrame(fisheyeStrength, centerX, centerY) {
  if (gl && glProg && glTex) {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0.03, 0.02, 0.02, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(glProg);

    const isPortrait = canvas.width < canvas.height;
    const effFisheye = isPortrait ? fisheyeStrength * 0.65 : fisheyeStrength;

    // Pass 1: Background Noir Office -> FULL Dramatic Fisheye + Optical Edge CA + Corner Vignette
    drawWebGLLayer(bgBuf, effFisheye, 0.012, 0.36 + effFisheye * 0.22, centerX, centerY);
    // Pass 2: Agent CTRA -> 0.0 Fisheye (100% Pure, Crisp, Un-Warped Anime Proportions!)
    drawWebGLLayer(charBuf, 0.0, 0.0, 0.0, centerX, centerY);
    // Pass 3: Foreground Mahogany Desk -> FULL Matching Fisheye Curvature wrapping in front of CTRA!
    drawWebGLLayer(deskBuf, effFisheye, 0.0, 0.24 + effFisheye * 0.16, centerX, centerY);
  } else if (ctx2dFallback) {
    ctx2dFallback.clearRect(0, 0, canvas.width, canvas.height);
    ctx2dFallback.drawImage(bgBuf, 0, 0, canvas.width, canvas.height);
    ctx2dFallback.drawImage(charBuf, 0, 0, canvas.width, canvas.height);
    ctx2dFallback.drawImage(deskBuf, 0, 0, canvas.width, canvas.height);
  }
}

const ch1Hud = document.querySelector(".ch1-hud");

const phaseLabel = document.getElementById("phaseLabel");
const devBadge = document.getElementById("devBadge");
const devInfo = document.getElementById("devInfo");
const jumpPart1Btn = document.getElementById("jumpPart1Btn");
const jumpPart2Btn = document.getElementById("jumpPart2Btn");
const jumpPart3Btn = document.getElementById("jumpPart3Btn");
const jumpBlackoutBtn = document.getElementById("jumpBlackoutBtn");
const soundBtn = document.getElementById("soundBtn");

const praCaptionWrap = document.getElementById("praCaptionWrap");
const praSpeaker = document.getElementById("praSpeaker");
const praLine = document.getElementById("praLine");
const praHint = document.getElementById("praHint");

const dossierLayer = document.getElementById("dossierLayer");
const dossierFolder = document.getElementById("dossierFolder");
const dossierScroll = document.getElementById("dossierScroll");
const dossierTabs = Array.from(document.querySelectorAll(".dossier-tab"));
const dossierPages = [
  document.getElementById("dossierPage0"),
  document.getElementById("dossierPage1"),
  document.getElementById("dossierPage2"),
];
const handoverBtn = document.getElementById("handoverBtn");
const stampTargetBox = document.getElementById("stampTargetBox");
const downloadCvBtn = document.getElementById("downloadCvBtn");
const copyEmailBtn = document.getElementById("copyEmailBtn");
const copyEmailTitle = document.getElementById("copyEmailTitle");
const copyEmailSub = document.getElementById("copyEmailSub");

const twistCaption = document.getElementById("twistCaption");
const shotFlash = document.getElementById("shotFlash");

const blackoutStage = document.getElementById("blackoutStage");
const blackoutVeil = document.getElementById("blackoutVeil");
const philosophyWrap = document.getElementById("philosophyWrap");
const philosophyLinesEl = document.getElementById("philosophyLines");
const scrollDownCue = document.getElementById("scrollDownCue");
const scrollDebugPill = document.getElementById("scrollDebugPill");

// =========================================================================
// STATE MACHINE: "pra" | "dossier" | "twist" | "blackout"
// =========================================================================
let phase = "pra";
let praBeatIdx = 0;
let twistStage = "idle"; // "handover" | "reading" | "realization" | "aim" | "fired"
// Progressive typewriter state (locks advancing in normal user mode until typing completes!)
let isPraTyping = false;
let praTypeTimer = null;
let praTypeRunId = 0;
let twistTypeTimer = null;
let stampInProgress = false;
let twistTimers = [];
let devMode = false;

// Smooth 2-stage post-blackout scroll state (0.0 -> 1.0)
// 0.00..0.50: black fades very slowly; at 0.50 train audio fades in; 0.50..1.00: Bab 2 emerges clearly!
let blackoutScrollTarget = 0;
let blackoutScroll = 0;
let blackoutReadyToScroll = false;
let ch2NavTriggered = false;

// Mouse parallax & gaze tracking
const mouse = { nx: 0, ny: 0, sx: 0, sy: 0 };

// Spring-jiggle rig channels for CTRA
const springs = {
  bodyY: new Spring1D(0, 120, 11),
  bodyLean: new Spring1D(0, 95, 10),
  headTilt: new Spring1D(0, 110, 10),
  hairSway: new Spring1D(0, 88, 6.2),   // Lower damping = silky anime hair jiggle!
  hairBounce: new Spring1D(0, 115, 7.2),
  coatFlutter: new Spring1D(0, 105, 8.2),
  armRaise: new Spring1D(0, 75, 11),    // Smooth telegraphed gun aim (0 -> 1)
  recoil: new Spring1D(0, 140, 10),
  lampDim: new Spring1D(1, 55, 10),     // 1 = warm office, 0.42 = stark noir realization
  camZoom: new Spring1D(1, 48, 10),     // Gentle cinematic push-in during realization/aim
  fisheye: new Spring1D(0.40, 42, 10),  // Dramatic character-centered fisheye barrel strength!
};

// Floating Golden Dust Motes (rain streaks removed for crisp locked 60fps!)
const dustMotes = Array.from({ length: 28 }, () => ({
  x: Math.random(),
  y: Math.random(),
  r: 1.2 + Math.random() * 2.4,
  vx: (Math.random() - 0.5) * 0.015,
  vy: -0.008 - Math.random() * 0.014,
  phase: Math.random() * Math.PI * 2,
}));

// =========================================================================
// CHAPTER 1 PROCEDURAL AUDIO ENGINE
//   - Default ON (auto-resumes on first gesture)
//   - Warm Noir Rain & Office Ambient
//   - Paper Slide / Flip / Goofy Bounce SFX
//   - Smooth Non-Startling Cinematic Gunshot (NOT silenced, NOT loud/harsh!)
//     + Soft Brass Shell Clink
//   - Scroll-Driven Train Audio (starts gently right at 50% blackout scroll!)
// =========================================================================
const URL_PARAMS = new URLSearchParams(window.location.search);
let isStandby = URL_PARAMS.get("standby") === "1";
let standbyVol = isStandby ? 0.0 : 1.0;
let loopRunning = !isStandby;
let standbySingleFrameRendered = false;
if (isStandby) {
  document.body.classList.add("is-standby");
}

let audioOn = true;
try {
  if (localStorage.getItem("portfolio_sound_pref") === "off") audioOn = false;
} catch (_) {}
let actx = null;
let masterGain = null;
let officeGain = null;
let ch1Bgm = null;
let whiteBuf = null;
let pinkBuf = null;

function buildNoiseBuffers(ctxAudio) {
  const lenW = ctxAudio.sampleRate * 2;
  const wb = ctxAudio.createBuffer(1, lenW, ctxAudio.sampleRate);
  const wd = wb.getChannelData(0);
  for (let i = 0; i < lenW; i++) wd[i] = Math.random() * 2 - 1;

  const lenP = ctxAudio.sampleRate * 4;
  const pb = ctxAudio.createBuffer(1, lenP, ctxAudio.sampleRate);
  const pd = pb.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < lenP; i++) {
    const w = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + w * 0.0555179;
    b1 = 0.99332 * b1 + w * 0.0750759;
    b2 = 0.96900 * b2 + w * 0.1538520;
    b3 = 0.86650 * b3 + w * 0.3104856;
    b4 = 0.55000 * b4 + w * 0.5329522;
    b5 = -0.7616 * b5 - w * 0.0168980;
    pd[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.08;
    b6 = w * 0.115926;
  }
  return { wb, pb };
}

function startAudioEngine() {
  if (actx) {
    if (actx.state === "suspended") actx.resume().catch(() => {});
    return;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  actx = new AC();

  const comp = actx.createDynamicsCompressor();
  comp.threshold.value = -12;
  comp.knee.value = 20;
  comp.ratio.value = 4;
  comp.connect(actx.destination);

  masterGain = actx.createGain();
  const initMaster = isStandby ? Math.max(0.0001, standbyVol * 1.15) : 0.0001;
  masterGain.gain.setValueAtTime(initMaster, actx.currentTime);
  if (!isStandby) {
    masterGain.gain.linearRampToValueAtTime(1.15, actx.currentTime + 0.4);
  }
  masterGain.connect(comp);

  const bufs = buildNoiseBuffers(actx);
  whiteBuf = bufs.wb;
  pinkBuf = bufs.pb;

  // --- Noir Office Ambient (Warm Rain on Glass + Cozy Room Hum) ---
  officeGain = actx.createGain();
  officeGain.gain.value = phase === "blackout" ? 0.0 : 1.0;
  officeGain.connect(masterGain);

  const rainSrc = actx.createBufferSource();
  rainSrc.buffer = pinkBuf;
  rainSrc.loop = true;
  const rainFilt = actx.createBiquadFilter();
  rainFilt.type = "bandpass";
  rainFilt.frequency.value = 1150;
  rainFilt.Q.value = 0.6;
  const rainLevel = actx.createGain();
  rainLevel.gain.value = 0.24;
  rainSrc.connect(rainFilt).connect(rainLevel).connect(officeGain);
  rainSrc.start();

  // Warm low office lamp/city hum
  [60, 120].forEach((hz, idx) => {
    const o = actx.createOscillator();
    const lp = actx.createBiquadFilter();
    const g = actx.createGain();
    o.type = "sine";
    o.frequency.value = hz;
    lp.type = "lowpass";
    lp.frequency.value = 180;
    g.gain.value = idx === 0 ? 0.05 : 0.018;
    o.connect(lp).connect(g).connect(officeGain);
    o.start();
  });

  // --- Generative Warm Smoky Noir Jazz BGM (100% Web Audio API · Zero Copyright) ---
  if (window.PORTFOLIO_GEN_BGM && window.PORTFOLIO_GEN_BGM.createCh1NoirJazzBGM) {
    ch1Bgm = window.PORTFOLIO_GEN_BGM.createCh1NoirJazzBGM(actx, officeGain);
    if (ch1Bgm) {
      ch1Bgm.setMood(
        phase === "blackout" || twistStage === "fired"
          ? "silent"
          : phase === "twist"
            ? "tension"
            : phase === "dossier"
              ? "dossier"
              : "noir"
      );
    }
  }
}

function stopAudioEngine() {
  if (ch1Bgm) {
    try { ch1Bgm.stop(); } catch (_) {}
    ch1Bgm = null;
  }
  if (actx) {
    try { actx.close(); } catch (_) {}
  }
  actx = null;
  masterGain = null;
  officeGain = null;
}

function playCoinFlickSfx() {
  if (!audioOn || !actx || !masterGain) return;
  const now = actx.currentTime;
  // Crisp delicate anime silver-coin thumb flick "ting!" (dual harmonic metallic ring)
  [2640, 4186].forEach((freq, i) => {
    const o = actx.createOscillator();
    const g = actx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(freq, now);
    o.frequency.exponentialRampToValueAtTime(freq * 1.015, now + 0.14);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(i === 0 ? 0.042 : 0.022, now + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, now + (i === 0 ? 0.24 : 0.15));
    o.connect(g).connect(masterGain);
    o.start(now);
    o.stop(now + 0.26);
  });
}

function playStampThudSfx() {
  if (!audioOn || !actx || !whiteBuf || !masterGain) return;
  const now = actx.currentTime;
  // Tactile heavy wooden rubber-stamp "THUD" onto paper desk
  const sub = actx.createOscillator();
  const subG = actx.createGain();
  sub.type = "sine";
  sub.frequency.setValueAtTime(155, now);
  sub.frequency.exponentialRampToValueAtTime(48, now + 0.14);
  subG.gain.setValueAtTime(0.0001, now);
  subG.gain.linearRampToValueAtTime(0.32, now + 0.008);
  subG.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
  sub.connect(subG).connect(masterGain);
  sub.start(now);
  sub.stop(now + 0.20);

  const slap = actx.createBufferSource();
  slap.buffer = whiteBuf;
  const lp = actx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 680;
  const slapG = actx.createGain();
  slapG.gain.setValueAtTime(0.0001, now);
  slapG.gain.linearRampToValueAtTime(0.22, now + 0.005);
  slapG.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
  slap.connect(lp).connect(slapG).connect(masterGain);
  slap.start(now, 0.2, 0.11);
}

function playTypeTickSfx() {
  if (!audioOn || !actx || !masterGain) return;
  const now = actx.currentTime;
  const o = actx.createOscillator();
  const g = actx.createGain();
  o.type = "triangle";
  o.frequency.setValueAtTime(640 + Math.random() * 140, now);
  g.gain.setValueAtTime(0.0001, now);
  g.gain.linearRampToValueAtTime(0.015, now + 0.003);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);
  o.connect(g).connect(masterGain);
  o.start(now);
  o.stop(now + 0.026);
}

function playPaperSfx(slide = false) {
  if (!audioOn || !actx || !whiteBuf || !masterGain) return;
  const now = actx.currentTime;
  const dur = slide ? 0.34 : 0.16;
  const src = actx.createBufferSource();
  src.buffer = whiteBuf;
  const bp = actx.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.setValueAtTime(slide ? 1400 : 2100, now);
  bp.frequency.exponentialRampToValueAtTime(slide ? 720 : 1250, now + dur);
  bp.Q.value = 1.2;
  const g = actx.createGain();
  g.gain.setValueAtTime(0.0001, now);
  g.gain.linearRampToValueAtTime(slide ? 0.13 : 0.09, now + 0.025);
  g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  src.connect(bp).connect(g).connect(masterGain);
  src.start(now, Math.random() * 0.7, dur + 0.03);
}

function playTensionSwell() {
  if (!audioOn || !actx || !masterGain) return;
  const now = actx.currentTime;
  const osc = actx.createOscillator();
  const lp = actx.createBiquadFilter();
  const g = actx.createGain();
  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(55, now);
  osc.frequency.exponentialRampToValueAtTime(73.4, now + 1.35);
  lp.type = "lowpass";
  lp.frequency.setValueAtTime(140, now);
  lp.frequency.linearRampToValueAtTime(280, now + 1.35);
  g.gain.setValueAtTime(0.0001, now);
  g.gain.linearRampToValueAtTime(0.09, now + 1.2);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 1.55);
  osc.connect(lp).connect(g).connect(masterGain);
  osc.start(now);
  osc.stop(now + 1.6);
}

// Smooth, warm, non-startling cinematic gunshot (NOT silenced, NOT a harsh jumpscare!)
// Soft 18ms attack + deep chesty low-passed boom + lush moody echo + delicate shell clink
function playSoftCinematicGunshot() {
  if (!audioOn || !actx || !whiteBuf || !masterGain) return;
  const now = actx.currentTime;

  // 1. Deep warm chesty sub-thump (no harsh transient spike!)
  const sub = actx.createOscillator();
  const subEnv = actx.createGain();
  sub.type = "sine";
  sub.frequency.setValueAtTime(128, now);
  sub.frequency.exponentialRampToValueAtTime(34, now + 0.42);
  subEnv.gain.setValueAtTime(0.0001, now);
  subEnv.gain.linearRampToValueAtTime(0.46, now + 0.020);
  subEnv.gain.exponentialRampToValueAtTime(0.0001, now + 0.62);
  sub.connect(subEnv).connect(masterGain);
  sub.start(now);
  sub.stop(now + 0.66);

  // 2. Warm low-passed cinematic room blast & reverberant tail (< 740Hz so it feels smooth & filmic)
  const blast = actx.createBufferSource();
  blast.buffer = whiteBuf;
  const blastLp = actx.createBiquadFilter();
  blastLp.type = "lowpass";
  blastLp.frequency.setValueAtTime(740, now);
  blastLp.frequency.exponentialRampToValueAtTime(145, now + 1.15);
  const blastEnv = actx.createGain();
  blastEnv.gain.setValueAtTime(0.0001, now);
  blastEnv.gain.linearRampToValueAtTime(0.32, now + 0.022);
  blastEnv.gain.exponentialRampToValueAtTime(0.075, now + 0.28);
  blastEnv.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);
  blast.connect(blastLp).connect(blastEnv).connect(masterGain);
  blast.start(now, 0.05, 1.4);

  // 3. Soft metallic brass shell casing bouncing gently on wooden floor (~0.62s & ~0.88s later)
  [0.64, 0.90].forEach((delay, idx) => {
    const t = now + delay;
    const o = actx.createOscillator();
    const g = actx.createGain();
    o.type = "triangle";
    o.frequency.setValueAtTime(idx === 0 ? 3180 : 3420, t);
    o.frequency.exponentialRampToValueAtTime(idx === 0 ? 2750 : 2920, t + 0.09);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(idx === 0 ? 0.048 : 0.028, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
    o.connect(g).connect(masterGain);
    o.start(t);
    o.stop(t + 0.12);
  });
}

let lastSentTrainVol = -1;
function updateAudioLevels() {
  if (audioOn && actx && officeGain) {
    const now = actx.currentTime;
    const officeTarget = phase === "blackout" ? 0.0 : twistStage === "fired" ? 0.0 : 1.0;
    officeGain.gain.setTargetAtTime(officeTarget, now, 0.12);
    if (ch1Bgm) {
      const targetMood =
        phase === "blackout" || twistStage === "fired"
          ? "silent"
          : phase === "twist"
            ? "tension"
            : phase === "dossier"
              ? "dossier"
              : "noir";
      ch1Bgm.setMood(targetMood);
    }
  }

  // Delegate train audio directly to the live underlay Chapter 2 so there is ZERO audio cut or duplicate sound!
  let trainLevel = 0;
  if (audioOn && phase === "blackout" && blackoutScroll >= 0.48) {
    trainLevel = Math.min(1, (blackoutScroll - 0.48) / 0.50);
  }
  if (Math.abs(trainLevel - lastSentTrainVol) > 0.008) {
    lastSentTrainVol = trainLevel;
    if (window.parent && window.parent !== window) {
      window.parent.postMessage(
        { type: "PORTFOLIO_UNDERLAY_AUDIO", level: trainLevel, soundOn: audioOn },
        "*"
      );
    }
  }
}

function unlockAudio() {
  if (!audioOn) return;
  startAudioEngine();
}
["pointerdown", "keydown", "wheel", "touchstart"].forEach((ev) => {
  window.addEventListener(ev, unlockAudio, { passive: true });
});

soundBtn.textContent = audioOn ? "SOUND: ON" : "SOUND: OFF";
soundBtn.addEventListener("click", () => {
  audioOn = !audioOn;
  soundBtn.textContent = audioOn ? "SOUND: ON" : "SOUND: OFF";
  try { localStorage.setItem("portfolio_sound_pref", audioOn ? "on" : "off"); } catch (_) {}
  if (audioOn) startAudioEngine();
  else stopAudioEngine();
});

// Start audio right away if enabled in the Cover Book permission page
if (audioOn) {
  try { startAudioEngine(); } catch (_) {}
}

// =========================================================================
// PHASE CONTROLLER (PART 1 -> PART 2 -> PART 3 TWIST -> BLACKOUT SCROLL)
// =========================================================================
function clearTwistTimers() {
  twistTimers.forEach((id) => clearTimeout(id));
  twistTimers = [];
  if (praTypeTimer) { clearTimeout(praTypeTimer); praTypeTimer = null; }
  if (twistTypeTimer) { clearTimeout(twistTypeTimer); twistTypeTimer = null; }
  isPraTyping = false;
  stampInProgress = false;
}

function startProgressiveLine(targetEl, fullText, onDone, isTwist = false) {
  if (isTwist) {
    if (twistTypeTimer) { clearTimeout(twistTypeTimer); twistTypeTimer = null; }
  } else {
    if (praTypeTimer) { clearTimeout(praTypeTimer); praTypeTimer = null; }
    praTypeRunId += 1;
    isPraTyping = true;
    praHint.classList.add("is-typing");
  }
  const runId = praTypeRunId;
  targetEl.textContent = "";
  let idx = 0;

  function stepChar() {
    if (!isTwist && runId !== praTypeRunId) return;
    if (idx >= fullText.length) {
      if (!isTwist) {
        isPraTyping = false;
        praHint.classList.remove("is-typing");
      }
      if (onDone) onDone();
      return;
    }
    const ch = fullText[idx];
    idx += 1;
    targetEl.textContent = fullText.slice(0, idx);
    if (ch !== " " && idx % 2 === 0) playTypeTickSfx();

    let delay = isTwist ? 34 : 24;
    if (ch === "." || ch === "?" || ch === "!" || ch === "—") delay = isTwist ? 170 : 125;
    else if (ch === ",") delay = isTwist ? 95 : 75;

    const tid = setTimeout(stepChar, delay);
    if (isTwist) twistTypeTimer = tid;
    else praTypeTimer = tid;
  }

  stepChar();
}

function enterPart1(beatIndex = 0) {
  clearTwistTimers();
  phase = "pra";
  if (window.parent && window.parent !== window) {
    window.parent.postMessage({ type: "PORTFOLIO_SCENE_MOOD", mood: "" }, "*");
  }
  praBeatIdx = Math.max(0, Math.min(PRA_BEATS.length - 1, beatIndex));
  twistStage = "idle";
  blackoutScroll = 0;
  blackoutScrollTarget = 0;
  blackoutReadyToScroll = false;
  ch2NavTriggered = false;
  lastSentTrainVol = -1;

  document.documentElement.classList.remove("in-blackout");
  document.body.classList.remove("in-blackout");
  if (ch1Hud) ch1Hud.style.opacity = "1";
  blackoutStage.hidden = true;
  if (window.parent && window.parent !== window) {
    window.parent.postMessage({ type: "PORTFOLIO_CLEAR_UNDERLAY" }, "*");
  }
  dossierLayer.hidden = true;
  dossierLayer.classList.remove("visible", "sliding-away");
  twistCaption.hidden = true;
  shotFlash.style.opacity = "0";
  praCaptionWrap.classList.remove("hidden");

  springs.armRaise.target = 0;
  springs.lampDim.target = 1;
  springs.camZoom.target = 1;
  springs.fisheye.target = 0.40;

  applyPraBeat(praBeatIdx);
}

function applyPraBeat(idx) {
  const b = PRA_BEATS[idx];
  phaseLabel.textContent = b.hud;
  praSpeaker.textContent = b.speaker;

  // Spring-jiggle impulses on pose change + smooth pose cross-blend
  setActivePose(b.pose);
  if (b.impulse) {
    if (b.impulse.bodyY) springs.bodyY.impulse(b.impulse.bodyY * 9);
    if (b.impulse.hairX) springs.hairSway.impulse(b.impulse.hairX * 14);
    if (b.impulse.coat) springs.coatFlutter.impulse(b.impulse.coat * 12);
    springs.hairBounce.impulse(-160);
  }
  playPaperSfx(false);

  // Progressive character-by-character typing (prevents rushing past dialogue in user mode!)
  startProgressiveLine(praLine, b.line, null, false);
}

function advancePraBeat() {
  if (phase !== "pra") return;
  // Clicking while typing immediately completes the current line; next click advances!
  if (isPraTyping) {
    if (praTypeTimer) { clearTimeout(praTypeTimer); praTypeTimer = null; }
    praLine.textContent = PRA_BEATS[praBeatIdx].line;
    isPraTyping = false;
    praHint.classList.remove("is-typing");
    return;
  }
  if (praBeatIdx < PRA_BEATS.length - 1) {
    praBeatIdx += 1;
    applyPraBeat(praBeatIdx);
  } else {
    enterPart2Dossier();
  }
}

function enterPart2Dossier() {
  clearTwistTimers();
  phase = "dossier";
  if (window.parent && window.parent !== window) {
    window.parent.postMessage({ type: "PORTFOLIO_SCENE_MOOD", mood: "" }, "*");
  }
  twistStage = "idle";
  phaseLabel.textContent = "04 // INSPECT DOSSIER";
  praCaptionWrap.classList.add("hidden");
  blackoutStage.hidden = true;
  twistCaption.hidden = true;
  springs.armRaise.target = 0;
  springs.lampDim.target = 1;
  springs.camZoom.target = 1.02;
  springs.fisheye.target = 0.28;

  dossierLayer.hidden = false;
  dossierLayer.classList.remove("sliding-away");
  stampTargetBox.classList.remove("stamped");
  dossierFolder.classList.remove("stamp-shake");
  handoverBtn.classList.remove("stamping");
  stampInProgress = false;
  if (dossierScroll) dossierScroll.scrollTop = 0;
  requestAnimationFrame(() => {
    dossierLayer.classList.add("visible");
  });
  playPaperSfx(true);
}

// Physical Rubber Stamp animation -> slams crimson seal onto paper -> slides stamped dossier to CTRA!
function triggerContractStampAndHandover() {
  if (phase !== "dossier" || stampInProgress) return;
  stampInProgress = true;

  handoverBtn.classList.add("stamping");
  stampTargetBox.classList.add("stamped");
  dossierFolder.classList.remove("stamp-shake");
  void dossierFolder.offsetWidth;
  dossierFolder.classList.add("stamp-shake");
  playStampThudSfx();

  twistTimers.push(
    setTimeout(() => {
      handoverBtn.classList.remove("stamping");
      startPart3Twist();
    }, 680)
  );
}

function startPart3Twist() {
  if (phase === "twist" || phase === "blackout") return;
  clearTwistTimers();
  phase = "twist";
  twistStage = "handover";
  phaseLabel.textContent = "05 // CONTRACT HANDOVER";

  // Slide paper dossier smoothly toward CTRA
  dossierLayer.classList.add("sliding-away");
  playPaperSfx(true);
  springs.bodyY.impulse(110);
  springs.hairSway.impulse(140);

  // Stage 3.2: CTRA opens & reads the target name (0.70s)
  twistTimers.push(
    setTimeout(() => {
      dossierLayer.hidden = true;
      dossierLayer.classList.remove("visible", "sliding-away");
      twistStage = "reading";
      setActivePose("reading");
      phaseLabel.textContent = "05 // READING TARGET";
      springs.headTilt.target = 0.03;
      springs.camZoom.target = 1.07;
      springs.bodyY.impulse(-85);
      springs.hairSway.impulse(-95);
      playPaperSfx(false);
    }, 700)
  );

  // Stage 3.3: Expression shifts cold — shadow under fedora, eyes lock straight on YOU (2.20s)
  twistTimers.push(
    setTimeout(() => {
      twistStage = "realization";
      setActivePose("realization");
      phaseLabel.textContent = "05 // TARGET IDENTIFIED";
      springs.headTilt.target = -0.01;
      springs.lampDim.target = 0.48; // Dramatic noir shadow across office while keeping CTRA crisp!
      springs.camZoom.target = 1.06;
      springs.fisheye.target = 0.56; // Dramatic psychological anime fisheye centered on her cold eyes!
      springs.hairSway.impulse(90);
      twistCaption.hidden = false;
      startProgressiveLine(twistCaption, "“...Oh. So it's you.”", null, true);
      playTensionSwell();
    }, 2200)
  );

  // Stage 3.4: Smooth, deliberate telegraphed gun draw & aim (4.20s)
  twistTimers.push(
    setTimeout(() => {
      twistStage = "aim";
      setActivePose("aim");
      phaseLabel.textContent = "05 // CONTRACT EXECUTION";
      springs.armRaise.target = 1.0;
      springs.camZoom.target = 1.10;
      springs.fisheye.target = 0.64; // Peak dramatic fisheye barrel curvature aimed right at you!
      springs.coatFlutter.impulse(145);
      springs.hairSway.impulse(-110);
      startProgressiveLine(twistCaption, "“Nothing personal. I'll take it from here.”", null, true);
    }, 4200)
  );

  // Stage 3.5: Smooth non-startling gunshot -> instant pure pitch-black cut (6.60s)
  twistTimers.push(
    setTimeout(() => {
      twistStage = "fired";
      setActivePose("fired");
      springs.recoil.impulse(-380);
      springs.hairSway.impulse(260);
      twistCaption.hidden = true;
      shotFlash.style.opacity = "0";

      playSoftCinematicGunshot();

      // Cut straight into pure pitch-black emptiness right as the shot sounds (no muzzle spark/flash)
      twistTimers.push(
        setTimeout(() => {
          enterBlackoutScrollStage();
        }, 110)
      );
    }, 6600)
  );
}

function enterBlackoutScrollStage() {
  phase = "blackout";
  phaseLabel.textContent = "06 // PROXY ACTIVE";
  if (window.parent && window.parent !== window) {
    window.parent.postMessage({ type: "PORTFOLIO_SCENE_MOOD", mood: "blackout" }, "*");
  }
  blackoutScroll = 0;
  blackoutScrollTarget = 0;
  blackoutReadyToScroll = false;
  ch2NavTriggered = false;
  lastSentTrainVol = -1;

  document.documentElement.classList.add("in-blackout");
  document.body.classList.add("in-blackout");
  dossierLayer.hidden = true;
  praCaptionWrap.classList.add("hidden");
  twistCaption.hidden = true;
  shotFlash.style.opacity = "0";

  // Populate monumental Nurture-style lines (hidden initially in pure-black silence)
  philosophyLinesEl.innerHTML = PHILOSOPHY_LINES.map(
    (item) => `<p class="philosophy-line ${item.cls || ""}">${item.text}</p>`
  ).join("");
  scrollDownCue.classList.remove("visible");

  blackoutStage.hidden = false;
  // Ask root router to mount real Chapter 2 directly in the live underlay behind this transparent document!
  if (window.parent && window.parent !== window) {
    window.parent.postMessage({ type: "PORTFOLIO_STAGE_UNDERLAY", chapter: 2 }, "*");
  }
  updateBlackoutVisuals();

  // Contemplative pure-black pause (~2.8s), then each phrase dissolves slowly out of soft blur
  const lineEls = Array.from(philosophyLinesEl.querySelectorAll(".philosophy-line"));
  lineEls.forEach((el, idx) => {
    twistTimers.push(
      setTimeout(() => {
        el.classList.add("revealed");
      }, 2800 + idx * 3100)
    );
  });

  twistTimers.push(
    setTimeout(() => {
      blackoutReadyToScroll = true;
      scrollDownCue.classList.add("visible");
    }, 2800 + lineEls.length * 3050)
  );
}

// 2-Stage Scroll Curve directly into live Chapter 2 (The Train):
//   0% -> 50% : Pure black fades VERY slowly (1.00 -> 0.88) while philosophy text drifts out
//   50%       : Train audio fades in smoothly
//   50% -> 100%: Black veil clears steadily downward (0.88 -> 0.00), directly revealing live Bab 2 -> enters Bab 2 seamlessly!
function updateBlackoutVisuals() {
  const p = Math.max(0, Math.min(1, blackoutScroll));

  let veilAlpha;
  if (p <= 0.5) {
    // Stage 1 (0%..50%): ultra-slow meditative fade from pure black
    veilAlpha = 1.0 - (p / 0.5) * 0.12;
  } else {
    // Stage 2 (50%..100%): clears steadily downward straight into live Chapter 2 (The Train)
    const u = (p - 0.5) / 0.5;
    veilAlpha = 0.88 * Math.pow(1 - u, 1.35);
  }
  blackoutVeil.style.opacity = veilAlpha.toFixed(3);
  if (ch1Hud) {
    // Fade Chapter 1 HUD smoothly out alongside the black veil so handoff to Chapter 2 has zero abrupt UI jump
    const hudAlpha = devMode ? 1 : Math.max(0, Math.min(1, 1 - Math.max(0, (p - 0.35) / 0.45)));
    ch1Hud.style.opacity = hudAlpha.toFixed(3);
  }

  // Nurture-style blur-dissolve out across 0%..52% scroll!
  const phProgress = Math.min(1, p / 0.52);
  const phAlpha = Math.max(0, 1 - phProgress);
  const phBlur = phProgress * 18;
  philosophyWrap.style.opacity = phAlpha.toFixed(3);
  philosophyWrap.style.filter = phBlur > 0.1 ? `blur(${phBlur.toFixed(1)}px)` : "none";
  philosophyWrap.style.transform = `translateY(${(-p * 70).toFixed(1)}px) scale(${(1 + phProgress * 0.03).toFixed(4)})`;

  if (devMode) {
    scrollDebugPill.hidden = false;
    const trainStatus = p >= 0.48 ? `ON (${Math.round(Math.min(1, (p - 0.48) / 0.50) * 100)}%)` : "OFF";
    scrollDebugPill.textContent = `SCROLL: ${Math.round(p * 100)}% · TRAIN AUDIO: ${trainStatus}`;
  } else {
    scrollDebugPill.hidden = true;
  }

  // Promote the already-live underlay Chapter 2 straight to active — ZERO reload, ZERO flash, ZERO audio cut!
  if (p >= 0.992 && !ch2NavTriggered) {
    ch2NavTriggered = true;
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: "PORTFOLIO_PROMOTE_UNDERLAY", chapter: 2 }, "*");
    } else {
      window.location.href = "../ch2-train/index.html?v=27";
    }
  }
}

// =========================================================================
// SMOOTH 60FPS ANIME LAYERED-RIG RENDERER (Warm Noir Detective Office + CTRA)
// =========================================================================
function resizeCanvases() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = Math.floor(window.innerWidth * dpr);
  const ch = Math.floor(window.innerHeight * dpr);
  canvas.width = cw;
  canvas.height = ch;

  bgBuf.width = cw;
  bgBuf.height = ch;
  bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

  charBuf.width = cw;
  charBuf.height = ch;
  charCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

  deskBuf.width = cw;
  deskBuf.height = ch;
  deskCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

// Helper to draw a 16:9 layer cover-fitted to the viewport with optional parallax & zoom
function computeCoverRect(imgW, imgH, viewW, viewH, extraScale = 1.04) {
  const s = Math.max(viewW / imgW, viewH / imgH) * extraScale;
  const dw = imgW * s;
  const dh = imgH * s;
  return { x: (viewW - dw) * 0.5, y: (viewH - dh) * 0.5, w: dw, h: dh, scale: s };
}

function drawNoirOfficeBackground(w, h, t, dt, lampPower) {
  const px = mouse.sx * 16;
  const py = mouse.sy * 9;
  const zoom = 1 + (springs.camZoom.value - 1) * 0.45;
  const bgSrc = bgBlurredCache || ch1Imgs.bgOffice;

  if (bgSrc && (bgSrc.width > 0 || (bgSrc.complete && bgSrc.naturalWidth > 0))) {
    const srcW = bgSrc.naturalWidth || bgSrc.width;
    const srcH = bgSrc.naturalHeight || bgSrc.height;
    const r = computeCoverRect(srcW, srcH, w, h, 1.08 * zoom);
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(bgSrc, r.x - px, r.y - py, r.w, r.h);

    // Soft noir depth dimming (darkens dramatically during Part 3 Realization & Aim!)
    const dimAlpha = Math.max(0.14, 0.22 + (1 - lampPower) * 0.56);
    ctx.fillStyle = `rgba(10, 7, 6, ${dimAlpha.toFixed(3)})`;
    ctx.fillRect(0, 0, w, h);

    // Subtle warm depth-of-field ambient vignette focusing viewer's eye intimately on CTRA
    const focusGlow = ctx.createRadialGradient(w * 0.5, h * 0.45, 40, w * 0.5, h * 0.48, Math.max(w, h) * 0.65);
    focusGlow.addColorStop(0, `rgba(255, 198, 126, ${(0.12 * lampPower).toFixed(3)})`);
    focusGlow.addColorStop(0.55, "rgba(0, 0, 0, 0)");
    focusGlow.addColorStop(1, "rgba(6, 4, 4, 0.58)");
    ctx.fillStyle = focusGlow;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
    return;
  }

  // Fallback while loading
  ctx.fillStyle = "#0e0a08";
  ctx.fillRect(0, 0, w, h);
}

// Coin-flip cycle tracker for Beat 1 (slouch) so coin flick SFX + body micro-bounce sync cleanly!
let lastCoinCycleIdx = -1;

// Draw 60fps parabolic spinning anime star coin launching straight from CTRA's thumb tip!
function drawAnimatedCoinFlip(drawSize, t, alpha) {
  const coinImg = ch1Imgs.rigCoin;
  if (!coinImg || !coinImg.complete || coinImg.naturalWidth === 0 || alpha <= 0.02) return;

  const cycleDur = 1.95; // seconds per full toss-and-catch loop
  const cycleIdx = Math.floor(t / cycleDur);
  const phaseU = (t % cycleDur) / cycleDur; // 0..1

  // Trigger delicate metallic "ting!" SFX & subtle hand/hair micro-impulse right at thumb flick (phaseU ~ 0.12)
  if (phaseU >= 0.12 && cycleIdx !== lastCoinCycleIdx && activePoseKey === "slouch" && phase === "pra") {
    lastCoinCycleIdx = cycleIdx;
    playCoinFlickSfx();
    springs.bodyY.impulse(-22);
    springs.hairSway.impulse(28);
  }

  // Thumb tip launch anchor in normalized 1024x1024 sprite coords (measured exact: x=858, y=456)
  const baseX = drawSize * 0.838;
  const baseY = drawSize * 0.445;
  const coinBaseSize = drawSize * 0.088;

  let arcY = 0;
  let arcX = 0;
  let spinY = 1.0;
  let tilt = -0.35;
  let speedBlur = 0;
  let glint = 0;

  if (phaseU < 0.12) {
    // Brief thumb press / anticipation right before flick
    const u = phaseU / 0.12;
    arcY = Math.sin(u * Math.PI) * (drawSize * 0.010);
    spinY = 0.72;
    tilt = -0.25;
  } else if (phaseU < 0.86) {
    // True parabolic gravity arc upward & back down to thumb!
    const u = (phaseU - 0.12) / 0.74; // 0..1 airborne
    const peakH = drawSize * 0.21;
    arcY = -4 * u * (1 - u) * peakH;
    arcX = Math.sin(u * Math.PI) * (drawSize * 0.016);
    // 3 full rapid 3D flips while airborne
    const spinAngle = u * Math.PI * 6;
    const rawCos = Math.cos(spinAngle);
    spinY = Math.sign(rawCos || 1) * Math.max(0.14, Math.abs(rawCos));
    tilt = -0.38 + Math.sin(u * Math.PI * 2) * 0.28;
    // Velocity magnitude is highest right after launch & right before catch
    speedBlur = Math.abs(1 - 2 * u);
    // Warm metallic sparkle flash when face tilts toward banker's lamp!
    glint = Math.pow(Math.max(0, Math.abs(rawCos) - 0.75) / 0.25, 2) * (1 - Math.abs(u - 0.5));
  } else {
    // Soft catch settle & micro bounce on thumb
    const u = (phaseU - 0.86) / 0.14;
    arcY = -Math.sin(u * Math.PI) * (drawSize * 0.016);
    spinY = 0.78;
    tilt = -0.28;
  }

  const cx = baseX + arcX;
  const cy = baseY + arcY;

  ctx.save();
  ctx.globalAlpha = alpha;

  // Dynamic anime speed-arc motion lines trailing behind the fast-moving coin
  if (phaseU >= 0.12 && phaseU < 0.86 && speedBlur > 0.22) {
    const dir = phaseU < 0.49 ? 1 : -1; // trail below when rising, above when falling
    const lineAlpha = Math.min(0.62, speedBlur * 0.65);
    ctx.strokeStyle = `rgba(255, 232, 186, ${lineAlpha.toFixed(3)})`;
    ctx.lineWidth = 1.6;
    ctx.lineCap = "round";
    for (let k = 0; k < 2; k++) {
      const ox = (k === 0 ? -1 : 1) * coinBaseSize * 0.42;
      const startY = cy + dir * coinBaseSize * 0.46;
      const endY = startY + dir * (coinBaseSize * (0.45 + speedBlur * 0.65));
      ctx.beginPath();
      ctx.moveTo(cx + ox, startY);
      ctx.quadraticCurveTo(cx + ox * 1.15, (startY + endY) * 0.5, cx + ox * 0.88, endY);
      ctx.stroke();
    }
  }

  // Draw spinning 3D coin sprite (`rig_coin.png`)
  ctx.translate(cx, cy);
  ctx.rotate(tilt);

  // Subtle rim edge highlight when coin turns edge-on mid-spin
  if (Math.abs(spinY) < 0.26) {
    ctx.fillStyle = "rgba(255, 236, 188, 0.85)";
    ctx.beginPath();
    ctx.ellipse(0, 0, coinBaseSize * 0.46, coinBaseSize * 0.10, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.scale(1, Math.abs(spinY));
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(coinImg, -coinBaseSize * 0.5, -coinBaseSize * 0.5, coinBaseSize, coinBaseSize);

  // Crisp anime 4-point star sparkle glint when spinning coin catches the desk lamp!
  if (glint > 0.12) {
    ctx.scale(1, 1 / Math.abs(spinY));
    ctx.globalCompositeOperation = "lighter";
    const sr = coinBaseSize * (0.28 + glint * 0.42);
    ctx.fillStyle = `rgba(255, 246, 206, ${(glint * 0.92).toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(0, -sr);
    ctx.quadraticCurveTo(sr * 0.14, -sr * 0.14, sr, 0);
    ctx.quadraticCurveTo(sr * 0.14, sr * 0.14, 0, sr);
    ctx.quadraticCurveTo(-sr * 0.14, sr * 0.14, -sr, 0);
    ctx.quadraticCurveTo(-sr * 0.14, -sr * 0.14, 0, -sr);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

// Smooth Live2D-Lite Horizontal-Strip Jiggle & Pose-Aware Breathing Renderer for High-Res Anime Character Sprites!
function drawJiggledAnimeCharacter(img, poseKey, cx, cy, drawSize, t, alpha, isCold) {
  if (!img || !img.complete || img.naturalWidth === 0 || alpha <= 0.005) return;

  const isStartled = poseKey === "startled";
  const isReading = poseKey === "reading";
  const isSlouch = poseKey === "slouch";
  const isAim = poseKey === "aim" || poseKey === "fired";

  // Pose-specific organic breathing & lively motion cadence!
  const breathSpeed = isCold ? 1.25 : isStartled ? 4.2 : 2.15;
  const breathY = Math.sin(t * breathSpeed) * (isCold ? 1.5 : isStartled ? 4.4 : 3.8);
  const breathScaleY = 1 + Math.sin(t * breathSpeed) * (isCold ? 0.004 : isStartled ? 0.012 : 0.010);
  const breathScaleX = 1 - Math.sin(t * breathSpeed) * (isCold ? 0.002 : 0.005);
  const idleSway = Math.sin(t * (isStartled ? 3.2 : 1.25)) * (isCold ? 1.0 : isStartled ? 4.2 : 4.4);
  const readNod = isReading ? Math.sin(t * 2.2) * 0.016 : 0;
  const slouchBob = isSlouch ? Math.sin(t * 3.22) * 0.012 : 0;

  const hairJiggleX = springs.hairSway.value * 0.36 + idleSway;
  const hairJiggleY = springs.hairBounce.value * 0.16;
  const coatJiggleX = springs.coatFlutter.value * 0.24;
  const recoilOff = springs.recoil.value * 0.18;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  // Anchor pivot around lower torso (just behind desk) so breathing & lean look 100% natural!
  ctx.translate(cx, cy + drawSize * 0.42 + breathY + recoilOff);
  ctx.rotate(springs.bodyLean.value * 0.45 + springs.headTilt.value * 0.35 + readNod + slouchBob + mouse.sx * 0.018);
  ctx.scale(breathScaleX, breathScaleY);
  ctx.translate(-drawSize * 0.5, -drawSize * 0.92);

  // Render in 20 smooth seamless horizontal strips so hat/hair/ahoge jiggle organically with spring inertia!
  const slices = 20;
  const srcW = img.naturalWidth;
  const srcH = img.naturalHeight;
  const srcSliceH = srcH / slices;
  const dstSliceH = drawSize / slices;

  for (let i = 0; i < slices; i++) {
    const u = (i + 0.5) / slices;
    const topWeight = Math.pow(Math.max(0, 1 - u * 1.12), 1.55);

    // Extra lively floating fedora hat bob during pose2_startled (top 30% of sprite)!
    const hatFloatY = isStartled && u < 0.34 ? Math.sin(t * 6.8) * 6.5 * (1 - u / 0.34) : 0;
    const hatFloatX = isStartled && u < 0.34 ? Math.cos(t * 5.2) * 4.0 * (1 - u / 0.34) : 0;

    const waveX =
      hairJiggleX * topWeight +
      hatFloatX +
      Math.sin(t * 2.6 + u * 3.1) * (isCold ? 0.35 : 1.75) * (1 - u * 0.65) +
      coatJiggleX * Math.sin(u * Math.PI) * 0.38;
    const waveY = hairJiggleY * topWeight + hatFloatY;

    const sy = Math.max(0, i * srcSliceH - 0.5);
    const sh = Math.min(srcH - sy, srcSliceH + 1.5);
    const dy = i * dstSliceH + waveY;
    const dh = dstSliceH + 1.4;

    ctx.drawImage(img, 0, sy, srcW, sh, waveX, dy, drawSize, dh);
  }

  // Animated 60fps spinning parabolic star coin right above her thumb during pose1_slouch!
  if (isSlouch) {
    drawAnimatedCoinFlip(drawSize, t, alpha);
  }

  // Subtle cold metallic light sheen drifting across the M1911 pistol slide during pose6_aim!
  if (isAim) {
    const sheenPhase = (t * 0.45) % 1;
    if (sheenPhase < 0.35) {
      const su = sheenPhase / 0.35;
      const gx = drawSize * (0.20 + su * 0.14);
      const gy = drawSize * 0.50;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const sg = ctx.createRadialGradient(gx, gy, 1, gx, gy, drawSize * 0.045);
      sg.addColorStop(0, `rgba(255, 240, 212, ${(Math.sin(su * Math.PI) * 0.42).toFixed(3)})`);
      sg.addColorStop(1, "rgba(255, 220, 170, 0)");
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(gx, gy, drawSize * 0.045, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  ctx.restore();
}

function drawCtraAnimeRig(w, h, t, lampPower) {
  const zoom = springs.camZoom.value;
  const pose = phase === "pra" ? PRA_BEATS[praBeatIdx].pose : phase === "dossier" ? "wait" : twistStage;
  const isCold = pose === "realization" || pose === "aim" || pose === "fired";

  // Subtle lean angle depending on goofy beat
  springs.bodyLean.target =
    pose === "slouch" ? -0.025 : pose === "startled" ? 0.02 : pose === "smug" ? 0.018 : 0;

  // Intimate prominent close-up POV sizing (100% pure un-warped anime proportions + clean ahoge headroom!)
  const isPortrait = w < h && w <= 820;
  const drawSize = isPortrait
    ? Math.min(w * 1.18, h * 0.58) * zoom
    : Math.min(w * 0.66, h * 0.90) * zoom;
  const baseCx = isPortrait
    ? w * 0.49 - mouse.sx * 12
    : w * 0.50 - mouse.sx * 20;
  // Framed clearly above the lowered fisheye desk with generous top headroom for ahoge & fedora!
  const baseCy = isPortrait
    ? h * (phase === "dossier" ? 0.50 : 0.535) - mouse.sy * 8 + springs.bodyY.value * 0.45
    : h * (phase === "dossier" ? 0.45 : 0.51) - mouse.sy * 10 + springs.bodyY.value * 0.55;

  const curImg = ch1Imgs[activePoseKey];
  const oldImg = ch1Imgs[prevPoseKey];

  // Subtle soft backlight separation glow right behind CTRA so her silhouette & blue hair stand out crisply
  ctx.save();
  const halo = ctx.createRadialGradient(baseCx, baseCy - drawSize * 0.08, drawSize * 0.08, baseCx, baseCy, drawSize * 0.56);
  halo.addColorStop(0, `rgba(255, 224, 178, ${(0.18 * lampPower + 0.06).toFixed(3)})`);
  halo.addColorStop(0.55, `rgba(148, 186, 255, ${(0.07 * lampPower + 0.04).toFixed(3)})`);
  halo.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();

  // Smooth cross-dissolve between poses (zero harsh frame snapping!)
  if (poseBlend < 1 && oldImg && oldImg !== curImg) {
    const ease = poseBlend * poseBlend * (3 - 2 * poseBlend);
    drawJiggledAnimeCharacter(oldImg, prevPoseKey, baseCx, baseCy, drawSize, t, 1 - ease, isCold);
    drawJiggledAnimeCharacter(curImg, activePoseKey, baseCx, baseCy, drawSize, t, ease, isCold);
  } else {
    drawJiggledAnimeCharacter(curImg, activePoseKey, baseCx, baseCy, drawSize, t, 1.0, isCold);
  }

  // Subtle warm amber rim highlight from the banker's lamp on left (fades during cold realization)
  if (lampPower > 0.45) {
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    const rim = ctx.createRadialGradient(w * 0.24, h * 0.58, 20, w * 0.36, h * 0.52, w * 0.42);
    rim.addColorStop(0, `rgba(255, 192, 112, ${(0.11 * lampPower).toFixed(3)})`);
    rim.addColorStop(0.55, `rgba(232, 148, 72, ${(0.04 * lampPower).toFixed(3)})`);
    rim.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = rim;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }
}

function drawForegroundDeskAndDust(w, h, t, dt, lampPower) {
  const px = mouse.sx * 32;
  const py = mouse.sy * 12;
  const zoom = 1 + (springs.camZoom.value - 1) * 0.55;
  const deskImg = ch1Imgs.fgDesk;

  // Floating warm golden dust motes drifting in the banker's lamp light
  for (let i = 0; i < dustMotes.length; i++) {
    const m = dustMotes[i];
    m.x += m.vx * dt;
    m.y += m.vy * dt;
    if (m.y < -0.05) { m.y = 1.05; m.x = Math.random(); }
    if (m.x < -0.05) m.x = 1.05;
    if (m.x > 1.05) m.x = -0.05;
    const tw = 0.45 + 0.55 * Math.sin(t * 1.8 + m.phase);
    ctx.fillStyle = `rgba(255, 218, 152, ${(0.24 * tw * lampPower).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(m.x * w, m.y * h, m.r, 0, Math.PI * 2);
    ctx.fill();
  }

  if (deskImg && deskImg.complete && deskImg.naturalWidth > 0) {
    // Pulled-back, lower foreground desk so it frames the bottom ~22-26% cleanly without hiding CTRA's torso/hands!
    const isPortrait = w < h && w <= 820;
    const deskScale = isPortrait
      ? Math.max((w * 1.48) / deskImg.naturalWidth, (h * 0.52) / deskImg.naturalHeight) * zoom
      : Math.max(w / deskImg.naturalWidth, (h * 0.88) / deskImg.naturalHeight) * (1.03 * zoom);
    const dw = deskImg.naturalWidth * deskScale;
    const dh = deskImg.naturalHeight * deskScale;
    const dx = (w - dw) * 0.5 - (isPortrait ? px * 0.45 : px);
    // On portrait, align flat wooden tabletop (centerTopY = 59.6%) at y ≈ 71.5% of screen so it
    // sits prominently above the bottom dialogue box while cleanly covering CTRA's torso cut edge!
    const dy = isPortrait
      ? h * 0.715 - dh * 0.596 - py * 0.35
      : h - dh * 0.80 - py * 0.5;

    // Soft warm glow cast by the emerald banker's lamp bulb (full-canvas fillRect so zero hard clipping edge!)
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const lampX = dx + dw * 0.205;
    const lampY = dy + dh * 0.34;
    const flicker = 0.94 + 0.06 * Math.sin(t * 5.2);
    const bulbGlow = ctx.createRadialGradient(lampX, lampY, 8, lampX, lampY + dh * 0.12, dw * 0.26);
    bulbGlow.addColorStop(0, `rgba(255, 218, 146, ${(0.22 * lampPower * flicker).toFixed(3)})`);
    bulbGlow.addColorStop(0.45, `rgba(232, 162, 78, ${(0.08 * lampPower * flicker).toFixed(3)})`);
    bulbGlow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = bulbGlow;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();

    // Draw crisp foreground mahogany desk (lowered & pulled back!)
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(deskImg, dx, dy, dw, dh);

    // Seamless dark mahogany base continuation if pushed down on tall viewports
    if (dy + dh < h + 4) {
      ctx.fillStyle = "#180f0a";
      ctx.fillRect(0, dy + dh - 2, w, h - (dy + dh) + 8);
    }

    // Smooth feathered dark shade overlay on desk during cold realization
    if (lampPower < 0.92) {
      const shadeGrad = ctx.createLinearGradient(0, dy + dh * 0.52, 0, h);
      shadeGrad.addColorStop(0, "rgba(6, 5, 8, 0)");
      shadeGrad.addColorStop(1, `rgba(6, 5, 8, ${((1 - lampPower) * 0.45).toFixed(3)})`);
      ctx.fillStyle = shadeGrad;
      ctx.fillRect(0, dy + dh * 0.52, w, h);
    }

    // Smooth animated curling white coffee steam rising above the mug on the right side of the desk!
    const mugX = dx + dw * 0.855;
    const mugY = dy + dh * 0.545;
    ctx.strokeStyle = `rgba(246, 236, 222, ${(0.18 * lampPower).toFixed(3)})`;
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    for (let s = 0; s < 3; s++) {
      const sx = mugX - 9 + s * 9;
      const phaseS = t * 1.15 + s * 1.9;
      ctx.beginPath();
      ctx.moveTo(sx, mugY);
      ctx.bezierCurveTo(
        sx - 10 + Math.sin(phaseS) * 9,
        mugY - 24,
        sx + 10 + Math.cos(phaseS * 0.85) * 9,
        mugY - 48,
        sx + Math.sin(phaseS * 0.7) * 7,
        mugY - 74
      );
      ctx.stroke();
    }
    ctx.restore();
  }

  // Soft cinematic vignette around viewport edges (mild since WebGL fisheye adds natural lens falloff!)
  const vig = ctx.createRadialGradient(w * 0.5, h * 0.44, Math.min(w, h) * 0.40, w * 0.5, h * 0.5, Math.max(w, h) * 0.82);
  vig.addColorStop(0, "rgba(0,0,0,0)");
  vig.addColorStop(1, "rgba(4,3,3,0.42)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, h);
}

// =========================================================================
// MAIN 60FPS ANIMATION LOOP
// =========================================================================
let lastTime = performance.now();
let isPaused = false;
function loop(now) {
  if (isPaused) {
    lastTime = now;
    if (loopRunning) requestAnimationFrame(loop);
    return;
  }
  const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
  lastTime = now;
  const t = now / 1000;

  // Smooth mouse parallax interpolation
  mouse.sx += (mouse.nx - mouse.sx) * Math.min(1, dt * 6);
  mouse.sy += (mouse.ny - mouse.sy) * Math.min(1, dt * 6);

  // Update all spring-damper jiggle physics channels + smooth unhurried pose cross-blend
  Object.values(springs).forEach((sp) => sp.update(dt));
  if (poseBlend < 1) {
    poseBlend = Math.min(1, poseBlend + dt * 2.2);
  }

  const w = window.innerWidth;
  const h = window.innerHeight;

  if (phase !== "blackout") {
    const lampPower = Math.max(0.25, springs.lampDim.value);

    // Render 3 cleanly separated buffers:
    // 1. bgBuf -> fisheye-curved noir office
    ctx = bgCtx;
    ctx.clearRect(0, 0, w, h);
    drawNoirOfficeBackground(w, h, t, dt, lampPower);

    // 2. charBuf -> 100% pure crisp un-warped CTRA (zero fisheye distortion on her!)
    ctx = charCtx;
    ctx.clearRect(0, 0, w, h);
    drawCtraAnimeRig(w, h, t, lampPower);

    // 3. deskBuf -> fisheye-curved foreground mahogany desk wrapping in front of her waist
    ctx = deskCtx;
    ctx.clearRect(0, 0, w, h);
    drawForegroundDeskAndDust(w, h, t, dt, lampPower);

    // Composite all 3 layers via WebGL (Fisheye on BG & Desk ONLY, centered on CTRA!)
    const lensCenterX = 0.50 - mouse.sx * 0.025;
    const lensCenterY = (phase === "dossier" ? 0.39 : 0.46) - mouse.sy * 0.015;
    presentCompositedFrame(springs.fisheye.value, lensCenterX, lensCenterY);
  } else {
    // Smooth responsive inertial scroll interpolation during blackout -> direct live Bab 2 reveal
    blackoutScroll += (blackoutScrollTarget - blackoutScroll) * Math.min(1, dt * 6.5);
    if (Math.abs(blackoutScrollTarget - blackoutScroll) < 0.0008) {
      blackoutScroll = blackoutScrollTarget;
    }
    updateBlackoutVisuals();
  }

  updateAudioLevels();
  if (loopRunning) {
    requestAnimationFrame(loop);
  }
}

function ensureLoopRunning() {
  if (loopRunning) return;
  loopRunning = true;
  lastTime = performance.now();
  requestAnimationFrame(loop);
}

function renderOneStandbyFrame() {
  if (loopRunning) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  const t = performance.now() / 1000;
  const lampPower = Math.max(0.25, springs.lampDim.value);
  ctx = bgCtx;
  ctx.clearRect(0, 0, w, h);
  drawNoirOfficeBackground(w, h, t, 0.016, lampPower);
  ctx = charCtx;
  ctx.clearRect(0, 0, w, h);
  drawCtraAnimeRig(w, h, t, lampPower);
  ctx = deskCtx;
  ctx.clearRect(0, 0, w, h);
  drawForegroundDeskAndDust(w, h, t, 0.016, lampPower);
  presentCompositedFrame(springs.fisheye.value, 0.50, 0.46);
  standbySingleFrameRendered = true;
}

// =========================================================================
// INPUTS & INTERACTIONS
// =========================================================================
window.addEventListener("mousemove", (e) => {
  mouse.nx = (e.clientX / window.innerWidth - 0.5) * 2;
  mouse.ny = (e.clientY / window.innerHeight - 0.5) * 2;
});

// Click anywhere on canvas/caption during Part 1 to advance goofy beats
canvas.addEventListener("click", () => {
  if (phase === "pra") advancePraBeat();
});
praCaptionWrap.addEventListener("click", () => {
  if (phase === "pra") advancePraBeat();
});

// Dossier page tabs (3 complete CV pages)
dossierTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const idx = Number(tab.dataset.page);
    dossierTabs.forEach((b) => b.classList.toggle("active", Number(b.dataset.page) === idx));
    dossierPages.forEach((p, i) => p.classList.toggle("active", i === idx));
    if (dossierScroll) dossierScroll.scrollTop = 0;
    playPaperSfx(false);
    springs.hairSway.impulse((idx % 2 === 0 ? -1 : 1) * 65);
  });
});

// Interactive Desk Props & Stamp-to-Handover triggers
handoverBtn.addEventListener("click", triggerContractStampAndHandover);
stampTargetBox.addEventListener("click", triggerContractStampAndHandover);

if (downloadCvBtn) {
  downloadCvBtn.addEventListener("click", () => {
    playPaperSfx(true);
  });
}

if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", () => {
    playPaperSfx(false);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText("mochamadrizkyka@gmail.com").catch(() => {});
    }
    copyEmailBtn.classList.add("copied");
    copyEmailTitle.textContent = "copied";
    copyEmailSub.textContent = "copied ✓";
    setTimeout(() => {
      copyEmailBtn.classList.remove("copied");
      copyEmailTitle.textContent = "contact";
      copyEmailSub.textContent = "bdg · id";
    }, 1800);
  });
}

// Scroll wheel during Blackout Stage drives the 2-stage transition into Bab 2
window.addEventListener(
  "wheel",
  (e) => {
    if (phase !== "blackout" || !blackoutReadyToScroll) return;
    e.preventDefault();
    const delta = e.deltaY * 0.00068; // Snappy, smooth scroll fade into Chapter 2!
    blackoutScrollTarget = Math.max(0, Math.min(1, blackoutScrollTarget + delta));
  },
  { passive: false }
);

// Touch swipe support during Blackout Stage
let touchY = 0;
window.addEventListener("touchstart", (e) => {
  if (e.touches.length === 1) touchY = e.touches[0].clientY;
}, { passive: true });
window.addEventListener("touchmove", (e) => {
  if (phase !== "blackout" || !blackoutReadyToScroll || e.touches.length !== 1) return;
  const dy = touchY - e.touches[0].clientY;
  touchY = e.touches[0].clientY;
  blackoutScrollTarget = Math.max(0, Math.min(1, blackoutScrollTarget + dy * 0.0024));
}, { passive: true });

// Keyboard controls + Dev Mode (Ctrl + Shift)
let ctrlShiftArmed = false;
function setDevMode(on, fromParent = false) {
  devMode = Boolean(on);
  document.body.classList.toggle("dev-mode-active", devMode);
  devBadge.hidden = !devMode;
  [jumpPart1Btn, jumpPart2Btn, jumpPart3Btn, jumpBlackoutBtn].forEach((b) => {
    b.hidden = !devMode;
  });
  if (phase === "blackout") updateBlackoutVisuals();
  if (!fromParent && window.parent && window.parent !== window) {
    window.parent.postMessage({ type: "PORTFOLIO_DEV_MODE", active: devMode }, "*");
  }
}

window.addEventListener("keydown", (e) => {
  if ((e.ctrlKey && e.key === "Shift") || (e.shiftKey && e.key === "Control")) {
    if (!e.repeat && !ctrlShiftArmed) {
      ctrlShiftArmed = true;
      setDevMode(!devMode);
    }
    return;
  }

  if (phase === "pra" && (e.key === "ArrowRight" || e.key === " " || e.key === "Enter")) {
    e.preventDefault();
    advancePraBeat();
  } else if (phase === "pra" && devMode && e.key === "ArrowLeft" && praBeatIdx > 0) {
    e.preventDefault();
    praBeatIdx -= 1;
    applyPraBeat(praBeatIdx);
  } else if (phase === "blackout" && blackoutReadyToScroll) {
    if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
      e.preventDefault();
      blackoutScrollTarget = Math.min(1, blackoutScrollTarget + 0.14);
    } else if (e.key === "ArrowUp" || e.key === "PageUp") {
      e.preventDefault();
      blackoutScrollTarget = Math.max(0, blackoutScrollTarget - 0.14);
    }
  }
});

window.addEventListener("keyup", (e) => {
  if (e.key === "Control" || e.key === "Shift") ctrlShiftArmed = false;
});

jumpPart1Btn.addEventListener("click", () => enterPart1(0));
jumpPart2Btn.addEventListener("click", enterPart2Dossier);
jumpPart3Btn.addEventListener("click", startPart3Twist);
jumpBlackoutBtn.addEventListener("click", () => {
  enterBlackoutScrollStage();
  blackoutReadyToScroll = true;
  scrollDownCue.classList.add("visible");
});

// Seamless standby activation & volume swell when revealed from Cover cinematic intro!
window.addEventListener("message", (e) => {
  if (!e.data || typeof e.data !== "object") return;
  if (e.data.type === "PORTFOLIO_DEV_MODE") {
    setDevMode(Boolean(e.data.active), true);
  } else if (e.data.type === "PORTFOLIO_SET_SOUND") {
    audioOn = Boolean(e.data.enabled);
    if (soundBtn) soundBtn.textContent = audioOn ? "SOUND: ON" : "SOUND: OFF";
    try { localStorage.setItem("portfolio_sound_pref", audioOn ? "on" : "off"); } catch (_) {}
    if (audioOn) {
      if (!isPaused) startAudioEngine();
    } else {
      stopAudioEngine();
    }
  } else if (e.data.type === "PORTFOLIO_DEV_ACTION") {
    if (e.data.action === "ch1_p1") enterPart1(0);
    else if (e.data.action === "ch1_p2") enterPart2Dossier();
    else if (e.data.action === "ch1_p3") startPart3Twist();
    else if (e.data.action === "ch1_blackout") {
      enterBlackoutScrollStage();
      blackoutReadyToScroll = true;
      scrollDownCue.classList.add("visible");
    }
  } else if (e.data.type === "PORTFOLIO_PAUSE") {
    isPaused = Boolean(e.data.paused);
    if (isPaused) {
      if (actx && actx.state === "running") actx.suspend().catch(() => {});
    } else {
      lastTime = performance.now();
      if (actx && actx.state === "suspended" && audioOn) actx.resume().catch(() => {});
    }
  } else if (e.data.type === "CH1_SET_STANDBY_VOLUME") {
    const level = Math.max(0, Math.min(1, Number(e.data.level) || 0));
    standbyVol = level;
    audioOn = e.data.soundOn !== false;
    if (level > 0.005) {
      ensureLoopRunning();
    }
    if (audioOn && level > 0.01) {
      try {
        startAudioEngine();
        if (actx && masterGain) {
          masterGain.gain.setTargetAtTime(Math.max(0.0001, level * 1.15), actx.currentTime, 0.09);
        }
      } catch (_) {}
    }
  } else if (e.data.type === "CH1_ACTIVATE") {
    isStandby = false;
    standbyVol = 1.0;
    document.body.classList.remove("is-standby");
    ensureLoopRunning();
    try {
      if (localStorage.getItem("portfolio_sound_pref") === "off") audioOn = false;
      else audioOn = true;
    } catch (_) {}
    if (soundBtn) soundBtn.textContent = audioOn ? "SOUND: ON" : "SOUND: OFF";
    if (audioOn) {
      try {
        startAudioEngine();
        if (actx && masterGain) {
          masterGain.gain.setTargetAtTime(1.15, actx.currentTime, 0.14);
        }
      } catch (_) {}
    }
    enterPart1(0);
  }
});

window.addEventListener("resize", () => {
  resizeCanvases();
  if (isStandby && !loopRunning) renderOneStandbyFrame();
});
initFisheyeWebGL();
resizeCanvases();
loadCh1Assets();
if (!isStandby) {
  enterPart1(0);
  requestAnimationFrame(loop);
} else {
  // Render just 1 crisp standby frame once assets settle -> 0% CPU/GPU usage during Cover narration!
  setTimeout(renderOneStandbyFrame, 350);
  setTimeout(renderOneStandbyFrame, 1100);
}
