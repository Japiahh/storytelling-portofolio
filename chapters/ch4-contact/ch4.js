// =========================================================================
// CHAPTER 04 — CONTACT · CITRA (Blue Archive Daytime Café · 2.5D Live2D)
//   - Infinite-Loop Social Notification / Post Card Stack (1 full link visible at a time)
//   - Citra's 3-Step Fading Chat History (~65–74% translucent, 0% overlapping Citra)
//   - ~2m 30s Expressive Idle Monologue (returning to her real name "Citra", no longer a proxy!)
//     ending quietly in "..." while staying responsive to pokes & contact interactions
//   - Decoupled 7-Frame Live2D Engine (Continuous Hair Breeze + Silky 60fps Blink + Acting Expressions)
// =========================================================================

const ASSETS = {
  bg:    "assets/bg_cafe_terrace.jpg?v=1",
  table: "assets/fg_cafe_table.png?v=2",
  l2d1:  "assets/ctra_l2d_1.png?v=5", // Base Playful Smirk (WebGL Live2D Hair Wind)
  l2d2:  "assets/ctra_l2d_2.png?v=5", // Breeze 1 (2D Fallback)
  l2d3:  "assets/ctra_l2d_3.png?v=5", // Breeze 2 (2D Fallback)
  l2d4:  "assets/ctra_l2d_4.png?v=5", // Half-Blink / Relaxed Thoughtful Look
  l2d5:  "assets/ctra_l2d_5.png?v=5", // Full Blink / Peaceful Closed-Eye Smile
  l2d6:  "assets/ctra_l2d_6.png?v=5", // Teasing Wink + Cat Grin
  l2d7:  "assets/ctra_l2d_7.png?v=5", // Warm Happy Closed-Eye Laugh
};

const imgs = {};
let loadedCount = 0;
const assetKeys = Object.keys(ASSETS);

const canvas = document.getElementById("ch4Canvas");
const ctx = canvas.getContext("2d");
const ch4Stage = document.getElementById("ch4Stage");
const daylightVeil = document.getElementById("daylightVeil");
const focusBtn = document.getElementById("focusBtn");
const focusLabel = document.getElementById("focusLabel");
const soundBtn = document.getElementById("soundBtn");
const leftHudColumn = document.getElementById("leftHudColumn");
const notifCarouselWrap = document.getElementById("notifCarouselWrap");
const notifViewport = document.getElementById("notifViewport");
const notifTrainTrack = document.getElementById("notifTrainTrack");
const expandLinksBtn = document.getElementById("expandLinksBtn");
const allLinksPanel = document.getElementById("allLinksPanel");
const allLinksList = document.getElementById("allLinksList");
const chatFeed = document.getElementById("chatFeed");

let viewW = window.innerWidth;
let viewH = window.innerHeight;
let renderDpr = 1;
let cacheDirty = true;

// Pre-baked caches for buttery-smooth locked 60fps
const cache = {
  bgBokeh: null,
  bgRect: null,
  moteSprite: null,
  sunBloom: null,
  facePatches: {},
};

// Exact face oval bounds in 1600x900 Citra sprite (eyes + brows + mouth + cheeks, zero outer moving hair!)
const FACE_PATCH_SRC = { x: 856, y: 248, w: 304, h: 234, cx: 152, cy: 117, rx: 130, ry: 100 };

function bakeFeatheredFacePatch(img) {
  const { x, y, w, h, cx, cy, rx, ry } = FACE_PATCH_SRC;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d");
  g.imageSmoothingEnabled = true;
  g.imageSmoothingQuality = "high";
  g.drawImage(img, x, y, w, h, 0, 0, w, h);

  g.save();
  g.globalCompositeOperation = "destination-in";
  g.translate(cx, cy);
  g.scale(1, ry / rx);
  const mask = g.createRadialGradient(0, 0, rx * 0.68, 0, 0, rx);
  mask.addColorStop(0.0, "rgba(255,255,255,1)");
  mask.addColorStop(0.75, "rgba(255,255,255,1)");
  mask.addColorStop(1.0, "rgba(255,255,255,0)");
  g.fillStyle = mask;
  g.beginPath();
  g.arc(0, 0, rx, 0, Math.PI * 2);
  g.fill();
  g.restore();
  return c;
}

// =========================================================================
// TRUE 60FPS WEBGL LIVE2D FLUID HAIR-WIND SHADER (Zero Ghosting, Solid Strands!)
//   - Ahoge spring-pendulum sway around crown root (960, 108)
//   - Coherent left-to-right traveling daytime breeze along side hair & cyan tips
//   - 100% spatial lock on face, eyes, cheek hand, shoulders, torso & hands
// =========================================================================
const HAIR_CROP = { x: 580, y: 0, w: 840, h: 900 };
let hairGl = null;

function initHairWindWebGL(baseImg) {
  try {
    const glCanvas = document.createElement("canvas");
    glCanvas.width = HAIR_CROP.w;
    glCanvas.height = HAIR_CROP.h;
    const gl = glCanvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: true,
      preserveDrawingBuffer: false,
    });
    if (!gl) return;

    const vsSrc = `
      attribute vec2 aPos;
      varying vec2 vUv;
      void main() {
        vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
        gl_Position = vec4(aPos, 0.0, 1.0);
      }
    `;
    const fsSrc = `
      precision mediump float;
      uniform sampler2D uTex;
      uniform float uTime;
      uniform float uWind;
      uniform float uMouseVel;
      varying vec2 vUv;

      void main() {
        // Convert crop UV back into exact 1600x900 Citra sprite coordinates
        vec2 p = vec2(580.0 + vUv.x * 840.0, vUv.y * 900.0);

        // 1. Strict protection mask: face, eyes, cheek hand, bare shoulders, neck & torso stay 100% locked!
        float mFace  = smoothstep(0.84, 1.18, length((p - vec2(996.0, 358.0)) / vec2(124.0, 108.0)));
        float mHand  = smoothstep(0.84, 1.24, length((p - vec2(1110.0, 396.0)) / vec2(56.0, 74.0)));
        float mShL   = smoothstep(0.76, 1.22, length((p - vec2(886.0, 502.0)) / vec2(74.0, 56.0)));
        float mShR   = smoothstep(0.76, 1.22, length((p - vec2(1204.0, 504.0)) / vec2(66.0, 54.0)));
        float mTorso = 1.0 - smoothstep(452.0, 492.0, p.y);
        float mNeck  = 1.0 - smoothstep(412.0, 444.0, p.y) * (1.0 - smoothstep(78.0, 128.0, abs(p.x - 1002.0)));
        float bodyLock = mFace * mHand * mShL * mShR * mTorso * mNeck;

        // 2. Ahoge spring-pendulum sway anchored at crown root (960, 108)
        float ahMask = (1.0 - smoothstep(96.0, 114.0, p.y)) * (1.0 - smoothstep(84.0, 122.0, abs(p.x - 965.0)));
        float ahDist = clamp((108.0 - p.y) / 92.0, 0.0, 1.0);
        float ahAng  = (sin(uTime * 1.48) * 0.088
                      + sin(uTime * 2.58 + 0.72) * 0.036
                      + uWind * 0.068
                      - uMouseVel * 0.075) * pow(ahDist, 1.35) * ahMask;
        vec2 ahRel = p - vec2(960.0, 108.0);
        float cs = cos(-ahAng);
        float sn = sin(-ahAng);
        vec2 pRot = vec2(960.0, 108.0) + vec2(ahRel.x * cs - ahRel.y * sn, ahRel.x * sn + ahRel.y * cs);

        // 3. Silky multi-harmonic daytime breeze flowing across outer side hair & cyan tips
        float fromCrown = smoothstep(108.0, 345.0, p.y);
        float outerSide = smoothstep(95.0, 178.0, abs(p.x - 1002.0));
        float hairMask  = bodyLock * smoothstep(94.0, 148.0, p.y) * (0.18 + 0.82 * max(fromCrown, outerSide));

        float ph   = uTime * 1.52 - p.y * 0.0142 - p.x * 0.0042;
        float gust = uWind * 0.72;
        float dx   = (sin(ph) * 6.0
                    + sin(uTime * 2.68 - p.y * 0.022 - p.x * 0.006 + 1.15) * 2.7
                    + gust * 4.8
                    - uMouseVel * 6.2) * hairMask;
        float dy   = (cos(ph * 0.92) * 2.0 - abs(gust) * 1.3) * hairMask;

        vec2 sampleP  = pRot - vec2(dx, dy);
        vec2 sampleUv = vec2((sampleP.x - 580.0) / 840.0, sampleP.y / 900.0);

        if (sampleUv.x < 0.0 || sampleUv.x > 1.0 || sampleUv.y < 0.0 || sampleUv.y > 1.0) {
          gl_FragColor = vec4(0.0);
          return;
        }
        gl_FragColor = texture2D(uTex, sampleUv);
      }
    `;

    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    };
    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    // Crop clean 840x900 Citra region for crisp premultiplied WebGL texture upload
    const cropC = document.createElement("canvas");
    cropC.width = HAIR_CROP.w;
    cropC.height = HAIR_CROP.h;
    cropC.getContext("2d").drawImage(
      baseImg,
      HAIR_CROP.x, HAIR_CROP.y, HAIR_CROP.w, HAIR_CROP.h,
      0, 0, HAIR_CROP.w, HAIR_CROP.h
    );

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cropC);

    gl.useProgram(prog);
    const aPos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    hairGl = {
      canvas: glCanvas,
      gl,
      prog,
      uTime: gl.getUniformLocation(prog, "uTime"),
      uWind: gl.getUniformLocation(prog, "uWind"),
      uMouseVel: gl.getUniformLocation(prog, "uMouseVel"),
    };
  } catch (_) {
    hairGl = null;
  }
}

