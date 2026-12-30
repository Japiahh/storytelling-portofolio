// =========================================================================
// CHAPTER 02 — THE TRAIN (Sakuga VFX · Nostalgic Liminal Space)
// Dual-Era Synchronized Diagonal Scroll-Wipe Engine:
//   Era A (0%):   SMK Telkom Bandung (2022–2025) — Seragam Putih Abu-Abu + Summer Liminal Meadow
//   Era B (100%): Telkom University  (2025–Now)  — Jas Almamater Marun   + Golden-Hour Liminal Meadow
// =========================================================================

const ASSETS = {
  meadowDay:      "assets/liminal_meadow_day.png?v=7",
  meadowSunset:   "assets/liminal_meadow_sunset.png?v=7",
  interiorDay:      "assets/train_interior_day.png?v=7",
  interiorSunset:   "assets/train_interior_sunset.png?v=17",
  smk1:             "assets/ctra_smk_idle_1.png?v=7",
  smk2:             "assets/ctra_smk_idle_2.png?v=7",
  smk3:             "assets/ctra_smk_idle_3.png?v=7",
  uni1:              "assets/ctra_uni_idle_1.png?v=10",
  uni2:              "assets/ctra_uni_idle_2.png?v=10",
  uni3:              "assets/ctra_uni_idle_3.png?v=10",
  propSmkPkl:        "assets/prop_smk_pkl_pc.png?v=17",
  propSmkDesign:     "assets/prop_smk_bnsp_design.png?v=21",
  propSmkTkj:        "assets/prop_smk_tkj_net.png?v=19",
  gita1:             "assets/cameo_gita_idle_1.png?v=2",
  gita2:             "assets/cameo_gita_idle_2.png?v=2",
  gita3:             "assets/cameo_gita_idle_3.png?v=2",
  rara1:             "assets/cameo_rara_sleep_1.png?v=2",
  rara2:             "assets/cameo_rara_sleep_2.png?v=2",
  propUniGdgocLogo:  "assets/prop_uni_gdgoc_logo.png?v=1",
  propUniHimaifLogo: "assets/prop_uni_himaif_logo.png?v=1",
  propUniAiLabPc:    "assets/prop_uni_ailab_pc.png?v=1",
  propUniBpmJacket:  "assets/prop_uni_bpm_jacket.png?v=1",
  propUniZenbookDuo: "assets/prop_uni_zenbook_duo.png?v=1",
};

// Interactive Props & Cameos placed on the Sunset train bench & floor (Era B: Telkom University)
// Both items are fully editable via Ctrl+Shift (DEV · PROP LAYOUT)!
const UNI_PROPS = [
  {
    id: "uni_rara_bpm",
    assetKey: "propUniBpmJacket", // Modal thumbnail shows the iconic "BPM IF" embroidered back!
    isRaraCameo: true,
    surface: "seat",
    // Cushion #1 (far left, petite scale shorter than CTRA — drag/resize freely in Ctrl+Shift Dev Tools!)
    nx: 0.1857,
    nyBottom: 0.9244,
    nw: 0.328,
    squashY: 1.0,
    rot: 0.0,
    label: "Rara · BPM HIMA IF",
    eyebrow: "STUDENT LEGISLATURE · TELKOM UNIVERSITY",
    title: "BPM HIMA IF — Staff Magang Komisi Pengawasan",
    period: "Badan Perwakilan Mahasiswa HIMA IF · Telkom University",
    summary:
      "Served as Staff Magang Komisi Pengawasan (Oversight Commission Intern) at Badan Perwakilan Mahasiswa (BPM) HIMA IF Telkom University — supporting legislative oversight, accountability audits, and performance monitoring of Informatics student executive programs.",
    highlights: [
      "Role: Staff Magang — Komisi Pengawasan (Oversight Commission)",
      "Organization: Badan Perwakilan Mahasiswa (BPM) HIMA IF · Telkom University",
      "Assisted in supervising executive work programs, evaluating implementation compliance, and upholding student governance standards",
    ],
  },
  {
    id: "uni_ai_studygroup",
    assetKey: "propUniZenbookDuo",
    surface: "seat",
    // Cushion #4 (right above the AI Lab RTX 5070 Ti PC -> cohesive AI Lab zone! Freely draggable in Ctrl+Shift Dev Tools)
    nx: 0.558,
    nyBottom: 0.7198,
    nw: 0.094,
    squashY: 0.85,
    rot: 0.0,
    label: "AI Lab · Study Group",
    eyebrow: "STUDY GROUP MEMBER · TELKOM UNIVERSITY",
    title: "AI Laboratory — Study Group",
    period: "Telkom University Artificial Intelligence Laboratory · Oct 2025 – Mar 2026",
    summary:
      "Active member of the Telkom University Artificial Intelligence Laboratory Study Group — exploring modern machine learning fundamentals, deep learning architectures, model training workflows, and collaborative AI research experiments.",
    highlights: [
      "Program: AI Laboratory Study Group — Telkom University (Oct 2025 – Mar 2026)",
      "Hands-on study of neural network architectures, training & evaluation pipelines, and applied AI workflows",
      "Represented by Mochamad's daily dual-screen development workstation (ASUS Zenbook Duo)",
    ],
  },
  {
    id: "uni_ailab_pc",
    assetKey: "propUniAiLabPc",
    surface: "floor",
    // Floor in front of cushion #4 (between CTRA and Gita — user's red circle!)
    nx: 0.6564,
    nyBottom: 0.9471,
    nw: 0.146,
    squashY: 1.0,
    rot: 0.0,
    label: "AI Lab · RTX 5070 Ti",
    eyebrow: "LABORATORY ASSISTANT · TELKOM UNIVERSITY",
    title: "AI Laboratory Assistant — Inventory Division",
    period: "Telkom University Artificial Intelligence Laboratory",
    summary:
      "Served as Laboratory Assistant (Inventory Division) at Telkom University's Artificial Intelligence Laboratory — managing, assembling, and maintaining high-performance GPU compute workstations (including NVIDIA GeForce RTX 5070 Ti rigs) powering campus AI research and study groups.",
    highlights: [
      "Role: Laboratory Assistant — Inventory Division (AI Laboratory, Telkom University)",
      "Compute Hardware: Maintained & audited custom deep-learning PC workstations featuring NVIDIA GeForce RTX 5070 Ti GPUs",
      "Also active in AI Laboratory Study Group (Oct 2025 – Mar 2026) exploring applied ML & neural architectures",
    ],
  },
];

let uniPropScreenBoxes = [];

// Era B (Telkom University Sunset) CTRA Armband: HIMA IF Student Association Cadreization (Kaderisasi)
const CTRA_HIMAIF_ARMBAND = {
  id: "uni_ctra_himaif",
  assetKey: "propUniHimaifLogo",
  label: "HIMA IF · Kaderisasi",
  eyebrow: "STUDENT ASSOCIATION · TELKOM UNIVERSITY",
  title: "HIMA IF — Kaderisasi Himpunan",
  period: "Himpunan Mahasiswa S1 Informatika · Telkom University",
  summary:
    "Completed the official student association cadreization (Kaderisasi Himpunan) of HIMA IF (Himpunan Mahasiswa S1 Informatika) at Telkom University — symbolized by the dark navy-blue armband worn on the almamater sleeve.",
  highlights: [
    "Organization: Himpunan Mahasiswa S1 Informatika (HIMA IF) — Telkom University",
    "Program: Kaderisasi Himpunan (Leadership, Organizational Culture & Informatics Solidarity)",
    "Built foundational teamwork, ethics, and community grounding alongside Computer Science studies",
  ],
};

// Era B (Telkom University Sunset) Cameo: Gita holding the rightmost overhead train strap + clickable GDGoC ID Badge
const GITA_GDGOC_BADGE = {
  id: "uni_gita_gdgoc",
  assetKey: "propUniGdgocLogo",
  label: "GDGoC · ML Core Team",
  eyebrow: "CAMPUS COMMUNITY · TELKOM UNIVERSITY",
  title: "GDGoC — Core Team (Machine Learning)",
  period: "Google Developer Groups on Campus · Mentor & Curriculum",
  summary:
    "Core Team member at Google Developer Groups on Campus (GDGoC) Telkom University in the Machine Learning Division — serving as Mentor & Curriculum designer to build structured, practical AI learning paths for the campus developer community.",
  highlights: [
    "Role: Core Team — Mentor & Curriculum (Machine Learning Division)",
    "Organization: Google Developer Groups on Campus (GDGoC) · Telkom University",
    "Crafted structured Machine Learning curriculum modules, mentored student cohorts, and guided hands-on applied AI workshops",
  ],
};

// Exact measured normalized geometry inside cameo_gita_idle_*.png (420x1390 — includes real train strap grip!)
const GITA_GEOM = {
  strapNx: 0.7406,   // Overhead horizontal stainless steel grab bar mount X (1422 / 1920)
  strapNy: 0.0835,   // Overhead horizontal stainless steel grab bar bottom edge Y (90 / 1080)
  feetNy:  0.9600,   // Natural standing floor line in front of cushion #5
  handNx:  0.1933,   // Top of Gita's leather strap collar X inside 420x1390 sprite
  handNy:  0.0093,   // Top of Gita's leather strap collar Y inside 420x1390 sprite
  spriteFeetNy: 0.9891,
  badgeNx: 0.6186,   // Gita's hip GDGoC ID badge center X inside 420x1390 sprite
  badgeNy: 0.4696,   // Gita's hip GDGoC ID badge center Y inside 420x1390 sprite
  badgeNw: 0.1237,
  badgeNh: 0.0576,
};

let uniHotspotBoxes = [];
let hoveredUniId = null;

// Interactive Achievement Props placed on the train cushions & floor (Era A: SMK Telkom Bandung)
const SMK_PROPS = [
  {
    id: "smk_bnsp_design",
    assetKey: "propSmkDesign",
    surface: "seat",
    // Cushion #2 (left of CTRA) — single upright eye-level drawing display tablet resting flush on cushion
    nx: 0.3401,
    nyBottom: 0.7311,
    nw: 0.074,
    squashY: 1.0,
    rot: 0.0,
    label: "BNSP · Graphic Designer",
    eyebrow: "LICENSE & CERTIFICATION · BNSP",
    title: "Junior Graphic Designer",
    period: "Badan Nasional Sertifikasi Profesi (BNSP) · Nov 2023 – Nov 2026",
    summary:
      "Nationally certified Junior Graphic Designer by Badan Nasional Sertifikasi Profesi (BNSP), completed alongside the Digital Graphic Designer Digiup Training Class.",
    highlights: [
      "Issuer: Badan Nasional Sertifikasi Profesi (BNSP) — Issued Nov 2023 · Expires Nov 2026",
      "Training: Digital Graphic Designer Digiup Training Class — PT Telkom Prima Cipta Certifia (Issued Oct 2023)",
      "Core competencies in digital visual composition, layout hierarchy, and production-ready graphic assets",
    ],
  },
  {
    id: "smk_tkj_net",
    assetKey: "propSmkTkj",
    surface: "seat",
    // Cushion #4 (right of CTRA) — straight-on eye-level router + flat coiled LAN cable resting flush on cushion!
    nx: 0.5533,
    nyBottom: 0.7247,
    nw: 0.086,
    squashY: 1.0,
    rot: 0.0,
    label: "BNSP · KKNI Lv.II TKJ",
    eyebrow: "LICENSE & CERTIFICATION · BNSP KKNI LEVEL II",
    title: "Computer & Network Engineering Expertise Competence",
    period: "Badan Nasional Sertifikasi Profesi (BNSP) · Mar 2025 – Mar 2028",
    summary:
      "Indonesian National Qualification Framework (KKNI) Level II on Computer and Network Engineering Expertise Competence — validating network installation, router/switch configuration, OS, and hardware diagnostics.",
    highlights: [
      "Credential ID: 62090 3513 2 0000001 2025 · Issued Mar 2025 – Expires Mar 2028",
      "SMK Telkom Bandung (2022–2025) · Final Grade: 89.93 / 100",
      "Related Cert: Uji Kemahiran Berbahasa Indonesia (UKBI) — Balai Besar Sertifikasi Elektronik (Apr 2025 – Apr 2027 · ID SD-BB-0931165)",
    ],
  },
  {
    id: "smk_pkl_pc",
    assetKey: "propSmkPkl",
    surface: "floor",
    // Sunlit floor on the far right in front of cushion #5 near the train doors — zero overlap with cushion #4 router!
    nx: 0.6154,
    nyBottom: 0.9305,
    nw: 0.212,
    squashY: 0.96,
    rot: 0.0,
    label: "PKL · Jaya Plaza",
    eyebrow: "INTERNSHIP (PKL) · JUL 2024 – OCT 2024 (4 MOS)",
    title: "Computers Technician Intern — Jaya Plaza",
    period: "West Java, Indonesia · Computer Maintenance & Reparation Retail",
    summary:
      "Hands-on internship in a retail company specializing in computer maintenance, laptop/desktop repair, and custom PC assembly.",
    highlights: [
      "Assembled and optimized custom PC builds tailored for performance and reliability.",
      "Installed, configured, and maintained operating systems, ensuring secure and stable environments.",
      "Performed hardware and software diagnostics on laptops and desktops, reducing downtime and extending device lifecycle.",
      "Managed retail operations, including refurbishing devices and overseeing distribution workflow of computer components and laptops.",
    ],
  },
];

const blendedProps = {};
let tabletWallpapers = null;
let hoveredPropId = null;
let propScreenBoxes = []; // updated every frame in screen CSS pixels for crisp hit-testing

// Pre-bake 5 distinct graphic-design studio wallpapers for the BNSP tablet screen (0 lag, 60fps!)
function buildTabletWallpapers() {
  const sw = 280;
  const sh = 196;

  function makeSlide(drawFn) {
    const c = document.createElement("canvas");
    c.width = sw;
    c.height = sh;
    const g = c.getContext("2d");
    drawFn(g, sw, sh);

    // Subtle cool Day-carriage daylight integration + soft diagonal glass sheen matching bezel reflection
    g.save();
    g.globalCompositeOperation = "multiply";
    const tint = g.createLinearGradient(0, 0, 0, sh);
    tint.addColorStop(0, "rgba(218, 232, 248, 1)");
    tint.addColorStop(1, "rgba(182, 198, 228, 1)");
    g.fillStyle = tint;
    g.fillRect(0, 0, sw, sh);

    g.globalCompositeOperation = "screen";
    const sheen = g.createLinearGradient(0, 0, sw * 0.75, sh * 0.85);
    sheen.addColorStop(0.0, "rgba(230, 248, 255, 0.22)");
    sheen.addColorStop(0.32, "rgba(230, 248, 255, 0.06)");
    sheen.addColorStop(0.33, "rgba(255, 255, 255, 0.0)");
    sheen.addColorStop(1.0, "rgba(255, 255, 255, 0.0)");
    g.fillStyle = sheen;
    g.fillRect(0, 0, sw, sh);
    g.restore();
    return c;
  }

  return [
    // Slide 0: Pastel Bauhaus & Bézier Vector Curves (signature motif)
    makeSlide((g, w, h) => {
      g.fillStyle = "#f4f1ea";
      g.fillRect(0, 0, w, h);
      const blobs = [
        [w * 0.16, h * 0.22, 46, "rgba(156, 210, 244, 0.78)"],
        [w * 0.30, h * 0.42, 28, "rgba(242, 152, 152, 0.75)"],
        [w * 0.86, h * 0.18, 42, "rgba(248, 214, 134, 0.78)"],
        [w * 0.84, h * 0.84, 52, "rgba(176, 162, 224, 0.78)"],
        [w * 0.12, h * 0.88, 38, "rgba(238, 154, 164, 0.70)"],
      ];
      blobs.forEach(([x, y, r, col]) => {
        g.fillStyle = col;
        g.beginPath();
        g.arc(x, y, r, 0, Math.PI * 2);
        g.fill();
      });
      g.strokeStyle = "rgba(96, 168, 220, 0.75)";
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(0, h * 0.54);
      g.bezierCurveTo(w * 0.28, h * 0.52, w * 0.34, h * 0.12, w * 0.56, 0);
      g.stroke();
      g.strokeStyle = "rgba(136, 118, 198, 0.72)";
      g.beginPath();
      g.moveTo(w * 0.42, h);
      g.bezierCurveTo(w * 0.62, h * 0.64, w * 0.76, h * 0.68, w, h * 0.52);
      g.stroke();
    }),

    // Slide 1: Swiss Editorial Graphic Design Grid Poster
    makeSlide((g, w, h) => {
      g.fillStyle = "#efeae0";
      g.fillRect(0, 0, w, h);
      // Bold asymmetric Swiss color blocks
      g.fillStyle = "#5aa4dc";
      g.fillRect(16, 16, w * 0.40, h * 0.46);
      g.fillStyle = "#e67e73";
      g.beginPath();
      g.arc(w * 0.74, h * 0.36, 44, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "#2b4166";
      g.fillRect(16, h * 0.68, w * 0.26, 22);
      g.fillStyle = "#e9be62";
      g.fillRect(w * 0.46, h * 0.68, w * 0.46, 44);
      // Fine Swiss layout grid lines
      g.strokeStyle = "rgba(42, 62, 96, 0.22)";
      g.lineWidth = 1;
      for (let x = 16; x < w; x += 44) {
        g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
      }
      for (let y = 16; y < h; y += 36) {
        g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
      }
      // Minimal abstract editorial bars
      g.fillStyle = "rgba(32, 48, 76, 0.75)";
      g.fillRect(w * 0.46, 22, 64, 7);
      g.fillRect(w * 0.46, 35, 42, 4);
      g.fillRect(16, h * 0.85, 86, 4);
    }),

    // Slide 2: Sakuga Summer Sky & Cloud Illustration WIP
    makeSlide((g, w, h) => {
      const sky = g.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, "#4ca6e6");
      sky.addColorStop(0.62, "#a8dcf8");
      sky.addColorStop(0.76, "#e8f6ff");
      sky.addColorStop(1, "#82c286");
      g.fillStyle = sky;
      g.fillRect(0, 0, w, h);
      // Fluffy anime cumulus clouds
      g.fillStyle = "#fffdf8";
      [[78, 108, 36], [110, 92, 44], [148, 106, 34], [186, 98, 40], [220, 114, 30]].forEach(([x, y, r]) => {
        g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
      });
      g.fillStyle = "rgba(148, 192, 232, 0.45)";
      g.fillRect(0, h * 0.64, w, h * 0.14);
      // Meadow horizon & subtle rule-of-thirds composition guide
      g.fillStyle = "#76b87c";
      g.fillRect(0, h * 0.76, w, h * 0.24);
      g.strokeStyle = "rgba(255, 255, 255, 0.42)";
      g.setLineDash([4, 4]);
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(w / 3, 0); g.lineTo(w / 3, h);
      g.moveTo((2 * w) / 3, 0); g.lineTo((2 * w) / 3, h);
      g.moveTo(0, h / 3); g.lineTo(w, h / 3);
      g.moveTo(0, (2 * h) / 3); g.lineTo(w, (2 * h) / 3);
      g.stroke();
      g.setLineDash([]);
    }),

    // Slide 3: Brand Identity & Pantone Color Palette Sheet
    makeSlide((g, w, h) => {
      g.fillStyle = "#f7f5f0";
      g.fillRect(0, 0, w, h);
      // 5 Pantone swatch cards along bottom
      const swatches = ["#5c9ce6", "#8d82d6", "#ee8f88", "#f2c66d", "#2c3f62"];
      const cw = 42, gap = 9, sx = 16;
      swatches.forEach((col, idx) => {
        const x = sx + idx * (cw + gap);
        g.fillStyle = "#ffffff";
        g.fillRect(x, h * 0.46, cw, 86);
        g.fillStyle = col;
        g.fillRect(x + 3, h * 0.46 + 3, cw - 6, 58);
        g.fillStyle = "rgba(44, 62, 92, 0.35)";
        g.fillRect(x + 5, h * 0.46 + 68, 22, 4);
      });
      // Golden-ratio logo construction circles on top-left
      g.strokeStyle = "rgba(44, 66, 102, 0.55)";
      g.lineWidth = 1.6;
      g.beginPath(); g.arc(54, 46, 26, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.arc(70, 46, 16, 0, Math.PI * 2); g.stroke();
      g.fillStyle = "#5c9ce6";
      g.beginPath(); g.arc(62, 46, 8, 0, Math.PI * 2); g.fill();
      g.fillStyle = "rgba(38, 56, 88, 0.72)";
      g.fillRect(112, 34, 96, 8);
      g.fillStyle = "rgba(38, 56, 88, 0.34)";
      g.fillRect(112, 49, 134, 5);
      g.fillRect(112, 59, 88, 5);
    }),

    // Slide 4: Dreamy Sunset Mesh Gradient & Luminous Rings (foreshadowing Era B!)
    makeSlide((g, w, h) => {
      const grad = g.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0.0, "#7ea8e8");
      grad.addColorStop(0.45, "#d8a4c8");
      grad.addColorStop(0.82, "#f6b88e");
      grad.addColorStop(1.0, "#fae0a8");
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
      const orb1 = g.createRadialGradient(w * 0.72, h * 0.34, 6, w * 0.72, h * 0.34, 82);
      orb1.addColorStop(0, "rgba(255, 246, 214, 0.85)");
      orb1.addColorStop(1, "rgba(255, 210, 160, 0)");
      g.fillStyle = orb1;
      g.fillRect(0, 0, w, h);
      g.strokeStyle = "rgba(255, 255, 255, 0.65)";
      g.lineWidth = 1.8;
      g.beginPath(); g.arc(w * 0.5, h * 0.5, 44, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.arc(w * 0.5, h * 0.5, 68, 0.3, Math.PI * 1.4); g.stroke();
    }),
  ];
}

// Draw cycling wallpapers cleanly clipped to the exact inner glass trapezoid of the tablet prop!
function drawTabletDynamicScreen(g, dw, dh, t) {
  if (!tabletWallpapers) tabletWallpapers = buildTabletWallpapers();
  const count = tabletWallpapers.length;
  const slideDur = 3.8;
  const fadeDur = 0.85;
  const totalT = t % (count * slideDur);
  const idx = Math.floor(totalT / slideDur);
  const nextIdx = (idx + 1) % count;
  const localT = totalT - idx * slideDur;
  const fadeU = localT > slideDur - fadeDur ? (localT - (slideDur - fadeDur)) / fadeDur : 0;
  const ease = fadeU * fadeU * (3 - 2 * fadeU);

  // Exact measured inner bezel trapezoid coordinates (normalized to baked canvas 580x414, drawn at [-dw*0.5, -dh*0.97])
  const x0 = -dw * 0.5;
  const y0 = -dh * 0.97;
  const tlX = x0 + dw * 0.128;
  const trX = x0 + dw * 0.870;
  const brX = x0 + dw * 0.896;
  const blX = x0 + dw * 0.100;
  const topY = y0 + dh * 0.082;
  const botY = y0 + dh * 0.808;

  g.save();
  g.beginPath();
  g.moveTo(tlX, topY);
  g.lineTo(trX, topY);
  g.lineTo(brX, botY);
  g.lineTo(blX, botY);
  g.closePath();
  g.clip();

  const sx = blX;
  const sy = topY;
  const sw = brX - blX;
  const sh = botY - topY;

  // Base slide ALWAYS at 1.0 alpha -> zero transparency blink during transitions!
  g.drawImage(tabletWallpapers[idx], sx, sy, sw, sh);
  if (ease > 0.005) {
    g.globalAlpha = ease;
    g.drawImage(tabletWallpapers[nextIdx], sx, sy, sw, sh);
  }
  g.restore();
}

// Live 60fps Multi-Zone Cycling RGB Overlay for the AI Lab RTX 5070 Ti Workstation PC!
function drawAiLabPcRgb(g, dw, dh, t) {
  const x0 = -dw * 0.5;
  const y0 = -dh * 0.97;
  const baseHue = (t * 62) % 360;

  // Clip interior LED glows cleanly to the tempered-glass window (x: 0.075..0.885, y: 0.065..0.845)
  g.save();
  g.beginPath();
  g.rect(x0 + dw * 0.075, y0 + dh * 0.065, dw * 0.810, dh * 0.780);
  g.clip();
  g.globalCompositeOperation = "lighter";

  const drawFanGlow = (nx, ny, rx, ry, hueShift, strength) => {
    const cx = x0 + dw * nx;
    const cy = y0 + dh * ny;
    const h = (baseHue + hueShift) % 360;
    const pulse = 0.82 + 0.18 * Math.sin(t * 3.1 + hueShift * 0.04);
    g.save();
    g.translate(cx, cy);
    g.scale(1, ry / rx);
    const gr = g.createRadialGradient(0, 0, rx * 0.10, 0, 0, rx * 1.45);
    gr.addColorStop(0.0, `hsla(${h.toFixed(0)}, 95%, 72%, ${(strength * 0.72 * pulse).toFixed(3)})`);
    gr.addColorStop(0.45, `hsla(${((h + 24) % 360).toFixed(0)}, 92%, 60%, ${(strength * 0.42 * pulse).toFixed(3)})`);
    gr.addColorStop(1.0, `hsla(${h.toFixed(0)}, 90%, 55%, 0)`);
    g.fillStyle = gr;
    g.beginPath();
    g.arc(0, 0, rx * 1.45, 0, Math.PI * 2);
    g.fill();
    g.restore();
  };

  // 1. Rear Exhaust Fan (left wall)
  drawFanGlow(0.125, 0.270, dw * 0.085, dh * 0.145, 0, 0.85);

  // 2. 3 Front Intake Fans (right wall — cascading rainbow wave top -> bottom!)
  drawFanGlow(0.822, 0.258, dw * 0.072, dh * 0.125, 130, 0.82);
  drawFanGlow(0.822, 0.488, dw * 0.072, dh * 0.125, 175, 0.82);
  drawFanGlow(0.822, 0.685, dw * 0.064, dh * 0.095, 220, 0.74);

  // 3. Circular AIO CPU Cooler Ring
  const aioX = x0 + dw * 0.382;
  const aioY = y0 + dh * 0.334;
  const aioR = dw * 0.056;
  const aioH = (baseHue + 62) % 360;
  g.save();
  g.strokeStyle = `hsla(${aioH.toFixed(0)}, 95%, 70%, 0.85)`;
  g.lineWidth = Math.max(1.8, dw * 0.012);
  g.shadowColor = `hsla(${aioH.toFixed(0)}, 95%, 64%, 0.95)`;
  g.shadowBlur = 10;
  g.beginPath();
  g.arc(aioX, aioY, aioR, 0, Math.PI * 2);
  g.stroke();
  g.restore();

  // 4. Dual RGB RAM Sticks (vertical rainbow gradient bars)
  const ramH1 = (baseHue + 96) % 360;
  const ramH2 = (baseHue + 148) % 360;
  const ramGrad = g.createLinearGradient(0, y0 + dh * 0.215, 0, y0 + dh * 0.445);
  ramGrad.addColorStop(0, `hsla(${ramH1.toFixed(0)}, 95%, 72%, 0.78)`);
  ramGrad.addColorStop(1, `hsla(${ramH2.toFixed(0)}, 95%, 66%, 0.78)`);
  g.save();
  g.fillStyle = ramGrad;
  g.shadowColor = `hsla(${ramH1.toFixed(0)}, 95%, 64%, 0.85)`;
  g.shadowBlur = 8;
  const ramW = Math.max(2.2, dw * 0.015);
  const ramH = dh * 0.228;
  g.fillRect(x0 + dw * 0.494, y0 + dh * 0.215, ramW, ramH);
  g.fillRect(x0 + dw * 0.528, y0 + dh * 0.215, ramW, ramH);
  g.restore();

  // 5. RTX 5070 Ti GPU Top & Bottom Accent LED Strips + subtle GPU fan rim shimmer
  const gpuH = (baseHue + 265) % 360;
  const gpuH2 = (baseHue + 315) % 360;
  const gpuGrad = g.createLinearGradient(x0 + dw * 0.25, 0, x0 + dw * 0.56, 0);
  gpuGrad.addColorStop(0, `hsla(${gpuH.toFixed(0)}, 96%, 72%, 0.88)`);
  gpuGrad.addColorStop(1, `hsla(${gpuH2.toFixed(0)}, 96%, 70%, 0.88)`);
  g.save();
  g.strokeStyle = gpuGrad;
  g.lineWidth = Math.max(1.8, dh * 0.0085);
  g.lineCap = "round";
  g.shadowColor = `hsla(${gpuH.toFixed(0)}, 95%, 62%, 0.90)`;
  g.shadowBlur = 9;
  g.beginPath();
  g.moveTo(x0 + dw * 0.275, y0 + dh * 0.492);
  g.lineTo(x0 + dw * 0.535, y0 + dh * 0.492);
  g.moveTo(x0 + dw * 0.275, y0 + dh * 0.668);
  g.lineTo(x0 + dw * 0.460, y0 + dh * 0.668);
  g.stroke();
  g.restore();

  g.restore();

  // 6. Subtle animated RGB ambient bounce reflection on the train floor beneath the glass side!
  const floorH = (baseHue + 180) % 360;
  g.save();
  g.globalCompositeOperation = "screen";
  g.translate(0, dh * 0.015);
  g.scale(1, 0.22);
  const fg = g.createRadialGradient(0, 0, dw * 0.06, 0, 0, dw * 0.58);
  fg.addColorStop(0.0, `hsla(${floorH.toFixed(0)}, 90%, 64%, 0.26)`);
  fg.addColorStop(0.55, `hsla(${((floorH + 45) % 360).toFixed(0)}, 85%, 56%, 0.11)`);
  fg.addColorStop(1.0, `hsla(${floorH.toFixed(0)}, 85%, 50%, 0)`);
  g.fillStyle = fg;
  g.beginPath();
  g.arc(0, 0, dw * 0.58, 0, Math.PI * 2);
  g.fill();
  g.restore();
}

// Delicate nostalgic anime-style floating "z · Z · z" sleeping animation rising above Rara's comic book!
function drawRaraSleepZzz(g, headX, headY, raraSize, t) {
  const letters = ["z", "Z", "z"];
  g.save();
  g.textAlign = "center";
  g.textBaseline = "middle";
  for (let i = 0; i < letters.length; i++) {
    const u = (t * 0.23 + i * 0.333) % 1;
    // Smooth fade-in (0..0.18) -> linger -> soft dissolve (0.66..1.0)
    const alpha = u < 0.18
      ? u / 0.18
      : u > 0.66
        ? Math.max(0, 1 - (u - 0.66) / 0.34)
        : 1.0;
    if (alpha <= 0.01) continue;

    const driftX = u * raraSize * 0.085 + Math.sin(u * Math.PI * 2.2 + i * 1.1) * raraSize * 0.018;
    const driftY = -u * raraSize * 0.175;
    const scale = 0.72 + u * 0.44;
    const tilt = Math.sin(u * Math.PI * 2 + i) * 0.14 + 0.08;
    const fontSize = Math.max(11, Math.round(raraSize * (i === 1 ? 0.044 : 0.036)));

    g.save();
    g.translate(headX + driftX, headY + driftY);
    g.rotate(tilt);
    g.scale(scale, scale);
    g.globalAlpha = alpha * 0.86;
    g.font = `italic 600 ${fontSize}px "Cormorant Garamond", Georgia, serif`;
    g.lineWidth = 3.2;
    g.lineJoin = "round";
    g.strokeStyle = "rgba(44, 24, 38, 0.68)";
    g.strokeText(letters[i], 0, 0);
    g.shadowColor = "rgba(255, 214, 152, 0.55)";
    g.shadowBlur = 7;
    g.fillStyle = "#fff4e2";
    g.fillText(letters[i], 0, 0);
    g.restore();
  }
  g.restore();
}

// Dev Prop Layout Editor state (toggle with Ctrl+Shift — supports BOTH Era A SMK & Era B Univ props!)
const CH2_LAYOUT_STORAGE_KEY = "ch2_train_prop_layout_v1";
const ALL_EDITABLE_PROPS = [...SMK_PROPS, ...UNI_PROPS];
const DEFAULT_PROP_LAYOUT = {};
ALL_EDITABLE_PROPS.forEach((p) => {
  p.flipX = false;
  p.hidden = false;
  DEFAULT_PROP_LAYOUT[p.id] = {
    nx: p.nx,
    nyBottom: p.nyBottom,
    nw: p.nw,
    squashY: p.squashY,
    rot: p.rot,
    flipX: false,
    hidden: false,
  };
});

function loadSavedPropLayout() {
  try {
    const raw = localStorage.getItem(CH2_LAYOUT_STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    ALL_EDITABLE_PROPS.forEach((p) => {
      const s = saved[p.id];
      if (!s) return;
      if (typeof s.nx === "number") p.nx = s.nx;
      if (typeof s.nyBottom === "number") p.nyBottom = s.nyBottom;
      if (typeof s.nw === "number") p.nw = s.nw;
      if (typeof s.squashY === "number") p.squashY = s.squashY;
      if (typeof s.rot === "number") p.rot = s.rot;
      if (typeof s.flipX === "boolean") p.flipX = s.flipX;
      if (typeof s.hidden === "boolean") p.hidden = s.hidden;
    });
  } catch (_) {}
}
loadSavedPropLayout();

let devMode = false;
let selectedPropId = SMK_PROPS[0].id;
let draggingProp = null;
let dragOffset = { x: 0, y: 0 };
let didDragMove = false;

const imgs = {};
const blendedChars = {};
const sceneCache = {
  w: 0,
  h: 0,
  meadowDay: null,
  meadowSunset: null,
  interiorDay: null,
  interiorSunset: null,
  bloomDay: null,
  bloomSunset: null,
  shadowDay: null,
  shadowSunset: null,
  moteDay: null,
  moteSunset: null,
  interiorRect: null,
  meadowTileW: 0,
  meadowTileH: 0,
};
let loadedCount = 0;
let cacheDirty = true;
const assetKeys = Object.keys(ASSETS);

// Pre-bake Sakuga environmental lighting, true multiply lower-leg ambient shadow,
// color-temperature grading, and upper hair/shoulder window light-wrap ONCE on load!
function bakeBlendedChar(img, isUni) {
  const size = 768;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const g = c.getContext("2d");
  g.imageSmoothingEnabled = true;
  g.imageSmoothingQuality = "high";

  // 1. Subtle backlit hair/shoulder light-wrap glow behind upper silhouette (window glare wrapping hair)
  const rimBuf = document.createElement("canvas");
  rimBuf.width = size;
  rimBuf.height = size;
  const rg = rimBuf.getContext("2d");
  rg.save();
  rg.shadowColor = isUni ? "rgba(255, 204, 140, 0.85)" : "rgba(194, 240, 255, 0.85)";
  rg.shadowBlur = 12;
  rg.drawImage(img, 0, 0, size, size);
  rg.restore();
  rg.save();
  rg.globalCompositeOperation = "destination-in";
  const rimMask = rg.createLinearGradient(0, size * 0.06, 0, size * 0.62);
  rimMask.addColorStop(0.0, "rgba(255,255,255,0.88)");
  rimMask.addColorStop(0.65, "rgba(255,255,255,0.34)");
  rimMask.addColorStop(1.0, "rgba(255,255,255,0.0)");
  rg.fillStyle = rimMask;
  rg.fillRect(0, 0, size, size);
  rg.restore();
  g.drawImage(rimBuf, 0, 0);

  // 2. Render base sprite into isolated body buffer & apply true MULTIPLY + SCREEN compositing masked strictly to alpha
  const body = document.createElement("canvas");
  body.width = size;
  body.height = size;
  const bg = body.getContext("2d");
  bg.imageSmoothingEnabled = true;
  bg.imageSmoothingQuality = "high";
  bg.drawImage(img, 0, 0, size, size);

  bg.save();
  bg.globalCompositeOperation = "multiply";
  const multGrad = bg.createLinearGradient(0, size * 0.08, 0, size * 0.97);
  if (isUni) {
    multGrad.addColorStop(0.00, "rgba(255, 240, 224, 1)");
    multGrad.addColorStop(0.42, "rgba(248, 222, 200, 1)");
    multGrad.addColorStop(0.66, "rgba(222, 186, 174, 1)");
    multGrad.addColorStop(0.84, "rgba(196, 162, 158, 1)");
    multGrad.addColorStop(1.00, "rgba(176, 144, 144, 1)");
  } else {
    multGrad.addColorStop(0.00, "rgba(240, 250, 255, 1)");
    multGrad.addColorStop(0.42, "rgba(220, 234, 248, 1)");
    multGrad.addColorStop(0.66, "rgba(194, 208, 232, 1)");
    multGrad.addColorStop(0.84, "rgba(176, 194, 220, 1)");
    multGrad.addColorStop(1.00, "rgba(160, 180, 206, 1)");
  }
  bg.fillStyle = multGrad;
  bg.fillRect(0, 0, size, size);

  bg.globalCompositeOperation = "screen";
  const wrapGrad = bg.createLinearGradient(0, size * 0.06, 0, size * 0.56);
  if (isUni) {
    wrapGrad.addColorStop(0.00, "rgba(255, 208, 148, 0.28)");
    wrapGrad.addColorStop(0.48, "rgba(255, 184, 132, 0.12)");
    wrapGrad.addColorStop(1.00, "rgba(255, 168, 120, 0.00)");
  } else {
    wrapGrad.addColorStop(0.00, "rgba(196, 238, 255, 0.24)");
    wrapGrad.addColorStop(0.48, "rgba(160, 218, 255, 0.10)");
    wrapGrad.addColorStop(1.00, "rgba(148, 208, 255, 0.00)");
  }
  bg.fillStyle = wrapGrad;
  bg.fillRect(0, 0, size, size);

  const sunKiss = bg.createRadialGradient(size * 0.58, size * 0.26, size * 0.03, size * 0.56, size * 0.32, size * 0.30);
  if (isUni) {
    sunKiss.addColorStop(0, "rgba(255, 214, 152, 0.20)");
    sunKiss.addColorStop(1, "rgba(255, 186, 132, 0)");
  } else {
    sunKiss.addColorStop(0, "rgba(220, 246, 255, 0.16)");
    sunKiss.addColorStop(1, "rgba(176, 224, 255, 0)");
  }
  bg.fillStyle = sunKiss;
  bg.fillRect(0, 0, size, size);

  bg.globalCompositeOperation = "destination-in";
  bg.drawImage(img, 0, 0, size, size);
  bg.restore();

  g.drawImage(body, 0, 0);
  return c;
}

// Pre-bake studio-grade anime compositing onto SMK props ONCE on load:
//   1. Subtle upper window backlight rim-wrap
//   2. Cool cyan-lavender MULTIPLY directional shading (top sunlit -> bottom in bench/floor shade)
//   3. Black-level lift (SCREEN cool slate-blue) so dark PC case/tablet bezels match the Day carriage's shadow floor!
function bakeBlendedProp(img, isFloor, isUni = false) {
  const pad = 10;
  const iw = img.naturalWidth || 512;
  const ih = img.naturalHeight || 512;
  const w = iw + pad * 2;
  const h = ih + pad * 2;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d");
  g.imageSmoothingEnabled = true;
  g.imageSmoothingQuality = "high";

  // 0. Pre-baked soft feathered environmental shadows (zero hard ellipse edge, zero per-frame gradient cost!)
  const cx = w * 0.5;
  const baseY = pad + ih - 2;
  g.save();
  // 0a. Soft ambient occlusion behind object against backrest/bench plinth
  const backGrad = g.createRadialGradient(cx, baseY - ih * 0.28, iw * 0.08, cx, baseY - ih * 0.28, iw * 0.52);
  if (isUni) {
    backGrad.addColorStop(0.0, isFloor ? "rgba(44, 24, 34, 0.30)" : "rgba(56, 30, 44, 0.26)");
    backGrad.addColorStop(0.6, isFloor ? "rgba(44, 24, 34, 0.10)" : "rgba(56, 30, 44, 0.10)");
    backGrad.addColorStop(1.0, "rgba(44, 24, 34, 0.0)");
  } else {
    backGrad.addColorStop(0.0, isFloor ? "rgba(22, 34, 52, 0.26)" : "rgba(38, 46, 86, 0.22)");
    backGrad.addColorStop(0.6, isFloor ? "rgba(22, 34, 52, 0.08)" : "rgba(38, 46, 86, 0.08)");
    backGrad.addColorStop(1.0, "rgba(22, 34, 52, 0.0)");
  }
  g.fillStyle = backGrad;
  g.fillRect(0, 0, w, h);

  // 0b. Wide feathered base contact shadow directly underneath the object's bottom edge
  g.translate(cx, baseY);
  g.scale(1, 0.16);
  const baseGrad = g.createRadialGradient(0, 0, iw * 0.10, 0, 0, iw * 0.50);
  if (isUni) {
    baseGrad.addColorStop(0.0, isFloor ? "rgba(38, 20, 26, 0.56)" : "rgba(48, 24, 34, 0.48)");
    baseGrad.addColorStop(0.62, isFloor ? "rgba(42, 22, 28, 0.24)" : "rgba(50, 26, 36, 0.22)");
    baseGrad.addColorStop(1.0, "rgba(40, 20, 28, 0.0)");
  } else {
    baseGrad.addColorStop(0.0, isFloor ? "rgba(16, 26, 42, 0.54)" : "rgba(22, 30, 62, 0.48)");
    baseGrad.addColorStop(0.62, isFloor ? "rgba(20, 32, 48, 0.24)" : "rgba(28, 36, 70, 0.22)");
    baseGrad.addColorStop(1.0, "rgba(20, 30, 50, 0.0)");
  }
  g.fillStyle = baseGrad;
  g.beginPath();
  g.arc(0, 0, iw * 0.50, 0, Math.PI * 2);
  g.fill();
  g.restore();

  // 1. Soft upper window rim-wrap behind top edge (Day cyan or Sunset golden-peach!)
  const rim = document.createElement("canvas");
  rim.width = w;
  rim.height = h;
  const rg = rim.getContext("2d");
  rg.save();
  rg.shadowColor = isUni
    ? (isFloor ? "rgba(255, 198, 138, 0.52)" : "rgba(255, 208, 148, 0.68)")
    : (isFloor ? "rgba(182, 224, 250, 0.50)" : "rgba(196, 236, 255, 0.68)");
  rg.shadowBlur = 9;
  rg.drawImage(img, pad, pad, iw, ih);
  rg.restore();
  rg.save();
  rg.globalCompositeOperation = "destination-in";
  const rimMask = rg.createLinearGradient(0, pad, 0, pad + ih * 0.55);
  rimMask.addColorStop(0.0, "rgba(255,255,255,0.72)");
  rimMask.addColorStop(1.0, "rgba(255,255,255,0.0)");
  rg.fillStyle = rimMask;
  rg.fillRect(0, 0, w, h);
  rg.restore();
  g.drawImage(rim, 0, 0);

  // 2. Isolated body buffer for crisp masked MULTIPLY + Black-Level Lift + Atmospheric Veil
  const body = document.createElement("canvas");
  body.width = w;
  body.height = h;
  const bg = body.getContext("2d");
  bg.imageSmoothingEnabled = true;
  bg.imageSmoothingQuality = "high";
  bg.drawImage(img, pad, pad, iw, ih);

  bg.save();
  // 2a. Directional MULTIPLY shading (Day cool cyan-lavender OR Sunset golden-plum!)
  bg.globalCompositeOperation = "multiply";
  const mult = bg.createLinearGradient(0, pad, 0, pad + ih);
  if (isUni) {
    if (isFloor) {
      mult.addColorStop(0.00, "rgba(250, 226, 206, 1)");
      mult.addColorStop(0.52, "rgba(228, 196, 186, 1)");
      mult.addColorStop(1.00, "rgba(192, 158, 158, 1)");
    } else {
      mult.addColorStop(0.00, "rgba(255, 234, 214, 1)");
      mult.addColorStop(0.55, "rgba(232, 198, 190, 1)");
      mult.addColorStop(1.00, "rgba(202, 168, 168, 1)");
    }
  } else if (isFloor) {
    mult.addColorStop(0.00, "rgba(196, 216, 238, 1)");
    mult.addColorStop(0.48, "rgba(174, 196, 224, 1)");
    mult.addColorStop(1.00, "rgba(146, 170, 202, 1)");
  } else {
    mult.addColorStop(0.00, "rgba(216, 230, 248, 1)");
    mult.addColorStop(0.55, "rgba(188, 204, 232, 1)");
    mult.addColorStop(1.00, "rgba(160, 178, 214, 1)");
  }
  bg.fillStyle = mult;
  bg.fillRect(0, 0, w, h);

  // 2b. Anime Black-Level Lift
  bg.globalCompositeOperation = "screen";
  const blackLift = bg.createLinearGradient(0, pad, 0, pad + ih);
  if (isUni) {
    blackLift.addColorStop(0.00, "rgba(76, 48, 56, 0.22)");
    blackLift.addColorStop(0.60, "rgba(62, 38, 48, 0.18)");
    blackLift.addColorStop(1.00, "rgba(50, 32, 42, 0.15)");
  } else if (isFloor) {
    blackLift.addColorStop(0.00, "rgba(44, 68, 98, 0.34)");
    blackLift.addColorStop(0.60, "rgba(38, 60, 88, 0.28)");
    blackLift.addColorStop(1.00, "rgba(32, 52, 78, 0.24)");
  } else {
    blackLift.addColorStop(0.00, "rgba(62, 86, 126, 0.28)");
    blackLift.addColorStop(0.55, "rgba(50, 72, 114, 0.22)");
    blackLift.addColorStop(1.00, "rgba(42, 60, 102, 0.18)");
  }
  bg.fillStyle = blackLift;
  bg.fillRect(0, 0, w, h);

  // 2c. Gentle top window skylight scatter
  const topLight = bg.createLinearGradient(0, pad, 0, pad + ih * 0.42);
  if (isUni) {
    topLight.addColorStop(0.0, "rgba(255, 214, 158, 0.16)");
    topLight.addColorStop(1.0, "rgba(255, 196, 140, 0.0)");
  } else {
    topLight.addColorStop(0.0, isFloor ? "rgba(196, 234, 255, 0.14)" : "rgba(210, 242, 255, 0.18)");
    topLight.addColorStop(1.0, "rgba(196, 234, 255, 0.0)");
  }
  bg.fillStyle = topLight;
  bg.fillRect(0, 0, w, h);

  // Clip strictly back to original sprite alpha mask
  bg.globalCompositeOperation = "destination-in";
  bg.drawImage(img, pad, pad, iw, ih);
  bg.restore();

  g.drawImage(body, 0, 0);
  return c;
}

// Pre-bake warm Golden-Hour Sunset Sakuga blending onto standing cameo Gita (preserves portrait aspect ratio!)
function bakeBlendedGita(img) {
  const pad = 14;
  const iw = img.naturalWidth || 460;
  const ih = img.naturalHeight || 1400;
  const w = iw + pad * 2;
  const h = ih + pad * 2;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d");
  g.imageSmoothingEnabled = true;
  g.imageSmoothingQuality = "high";

  // 1. Warm golden sunset window backlight rim-wrap along upper/left contour
  const rim = document.createElement("canvas");
  rim.width = w;
  rim.height = h;
  const rg = rim.getContext("2d");
  rg.save();
  rg.shadowColor = "rgba(255, 198, 134, 0.72)";
  rg.shadowBlur = 14;
  rg.drawImage(img, pad, pad, iw, ih);
  rg.restore();
  rg.save();
  rg.globalCompositeOperation = "destination-in";
  const rimMask = rg.createLinearGradient(pad, pad, pad + iw * 0.78, pad + ih * 0.68);
  rimMask.addColorStop(0.0, "rgba(255,255,255,0.88)");
  rimMask.addColorStop(0.6, "rgba(255,255,255,0.34)");
  rimMask.addColorStop(1.0, "rgba(255,255,255,0.0)");
  rg.fillStyle = rimMask;
  rg.fillRect(0, 0, w, h);
  rg.restore();
  g.drawImage(rim, 0, 0);

  // 2. Masked MULTIPLY directional sunset shading + warm plum black-level lift + golden window scatter
  const body = document.createElement("canvas");
  body.width = w;
  body.height = h;
  const bg = body.getContext("2d");
  bg.imageSmoothingEnabled = true;
  bg.imageSmoothingQuality = "high";
  bg.drawImage(img, pad, pad, iw, ih);

  bg.save();
  // 2a. Warm sunset directional MULTIPLY (peach-gold near top window -> warm mauve/plum shadow near floor)
  bg.globalCompositeOperation = "multiply";
  const mult = bg.createLinearGradient(0, pad, 0, pad + ih);
  mult.addColorStop(0.00, "rgba(255, 236, 218, 1)");
  mult.addColorStop(0.38, "rgba(248, 218, 198, 1)");
  mult.addColorStop(0.72, "rgba(220, 184, 176, 1)");
  mult.addColorStop(1.00, "rgba(182, 148, 150, 1)");
  bg.fillStyle = mult;
  bg.fillRect(0, 0, w, h);

  // 2b. Subtle warm sunset black-level lift (keeps black skirt & shoes integrated into sunset carriage atmosphere)
  bg.globalCompositeOperation = "screen";
  const lift = bg.createLinearGradient(pad, pad, pad + iw, pad + ih);
  lift.addColorStop(0.00, "rgba(86, 54, 62, 0.24)");
  lift.addColorStop(0.55, "rgba(64, 40, 56, 0.20)");
  lift.addColorStop(1.00, "rgba(52, 34, 48, 0.16)");
  bg.fillStyle = lift;
  bg.fillRect(0, 0, w, h);

  // 2c. Gentle warm golden sun-kiss from back-left sunset window across hair & blazer
  const sunKiss = bg.createRadialGradient(pad + iw * 0.22, pad + ih * 0.24, 10, pad + iw * 0.30, pad + ih * 0.28, iw * 0.72);
  sunKiss.addColorStop(0.0, "rgba(255, 212, 150, 0.22)");
  sunKiss.addColorStop(1.0, "rgba(255, 182, 124, 0.0)");
  bg.fillStyle = sunKiss;
  bg.fillRect(0, 0, w, h);

  bg.globalCompositeOperation = "destination-in";
  bg.drawImage(img, pad, pad, iw, ih);
  bg.restore();

  g.drawImage(body, 0, 0);
  return { canvas: c, pad, iw, ih };
}

function loadAssets() {
  assetKeys.forEach((k) => {
    const img = new Image();
    img.onload = () => {
      loadedCount += 1;
      if (k.startsWith("smk")) blendedChars[k] = bakeBlendedChar(img, false);
      else if (k.startsWith("uni")) blendedChars[k] = bakeBlendedChar(img, true);
      else if (k.startsWith("rara")) blendedChars[k] = bakeBlendedChar(img, true);
      else if (k.startsWith("gita")) blendedChars[k] = bakeBlendedGita(img);
      else if (k.startsWith("propSmk")) blendedProps[k] = bakeBlendedProp(img, k === "propSmkPkl", false);
      else if (k === "propUniAiLabPc") blendedProps[k] = bakeBlendedProp(img, true, true);
      else if (k === "propUniZenbookDuo") blendedProps[k] = bakeBlendedProp(img, false, true);
      cacheDirty = true;
    };
    img.onerror = () => { loadedCount += 1; };
    img.src = ASSETS[k];
    imgs[k] = img;
  });
}

// Offscreen synchronized buffers for Era A (SMK) & Era B (University) so diagonal wipe is 100% seamless!
const canvas = document.getElementById("ch2Canvas");
const ctx = canvas.getContext("2d");
const bufA = document.createElement("canvas");
const ctxA = bufA.getContext("2d");
const bufB = document.createElement("canvas");
const ctxB = bufB.getContext("2d");

const eraBadge = document.getElementById("eraBadge");
const eraLabel = document.getElementById("eraLabel");
const eraScrim = document.getElementById("eraScrim");
const eraCopyA = document.getElementById("eraCopyA");
const eraCopyB = document.getElementById("eraCopyB");
const scrollCue = document.getElementById("scrollCue");
const nextChBtn = document.getElementById("nextChBtn");
const wipeFill = document.getElementById("wipeFill");
const soundBtn = document.getElementById("soundBtn");

// Smooth inertial diagonal scroll state: 0.0 = 100% SMK, 1.0 = 100% Telkom University
let wipeTarget = 0.0;
let wipeProg = 0.0;
let overscrollToCh3 = 0;

// Subtle mouse parallax
const mouse = { nx: 0, ny: 0, sx: 0, sy: 0 };

// Horizontal panoramic panning for narrow/mobile viewports (desktop 16:9 stays 100% locked!)
let panX = 0;
let panTargetX = 0;
let panHasMoved = false;
let lastPanDragEndAt = 0;
const panCue = document.getElementById("panCue");

function getMaxPanX() {
  if (!sceneCache.interiorRect) return 0;
  const excess = (sceneCache.interiorRect.w - viewW) * 0.5 - 14;
  return excess > 36 ? excess : 0;
}

function syncPanBounds() {
  const maxPan = getMaxPanX();
  if (maxPan <= 0) {
    panX = 0;
    panTargetX = 0;
  } else {
    panTargetX = Math.max(-maxPan, Math.min(maxPan, panTargetX));
    panX = Math.max(-maxPan, Math.min(maxPan, panX));
  }
  if (panCue) {
    panCue.hidden = maxPan <= 0 || outroActive;
    panCue.classList.toggle("is-dismissed", panHasMoved);
  }
}

// Organic Sakuga 3-frame Idle Choreography (crisp cel-animation timing — ZERO alpha-dip blink!)
// [f: frame 1..3, dur: seconds, smooth: true only for gentle wind sway 1<->2; eye blinks (3) are instant crisp cel cuts!]
const IDLE_SEQ = [
  { f: 1, dur: 2.60, smooth: true },  // calm open eyes
  { f: 2, dur: 1.85, smooth: true },  // Sakuga wind breeze lifting hair & tie
  { f: 1, dur: 2.10, smooth: false }, // calm open eyes -> crisp blink next
  { f: 3, dur: 0.14, smooth: false }, // crisp natural anime eye blink (no ghosting!)
  { f: 1, dur: 1.75, smooth: true },  // calm open eyes
  { f: 2, dur: 2.05, smooth: false }, // longer gentle breeze -> peaceful blink next
  { f: 3, dur: 0.22, smooth: false }, // soft lingering blink
];
const IDLE_TOTAL = IDLE_SEQ.reduce((acc, s) => acc + s.dur, 0);

function getIdleBlendState(t) {
  let rem = t % IDLE_TOTAL;
  for (let i = 0; i < IDLE_SEQ.length; i++) {
    const step = IDLE_SEQ[i];
    if (rem < step.dur) {
      const nextStep = IDLE_SEQ[(i + 1) % IDLE_SEQ.length];
      // Only over-fade between wind breeze frames (1 <-> 2), NEVER fade during eye blinks (3)
      if (step.smooth && step.f !== nextStep.f && step.f !== 3 && nextStep.f !== 3) {
        const blendWindow = 0.14;
        const timeLeft = step.dur - rem;
        if (timeLeft < blendWindow) {
          const u = 1 - timeLeft / blendWindow;
          return { cur: step.f, next: nextStep.f, blend: u * u * (3 - 2 * u) };
        }
      }
      return { cur: step.f, next: step.f, blend: 0 };
    }
    rem -= step.dur;
  }
  return { cur: 1, next: 1, blend: 0 };
}

// Floating Sakuga sunlit dust motes (pre-baked soft glow sprites — zero arc/string GC per frame!)
const motes = Array.from({ length: 28 }, () => ({
  x: Math.random(),
  y: Math.random(),
  r: 1.5 + Math.random() * 2.8,
  vx: -0.024 - Math.random() * 0.042,
  vy: (Math.random() - 0.5) * 0.014,
  phase: Math.random() * Math.PI * 2,
}));

const URL_PARAMS = new URLSearchParams(window.location.search);
let isStandby = URL_PARAMS.get("standby") === "1" || URL_PARAMS.get("preview") === "1";
let standbyVol = isStandby ? 0.0 : 1.0;

// =========================================================================
// PURE TRAIN & JOURNEY AMBIENT SOUNDSCAPE (Default ON, resumes on first gesture)
//   - Smooth steel rail wheel rumble
//   - Subtle electric commuter train traction hum
//   - Airy journey breeze through carriage vents
//   - Rhythmic 4-beat railway bogie joint click-clack ("ba-dum... ba-dum...")
//   - When mounted as Chapter 1's live underlay (?standby=1), audio level is smoothly
//     driven from 0 -> 1 by Chapter 1's 50%..100% scroll and continues unbroken after promotion!
// =========================================================================
let audioOn = true;
if (isStandby) {
  document.body.classList.add("is-standby");
}
let actx = null;
let masterGain = null;
let ch2Bgm = null;
let whiteBuf = null;
let clackTimer = null;

function startTrainAudio() {
  if (actx) {
    if (actx.state === "suspended") actx.resume().catch(() => {});
    return;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  actx = new AC();

  const comp = actx.createDynamicsCompressor();
  comp.threshold.value = -12;
  comp.knee.value = 18;
  comp.ratio.value = 3.8;
  comp.connect(actx.destination);

  masterGain = actx.createGain();
  const targetGain = isStandby ? Math.max(0.0001, standbyVol * 1.30) : 1.30;
  masterGain.gain.setValueAtTime(isStandby ? targetGain : 0.0001, actx.currentTime);
  if (!isStandby) {
    masterGain.gain.linearRampToValueAtTime(1.30, actx.currentTime + 0.55);
  }
  masterGain.connect(comp);

  // Pink noise buffer for smooth steel rail rumble + passing journey breeze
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
    pd[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.08;
    b6 = w * 0.115926;
  }

  whiteBuf = actx.createBuffer(1, actx.sampleRate * 2, actx.sampleRate);
  const wd = whiteBuf.getChannelData(0);
  for (let i = 0; i < wd.length; i++) wd[i] = Math.random() * 2 - 1;

  // 1. Smooth steel rail wheel rumble
  const railSrc = actx.createBufferSource();
  railSrc.buffer = pink;
  railSrc.loop = true;
  const railLp = actx.createBiquadFilter();
  railLp.type = "lowpass";
  railLp.frequency.value = 235;
  const railG = actx.createGain();
  railG.gain.value = 0.42;
  railSrc.connect(railLp).connect(railG).connect(masterGain);
  railSrc.start();

  // 2. Electric commuter train soft traction motor hum
  [92, 184].forEach((hz, idx) => {
    const o = actx.createOscillator();
    const lp = actx.createBiquadFilter();
    const g = actx.createGain();
    o.type = "sine";
    o.frequency.value = hz;
    lp.type = "lowpass";
    lp.frequency.value = 260;
    g.gain.value = idx === 0 ? 0.032 : 0.014;
    o.connect(lp).connect(g).connect(masterGain);
    o.start();
  });

  // 3. Passing journey breeze along the carriage windows (slow natural swell)
  const windSrc = actx.createBufferSource();
  windSrc.buffer = pink;
  windSrc.loop = true;
  const windBp = actx.createBiquadFilter();
  windBp.type = "bandpass";
  windBp.frequency.value = 620;
  windBp.Q.value = 0.78;
  const windLfo = actx.createOscillator();
  const windLfoG = actx.createGain();
  windLfo.frequency.value = 0.14;
  windLfoG.gain.value = 180;
  windLfo.connect(windLfoG).connect(windBp.frequency);
  windLfo.start();
  const windG = actx.createGain();
  windG.gain.value = 0.24;
  windSrc.connect(windBp).connect(windG).connect(masterGain);
  windSrc.start();

  // 4. Realistic 4-beat railway bogie joint click-clack ("ba-dum ... ba-dum ...")
  let step = 0;
  clackTimer = setInterval(() => {
    if (!audioOn || !actx || !masterGain || !whiteBuf || (isStandby && standbyVol <= 0.005)) return;
    const pat = step % 6;
    step += 1;
    if (pat !== 0 && pat !== 1) return;
    const now = actx.currentTime;
    const s = actx.createBufferSource();
    s.buffer = whiteBuf;
    const bp = actx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = pat === 0 ? 205 : 265;
    bp.Q.value = 2.4;
    const g = actx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(pat === 0 ? 0.24 : 0.18, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
    s.connect(bp).connect(g).connect(masterGain);
    s.start(now, Math.random() * 0.6, 0.15);
  }, 205);

  // 5. Scroll-Morphing Generative Sunlit Indie-Electronic / Nurture-Style BGM (100% Web Audio API · Zero Copyright)
  if (window.PORTFOLIO_GEN_BGM && window.PORTFOLIO_GEN_BGM.createCh2SkyTrainBGM) {
    ch2Bgm = window.PORTFOLIO_GEN_BGM.createCh2SkyTrainBGM(actx, masterGain);
    if (ch2Bgm) ch2Bgm.setEraProgress(wipeProg);
  }
}

function stopTrainAudio() {
  if (clackTimer) { clearInterval(clackTimer); clackTimer = null; }
  if (ch2Bgm) {
    try { ch2Bgm.stop(); } catch (_) {}
    ch2Bgm = null;
  }
  if (actx) { try { actx.close(); } catch (_) {} }
  actx = null;
  masterGain = null;
  whiteBuf = null;
}

function updateTrainAudioMix(p) {
  // Smoothly morphs the Chapter 2 indie-electronic sky BGM from Bright Day (SMK) -> Golden-Hour Sunset (University)!
  if (ch2Bgm && typeof p === "number") {
    ch2Bgm.setEraProgress(p);
  }
}

["pointerdown", "keydown", "wheel", "touchstart"].forEach((ev) => {
  window.addEventListener(ev, () => { if (audioOn) startTrainAudio(); }, { passive: true });
});

soundBtn.addEventListener("click", () => {
  audioOn = !audioOn;
  soundBtn.textContent = audioOn ? "SOUND: ON" : "SOUND: OFF";
  if (audioOn) startTrainAudio();
  else stopTrainAudio();
});

if (!isStandby) {
  try { startTrainAudio(); } catch (_) {}
}

// Listen for seamless router standby volume & zero-gap activation messages from Chapter 1!
window.addEventListener("message", (e) => {
  if (!e.data || typeof e.data !== "object") return;
  if (e.data.type === "PORTFOLIO_DEV_MODE") {
    setDevMode(Boolean(e.data.active), true);
  } else if (e.data.type === "PORTFOLIO_SET_SOUND") {
    audioOn = Boolean(e.data.enabled);
    if (soundBtn) soundBtn.textContent = audioOn ? "SOUND: ON" : "SOUND: OFF";
    if (audioOn) {
      if (!isPaused) startTrainAudio();
    } else {
      stopTrainAudio();
    }
  } else if (e.data.type === "PORTFOLIO_DEV_ACTION") {
    if (e.data.action === "ch2_smk") wipeTarget = 0;
    else if (e.data.action === "ch2_split") wipeTarget = 0.5;
    else if (e.data.action === "ch2_uni") wipeTarget = 1;
    else if (e.data.action === "ch2_dev") setDevMode(!devMode);
  } else if (e.data.type === "PORTFOLIO_PAUSE") {
    isPaused = Boolean(e.data.paused);
    if (isPaused) {
      if (actx && actx.state === "running") actx.suspend().catch(() => {});
    } else {
      lastTime = performance.now();
      if (actx && actx.state === "suspended" && audioOn) actx.resume().catch(() => {});
    }
  } else if (e.data.type === "CH2_SET_STANDBY_VOLUME") {
    const level = Math.max(0, Math.min(1, Number(e.data.level) || 0));
    audioOn = e.data.soundOn !== false;
    soundBtn.textContent = audioOn ? "SOUND: ON" : "SOUND: OFF";
    standbyVol = level;
    if (audioOn && level > 0.005) {
      if (!actx) {
        try { startTrainAudio(); } catch (_) {}
      } else if (actx.state === "suspended") {
        actx.resume().catch(() => {});
      }
      if (actx && masterGain) {
        masterGain.gain.setTargetAtTime(level * 1.30, actx.currentTime, 0.10);
      }
    } else if (actx && masterGain) {
      masterGain.gain.setTargetAtTime(0.0001, actx.currentTime, 0.08);
    }
  } else if (e.data.type === "CH2_ACTIVATE") {
    isStandby = false;
    standbyVol = 1.0;
    document.body.classList.remove("is-standby");
    if (audioOn) {
      if (!actx) {
        try { startTrainAudio(); } catch (_) {}
      } else if (actx.state === "suspended") {
        actx.resume().catch(() => {});
      }
      if (actx && masterGain) {
        masterGain.gain.setTargetAtTime(1.30, actx.currentTime, 0.12);
      }
    }
  }
});

// =========================================================================
// HIGH-PERFORMANCE PRE-BAKED RENDERING ENGINE (Locked 60fps · Zero Per-Frame Gradients/Resampling!)
// =========================================================================
let viewW = window.innerWidth;
let viewH = window.innerHeight;
let renderDpr = 1;

function resizeCanvases() {
  // Cap DPR at 1.25 for silky 60fps even on 4K/HiDPI screens while keeping 1920x1080 anime crispness
  renderDpr = Math.min(window.devicePixelRatio || 1, 1.25);
  viewW = window.innerWidth;
  viewH = window.innerHeight;
  const cw = Math.floor(viewW * renderDpr);
  const ch = Math.floor(viewH * renderDpr);

  canvas.width = cw;
  canvas.height = ch;
  ctx.setTransform(renderDpr, 0, 0, renderDpr, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "medium";

  bufA.width = cw;
  bufA.height = ch;
  ctxA.setTransform(renderDpr, 0, 0, renderDpr, 0, 0);
  ctxA.imageSmoothingEnabled = true;
  ctxA.imageSmoothingQuality = "medium";

  bufB.width = cw;
  bufB.height = ch;
  ctxB.setTransform(renderDpr, 0, 0, renderDpr, 0, 0);
  ctxB.imageSmoothingEnabled = true;
  ctxB.imageSmoothingQuality = "medium";

  cacheDirty = true;
}

function coverRect(imgW, imgH, w, h, extra = 1.03) {
  const s = Math.max(w / imgW, h / imgH) * extra;
  const dw = imgW * s;
  const dh = imgH * s;
  return { x: (w - dw) * 0.5, y: (h - dh) * 0.5, w: dw, h: dh, scale: s };
}

function bakeMoteSprite(colorRgb) {
  const c = document.createElement("canvas");
  c.width = 16;
  c.height = 16;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(8, 8, 1, 8, 8, 8);
  grad.addColorStop(0, `rgba(${colorRgb}, 0.85)`);
  grad.addColorStop(0.5, `rgba(${colorRgb}, 0.35)`);
  grad.addColorStop(1, `rgba(${colorRgb}, 0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, 16, 16);
  return c;
}

function bakeMeadowStrip(img, tileW, tileH) {
  const tw = Math.ceil(tileW);
  const th = Math.ceil(tileH);
  const c = document.createElement("canvas");
  c.width = tw * 2;
  c.height = th;
  const g = c.getContext("2d");
  g.imageSmoothingEnabled = true;
  g.imageSmoothingQuality = "high";
  // Tile 0 (normal)
  g.drawImage(img, 0, 0, tw + 1, th);
  // Tile 1 (mirrored horizontally for 100% seamless infinite loop!)
  g.save();
  g.translate(tw * 2, 0);
  g.scale(-1, 1);
  g.drawImage(img, 0, 0, tw + 1, th);
  g.restore();
  return c;
}

function bakeScaledInterior(img, r) {
  const dw = Math.ceil(r.w * renderDpr);
  const dh = Math.ceil(r.h * renderDpr);
  const c = document.createElement("canvas");
  c.width = dw;
  c.height = dh;
  const g = c.getContext("2d");
  g.imageSmoothingEnabled = true;
  g.imageSmoothingQuality = "high";
  g.drawImage(img, 0, 0, dw, dh);
  return c;
}

// Pre-bake 3-point CTRA environmental shadows (backrest + seat cushion + floor loafers) ONCE per resize!
function bakeCharShadow(charSize, isUni) {
  const sw = Math.ceil(charSize * 0.56);
  const sh = Math.ceil(charSize * 0.62);
  const c = document.createElement("canvas");
  c.width = sw;
  c.height = sh;
  const g = c.getContext("2d");
  const cx = sw * 0.5;
  const feetY = sh - charSize * 0.055;
  const seatY = feetY - charSize * (0.965 - 0.630);
  const backY = feetY - charSize * (0.965 - 0.490);

  // Backrest ambient shadow
  const backSh = g.createRadialGradient(cx, backY, 6, cx, backY + 8, charSize * 0.18);
  backSh.addColorStop(0, isUni ? "rgba(56, 36, 48, 0.34)" : "rgba(44, 52, 92, 0.30)");
  backSh.addColorStop(0.6, isUni ? "rgba(56, 36, 48, 0.14)" : "rgba(44, 52, 92, 0.12)");
  backSh.addColorStop(1, "rgba(40, 44, 72, 0)");
  g.fillStyle = backSh;
  g.beginPath();
  g.ellipse(cx, backY + 8, charSize * 0.145, charSize * 0.135, 0, 0, Math.PI * 2);
  g.fill();

  // Seat cushion contact shadow
  const benchSh = g.createRadialGradient(cx, seatY + 5, 8, cx, seatY + 7, charSize * 0.22);
  benchSh.addColorStop(0, isUni ? "rgba(46, 26, 34, 0.44)" : "rgba(28, 36, 70, 0.40)");
  benchSh.addColorStop(0.55, isUni ? "rgba(46, 26, 34, 0.20)" : "rgba(28, 36, 70, 0.18)");
  benchSh.addColorStop(1, "rgba(24, 30, 56, 0)");
  g.fillStyle = benchSh;
  g.beginPath();
  g.ellipse(cx, seatY + 7, charSize * 0.195, charSize * 0.052, 0, 0, Math.PI * 2);
  g.fill();

  // Floor ambient & twin loafer contact shadows
  const footSpread = charSize * 0.064;
  const floorShadowColor = isUni ? "rgba(52, 32, 24, 0.46)" : "rgba(32, 42, 58, 0.40)";
  const floorShadowMid   = isUni ? "rgba(52, 32, 24, 0.18)" : "rgba(32, 42, 58, 0.16)";

  const ambFloor = g.createRadialGradient(cx, feetY + 2, 10, cx, feetY + 2, charSize * 0.20);
  ambFloor.addColorStop(0, floorShadowMid);
  ambFloor.addColorStop(1, "rgba(30, 30, 40, 0)");
  g.fillStyle = ambFloor;
  g.beginPath();
  g.ellipse(cx, feetY + 2, charSize * 0.19, charSize * 0.034, 0, 0, Math.PI * 2);
  g.fill();

  [-footSpread, footSpread].forEach((dx) => {
    const fx = cx + dx;
    const shoeSh = g.createRadialGradient(fx, feetY - 1, 2, fx, feetY - 1, charSize * 0.058);
    shoeSh.addColorStop(0, floorShadowColor);
    shoeSh.addColorStop(0.65, floorShadowMid);
    shoeSh.addColorStop(1, "rgba(30, 30, 40, 0)");
    g.fillStyle = shoeSh;
    g.beginPath();
    g.ellipse(fx, feetY - 1, charSize * 0.058, charSize * 0.016, 0, 0, Math.PI * 2);
    g.fill();
  });

  return { canvas: c, w: sw, h: sh, anchorX: cx, anchorY: feetY };
}

// Pre-bake feathered warm-plum floor contact shadows under Gita's twin heeled loafers
function bakeGitaShadow(gitaW) {
  const sw = Math.ceil(gitaW * 1.15);
  const sh = Math.ceil(gitaW * 0.34);
  const c = document.createElement("canvas");
  c.width = sw;
  c.height = sh;
  const g = c.getContext("2d");
  const cy = sh * 0.56;

  // Soft wide ambient ground occlusion under standing skirt & legs
  const amb = g.createRadialGradient(sw * 0.52, cy, 4, sw * 0.52, cy, gitaW * 0.44);
  amb.addColorStop(0.0, "rgba(48, 28, 34, 0.34)");
  amb.addColorStop(0.6, "rgba(48, 28, 34, 0.14)");
  amb.addColorStop(1.0, "rgba(48, 28, 34, 0.0)");
  g.fillStyle = amb;
  g.beginPath();
  g.ellipse(sw * 0.52, cy, gitaW * 0.42, gitaW * 0.095, 0, 0, Math.PI * 2);
  g.fill();

  // Crisp twin loafer contact shadows (matching Gita's left & right shoe spacing inside cropped sprite)
  [
    { x: sw * 0.44, rx: gitaW * 0.135, ry: gitaW * 0.044 },
    { x: sw * 0.65, rx: gitaW * 0.115, ry: gitaW * 0.042 },
  ].forEach((f) => {
    const sg = g.createRadialGradient(f.x, cy, 2, f.x, cy, f.rx);
    sg.addColorStop(0.0, "rgba(42, 22, 28, 0.52)");
    sg.addColorStop(0.62, "rgba(42, 22, 28, 0.22)");
    sg.addColorStop(1.0, "rgba(42, 22, 28, 0.0)");
    g.fillStyle = sg;
    g.beginPath();
    g.ellipse(f.x, cy, f.rx, f.ry, 0, 0, Math.PI * 2);
    g.fill();
  });

  return { canvas: c, w: sw, h: sh, anchorX: sw * 0.50, anchorY: cy };
}

// Pre-bake half-resolution Sakuga Window Bloom + Volumetric Sun-Shaft ONCE per resize (ultra-fast 1-drawImage VFX!)
function bakeSakugaBloom(w, h, isUni) {
  const bw = Math.max(320, Math.floor(w * 0.5));
  const bh = Math.max(180, Math.floor(h * 0.5));
  const c = document.createElement("canvas");
  c.width = bw;
  c.height = bh;
  const g = c.getContext("2d");

  const sunX = bw * 0.44;
  const sunY = bh * 0.28;
  const bloom = g.createRadialGradient(sunX, sunY, 10, sunX, sunY + bh * 0.10, bw * 0.48);
  if (isUni) {
    bloom.addColorStop(0, "rgba(255, 224, 174, 0.28)");
    bloom.addColorStop(0.45, "rgba(255, 168, 134, 0.12)");
    bloom.addColorStop(1, "rgba(180, 110, 160, 0)");
  } else {
    bloom.addColorStop(0, "rgba(232, 250, 255, 0.30)");
    bloom.addColorStop(0.45, "rgba(148, 224, 255, 0.13)");
    bloom.addColorStop(1, "rgba(110, 180, 255, 0)");
  }
  g.fillStyle = bloom;
  g.fillRect(0, 0, bw, bh);

  const shaft = g.createLinearGradient(sunX - 90, 0, sunX + 110, bh * 0.92);
  shaft.addColorStop(0, "rgba(255,255,255,0)");
  shaft.addColorStop(0.35, isUni ? "rgba(255, 212, 160, 0.13)" : "rgba(220, 248, 255, 0.14)");
  shaft.addColorStop(0.65, isUni ? "rgba(255, 190, 146, 0.07)" : "rgba(186, 236, 255, 0.08)");
  shaft.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = shaft;
  g.beginPath();
  g.moveTo(sunX - 110, 0);
  g.lineTo(sunX + 65, 0);
  g.lineTo(sunX + 170, bh);
  g.lineTo(sunX - 15, bh);
  g.closePath();
  g.fill();

  return c;
}

function rebuildSceneCaches() {
  cacheDirty = false;
  sceneCache.w = viewW;
  sceneCache.h = viewH;

  if (!sceneCache.moteDay) sceneCache.moteDay = bakeMoteSprite("228, 250, 255");
  if (!sceneCache.moteSunset) sceneCache.moteSunset = bakeMoteSprite("255, 224, 176");

  // Pre-bake viewport-matched seamless meadow strips (2-tile mirrored)
  const tileH = viewH * 0.72;
  if (imgs.meadowDay && imgs.meadowDay.complete && imgs.meadowDay.naturalWidth > 0) {
    const tileW = (imgs.meadowDay.naturalWidth / imgs.meadowDay.naturalHeight) * tileH;
    sceneCache.meadowTileW = tileW;
    sceneCache.meadowTileH = tileH;
    sceneCache.meadowDay = bakeMeadowStrip(imgs.meadowDay, tileW, tileH);
  }
  if (imgs.meadowSunset && imgs.meadowSunset.complete && imgs.meadowSunset.naturalWidth > 0) {
    const tileW = (imgs.meadowSunset.naturalWidth / imgs.meadowSunset.naturalHeight) * tileH;
    sceneCache.meadowTileW = tileW;
    sceneCache.meadowTileH = tileH;
    sceneCache.meadowSunset = bakeMeadowStrip(imgs.meadowSunset, tileW, tileH);
  }

  // Pre-bake viewport-matched train interiors + CTRA shadows + Sakuga bloom textures
  const refInt = imgs.interiorDay && imgs.interiorDay.naturalWidth > 0 ? imgs.interiorDay : imgs.interiorSunset;
  if (refInt && refInt.complete && refInt.naturalWidth > 0) {
    const r = coverRect(refInt.naturalWidth, refInt.naturalHeight, viewW, viewH, 1.03);
    sceneCache.interiorRect = r;
    if (imgs.interiorDay && imgs.interiorDay.complete && imgs.interiorDay.naturalWidth > 0) {
      sceneCache.interiorDay = bakeScaledInterior(imgs.interiorDay, r);
    }
    if (imgs.interiorSunset && imgs.interiorSunset.complete && imgs.interiorSunset.naturalWidth > 0) {
      sceneCache.interiorSunset = bakeScaledInterior(imgs.interiorSunset, r);
    }
    const charSize = r.h * 0.680;
    sceneCache.shadowDay = bakeCharShadow(charSize, false);
    sceneCache.shadowSunset = bakeCharShadow(charSize, true);
    const gitaH = ((GITA_GEOM.feetNy - GITA_GEOM.strapNy) / (GITA_GEOM.spriteFeetNy - GITA_GEOM.handNy)) * r.h;
    const gitaW = gitaH * (420 / 1390);
    sceneCache.gitaShadow = bakeGitaShadow(gitaW);
  }

  sceneCache.bloomDay = bakeSakugaBloom(viewW, viewH, false);
  sceneCache.bloomSunset = bakeSakugaBloom(viewW, viewH, true);
  syncPanBounds();
}

// Ultra-fast endless scrolling meadow using pre-baked 2-tile mirrored strip (only 2 drawImage calls, zero scale(-1,1)!)
function drawEndlessMeadow(g, strip, w, h, t, isSunset) {
  if (!strip) {
    g.fillStyle = isSunset ? "#3b2c4e" : "#74c8e8";
    g.fillRect(0, 0, w, h);
    return;
  }

  const stripW = strip.width;
  const tileH = sceneCache.meadowTileH;
  const yOff = h * 0.04 - mouse.sy * 7;
  const scrollOffset = ((t * 165) % stripW) + mouse.sx * 10 - panX * 0.35;

  let startX = -((scrollOffset % stripW + stripW) % stripW);
  while (startX < w) {
    g.drawImage(strip, startX, yOff, stripW, tileH);
    startX += stripW - 1;
  }

  // Passing foreground power-pole silhouette outside the train glass
  const poleCycle = w + 760;
  const poleX = w + 260 - ((t * 680) % poleCycle);
  g.fillStyle = isSunset ? "rgba(44, 24, 38, 0.30)" : "rgba(38, 64, 86, 0.22)";
  g.fillRect(poleX, h * 0.22, 10, h * 0.42);
  g.fillRect(poleX - 30, h * 0.32, 70, 4);
}

function drawEraScene(g, w, h, t, isUni, idleState) {
  const meadowStrip = isUni ? sceneCache.meadowSunset : sceneCache.meadowDay;
  const interiorTex = isUni ? sceneCache.interiorSunset : sceneCache.interiorDay;
  const r = sceneCache.interiorRect;

  // Subtle rhythmic train carriage vertical rail-joint bobbing
  const railPhase = (t * 0.91) % 1;
  const railBump = (railPhase < 0.08 ? Math.sin((railPhase / 0.08) * Math.PI) * 1.9 : 0) + Math.sin(t * 2.4) * 1.1;

  // 1. Moving Liminal Meadow & Clouds visible through all transparent windows & sliding doors
  drawEndlessMeadow(g, meadowStrip, w, h, t, isUni);

  // 2. Pre-scaled Day / Sunset Train Interior (1:1 pixel blit!)
  if (interiorTex && r) {
    const ix = r.x + panX - mouse.sx * 14;
    const iy = r.y - mouse.sy * 8 + railBump * 0.65;
    g.drawImage(interiorTex, ix, iy, r.w, r.h);

    // 2b. SMK Era A Interactive Achievement Props resting on cushions & floor (swept away cleanly by diagonal wipe!)
    if (!isUni) {
      const nextBoxes = [];
      for (let i = 0; i < SMK_PROPS.length; i++) {
        const p = SMK_PROPS[i];
        if (p.hidden && !devMode) continue;
        const tex = blendedProps[p.assetKey] || imgs[p.assetKey];
        if (!tex) continue;
        const tw = tex instanceof HTMLCanvasElement ? tex.width : tex.naturalWidth;
        const th = tex instanceof HTMLCanvasElement ? tex.height : tex.naturalHeight;
        if (!tw || !th) continue;

        const isSelected = devMode && selectedPropId === p.id;
        const isHovered = !devMode && hoveredPropId === p.id && wipeProg < 0.62;
        const hoverScale = isHovered ? 1.045 : 1.0;
        const hoverLift = isHovered ? -4 : 0;

        const dw = r.w * p.nw * hoverScale;
        const dh = dw * (th / tw) * p.squashY;
        const px = ix + r.w * p.nx - mouse.sx * (p.surface === "floor" ? 5 : 3);
        const pyBottom = iy + r.h * p.nyBottom + railBump * (p.surface === "floor" ? 0.68 : 0.72) + hoverLift;

        // Draw pre-baked environmentally blended prop + feathered 3D shadow in ONE crisp GPU blit!
        g.save();
        if (p.hidden) g.globalAlpha = 0.32;
        g.translate(px, pyBottom);
        if (p.rot) g.rotate(p.rot);
        if (p.flipX) g.scale(-1, 1);
        if (isHovered || isSelected) {
          g.shadowColor = isSelected ? "rgba(120, 232, 255, 0.95)" : "rgba(176, 238, 255, 0.85)";
          g.shadowBlur = 16;
        }
        g.drawImage(tex, -dw * 0.5, -dh * 0.97, dw, dh);
        if (p.id === "smk_bnsp_design") {
          // Disable shadowBlur before clipping the cycling graphic-design wallpaper inside the tablet glass!
          g.shadowBlur = 0;
          drawTabletDynamicScreen(g, dw, dh, t);
        }
        g.restore();

        // Dev Mode dashed selection outline
        if (devMode) {
          g.save();
          g.strokeStyle = isSelected ? "rgba(120, 234, 255, 0.95)" : "rgba(255, 255, 255, 0.38)";
          g.lineWidth = isSelected ? 2 : 1;
          g.setLineDash([5, 4]);
          g.strokeRect(px - dw * 0.5, pyBottom - dh, dw, dh);
          g.restore();
        }

        // Subtle pulsing interactive sparkle beacon + hover pill label (hidden in Dev Mode so dragging is clean)
        if (!devMode && !p.hidden && wipeProg < 0.55) {
          const pulse = 0.55 + 0.45 * Math.sin(t * 2.8 + i * 1.9);
          const bx = px + dw * 0.34;
          const by = pyBottom - dh * 0.84;
          g.save();
          g.fillStyle = `rgba(220, 248, 255, ${(0.28 + 0.32 * pulse).toFixed(3)})`;
          g.beginPath();
          g.arc(bx, by, 5.5 + pulse * 2.5, 0, Math.PI * 2);
          g.fill();
          g.fillStyle = "rgba(255, 255, 255, 0.94)";
          g.beginPath();
          g.arc(bx, by, 2.3, 0, Math.PI * 2);
          g.fill();

          if (isHovered) {
            g.font = '500 10.5px "JetBrains Mono", monospace';
            const padX = 10;
            const textW = g.measureText(p.label).width;
            const pillW = textW + padX * 2;
            const pillH = 24;
            const pillX = Math.max(12, Math.min(w - pillW - 12, px - pillW * 0.5));
            const pillY = Math.max(12, pyBottom - dh - 34);
            g.fillStyle = "rgba(12, 22, 42, 0.84)";
            g.strokeStyle = "rgba(186, 234, 255, 0.58)";
            g.lineWidth = 1;
            g.beginPath();
            g.roundRect(pillX, pillY, pillW, pillH, 5);
            g.fill();
            g.stroke();
            g.fillStyle = "#f2faff";
            g.textAlign = "center";
            g.textBaseline = "middle";
            g.fillText(p.label, pillX + pillW * 0.5, pillY + pillH * 0.5 + 0.5);
          }
          g.restore();
        }

        nextBoxes.push({
          prop: p,
          x: px - dw * 0.5,
          y: pyBottom - dh,
          w: dw,
          h: dh,
          px,
          pyBottom,
        });
      }
      propScreenBoxes = nextBoxes;
    } else {
      // 2c. ERA B (Telkom University Sunset) Interactive Props & Editable Cameos (Rara Napping + AI Lab RTX 5070 Ti PC)
      const nextUniPropBoxes = [];
      for (let i = 0; i < UNI_PROPS.length; i++) {
        const p = UNI_PROPS[i];
        if (p.hidden && !devMode) continue;

        const isSelected = devMode && selectedPropId === p.id;
        const isHovered = !devMode && hoveredUniId === p.id && wipeProg > 0.38;

        // --- SPECIAL RENDER PATH: Napping Rara (2-frame sleeping animation + floating "z Z z" + Dev Tools editable!) ---
        if (p.isRaraCameo) {
          const r1Img = blendedChars.rara1 || imgs.rara1;
          const r2Img = blendedChars.rara2 || imgs.rara2;
          if (!r1Img) continue;

          const raraSize = r.w * p.nw;
          const dw = raraSize;
          const dh = raraSize * p.squashY;
          const px = ix + r.w * p.nx - mouse.sx * 4;
          const pyBottom = iy + r.h * p.nyBottom + railBump * 0.72;

          const raraSleepPhase = t * 1.25;
          const raraBlend = 0.5 - 0.5 * Math.cos(raraSleepPhase);
          const raraBreathY = 1 + Math.sin(raraSleepPhase - Math.PI * 0.5) * 0.006;
          const raraSway = Math.sin(t * 1.35 - 0.45) * 0.0045;

          // Grounded 3-point sunset shadow (backrest + cushion seat + twin loafers) scaled with Rara!
          if (sceneCache.shadowSunset && !p.hidden) {
            const rsh = sceneCache.shadowSunset;
            const refCharSize = r.h * 0.680;
            const rScale = raraSize / refCharSize;
            g.drawImage(
              rsh.canvas,
              px - rsh.anchorX * rScale,
              pyBottom - rsh.anchorY * rScale,
              rsh.w * rScale,
              rsh.h * rScale
            );
          }

          const drawRaraFrame = (img, alpha) => {
            if (!img || alpha <= 0.005) return;
            const ready = img instanceof HTMLCanvasElement ? img.width > 0 : (img.complete && img.naturalWidth > 0);
            if (!ready) return;
            g.save();
            g.globalAlpha = p.hidden ? alpha * 0.32 : alpha;
            g.translate(px, pyBottom);
            g.rotate(p.rot + raraSway);
            if (p.flipX) g.scale(-1, 1);
            g.scale(1, raraBreathY);
            if (isHovered || isSelected) {
              g.shadowColor = isSelected ? "rgba(255, 210, 140, 0.95)" : "rgba(255, 216, 152, 0.72)";
              g.shadowBlur = isSelected ? 16 : 12;
            }
            g.drawImage(img, -dw * 0.5, -dh * 0.975, dw, dh);
            g.restore();
          };

          drawRaraFrame(r1Img, 1.0);
          if (raraBlend > 0.02 && r2Img) {
            drawRaraFrame(r2Img, raraBlend);
          }

          // Floating anime "z · Z · z" sleep animation gently drifting upward above her comic book!
          if (!p.hidden) {
            const zDir = p.flipX ? -1 : 1;
            const zHeadX = px + zDir * dw * 0.075;
            const zHeadY = pyBottom - dh * 0.885;
            drawRaraSleepZzz(g, zHeadX, zHeadY, raraSize, t);
          }

          // Tight body bounding box for crisp hovering, clicking, and Dev Mode dragging
          const bodyW = dw * 0.52;
          const bodyH = dh * 0.90;
          const boxX = px - bodyW * 0.5;
          const boxY = pyBottom - dh * 0.91;

          if (devMode) {
            g.save();
            g.strokeStyle = isSelected ? "rgba(255, 212, 146, 0.95)" : "rgba(255, 255, 255, 0.38)";
            g.lineWidth = isSelected ? 2 : 1;
            g.setLineDash([5, 4]);
            g.strokeRect(boxX, boxY, bodyW, bodyH);
            g.restore();
          }

          if (!devMode && !p.hidden && wipeProg > 0.42) {
            const pulse = 0.55 + 0.45 * Math.sin(t * 2.6 + 2.1);
            const bx = px + (p.flipX ? -1 : 1) * dw * 0.105;
            const by = pyBottom - dh * 0.615;
            g.save();
            g.fillStyle = `rgba(255, 232, 186, ${(0.32 + 0.32 * pulse).toFixed(3)})`;
            g.beginPath();
            g.arc(bx, by, 5.0 + pulse * 2.2, 0, Math.PI * 2);
            g.fill();
            g.fillStyle = "rgba(255, 252, 240, 0.96)";
            g.beginPath();
            g.arc(bx, by, 2.1, 0, Math.PI * 2);
            g.fill();

            if (isHovered) {
              g.font = '500 10.5px "JetBrains Mono", monospace';
              const padX = 10;
              const textW = g.measureText(p.label).width;
              const pillW = textW + padX * 2;
              const pillH = 24;
              const pillX = Math.max(12, Math.min(w - pillW - 12, px - pillW * 0.5));
              const pillY = Math.max(12, boxY - 30);
              g.fillStyle = "rgba(38, 18, 28, 0.86)";
              g.strokeStyle = "rgba(255, 216, 156, 0.68)";
              g.lineWidth = 1;
              g.beginPath();
              g.roundRect(pillX, pillY, pillW, pillH, 5);
              g.fill();
              g.stroke();
              g.fillStyle = "#fff4e4";
              g.textAlign = "center";
              g.textBaseline = "middle";
              g.fillText(p.label, pillX + pillW * 0.5, pillY + pillH * 0.5 + 0.5);
            }
            g.restore();
          }

          nextUniPropBoxes.push({
            prop: p,
            x: boxX,
            y: boxY,
            w: bodyW,
            h: bodyH,
            px,
            pyBottom,
          });
          continue;
        }

        const tex = blendedProps[p.assetKey] || imgs[p.assetKey];
        if (!tex) continue;
        const tw = tex instanceof HTMLCanvasElement ? tex.width : tex.naturalWidth;
        const th = tex instanceof HTMLCanvasElement ? tex.height : tex.naturalHeight;
        if (!tw || !th) continue;

        const hoverScale = isHovered ? 1.04 : 1.0;
        const hoverLift = isHovered ? -4 : 0;

        const dw = r.w * p.nw * hoverScale;
        const dh = dw * (th / tw) * p.squashY;
        const px = ix + r.w * p.nx - mouse.sx * (p.surface === "floor" ? 4 : 2.5);
        const pyBottom = iy + r.h * p.nyBottom + railBump * (p.surface === "floor" ? 0.68 : 0.72) + hoverLift;

        g.save();
        if (p.hidden) g.globalAlpha = 0.32;
        g.translate(px, pyBottom);
        if (p.rot) g.rotate(p.rot);
        if (p.flipX) g.scale(-1, 1);
        if (isHovered || isSelected) {
          g.shadowColor = isSelected ? "rgba(255, 210, 140, 0.95)" : "rgba(255, 214, 148, 0.85)";
          g.shadowBlur = 16;
        }
        g.drawImage(tex, -dw * 0.5, -dh * 0.97, dw, dh);
        if (p.id === "uni_ailab_pc") {
          g.shadowBlur = 0;
          drawAiLabPcRgb(g, dw, dh, t);
        } else if (p.id === "uni_ai_studygroup") {
          // Subtle live dual-OLED screen breathing glow & scanning epoch shimmer on the Zenbook Duo!
          g.shadowBlur = 0;
          const x0 = -dw * 0.5;
          const y0 = -dh * 0.97;
          const pulse = 0.75 + 0.25 * Math.sin(t * 2.1);
          g.save();
          g.globalCompositeOperation = "screen";
          const screenGlow = g.createRadialGradient(
            x0 + dw * 0.50, y0 + dh * 0.34, dw * 0.05,
            x0 + dw * 0.50, y0 + dh * 0.42, dw * 0.48
          );
          screenGlow.addColorStop(0.0, `rgba(140, 212, 255, ${(0.14 * pulse).toFixed(3)})`);
          screenGlow.addColorStop(0.55, `rgba(255, 198, 134, ${(0.07 * pulse).toFixed(3)})`);
          screenGlow.addColorStop(1.0, "rgba(120, 180, 255, 0)");
          g.fillStyle = screenGlow;
          g.fillRect(x0 + dw * 0.14, y0 + dh * 0.04, dw * 0.72, dh * 0.70);

          // Tiny glowing animated epoch indicator dot sweeping smoothly across the upper training-loss graph
          const sweepU = (t * 0.28) % 1;
          const gx = x0 + dw * (0.31 + sweepU * 0.23);
          const gy = y0 + dh * (0.31 - Math.sin(sweepU * Math.PI * 0.7) * 0.08);
          g.fillStyle = `rgba(128, 232, 255, ${(0.65 * Math.sin(sweepU * Math.PI)).toFixed(3)})`;
          g.beginPath();
          g.arc(gx, gy, Math.max(1.8, dw * 0.011), 0, Math.PI * 2);
          g.fill();
          g.restore();
        }
        g.restore();

        if (devMode) {
          g.save();
          g.strokeStyle = isSelected ? "rgba(255, 212, 146, 0.95)" : "rgba(255, 255, 255, 0.38)";
          g.lineWidth = isSelected ? 2 : 1;
          g.setLineDash([5, 4]);
          g.strokeRect(px - dw * 0.5, pyBottom - dh, dw, dh);
          g.restore();
        }

        if (!devMode && !p.hidden && wipeProg > 0.42) {
          const pulse = 0.55 + 0.45 * Math.sin(t * 2.8 + i * 1.7 + 0.8);
          const bx = px + dw * 0.38;
          const by = pyBottom - dh * 0.86;
          g.save();
          g.fillStyle = `rgba(255, 232, 186, ${(0.32 + 0.32 * pulse).toFixed(3)})`;
          g.beginPath();
          g.arc(bx, by, 5.4 + pulse * 2.4, 0, Math.PI * 2);
          g.fill();
          g.fillStyle = "rgba(255, 252, 240, 0.95)";
          g.beginPath();
          g.arc(bx, by, 2.2, 0, Math.PI * 2);
          g.fill();

          if (isHovered) {
            g.font = '500 10.5px "JetBrains Mono", monospace';
            const padX = 10;
            const textW = g.measureText(p.label).width;
            const pillW = textW + padX * 2;
            const pillH = 24;
            const pillX = Math.max(12, Math.min(w - pillW - 12, px - pillW * 0.5));
            const pillY = Math.max(12, pyBottom - dh - 34);
            g.fillStyle = "rgba(38, 18, 28, 0.86)";
            g.strokeStyle = "rgba(255, 216, 156, 0.68)";
            g.lineWidth = 1;
            g.beginPath();
            g.roundRect(pillX, pillY, pillW, pillH, 5);
            g.fill();
            g.stroke();
            g.fillStyle = "#fff4e4";
            g.textAlign = "center";
            g.textBaseline = "middle";
            g.fillText(p.label, pillX + pillW * 0.5, pillY + pillH * 0.5 + 0.5);
          }
          g.restore();
        }

        nextUniPropBoxes.push({
          prop: p,
          x: px - dw * 0.5,
          y: pyBottom - dh,
          w: dw,
          h: dh,
          px,
          pyBottom,
        });
      }
      uniPropScreenBoxes = nextUniPropBoxes;
    }

    // 3. Centered CTRA on Cushion #3 with Pre-Baked 3-Point Shadow & Environmental Sakuga Blending
    const curKey = isUni ? `uni${idleState.cur}` : `smk${idleState.cur}`;
    const nextKey = isUni ? `uni${idleState.next}` : `smk${idleState.next}`;
    const curImg = blendedChars[curKey] || imgs[curKey];
    const nextImg = blendedChars[nextKey] || imgs[nextKey];

    const charSize = r.h * 0.680;
    const charCx = ix + r.w * 0.442 - mouse.sx * 4;
    const feetY = iy + r.h * 0.935 + railBump * 0.72;

    const breathScaleY = 1 + Math.sin(t * 2.0) * 0.0045;
    const trainSway = Math.sin(t * 1.35) * 0.005;

    // 3a. Single-draw pre-baked 3-point shadow (backrest + seat + loafers — zero per-frame gradients!)
    const sh = isUni ? sceneCache.shadowSunset : sceneCache.shadowDay;
    if (sh) {
      g.drawImage(sh.canvas, charCx - sh.anchorX, feetY - sh.anchorY, sh.w, sh.h);
    }

    // 3b. Draw CTRA (base frame always alpha=1.0 -> zero blink!)
    const drawCharImg = (img, alpha) => {
      if (!img || alpha <= 0.005) return;
      const ready = img instanceof HTMLCanvasElement ? img.width > 0 : (img.complete && img.naturalWidth > 0);
      if (!ready) return;
      g.save();
      if (alpha < 0.999) g.globalAlpha = alpha;
      g.translate(charCx, feetY);
      g.rotate(trainSway);
      g.scale(1, breathScaleY);
      g.drawImage(img, -charSize * 0.5, -charSize * 0.965, charSize, charSize);
      g.restore();
    };

    drawCharImg(curImg, 1.0);
    if (idleState.blend > 0 && nextImg && nextImg !== curImg) {
      drawCharImg(nextImg, idleState.blend);
    }

    // 3c. ERA B (Telkom University Sunset) CAMEO:
    //     Gita standing on far right gripping the overhead hand strap + clickable GDGoC ID Badge!
    //     (Rara is rendered & Dev-Tools editable inside UNI_PROPS above!)
    if (isUni) {
      const gitaIdle = getIdleBlendState(t + 3.4); // Independent calm blink phase from CTRA
      const gCur = blendedChars[`gita${gitaIdle.cur}`];
      const gNext = blendedChars[`gita${gitaIdle.next}`];

      const gitaH = ((GITA_GEOM.feetNy - GITA_GEOM.strapNy) / (GITA_GEOM.spriteFeetNy - GITA_GEOM.handNy)) * r.h;
      const gitaW = gitaH * (420 / 1390);

      // Lock Gita's curled fingers 100% onto the rightmost overhead hand strap (zero parallax/bounce drift!)
      const handX = ix + r.w * GITA_GEOM.strapNx;
      const handY = iy + r.h * GITA_GEOM.strapNy;
      const gitaLeft = handX - gitaW * GITA_GEOM.handNx;
      const gitaTop = handY - gitaH * GITA_GEOM.handNy;
      const gitaFeetY = gitaTop + gitaH * GITA_GEOM.spriteFeetNy;
      const gitaCenterX = gitaLeft + gitaW * 0.50;

      // Grounded twin-loafer contact shadow on the sunset floor
      const gsh = sceneCache.gitaShadow;
      if (gsh) {
        g.drawImage(gsh.canvas, gitaCenterX - gsh.anchorX, gitaFeetY - gsh.anchorY, gsh.w, gsh.h);
      }

      // Subtle natural pendulum sway hanging gently from the strap (hand stays 100% locked on strap!)
      const gitaSway = Math.sin(t * 1.35 + 0.65) * 0.0042;
      const gitaBreath = 1 + Math.sin(t * 1.85 + 1.1) * 0.003;

      const drawGitaSprite = (baked, alpha) => {
        if (!baked || !baked.canvas || alpha <= 0.005) return;
        const scaleX = gitaW / baked.iw;
        const scaleY = gitaH / baked.ih;
        const padX = baked.pad * scaleX;
        const padY = baked.pad * scaleY;
        const drawW = gitaW + padX * 2;
        const drawH = gitaH + padY * 2;

        g.save();
        if (alpha < 0.999) g.globalAlpha = alpha;
        g.translate(handX, handY);
        g.rotate(gitaSway);
        g.scale(1, gitaBreath);
        g.drawImage(
          baked.canvas,
          -gitaW * GITA_GEOM.handNx - padX,
          -gitaH * GITA_GEOM.handNy - padY,
          drawW,
          drawH
        );
        g.restore();
      };

      drawGitaSprite(gCur, 1.0);
      if (gitaIdle.blend > 0 && gNext && gNext !== gCur) {
        drawGitaSprite(gNext, gitaIdle.blend);
      }

      // Compute exact screen-space position of Gita's hip GDGoC ID Badge (with sway offset)
      const relBx = gitaW * (GITA_GEOM.badgeNx - GITA_GEOM.handNx);
      const relBy = gitaH * (GITA_GEOM.badgeNy - GITA_GEOM.handNy) * gitaBreath;
      const cosS = Math.cos(gitaSway);
      const sinS = Math.sin(gitaSway);
      const badgeCx = handX + relBx * cosS - relBy * sinS;
      const badgeCy = handY + relBx * sinS + relBy * cosS;
      const badgeVisW = Math.max(16, gitaW * GITA_GEOM.badgeNw);
      const badgeVisH = Math.max(24, gitaH * GITA_GEOM.badgeNh);

      // Generous comfortable clickable hit zones for Era B hotspots (CTRA's HIMA IF Armband + Gita's GDGoC ID Badge)
      const relAx = (0.6006 - 0.5) * charSize;
      const relAy = (0.3896 - 0.965) * charSize * breathScaleY;
      const cosC = Math.cos(trainSway);
      const sinC = Math.sin(trainSway);
      const armCx = charCx + relAx * cosC - relAy * sinC;
      const armCy = feetY + relAx * sinC + relAy * cosC;
      const armVisW = Math.max(18, charSize * 0.042);
      const armVisH = Math.max(22, charSize * 0.052);
      const armHitW = Math.max(48, armVisW * 2.2);
      const armHitH = Math.max(48, armVisH * 2.2);

      const hitW = Math.max(54, badgeVisW * 2.4);
      const hitH = Math.max(66, badgeVisH * 2.0);
      uniHotspotBoxes = [
        {
          prop: CTRA_HIMAIF_ARMBAND,
          x: armCx - armHitW * 0.5,
          y: armCy - armHitH * 0.5,
          w: armHitW,
          h: armHitH,
          cx: armCx,
          cy: armCy,
        },
        {
          prop: GITA_GDGOC_BADGE,
          x: badgeCx - hitW * 0.5,
          y: badgeCy - hitH * 0.5,
          w: hitW,
          h: hitH,
          cx: badgeCx,
          cy: badgeCy,
        },
      ];

      // Subtle warm golden-white sparkle beacons + hover highlights for Era B interactive emblems!
      if (!devMode && wipeProg > 0.42) {
        // A. CTRA's Dark-Navy HIMA IF Kaderisasi Armband beacon & hover pill
        const armHovered = hoveredUniId === CTRA_HIMAIF_ARMBAND.id;
        const armPulse = 0.55 + 0.45 * Math.sin(t * 2.7 + 0.3);
        const abx = armCx + armVisW * 0.56;
        const aby = armCy - armVisH * 0.48;

        g.save();
        if (armHovered) {
          g.strokeStyle = "rgba(180, 214, 255, 0.92)";
          g.fillStyle = "rgba(96, 152, 232, 0.16)";
          g.lineWidth = 1.6;
          g.shadowColor = "rgba(140, 192, 255, 0.85)";
          g.shadowBlur = 12;
          g.beginPath();
          g.roundRect(
            armCx - armVisW * 0.72,
            armCy - armVisH * 0.68,
            armVisW * 1.44,
            armVisH * 1.36,
            5
          );
          g.fill();
          g.stroke();
          g.shadowBlur = 0;
        }
        g.fillStyle = `rgba(210, 230, 255, ${(0.30 + 0.32 * armPulse).toFixed(3)})`;
        g.beginPath();
        g.arc(abx, aby, 4.8 + armPulse * 2.2, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = "rgba(255, 252, 246, 0.95)";
        g.beginPath();
        g.arc(abx, aby, 2.0, 0, Math.PI * 2);
        g.fill();

        if (armHovered) {
          g.font = '500 10.5px "JetBrains Mono", monospace';
          const padX = 10;
          const textW = g.measureText(CTRA_HIMAIF_ARMBAND.label).width;
          const pillW = textW + padX * 2;
          const pillH = 24;
          const pillX = Math.max(12, Math.min(w - pillW - 12, armCx + armVisW * 0.8 + 10));
          const pillY = Math.max(12, armCy - pillH * 0.5);
          g.fillStyle = "rgba(24, 24, 48, 0.88)";
          g.strokeStyle = "rgba(176, 212, 255, 0.70)";
          g.lineWidth = 1;
          g.beginPath();
          g.roundRect(pillX, pillY, pillW, pillH, 5);
          g.fill();
          g.stroke();
          g.fillStyle = "#eef5ff";
          g.textAlign = "center";
          g.textBaseline = "middle";
          g.fillText(CTRA_HIMAIF_ARMBAND.label, pillX + pillW * 0.5, pillY + pillH * 0.5 + 0.5);
        }
        g.restore();

        // B. Gita's GDGoC ID Badge beacon & hover pill
        const isHovered = hoveredUniId === GITA_GDGOC_BADGE.id;
        const pulse = 0.55 + 0.45 * Math.sin(t * 2.9 + 1.2);
        const bx = badgeCx + badgeVisW * 0.52;
        const by = badgeCy - badgeVisH * 0.46;

        g.save();
        if (isHovered) {
          // Soft warm golden-amber outline glow hugging her ID badge when hovered
          g.strokeStyle = "rgba(255, 224, 152, 0.92)";
          g.fillStyle = "rgba(255, 214, 138, 0.16)";
          g.lineWidth = 1.6;
          g.shadowColor = "rgba(255, 198, 118, 0.85)";
          g.shadowBlur = 12;
          g.beginPath();
          g.roundRect(
            badgeCx - badgeVisW * 0.68,
            badgeCy - badgeVisH * 0.62,
            badgeVisW * 1.36,
            badgeVisH * 1.24,
            5
          );
          g.fill();
          g.stroke();
          g.shadowBlur = 0;
        }

        // Delicate pulsing golden-white sparkle beacon on top-right of the ID badge
        g.fillStyle = `rgba(255, 232, 186, ${(0.34 + 0.34 * pulse).toFixed(3)})`;
        g.beginPath();
        g.arc(bx, by, 5.2 + pulse * 2.4, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = "rgba(255, 252, 240, 0.96)";
        g.beginPath();
        g.arc(bx, by, 2.2, 0, Math.PI * 2);
        g.fill();

        if (isHovered) {
          g.font = '500 10.5px "JetBrains Mono", monospace';
          const padX = 10;
          const textW = g.measureText(GITA_GDGOC_BADGE.label).width;
          const pillW = textW + padX * 2;
          const pillH = 24;
          const pillX = Math.max(12, Math.min(w - pillW - 12, badgeCx - pillW - 18));
          const pillY = Math.max(12, badgeCy - pillH * 0.5);
          g.fillStyle = "rgba(38, 18, 28, 0.86)";
          g.strokeStyle = "rgba(255, 216, 156, 0.68)";
          g.lineWidth = 1;
          g.beginPath();
          g.roundRect(pillX, pillY, pillW, pillH, 5);
          g.fill();
          g.stroke();
          g.fillStyle = "#fff4e4";
          g.textAlign = "center";
          g.textBaseline = "middle";
          g.fillText(GITA_GDGOC_BADGE.label, pillX + pillW * 0.5, pillY + pillH * 0.5 + 0.5);
        }
        g.restore();
      }
    }

    // 4. SAKUGA VFX: Pre-baked Window Bloom + Sweeping Sun-Shaft + Floating Glow Motes!
    const bloomTex = isUni ? sceneCache.bloomSunset : sceneCache.bloomDay;
    const moteTex = isUni ? sceneCache.moteSunset : sceneCache.moteDay;
    g.save();
    g.globalCompositeOperation = "screen";
    if (bloomTex) {
      const bloomPulse = 0.88 + 0.12 * Math.sin(t * 0.85);
      const shaftShift = Math.sin(t * 0.42) * 28;
      g.globalAlpha = bloomPulse;
      g.drawImage(bloomTex, shaftShift - 28, 0, w + 56, h);
    }
    if (moteTex) {
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        const tw = 0.4 + 0.6 * Math.sin(t * 2.1 + m.phase);
        const s = m.r * 3.4;
        g.globalAlpha = 0.55 * tw;
        g.drawImage(moteTex, m.x * w - s * 0.5, m.y * h - s * 0.5, s, s);
      }
    }
    g.restore();
  }
}

// Composite Era A & Era B ONLY when actively mid-wipe (0 < p < 1); otherwise render DIRECTLY to main canvas!
function compositeDiagonalWipe(w, h, p) {
  // Draw Era A (SMK) as base
  ctx.drawImage(bufA, 0, 0, w, h);

  const slope = 0.58;
  const maxD = w * slope + h;
  const c = maxD * (1 - p);
  const yLeft = c;
  const yRight = c - w * slope;

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, yLeft);
  ctx.lineTo(w, yRight);
  ctx.lineTo(w, h + 1000);
  ctx.lineTo(0, h + 1000);
  ctx.closePath();
  ctx.clip();
  ctx.drawImage(bufB, 0, 0, w, h);
  ctx.restore();

  const seamStrength = Math.sin(p * Math.PI);
  if (seamStrength > 0.02) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.strokeStyle = `rgba(218, 240, 255, ${(0.38 * seamStrength).toFixed(3)})`;
    ctx.lineWidth = 20;
    ctx.beginPath();
    ctx.moveTo(0, yLeft);
    ctx.lineTo(w, yRight);
    ctx.stroke();

    ctx.strokeStyle = `rgba(255, 248, 232, ${(0.88 * seamStrength).toFixed(3)})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, yLeft);
    ctx.lineTo(w, yRight);
    ctx.stroke();
    ctx.restore();
  }
}

let lastUiProg = -1;
let lastPostedMood = "";
function updateUIState(p) {
  // Skip redundant DOM style mutations when idle (zero layout/style recalc per frame!)
  if (Math.abs(p - lastUiProg) < 0.0004) return;
  lastUiProg = p;

  wipeFill.style.width = `${(p * 100).toFixed(1)}%`;
  const isUni = p >= 0.5;
  const nextMood = isUni ? "train-sunset" : "train-day";
  if (nextMood !== lastPostedMood && !outroActive) {
    lastPostedMood = nextMood;
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: "PORTFOLIO_SCENE_MOOD", mood: nextMood }, "*");
    }
  }
  eraBadge.classList.toggle("era-uni", isUni);
  if (eraScrim) eraScrim.classList.toggle("era-uni", isUni);
  eraLabel.textContent = isUni
    ? "2025–NOW · TELKOM UNIVERSITY"
    : "2022–2025 · SMK TELKOM BANDUNG";

  if (eraCopyA && eraCopyB) {
    const alphaA = Math.max(0, Math.min(1, 1 - p * 2.15));
    const alphaB = Math.max(0, Math.min(1, (p - 0.53) * 2.15));
    eraCopyA.style.opacity = alphaA.toFixed(3);
    eraCopyA.style.transform = `translateY(${(-p * 18).toFixed(1)}px)`;
    eraCopyB.style.opacity = alphaB.toFixed(3);
    eraCopyB.style.transform = `translateY(${((1 - p) * 18).toFixed(1)}px)`;
  }

  const atEnd = p >= 0.96;
  scrollCue.classList.toggle("hidden", atEnd);
  nextChBtn.hidden = !atEnd;
}

// =========================================================================
// MAIN 60FPS RENDER LOOP
// =========================================================================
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

  if (cacheDirty && viewW > 0 && viewH > 0) {
    rebuildSceneCaches();
  }

  mouse.sx += (mouse.nx - mouse.sx) * Math.min(1, dt * 6);
  mouse.sy += (mouse.ny - mouse.sy) * Math.min(1, dt * 6);

  wipeProg += (wipeTarget - wipeProg) * Math.min(1, dt * 7.5);
  if (Math.abs(wipeTarget - wipeProg) < 0.0006) wipeProg = wipeTarget;

  const maxPan = getMaxPanX();
  if (maxPan > 0) {
    panTargetX = Math.max(-maxPan, Math.min(maxPan, panTargetX));
    panX += (panTargetX - panX) * Math.min(1, dt * 11);
    if (Math.abs(panTargetX - panX) < 0.1) panX = panTargetX;
  } else {
    panX = 0;
    panTargetX = 0;
  }

  for (let i = 0; i < motes.length; i++) {
    const m = motes[i];
    m.x += m.vx * dt;
    m.y += m.vy * dt;
    if (m.x < -0.05) { m.x = 1.05; m.y = Math.random(); }
    if (m.y < -0.05) m.y = 1.05;
    if (m.y > 1.05) m.y = -0.05;
  }

  const w = viewW;
  const h = viewH;
  const idleState = getIdleBlendState(t);

  // Stop rendering Chapter 2 train canvas once the 7.5s outro fade reaches pitch-black (saves 100% GPU!)
  if (outroActive && outroStageFrozen) {
    requestAnimationFrame(loop);
    return;
  }

  // Fast direct-to-screen render when at pure Era A (0%) or pure Era B (100%) — skips double-buffer copy!
  if (wipeProg <= 0.001) {
    drawEraScene(ctx, w, h, t, false, idleState);
  } else if (wipeProg >= 0.999) {
    drawEraScene(ctx, w, h, t, true, idleState);
  } else {
    drawEraScene(ctxA, w, h, t, false, idleState);
    drawEraScene(ctxB, w, h, t, true, idleState);
    compositeDiagonalWipe(w, h, wipeProg);
  }

  updateUIState(wipeProg);
  updateTrainAudioMix(wipeProg);

  requestAnimationFrame(loop);
}