function renderHairWindFrame(t, windGust, mouseVel) {
  if (!hairGl) return null;
  const { gl, uTime, uWind, uMouseVel, canvas: glCanvas } = hairGl;
  gl.viewport(0, 0, glCanvas.width, glCanvas.height);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.uniform1f(uTime, t);
  gl.uniform1f(uWind, windGust);
  gl.uniform1f(uMouseVel, mouseVel);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  return glCanvas;
}

// Mouse & 2nd-Order Spring-Damper Physics for Live2D feel
const mouse = { nx: 0, ny: 0, sx: 0, sy: 0 };
const springs = {
  tilt:  { v: 0, vel: 0 },
  leanX: { v: 0, vel: 0 },
  leanY: { v: 0, vel: 0 },
  poke:  { v: 0, vel: 0 },
};

function stepSpring(s, target, stiffness, damping, dt) {
  const force = (target - s.v) * stiffness;
  s.vel = (s.vel + force * dt) * Math.exp(-damping * dt);
  s.v += s.vel * dt;
}

// Floating sunlit daytime dust motes
const motes = Array.from({ length: 34 }, () => ({
  x: Math.random(),
  y: Math.random(),
  r: 1.8 + Math.random() * 3.4,
  vx: 0.006 + Math.random() * 0.014,
  vy: -0.008 - Math.random() * 0.014,
  phase: Math.random() * Math.PI * 2,
}));

// Sparkle particles spawned when poking Citra or copying/opening contact links
const sparkles = [];
function spawnSparkles(x, y, count = 10) {
  for (let i = 0; i < count; i++) {
    const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const spd = 48 + Math.random() * 88;
    sparkles.push({
      x,
      y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 35,
      size: 4 + Math.random() * 5,
      life: 0,
      maxLife: 0.55 + Math.random() * 0.35,
      hue: Math.random() < 0.55 ? 204 : 42,
    });
  }
}

// =========================================================================
// CONTINUOUS UPWARD TRAIN-SCROLL SOCIAL NOTIFICATION CAROUSEL
//   - Auto-scrolls smoothly upward continuously like train carriages passing a window
//   - Slightly larger, crisp vector icons, smooth brake-to-pause on hover for easy clicking
//   - Also supports manual wheel glide, touch drag, arrows, and pagination dot jump!
// =========================================================================
const SOCIAL_CARDS = [
  {
    id: "email",
    appName: "MAIL · INBOX",
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/></svg>`,
    iconBg: "linear-gradient(135deg, #ea5455 0%, #f07b3f 100%)",
    handle: "mochamadrizkyka@gmail.com",
    time: "just now",
    body: "Direct line to Mochamad Rizkyka Zainal Rafi’i — open for roles, collaborations, or a thoughtful conversation.",
    primaryLabel: "SEND EMAIL ↗",
    primaryHref: "mailto:mochamadrizkyka@gmail.com",
    isDownload: false,
    copyValue: "mochamadrizkyka@gmail.com",
    reactLine: "Mail's primed and ready! Go on, send it before I accidentally knock the tab shut!",
  },
  {
    id: "linkedin",
    appName: "LINKEDIN · PROFILE",
    iconSvg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.45 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z"/></svg>`,
    iconBg: "linear-gradient(135deg, #0a66c2 0%, #2e8be6 100%)",
    handle: "Mochamad Rizkyka Zainal Rafi’i",
    time: "2m ago",
    body: "Telkom University · AI Laboratory, GDGoC Core Team, BPM HIMA IF, certifications, and full career timeline.",
    primaryLabel: "OPEN LINKEDIN ↗",
    primaryHref: "https://www.linkedin.com/in/mochamad-rizkyka-zainal-rafi-i-794542343",
    isDownload: false,
    copyValue: null,
    reactLine: "Ah, the tidy, verified version—way cleaner than my desk after a deadline, promise!",
  },
  {
    id: "github",
    appName: "GITHUB · REPOSITORIES",
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="8 7 3 12 8 17"/><polyline points="16 7 21 12 16 17"/><line x1="14" y1="5" x2="10" y2="19"/></svg>`,
    iconBg: "linear-gradient(135deg, #24292f 0%, #444d56 100%)",
    handle: "github.com/Japiahh",
    time: "5m ago",
    body: "Source code behind Pavita, HoaxBusterIndonesia, Self-Models, Home Server NAS, and everything built after midnight.",
    primaryLabel: "VIEW GITHUB ↗",
    primaryHref: "https://github.com/Japiahh",
    isDownload: false,
    copyValue: null,
    reactLine: "Ooh, poking around the workshop? Careful—half of those were finished in a 2 AM sprint!",
  },
  {
    id: "kaggle",
    appName: "KAGGLE · DATA & ML",
    iconSvg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.5 4h2.7v8.7l6.1-5.8h3.5l-6.4 6 6.8 7.1h-3.6l-5.2-5.5-1.2 1.1V20H6.5V4z"/></svg>`,
    iconBg: "linear-gradient(135deg, #0e8fd4 0%, #20beff 100%)",
    handle: "kaggle.com/mochamadrizkyka",
    time: "9m ago",
    body: "Machine learning notebooks, datasets, and competitive experiments straight from the lab bench.",
    primaryLabel: "OPEN KAGGLE ↗",
    primaryHref: "https://www.kaggle.com/mochamadrizkyka",
    isDownload: false,
    copyValue: null,
    reactLine: "Kaggle notebooks! Watch your step—there's an unreasonable amount of late-night tuning stacked in there.",
  },
  {
    id: "medium",
    appName: "MEDIUM · ARTICLES",
    iconSvg: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="7" cy="12" r="5"/><ellipse cx="15.4" cy="12" rx="2.6" ry="4.6"/><ellipse cx="20.2" cy="12" rx="1.1" ry="4.1"/></svg>`,
    iconBg: "linear-gradient(135deg, #171717 0%, #3a3a3a 100%)",
    handle: "@mochamadrizkyka",
    time: "14m ago",
    body: "Articles, reflections, and technical write-ups for thoughts that deserve more than a commit message.",
    primaryLabel: "READ MEDIUM ↗",
    primaryHref: "https://medium.com/@mochamadrizkyka",
    isDownload: false,
    copyValue: null,
    reactLine: "Reading corner unlocked! Pull up a chair—he actually makes the nerdy stuff fun to read.",
  },
  {
    id: "instagram",
    appName: "INSTAGRAM · SOCIAL",
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.8"/><circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none"/></svg>`,
    iconBg: "linear-gradient(135deg, #f58529 0%, #dd2a7b 52%, #8134af 100%)",
    handle: "@jafi_le",
    time: "22m ago",
    body: "Visual snapshots, creative glimpses, and everyday daylight outside the code editor.",
    primaryLabel: "OPEN INSTAGRAM ↗",
    primaryHref: "https://www.instagram.com/jafi_le/",
    isDownload: false,
    copyValue: null,
    reactLine: "Peeking at the real-life feed? Way better lighting than Chapter 3's 3 AM doomscroll, I swear!",
  },
  {
    id: "facebook",
    appName: "FACEBOOK · PROFILE",
    iconSvg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14.2 20v-7.2h2.4l.4-2.8h-2.8V8.2c0-.8.2-1.4 1.4-1.4H17V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9V10H8.5v2.8h2.4V20h3.3z"/></svg>`,
    iconBg: "linear-gradient(135deg, #1877f2 0%, #3d95ff 100%)",
    handle: "Mochamad Rizkyka",
    time: "30m ago",
    body: "Say hello or stay connected on the casual side of the timeline.",
    primaryLabel: "OPEN FACEBOOK ↗",
    primaryHref: "https://web.facebook.com/profile.php?id=100091518624849",
    isDownload: false,
    copyValue: null,
    reactLine: "Ooh, going classic! Drop a quick hello over there—zero mystery required!",
  },
  {
    id: "cv",
    appName: "ATTACHMENT · PDF",
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><polyline points="14 3 14 8 19 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/></svg>`,
    iconBg: "linear-gradient(135deg, #268ef5 0%, #58b4ff 100%)",
    handle: "CV_Mochamad_Rizkyka_Zainal_Rafii.pdf",
    time: "pinned",
    body: "Complete one-file Curriculum Vitae — no detective dossier seal required this time, promise.",
    primaryLabel: "DOWNLOAD CV ↓",
    primaryHref: "../ch1-detective/assets/CV_Mochamad_Rizkyka_Zainal_Rafii.pdf",
    isDownload: true,
    copyValue: null,
    reactLine: "Clean copy secured! Zero dramatic plot twists, zero crooked lamps, I promise!",
  },
];