// =========================================================================
// INPUTS (Scroll Wheel, Touch Swipe, Keyboard, Quick Preview Buttons)
// =========================================================================
function goChapter(num) {
  if (window.parent && window.parent !== window) {
    window.parent.postMessage({ type: "PORTFOLIO_NAV", chapter: num }, "*");
  } else {
    const map = { 1: "../ch1-detective/index.html", 3: "../ch3-wakeup/index.html" };
    if (map[num]) window.location.href = map[num];
  }
}

// =========================================================================
// ACHIEVEMENT PROP MEMORY MODAL & HIT-TESTING
// =========================================================================
const propModal = document.getElementById("propModal");
const propEyebrow = document.getElementById("propEyebrow");
const propTitle = document.getElementById("propTitle");
const propPeriod = document.getElementById("propPeriod");
const propSummary = document.getElementById("propSummary");
const propList = document.getElementById("propList");
const propThumb = document.getElementById("propThumb");
const propCloseBtn = document.getElementById("propCloseBtn");

function openPropModal(prop) {
  if (!propModal || !prop) return;
  propModal.classList.toggle("era-uni", wipeProg >= 0.5);
  propEyebrow.textContent = prop.eyebrow;
  propTitle.textContent = prop.title;
  propPeriod.textContent = prop.period;
  propSummary.textContent = prop.summary;
  if (propThumb) propThumb.src = ASSETS[prop.assetKey] || "";
  propList.innerHTML = "";
  prop.highlights.forEach((h) => {
    const li = document.createElement("li");
    li.textContent = h;
    propList.appendChild(li);
  });
  propModal.hidden = false;
}

function closePropModal() {
  if (propModal) propModal.hidden = true;
}

if (propCloseBtn) propCloseBtn.addEventListener("click", closePropModal);
if (propModal) {
  propModal.addEventListener("click", (e) => {
    if (e.target === propModal) closePropModal();
  });
}

function hitTestSmkPropBox(clientX, clientY) {
  if (wipeProg > 0.62) return null;
  for (let i = propScreenBoxes.length - 1; i >= 0; i--) {
    const b = propScreenBoxes[i];
    if (clientX >= b.x && clientX <= b.x + b.w && clientY >= b.y && clientY <= b.y + b.h) {
      return b;
    }
  }
  return null;
}

function hitTestUniHotspot(clientX, clientY) {
  if (wipeProg < 0.38) return null;
  for (let i = uniHotspotBoxes.length - 1; i >= 0; i--) {
    const b = uniHotspotBoxes[i];
    if (clientX >= b.x && clientX <= b.x + b.w && clientY >= b.y && clientY <= b.y + b.h) {
      return b;
    }
  }
  for (let i = uniPropScreenBoxes.length - 1; i >= 0; i--) {
    const b = uniPropScreenBoxes[i];
    if (clientX >= b.x && clientX <= b.x + b.w && clientY >= b.y && clientY <= b.y + b.h) {
      return b;
    }
  }
  return null;
}