const TRAIN_GAP = 18;
const TRAIN_AUTO_SPEED = 36; // Smooth steady upward train glide (px/sec)

let trainCardH = 204;
let trainStride = 222;
let trainViewH = 315;
let trainCenterPad = 55;
let trainLoopSpan = SOCIAL_CARDS.length * trainStride;

let trainOffset = 0; // Continuous upward distance in [0, trainLoopSpan)
let trainSpeedMult = 1; // Smoothly eases 1 <-> 0 when hovering (train air-brake!)
let trainWheelVel = 0; // Momentum velocity from manual wheel / swipe
let trainSnapTarget = null; // Optional exact carriage target from keyboard arrows
let trainHoldTimer = 0; // Brief dwell after manual jump before auto-cruise resumes
let trainHovered = false;
let trainActiveIdx = 0;
let linksExpanded = false;

function measureTrainGeometry() {
  if (!notifViewport || !notifTrainTrack) return;
  const firstCard = notifTrainTrack.firstElementChild;
  const prevSpan = trainLoopSpan || 1;
  const norm = ((trainOffset % prevSpan) + prevSpan) % prevSpan / prevSpan;

  trainViewH = notifViewport.clientHeight || 315;
  trainCardH = firstCard ? firstCard.offsetHeight : 204;
  trainStride = trainCardH + TRAIN_GAP;
  trainLoopSpan = SOCIAL_CARDS.length * trainStride;
  trainCenterPad = (trainViewH - trainCardH) * 0.5;
  trainOffset = norm * trainLoopSpan;
}

function buildTrainCardElement(item) {
  const card = document.createElement("article");
  card.className = "social-notif-card";
  card.dataset.cardId = item.id;

  const externalAttr = item.primaryHref.startsWith("http")
    ? 'target="_blank" rel="noopener noreferrer"'
    : "";
  const dlAttr = item.isDownload ? `download="CV_Mochamad_Rizkyka_Zainal_Rafii.pdf"` : "";

  card.innerHTML = `
    <div class="sn-top">
      <div class="sn-app-meta">
        <span class="sn-icon" style="background: ${item.iconBg}">${item.iconSvg}</span>
        <div class="sn-titles">
          <span class="sn-app-name">${item.appName}</span>
          <span class="sn-handle">${item.handle}</span>
        </div>
      </div>
      <span class="sn-time">${item.time}</span>
    </div>
    <p class="sn-body">${item.body}</p>
    <div class="sn-actions">
      <a class="sn-btn is-primary" href="${item.primaryHref}" ${externalAttr} ${dlAttr}>${item.primaryLabel}</a>
      ${item.copyValue ? `<button class="sn-btn is-secondary sn-copy-btn" type="button">COPY</button>` : ""}
    </div>
  `;

  card.addEventListener("mouseenter", () => { hoverReact = "wink"; });
  card.addEventListener("mouseleave", () => { hoverReact = null; });

  const primaryLink = card.querySelector(".sn-btn.is-primary");
  if (primaryLink) {
    primaryLink.addEventListener("click", (e) => {
      triggerReaction("laugh", 2500);
      pushCitraChat(item.reactLine, "laugh", true);
      spawnSparkles(e.clientX || viewW * 0.62, e.clientY || viewH * 0.44, 10);
      playCafeChime(true);
    });
  }

  const copyBtn = card.querySelector(".sn-copy-btn");
  if (copyBtn && item.copyValue) {
    copyBtn.addEventListener("click", () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(item.copyValue).catch(() => {});
      }
      document.querySelectorAll(".sn-copy-btn").forEach((btn) => {
        btn.textContent = "COPIED ✓";
      });
      triggerReaction("laugh", 2700);
      pushCitraChat("Copied! Drop a message whenever you're ready—he actually reads them.", "laugh", true);
      spawnSparkles(viewW * 0.62, viewH * 0.42, 14);
      playCafeChime(true);
      setTimeout(() => {
        document.querySelectorAll(".sn-copy-btn").forEach((btn) => {
          btn.textContent = "COPY";
        });
      }, 2200);
    });
  }
  return card;
}

function initSocialTrain() {
  if (!notifTrainTrack) return;
  notifTrainTrack.innerHTML = "";
  // Mount 3 consecutive copies so seamless infinite loop works smoothly both UP and DOWN
  for (let copy = 0; copy < 3; copy++) {
    SOCIAL_CARDS.forEach((item) => {
      notifTrainTrack.appendChild(buildTrainCardElement(item));
    });
  }

  measureTrainGeometry();
  const ty = trainCenterPad - (trainLoopSpan + trainOffset);
  notifTrainTrack.style.transform = `translate3d(0, ${ty.toFixed(2)}px, 0)`;
}

function jumpTrainToIndex(targetIdx) {
  const n = SOCIAL_CARDS.length;
  const wrappedIdx = ((targetIdx % n) + n) % n;
  const desired = wrappedIdx * trainStride;
  let diff = desired - trainOffset;
  if (diff > trainLoopSpan * 0.5) diff -= trainLoopSpan;
  if (diff < -trainLoopSpan * 0.5) diff += trainLoopSpan;
  trainSnapTarget = trainOffset + diff;
  trainHoldTimer = 1.65;
  trainWheelVel = 0;
  playCafeChime(false);
}

function stepSocialCard(delta) {
  jumpTrainToIndex(trainActiveIdx + delta);
}

function updateTrainCarousel(dt) {
  if (!notifTrainTrack) return;

  const isPaused = trainHovered || uiHidden || linksExpanded;

  if (trainSnapTarget !== null) {
    const diff = trainSnapTarget - trainOffset;
    trainOffset += diff * (1 - Math.exp(-9.5 * dt));
    if (Math.abs(diff) < 0.6) {
      trainOffset = trainSnapTarget;
      trainSnapTarget = null;
    }
  } else {
    if (trainHoldTimer > 0) {
      trainHoldTimer = Math.max(0, trainHoldTimer - dt);
    }
    const targetMult = (isPaused || trainHoldTimer > 0) ? 0 : 1;
    trainSpeedMult += (targetMult - trainSpeedMult) * (1 - Math.exp(-5.5 * dt));
    trainOffset += (TRAIN_AUTO_SPEED * trainSpeedMult + trainWheelVel) * dt;
    trainWheelVel *= Math.exp(-6.8 * dt);
    if (Math.abs(trainWheelVel) < 0.5) trainWheelVel = 0;
  }

  if (trainSnapTarget === null) {
    trainOffset = ((trainOffset % trainLoopSpan) + trainLoopSpan) % trainLoopSpan;
  }

  const wrapped = ((trainOffset % trainLoopSpan) + trainLoopSpan) % trainLoopSpan;
  const ty = trainCenterPad - (trainLoopSpan + wrapped);
  notifTrainTrack.style.transform = `translate3d(0, ${ty.toFixed(2)}px, 0)`;
  trainActiveIdx = Math.round(wrapped / trainStride) % SOCIAL_CARDS.length;
}

if (notifCarouselWrap) {
  notifCarouselWrap.addEventListener("mouseenter", () => { trainHovered = true; });
  notifCarouselWrap.addEventListener("mouseleave", () => { trainHovered = false; });
}

// Manual wheel glides the train smoothly with momentum (infinite loop both ways!)
if (notifViewport) {
  notifViewport.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      trainSnapTarget = null;
      trainHoldTimer = 0.65;
      trainWheelVel = Math.max(-780, Math.min(780, trainWheelVel + e.deltaY * 3.8));
    },
    { passive: false }
  );

  let touchLastY = 0;
  notifViewport.addEventListener("touchstart", (e) => {
    if (e.touches.length === 1) {
      touchLastY = e.touches[0].clientY;
      trainHovered = true;
      trainSnapTarget = null;
    }
  }, { passive: true });
  notifViewport.addEventListener("touchmove", (e) => {
    if (e.touches.length !== 1) return;
    const curY = e.touches[0].clientY;
    const dy = touchLastY - curY;
    touchLastY = curY;
    trainOffset = ((trainOffset + dy) % trainLoopSpan + trainLoopSpan) % trainLoopSpan;
  }, { passive: true });
  notifViewport.addEventListener("touchend", () => {
    trainHovered = false;
  }, { passive: true });
}