function hitTestEditablePropBox(clientX, clientY) {
  if (wipeProg >= 0.5) {
    for (let i = uniPropScreenBoxes.length - 1; i >= 0; i--) {
      const b = uniPropScreenBoxes[i];
      if (clientX >= b.x && clientX <= b.x + b.w && clientY >= b.y && clientY <= b.y + b.h) {
        return b;
      }
    }
    return null;
  }
  return hitTestSmkPropBox(clientX, clientY);
}

// =========================================================================
// PROP DEV LAYOUT EDITOR CONTROLS (Ctrl + Shift to Toggle)
// =========================================================================
const devToggleBtn = document.getElementById("devToggleBtn");
const devPanel = document.getElementById("devPanel");
const devCloseBtn = document.getElementById("devCloseBtn");
const devPropList = document.getElementById("devPropList");
const devRangeSize = document.getElementById("devRangeSize");
const devRangeSquash = document.getElementById("devRangeSquash");
const devRangeRot = document.getElementById("devRangeRot");
const devValSize = document.getElementById("devValSize");
const devValSquash = document.getElementById("devValSquash");
const devValRot = document.getElementById("devValRot");
const devMirrorBtn = document.getElementById("devMirrorBtn");
const devHideBtn = document.getElementById("devHideBtn");
const devSaveBtn = document.getElementById("devSaveBtn");
const devCopyBtn = document.getElementById("devCopyBtn");
const devResetBtn = document.getElementById("devResetBtn");
const devCoords = document.getElementById("devCoords");

function getActiveEditableProps() {
  return wipeProg >= 0.5 ? UNI_PROPS : SMK_PROPS;
}

function getSelectedProp() {
  const list = getActiveEditableProps();
  return list.find((p) => p.id === selectedPropId) || list[0];
}

function renderDevPropList() {
  if (!devPropList) return;
  devPropList.innerHTML = "";
  const list = getActiveEditableProps();
  if (!list.some((p) => p.id === selectedPropId) && list[0]) {
    selectedPropId = list[0].id;
  }
  list.forEach((p) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dev-prop-item" + (p.id === selectedPropId ? " active" : "") + (p.hidden ? " is-hidden" : "");
    btn.innerHTML = `<span>${p.label}</span><span>${p.hidden ? "OFF" : "ON"}</span>`;
    btn.addEventListener("click", () => {
      selectedPropId = p.id;
      syncDevInspector();
    });
    devPropList.appendChild(btn);
  });
}

function syncDevInspector() {
  renderDevPropList();
  const p = getSelectedProp();
  if (!p) return;
  if (devRangeSize) devRangeSize.value = p.nw.toFixed(3);
  if (devRangeSquash) devRangeSquash.value = p.squashY.toFixed(2);
  const deg = (p.rot * 180) / Math.PI;
  if (devRangeRot) devRangeRot.value = deg.toFixed(1);
  if (devValSize) devValSize.textContent = p.nw.toFixed(3);
  if (devValSquash) devValSquash.textContent = p.squashY.toFixed(2);
  if (devValRot) devValRot.textContent = `${deg.toFixed(1)}°`;
  if (devHideBtn) devHideBtn.textContent = p.hidden ? "SHOW PROP" : "HIDE PROP";
  if (devMirrorBtn) devMirrorBtn.textContent = p.flipX ? "MIRROR X ✓" : "MIRROR X";
  if (devCoords) {
    devCoords.textContent = `nx: ${p.nx.toFixed(3)} · ny: ${p.nyBottom.toFixed(3)} · w: ${p.nw.toFixed(3)}`;
  }
}