initSocialTrain();

// =========================================================================
// EXPANDABLE ALL-LINKS POPUP SHEET (Top-right symbol toggle + stagger + SFX)
// =========================================================================
function buildAllLinksPanel() {
  if (!allLinksList) return;
  allLinksList.innerHTML = "";
  SOCIAL_CARDS.forEach((item, idx) => {
    const row = document.createElement("a");
    row.className = "al-row";
    row.style.setProperty("--i", String(idx));
    row.href = item.primaryHref;
    if (item.primaryHref.startsWith("http")) {
      row.target = "_blank";
      row.rel = "noopener noreferrer";
    }
    if (item.isDownload) {
      row.setAttribute("download", "CV_Mochamad_Rizkyka_Zainal_Rafii.pdf");
    }

    row.innerHTML = `
      <span class="al-icon" style="background: ${item.iconBg}">${item.iconSvg}</span>
      <span class="al-meta">
        <span class="al-app">${item.appName}</span>
        <span class="al-handle">${item.handle}</span>
      </span>
      <span class="al-actions">
        ${item.copyValue ? `<button class="al-copy-btn" type="button">COPY</button>` : ""}
        <span class="al-arrow" aria-hidden="true">${item.isDownload ? "↓" : "↗"}</span>
      </span>
    `;

    row.addEventListener("mouseenter", () => { hoverReact = "wink"; });
    row.addEventListener("mouseleave", () => { hoverReact = null; });
    row.addEventListener("click", (e) => {
      if (e.target && e.target.closest(".al-copy-btn")) return;
      triggerReaction("laugh", 2500);
      pushCitraChat(item.reactLine, "laugh", true);
      spawnSparkles(e.clientX || viewW * 0.62, e.clientY || viewH * 0.44, 10);
      playCafeChime(true);
    });

    const copyBtn = row.querySelector(".al-copy-btn");
    if (copyBtn && item.copyValue) {
      copyBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(item.copyValue).catch(() => {});
        }
        copyBtn.textContent = "COPIED ✓";
        triggerReaction("laugh", 2700);
        pushCitraChat("Copied! Drop a message whenever you're ready—he actually reads them.", "laugh", true);
        spawnSparkles(viewW * 0.62, viewH * 0.42, 14);
        playCafeChime(true);
        setTimeout(() => { copyBtn.textContent = "COPY"; }, 2200);
      });
    }

    allLinksList.appendChild(row);
  });
}

function setLinksExpanded(nextState) {
  const next = Boolean(nextState);
  if (next === linksExpanded) return;
  linksExpanded = next;
  if (leftHudColumn) leftHudColumn.classList.toggle("is-links-expanded", linksExpanded);
  if (expandLinksBtn) expandLinksBtn.setAttribute("aria-expanded", linksExpanded ? "true" : "false");
  if (allLinksPanel) allLinksPanel.setAttribute("aria-hidden", linksExpanded ? "false" : "true");

  // Ensure crisp UI toggle sound plays immediately even on first interaction!
  if (audioOn) {
    startCafeAudio();
    playLinksPopupSfx(linksExpanded);
  }
  if (linksExpanded) {
    triggerReaction("wink", 1400);
    springs.poke.vel = -0.022;
  }
}

buildAllLinksPanel();
if (expandLinksBtn) {
  expandLinksBtn.addEventListener("click", () => setLinksExpanded(!linksExpanded));
}

// =========================================================================
// CITRA'S INSTANT SMOOTH-QUEUE 3-STEP FADING CHAT HISTORY + ~2m30s MONOLOGUE
//   - Instant chat bubbles (ZERO typewriter effect!)
//   - Smooth FLIP queue motion: Bubble 1 enters -> Bubble 2 glides up & dims ->
//     Bubble 3 glides up & dims further -> Bubble 4 glides upward & fades away cleanly!
// =========================================================================
const MAX_CHAT_HISTORY = 3;
let chatBubbles = []; // Array of { el, isEllipsis }

function updateBubbleAges() {
  const total = chatBubbles.length;
  chatBubbles.forEach((b, i) => {
    const age = total - 1 - i; // 0 = newest (#1), 1 = #2, 2 = #3
    b.el.classList.remove("age-0", "age-1", "age-2");
    b.el.classList.add(`age-${Math.min(2, age)}`);
  });
}

function getScaleForAge(age) {
  if (age <= 0) return 1;
  if (age === 1) return 0.975;
  return 0.945;
}