function exportPropLayoutObj() {
  const out = {};
  ALL_EDITABLE_PROPS.forEach((p) => {
    out[p.id] = {
      nx: Number(p.nx.toFixed(4)),
      nyBottom: Number(p.nyBottom.toFixed(4)),
      nw: Number(p.nw.toFixed(4)),
      squashY: Number(p.squashY.toFixed(3)),
      rot: Number(p.rot.toFixed(4)),
      flipX: Boolean(p.flipX),
      hidden: Boolean(p.hidden),
    };
  });
  return out;
}

function savePropLayout(flashBtn = false) {
  try {
    localStorage.setItem(CH2_LAYOUT_STORAGE_KEY, JSON.stringify(exportPropLayoutObj()));
    if (flashBtn && devSaveBtn) {
      devSaveBtn.textContent = "SAVED ✓";
      setTimeout(() => { devSaveBtn.textContent = "SAVE"; }, 1100);
    }
  } catch (_) {}
}

function setDevMode(on, fromParent = false) {
  devMode = Boolean(on);
  document.body.classList.toggle("dev-mode-active", devMode);
  if (devPanel) devPanel.hidden = !devMode;
  if (devToggleBtn) {
    devToggleBtn.hidden = false;
    devToggleBtn.textContent = devMode ? "DEV: ON" : "DEV: OFF";
  }
  if (devMode) {
    closePropModal();
    syncDevInspector();
  }
  if (!fromParent && window.parent && window.parent !== window) {
    window.parent.postMessage({ type: "PORTFOLIO_DEV_MODE", active: devMode }, "*");
  }
}

if (devToggleBtn) devToggleBtn.addEventListener("click", () => setDevMode(!devMode));
if (devCloseBtn) devCloseBtn.addEventListener("click", () => setDevMode(false));

if (devRangeSize) {
  devRangeSize.addEventListener("input", () => {
    const p = getSelectedProp();
    p.nw = parseFloat(devRangeSize.value);
    syncDevInspector();
  });
}
if (devRangeSquash) {
  devRangeSquash.addEventListener("input", () => {
    const p = getSelectedProp();
    p.squashY = parseFloat(devRangeSquash.value);
    syncDevInspector();
  });
}
if (devRangeRot) {
  devRangeRot.addEventListener("input", () => {
    const p = getSelectedProp();
    p.rot = (parseFloat(devRangeRot.value) * Math.PI) / 180;
    syncDevInspector();
  });
}
if (devMirrorBtn) {
  devMirrorBtn.addEventListener("click", () => {
    const p = getSelectedProp();
    p.flipX = !p.flipX;
    syncDevInspector();
    savePropLayout(false);
  });
}
if (devHideBtn) {
  devHideBtn.addEventListener("click", () => {
    const p = getSelectedProp();
    p.hidden = !p.hidden;
    syncDevInspector();
    savePropLayout(false);
  });
}
if (devSaveBtn) devSaveBtn.addEventListener("click", () => savePropLayout(true));
if (devCopyBtn) {
  devCopyBtn.addEventListener("click", () => {
    const json = JSON.stringify(exportPropLayoutObj(), null, 2);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(json).catch(() => {});
    }
    devCopyBtn.textContent = "COPIED ✓";
    setTimeout(() => { devCopyBtn.textContent = "COPY JSON"; }, 1100);
  });
}
if (devResetBtn) {
  devResetBtn.addEventListener("click", () => {
    localStorage.removeItem(CH2_LAYOUT_STORAGE_KEY);
    ALL_EDITABLE_PROPS.forEach((p) => {
      Object.assign(p, DEFAULT_PROP_LAYOUT[p.id]);
    });
    syncDevInspector();
  });
}

let mousePanActive = false;
let mousePanStartX = 0;
let mousePanLastX = 0;
let mousePanTotal = 0;
let mousePanVelX = 0;

canvas.addEventListener("pointerdown", (e) => {
  if (outroActive) return;
  if (!devMode) {
    if (e.pointerType === "mouse" && e.button === 0 && getMaxPanX() > 0) {
      mousePanActive = true;
      mousePanStartX = e.clientX;
      mousePanLastX = e.clientX;
      mousePanTotal = 0;
      mousePanVelX = 0;
      canvas.style.cursor = "grabbing";
    }
    return;
  }
  const hitBox = hitTestEditablePropBox(e.clientX, e.clientY);
  if (!hitBox) return;
  selectedPropId = hitBox.prop.id;
  draggingProp = hitBox.prop;
  dragOffset.x = e.clientX - hitBox.px;
  dragOffset.y = e.clientY - hitBox.pyBottom;
  didDragMove = false;
  canvas.style.cursor = "grabbing";
  syncDevInspector();
});

window.addEventListener("mousemove", (e) => {
  mouse.nx = (e.clientX / window.innerWidth - 0.5) * 2;
  mouse.ny = (e.clientY / window.innerHeight - 0.5) * 2;

  if (mousePanActive && !devMode) {
    const maxPan = getMaxPanX();
    if (maxPan > 0) {
      const dx = e.clientX - mousePanLastX;
      mousePanLastX = e.clientX;
      mousePanVelX = dx;
      mousePanTotal += Math.abs(dx);
      panTargetX = Math.max(-maxPan, Math.min(maxPan, panTargetX + dx * 1.15));
      if (mousePanTotal > 36 && !panHasMoved) {
        panHasMoved = true;
        if (panCue) panCue.classList.add("is-dismissed");
      }
    }
    return;
  }

  if (devMode && draggingProp && sceneCache.interiorRect) {
    const r = sceneCache.interiorRect;
    const targetPx = e.clientX - dragOffset.x;
    const targetPy = e.clientY - dragOffset.y;
    draggingProp.nx = Math.max(0.02, Math.min(0.98, (targetPx - (r.x + panX)) / r.w));
    draggingProp.nyBottom = Math.max(0.15, Math.min(1.02, (targetPy - r.y) / r.h));
    didDragMove = true;
    syncDevInspector();
    return;
  }

  const hitBox = devMode ? hitTestEditablePropBox(e.clientX, e.clientY) : hitTestSmkPropBox(e.clientX, e.clientY);
  const hitUni = !devMode ? hitTestUniHotspot(e.clientX, e.clientY) : null;
  hoveredPropId = hitBox ? hitBox.prop.id : null;
  hoveredUniId = hitUni ? hitUni.prop.id : null;
  if (devMode) {
    canvas.style.cursor = hitBox ? "grab" : "default";
  } else {
    canvas.style.cursor = (hitBox || hitUni) ? "pointer" : (getMaxPanX() > 0 ? "grab" : "default");
  }
});

window.addEventListener("pointerup", () => {
  if (mousePanActive) {
    const maxPan = getMaxPanX();
    if (mousePanTotal > 8) {
      if (maxPan > 0) {
        panTargetX = Math.max(-maxPan, Math.min(maxPan, panTargetX + mousePanVelX * 4));
      }
      lastPanDragEndAt = performance.now();
    }
    mousePanActive = false;
    canvas.style.cursor = getMaxPanX() > 0 ? "grab" : "default";
  }
  if (draggingProp) {
    if (didDragMove) savePropLayout(false);
    draggingProp = null;
    canvas.style.cursor = devMode ? "grab" : "default";
  }
});

canvas.addEventListener("click", (e) => {
  if (devMode || performance.now() - lastPanDragEndAt < 240) return;
  const hitBox = hitTestSmkPropBox(e.clientX, e.clientY);
  if (hitBox) {
    openPropModal(hitBox.prop);
    return;
  }
  const hitUni = hitTestUniHotspot(e.clientX, e.clientY);
  if (hitUni) openPropModal(hitUni.prop);
});

let ctrlShiftArmed = false;
window.addEventListener("keydown", (e) => {
  if ((e.ctrlKey && e.key === "Shift") || (e.shiftKey && e.key === "Control")) {
    if (!e.repeat && !ctrlShiftArmed) {
      ctrlShiftArmed = true;
      setDevMode(!devMode);
    }
    return;
  }
  if (e.key === "Escape" && propModal && !propModal.hidden) {
    e.preventDefault();
    closePropModal();
  }
});
window.addEventListener("keyup", (e) => {
  if (e.key === "Control" || e.key === "Shift") ctrlShiftArmed = false;
});

window.addEventListener(
  "wheel",
  (e) => {
    if (outroActive) return;
    e.preventDefault();
    const delta = e.deltaY * 0.00075;
    wipeTarget = Math.max(0, Math.min(1, wipeTarget + delta));
  },
  { passive: false }
);

let touchStartX = 0;
let touchStartY = 0;
let lastTouchX = 0;
let lastTouchY = 0;
let touchAxis = null; // null | "x" | "y"
let touchVelX = 0;
let touchTotalPan = 0;
let touchPanIgnored = false;

window.addEventListener("touchstart", (e) => {
  if (outroActive || e.touches.length !== 1) return;
  if (e.target && e.target.closest && e.target.closest(".prop-modal, .dev-panel, button, input")) {
    touchPanIgnored = true;
    touchAxis = null;
    return;
  }
  touchPanIgnored = false;
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
  lastTouchX = touchStartX;
  lastTouchY = touchStartY;
  touchAxis = null;
  touchVelX = 0;
  touchTotalPan = 0;
}, { passive: true });

window.addEventListener("touchmove", (e) => {
  if (outroActive || touchPanIgnored || e.touches.length !== 1) return;
  const x = e.touches[0].clientX;
  const y = e.touches[0].clientY;
  const dx = x - lastTouchX;
  const dy = lastTouchY - y;
  lastTouchX = x;
  lastTouchY = y;

  if (!touchAxis) {
    if (Math.hypot(x - touchStartX, y - touchStartY) > 8) {
      touchAxis = (Math.abs(x - touchStartX) > Math.abs(y - touchStartY) * 1.1 && getMaxPanX() > 0) ? "x" : "y";
    } else {
      return;
    }
  }

  if (touchAxis === "x") {
    const maxPan = getMaxPanX();
    if (maxPan > 0) {
      e.preventDefault();
      touchVelX = dx;
      touchTotalPan += Math.abs(dx);
      panTargetX = Math.max(-maxPan, Math.min(maxPan, panTargetX + dx * 1.25));
      if (touchTotalPan > 36 && !panHasMoved) {
        panHasMoved = true;
        if (panCue) panCue.classList.add("is-dismissed");
      }
    }
  } else {
    wipeTarget = Math.max(0, Math.min(1, wipeTarget + dy * 0.0018));
  }
}, { passive: false });

function finishCh2TouchPan() {
  if (touchAxis === "x") {
    const maxPan = getMaxPanX();
    if (maxPan > 0) {
      panTargetX = Math.max(-maxPan, Math.min(maxPan, panTargetX + touchVelX * 5));
    }
    if (touchTotalPan > 8) {
      lastPanDragEndAt = performance.now();
    }
  }
  touchAxis = null;
  touchPanIgnored = false;
}
window.addEventListener("touchend", finishCh2TouchPan, { passive: true });
window.addEventListener("touchcancel", finishCh2TouchPan, { passive: true });

window.addEventListener("keydown", (e) => {
  if (outroActive) return;
  if (e.key === "Enter" && wipeProg >= 0.94 && !devMode && (!propModal || propModal.hidden)) {
    e.preventDefault();
    startCh3CinematicOutro();
    return;
  }
  if (e.key === "ArrowDown" || e.key === "ArrowRight" || e.key === "PageDown") {
    e.preventDefault();
    wipeTarget = Math.min(1, wipeTarget + 0.18);
  } else if (e.key === "ArrowUp" || e.key === "ArrowLeft" || e.key === "PageUp") {
    e.preventDefault();
    wipeTarget = Math.max(0, wipeTarget - 0.18);
  }
});

document.getElementById("jumpSmkBtn").addEventListener("click", () => { if (!outroActive) wipeTarget = 0; });
document.getElementById("jumpSplitBtn").addEventListener("click", () => { if (!outroActive) wipeTarget = 0.5; });
document.getElementById("jumpUniBtn").addEventListener("click", () => { if (!outroActive) wipeTarget = 1; });
nextChBtn.addEventListener("click", () => { if (!outroActive) startCh3CinematicOutro(); });

// =========================================================================
// CINEMATIC CHAPTER 2 -> CHAPTER 3 OUTRO ENGINE
//   1. 7.5s ultra-slow fade to pitch black (#000000) + train audio fade-out
//   2. Cyberpunk Pixel Terminal Glitch:
//      type -> crash/blink -> binary -> crash/blink -> text -> repeat
//      -> full text -> select all (Ctrl+A block) -> delete -> pure black
//   3. Zippo Lighter SFX -> Cigarette Ember ignites FIRST at exact Ch3 [481, 190]
//   4. Dim Chapter 3 ("The Wake Up") room fades in around the glowing ember -> seamless promotion!
// =========================================================================
const ch3OutroStage = document.getElementById("ch3OutroStage");
const outroVeil = document.getElementById("outroVeil");
const outroScanlines = document.getElementById("outroScanlines");
const cyberTerminalWrap = document.getElementById("cyberTerminalWrap");
const cyberTerminal = document.getElementById("cyberTerminal");
const cyberText = document.getElementById("cyberText");
const cyberCursor = document.getElementById("cyberCursor");
const lighterEmberCanvas = document.getElementById("lighterEmberCanvas");
const lctx = lighterEmberCanvas ? lighterEmberCanvas.getContext("2d") : null;

let outroActive = false;
let outroStageFrozen = false;
let outroSfxCtx = null;
let outroNoiseBuf = null;

// Silent terminal sequence (no synthetic typing/glitch/select/delete SFX); ONLY the lighter strike breaks the silence!
function playCyberTypeTick() {}
function playCyberGlitchCrash() {}
function playCyberSelectAll() {}
function playCyberDelete() {}

function ensureOutroSfxCtx() {
  if (!audioOn) return null;
  if (!outroSfxCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    try {
      outroSfxCtx = new AC({ latencyHint: "interactive" });
    } catch (_) {
      outroSfxCtx = new AC();
    }
    const len = outroSfxCtx.sampleRate * 2;
    outroNoiseBuf = outroSfxCtx.createBuffer(1, len, outroSfxCtx.sampleRate);
    const d = outroNoiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  }
  if (outroSfxCtx.state === "suspended") outroSfxCtx.resume().catch(() => {});
  // Prime the audio hardware stream with a 1-sample silent buffer so WASAPI/CoreAudio has zero cold-start lag later!
  try {
    const silent = outroSfxCtx.createBuffer(1, 1, outroSfxCtx.sampleRate);
    const s = outroSfxCtx.createBufferSource();
    s.buffer = silent;
    s.connect(outroSfxCtx.destination);
    s.start(0);
  } catch (_) {}
  return outroSfxCtx;
}