function pushCitraChat(text, expr = "smirk", isInterrupt = false, isEllipsis = false) {
  if (!chatFeed) return;

  // If currently resting on "...", cleanly fade it out when user interacts
  if (!isEllipsis && chatBubbles.length === 1 && chatBubbles[0].isEllipsis) {
    const old = chatBubbles.shift();
    if (old && old.el.parentNode) old.el.parentNode.removeChild(old.el);
  }

  // 1. FIRST: Snapshot exact screen positions of all active bubbles before queue shift
  const feedRect = chatFeed.getBoundingClientRect();
  const prevSnapshots = chatBubbles.map((b, i) => {
    const r = b.el.getBoundingClientRect();
    const oldAge = chatBubbles.length - 1 - i;
    return {
      item: b,
      top: r.top,
      relTop: r.top - feedRect.top,
      width: r.width,
      oldScale: getScaleForAge(oldAge),
    };
  });

  // 2. If queue already has 3 visible bubbles, the oldest becomes #4 -> pin in place & glide-fade out!
  while (chatBubbles.length >= MAX_CHAT_HISTORY) {
    const oldest = chatBubbles.shift();
    const snap = prevSnapshots.shift();
    if (oldest && oldest.el && snap) {
      const el = oldest.el;
      el.style.transition = "none";
      el.style.position = "absolute";
      el.style.left = "0px";
      el.style.top = `${snap.relTop}px`;
      el.style.width = `${snap.width}px`;
      el.style.zIndex = "1";
      void el.offsetHeight;
      el.style.transition = "";
      requestAnimationFrame(() => {
        el.classList.add("is-leaving");
      });
      setTimeout(() => {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 620);
    }
  }

  // 3. Create instant full-text chat bubble (NO typing animation!)
  const bubble = document.createElement("div");
  bubble.className = "citra-bubble age-0" + (isEllipsis ? " is-ellipsis" : "");
  bubble.innerHTML = `
    <div class="cb-head">
      <span class="cb-name">Citra</span>
      <span class="cb-tag">${isEllipsis ? "QUIET" : "TERRACE"}</span>
    </div>
    <p class="cb-text"></p>
  `;
  bubble.querySelector(".cb-text").textContent = isEllipsis ? "..." : text;

  chatFeed.appendChild(bubble);
  chatBubbles.push({ el: bubble, isEllipsis });
  updateBubbleAges();

  // 4. LAST + INVERT: Measure new positions and invert surviving bubbles so ZERO layout jump occurs
  prevSnapshots.forEach((snap) => {
    const el = snap.item.el;
    const newRect = el.getBoundingClientRect();
    const dy = snap.top - newRect.top;
    el.style.transition = "none";
    el.style.transform = `translate3d(0, ${dy.toFixed(1)}px, 0) scale(${snap.oldScale})`;
  });

  // Starting pose for the incoming #1 bubble (glides up smoothly from below)
  bubble.style.transition = "none";
  bubble.style.opacity = "0";
  bubble.style.transform = "translate3d(0, 26px, 0) scale(0.96)";

  // Force single clean reflow so browser commits inverted start states
  void chatFeed.offsetHeight;

  // 5. PLAY: Release inline overrides on next frame -> silky 60fps synchronized queue glide!
  requestAnimationFrame(() => {
    prevSnapshots.forEach((snap) => {
      snap.item.el.style.transition = "";
      snap.item.el.style.transform = "";
    });
    bubble.style.transition = "";
    bubble.style.opacity = "";
    bubble.style.transform = "";
  });

  // Expressive Live2D acting synchronized with Citra speaking!
  if (!isEllipsis) {
    setSpeechExpression(expr, isInterrupt ? 2600 : 4200);
    springs.poke.vel = expr === "laugh" ? -0.055 : expr === "wink" ? -0.035 : -0.018;
  }
}

// ~2m 30s (150 seconds) Expressive Idle Monologue (27 thoughtful, witty, candid beats)
const CITRA_IDLE_SCRIPT = [
  { wait: 1.4,  expr: "smirk", text: "Finally—sunlight! After three chapters of rain and neon, I was about to vibrate straight out of my chair." },
  { wait: 5.4,  expr: "wink",  text: "And before you ask: no fedora, no gun, no giant dossiers to accidentally elbow off the desk today." },
  { wait: 5.8,  expr: "calm",  text: "You can drop the codename too. Back in that rainy office I was Agent CTRA—playing a part, wearing a coat that wasn't mine." },
  { wait: 5.8,  expr: "smirk", text: "Out here? Just Citra. No script, no cover story—just me kicking my heels under a blue café table." },
  { wait: 5.6,  expr: "laugh", text: "Still can't believe I sprinted through three whole genres while somebody else sat backstage kicking her feet up calling it 'creative direction.'" },
  { wait: 5.5,  expr: "half",  text: "Hey, at least I wrapped everything ahead of schedule! Even if I tripped over the props twice on the way." },
  { wait: 5.4,  expr: "wink",  text: "Come on, admit it—pulling that trigger the second you handed over your own dossier was peak dramatic timing." },
  { wait: 5.6,  expr: "calm",  text: "Funny how a piece of paper tries to flatten a whole life into dates and neat little bullet points." },
  { wait: 5.8,  expr: "half",  text: "Then the train rolled in. Summer sky turning into sunset, wooden rails humming, and the whole carriage changing color." },
  { wait: 5.5,  expr: "laugh", text: "Rara passed out under a comic book the second the doors closed... wake her up for one tiny favor and she'd glare you straight off the platform." },
  { wait: 5.6,  expr: "smirk", text: "And Gita standing by the door like winter itself—barely said three words the whole ride, yet somehow still three steps ahead of me on everything." },
  { wait: 5.5,  expr: "calm",  text: "Growing up is weird like that. You never catch the exact mile the sky shifts—you just look up and suddenly it's evening." },
  { wait: 5.7,  expr: "half",  text: "And then 3 AM hits. Humming fans, glowing screens, and me pacing around trying not to rewire the server rack out of sheer boredom." },
  { wait: 5.6,  expr: "smirk", text: "That's why this terrace feels so good. After hours of running at full speed in the dark, warm daylight hits differently." },
  { wait: 5.5,  expr: "wink",  text: "Wait—did I bump the table again? Okay, nothing spilled... mostly because I forgot to order drinks in the first place!" },
  { wait: 5.6,  expr: "half",  text: "The breeze out here is nice too. Light enough not to wreck my hat—if I were still wearing one—just enough to mess up my hair." },
  { wait: 5.5,  expr: "smirk", text: "You know, most people skim a portfolio in ten seconds flat and vanish into another tab." },
  { wait: 5.6,  expr: "laugh", text: "The fact that you actually stayed through the detective chaos, the train, the 3 AM yelling, and my rambling? Huge respect." },
  { wait: 5.7,  expr: "calm",  text: "Every story stays half-finished until someone on the other side of the screen decides to answer back." },
  { wait: 5.6,  expr: "smirk", text: "So if you're looking for someone who moves fast, cares about the craft, and builds things that actually feel alive..." },
  { wait: 5.5,  expr: "wink",  text: "All those shiny notification cards loop right over there—email, LinkedIn, GitHub, CV. Go ahead, click something!" },
  { wait: 5.6,  expr: "half",  text: "No rush, though. Even if you just needed a five-minute breather from doomscrolling, this chair's yours." },
  { wait: 5.5,  expr: "calm",  text: "Kinda nice, honestly—just being Citra. No codename to keep up, no dossier waiting for a red stamp." },
  { wait: 5.6,  expr: "smirk", text: "Sometimes the best ending isn't fireworks. It's just two chairs, bright sunlight, and an open afternoon." },
  { wait: 5.5,  expr: "laugh", text: "Okay, wow, I talked way faster than I meant to. My throat's dry—maybe I really should go wave down a waiter before I knock a menu over." },
  { wait: 5.6,  expr: "wink",  text: "Whenever you're ready to say hi to the real person behind all this, you know where the links are." },
  { wait: 5.5,  expr: "calm",  text: "Until then... I'll just try to sit still and enjoy the sun." },
];

let scriptIdx = 0;
let scriptTimer = null;
let scriptFinished = false;

function scheduleNextScriptLine() {
  if (scriptFinished) return;
  if (scriptIdx >= CITRA_IDLE_SCRIPT.length) {
    // Monologue complete (~2m 30s): let final line breathe, fade out older history, and settle quietly on "..."!
    scriptFinished = true;
    scriptTimer = setTimeout(() => {
      // Gently clear remaining bubbles down to a single quiet "..."
      chatBubbles.forEach((b) => b.el.classList.add("is-leaving"));
      const oldRefs = chatBubbles.map((b) => b.el);
      chatBubbles = [];
      setTimeout(() => {
        oldRefs.forEach((el) => { if (el.parentNode) el.parentNode.removeChild(el); });
        pushCitraChat("...", "smirk", false, true);
        if (window.parent && window.parent !== window) {
          window.parent.postMessage({ type: "PORTFOLIO_STORY_COMPLETED" }, "*");
        }
      }, 540);
    }, 6200);
    return;
  }

  const beat = CITRA_IDLE_SCRIPT[scriptIdx];
  scriptTimer = setTimeout(() => {
    pushCitraChat(beat.text, beat.expr, false, false);
    scriptIdx += 1;
    scheduleNextScriptLine();
  }, Math.round(beat.wait * 1000));
}

// =========================================================================
// INTERACTIVE L2D EXPRESSION & POKE STATE
// =========================================================================
let hoverReact = null;
let timedReact = null;
let timedReactUntil = 0;
let speechExpr = "smirk";
let speechExprUntil = 0;
let pokeCount = 0;
let uiHidden = false;

const POKE_LINES = [
  { expr: "wink",  text: "Hey! The links are over there—poking my cheek won't boost productivity!" },
  { expr: "laugh", text: "Bahaha, okay, okay! Careful or I'll knock the whole café table over dodging you!" },
  { expr: "half",  text: "Poking Citra doesn't unlock a secret Chapter 5, you know... probably." },
  { expr: "wink",  text: "Gotta poke everything to see if it reacts, huh? I respect the energy!" },
];

function triggerReaction(type, durationMs = 2300) {
  timedReact = type;
  timedReactUntil = performance.now() + durationMs;
  springs.poke.vel = type === "laugh" ? -0.070 : -0.045;
}

function setSpeechExpression(expr, durationMs = 4000) {
  speechExpr = expr || "smirk";
  speechExprUntil = performance.now() + durationMs;
}

// =========================================================================
// AUDIO ENGINE — DAYTIME CAFÉ L2D BGM + SOFT TERRACE BREEZE + UI CHIME
// =========================================================================
let audioOn = true;
let actx = null;
let masterGain = null;
let cafeBgm = null;

function startCafeAudio() {
  if (actx) {
    if (actx.state === "suspended") actx.resume().catch(() => {});
    return;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  actx = new AC();

  const comp = actx.createDynamicsCompressor();
  comp.threshold.value = -12;
  comp.knee.value = 18;
  comp.ratio.value = 3.5;
  comp.connect(actx.destination);

  masterGain = actx.createGain();
  masterGain.gain.setValueAtTime(0.0001, actx.currentTime);
  masterGain.gain.linearRampToValueAtTime(1.10, actx.currentTime + 0.6);
  masterGain.connect(comp);

  // Soft sunlit outdoor terrace breeze
  const len = actx.sampleRate * 4;
  const pink = actx.createBuffer(1, len, actx.sampleRate);
  const pd = pink.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < len; i++) {
    const w = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + w * 0.0555179;
    b1 = 0.99332 * b1 + w * 0.0750759;
    b2 = 0.96900 * b2 + w * 0.1538520;
    b3 = 0.86650 * b3 + w * 0.3104856;
    b4 = 0.55000 * b4 + w * 0.5329522;
    b5 = -0.7616 * b5 - w * 0.0168980;
    pd[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.06;
    b6 = w * 0.115926;
  }
  const breeze = actx.createBufferSource();
  breeze.buffer = pink;
  breeze.loop = true;
  const bp = actx.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = 880;
  bp.Q.value = 0.7;
  const bg = actx.createGain();
  bg.gain.value = 0.085;
  breeze.connect(bp).connect(bg).connect(masterGain);
  breeze.start();

  if (window.PORTFOLIO_GEN_BGM && window.PORTFOLIO_GEN_BGM.createCh4CafeL2dBGM) {
    cafeBgm = window.PORTFOLIO_GEN_BGM.createCh4CafeL2dBGM(actx, masterGain);
  }
}

function stopCafeAudio() {
  if (cafeBgm) {
    try { cafeBgm.stop(); } catch (_) {}
    cafeBgm = null;
  }
  if (actx) {
    try { actx.close(); } catch (_) {}
  }
  actx = null;
  masterGain = null;
}

function playLinksPopupSfx(opening = true) {
  if (!audioOn) return;
  if (!actx) startCafeAudio();
  if (!actx || !masterGain) return;
  if (actx.state === "suspended") {
    actx.resume().catch(() => {});
  }
  const now = actx.currentTime;

  // Tactile glass tap transient + crystalline ascending/descending chord pop
  const tap = actx.createOscillator();
  const tapG = actx.createGain();
  tap.type = "triangle";
  tap.frequency.setValueAtTime(opening ? 1480 : 1120, now);
  tap.frequency.exponentialRampToValueAtTime(opening ? 520 : 380, now + 0.032);
  tapG.gain.setValueAtTime(0.0001, now);
  tapG.gain.linearRampToValueAtTime(0.055, now + 0.004);
  tapG.gain.exponentialRampToValueAtTime(0.0001, now + 0.038);
  tap.connect(tapG).connect(masterGain);
  tap.start(now);
  tap.stop(now + 0.045);

  const notes = opening ? [587.33, 880, 1174.66] : [880, 587.33];
  notes.forEach((hz, idx) => {
    const t = now + 0.012 + idx * 0.038;
    const o = actx.createOscillator();
    const g = actx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(hz, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(opening ? 0.052 : 0.042, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + (opening ? 0.22 : 0.16));
    o.connect(g).connect(masterGain);
    o.start(t);
    o.stop(t + 0.24);
  });
}

function playCafeChime(happy = false) {
  if (!audioOn || !actx || !masterGain || actx.state !== "running") return;
  const now = actx.currentTime;
  const notes = happy ? [784, 987.77, 1174.66] : [880, 1046.5];
  notes.forEach((hz, idx) => {
    const t = now + idx * 0.055;
    const o = actx.createOscillator();
    const g = actx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(hz, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.048, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
    o.connect(g).connect(masterGain);
    o.start(t);
    o.stop(t + 0.28);
  });
}

["pointerdown", "keydown", "touchstart"].forEach((ev) => {
  window.addEventListener(ev, () => { if (audioOn) startCafeAudio(); }, { passive: true });
});

soundBtn.addEventListener("click", () => {
  audioOn = !audioOn;
  soundBtn.textContent = audioOn ? "SOUND: ON" : "SOUND: OFF";
  if (audioOn) startCafeAudio();
  else stopCafeAudio();
});

try { startCafeAudio(); } catch (_) {}

// =========================================================================
// ASSET LOADING & PRE-BAKED 60FPS CACHES
// =========================================================================
function coverRect(imgW, imgH, cw, ch, overscan = 1.06) {
  const s = Math.max(cw / imgW, ch / imgH) * overscan;
  const dw = imgW * s;
  const dh = imgH * s;
  return { x: (cw - dw) * 0.5, y: (ch - dh) * 0.5, w: dw, h: dh };
}

function rebuildCaches() {
  cacheDirty = false;

  if (!cache.moteSprite) {
    const mc = document.createElement("canvas");
    mc.width = 24;
    mc.height = 24;
    const mg = mc.getContext("2d");
    const gr = mg.createRadialGradient(12, 12, 1, 12, 12, 12);
    gr.addColorStop(0.0, "rgba(255, 252, 236, 0.92)");
    gr.addColorStop(0.45, "rgba(255, 236, 188, 0.42)");
    gr.addColorStop(1.0, "rgba(255, 224, 160, 0)");
    mg.fillStyle = gr;
    mg.fillRect(0, 0, 24, 24);
    cache.moteSprite = mc;
  }

  if (imgs.bg && imgs.bg.complete && imgs.bg.naturalWidth > 0) {
    const r = coverRect(imgs.bg.naturalWidth, imgs.bg.naturalHeight, viewW, viewH, 1.08);
    cache.bgRect = r;
    const bc = document.createElement("canvas");
    bc.width = Math.ceil(r.w * renderDpr);
    bc.height = Math.ceil(r.h * renderDpr);
    const bg = bc.getContext("2d");
    bg.imageSmoothingEnabled = true;
    bg.imageSmoothingQuality = "high";
    bg.filter = "blur(2.4px) saturate(1.04) brightness(1.03)";
    bg.drawImage(imgs.bg, 0, 0, bc.width, bc.height);
    bg.filter = "none";
    cache.bgBokeh = bc;
  }

  const bw = Math.max(360, Math.floor(viewW * 0.5));
  const bh = Math.max(200, Math.floor(viewH * 0.5));
  const sc = document.createElement("canvas");
  sc.width = bw;
  sc.height = bh;
  const sg = sc.getContext("2d");
  const sun = sg.createRadialGradient(bw * 0.22, bh * 0.08, 8, bw * 0.28, bh * 0.14, bw * 0.58);
  sun.addColorStop(0.0, "rgba(255, 250, 224, 0.42)");
  sun.addColorStop(0.42, "rgba(255, 232, 186, 0.16)");
  sun.addColorStop(1.0, "rgba(255, 220, 170, 0)");
  sg.fillStyle = sun;
  sg.fillRect(0, 0, bw, bh);
  cache.sunBloom = sc;
}

function resize() {
  viewW = window.innerWidth;
  viewH = window.innerHeight;
  renderDpr = Math.min(window.devicePixelRatio || 1, 1.35);
  canvas.width = Math.round(viewW * renderDpr);
  canvas.height = Math.round(viewH * renderDpr);
  ctx.setTransform(renderDpr, 0, 0, renderDpr, 0, 0);
  cacheDirty = true;
  measureTrainGeometry();
}

function loadAssets() {
  assetKeys.forEach((k) => {
    const img = new Image();
    img.onload = () => {
      loadedCount += 1;
      if (k === "l2d1") {
        initHairWindWebGL(img);
      }
      if (k === "l2d4" || k === "l2d5" || k === "l2d6" || k === "l2d7") {
        cache.facePatches[k] = bakeFeatheredFacePatch(img);
      }
      cacheDirty = true;
      if (loadedCount >= assetKeys.length && daylightVeil) {
        setTimeout(() => daylightVeil.classList.add("cleared"), 120);
      }
    };
    img.onerror = () => { loadedCount += 1; };
    img.src = ASSETS[k];
    imgs[k] = img;
  });
  setTimeout(() => { if (daylightVeil) daylightVeil.classList.add("cleared"); }, 900);
}

// =========================================================================
// SILKY 60FPS DECOUPLED LIVE2D CHOREOGRAPHY (Breeze + Blink + Acting Expressions!)
// =========================================================================
let nextBlinkAt = 2.8;
let blinkStartAt = -1;
let smoothWinkAlpha = 0;
let smoothLaughAlpha = 0;
let smoothCalmAlpha = 0;
let smoothHalfExprAlpha = 0;

function smoothstep(u) {
  const c = Math.max(0, Math.min(1, u));
  return c * c * (3 - 2 * c);
}

function getDecoupledL2dState(t, nowMs, dt) {
  // 1. Continuous organic daytime wind wave (~6.2s compound wave)
  const rawWind = 0.5 + 0.34 * Math.sin(t * 0.96) + 0.16 * Math.sin(t * 1.82 + 1.25);
  const breeze = Math.max(0, Math.min(1, rawWind));
  let hairBase = "l2d1";
  let hairOverlay = "l2d2";
  let hairBlend = 0;
  if (breeze < 0.5) {
    hairBase = "l2d1";
    hairOverlay = "l2d2";
    hairBlend = smoothstep(breeze * 2);
  } else {
    hairBase = "l2d2";
    hairOverlay = "l2d3";
    hairBlend = smoothstep((breeze - 0.5) * 2);
  }

  // 2. Active expression priority: Timed Poke/Click > Contact Hover > Active Speech Acting > Neutral Smirk
  if (timedReact && nowMs >= timedReactUntil) timedReact = null;
  const activeSpeech = nowMs < speechExprUntil ? speechExpr : "smirk";

  let targetExpr = activeSpeech;
  if (hoverReact === "wink") targetExpr = "wink";
  if (timedReact) targetExpr = timedReact;

  const wantLaugh = targetExpr === "laugh" ? 1 : 0;
  const wantWink  = targetExpr === "wink"  ? 1 : 0;
  const wantCalm  = targetExpr === "calm"  ? 1 : 0;
  const wantHalf  = targetExpr === "half"  ? 1 : 0;

  smoothLaughAlpha    += (wantLaugh - smoothLaughAlpha)    * Math.min(1, dt * (wantLaugh ? 10.5 : 5.5));
  smoothWinkAlpha     += (wantWink  - smoothWinkAlpha)     * Math.min(1, dt * (wantWink  ? 11.0 : 6.0));
  smoothCalmAlpha     += (wantCalm  - smoothCalmAlpha)     * Math.min(1, dt * (wantCalm  ? 6.5  : 4.5));
  smoothHalfExprAlpha += (wantHalf  - smoothHalfExprAlpha) * Math.min(1, dt * (wantHalf  ? 7.0  : 5.0));

  if (smoothLaughAlpha < 0.003) smoothLaughAlpha = 0;
  if (smoothWinkAlpha < 0.003) smoothWinkAlpha = 0;
  if (smoothCalmAlpha < 0.003) smoothCalmAlpha = 0;
  if (smoothHalfExprAlpha < 0.003) smoothHalfExprAlpha = 0;

  // 3. Silky 60fps 3-stage anime eye blink (suppressed smoothly when eyes are already acting!)
  let blinkHalf = 0;
  let blinkClosed = 0;
  let blinkNod = 0;
  const eyeOverride = Math.min(1, smoothWinkAlpha + smoothLaughAlpha + smoothCalmAlpha);

  if (eyeOverride > 0.25) {
    blinkStartAt = -1;
  } else {
    if (t >= nextBlinkAt && blinkStartAt < 0) {
      blinkStartAt = t;
    }
    if (blinkStartAt >= 0) {
      const bt = t - blinkStartAt;
      if (bt < 0.095) {
        blinkHalf = smoothstep(bt / 0.095);
      } else if (bt < 0.155) {
        blinkHalf = 1.0;
        blinkClosed = smoothstep((bt - 0.095) / 0.060);
      } else if (bt < 0.215) {
        blinkHalf = 1.0;
        blinkClosed = 1.0;
      } else if (bt < 0.275) {
        blinkHalf = 1.0;
        blinkClosed = 1.0 - smoothstep((bt - 0.215) / 0.060);
      } else if (bt < 0.370) {
        blinkHalf = 1.0 - smoothstep((bt - 0.275) / 0.095);
      } else {
        blinkStartAt = -1;
        nextBlinkAt = t + (Math.random() < 0.16 ? 0.34 : 3.4 + Math.random() * 2.4);
      }
      blinkNod = (blinkHalf * 0.35 + blinkClosed * 0.65) * 0.0036;
    }
  }

  // Combine blink + speech acting cleanly
  const finalHalf   = Math.max(smoothHalfExprAlpha * (1 - eyeOverride), blinkHalf * (1 - eyeOverride));
  const finalClosed = Math.max(smoothCalmAlpha, blinkClosed * (1 - eyeOverride));

  return {
    hairBase,
    hairOverlay,
    hairBlend,
    halfAlpha: finalHalf,
    closedAlpha: finalClosed,
    winkAlpha: smoothWinkAlpha,
    laughAlpha: smoothLaughAlpha,
    blinkNod: blinkNod + smoothCalmAlpha * 0.0045 - smoothLaughAlpha * 0.005,
  };
}

// =========================================================================
// MAIN 60FPS 2.5D LIVE2D RENDER LOOP
// =========================================================================
let citraScreenRect = { x: 0, y: 0, w: 0, h: 0 };
let lastTime = performance.now();
let isPaused = false;

function loop(now) {
  if (isPaused) {
    lastTime = now;
    requestAnimationFrame(loop);
    return;
  }
  const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
  lastTime = now;
  const t = now / 1000;

  if (cacheDirty && viewW > 0 && viewH > 0) rebuildCaches();

  mouse.sx += (mouse.nx - mouse.sx) * Math.min(1, dt * 5.2);
  mouse.sy += (mouse.ny - mouse.sy) * Math.min(1, dt * 5.2);

  stepSpring(springs.leanX, mouse.sx * 15, 26, 6.2, dt);
  stepSpring(springs.leanY, mouse.sy * 8.5, 26, 6.2, dt);
  stepSpring(springs.tilt, mouse.sx * 0.017, 24, 6.0, dt);
  stepSpring(springs.poke, 0, 125, 8.8, dt);

  ctx.clearRect(0, 0, viewW, viewH);

  // 1. LAYER 1 — Soft-Bokeh Sunlit Outdoor Café Terrace Background
  if (cache.bgBokeh && cache.bgRect) {
    const r = cache.bgRect;
    const bx = r.x - mouse.sx * 16;
    const by = r.y - mouse.sy * 9;
    ctx.drawImage(cache.bgBokeh, bx, by, r.w, r.h);
  } else {
    ctx.fillStyle = "#f2e8d8";
    ctx.fillRect(0, 0, viewW, viewH);
  }

  const refImg = imgs.l2d1 && imgs.l2d1.naturalWidth > 0 ? imgs.l2d1 : null;
  if (refImg) {
    // Height-first framing so Citra's ahoge (top) and resting hands + ID badge (bottom)
    // are NEVER cut off on wide/short browser viewports (e.g. 1920x910 or 1366x640)!
    const isPortraitMobile = viewW < viewH && viewW <= 820;
    const charScale = isPortraitMobile
      ? Math.max((viewH * 0.64) / 900, viewW / 860)
      : Math.min(viewH / 900, (viewW / 1600) * 1.25) * 0.995;
    const charW = 1600 * charScale;
    const charH = 900 * charScale;
    const charX = isPortraitMobile
      ? viewW * 0.50 - charW * 0.635
      : Math.max(viewW - charW * 0.985, (viewW - charW) * 0.5);
    const charY = isPortraitMobile
      ? viewH * 0.665 - charH * 0.90
      : viewH - charH - Math.max(5, viewH * 0.008);
    const baseR = { x: charX, y: charY, w: charW, h: charH };

    // 2. LAYER 2 — Round Pastel Slate-Blue Slatted Café Table + Iced Citrus Tea
    //    Curved table back-rim is aligned right along Citra's waist/arm rest line (y=781/900)
    //    so her torso sits naturally BEHIND the table rim while her forearms & ID badge rest ON TOP!
    if (imgs.table && imgs.table.complete && imgs.table.naturalWidth > 0) {
      const tScale = 1.20;
      const tw = baseR.w * tScale;
      const th = baseR.h * tScale;
      const tx = baseR.x + baseR.w * 0.002 - springs.leanX.v * 1.32;
      const ty = baseR.y - baseR.h * 0.1065 - springs.leanY.v * 0.86;
      ctx.drawImage(imgs.table, tx, ty, tw, th);

      // Soft contact shadow directly under Citra's forearms, cuffs & ID badge on the tabletop
      const shCx = baseR.x + baseR.w * 0.635 - springs.leanX.v * 1.15;
      const shCy = baseR.y + baseR.h * 0.925 - springs.leanY.v * 0.85;
      ctx.save();
      ctx.translate(shCx, shCy);
      ctx.scale(1, 0.22);
      const shG = ctx.createRadialGradient(0, 0, baseR.w * 0.04, 0, 0, baseR.w * 0.25);
      shG.addColorStop(0.0, "rgba(38, 58, 104, 0.36)");
      shG.addColorStop(0.6, "rgba(44, 66, 114, 0.15)");
      shG.addColorStop(1.0, "rgba(48, 70, 118, 0.0)");
      ctx.fillStyle = shG;
      ctx.beginPath();
      ctx.arc(0, 0, baseR.w * 0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 3. LAYER 3 — 7-Frame Decoupled Citra 2.5D Live2D Rig
    const l2d = getDecoupledL2dState(t, now, dt);

    const breathPhase = (t * 1.48) % (Math.PI * 2);
    const breathWave = Math.sin(breathPhase) * 0.78 + Math.sin(breathPhase * 2 - 0.6) * 0.22;
    const breathScaleY = 1 + breathWave * 0.0058 + springs.poke.v - l2d.blinkNod * 0.45;
    const breathScaleX = 1 - breathWave * 0.0022 - springs.poke.v * 0.42;
    const gentleSway = Math.sin(t * 0.85) * 0.0046 + Math.sin(t * 1.48 + 0.8) * 0.0018;

    // Slight rightward framing (+0.02) gives the left notification & 3-step chat stack generous breathing room!
    const pivotX = baseR.x + baseR.w * 0.635 - springs.leanX.v * 1.15;
    const pivotY = baseR.y + baseR.h * 0.915 - springs.leanY.v * 0.85;
    const drawOffsetX = -baseR.w * 0.615;
    const drawOffsetY = -baseR.h * 0.915;

    ctx.save();
    ctx.translate(pivotX, pivotY);
    ctx.rotate(springs.tilt.v + gentleSway + l2d.blinkNod);
    ctx.scale(breathScaleX, breathScaleY);

    // 3a. Channel A: True 60fps WebGL Fluid Hair-Wind Mesh Deformation (zero crossfade ghosting!)
    const scaleX = baseR.w / 1600;
    const scaleY = baseR.h / 900;
    const windGust = 0.45 * Math.sin(t * 0.62) + 0.55 * Math.sin(t * 1.18 + 1.1);
    const mouseVel = Math.max(-1, Math.min(1, springs.leanX.vel * 0.012));
    const glHairCanvas = renderHairWindFrame(t, windGust, mouseVel);

    if (glHairCanvas) {
      ctx.drawImage(
        glHairCanvas,
        drawOffsetX + HAIR_CROP.x * scaleX,
        drawOffsetY + HAIR_CROP.y * scaleY,
        HAIR_CROP.w * scaleX,
        HAIR_CROP.h * scaleY
      );
    } else {
      const baseImg = imgs[l2d.hairBase];
      if (baseImg && baseImg.complete && baseImg.naturalWidth > 0) {
        ctx.drawImage(baseImg, drawOffsetX, drawOffsetY, baseR.w, baseR.h);
      }
      const overImg = imgs[l2d.hairOverlay];
      if (overImg && overImg.complete && overImg.naturalWidth > 0 && l2d.hairBlend > 0.008) {
        ctx.save();
        ctx.globalAlpha = l2d.hairBlend;
        ctx.drawImage(overImg, drawOffsetX, drawOffsetY, baseR.w, baseR.h);
        ctx.restore();
      }
    }

    // 3b. Channel B & C: Feathered Face-Only Expression Overlays
    const fx = drawOffsetX + FACE_PATCH_SRC.x * scaleX;
    const fy = drawOffsetY + FACE_PATCH_SRC.y * scaleY;
    const fw = FACE_PATCH_SRC.w * scaleX;
    const fh = FACE_PATCH_SRC.h * scaleY;

    const drawFacePatch = (key, alpha) => {
      const patch = cache.facePatches[key];
      if (!patch || alpha <= 0.008) return;
      ctx.save();
      ctx.globalAlpha = Math.min(1, alpha);
      ctx.drawImage(patch, fx, fy, fw, fh);
      ctx.restore();
    };

    if (l2d.halfAlpha > 0.008) drawFacePatch("l2d4", l2d.halfAlpha);
    if (l2d.closedAlpha > 0.008) drawFacePatch("l2d5", l2d.closedAlpha);
    if (l2d.winkAlpha > 0.008) drawFacePatch("l2d6", l2d.winkAlpha);
    if (l2d.laughAlpha > 0.008) drawFacePatch("l2d7", l2d.laughAlpha);

    ctx.restore();

    citraScreenRect = {
      x: pivotX - baseR.w * 0.21,
      y: pivotY - baseR.h * 0.88,
      w: baseR.w * 0.42,
      h: baseR.h * 0.88,
    };
  }

  // 4. LAYER 4 — Real-Time 60fps Komorebi + Sun Bloom + Floating Dust Motes
  ctx.save();
  ctx.globalCompositeOperation = "screen";

  if (cache.sunBloom) {
    const pulse = 0.86 + 0.14 * Math.sin(t * 0.75);
    ctx.globalAlpha = pulse;
    ctx.drawImage(cache.sunBloom, -mouse.sx * 8, -mouse.sy * 5, viewW + 20, viewH + 20);
  }

  for (let i = 0; i < 3; i++) {
    const shift = Math.sin(t * 0.55 + i * 2.1) * 34;
    const sx = viewW * (0.16 + i * 0.27) + shift - mouse.sx * 12;
    const beamW = viewW * (0.11 + i * 0.025);
    const beam = ctx.createLinearGradient(sx, 0, sx + viewW * 0.18, viewH * 0.92);
    beam.addColorStop(0.0, "rgba(255, 250, 224, 0.11)");
    beam.addColorStop(0.55, "rgba(255, 240, 196, 0.06)");
    beam.addColorStop(1.0, "rgba(255, 232, 180, 0)");
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(sx, 0);
    ctx.lineTo(sx + beamW, 0);
    ctx.lineTo(sx + beamW + viewW * 0.24, viewH);
    ctx.lineTo(sx + viewW * 0.20, viewH);
    ctx.closePath();
    ctx.fill();
  }

  if (cache.moteSprite) {
    for (let i = 0; i < motes.length; i++) {
      const m = motes[i];
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      if (m.x > 1.05) m.x = -0.05;
      if (m.y < -0.05) { m.y = 1.05; m.x = Math.random(); }
      const tw = 0.35 + 0.65 * Math.sin(t * 1.9 + m.phase);
      const sz = m.r * 3.8;
      ctx.globalAlpha = 0.62 * tw;
      ctx.drawImage(cache.moteSprite, m.x * viewW - sz * 0.5, m.y * viewH - sz * 0.5, sz, sz);
    }
  }
  ctx.restore();

  // 5. Interactive Tap / Copy Sparkles
  if (sparkles.length > 0) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let i = sparkles.length - 1; i >= 0; i--) {
      const sp = sparkles[i];
      sp.life += dt;
      if (sp.life >= sp.maxLife) {
        sparkles.splice(i, 1);
        continue;
      }
      const u = sp.life / sp.maxLife;
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.vy += 90 * dt;
      const a = 1 - u;
      const r = sp.size * (1 - u * 0.4);
      ctx.fillStyle = `hsla(${sp.hue}, 92%, 76%, ${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(sp.x, sp.y - r);
      ctx.quadraticCurveTo(sp.x, sp.y, sp.x + r, sp.y);
      ctx.quadraticCurveTo(sp.x, sp.y, sp.x, sp.y + r);
      ctx.quadraticCurveTo(sp.x, sp.y, sp.x - r, sp.y);
      ctx.quadraticCurveTo(sp.x, sp.y, sp.x, sp.y - r);
      ctx.fill();
    }
    ctx.restore();
  }

  // 6. Continuous Upward Train-Scroll Social Notification Carousel
  updateTrainCarousel(dt);

  requestAnimationFrame(loop);
}

// =========================================================================
// USER INTERACTIONS (Mouse Parallax, Citra Poke, Keyboard Loop, Focus UI)
// =========================================================================
function isPointOnCitra(x, y) {
  return (
    x >= citraScreenRect.x &&
    x <= citraScreenRect.x + citraScreenRect.w &&
    y >= citraScreenRect.y &&
    y <= citraScreenRect.y + citraScreenRect.h
  );
}

window.addEventListener("mousemove", (e) => {
  mouse.nx = (e.clientX / window.innerWidth - 0.5) * 2;
  mouse.ny = (e.clientY / window.innerHeight - 0.5) * 2;
  canvas.style.cursor = isPointOnCitra(e.clientX, e.clientY) ? "pointer" : "default";
});

canvas.addEventListener("click", (e) => {
  if (!isPointOnCitra(e.clientX, e.clientY)) return;
  const pick = POKE_LINES[pokeCount % POKE_LINES.length];
  pokeCount += 1;
  triggerReaction(pick.expr, 2400);
  pushCitraChat(pick.text, pick.expr, true, false);
  spawnSparkles(e.clientX, e.clientY, 12);
  playCafeChime(pick.expr === "laugh");
});

function toggleFocusUi() {
  uiHidden = !uiHidden;
  ch4Stage.classList.toggle("ui-hidden", uiHidden);
  if (focusLabel) focusLabel.textContent = uiHidden ? "SHOW UI" : "FOCUS L2D";
}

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
    audioOn = Boolean(e.data.enabled);
    if (soundBtn) soundBtn.textContent = audioOn ? "SOUND: ON" : "SOUND: OFF";
    if (audioOn) {
      if (!isPaused) startCafeAudio();
    } else {
      stopCafeAudio();
    }
  } else if (e.data.type === "PORTFOLIO_DEV_ACTION") {
    if (e.data.action === "ch4_focus") toggleFocusUi();
    else if (e.data.action === "ch4_links") setLinksExpanded(!linksExpanded);
  } else if (e.data.type === "PORTFOLIO_PAUSE") {
    isPaused = Boolean(e.data.paused);
    if (isPaused) {
      if (actx && actx.state === "running") actx.suspend().catch(() => {});
    } else {
      lastTime = performance.now();
      if (actx && actx.state === "suspended" && audioOn) actx.resume().catch(() => {});
    }
  }
});

if (focusBtn) focusBtn.addEventListener("click", toggleFocusUi);
window.addEventListener("keydown", (e) => {
  if ((e.ctrlKey && e.key === "Shift") || (e.shiftKey && e.key === "Control")) {
    if (!e.repeat && !ctrlShiftArmed) {
      ctrlShiftArmed = true;
      setDevMode(!devMode);
    }
    return;
  }
  if (e.key === "Escape" && linksExpanded) {
    e.preventDefault();
    setLinksExpanded(false);
  }
  else if (e.key === "h" || e.key === "H") toggleFocusUi();
  else if (e.key === "ArrowDown" && !linksExpanded) stepSocialCard(1);
  else if (e.key === "ArrowUp" && !linksExpanded) stepSocialCard(-1);
});

window.addEventListener("keyup", (e) => {
  if (e.key === "Control" || e.key === "Shift") ctrlShiftArmed = false;
});

window.addEventListener("resize", resize);
resize();
loadAssets();
scheduleNextScriptLine();
requestAnimationFrame(loop);