// Realistic Zippo Lighter SFX — SOUND LEADS FIRST in pitch-black darkness before visuals ignite!
//   +0.00s: crisp metal lid clink (pitch black — audio first)
//   +0.36s: crisp flint wheel spark strike (pitch black — audio first)
//   +0.50s: warm flame fwoosh (pitch black — audio first, before glow fades in)
//   +1.35s..+2.25s: first cigarette inhale crackle/sizzle (leads visual ember ignition at +1.45s!)
function playLighterAndIgniteSfx(c, audioT0) {
  if (!c || !outroNoiseBuf) return;
  const now = typeof audioT0 === "number" ? audioT0 : c.currentTime + 0.03;

  // 1. Metallic Zippo cap flip open ("clink!") at +0.00s
  [2760, 4180, 5620].forEach((f, idx) => {
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = "triangle";
    o.frequency.setValueAtTime(f, now);
    o.frequency.exponentialRampToValueAtTime(f * 0.96, now + 0.16);
    const amp = idx === 0 ? 0.145 : idx === 1 ? 0.095 : 0.055;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(amp, now + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    o.connect(g).connect(c.destination);
    o.start(now);
    o.stop(now + 0.20);
  });

  // 2. Flint wheel spark strike ("chk-tssssk!") at +0.36s
  const tSpark = now + 0.36;
  const sparkSrc = c.createBufferSource();
  sparkSrc.buffer = outroNoiseBuf;
  const sparkHp = c.createBiquadFilter();
  sparkHp.type = "bandpass";
  sparkHp.frequency.setValueAtTime(4800, tSpark);
  sparkHp.frequency.exponentialRampToValueAtTime(2200, tSpark + 0.14);
  sparkHp.Q.value = 1.8;
  const sparkG = c.createGain();
  sparkG.gain.setValueAtTime(0.0001, tSpark);
  sparkG.gain.linearRampToValueAtTime(0.31, tSpark + 0.012);
  sparkG.gain.exponentialRampToValueAtTime(0.0001, tSpark + 0.15);
  sparkSrc.connect(sparkHp).connect(sparkG).connect(c.destination);
  sparkSrc.start(tSpark, 0.05, 0.18);

  // 3. Soft warm flame ignition ("fwoosh!") at +0.50s
  const tFlame = now + 0.50;
  const flameSrc = c.createBufferSource();
  flameSrc.buffer = outroNoiseBuf;
  const flameLp = c.createBiquadFilter();
  flameLp.type = "bandpass";
  flameLp.frequency.setValueAtTime(380, tFlame);
  flameLp.frequency.exponentialRampToValueAtTime(205, tFlame + 0.62);
  flameLp.Q.value = 0.9;
  const flameG = c.createGain();
  flameG.gain.setValueAtTime(0.0001, tFlame);
  flameG.gain.linearRampToValueAtTime(0.28, tFlame + 0.08);
  flameG.gain.exponentialRampToValueAtTime(0.0001, tFlame + 0.74);
  flameSrc.connect(flameLp).connect(flameG).connect(c.destination);
  flameSrc.start(tFlame, 0.25, 0.78);

  // 4. First cigarette ember inhale crackle/sizzle leading ember ignition (+1.35s..+2.25s)
  for (let i = 0; i < 7; i++) {
    const tc = now + 1.35 + i * 0.13 + Math.random() * 0.05;
    const cs = c.createBufferSource();
    cs.buffer = outroNoiseBuf;
    const cbp = c.createBiquadFilter();
    cbp.type = "highpass";
    cbp.frequency.value = 2800 + Math.random() * 1800;
    const cg = c.createGain();
    cg.gain.setValueAtTime(0.0001, tc);
    cg.gain.linearRampToValueAtTime(0.068 + Math.random() * 0.042, tc + 0.004);
    cg.gain.exponentialRampToValueAtTime(0.0001, tc + 0.05);
    cs.connect(cbp).connect(cg).connect(c.destination);
    cs.start(tc, Math.random() * 0.6, 0.065);
  }
}

// Pure monochrome ASCII-terminal binary dump frames (keeps binary error in authentic VT323 ASCII font!)
function toBinaryBlock(str, glitchFlip = false) {
  return str
    .split("\n")
    .map((line) =>
      line
        .slice(0, 10)
        .split("")
        .map((ch) => {
          let bin = ch.charCodeAt(0).toString(2).padStart(8, "0");
          if (glitchFlip && Math.random() < 0.35) {
            const bit = Math.floor(Math.random() * 8);
            bin = bin.slice(0, bit) + (bin[bit] === "0" ? "1" : "0") + bin.slice(bit + 1);
          }
          return bin;
        })
        .join(" ")
    )
    .join("\n");
}

async function runBinaryBurst(srcText, frames = 4, stepMs = 135) {
  cyberTerminal.classList.add("is-binary");
  for (let i = 0; i < frames; i++) {
    cyberText.textContent = toBinaryBlock(srcText, i > 0);
    await waitMs(stepMs);
  }
}

function waitMs(ms) {
  return new Promise((res) => setTimeout(res, ms));
}

async function typeIntoCyberText(prefix, addition, charDelay = 68) {
  let cur = prefix;
  cyberText.textContent = cur;
  for (let i = 0; i < addition.length; i++) {
    cur += addition[i];
    cyberText.textContent = cur;
    if (addition[i] !== " " && addition[i] !== "\n") playCyberTypeTick();
    await waitMs(addition[i] === "." ? charDelay * 2.4 : charDelay);
  }
  return cur;
}

// Compute the EXACT screen pixel position of Chapter 3 Room 1 Frame 1 cigarette ember ([481, 190] in 1344x756)
function getCh3EmberScreenPos() {
  const cw = window.innerWidth;
  const ch = window.innerHeight;
  const W3 = 1344, H3 = 756;
  const scale = Math.max(cw / W3, ch / H3);
  const drawW = Math.ceil(W3 * scale);
  const drawH = Math.ceil(H3 * scale);
  const baseX = (cw - drawW) * 0.5;
  const offsetY = Math.floor((ch - drawH) * 0.5);
  return {
    x: Math.floor(baseX + 481 * scale),
    y: Math.floor(offsetY + 190 * scale),
    scale,
  };
}

// Animate SOUND-FIRST Zippo lighter -> subtle sparks & lighter reflection -> cigarette ember -> dim Ch3 fade-in!
// Visual clock is locked directly to sfxCtx.currentTime (minus outputLatency + baseLatency) so audio ALWAYS leads!
async function runLighterAndCh3Reveal() {
  if (!lighterEmberCanvas || !lctx) return;
  const cw = window.innerWidth;
  const ch = window.innerHeight;
  lighterEmberCanvas.width = cw;
  lighterEmberCanvas.height = ch;

  // Ensure pre-warmed AudioContext is running BEFORE scheduling audio & visuals
  const sfxCtx = ensureOutroSfxCtx();
  if (sfxCtx && sfxCtx.state === "suspended") {
    try { await sfxCtx.resume(); } catch (_) {}
  }

  return new Promise((resolve) => {
    const pos = getCh3EmberScreenPos();
    const sparks = Array.from({ length: 12 }, () => ({
      vx: (Math.random() - 0.5) * 125,
      vy: -26 - Math.random() * 96,
      life: 0.22 + Math.random() * 0.20,
    }));

    const audioRawStart = sfxCtx ? sfxCtx.currentTime : 0;
    const audioT0 = sfxCtx ? audioRawStart + 0.03 : 0;
    // Compensate for OS/speaker/Bluetooth output buffer latency so tSec=0 matches the exact moment ears hear the clink
    const outLat = sfxCtx ? Math.min(0.45, (sfxCtx.outputLatency || 0) + (sfxCtx.baseLatency || 0)) : 0;

    playLighterAndIgniteSfx(sfxCtx, audioT0);

    const perfStart = performance.now();
    let useAudioClock = Boolean(sfxCtx);
    const emberSoloSec = 3.95; // 0.00..0.70s pure dark audio -> 0.70s sparks -> 0.86s soft flame -> 1.45s ember glows alone until 3.95s!
    const revealSec = 4.20;    // Slow, meditative dim fade-in of the entire Chapter 3 bedroom around the ember!
    const totalSec = emberSoloSec + revealSec;
    let lastAudioStep = -1;

    function tick(now) {
      const perfSec = (now - perfStart) / 1000;
      if (useAudioClock && perfSec > 0.40 && sfxCtx.currentTime <= audioRawStart + 0.001) {
        // Safety fallback if browser ever froze AudioContext clock
        useAudioClock = false;
      }
      const tSec = useAudioClock
        ? Math.max(0, sfxCtx.currentTime - audioT0 - outLat)
        : perfSec;
      lctx.clearRect(0, 0, cw, ch);

      // 1. Subtle flint spark particles ONLY AFTER the clink (0.00s), flint strike (0.36s), and fwoosh (0.50s) are already heard!
      if (tSec >= 0.70 && tSec <= 1.14) {
        const st = tSec - 0.70;
        lctx.save();
        lctx.globalCompositeOperation = "lighter";
        for (let i = 0; i < sparks.length; i++) {
          const sp = sparks[i];
          if (st > sp.life) continue;
          const u = st / sp.life;
          const sx = pos.x + sp.vx * st;
          const sy = pos.y + 10 + sp.vy * st + 250 * st * st;
          lctx.fillStyle = `rgba(255, 224, 132, ${(0.82 * (1 - u)).toFixed(3)})`;
          lctx.fillRect(Math.round(sx), Math.round(sy), 3, 3);
        }
        lctx.restore();
      }

      // 2. Soft warm lighter reflection right below cigarette tip (+0.86s..+1.66s) AFTER flame fwoosh has clearly landed
      if (tSec >= 0.86 && tSec <= 1.66) {
        const u = (tSec - 0.86) / 0.80;
        const env = u < 0.25 ? u / 0.25 : Math.pow(1 - (u - 0.25) / 0.75, 1.45);
        const fx = pos.x + 2;
        const fy = pos.y + 15;
        const fr = (44 + Math.sin(tSec * 26) * 5) * pos.scale;
        lctx.save();
        lctx.globalCompositeOperation = "lighter";
        const fg = lctx.createRadialGradient(fx, fy, 2, fx, fy, fr);
        fg.addColorStop(0, `rgba(255, 226, 146, ${(0.68 * env).toFixed(3)})`);
        fg.addColorStop(0.38, `rgba(255, 132, 46, ${(0.34 * env).toFixed(3)})`);
        fg.addColorStop(1, "rgba(255, 60, 18, 0)");
        lctx.fillStyle = fg;
        lctx.fillRect(fx - fr, fy - fr, fr * 2, fr * 2);
        lctx.restore();
      }

      // 3. Cigarette ember ignites AFTER the lighter sound finishes catching (+1.45s onward) & blends smoothly into Chapter 3!
      if (tSec >= 1.45) {
        const ignU = Math.min(1, (tSec - 1.45) / 0.48);
        const revealU = tSec > emberSoloSec ? Math.min(1, (tSec - emberSoloSec) / revealSec) : 0;
        const handoffAlpha = Math.max(0, 1 - Math.max(0, (revealU - 0.35) / 0.65));
        const dragFlare = tSec < 2.55 ? 0.36 * Math.sin(Math.min(1, (tSec - 1.45) / 1.10) * Math.PI) : 0;
        const pulse = (0.85 + 0.15 * Math.sin(tSec * 5.2) + dragFlare) * ignU * handoffAlpha;

        if (pulse > 0.01) {
          const r = (18 + pulse * 24) * pos.scale;
          const warmR = (76 + pulse * 36) * pos.scale;
          lctx.save();
          lctx.globalCompositeOperation = "lighter";
          // Soft ambient orange room scatter right around the glowing tip
          const wg = lctx.createRadialGradient(pos.x, pos.y, 2, pos.x, pos.y, warmR);
          wg.addColorStop(0, `rgba(255, 138, 56, ${(0.34 * pulse).toFixed(3)})`);
          wg.addColorStop(0.45, `rgba(255, 86, 28, ${(0.13 * pulse).toFixed(3)})`);
          wg.addColorStop(1, "rgba(255, 45, 15, 0)");
          lctx.fillStyle = wg;
          lctx.fillRect(pos.x - warmR, pos.y - warmR, warmR * 2, warmR * 2);

          // Crisp pixel ember core matching Ch3's drawEmber()
          const eg = lctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, r);
          eg.addColorStop(0, `rgba(255, 178, 82, ${Math.min(1, pulse).toFixed(3)})`);
          eg.addColorStop(0.5, `rgba(255, 88, 28, ${(0.55 * pulse).toFixed(3)})`);
          eg.addColorStop(1, "rgba(255, 45, 15, 0)");
          lctx.fillStyle = eg;
          lctx.fillRect(pos.x - r, pos.y - r, r * 2, r * 2);

          const pxSz = Math.max(4, Math.round(6 * pos.scale));
          lctx.fillStyle = `rgba(255, 224, 138, ${Math.min(1, pulse).toFixed(3)})`;
          lctx.fillRect(pos.x - Math.floor(pxSz / 2), pos.y - Math.floor(pxSz / 2), pxSz, pxSz);
          lctx.restore();
        }
      }

      // 4. Slowly lift the pure-black veil so the dim Chapter 3 bedroom emerges around the glowing cigarette!
      if (tSec >= emberSoloSec) {
        const u = Math.min(1, (tSec - emberSoloSec) / revealSec);
        const eased = u * u * (3 - 2 * u);
        outroVeil.style.opacity = (1 - eased).toFixed(4);

        // Gently fade in Chapter 3's bedroom night ambience right alongside the visual reveal
        const audioBucket = Math.round(eased * 25);
        if (audioBucket !== lastAudioStep) {
          lastAudioStep = audioBucket;
          if (window.parent && window.parent !== window) {
            window.parent.postMessage(
              { type: "PORTFOLIO_UNDERLAY_AUDIO", level: eased, soundOn: audioOn },
              "*"
            );
          }
        }
      }

      if (tSec < totalSec) {
        requestAnimationFrame(tick);
      } else {
        outroVeil.style.opacity = "0";
        lctx.clearRect(0, 0, cw, ch);
        resolve();
      }
    }

    requestAnimationFrame(tick);
  });
}

async function startCh3CinematicOutro() {
  if (outroActive) return;
  outroActive = true;
  if (window.parent && window.parent !== window) {
    window.parent.postMessage({ type: "PORTFOLIO_SCENE_MOOD", mood: "blackout" }, "*");
  }
  closePropModal();
  if (devMode) setDevMode(false);

  // Pre-warm outro AudioContext immediately inside the Enter/click gesture so lighter SFX has ZERO startup lag!
  ensureOutroSfxCtx();

  // Pre-mount Chapter 3 ("The Wake Up") silently in the router's live underlay right away
  if (window.parent && window.parent !== window) {
    window.parent.postMessage({ type: "PORTFOLIO_STAGE_UNDERLAY", chapter: 3 }, "*");
  }

  ch3OutroStage.hidden = false;
  outroVeil.style.transition = "none";
  outroVeil.style.opacity = "0";
  void outroVeil.offsetWidth;

  // Stage 1: Ultra-slow 7.5-second dim fade to pure pitch black + gentle 7.5s train audio fade-out!
  outroVeil.style.transition = "opacity 7.5s cubic-bezier(0.32, 0.04, 0.28, 1)";
  outroVeil.style.opacity = "1";
  nextChBtn.style.opacity = "0";

  if (actx && masterGain) {
    try {
      masterGain.gain.cancelScheduledValues(actx.currentTime);
      masterGain.gain.setValueAtTime(masterGain.gain.value, actx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + 7.4);
    } catch (_) {}
  }

  await waitMs(7550);

  // Stop Ch2 train audio & freeze Ch2 canvas; make Ch2 document transparent behind #outroVeil (which is now 100% black!)
  stopTrainAudio();
  outroStageFrozen = true;
  document.documentElement.classList.add("in-outro-reveal");
  document.body.classList.add("in-outro-reveal");
  outroVeil.style.transition = "none";
  outroVeil.style.opacity = "1";

  // Contemplative pitch-black pause before ASCII terminal sequence
  await waitMs(1300);

  // Helper for rapid aesthetic crash -> binary -> crash burst
  async function fastCrashBinary(srcText, binFrames = 3, binStepMs = 85) {
    cyberTerminal.classList.add("is-crash");
    await waitMs(150);
    cyberTerminal.classList.remove("is-crash");
    await runBinaryBurst(srcText, binFrames, binStepMs);
    cyberTerminal.classList.add("is-crash");
    await waitMs(135);
    cyberTerminal.classList.remove("is-crash", "is-binary");
  }

  // Stage 2: Dominant Flush-Left Monochrome White ASCII Terminal (VT323)
  //   Opening: MEMORY ARCHIVED. (unhurried)
  //   Middle:  Fast aesthetic existential glitch stream (condemned to be free / they don't know me / self-env-them / only Citra / me-env-others)
  //   Closing: MEMORY ARCHIVED. / NOW WAKE UP. -> Select All -> Delete -> Pure Black -> Lighter & Ember -> Ch3!
  outroScanlines.classList.add("active");
  cyberTerminalWrap.hidden = false;
  cyberText.classList.remove("is-selected");
  cyberCursor.classList.remove("hidden");
  cyberTerminal.classList.remove("is-crash", "is-binary");
  cyberText.textContent = "";

  // 1. Opening: MEMORY ARCHIVED.
  const part1 = await typeIntoCyberText("", "MEMORY ARCHIVED.", 92);
  await waitMs(520);

  cyberTerminal.classList.add("is-crash");
  await waitMs(260);
  cyberTerminal.classList.remove("is-crash");
  await runBinaryBurst(part1, 5, 165);
  cyberTerminal.classList.add("is-crash");
  await waitMs(220);
  cyberTerminal.classList.remove("is-crash", "is-binary");

  // 2. Fast Aesthetic Stream-of-Consciousness Glitch Interlude (rapid, raw, zero sound — pure visual texture!)
  //    2a. "We are condemned to be free" -> cuts & crashes right before finishing!
  cyberText.textContent = "";
  const g1 = await typeIntoCyberText("", "WE ARE CONDEMNED TO BE FR", 26);
  await waitMs(70);
  await fastCrashBinary(g1, 3, 85);

  //    2b. "They don't know me" -> crash!
  cyberText.textContent = "";
  const g2 = await typeIntoCyberText("", "THEY DO NOT KNOW WHO I AM.", 25);
  await waitMs(160);
  await fastCrashBinary(g2, 3, 80);

  //    2c. "I care about myself / my world / and them" -> crash!
  cyberText.textContent = "";
  const g3 = await typeIntoCyberText("", "I CARE ABOUT MYSELF\nMY WORLD\nAND THEM.", 24);
  await waitMs(220);
  await fastCrashBinary(g3, 3, 85);

  //    2d. "Only Citra" -> cuts & crashes right before finishing!
  cyberText.textContent = "";
  const g4 = await typeIntoCyberText("", "ONLY CIT", 34);
  await waitMs(65);
  await fastCrashBinary(g4, 3, 80);

  //    2e. "There is only me, the world, and others." -> crash back into wake up!
  cyberText.textContent = "";
  const g5 = await typeIntoCyberText("", "THERE IS ONLY ME,\nTHE WORLD,\nAND OTHERS.", 25);
  await waitMs(340);
  await fastCrashBinary(g5, 4, 110);

  // 3. Closing Return: MEMORY ARCHIVED. / NOW WAKE UP. (unhurried return to calm before Select All -> Delete)
  cyberText.textContent = part1;
  await waitMs(480);

  const part2Mid = await typeIntoCyberText(part1 + "\n", "NOW WAKE", 96);
  await waitMs(380);

  cyberTerminal.classList.add("is-crash");
  await waitMs(260);
  cyberTerminal.classList.remove("is-crash");
  await runBinaryBurst(part1 + "\n" + part2Mid, 5, 170);
  cyberTerminal.classList.add("is-crash");
  await waitMs(240);
  cyberTerminal.classList.remove("is-crash", "is-binary");

  cyberText.textContent = part2Mid;
  await typeIntoCyberText(part2Mid, " UP.", 108);

  // Let the completed monochrome statement linger unhurriedly
  await waitMs(2100);

  // Select All (Ctrl+A solid white monochrome block!)
  cyberText.classList.add("is-selected");
  await waitMs(1100);

  // Delete (clear completely -> blinking lone cursor -> pitch black!)
  cyberText.classList.remove("is-selected");
  cyberText.textContent = "";
  await waitMs(1100);

  cyberCursor.classList.add("hidden");
  outroScanlines.classList.remove("active");
  cyberTerminalWrap.hidden = true;

  // Deep pitch-black silence before the lighter strikes
  await waitMs(1450);

  // Stage 3 & 4: Lighter SFX -> Cigarette Ember lights up FIRST -> Dim Chapter 3 bedroom fades in!
  await runLighterAndCh3Reveal();

  // Promote the already-visible live Chapter 3 underlay with ZERO reload & ZERO flash!
  if (window.parent && window.parent !== window) {
    window.parent.postMessage({ type: "PORTFOLIO_PROMOTE_UNDERLAY", chapter: 3 }, "*");
  } else {
    window.location.href = "../ch3-wakeup/index.html?v=70";
  }
}

window.addEventListener("resize", resizeCanvases);
resizeCanvases();
loadAssets();
requestAnimationFrame(loop);
