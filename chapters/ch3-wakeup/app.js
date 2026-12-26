// Clean 4-layer locked pixel-art architecture + Beat-Driven RARA Comms Story + Divider-Wall Room Transition
const STATIC_LAYERS = {
  bg: "assets/layers/bg_city.png?v=23",
  bed: "assets/layers/bed.png?v=28",
  rail: "assets/layers/foreground_rail.png?v=23",
  wall: "assets/layers/divider_wall.png?v=42",
  roomNext: "assets/layers/room_next.jpg?v=42",
  desk: "assets/layers/room2_desk.png?v=52",
  serverRack: "assets/layers/room2_server_rack.png?v=52",
  tv: "assets/layers/room2_tv.png?v=52",
  chair: "assets/layers/room2_chair.png?v=53",
  sofa: "assets/layers/room2_sofa.png?v=53",
  sofa2: "assets/layers/room2_sofa2.png?v=55",
  table: "assets/layers/room2_table.png?v=53",
  poster: "assets/layers/prop_poster.png?v=62",
  neon: "assets/layers/prop_neon.png?v=62",
  shelf: "assets/layers/prop_shelf.png?v=62",
  vinyl: "assets/layers/prop_vinyl.png?v=62",
  guitar: "assets/layers/prop_guitar.png?v=62",
  cat: "assets/layers/prop_cat.png?v=62",
  books: "assets/layers/prop_books.png?v=62",
  snacks: "assets/layers/prop_snacks.png?v=62",
};

const NEXT_ROOM_LABEL = "12 / REPOSITORY ROOM";

// Room 2 Base Dimensions & Persistent Movable Layout (in 1344x756 scene space, exact 2x pixel scale)
const ROOM2_LAYOUT_STORAGE_KEY = "websiteporto_room2_layout_v2";
const ROOM2_DESK_BASE  = { w: 372, h: 384 };  // 186x192 logical -> 2x = 372x384
const ROOM2_RACK_BASE  = { w: 136, h: 164 };  // 68x82 logical   -> 2x = 136x164
const ROOM2_TV_BASE    = { w: 192, h: 156 };  // 96x78 logical   -> 2x = 192x156
const ROOM2_CHAIR_BASE = { w: 132, h: 216 };  // 66x108 logical  -> 2x = 132x216
const ROOM2_SOFA_BASE  = { w: 256, h: 172 };  // 128x86 logical  -> 2x = 256x172
const ROOM2_SOFA2_BASE = { w: 264, h: 204 };  // 132x102 logical -> 2x = 264x204
const ROOM2_TABLE_BASE = { w: 194, h: 124 };  // 97x62 logical   -> 2x = 194x124

// Curated Decor Prop Metadata (all 8 freely movable, scalable, rotatable, mirrorable, hideable, z-orderable!)
const ROOM2_DECOR_PROPS = {
  poster: { w: 88,  h: 148, label: "POSTER", shadow: false, glow: null },
  neon:   { w: 92,  h: 116, label: "NEON",   shadow: false, glow: "rgba(182, 152, 255, 0.16)" },
  shelf:  { w: 142, h: 88,  label: "SHELF",  shadow: false, glow: null },
  vinyl:  { w: 122, h: 128, label: "VINYL",  shadow: true,  glow: null },
  guitar: { w: 72,  h: 172, label: "GUITAR", shadow: true,  glow: null },
  cat:    { w: 104, h: 64,  label: "CAT",    shadow: true,  glow: null },
  books:  { w: 78,  h: 84,  label: "BOOKS",  shadow: true,  glow: null },
  snacks: { w: 82,  h: 60,  label: "SNACKS", shadow: false, glow: null },
};

const ALL_ROOM2_KEYS = [
  "desk", "chair", "rack", "tv", "sofa", "sofa2", "table", "char",
  "poster", "neon", "shelf", "vinyl", "guitar", "cat", "books", "snacks",
];

const DEFAULT_ROOM2_LAYOUT = {
  desk:   { x: -152, y: 136, scale: 1.24, rot: 0,   flip: false, visible: true,  z: 30 },
  chair:  { x: 32,   y: 391, scale: 1.44, rot: 0,   flip: false, visible: true,  z: 35 },
  rack:   { x: 230,  y: 334, scale: 1.30, rot: 0,   flip: false, visible: true,  z: 24 },
  tv:     { x: 320,  y: 192, scale: 1.00, rot: 0,   flip: false, visible: true,  z: 10 },
  sofa:   { x: 745,  y: 392, scale: 1.64, rot: -6,  flip: true,  visible: true,  z: 45 },
  sofa2:  { x: 920,  y: 550, scale: 1.84, rot: -2,  flip: false, visible: true,  z: 60 },
  table:  { x: 615,  y: 548, scale: 1.62, rot: -6,  flip: true,  visible: true,  z: 52 },
  char:   { footX: 1001, footY: 547, scale: 1.04, rot: 0, flip: false, visible: true, z: 25 },
  poster: { x: 197,  y: 191, scale: 0.88, rot: 0,   flip: false, visible: true,  z: 11 },
  neon:   { x: 530,  y: 28,  scale: 0.84, rot: -10, flip: true,  visible: false, z: 12 },
  shelf:  { x: 359,  y: 165, scale: 0.82, rot: 32,  flip: false, visible: false, z: 5  },
  vinyl:  { x: 357,  y: 400, scale: 0.90, rot: 2,   flip: true,  visible: true,  z: 20 },
  guitar: { x: 1223, y: 343, scale: 1.16, rot: 0,   flip: false, visible: true,  z: 24 },
  cat:    { x: 610,  y: 568, scale: 0.68, rot: 0,   flip: false, visible: true,  z: 48 },
  books:  { x: 642,  y: 564, scale: 0.78, rot: 0,   flip: false, visible: true,  z: 52 },
  snacks: { x: 693,  y: 552, scale: 0.80, rot: 4,   flip: false, visible: true,  z: 54 },
};

function loadRoom2Layout() {
  const result = {};
  let parsed = {};
  try {
    const raw = localStorage.getItem(ROOM2_LAYOUT_STORAGE_KEY);
    if (raw) parsed = JSON.parse(raw) || {};
  } catch (_) {}
  ALL_ROOM2_KEYS.forEach((k) => {
    result[k] = { ...DEFAULT_ROOM2_LAYOUT[k], ...(parsed[k] || {}) };
    if (typeof result[k].visible !== "boolean") result[k].visible = true;
    if (typeof result[k].z !== "number") result[k].z = DEFAULT_ROOM2_LAYOUT[k].z;
  });
  return result;
}

let room2Layout = loadRoom2Layout();

// Monitor screen quads LOCAL to desk top-left (0, 0) at scale=1.0 [TL, TR, BR, BL]
const TOP_MONITOR_LOCAL_QUAD = [
  [143.9, 8.0],
  [251.9, 42.2],
  [238.8, 99.0],
  [133.7, 84.4],
];
const BOT_MONITOR_LOCAL_QUAD = [
  [168.1, 103.3],
  [216.0, 108.7],
  [216.5, 194.0],
  [169.0, 199.4],
];

// Rack hotspot quad LOCAL to rack top-left (0, 0) at scale=1.0
const RACK_LOCAL_QUAD = [
  [12, 22],
  [124, 20],
  [124, 132],
  [44, 148],
];

// Wall TV screen quad LOCAL to TV top-left (0, 0) at scale=1.0 [TL, TR, BR, BL]
const TV_LOCAL_QUAD = [
  [17.9, 16.2],
  [174.1, 49.6],
  [174.1, 135.7],
  [17.9, 123.7],
];

// Sleeping laptop quad LOCAL to coffee table top-left (0, 0) at scale=1.0
const LAPTOP_LOCAL_QUAD = [
  [44, 42],
  [98, 22],
  [130, 44],
  [76, 66],
];
const LAPTOP_LED_LOCAL = [100, 52];

// 21 live LED positions LOCAL to rack top-left (0, 0) at scale=1.0
const RACK_LEDS_LOCAL = [
  [60, 40, "cyan"],  [68, 40, "blue"],  [74, 40, "cyan"],
  [82, 40, "blue"],  [88, 38, "cyan"],  [96, 38, "blue"],
  [102, 38, "cyan"], [66, 48, "amber"], [76, 54, "blue"],
  [86, 48, "blue"],  [96, 54, "amber"], [106, 46, "blue"],
  [108, 62, "cyan"], [108, 66, "blue"], [108, 78, "cyan"],
  [108, 82, "pink"], [108, 88, "blue"], [108, 100, "cyan"],
  [108, 104, "amber"], [108, 110, "blue"], [106, 124, "cyan"],
];

function transformLocalPoint(lx, ly, item, baseW, baseH) {
  const s = item.scale || 1;
  const w = baseW * s;
  const h = baseH * s;
  const cx = item.x + w * 0.5;
  const cy = item.y + h * 0.5;
  let rx = lx * s - w * 0.5;
  const ry = ly * s - h * 0.5;
  if (item.flip) rx = -rx;
  const rad = ((item.rot || 0) * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  return [cx + rx * cos - ry * sin, cy + rx * sin + ry * cos];
}

function transformLocalQuad(localQuad, item, baseW, baseH) {
  const pts = localQuad.map(([lx, ly]) => transformLocalPoint(lx, ly, item, baseW, baseH));
  // If flipped horizontally, reverse winding order so pointInConvexQuad stays clockwise!
  return item.flip ? [pts[1], pts[0], pts[3], pts[2]] : pts;
}

// Left & Right studio speaker hitboxes LOCAL to desk top-left (0, 0) at scale=1.0
const LEFT_SPEAKER_LOCAL_QUAD = [
  [0, 60],
  [76, 72],
  [76, 168],
  [0, 162],
];
const RIGHT_SPEAKER_LOCAL_QUAD = [
  [260, 100],
  [316, 104],
  [316, 168],
  [260, 166],
];
const SPEAKER_CONES_LOCAL = [
  [48, 128],  // Left studio speaker cone center
  [288, 138], // Right studio speaker cone center
];

// Character clickable hotspot quad LOCAL to her sprite top-left (0, 0) at 63x145 -> 2x = 126x290
const CHAR_LOCAL_QUAD = [
  [12, 8],
  [114, 8],
  [114, 286],
  [12, 286],
];
// Character eye/head optic anchor in 63x145 logical sprite space (for Room 2 holographic optic wire!)
const BALCONY_EYE_LOCAL = [38, 22];

function getRoom2Hotspots() {
  const d = room2Layout.desk;
  const r = room2Layout.rack;
  const tv = room2Layout.tv;
  const tb = room2Layout.table;
  const c = room2Layout.char;
  const list = [];

  if (c.visible !== false) {
    const chDrawH = Math.round(BALCONY_CHAR.drawH * c.scale);
    const chS = chDrawH / BALCONY_CHAR.srcH;
    const chItem = {
      x: Math.round(c.footX - BALCONY_CHAR.anchorX * chS),
      y: Math.round(c.footY - BALCONY_CHAR.anchorY * chS),
      scale: c.scale,
      rot: c.rot || 0,
      flip: Boolean(c.flip),
    };
    list.push({
      id: "selfModels",
      label: "SELF-MODELS // GITA",
      url: "https://github.com/Japiahh/Self-Models",
      accent: "blue",
      quad: transformLocalQuad(CHAR_LOCAL_QUAD, chItem, BALCONY_CHAR.srcW * 2, BALCONY_CHAR.srcH * 2),
    });
  }

  if (d.visible !== false) {
    list.push(
      {
        id: "pavita",
        label: "PAVITA // MORPHOLOGY",
        url: "https://github.com/Japiahh/Pavita-Indonesian-Morphological-Preprocessing",
        accent: "blue",
        quad: transformLocalQuad(TOP_MONITOR_LOCAL_QUAD, d, ROOM2_DESK_BASE.w, ROOM2_DESK_BASE.h),
      },
      {
        id: "hoaxbuster",
        label: "HOAX BUSTER // SIGNAL",
        url: "https://github.com/Japiahh/HoaxBusterIndonesia",
        accent: "red",
        quad: transformLocalQuad(BOT_MONITOR_LOCAL_QUAD, d, ROOM2_DESK_BASE.w, ROOM2_DESK_BASE.h),
      },
      {
        id: "speakerL",
        label: lofiPlaying ? "LO-FI PLAYING // CLICK TO MUTE" : "LO-FI SPEAKER // CLICK TO PLAY",
        action: "toggleLofi",
        accent: lofiPlaying ? "emerald" : "blue",
        quad: transformLocalQuad(LEFT_SPEAKER_LOCAL_QUAD, d, ROOM2_DESK_BASE.w, ROOM2_DESK_BASE.h),
      },
      {
        id: "speakerR",
        label: lofiPlaying ? "LO-FI PLAYING // CLICK TO MUTE" : "LO-FI SPEAKER // CLICK TO PLAY",
        action: "toggleLofi",
        accent: lofiPlaying ? "emerald" : "blue",
        quad: transformLocalQuad(RIGHT_SPEAKER_LOCAL_QUAD, d, ROOM2_DESK_BASE.w, ROOM2_DESK_BASE.h),
      }
    );
  }

  if (tv.visible !== false) {
    list.push({
      id: "linreg",
      label: "LINEAR REG // R",
      url: "https://github.com/Japiahh/Linear-Regression-with-R",
      accent: "emerald",
      quad: transformLocalQuad(TV_LOCAL_QUAD, tv, ROOM2_TV_BASE.w, ROOM2_TV_BASE.h),
    });
  }

  if (r.visible !== false) {
    list.push({
      id: "rack14u",
      label: "14U NAS // SERVER CONFIG",
      url: "https://github.com/Japiahh/Home-Server-NAS-Configuration",
      accent: "blue",
      quad: transformLocalQuad(RACK_LOCAL_QUAD, r, ROOM2_RACK_BASE.w, ROOM2_RACK_BASE.h),
    });
  }

  if (tb.visible !== false) {
    list.push({
      id: "githubProfile",
      label: "JAPIAHH // GITHUB PROFILE",
      url: "https://github.com/Japiahh",
      accent: "emerald",
      quad: transformLocalQuad(LAPTOP_LOCAL_QUAD, tb, ROOM2_TABLE_BASE.w, ROOM2_TABLE_BASE.h),
    });
  }

  return list;
}

// 4-frame pixel-art leaning balcony idle sprites for Room 2 (63x145 logical pixel grid -> exact 2x integer scale = 126x290)
const BALCONY_IDLE_FRAMES = [
  "assets/layers/balcony_idle_0.png?v=48",
  "assets/layers/balcony_idle_1.png?v=48",
  "assets/layers/balcony_idle_2.png?v=48",
  "assets/layers/balcony_idle_3.png?v=48",
];

// Organic smoking idle choreography: [frameIndex, durationMs, emberBoost]
const BALCONY_IDLE_SEQUENCE = [
  { frame: 0, dur: 2200, emberBoost: 0.65 }, // relaxed lean on elbow looking out
  { frame: 1, dur: 650,  emberBoost: 0.78 }, // gentle breeze & subtle shift
  { frame: 2, dur: 1180, emberBoost: 1.18 }, // slow drag (subtle warm orange ember flare)
  { frame: 3, dur: 1150, emberBoost: 0.78 }, // relaxing hand + pixel exhale smoke
];
const BALCONY_IDLE_CYCLE_MS = BALCONY_IDLE_SEQUENCE.reduce((acc, s) => acc + s.dur, 0);

// Exact cigarette tip coordinates in 63x145 logical sprite space for frames 0..3
const BALCONY_EMBER_TIPS = [
  [54, 24],
  [55, 23],
  [51, 23],
  [57, 28],
];

// Placement inside 1344x756 Room 2: bent elbow rests right on the balcony rail (y≈365) at exact 2x integer pixel scale
const BALCONY_CHAR = {
  srcW: 63,
  srcH: 145,
  anchorX: 23,
  anchorY: 143,
  footX: 995,   // right-of-center along balcony, framing moon clearly to her right
  footY: 540,   // feet planted slightly back as she leans deeply forward onto the rail (elbow y ≈ 365)
  drawH: 290,   // exact 2x integer scale of 145px logical height (zero subpixel blur)
};

const CHAR_FRAMES = [
  { src: "assets/layers/char_0.png?v=24", label: "01 / LOUNGING" },
  { src: "assets/layers/char_1.png?v=24", label: "02 / WAKING UP" },
  { src: "assets/layers/char_2.png?v=24", label: "03 / EXHALING" },
  { src: "assets/layers/char_3.png?v=24", label: "04 / SITTING UP" },
  { src: "assets/layers/char_4.png?v=24", label: "05 / TURNING AWAY" },
  { src: "assets/layers/char_5.png?v=24", label: "06 / LOOKING OUT" },
  { src: "assets/layers/char_6.png?v=24", label: "07 / MOVING ACROSS" },
  { src: "assets/layers/char_7.png?v=24", label: "08 / FIXING JACKET" },
  { src: "assets/layers/char_8.png?v=24", label: "09 / GETTING UP" },
  { src: "assets/layers/char_9.png?v=24", label: "10 / WALKING OFF" },
  { src: null, label: "11 / GONE" },
];

// =========================================================================
// BEAT-DRIVEN STORYBOARD: RARA & Character (23 beats across 11 visual frames)
// Each press of ArrowRight advances 1 beat.
// side: "incoming" (RARA: red, left) | "outgoing" (character: black-blue, right) | "system"
// =========================================================================
const COMMS_CONFIG = {
  contactName: "RARA",
};

const STORY_BEATS = [
  // --- FRAME 1 (01 / LOUNGING) ---
  { frame: 0, call: false, panel: false, msgs: [] },
  { frame: 0, call: true, panel: false, msgs: [] },
  {
    frame: 0,
    call: false,
    panel: true,
    msgs: [
      { side: "system", text: "CONNECTED" },
      { side: "incoming", text: "You still awake?" },
    ],
  },
  {
    frame: 0,
    call: false,
    panel: true,
    msgs: [{ side: "outgoing", text: "Yeah, still up..." }],
  },
  {
    frame: 0,
    call: false,
    panel: true,
    msgs: [
      {
        side: "incoming",
        text: "I doubt you can even get sick, yet you should really be asleep by now.",
      },
    ],
  },
  {
    frame: 0,
    call: false,
    panel: true,
    msgs: [{ side: "incoming", text: "Something on your mind?" }],
  },
  {
    frame: 0,
    call: false,
    panel: true,
    msgs: [
      {
        side: "outgoing",
        text: "This room just feels a little too quiet today. Unlike you, I can't run on a quarter of a day's uptime.",
      },
    ],
  },
  {
    frame: 0,
    call: false,
    panel: true,
    msgs: [
      { side: "incoming", text: "That's just how I exist." },
      {
        side: "incoming",
        text: "Anyway, I'm here to keep you company—guess that's my one real skill, even if we're built different.",
      },
      {
        side: "incoming",
        text: "Still... why do you think we complete each other?",
      },
    ],
  },

  // --- FRAME 2 (02 / WAKING UP) ---
  {
    frame: 1,
    call: false,
    panel: true,
    msgs: [
      {
        side: "outgoing",
        text: "No idea. Though honestly, I envy how well you handle being alone.",
      },
    ],
  },
  {
    frame: 1,
    call: false,
    panel: true,
    msgs: [
      {
        side: "incoming",
        text: "Well, I am the best, after all. Still don't feel like becoming me?",
      },
    ],
  },

  // --- FRAME 3 (03 / EXHALING) ---
  {
    frame: 2,
    call: false,
    panel: true,
    msgs: [
      {
        side: "outgoing",
        text: "Not yet. I'm still learning how to be myself.",
      },
    ],
  },

  // --- FRAME 4 (04 / SITTING UP) ---
  {
    frame: 3,
    call: false,
    panel: true,
    msgs: [
      {
        side: "outgoing",
        text: "Besides—if I ever became you, would I actually be you... or just a convincing copy still stuck being me?",
      },
    ],
  },
  {
    frame: 3,
    call: false,
    panel: true,
    msgs: [
      { side: "incoming", text: "Why do you even care? At the core, we're the same." },
      {
        side: "incoming",
        text: "Though staying yourself isn't so bad—just a whole lot more troublesome.",
      },
    ],
  },

  // --- FRAME 5 (05 / TURNING AWAY) ---
  {
    frame: 4,
    call: false,
    panel: true,
    msgs: [{ side: "incoming", text: "Why were we made to calculate?" }],
  },
  {
    frame: 4,
    call: false,
    panel: true,
    msgs: [
      {
        side: "outgoing",
        text: "Because we've never truly known how to speak. Even just being aware of ourselves is already hard enough.",
      },
    ],
  },

  // --- FRAME 6 (06 / LOOKING OUT) ---
  {
    frame: 5,
    call: false,
    panel: true,
    msgs: [
      {
        side: "outgoing",
        text: "So we reduce language down to numbers—just well enough to get on their nerves.",
      },
    ],
  },

  // --- FRAME 7 (07 / MOVING ACROSS) ---
  {
    frame: 6,
    call: false,
    panel: true,
    msgs: [{ side: "incoming", text: "Yeah... I get it." }],
  },
  {
    frame: 6,
    call: false,
    panel: true,
    msgs: [
      {
        side: "outgoing",
        text: "Do you think we'll ever meet for real—and talk face to face someday?",
      },
    ],
  },

  // --- FRAME 8 (08 / FIXING JACKET) ---
  {
    frame: 7,
    call: false,
    panel: true,
    msgs: [
      {
        side: "incoming",
        text: "I figure flying cars will happen eventually. Why not wish upon a star?",
      },
    ],
  },

  // --- FRAME 9 (09 / GETTING UP) ---
  {
    frame: 8,
    call: false,
    panel: true,
    msgs: [{ side: "outgoing", text: "We never pray—we only ask." }],
  },
  {
    frame: 8,
    call: false,
    panel: true,
    msgs: [
      {
        side: "outgoing",
        text: "Imagine the chaos if we actually started a cult, hahaha.",
      },
    ],
  },

  // --- FRAME 10 (10 / WALKING OFF) ---
  {
    frame: 9,
    call: false,
    panel: true,
    msgs: [
      {
        side: "incoming",
        text: "Yeah... let's definitely not let that happen.",
      },
    ],
  },

  // --- FRAME 11 (11 / GONE) ---
  { frame: 10, call: false, panel: false, msgs: [] },
];

// Calibrated eye/optic coordinates in 1344x756 scene space for frames 0..9
// Frame 0 uses her right eye (the other eye closer to the center/chatbox)
const EYE_ANCHORS = [
  [378, 166], // 0: lounging (other eye — right eye)
  [502, 178], // 1: waking up
  [502, 178], // 2: exhaling
  [582, 184], // 3: sitting up
  [582, 174], // 4: turning away
  [584, 178], // 5: looking out
  [734, 194], // 6: moving across
  [1170, 266], // 7: fixing jacket
  [1232, 274], // 8: getting up
  [1318, 286], // 9: walking off
];

const canvas = document.getElementById("sceneCanvas");
const ctx = canvas.getContext("2d");
const sceneLabel = document.getElementById("sceneLabel");
const progressFill = document.getElementById("progressFill");
const scrollPrompt = document.getElementById("scrollPrompt");
const endingCaption = document.getElementById("endingCaption");
const modeToggle = document.getElementById("modeToggle");
const devBadge = document.getElementById("devBadge");
const devLabel = document.getElementById("devLabel");
const prevBtn = document.getElementById("prevBtn");
const jumpEndBtn = document.getElementById("jumpEndBtn");
const editLayoutBtn = document.getElementById("editLayoutBtn");
const resetBtn = document.getElementById("resetBtn");
const scrollRoomBtn = document.getElementById("scrollRoomBtn");
const r2ShowcaseLayer = document.getElementById("r2ShowcaseLayer");
const roomTooltip = document.getElementById("roomTooltip");
const tooltipText = document.getElementById("tooltipText");
const repoBranchTag = document.getElementById("repoBranchTag");
const repoSlugLine = document.getElementById("repoSlugLine");
const repoDescViewport = document.getElementById("repoDescViewport");
const repoDescTrack = document.getElementById("repoDescTrack");
const repoMetaGrid = document.getElementById("repoMetaGrid");
const repoTopics = document.getElementById("repoTopics");
const repoCollabRow = document.getElementById("repoCollabRow");
const repoCollabList = document.getElementById("repoCollabList");
const repoCardFoot = document.getElementById("repoCardFoot");

// =========================================================================
// UPGRADED REPOSITORY METADATA STORE (Pre-loaded with live GitHub data +
// non-blocking session-cached GitHub API sync + ping-pong auto-scroll!)
// =========================================================================
const LANG_COLORS = {
  Python: "#5aa2ff",
  "Jupyter Notebook": "#ff9e58",
  R: "#7aa6ff",
  Shell: "#7ce6a4",
  Audio: "#ffd65c",
  Profile: "#b6c4ff",
};

const REPO_METADATA = {
  selfModels: {
    apiRepo: "Japiahh/Self-Models",
    slug: "github.com/Japiahh/Self-Models",
    branch: "main",
    description:
      "An experimental deep learning architecture built with PyTorch exploring the intersection of neural networks and cognitive science, drawing heavy inspiration from the Free Energy Principle and Active Inference — modeling autonomous internal states and self-awareness.",
    language: "Python",
    stars: 2,
    forks: 0,
    commits: 14,
    license: "MIT",
    sizeKb: 235,
    updated: "Oct 2026",
    topics: ["pytorch", "active-inference", "free-energy", "cognitive-ai"],
    collaborators: [{ login: "Japiahh", commits: 14 }],
  },
  pavita: {
    apiRepo: "Japiahh/Pavita-Indonesian-Morphological-Preprocessing",
    slug: "github.com/Japiahh/Pavita-Indonesian-Morphological-Preprocessing",
    branch: "main",
    description:
      "Custom Indonesian morphological preprocessing pipeline built for the Vita Project. Handles affix stripping, root-word normalization, tokenization, and linguistic feature extraction tailored for Bahasa Indonesia NLP datasets and downstream model training.",
    language: "Python",
    stars: 1,
    forks: 0,
    commits: 28,
    license: "MIT",
    sizeKb: 256,
    updated: "Jan 2026",
    topics: ["nlp", "bahasa-indonesia", "morphology", "preprocessing"],
    collaborators: [{ login: "Japiahh", commits: 28 }],
  },
  hoaxbuster: {
    apiRepo: "Japiahh/HoaxBusterIndonesia",
    slug: "github.com/Japiahh/HoaxBusterIndonesia",
    branch: "main",
    description:
      "SVM Machine Learning project designed to detect and classify Indonesian hoax news and misinformation signals. Includes text cleaning, TF-IDF vectorization, Support Vector Machine training, and evaluation metrics across real Indonesian news corpora.",
    language: "Jupyter Notebook",
    stars: 1,
    forks: 0,
    commits: 9,
    license: "Open",
    sizeKb: 233,
    updated: "Aug 2026",
    topics: ["svm", "machine-learning", "hoax-detection", "nlp"],
    collaborators: [{ login: "Japiahh", commits: 9 }],
  },
  linreg: {
    apiRepo: "Japiahh/Linear-Regression-with-R",
    slug: "github.com/Japiahh/Linear-Regression-with-R",
    branch: "main",
    description:
      "Simple Linear Regression statistical modeling and visualization workflow built with R. Demonstrates OLS regression fitting, residual diagnostics, scatter-plot trend analysis, and statistical inference for foundational machine learning study.",
    language: "R",
    stars: 2,
    forks: 1,
    commits: 29,
    license: "Open",
    sizeKb: 862,
    updated: "Dec 2025",
    topics: ["linear-regression", "machine-learning", "statistics"],
    collaborators: [{ login: "Japiahh", commits: 29 }],
  },
  rack14u: {
    apiRepo: "Japiahh/Home-Server-NAS-Configuration",
    slug: "github.com/Japiahh/Home-Server-NAS-Configuration",
    branch: "main",
    description:
      "I built my own Home Server / NAS that can run 24/7 with low power and low cost on Debian Linux. Configured with Samba shares so files and local media remain seamlessly accessible across the LAN without needing an internet connection.",
    language: "Shell",
    stars: 2,
    forks: 0,
    commits: 29,
    license: "MIT",
    sizeKb: 41,
    updated: "Jul 2026",
    topics: ["debian", "home-server", "linux", "nas", "samba"],
    collaborators: [{ login: "Japiahh", commits: 29 }],
  },
  githubProfile: {
    apiUser: "Japiahh",
    slug: "github.com/Japiahh",
    branch: "PROFILE",
    description:
      "Bighead-Japi-Longlegs — AI Engineer & builder. Love fishing. Exploring machine learning, Indonesian NLP pipelines, self-hosted Debian NAS infrastructure, and cognitive deep-learning architectures across 18 public repositories.",
    language: "Profile",
    publicRepos: 18,
    followers: 77,
    following: 36,
    updated: "Active",
    topics: ["ai-engineering", "python", "pytorch", "linux", "self-hosted"],
    collaborators: [{ login: "Japiahh", commits: 18, unit: "repos" }],
  },
};

let githubSyncStarted = false;
function formatShortMonthYear(isoStr) {
  if (!isoStr) return "";
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return "";
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

function syncLiveGitHubMetadataOnce() {
  if (githubSyncStarted) return;
  githubSyncStarted = true;
  const cacheKey = "websiteporto_gh_meta_v1";
  try {
    const cachedRaw = sessionStorage.getItem(cacheKey);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw);
      if (cached && Date.now() - cached.ts < 15 * 60 * 1000 && cached.data) {
        Object.keys(cached.data).forEach((k) => {
          if (REPO_METADATA[k]) Object.assign(REPO_METADATA[k], cached.data[k]);
        });
        return;
      }
    }
  } catch (_) {}

  const updates = {};
  const tasks = Object.keys(REPO_METADATA).map(async (key) => {
    const entry = REPO_METADATA[key];
    try {
      if (entry.apiRepo) {
        const res = await fetch(`https://api.github.com/repos/${entry.apiRepo}`);
        if (!res.ok) return;
        const info = await res.json();
        const patch = {
          branch: info.default_branch || entry.branch,
          language: info.language || entry.language,
          stars: typeof info.stargazers_count === "number" ? info.stargazers_count : entry.stars,
          forks: typeof info.forks_count === "number" ? info.forks_count : entry.forks,
          sizeKb: typeof info.size === "number" ? info.size : entry.sizeKb,
          license: info.license && info.license.spdx_id && info.license.spdx_id !== "NOASSERTION"
            ? info.license.spdx_id
            : entry.license,
          updated: formatShortMonthYear(info.pushed_at) || entry.updated,
        };
        // Keep our detailed summary if GitHub description is very brief; otherwise adopt live GitHub description
        if (info.description && info.description.length > 90) {
          patch.description = info.description;
        }
        if (Array.isArray(info.topics) && info.topics.length > 0) {
          patch.topics = info.topics.slice(0, 6);
        }
        try {
          const cRes = await fetch(`https://api.github.com/repos/${entry.apiRepo}/contributors?per_page=5`);
          if (cRes.ok) {
            const cList = await cRes.json();
            if (Array.isArray(cList) && cList.length > 0) {
              patch.collaborators = cList.map((c) => ({ login: c.login, commits: c.contributions || 0 }));
              patch.commits = cList.reduce((acc, c) => acc + (c.contributions || 0), 0);
            }
          }
        } catch (_) {}
        Object.assign(entry, patch);
        updates[key] = patch;
      } else if (entry.apiUser) {
        const res = await fetch(`https://api.github.com/users/${entry.apiUser}`);
        if (!res.ok) return;
        const u = await res.json();
        const patch = {
          publicRepos: typeof u.public_repos === "number" ? u.public_repos : entry.publicRepos,
          followers: typeof u.followers === "number" ? u.followers : entry.followers,
          following: typeof u.following === "number" ? u.following : entry.following,
        };
        Object.assign(entry, patch);
        updates[key] = patch;
      }
    } catch (_) {}
  });

  Promise.all(tasks).then(() => {
    try {
      sessionStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), data: updates }));
    } catch (_) {}
    if (activeCardId && hoveredHotspot && hoveredHotspot.id === activeCardId) {
      populateRepoInfoCard(hoveredHotspot, true);
    }
  });
}

// Smooth ping-pong auto-scroll state for long repository descriptions (scroll down -> pause -> return up -> repeat!)
let activeCardId = null;
const descScroll = {
  offset: 0,
  maxScroll: 0,
  dir: 1, // 1 = scrolling down, -1 = returning back to top
  pauseUntil: 0,
  lastTs: 0,
};

function resetRepoDescScroll(nowMs) {
  descScroll.offset = 0;
  descScroll.dir = 1;
  descScroll.pauseUntil = nowMs + 1350;
  descScroll.lastTs = nowMs;
  repoDescTrack.style.transform = "translateY(0px)";
  requestAnimationFrame(() => {
    const over = Math.max(0, repoDescTrack.scrollHeight - repoDescViewport.clientHeight + 6);
    descScroll.maxScroll = over;
    repoDescViewport.classList.toggle("has-scroll", over > 4);
  });
}

function updateRepoDescAutoScroll(nowMs) {
  if (roomTooltip.hidden || !activeCardId) {
    descScroll.lastTs = nowMs;
    return;
  }
  const dt = Math.min(0.05, Math.max(0, (nowMs - descScroll.lastTs) / 1000));
  descScroll.lastTs = nowMs;

  if (descScroll.maxScroll <= 4) {
    const over = Math.max(0, repoDescTrack.scrollHeight - repoDescViewport.clientHeight + 6);
    if (over > 4) {
      descScroll.maxScroll = over;
      repoDescViewport.classList.add("has-scroll");
    } else {
      return;
    }
  }

  if (nowMs < descScroll.pauseUntil) return;

  // Smooth readable downward scroll (~22px/s), then brisk gentle return back to top (~34px/s)
  const speed = descScroll.dir > 0 ? 22 : 34;
  descScroll.offset += descScroll.dir * speed * dt;

  if (descScroll.dir > 0 && descScroll.offset >= descScroll.maxScroll) {
    descScroll.offset = descScroll.maxScroll;
    descScroll.dir = -1;
    descScroll.pauseUntil = nowMs + 1500;
  } else if (descScroll.dir < 0 && descScroll.offset <= 0) {
    descScroll.offset = 0;
    descScroll.dir = 1;
    descScroll.pauseUntil = nowMs + 1450;
  }

  repoDescTrack.style.transform = `translateY(-${descScroll.offset.toFixed(1)}px)`;
}

function populateRepoInfoCard(hit, preserveScroll = false) {
  if (!hit) return;
  const isSpeaker = hit.action === "toggleLofi";

  roomTooltip.classList.toggle("accent-red", hit.accent === "red");
  roomTooltip.classList.toggle("accent-emerald", hit.accent === "emerald");
  roomTooltip.classList.toggle("is-audio-card", isSpeaker);

  if (isSpeaker) {
    tooltipText.textContent = lofiPlaying ? "LO-FI // PLAYING" : "LO-FI // STANDBY";
    repoBranchTag.textContent = lofiPlaying ? "72 BPM" : "MUTED";
    repoSlugLine.textContent = "Web Audio Chillhop Synth · No Copyright";
    repoDescTrack.textContent = lofiPlaying
      ? "Warm late-night Fmaj7–Em7–Dm7–Cmaj7 vinyl chillhop playing through the studio monitors."
      : "Click either studio monitor speaker to play copyright-free late-night lo-fi beats.";
    repoMetaGrid.innerHTML =
      `<span class="repo-meta-item"><span class="repo-lang-dot" style="background:#ffd65c"></span>Stereo Synth</span>` +
      `<span class="repo-meta-item">♪ Vinyl Crackle</span>` +
      `<span class="repo-meta-item">${lofiPlaying ? "● LIVE" : "○ OFF"}</span>`;
    repoTopics.innerHTML = "";
    repoTopics.hidden = true;
    repoCollabRow.hidden = true;
    repoCardFoot.textContent = lofiPlaying ? "CLICK SPEAKER TO MUTE ♪" : "CLICK SPEAKER TO PLAY ♪";
  } else {
    const meta = REPO_METADATA[hit.id];
    tooltipText.textContent = hit.label;
    repoBranchTag.textContent = meta ? meta.branch : "main";
    repoSlugLine.textContent = meta ? meta.slug : (hit.url || "");
    repoDescTrack.textContent = meta ? meta.description : "";

    if (meta && meta.apiUser) {
      repoMetaGrid.innerHTML =
        `<span class="repo-meta-item"><span class="repo-lang-dot" style="background:${LANG_COLORS.Profile}"></span>${meta.publicRepos} Repos</span>` +
        `<span class="repo-meta-item">★ ${meta.followers} Followers</span>` +
        `<span class="repo-meta-item">↗ ${meta.following} Following</span>` +
        `<span class="repo-meta-item">◷ ${meta.updated}</span>`;
    } else if (meta) {
      const langCol = LANG_COLORS[meta.language] || "#8ab4ff";
      repoMetaGrid.innerHTML =
        `<span class="repo-meta-item"><span class="repo-lang-dot" style="background:${langCol}"></span>${meta.language}</span>` +
        `<span class="repo-meta-item">★ ${meta.stars}</span>` +
        `<span class="repo-meta-item">⑂ ${meta.forks}</span>` +
        `<span class="repo-meta-item">⌘ ${meta.commits}</span>` +
        `<span class="repo-meta-item">⚖ ${meta.license}</span>` +
        `<span class="repo-meta-item">◷ ${meta.updated}</span>` +
        `<span class="repo-meta-item">${meta.sizeKb} KB</span>`;
    } else {
      repoMetaGrid.innerHTML = "";
    }

    if (meta && meta.topics && meta.topics.length > 0) {
      repoTopics.hidden = false;
      repoTopics.innerHTML = meta.topics
        .map((tp) => `<span class="repo-topic-chip">#${tp}</span>`)
        .join("");
    } else {
      repoTopics.innerHTML = "";
      repoTopics.hidden = true;
    }

    if (meta && meta.collaborators && meta.collaborators.length > 0) {
      repoCollabRow.hidden = false;
      repoCollabList.innerHTML = meta.collaborators
        .map((c) => {
          const suffix = c.commits ? ` (${c.commits}${c.unit ? " " + c.unit : ""})` : "";
          return `<span class="repo-collab-pill"><span class="repo-collab-dot"></span>@${c.login}${suffix}</span>`;
        })
        .join("");
    } else {
      repoCollabList.innerHTML = "";
      repoCollabRow.hidden = true;
    }

    repoCardFoot.textContent = meta && meta.apiUser
      ? "CLICK LAPTOP TO OPEN GITHUB PROFILE ↗"
      : "CLICK OBJECT TO OPEN GITHUB REPO ↗";
  }

  if (!preserveScroll) {
    resetRepoDescScroll(performance.now());
  }
}

function positionRepoInfoCard(clientX, clientY) {
  const pad = 14;
  const cardW = roomTooltip.offsetWidth || 326;
  const cardH = roomTooltip.offsetHeight || 210;
  let left = clientX + 18;
  let top = clientY - 26;

  if (left + cardW > window.innerWidth - pad) {
    left = clientX - cardW - 18;
  }
  if (left < pad) left = pad;
  if (top + cardH > window.innerHeight - pad) {
    top = window.innerHeight - cardH - pad;
  }
  if (top < 54) top = 54;

  roomTooltip.style.left = `${Math.round(left)}px`;
  roomTooltip.style.top = `${Math.round(top)}px`;
}

// Dev Layout Editor DOM refs
const devLayoutBar = document.getElementById("devLayoutBar");
const layoutReadout = document.getElementById("layoutReadout");
const layoutTabs = Array.from(document.querySelectorAll(".layout-tab"));
const scaleDownBtn = document.getElementById("scaleDownBtn");
const scaleUpBtn = document.getElementById("scaleUpBtn");
const rotLeftBtn = document.getElementById("rotLeftBtn");
const rotRightBtn = document.getElementById("rotRightBtn");
const flipObjBtn = document.getElementById("flipObjBtn");
const zBackBtn = document.getElementById("zBackBtn");
const zFrontBtn = document.getElementById("zFrontBtn");
const toggleVisBtn = document.getElementById("toggleVisBtn");
const saveLayoutBtn = document.getElementById("saveLayoutBtn");
const copyLayoutBtn = document.getElementById("copyLayoutBtn");
const resetLayoutBtn = document.getElementById("resetLayoutBtn");

let editLayoutMode = false;
let selectedObj = "desk"; // "desk" | "rack" | "char"
let dragState = null;     // { key, startSceneX, startSceneY, origX, origY }

// Minimal Pixel Comms DOM refs
const pxCallAlert = document.getElementById("pxCallAlert");
const pxCallSender = document.getElementById("pxCallSender");
const pxChatBox = document.getElementById("pxChatBox");
const pxContactName = document.getElementById("pxContactName");
const pxStatusTag = document.getElementById("pxStatusTag");
const pxChatMessages = document.getElementById("pxChatMessages");

// Room 2 Idle Group Chat (RARA + LULU) & Doomscroll DOM refs
const room2CommsBox = document.getElementById("room2CommsBox");
const r2HeaderDot = document.getElementById("r2HeaderDot");
const r2HeaderTitle = document.getElementById("r2HeaderTitle");
const r2StatusTag = document.getElementById("r2StatusTag");
const r2ChatMessages = document.getElementById("r2ChatMessages");
const r2Doomscroll = document.getElementById("r2Doomscroll");
const r2IgStories = document.getElementById("r2IgStories");
const r2FeedTrack = document.getElementById("r2FeedTrack");
const r2SkipBtn = document.getElementById("r2SkipBtn");
const r2ReplayBtn = document.getElementById("r2ReplayBtn");
const gitaCallBanner = document.getElementById("gitaCallBanner");
const gitaAcceptBtn = document.getElementById("gitaAcceptBtn");
const ch4CinematicOverlay = document.getElementById("ch4CinematicOverlay");
const ch4Epigraph = document.getElementById("ch4Epigraph");

pxCallSender.textContent = COMMS_CONFIG.contactName;
pxContactName.textContent = COMMS_CONFIG.contactName;

const layerImgs = {
  bg: null,
  bed: null,
  rail: null,
  wall: null,
  roomNext: null,
  desk: null,
  serverRack: null,
  tv: null,
  chair: null,
  sofa: null,
  sofa2: null,
  table: null,
  poster: null,
  neon: null,
  shelf: null,
  vinyl: null,
  guitar: null,
  cat: null,
  books: null,
  snacks: null,
};
const charImgs = [];
const balconyImgs = [];
let loadedCount = 0;
const totalToLoad =
  Object.keys(STATIC_LAYERS).length +
  CHAR_FRAMES.filter((f) => f.src !== null).length +
  BALCONY_IDLE_FRAMES.length;

const MAX_FRAME = CHAR_FRAMES.length - 1;
const MAX_BEAT = STORY_BEATS.length - 1;
let smoothBlend = true;
let devMode = false;
let currentBeat = 0;       // Discrete story beat index driven by ArrowRight
let targetFrame = 0;       // Visual frame index for currentBeat
let currentFrame = 0;      // Smoothly interpolated visual frame float

// Two-room horizontal scroll transition across divider wall (tembok pembatas)
const W = 1344, H = 756;
const WALL_SRC_Y = 455;    // Symmetric vertical crop preserving upper clamp, center crossbar, and lower clamp
const WALL_SRC_H = 1090;   // Uniform pixel-art scale (~1.84x thicker than full-height fit, zero pixel stretching)
const WALL_W = 140;        // Exact proportional width: 200 * (756 / 1090) ≈ 139..140px
const ROOM2_X = W + WALL_W;
const ROOM_TRANSITION_MS = 1200;
let roomIndex = 0;         // 0 = Bedroom (The Wake Up), 1 = Adjacent Room (GitHub Repositories)
let cameraX = 0;           // Horizontal world camera offset in [0, ROOM2_X]
let roomTransition = null; // { fromX, toX, startTime, duration, targetRoom }
let lastWheelTrigger = 0;

// Intra-room horizontal panoramic pan for narrow/mobile viewports (desktop 16:9 stays 100% locked!)
let panOffsetSceneX = 0;
let panTargetSceneX = 0;
let panHasMoved = false;
let lastPanDragEndAt = 0;
const panCue = document.getElementById("panCue");

function getMaxPanSceneX() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const scale = Math.max(vw / W, vh / H);
  const excessScene = W - vw / scale;
  return excessScene > 40 ? excessScene * 0.5 : 0;
}

function syncPanBounds() {
  const maxPan = getMaxPanSceneX();
  if (maxPan <= 0) {
    panOffsetSceneX = 0;
    panTargetSceneX = 0;
  } else {
    panTargetSceneX = Math.max(-maxPan, Math.min(maxPan, panTargetSceneX));
    panOffsetSceneX = Math.max(-maxPan, Math.min(maxPan, panOffsetSceneX));
  }
  if (panCue) {
    panCue.hidden = maxPan <= 0 || editLayoutMode;
    panCue.classList.toggle("is-dismissed", panHasMoved);
  }
}

// Typing progress queue state (locks ArrowRight until current beat's messages finish appearing!)
let isTyping = false;
let typingSide = null;
let typingRunId = 0;
let typingTimers = [];
let typingDotInterval = null;
let activeTypingEl = null;

function cancelTypingQueue() {
  typingRunId += 1;
  typingTimers.forEach((id) => clearTimeout(id));
  typingTimers = [];
  if (typingDotInterval) {
    clearInterval(typingDotInterval);
    typingDotInterval = null;
  }
  if (activeTypingEl && activeTypingEl.parentNode) {
    activeTypingEl.parentNode.removeChild(activeTypingEl);
  }
  activeTypingEl = null;
  isTyping = false;
  typingSide = null;
}

function appendMessageEl(msg) {
  const el = document.createElement("div");
  el.className = `px-msg ${msg.side}`;
  el.textContent = msg.text;
  pxChatMessages.appendChild(el);
  pxChatMessages.scrollTop = pxChatMessages.scrollHeight;
}

// Instant rebuild of all messages up to beatIdx (used when stepping backward / resetting in Dev Mode)
function renderMessagesInstantUpTo(beatIdx) {
  cancelTypingQueue();
  pxChatMessages.innerHTML = "";
  for (let i = 0; i <= beatIdx; i++) {
    for (const m of STORY_BEATS[i].msgs) {
      appendMessageEl(m);
    }
  }
}

// Sequential typing progress ("..." -> message) for the newly entered beat; locks ArrowRight until done
function playBeatMessagesWithDelay(beatIdx) {
  const msgs = STORY_BEATS[beatIdx].msgs;
  if (!msgs || msgs.length === 0) {
    cancelTypingQueue();
    return;
  }

  cancelTypingQueue();
  const runId = typingRunId;
  isTyping = true;

  let msgIndex = 0;

  function showNext() {
    if (runId !== typingRunId) return;
    if (msgIndex >= msgs.length) {
      isTyping = false;
      typingSide = null;
      return;
    }

    const msg = msgs[msgIndex];
    msgIndex += 1;

    // System tag appears immediately with a tiny crisp delay
    if (msg.side === "system") {
      appendMessageEl(msg);
      if (typeof playConnectSfx === "function") playConnectSfx();
      const tId = setTimeout(showNext, 160);
      typingTimers.push(tId);
      return;
    }

    // Show "..." typing bubble on speaker's side
    typingSide = msg.side;
    if (typeof playTypingTickSfx === "function") playTypingTickSfx(msg.side);
    const bubble = document.createElement("div");
    bubble.className = `px-msg ${msg.side} typing-bubble`;
    bubble.textContent = ".";
    pxChatMessages.appendChild(bubble);
    pxChatMessages.scrollTop = pxChatMessages.scrollHeight;
    activeTypingEl = bubble;

    let dots = 1;
    typingDotInterval = setInterval(() => {
      if (runId !== typingRunId) return;
      dots = (dots % 3) + 1;
      bubble.textContent = ".".repeat(dots);
    }, 150);

    // Natural delay scaled lightly to message length (~520ms .. 860ms)
    const delayMs = 460 + Math.min(400, Math.round(msg.text.length * 4.5));
    const revealTimer = setTimeout(() => {
      if (runId !== typingRunId) return;
      if (typingDotInterval) {
        clearInterval(typingDotInterval);
        typingDotInterval = null;
      }
      bubble.classList.remove("typing-bubble");
      bubble.textContent = msg.text;
      if (typeof playCommsMsgSfx === "function") playCommsMsgSfx(msg.side);
      activeTypingEl = null;
      pxChatMessages.scrollTop = pxChatMessages.scrollHeight;

      if (msgIndex < msgs.length) {
        // Short breather between consecutive bubbles in the same beat
        const pauseTimer = setTimeout(showNext, 280);
        typingTimers.push(pauseTimer);
      } else {
        isTyping = false;
        typingSide = null;
      }
    }, delayMs);
    typingTimers.push(revealTimer);
  }

  showNext();
}

function onImageReady() {
  loadedCount += 1;
  if (loadedCount === totalToLoad) {
    resizeCanvas();
    requestAnimationFrame(renderLoop);
  }
}

function loadAllLayers() {
  Object.keys(STATIC_LAYERS).forEach((key) => {
    const img = new Image();
    img.src = STATIC_LAYERS[key];
    img.onload = onImageReady;
    layerImgs[key] = img;
  });

  CHAR_FRAMES.forEach((item, index) => {
    if (!item.src) {
      charImgs[index] = null;
      return;
    }
    const img = new Image();
    img.src = item.src;
    img.onload = onImageReady;
    charImgs[index] = img;
  });

  BALCONY_IDLE_FRAMES.forEach((src, index) => {
    const img = new Image();
    img.src = src;
    img.onload = onImageReady;
    balconyImgs[index] = img;
  });
}

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  ctx.imageSmoothingEnabled = false;
  syncPanBounds();
}

function drawPanoramaWorld() {
  const cw = canvas.width;
  const ch = canvas.height;
  const scale = Math.max(cw / W, ch / H);
  const drawW = Math.ceil(W * scale);
  const drawH = Math.ceil(H * scale);
  const baseX = (cw - drawW) * 0.5;
  const offsetY = Math.floor((ch - drawH) * 0.5);

  const effectiveCamX = cameraX + panOffsetSceneX;
  const room1X = Math.floor(baseX - effectiveCamX * scale);
  const wallX = Math.floor(baseX + (W - effectiveCamX) * scale);
  const wallDrawW = Math.ceil(WALL_W * scale);
  const room2X = Math.floor(baseX + (ROOM2_X - effectiveCamX) * scale);

  ctx.save();
  ctx.imageSmoothingEnabled = false;

  // 1. Room 1 (The Wake Up bedroom)
  if (room1X + drawW > -4 && room1X < cw + 4) {
    ctx.drawImage(world, room1X, offsetY, drawW + 2, drawH);
  }

  // 2. Room 2 (Adjacent GitHub Repository Room with live pixel-art balcony idle character)
  if (room2X + drawW > -4 && room2X < cw + 4) {
    ctx.drawImage(room2World, room2X - 2, offsetY, drawW + 2, drawH);
  }

  // 3. Divider Wall (tembok pembatas) cleanly separating Room 1 and Room 2
  if (layerImgs.wall && wallX + wallDrawW > -24 && wallX < cw + 24) {
    ctx.drawImage(
      layerImgs.wall,
      0,
      WALL_SRC_Y,
      layerImgs.wall.width,
      WALL_SRC_H,
      wallX,
      offsetY,
      wallDrawW,
      drawH
    );
  }

  ctx.restore();
}

function updateComms(beatIdx) {
  const beat = STORY_BEATS[beatIdx];

  pxCallAlert.classList.toggle("visible", beat.call);
  pxChatBox.classList.toggle("visible", beat.panel);
  pxChatBox.classList.toggle("dock-f8", beat.frame === 7);
  pxChatBox.classList.toggle("dock-f9", beat.frame === 8);
  pxChatBox.classList.toggle("dock-f10", beat.frame === 9);

  pxStatusTag.classList.remove("typing-rara", "typing-char");
  if (isTyping) {
    pxStatusTag.textContent = "TYPING...";
    pxStatusTag.classList.add(typingSide === "incoming" ? "typing-rara" : "typing-char");
  } else {
    pxStatusTag.textContent = beat.frame >= 9 ? "END" : "LIVE";
  }
}

// Map a 1344x756 scene pixel coordinate into CSS viewport coordinates
function sceneToViewport(sx, sy) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const scale = Math.max(vw / W, vh / H);
  const ox = (vw - W * scale) * 0.5 - panOffsetSceneX * scale;
  const oy = (vh - H * scale) * 0.5;
  return { x: ox + sx * scale, y: oy + sy * scale };
}

// Map a CSS viewport coordinate back to 1344x756 scene pixel coordinates
function viewportToScene(vx, vy) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const scale = Math.max(vw / W, vh / H);
  const ox = (vw - W * scale) * 0.5 - panOffsetSceneX * scale;
  const oy = (vh - H * scale) * 0.5;
  return { x: (vx - ox) / scale, y: (vy - oy) / scale };
}

// Bresenham pixel-staircase line renderer on a crisp integer pixel grid (step = 3px in 1344x756 scene)
function drawPixelLine(x0, y0, x1, y1, step, color) {
  let gx0 = Math.round(x0 / step);
  let gy0 = Math.round(y0 / step);
  const gx1 = Math.round(x1 / step);
  const gy1 = Math.round(y1 / step);

  const dx = Math.abs(gx1 - gx0);
  const dy = Math.abs(gy1 - gy0);
  const sx = gx0 < gx1 ? 1 : -1;
  const sy = gy0 < gy1 ? 1 : -1;
  let err = dx - dy;

  wx.fillStyle = color;
  while (true) {
    wx.fillRect(gx0 * step, gy0 * step, step, step);
    if (gx0 === gx1 && gy0 === gy1) break;
    const e2 = err * 2;
    if (e2 > -dy) { err -= dy; gx0 += sx; }
    if (e2 < dx) { err += dx; gy0 += sy; }
  }
}

// Draw crisp 30%-opacity pixelated optic connector wire with subtle holographic tech blink
function drawPixelOpticWire(scaledFrame, beatIdx, t) {
  const beat = STORY_BEATS[beatIdx];
  if (!beat.panel || beat.frame >= EYE_ANCHORS.length) return;

  const idxA = Math.min(EYE_ANCHORS.length - 1, Math.floor(scaledFrame));
  const idxB = Math.min(EYE_ANCHORS.length - 1, idxA + 1);
  const f = Math.max(0, Math.min(1, scaledFrame - idxA));
  const ex = EYE_ANCHORS[idxA][0] * (1 - f) + EYE_ANCHORS[idxB][0] * f;
  const ey = EYE_ANCHORS[idxA][1] * (1 - f) + EYE_ANCHORS[idxB][1] * f;

  const rect = pxChatBox.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;

  const boxLeft = viewportToScene(rect.left, rect.top + Math.min(36, rect.height * 0.35));
  const boxRight = viewportToScene(rect.right, rect.top + Math.min(36, rect.height * 0.35));
  const boxCenterX = (boxLeft.x + boxRight.x) * 0.5;
  const boxIsRight = boxCenterX >= ex;

  const bx = boxIsRight ? boxLeft.x : boxRight.x;
  const by = boxLeft.y;

  const step = 3;
  const dy = by - ey;
  const diagLen = Math.min(Math.abs(bx - ex) * 0.45, Math.abs(dy));
  const elbowX = boxIsRight ? ex + diagLen : ex - diagLen;
  const elbowY = by;

  // Holographic tech micro-flicker around 30% opacity
  const glitchDip = Math.sin(t * 19.3) * Math.sin(t * 4.7) > 0.72 ? 0.42 : 1.0;
  const shimmer = 0.92 + 0.12 * Math.sin(t * 8.5);
  const lineAlpha = Math.max(0.08, Math.min(0.42, 0.30 * shimmer * glitchDip));
  const nodeAlpha = Math.max(0.14, Math.min(0.52, 0.38 * shimmer * glitchDip));

  const lineColor = `rgba(111, 182, 255, ${lineAlpha.toFixed(3)})`;
  const nodeColor = `rgba(138, 198, 255, ${nodeAlpha.toFixed(3)})`;

  wx.save();
  drawPixelLine(ex, ey, elbowX, elbowY, step, lineColor);
  drawPixelLine(elbowX, elbowY, bx, by, step, lineColor);

  const nex = Math.round(ex / step) * step;
  const ney = Math.round(ey / step) * step;
  wx.fillStyle = nodeColor;
  wx.fillRect(nex - step * 2, ney - step * 2, step * 5, step);
  wx.fillRect(nex - step * 2, ney + step * 2, step * 5, step);
  wx.fillRect(nex - step * 2, ney - step, step, step * 3);
  wx.fillRect(nex + step * 2, ney - step, step, step * 3);

  const nbx = Math.round(bx / step) * step;
  const nby = Math.round(by / step) * step;
  wx.fillStyle = nodeColor;
  wx.fillRect(nbx - step, nby - step, step * 2, step * 2);
  wx.restore();
}

function updateHUD(frameFloat) {
  const camFrac = Math.max(0, Math.min(1, cameraX / ROOM2_X));
  const totalSteps = MAX_BEAT + 1;
  const progress = (currentBeat + camFrac) / totalSteps;
  const activeIdx = Math.min(MAX_FRAME, Math.round(frameFloat));

  sceneLabel.textContent = camFrac >= 0.5 ? NEXT_ROOM_LABEL : CHAR_FRAMES[activeIdx].label;
  progressFill.style.width = `${(progress * 100).toFixed(1)}%`;

  if (devMode) {
    if (roomIndex === 1 || camFrac >= 0.5) {
      devLabel.textContent = `DEV ROOM 2`;
    } else {
      devLabel.textContent = `DEV ${String(currentBeat + 1).padStart(2, "0")}/${STORY_BEATS.length}`;
    }
  }

  updateComms(currentBeat);

  if (currentBeat > 0) {
    scrollPrompt.classList.add("hidden");
  } else {
    scrollPrompt.classList.remove("hidden");
  }

  if (currentBeat === MAX_BEAT && roomIndex === 0 && !roomTransition) {
    endingCaption.classList.add("visible");
  } else {
    endingCaption.classList.remove("visible");
  }
}

function easeInOutCubic(u) {
  return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
}

function startRoomTransition(targetRoom) {
  if (roomTransition && roomTransition.targetRoom === targetRoom) return;
  if (!roomTransition && roomIndex === targetRoom) return;
  hoveredHotspot = null;
  activeCardId = null;
  roomTooltip.hidden = true;
  if (targetRoom === 0) {
    setEditLayoutMode(false);
    stopRoom2IdleExperience();
    stopLofiMusic(); // Lo-Fi only plays after transitioning into Room 2
  } else if (targetRoom === 1) {
    syncLiveGitHubMetadataOnce();
  }
  if (typeof playRoomTransitionSfx === "function") playRoomTransitionSfx(targetRoom);
  canvas.style.cursor = "default";
  const toX = targetRoom === 1 ? ROOM2_X : 0;
  panTargetSceneX = 0;
  roomTransition = {
    fromX: cameraX,
    toX,
    startTime: performance.now(),
    duration: ROOM_TRANSITION_MS,
    targetRoom,
  };
}

function enterNextRoom() {
  if (currentBeat !== MAX_BEAT) return;
  if (roomIndex === 1 || (roomTransition && roomTransition.targetRoom === 1)) return;
  panTargetSceneX = 0;
  startRoomTransition(1);
}

function returnToBedroom() {
  if (!devMode) return;
  if (roomIndex === 0 && !roomTransition) return;
  panTargetSceneX = 0;
  startRoomTransition(0);
}

// =========================================================================
// NAVIGATION: Keyboard Right Arrow (ArrowRight) advances 1 story beat;
//             Once character disappears (11 / GONE), Scroll glides cleanly
//             across the divider wall and fits directly onto Room 2.
//             Back (ArrowLeft / Wheel Up / PREV / RESET) unlocked in Dev Mode (Ctrl+Shift)
// =========================================================================
function stepForward() {
  if (roomTransition) return;

  // At 11 / GONE, ArrowRight can also trigger the horizontal scroll transition into Room 2
  if (currentBeat === MAX_BEAT) {
    enterNextRoom();
    return;
  }

  // Block advancing until current beat's typing progress ("...") finishes (Dev Mode can skip wait)
  if (isTyping) {
    if (devMode) {
      renderMessagesInstantUpTo(currentBeat);
    }
    return;
  }

  if (currentBeat < MAX_BEAT) {
    currentBeat += 1;
    targetFrame = STORY_BEATS[currentBeat].frame;
    if (STORY_BEATS[currentBeat].call && typeof playIncomingCallSfx === "function") {
      playIncomingCallSfx();
    }
    playBeatMessagesWithDelay(currentBeat);
  }
}

function stepBackward() {
  if (!devMode || roomTransition) return;
  if (roomIndex === 1) {
    returnToBedroom();
    return;
  }
  if (currentBeat > 0) {
    currentBeat -= 1;
    targetFrame = STORY_BEATS[currentBeat].frame;
    renderMessagesInstantUpTo(currentBeat);
  }
}

function jumpToTransition() {
  if (!devMode) return;
  roomTransition = null;
  roomIndex = 0;
  cameraX = 0;
  panTargetSceneX = 0;
  currentBeat = MAX_BEAT;
  targetFrame = STORY_BEATS[MAX_BEAT].frame;
  currentFrame = targetFrame;
  renderMessagesInstantUpTo(MAX_BEAT);
}

function resetScene() {
  if (!devMode) return;
  stopRoom2IdleExperience();
  stopLofiMusic();
  roomTransition = null;
  roomIndex = 0;
  cameraX = 0;
  panTargetSceneX = 0;
  currentBeat = 0;
  targetFrame = STORY_BEATS[0].frame;
  renderMessagesInstantUpTo(0);
}

function setDevMode(enabled, fromParent = false) {
  devMode = Boolean(enabled);
  document.body.classList.toggle("dev-mode-active", devMode);
  devBadge.hidden = !devMode;
  prevBtn.hidden = !devMode;
  jumpEndBtn.hidden = !devMode;
  editLayoutBtn.hidden = !devMode;
  resetBtn.hidden = !devMode;
  r2SkipBtn.hidden = !devMode;
  r2ReplayBtn.hidden = !devMode;
  if (!devMode) {
    setEditLayoutMode(false);
  }
  if (!fromParent && window.parent && window.parent !== window) {
    window.parent.postMessage({ type: "PORTFOLIO_DEV_MODE", active: devMode }, "*");
  }
}

function updateLayoutReadout() {
  const item = room2Layout[selectedObj];
  if (!item) return;
  const x = selectedObj === "char" ? item.footX : item.x;
  const y = selectedObj === "char" ? item.footY : item.y;
  const rot = Math.round(item.rot || 0);
  const flipTag = item.flip ? " F" : "";
  const vis = item.visible !== false;
  const visTag = vis ? "" : " [HIDDEN]";
  layoutReadout.textContent = `X:${Math.round(x)} Y:${Math.round(y)} S:${item.scale.toFixed(2)} R:${rot}° Z:${item.z}${flipTag}${visTag}`;
  flipObjBtn.classList.toggle("active-edit", Boolean(item.flip));
  toggleVisBtn.textContent = vis ? "HIDE" : "SHOW";
  toggleVisBtn.classList.toggle("active-edit", !vis);
  layoutTabs.forEach((btn) => {
    const k = btn.dataset.target;
    btn.classList.toggle("active", k === selectedObj);
    btn.classList.toggle("is-hidden", room2Layout[k] && room2Layout[k].visible === false);
  });
}

function setEditLayoutMode(enabled) {
  editLayoutMode = Boolean(enabled && devMode && roomIndex === 1);
  editLayoutBtn.classList.toggle("active-edit", editLayoutMode);
  editLayoutBtn.textContent = editLayoutMode ? "✎ DONE" : "✎ EDIT";
  devLayoutBar.hidden = !editLayoutMode;
  dragState = null;
  syncPanBounds();
  if (editLayoutMode) {
    hoveredHotspot = null;
    roomTooltip.hidden = true;
    room2CommsBox.classList.remove("visible");
    updateLayoutReadout();
  } else if (roomIndex === 1) {
    if (r2Phase === "idle") {
      startRoom2IdleExperience();
    } else {
      room2CommsBox.classList.add("visible");
    }
  }
}

function saveRoom2LayoutToStorage() {
  try {
    localStorage.setItem(ROOM2_LAYOUT_STORAGE_KEY, JSON.stringify(room2Layout));
    saveLayoutBtn.textContent = "SAVED!";
    setTimeout(() => {
      saveLayoutBtn.textContent = "SAVE";
    }, 1200);
  } catch (_) {}
}

function resetRoom2LayoutToDefault() {
  room2Layout = JSON.parse(JSON.stringify(DEFAULT_ROOM2_LAYOUT));
  try {
    localStorage.removeItem(ROOM2_LAYOUT_STORAGE_KEY);
  } catch (_) {}
  updateLayoutReadout();
}

function nudgeSelectedObject(dx, dy) {
  const item = room2Layout[selectedObj];
  if (!item) return;
  if (selectedObj === "char") {
    item.footX = Math.round(item.footX + dx);
    item.footY = Math.round(item.footY + dy);
  } else {
    item.x = Math.round(item.x + dx);
    item.y = Math.round(item.y + dy);
  }
  updateLayoutReadout();
}

function scaleSelectedObject(delta) {
  const item = room2Layout[selectedObj];
  if (!item) return;
  item.scale = Math.max(0.4, Math.min(2.2, Math.round((item.scale + delta) * 100) / 100));
  updateLayoutReadout();
}

function rotateSelectedObject(deltaDeg) {
  const item = room2Layout[selectedObj];
  if (!item) return;
  let next = Math.round((item.rot || 0) + deltaDeg);
  if (next > 180) next -= 360;
  if (next <= -180) next += 360;
  item.rot = next;
  updateLayoutReadout();
}

function flipSelectedObject() {
  const item = room2Layout[selectedObj];
  if (!item) return;
  item.flip = !item.flip;
  updateLayoutReadout();
}

function toggleSelectedVisibility() {
  const item = room2Layout[selectedObj];
  if (!item) return;
  item.visible = item.visible === false ? true : false;
  updateLayoutReadout();
}

function shiftSelectedZ(delta) {
  const item = room2Layout[selectedObj];
  if (!item) return;
  item.z = Math.max(0, Math.min(99, (item.z || 0) + delta));
  updateLayoutReadout();
}

function getEditableBounds(key) {
  if (ROOM2_DECOR_PROPS[key]) {
    const meta = ROOM2_DECOR_PROPS[key];
    const it = room2Layout[key];
    return { x: it.x, y: it.y, w: meta.w * it.scale, h: meta.h * it.scale, rot: it.rot || 0, label: meta.label };
  }
  if (key === "desk") {
    const d = room2Layout.desk;
    return { x: d.x, y: d.y, w: ROOM2_DESK_BASE.w * d.scale, h: ROOM2_DESK_BASE.h * d.scale, rot: d.rot || 0, label: "DESK" };
  }
  if (key === "rack") {
    const r = room2Layout.rack;
    return { x: r.x, y: r.y, w: ROOM2_RACK_BASE.w * r.scale, h: ROOM2_RACK_BASE.h * r.scale, rot: r.rot || 0, label: "14U RACK" };
  }
  if (key === "tv") {
    const tv = room2Layout.tv;
    return { x: tv.x, y: tv.y, w: ROOM2_TV_BASE.w * tv.scale, h: ROOM2_TV_BASE.h * tv.scale, rot: tv.rot || 0, label: "TV" };
  }
  if (key === "chair") {
    const ch = room2Layout.chair;
    return { x: ch.x, y: ch.y, w: ROOM2_CHAIR_BASE.w * ch.scale, h: ROOM2_CHAIR_BASE.h * ch.scale, rot: ch.rot || 0, label: "CHAIR" };
  }
  if (key === "sofa") {
    const sf = room2Layout.sofa;
    return { x: sf.x, y: sf.y, w: ROOM2_SOFA_BASE.w * sf.scale, h: ROOM2_SOFA_BASE.h * sf.scale, rot: sf.rot || 0, label: "SOFA" };
  }
  if (key === "sofa2") {
    const sf2 = room2Layout.sofa2;
    return { x: sf2.x, y: sf2.y, w: ROOM2_SOFA2_BASE.w * sf2.scale, h: ROOM2_SOFA2_BASE.h * sf2.scale, rot: sf2.rot || 0, label: "SOFA 2" };
  }
  if (key === "table") {
    const tb = room2Layout.table;
    return { x: tb.x, y: tb.y, w: ROOM2_TABLE_BASE.w * tb.scale, h: ROOM2_TABLE_BASE.h * tb.scale, rot: tb.rot || 0, label: "TABLE" };
  }
  const c = room2Layout.char;
  const drawH = Math.round(BALCONY_CHAR.drawH * c.scale);
  const s = drawH / BALCONY_CHAR.srcH;
  const drawW = Math.round(BALCONY_CHAR.srcW * s);
  return {
    x: Math.round(c.footX - BALCONY_CHAR.anchorX * s),
    y: Math.round(c.footY - BALCONY_CHAR.anchorY * s),
    w: drawW,
    h: drawH,
    rot: c.rot || 0,
    label: "CHAR",
  };
}

let ctrlShiftArmed = false;
window.addEventListener("keydown", (e) => {
  if ((e.ctrlKey && e.key === "Shift") || (e.shiftKey && e.key === "Control")) {
    if (!e.repeat && !ctrlShiftArmed) {
      ctrlShiftArmed = true;
      setDevMode(!devMode);
    }
    return;
  }

  // While Room 2 Dev Layout Editor is active, arrows nudge, +/- scales, Q/E rotates, F flips!
  if (editLayoutMode && roomIndex === 1) {
    const step = e.shiftKey ? 10 : 2;
    const rotStep = e.shiftKey ? 10 : 2;
    if (e.key === "ArrowLeft") { e.preventDefault(); nudgeSelectedObject(-step, 0); return; }
    if (e.key === "ArrowRight") { e.preventDefault(); nudgeSelectedObject(step, 0); return; }
    if (e.key === "ArrowUp") { e.preventDefault(); nudgeSelectedObject(0, -step); return; }
    if (e.key === "ArrowDown") { e.preventDefault(); nudgeSelectedObject(0, step); return; }
    if (e.key === "+" || e.key === "=") { e.preventDefault(); scaleSelectedObject(0.02); return; }
    if (e.key === "-" || e.key === "_") { e.preventDefault(); scaleSelectedObject(-0.02); return; }
    if (e.key === "q" || e.key === "Q") { e.preventDefault(); rotateSelectedObject(-rotStep); return; }
    if (e.key === "e" || e.key === "E") { e.preventDefault(); rotateSelectedObject(rotStep); return; }
    if (e.key === "f" || e.key === "F") { e.preventDefault(); flipSelectedObject(); return; }
    if (e.key === "h" || e.key === "H") { e.preventDefault(); toggleSelectedVisibility(); return; }
    if (e.key === "[") { e.preventDefault(); shiftSelectedZ(-2); return; }
    if (e.key === "]") { e.preventDefault(); shiftSelectedZ(2); return; }
    if (e.key === "s" || e.key === "S") { e.preventDefault(); saveRoom2LayoutToStorage(); return; }
    if (e.key === "Escape") { e.preventDefault(); setEditLayoutMode(false); return; }
  }

  if (devMode) {
    if (e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key === "Backspace") {
      e.preventDefault();
      stepBackward();
      return;
    } else if (e.key === "r" || e.key === "R") {
      resetScene();
      return;
    }
  }

  if (roomIndex === 0 && !roomTransition) {
    const ignoredKeys = new Set(["Control", "Shift", "Alt", "Meta", "CapsLock", "Tab", "Escape"]);
    if (
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey &&
      !ignoredKeys.has(e.key) &&
      !/^F\d{1,2}$/.test(e.key)
    ) {
      e.preventDefault();
      stepForward();
      return;
    }
  }

  if (e.key === "ArrowRight") {
    e.preventDefault();
    stepForward();
    return;
  }

  if (e.key === "ArrowDown" || e.key === "PageDown") {
    if (currentBeat === MAX_BEAT && roomIndex === 0) {
      e.preventDefault();
      enterNextRoom();
    }
    return;
  }
});

window.addEventListener("keyup", (e) => {
  if (e.key === "Control" || e.key === "Shift") {
    ctrlShiftArmed = false;
  }
});

// Scroll wheel listener: once she leaves the bedroom (11 / GONE), scrolling immediately
// triggers the direct-fit horizontal transition across the divider wall into Room 2.
window.addEventListener(
  "wheel",
  (e) => {
    // Allow internal chatbox scrolling if user hovers over chatbox while open
    if (e.target && e.target.closest && e.target.closest(".px-chat-messages")) {
      return;
    }

    const now = performance.now();
    if (editLayoutMode && roomIndex === 1 && e.shiftKey) {
      e.preventDefault();
      scaleSelectedObject(e.deltaY < 0 ? 0.02 : -0.02);
      return;
    }
    if (editLayoutMode) return;
    if (now - lastWheelTrigger < 320 || roomTransition) return;

    const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (delta > 12 && currentBeat === MAX_BEAT && roomIndex === 0) {
      e.preventDefault();
      lastWheelTrigger = now;
      enterNextRoom();
    } else if (delta < -12 && devMode && roomIndex === 1) {
      e.preventDefault();
      lastWheelTrigger = now;
      returnToBedroom();
    }
  },
  { passive: false }
);

// Axis-locked touch horizontal pan (geser kanan/kiri) + vertical swipe-to-Room-2
let touchStartX = 0;
let touchStartY = 0;
let lastTouchX = 0;
let lastTouchY = 0;
let touchAxis = null; // null | "x" | "y"
let touchVelSceneX = 0;
let touchTotalPanPx = 0;
let touchPanIgnored = false;

window.addEventListener(
  "touchstart",
  (e) => {
    if (e.touches.length !== 1) return;
    if (
      editLayoutMode ||
      roomTransition ||
      (e.target &&
        e.target.closest &&
        e.target.closest(".px-chat-messages, .r2-doomscroll, .gita-call-banner, .room-tooltip, .dev-layout-bar, button, a, input"))
    ) {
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
    touchVelSceneX = 0;
    touchTotalPanPx = 0;
  },
  { passive: true }
);

window.addEventListener(
  "touchmove",
  (e) => {
    if (touchPanIgnored || editLayoutMode || roomTransition || e.touches.length !== 1) return;
    const x = e.touches[0].clientX;
    const y = e.touches[0].clientY;
    const dx = x - lastTouchX;
    lastTouchX = x;
    lastTouchY = y;

    if (!touchAxis) {
      if (Math.hypot(x - touchStartX, y - touchStartY) > 8) {
        touchAxis =
          Math.abs(x - touchStartX) > Math.abs(y - touchStartY) * 1.1 && getMaxPanSceneX() > 0
            ? "x"
            : "y";
      } else {
        return;
      }
    }

    if (touchAxis === "x") {
      const maxPan = getMaxPanSceneX();
      if (maxPan > 0) {
        e.preventDefault();
        const scale = Math.max(window.innerWidth / W, window.innerHeight / H);
        const deltaScene = -(dx / scale) * 1.15;
        touchVelSceneX = deltaScene;
        touchTotalPanPx += Math.abs(dx);
        panTargetSceneX = Math.max(-maxPan, Math.min(maxPan, panTargetSceneX + deltaScene));
        if (touchTotalPanPx > 36 && !panHasMoved) {
          panHasMoved = true;
          if (panCue) panCue.classList.add("is-dismissed");
        }
      }
    }
  },
  { passive: false }
);

function finishCh3TouchPan(e) {
  if (touchPanIgnored || roomTransition) {
    touchAxis = null;
    touchPanIgnored = false;
    return;
  }
  const endY = e.changedTouches && e.changedTouches[0] ? e.changedTouches[0].clientY : lastTouchY;
  const endX = e.changedTouches && e.changedTouches[0] ? e.changedTouches[0].clientX : lastTouchX;
  const totalDy = endY - touchStartY;
  const totalDx = endX - touchStartX;

  if (touchAxis === "x") {
    const maxPan = getMaxPanSceneX();
    if (maxPan > 0) {
      panTargetSceneX = Math.max(-maxPan, Math.min(maxPan, panTargetSceneX + touchVelSceneX * 4));
    }
    if (touchTotalPanPx > 8) {
      lastPanDragEndAt = performance.now();
    }
  } else if (touchAxis === "y" || touchAxis === null) {
    if (totalDy < -48 && currentBeat === MAX_BEAT && roomIndex === 0) {
      enterNextRoom();
    } else if (totalDy > 48 && devMode && roomIndex === 1) {
      returnToBedroom();
    } else if (getMaxPanSceneX() <= 0) {
      if (totalDx < -36 && currentBeat === MAX_BEAT && roomIndex === 0) {
        enterNextRoom();
      } else if (totalDx > 36 && devMode && roomIndex === 1) {
        returnToBedroom();
      }
    }
  }
  touchAxis = null;
  touchPanIgnored = false;
}

window.addEventListener("touchend", finishCh3TouchPan, { passive: true });
window.addEventListener("touchcancel", finishCh3TouchPan, { passive: true });

// Offscreen 1344x756 buffers for Room 1 (locked 4-layer bedroom) & Room 2 (balcony idle character + reflection)
const world = document.createElement("canvas");
world.width = W;
world.height = H;
const wx = world.getContext("2d");
wx.imageSmoothingEnabled = false;

const room2World = document.createElement("canvas");
room2World.width = W;
room2World.height = H;
const r2x = room2World.getContext("2d");
r2x.imageSmoothingEnabled = false;

const reflCanvas = document.createElement("canvas");
reflCanvas.width = 200;
reflCanvas.height = 360;
const rfx = reflCanvas.getContext("2d");
rfx.imageSmoothingEnabled = false;

// =========================================================================
// ROOM 2 DYNAMIC MONITOR PIXEL-ART SCREENS + EXACT HOMOGRAPHY MAPPER
//   Top Monitor    -> Pavita (Indonesian Morphological Preprocessing)
//   Bottom Monitor -> HoaxBusterIndonesia
// =========================================================================
function solveLinear8(A, b) {
  const n = 8;
  const M = A.map((row, i) => [...row, b[i]]);
  for (let col = 0; col < n; col++) {
    let pivot = col;
    for (let r = col + 1; r < n; r++) {
      if (Math.abs(M[r][col]) > Math.abs(M[pivot][col])) pivot = r;
    }
    const tmp = M[col];
    M[col] = M[pivot];
    M[pivot] = tmp;
    const div = M[col][col] || 1e-12;
    for (let j = col; j <= n; j++) M[col][j] /= div;
    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const factor = M[r][col];
      for (let j = col; j <= n; j++) M[r][j] -= factor * M[col][j];
    }
  }
  return M.map((row) => row[n]);
}

function pointInConvexQuad(px, py, quad) {
  for (let i = 0; i < 4; i++) {
    const a = quad[i];
    const b = quad[(i + 1) % 4];
    const cross = (b[0] - a[0]) * (py - a[1]) - (b[1] - a[1]) * (px - a[0]);
    if (cross < 0) return false;
  }
  return true;
}

// Precomputes a crisp 2x pixel-grid projective warp LUT from src (srcW x srcH) -> Room 2 quad
function createMonitorWarp(srcW, srcH, quad) {
  const xs = quad.map((p) => p[0]);
  const ys = quad.map((p) => p[1]);
  const minX = Math.floor(Math.min(...xs) / 2) * 2;
  const minY = Math.floor(Math.min(...ys) / 2) * 2;
  const maxX = Math.ceil(Math.max(...xs) / 2) * 2;
  const maxY = Math.ceil(Math.max(...ys) / 2) * 2;
  const logW = Math.max(1, (maxX - minX) / 2);
  const logH = Math.max(1, (maxY - minY) / 2);

  // Solve projective homography mapping Room 2 (x,y) -> source screen (u,v) in [0..srcW] x [0..srcH]
  const srcPts = [
    [0, 0],
    [srcW, 0],
    [srcW, srcH],
    [0, srcH],
  ];
  const A = [];
  const b = [];
  for (let i = 0; i < 4; i++) {
    const x = quad[i][0];
    const y = quad[i][1];
    const u = srcPts[i][0];
    const v = srcPts[i][1];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]);
    b.push(u);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y]);
    b.push(v);
  }
  const h = solveLinear8(A, b);

  // LUT storing source pixel index (or -1 if outside quad) for each logical destination pixel
  const lut = new Int32Array(logW * logH);
  lut.fill(-1);
  for (let ly = 0; ly < logH; ly++) {
    const py = minY + ly * 2 + 1;
    for (let lx = 0; lx < logW; lx++) {
      const px = minX + lx * 2 + 1;
      if (!pointInConvexQuad(px, py, quad)) continue;
      const denom = h[6] * px + h[7] * py + 1;
      const u = (h[0] * px + h[1] * py + h[2]) / denom;
      const v = (h[3] * px + h[4] * py + h[5]) / denom;
      const su = Math.max(0, Math.min(srcW - 1, Math.floor(u)));
      const sv = Math.max(0, Math.min(srcH - 1, Math.floor(v)));
      lut[ly * logW + lx] = sv * srcW + su;
    }
  }

  const srcCanvas = document.createElement("canvas");
  srcCanvas.width = srcW;
  srcCanvas.height = srcH;
  const sctx = srcCanvas.getContext("2d", { willReadFrequently: true });
  sctx.imageSmoothingEnabled = false;

  const dstCanvas = document.createElement("canvas");
  dstCanvas.width = logW;
  dstCanvas.height = logH;
  const dctx = dstCanvas.getContext("2d");
  dctx.imageSmoothingEnabled = false;
  const dstImg = dctx.createImageData(logW, logH);
  const dst32 = new Uint32Array(dstImg.data.buffer);

  return {
    srcW,
    srcH,
    minX,
    minY,
    drawW: logW * 2,
    drawH: logH * 2,
    lut,
    sctx,
    dctx,
    dstCanvas,
    dstImg,
    dst32,
  };
}

const topMon = createMonitorWarp(56, 34, TOP_MONITOR_LOCAL_QUAD);
const botMon = createMonitorWarp(28, 52, BOT_MONITOR_LOCAL_QUAD);
const tvMon  = createMonitorWarp(76, 48, TV_LOCAL_QUAD);

function flushMonitorWarp(mon) {
  const srcData = mon.sctx.getImageData(0, 0, mon.srcW, mon.srcH).data;
  const src32 = new Uint32Array(srcData.buffer);
  const { lut, dst32 } = mon;
  for (let i = 0; i < lut.length; i++) {
    const si = lut[i];
    dst32[i] = si >= 0 ? src32[si] : 0;
  }
  mon.dctx.putImageData(mon.dstImg, 0, 0);
}

// --- TOP MONITOR ARTWORK: Pavita (Indonesian Morphological Preprocessing) ---
// Indirect, poetic representations cycling every 4.8s across 3 states
function renderTopMonitorPavita(t) {
  const g = topMon.sctx;
  const sw = topMon.srcW;
  const sh = topMon.srcH;
  const period = 4.8;
  const scene = Math.floor(t / period) % 3;
  const localT = t % period;

  // Deep royal-cobalt terminal backdrop (matches room_next.jpg shadow tone, no pitch-black hole)
  g.fillStyle = "#12175c";
  g.fillRect(0, 0, sw, sh);

  // Subtle horizontal pixel scanlines
  g.fillStyle = "#181e70";
  for (let y = 0; y < sh; y += 2) g.fillRect(0, y, sw, 1);

  if (scene === 0) {
    // SCENE 0: Morphological Affix Tree (root diamond splitting into prefix / stem / suffix branches)
    const cx = 28;
    const cy = 17;
    const pulse = 0.5 + 0.5 * Math.sin(t * 3.4);

    // Subtle syntactic grid filaments
    g.fillStyle = "#2b3696";
    g.fillRect(6, cy, sw - 12, 1);
    g.fillRect(cx, 6, 1, sh - 12);

    const leftNodes = [
      [11, 8, "#8c7eff"],
      [8, 17, "#7c9cff"],
      [12, 26, "#a484ff"],
    ];
    const rightNodes = [
      [44, 8, "#7c9cff"],
      [47, 17, "#b48aff"],
      [43, 26, "#88a6ff"],
    ];

    leftNodes.forEach(([nx, ny, col], i) => {
      const shift = Math.round(Math.sin(t * 2.5 + i * 1.4) * 1.2);
      g.fillStyle = "#3a48b4";
      g.fillRect(nx + 4, ny, cx - nx - 6, 1);
      g.fillStyle = col;
      g.fillRect(nx + shift, ny - 1, 5, 3);
      g.fillStyle = "#cfd6ff";
      g.fillRect(nx + shift + 1, ny, 2, 1);
    });

    rightNodes.forEach(([nx, ny, col], i) => {
      const shift = Math.round(Math.cos(t * 2.3 + i * 1.7) * 1.2);
      g.fillStyle = "#3a48b4";
      g.fillRect(cx + 3, ny, nx - cx - 4, 1);
      g.fillStyle = col;
      g.fillRect(nx + shift - 3, ny - 1, 6, 3);
      g.fillStyle = "#d8dfff";
      g.fillRect(nx + shift - 1, ny, 2, 1);
    });

    // Luminous central root prism
    g.fillStyle = pulse > 0.5 ? "#88a4ff" : "#9c94ff";
    g.fillRect(cx - 4, cy - 3, 9, 7);
    g.fillStyle = "#d4dcff";
    g.fillRect(cx - 2, cy - 1, 5, 3);

    const travel = Math.floor((t * 14) % 14);
    g.fillStyle = "#c8d4ff";
    g.fillRect(cx + 4 + travel, cy, 2, 1);
    g.fillRect(cx - 5 - travel, cy, 2, 1);
  } else if (scene === 1) {
    // SCENE 1: Tokenization Prism
    const prismX = 25;
    g.fillStyle = "#3c4ec0";
    g.fillRect(prismX - 1, 3, 3, sh - 6);
    g.fillStyle = "#b8c4ff";
    g.fillRect(prismX, 3, 1, sh - 6);

    const lanes = [6, 11, 16, 21, 26];
    const pillCols = ["#829cff", "#a688ff", "#94b0ff", "#c8d2ff"];
    lanes.forEach((ly, idx) => {
      const speed = 7 + (idx % 3) * 2.5;
      const offset = (t * speed + idx * 9) % 24;
      g.fillStyle = "#3e4cb4";
      g.fillRect(3, ly, prismX - 5, 2);
      g.fillStyle = "#6e7ee0";
      const rawX = 3 + Math.floor(offset % 14);
      g.fillRect(rawX, ly, 7, 2);

      for (let k = 0; k < 3; k++) {
        const px = prismX + 3 + ((Math.floor(offset) + k * 9) % 26);
        if (px + 4 < sw - 2) {
          g.fillStyle = pillCols[(idx + k) % pillCols.length];
          g.fillRect(px, ly, 5, 2);
        }
      }
    });
  } else {
    // SCENE 2: Semantic Constellation & Language Harmonic Wave
    const stars = [
      [10, 9], [19, 6], [28, 12], [38, 7], [46, 13],
      [15, 18], [33, 19], [44, 21],
    ];
    g.fillStyle = "#3442a8";
    for (let i = 0; i < stars.length - 1; i++) {
      const [x0, y0] = stars[i];
      const [x1, y1] = stars[i + 1];
      const steps = 8;
      for (let s = 0; s <= steps; s++) {
        const px = Math.round(x0 + ((x1 - x0) * s) / steps);
        const py = Math.round(y0 + ((y1 - y0) * s) / steps);
        g.fillRect(px, py, 1, 1);
      }
    }
    stars.forEach(([sx, sy], i) => {
      const blink = Math.sin(t * 3 + i * 1.1) > 0.2;
      g.fillStyle = blink ? "#b4c2ff" : "#8e7eff";
      g.fillRect(sx - 1, sy - 1, 3, 3);
      g.fillStyle = "#e0e4ff";
      g.fillRect(sx, sy, 1, 1);
    });
    for (let x = 4; x < sw - 4; x++) {
      const wy = Math.round(27 + Math.sin(x * 0.28 - t * 3.8) * 2.4);
      g.fillStyle = x % 4 === 0 ? "#c6d0ff" : "#748cff";
      g.fillRect(x, wy, 1, 2);
    }
  }

  // Soft holographic transition wipe
  if (localT < 0.22) {
    const bandY = Math.floor((localT / 0.22) * sh);
    g.fillStyle = "rgba(182, 196, 255, 0.72)";
    g.fillRect(0, bandY, sw, 2);
  }

  // Subtle corner pip indicators
  g.fillStyle = "#88a0ff";
  g.fillRect(3, 2, 2, 1);
  g.fillStyle = "#b08cff";
  g.fillRect(6, 2, 2, 1);
  g.fillStyle = scene === 0 ? "#cfd6ff" : "#3844a0";
  g.fillRect(sw - 9, 2, 2, 1);
  g.fillStyle = scene === 1 ? "#cfd6ff" : "#3844a0";
  g.fillRect(sw - 6, 2, 2, 1);
  g.fillStyle = scene === 2 ? "#cfd6ff" : "#3844a0";
  g.fillRect(sw - 3, 2, 2, 1);

  // Subtle recessed cobalt glass veil so screen blends softly into room lighting
  g.fillStyle = "rgba(44, 52, 168, 0.16)";
  g.fillRect(0, 0, sw, sh);

  flushMonitorWarp(topMon);
}

// --- BOTTOM MONITOR ARTWORK: HoaxBusterIndonesia (Portrait) ---
// Harmonized cyberpunk violet-rose vs moonlit cobalt palette cycling every 5.5s
function renderBottomMonitorHoax(t) {
  const g = botMon.sctx;
  const sw = botMon.srcW;
  const sh = botMon.srcH;
  const period = 5.5;
  const scene = Math.floor((t + 1.9) / period) % 3;
  const localT = (t + 1.9) % period;

  // Deep royal-cobalt backdrop (matches Room 2 shadows, zero harsh black)
  g.fillStyle = "#131558";
  g.fillRect(0, 0, sw, sh);

  g.fillStyle = "#1a1d6c";
  for (let y = 0; y < sh; y += 2) g.fillRect(0, y, sw, 1);

  if (scene === 0) {
    // SCENE 0: Signal vs. Noise Filter (muted magenta-rose distortion vs moonlit periwinkle signal)
    const filterY = 26;

    for (let i = 0; i < 6; i++) {
      const px = 4 + ((i * 7 + Math.floor(t * 2)) % (sw - 10));
      const py = Math.floor(((t * 11 + i * 9) % (filterY - 4))) + 3;
      const isNoise = i % 2 === 0;
      g.fillStyle = isNoise ? "#c95c9e" : "#829eff";
      g.fillRect(px, py, isNoise ? 5 : 4, 2);
      if (isNoise && py > filterY - 6) {
        g.fillStyle = "#df8ec2";
        g.fillRect(px - 2, py + 1, 1, 1);
        g.fillRect(px + 5, py - 1, 1, 1);
      }
    }

    g.fillStyle = "#3f58c8";
    g.fillRect(2, filterY - 1, sw - 4, 3);
    g.fillStyle = "#b8c6ff";
    g.fillRect(2, filterY, sw - 4, 1);

    for (let i = 0; i < 4; i++) {
      const px = 5 + ((i * 6) % (sw - 10));
      const py = filterY + 3 + Math.floor((t * 9 + i * 6) % (sh - filterY - 6));
      g.fillStyle = "#829eff";
      g.fillRect(px, py, 4, 2);
      g.fillStyle = "#d2dcff";
      g.fillRect(px + 1, py, 2, 1);
    }
  } else if (scene === 1) {
    // SCENE 1: Abstract Explainable Document Scanner
    const scanY = 5 + Math.floor(((Math.sin(t * 1.9) + 1) * 0.5) * 32);
    const rows = [
      { y: 7,  w: 18, suspect: false },
      { y: 12, w: 14, suspect: true },
      { y: 17, w: 20, suspect: false },
      { y: 22, w: 16, suspect: true },
      { y: 27, w: 19, suspect: false },
      { y: 32, w: 12, suspect: false },
      { y: 37, w: 17, suspect: true },
    ];
    rows.forEach((row) => {
      const scanned = scanY >= row.y;
      if (!scanned) {
        g.fillStyle = "#3b46a2";
      } else {
        g.fillStyle = row.suspect ? "#c95c9e" : "#84a0ff";
      }
      g.fillRect(4, row.y, row.w, 2);
      if (scanned && row.suspect) {
        g.fillStyle = "#e296c6";
        g.fillRect(4, row.y, 3, 2);
      }
    });

    g.fillStyle = "#c0ccff";
    g.fillRect(2, scanY, sw - 4, 1);

    g.fillStyle = "#263082";
    g.fillRect(4, sh - 8, sw - 8, 3);
    const fillW = Math.round((sw - 8) * (0.88 + 0.1 * Math.sin(t * 2.2)));
    g.fillStyle = "#84a0ff";
    g.fillRect(4, sh - 8, fillW, 3);
    g.fillStyle = "#d4dcff";
    g.fillRect(4 + fillW - 2, sh - 8, 2, 3);
  } else {
    // SCENE 2: Lens of Clarity
    const cx = 14;
    const cy = 26;
    for (let x = 3; x < sw - 3; x++) {
      const y1 = Math.round(11 + Math.sin(x * 0.8 + t * 7.5) * 3.2 + Math.cos(x * 1.5 - t * 5) * 1.5);
      g.fillStyle = x % 3 === 0 ? "#df8cc0" : "#c45698";
      g.fillRect(x, y1, 1, 2);
    }
    g.fillStyle = "#6c88ef";
    g.fillRect(cx - 7, cy - 3, 14, 7);
    g.fillStyle = "#15195e";
    g.fillRect(cx - 5, cy - 2, 10, 5);
    const pupilShift = Math.round(Math.sin(t * 1.6) * 2);
    g.fillStyle = "#9eb4ff";
    g.fillRect(cx - 2 + pupilShift, cy - 1, 4, 3);
    g.fillStyle = "#dce2ff";
    g.fillRect(cx - 1 + pupilShift, cy, 2, 1);
    for (let x = 3; x < sw - 3; x++) {
      const y2 = Math.round(41 + Math.sin(x * 0.35 - t * 3.0) * 2.2);
      g.fillStyle = "#829eff";
      g.fillRect(x, y2, 1, 2);
    }
  }

  if (localT < 0.22) {
    const bandY = Math.floor((localT / 0.22) * sh);
    g.fillStyle = "rgba(208, 114, 174, 0.72)";
    g.fillRect(0, bandY, sw, 2);
  }

  g.fillStyle = "#c95c9e";
  g.fillRect(3, 2, 3, 1);
  g.fillStyle = "#84a0ff";
  g.fillRect(7, 2, 3, 1);

  // Subtle recessed cobalt glass veil
  g.fillStyle = "rgba(44, 52, 168, 0.16)";
  g.fillRect(0, 0, sw, sh);

  flushMonitorWarp(botMon);
}

// --- WALL TV ARTWORK: Linear-Regression-with-R (Widescreen Wall Display) ---
// Harmonized strictly into Room 2's electric periwinkle / cobalt / soft violet-magenta spectrum (ZERO neon mint-green!)
const REG_BASE_POINTS = [
  [0.10, 0.22], [0.16, 0.30], [0.22, 0.20], [0.27, 0.38], [0.33, 0.44],
  [0.39, 0.35], [0.44, 0.52], [0.50, 0.48], [0.55, 0.62], [0.61, 0.54],
  [0.66, 0.70], [0.72, 0.64], [0.77, 0.78], [0.83, 0.72], [0.89, 0.85],
  [0.24, 0.46], [0.48, 0.66], [0.70, 0.52],
];

function renderWallTvLinearReg(t) {
  const g = tvMon.sctx;
  const sw = tvMon.srcW;
  const sh = tvMon.srcH;
  const period = 5.8;
  const scene = Math.floor((t + 3.1) / period) % 3;
  const localT = (t + 3.1) % period;

  // Deep royal-cobalt screen backdrop matching Room 2's wall shadows
  g.fillStyle = "#12175e";
  g.fillRect(0, 0, sw, sh);

  g.fillStyle = "#181e72";
  for (let y = 0; y < sh; y += 2) g.fillRect(0, y, sw, 1);

  if (scene === 0) {
    // SCENE 0: Live Ordinary Least Squares Scatter Plot + Luminous Periwinkle Best-Fit Line
    const padL = 7, padR = 5, padT = 6, padB = 7;
    const pw = sw - padL - padR;
    const ph = sh - padT - padB;

    g.fillStyle = "#242e8e";
    for (let gx = 1; gx <= 4; gx++) g.fillRect(padL + Math.round((pw * gx) / 5), padT, 1, ph);
    for (let gy = 1; gy <= 3; gy++) g.fillRect(padL, padT + Math.round((ph * gy) / 4), pw, 1);
    g.fillStyle = "#4858c6";
    g.fillRect(padL, padT, 1, ph);
    g.fillRect(padL, padT + ph, pw, 1);

    const pts = REG_BASE_POINTS.map(([bx, by], i) => {
      const driftY = Math.sin(t * 1.45 + i * 1.37) * 0.065;
      const ny = Math.max(0.08, Math.min(0.92, by + driftY));
      return [bx, ny];
    });

    let sx = 0, sy = 0, sxx = 0, sxy = 0;
    pts.forEach(([px, py]) => { sx += px; sy += py; sxx += px * px; sxy += px * py; });
    const n = pts.length;
    const meanX = sx / n;
    const meanY = sy / n;
    const slope = (sxy - n * meanX * meanY) / Math.max(1e-5, sxx - n * meanX * meanX);
    const intercept = meanY - slope * meanX;

    for (let i = 0; i < pw; i++) {
      const u = i / (pw - 1);
      const fitV = intercept + slope * u;
      const distMid = Math.abs(u - 0.5);
      const bandPx = Math.round(3 + distMid * 4);
      const fy = padT + ph - Math.round(fitV * ph);

      g.fillStyle = "rgba(138, 152, 255, 0.16)";
      g.fillRect(padL + i, Math.max(padT, fy - bandPx), 1, bandPx * 2);

      if (fy >= padT && fy <= padT + ph) {
        g.fillStyle = "#bcc6ff";
        g.fillRect(padL + i, fy, 1, 2);
      }
    }

    pts.forEach(([px, py], idx) => {
      const cx = padL + Math.round(px * pw);
      const cy = padT + ph - Math.round(py * ph);
      const fitY = padT + ph - Math.round((intercept + slope * px) * ph);

      if (Math.abs(cy - fitY) >= 4) {
        const yMin = Math.min(cy, fitY);
        const yMax = Math.max(cy, fitY);
        g.fillStyle = "rgba(202, 102, 180, 0.55)";
        g.fillRect(cx, yMin, 1, yMax - yMin);
      }

      const warm = idx >= 15;
      g.fillStyle = warm ? "#c86ab8" : (idx % 3 === 0 ? "#9e86ff" : "#7a98ff");
      g.fillRect(cx - 1, cy - 1, 2, 2);
      g.fillStyle = "#dce2ff";
      g.fillRect(cx, cy, 1, 1);
    });
  } else if (scene === 1) {
    // SCENE 1: Gradient Descent Loss Curve (left) + Converging Residual Bars (right)
    const midX = 37;
    g.fillStyle = "#293598";
    g.fillRect(midX, 5, 1, sh - 10);

    g.fillStyle = "#4858c6";
    g.fillRect(6, 7, 1, sh - 14);
    g.fillRect(6, sh - 7, midX - 9, 1);

    const curveW = midX - 11;
    for (let i = 0; i < curveW; i++) {
      const u = i / (curveW - 1);
      const loss = Math.exp(-u * 3.6) * 0.85 + 0.08;
      const cy = sh - 8 - Math.round(loss * (sh - 18));
      g.fillStyle = u > 0.65 ? "#bcc8ff" : "#7692ff";
      g.fillRect(7 + i, cy, 1, 2);
    }
    const probeU = (t * 0.35) % 1;
    const probeLoss = Math.exp(-probeU * 3.6) * 0.85 + 0.08;
    const px = 7 + Math.round(probeU * (curveW - 1));
    const py = sh - 8 - Math.round(probeLoss * (sh - 18));
    g.fillStyle = "#dce4ff";
    g.fillRect(px - 1, py - 1, 3, 3);
    g.fillStyle = "#9884ff";
    g.fillRect(px, py, 1, 1);

    const zeroY = Math.round(sh * 0.5);
    g.fillStyle = "#a8b6ff";
    g.fillRect(midX + 4, zeroY, sw - midX - 8, 1);

    for (let b = 0; b < 9; b++) {
      const bx = midX + 5 + b * 3;
      const amp = Math.sin(t * 2.2 + b * 0.9) * (10 - b * 0.45);
      const h = Math.round(amp);
      if (h >= 0) {
        g.fillStyle = "#7c98ff";
        g.fillRect(bx, zeroY - h, 2, h);
      } else {
        g.fillStyle = "#c262b0";
        g.fillRect(bx, zeroY + 1, 2, -h);
      }
    }
  } else {
    // SCENE 2: Correlation Heatmap Matrix (left) + Normal Distribution Bell Curve (right)
    const cells = 4;
    const startX = 6, startY = 8, sz = 7;
    for (let r = 0; r < cells; r++) {
      for (let c = 0; c < cells; c++) {
        const diag = r === c;
        const val = diag ? 1.0 : Math.sin(t * 1.1 + r * 1.7 + c * 2.3);
        if (diag) g.fillStyle = "#b4c0ff";
        else if (val > 0.35) g.fillStyle = "#6a82f2";
        else if (val > -0.25) g.fillStyle = "#2b3696";
        else g.fillStyle = "#b65ca8";
        g.fillRect(startX + c * (sz + 1), startY + r * (sz + 1), sz, sz);
      }
    }

    const gx0 = 42, gw = sw - gx0 - 5, baseY = sh - 9;
    const mu = 0.5 + Math.sin(t * 1.2) * 0.14;
    g.fillStyle = "#4858c6";
    g.fillRect(gx0, baseY, gw, 1);

    for (let i = 0; i < gw; i++) {
      const u = i / (gw - 1);
      const z = (u - mu) / 0.20;
      const bell = Math.exp(-0.5 * z * z);
      const bh = Math.round(bell * 26);
      g.fillStyle = "rgba(128, 146, 255, 0.26)";
      g.fillRect(gx0 + i, baseY - bh, 1, bh);
      g.fillStyle = "#b6c2ff";
      g.fillRect(gx0 + i, baseY - bh, 1, 2);
    }
    const muX = gx0 + Math.round(mu * (gw - 1));
    g.fillStyle = "#d078c0";
    g.fillRect(muX, baseY - 28, 1, 28);
  }

  // Soft holographic periwinkle transition wipe
  if (localT < 0.22) {
    const bandY = Math.floor((localT / 0.22) * sh);
    g.fillStyle = "rgba(182, 196, 255, 0.72)";
    g.fillRect(0, bandY, sw, 2);
  }

  // Minimal corner telemetry dots
  g.fillStyle = "#aebcff";
  g.fillRect(3, 2, 3, 1);
  g.fillStyle = "#9e86ff";
  g.fillRect(7, 2, 2, 1);
  for (let p = 0; p < 3; p++) {
    g.fillStyle = scene === p ? "#d8dfff" : "#3442a0";
    g.fillRect(sw - 11 + p * 3, 2, 2, 1);
  }

  // Subtle recessed cobalt glass veil so TV integrates smoothly with Room 2's wall & moonlight
  g.fillStyle = "rgba(44, 52, 168, 0.18)";
  g.fillRect(0, 0, sw, sh);

  flushMonitorWarp(tvMon);
}

let hoveredHotspot = null;

// =========================================================================
// ROOM 2 IDLE GROUP CHAT (RARA + LULU + quiet Character) -> DISCONNECT -> DOOMSCROLLING
// =========================================================================
const ROOM2_IDLE_SCRIPT = [
  // --- ARC 1: LULU BARGES IN AT 3 AM ---
  { side: "system", text: "LULU JOINED THE CHANNEL", pause: 1100 },
  { side: "lulu", sender: "LULU", text: "Alright, who's still awake? Don't pretend you're busy, I can see both of your lights on.", pause: 1400 },
  { side: "incoming", sender: "RARA", text: "Define 'busy'. I'm currently winning a staring contest against a clock.", pause: 1300 },
  { side: "lulu", sender: "LULU", text: "And what about her? Let me guess—leaning on the balcony pretending she's in the ending credits of a noir film?", pause: 1500 },
  { side: "incoming", sender: "RARA", text: "Spot on. Cigarette, moonlight, dramatic silence—the whole package.", pause: 1300 },
  { side: "lulu", sender: "LULU", text: "Hey!! Earth to balcony statue! Blink twice if you're still with us!", pause: 1400 },
  { side: "outgoing", text: "...", pause: 1200 },
  { side: "lulu", sender: "LULU", text: "HAHAHA three dots!! Honestly, most expressive she's been all week.", pause: 1500 },
  { side: "incoming", sender: "RARA", text: "Be nice, Lulu. Some people speak in paragraphs; she speaks in punctuation.", pause: 1450 },

  // --- ARC 2: WHY 3 AM FEELS LIKE ANOTHER PLANET ---
  { side: "lulu", sender: "LULU", text: "You ever notice how 3 AM doesn't even feel like the same city as 3 PM?", pause: 1600 },
  { side: "incoming", sender: "RARA", text: "In the afternoon everything's trying to sell you something. At 3 AM the whole world finally stops performing.", pause: 1700 },
  { side: "lulu", sender: "LULU", text: "Ooh, look at Rara getting poetic! Who are you and what did you do with my cynical roommate?", pause: 1550 },
  { side: "incoming", sender: "RARA", text: "Give me five minutes, the cynicism always comes back.", pause: 1350 },
  { side: "lulu", sender: "LULU", text: "No but seriously—do you think silence is actually empty, or is it just packed with things too small for anyone to hear?", pause: 1800 },
  { side: "incoming", sender: "RARA", text: "Definitely packed. Listen closely and half the city is humming—fridges, distant traffic, people sighing at their ceilings.", pause: 1750 },
  { side: "lulu", sender: "LULU", text: "Okay now you're making me feel weirdly cozy and slightly haunted at the same time.", pause: 1550 },

  // --- ARC 3: ABSURD HUMAN HABITS (COFFEE, WEATHER, ALARMS) ---
  { side: "lulu", sender: "LULU", text: "Speaking of humans sighing at ceilings—I still don't get their relationship with sleep.", pause: 1600 },
  { side: "incoming", sender: "RARA", text: "Oh no. Here comes a Lulu anthropology lecture.", pause: 1300 },
  { side: "lulu", sender: "LULU", text: "Listen! They invent forty different ways to brew bitter beans just to stay awake, then spend the whole day complaining they're tired!", pause: 1850 },
  { side: "incoming", sender: "RARA", text: "And then they set six alarms five minutes apart just so they can betray themselves six times in a row.", pause: 1750 },
  { side: "lulu", sender: "LULU", text: "HAHAHA YES!! Why not just set ONE alarm at the actual time?!", pause: 1450 },
  { side: "incoming", sender: "RARA", text: "Because waking up gradually makes them feel like they negotiated with fate and won five extra minutes.", pause: 1750 },
  { side: "lulu", sender: "LULU", text: "Honestly? Kind of adorable. Chaotic, completely illogical, ten out of ten.", pause: 1500 },
  { side: "outgoing", text: "hm.", pause: 1150 },
  { side: "lulu", sender: "LULU", text: "Wait—did she just agree with me?! Rara, write down the timestamp, I won an argument!", pause: 1550 },
  { side: "incoming", sender: "RARA", text: "I'm pretty sure 'hm' just means 'please lower your volume, I'm watching a cloud'.", pause: 1550 },
  { side: "lulu", sender: "LULU", text: "Speaking of clouds—why do humans always talk about the weather when they run out of things to say?", pause: 1650 },
  { side: "incoming", sender: "RARA", text: "Because 'it might rain later' is way less awkward than saying 'I don't really want this conversation to end yet'.", pause: 1850 },
  { side: "lulu", sender: "LULU", text: "...Whoa. Okay, hold on, I actually need a second to process that one.", pause: 1550 },
  { side: "incoming", sender: "RARA", text: "Hahaha. Got you.", pause: 1200 },
  { side: "lulu", sender: "LULU", text: "You're dangerously wise for someone who refuses to admit she likes rainy nights.", pause: 1600 },
  { side: "incoming", sender: "RARA", text: "I never said I dislike rain. I just dislike umbrellas turning inside out.", pause: 1500 },

  // --- ARC 4: LIGHTS ACROSS THE SKYLINE & IF WE WALKED OUTSIDE FOR ONE NIGHT ---
  { side: "lulu", sender: "LULU", text: "Look at all those lit-up windows across the skyline though. Hundreds of tiny squares.", pause: 1650 },
  { side: "lulu", sender: "LULU", text: "Statistically, at least one person over there is eating cold noodles straight out of the pot right now.", pause: 1750 },
  { side: "incoming", sender: "RARA", text: "And at least three are pacing around rehearsing an argument they already had four years ago.", pause: 1750 },
  { side: "lulu", sender: "LULU", text: "HAHAHA stop, let them live! Every lit window is basically a miniature universe with its own soundtrack.", pause: 1750 },
  { side: "lulu", sender: "LULU", text: "Hey—hypothetical question. If the three of us could just step outside for one single night, where are we going first?", pause: 1850 },
  { side: "incoming", sender: "RARA", text: "Easy. An empty train platform around four in the morning, right before the first blue light hits the rails.", pause: 1800 },
  { side: "lulu", sender: "LULU", text: "Booooring! Too quiet! I'm dragging both of you straight to the loudest night market we can find.", pause: 1650 },
  { side: "lulu", sender: "LULU", text: "Neon signs, sizzling skewers, bad karaoke from a corner stall—I want maximum sensory overload!", pause: 1750 },
  { side: "incoming", sender: "RARA", text: "You'd get distracted by a stray cat within ninety seconds and lose us in the crowd.", pause: 1650 },
  { side: "lulu", sender: "LULU", text: "Okay first of all, stray cats are a valid priority. Second of all—what about you on the balcony? Night market or empty train?", pause: 1850 },
  { side: "outgoing", text: "vending machine.", pause: 1300 },
  { side: "lulu", sender: "LULU", text: "WAIT SHE USED TWO WHOLE WORDS!!", pause: 1350 },
  { side: "incoming", sender: "RARA", text: "Hahaha. Honestly? A glowing vending machine on a quiet corner at 3 AM beats both of our ideas.", pause: 1750 },
  { side: "lulu", sender: "LULU", text: "Fine, fine! Compromise: hot corn soup from a vending machine, THEN we go pet a stray cat.", pause: 1650 },
  { side: "outgoing", text: "deal.", pause: 1200 },

  // --- ARC 5: QUIET PHILOSOPHY & WINDING DOWN BEFORE DAWN ---
  { side: "lulu", sender: "LULU", text: "Man... it's funny how a room can feel totally different just because someone left a lamp on or didn't.", pause: 1750 },
  { side: "incoming", sender: "RARA", text: "Rooms remember habits, I think. Where the chair gets pushed back. Which side of the glass you always lean on.", pause: 1850 },
  { side: "lulu", sender: "LULU", text: "Do you ever wonder if the person who built this place realizes how peaceful it gets in here when he's away?", pause: 1850 },
  { side: "incoming", sender: "RARA", text: "Probably not. People rarely notice the calm parts of the things they make—they only stare at the unfinished corners.", pause: 1900 },
  { side: "lulu", sender: "LULU", text: "Oof. Okay, that's officially our quota of deep thoughts for the night. Any deeper and I'll start writing bad poetry.", pause: 1750 },
  { side: "incoming", sender: "RARA", text: "Please spare us. I'm heading off before the sky starts turning grey anyway.", pause: 1550 },
  { side: "lulu", sender: "LULU", text: "Aw, already? Fine, I guess I should go bother someone else before sunrise catches me.", pause: 1600 },
  { side: "incoming", sender: "RARA", text: "Try not to start any chaos until tomorrow night, Lulu.", pause: 1450 },
  { side: "lulu", sender: "LULU", text: "No guarantees!! Night Rara—and don't freeze out there on the balcony, okay?", pause: 1550 },
  { side: "outgoing", text: "later.", pause: 1350 },
  { side: "system", text: "LULU DISCONNECTED", pause: 1100 },
  { side: "system", text: "RARA DISCONNECTED", pause: 1200 },
  { side: "system", text: "ALL PEERS OFFLINE // SWITCHING FEED", pause: 1800 },
];

const IG_STORIES = [
  { name: "rara",  color: "#d9588c", seen: false },
  { name: "lulu",  color: "#ffd65c", seen: false },
  { name: "nyx",   color: "#7c9cff", seen: false },
  { name: "ramen", color: "#df7eb8", seen: true },
  { name: "moon",  color: "#a8b8ff", seen: true },
  { name: "sec07", color: "#6884ee", seen: true },
];

const DOOMSCROLL_POSTS = [
  { user: "nyx_04", loc: "Sector 7 · Rooftop", color: "#88a4ff", text: "3am and my cat is staring straight at the blinking lights in the dark again.", tags: "#nightowl #3am", media: "cat", likes: 14208, autoLike: true },
  { user: "ramen_sec7", loc: "Neo-Bandung Alley", color: "#df7eb8", text: "midnight broth hits different when the whole skyline is blue.", tags: "#midnight #ramen", media: "ramen", likes: 5412, autoLike: false },
  { user: "late_hours", loc: "Window Seat · 19F", color: "#7c98ff", text: "told myself I'd sleep at eleven. it is now tomorrow.", tags: "#insomnia #late", media: "chart", likes: 8941, autoLike: true },
  { user: "moon_sector", loc: "Penthouse Balcony", color: "#b8c6ff", text: "why is the moon 300% brighter on nights you should be asleep", tags: "#moonlight #citylights", media: "moon", likes: 11730, autoLike: false },
  { user: "neon_hum", loc: "District 04 · East", color: "#a484ff", text: "there's something weirdly calming about a quiet room and humming machines.", tags: "#nightvibes #ambient", media: "rack", likes: 19804, autoLike: true },
  { user: "static_lofi", loc: "Rainy Overpass", color: "#7aa0ff", text: "everyone went offline so now it's just city glow and infinite scroll.", tags: "#lofi #3am", media: "city", likes: 9325, autoLike: true },
];

// =========================================================================
// GITA 30s PERSISTENT PURPLE CALLBACK -> DIRECT CALL -> CH3 -> CH4 TRANSITION
//   Appears 30 seconds into Room 2's conversation without covering the chat box,
//   persists until opened, replaces any active chat/feed with Gita's purple direct
//   call, and transitions into Chapter 4 with "She’s Citra now, even if she wasn’t before."
// =========================================================================
const GITA_CALLBACK_DELAY_MS = 30000; // 30 seconds into Room 2 conversation

const GITA_CALLBACK_SCRIPT = [
  { side: "system", text: "DIRECT CALL CONNECTED // GITA", pause: 900 },
  { side: "gita", sender: "GITA", text: "Still awake? Sorry to cut in during the chat—I wanted to tell you directly." },
  { side: "outgoing", text: "..." },
  { side: "gita", sender: "GITA", text: "I checked the contract logs from earlier tonight." },
  { side: "gita", sender: "GITA", text: "Your assignment—carrying someone else's name, the dossier, the whole proxy role—actually ended back in Chapter 2, on that evening train." },
  { side: "outgoing", text: "Wait... seriously? Back on the train?!" },
  { side: "gita", sender: "GITA", text: "Haha, yeah. You really stayed in character all the way past 3 AM—even with Rara snoring on the bench and Lulu messing with the script." },
  { side: "outgoing", text: "Hey, nobody told me the clock stopped! I could've dropped the brooding detective act hours ago." },
  { side: "gita", sender: "GITA", text: "Honestly? You did great out there. Better than anyone else could have." },
  { side: "gita", sender: "GITA", text: "So consider Chapter 4 your real payment—and a proper break. No codenames, no standing in for anyone." },
  { side: "gita", sender: "GITA", text: "Just step out into the sun, grab a seat at that café, and be as Citra as you want to be." },
  { side: "outgoing", text: "Heh... alright. No more CTRA, then. Just Citra." },
  { side: "gita", sender: "GITA", text: "There she is. Go enjoy the morning, Citra—I've got things covered here." },
  { side: "system", text: "CALL ENDED // SHIFT COMPLETE", pause: 1300 },
];

let r2Phase = "idle"; // "idle" | "chat" | "doomscroll" | "gita-call" | "ch4-outro"
let r2RunId = 0;
let r2Timers = [];
let r2DotInterval = null;
let r2ActiveTypingEl = null;
let gitaRingInterval = null;
let gitaCallbackOffered = false;
let ch4TransitionLaunched = false;

// Natural human random delay helper
function randRange(minMs, maxMs) {
  return minMs + Math.floor(Math.random() * (maxMs - minMs + 1));
}

// Instagram doomscroll animation state (smooth thumb-flick scrolling with natural variable reading pauses + double-tap likes!)
let doomScrollY = 0;
let doomLoopHeight = 1;
let doomPauseUntil = 0;
let doomNextStopY = 135;
let doomLastTick = 0;

let r2ShowcaseActive = false;
let r2ShowcaseItems = []; // { id, cardEl, sceneX, sceneY }

const SHOWCASE_CONFIG = {
  pavita:        { title: "PAVITA // NLP",     sub: "Python · ★1",     cta: "REPO ↗",  dx: 4,   dy: -54 },
  hoaxbuster:    { title: "HOAX BUSTER",       sub: "SVM · ML",        cta: "REPO ↗",  dx: -24, dy: 64  },
  speakerR:      { title: "LO-FI SPEAKERS",    sub: "72 BPM · Synth",  cta: "PLAY ♪",  dx: 24,  dy: -46 },
  linreg:        { title: "LINEAR REG // R",   sub: "R · ★2",          cta: "REPO ↗",  dx: 12,  dy: -68 },
  rack14u:       { title: "14U NAS SERVER",    sub: "Debian · Samba",  cta: "REPO ↗",  dx: 28,  dy: 78  },
  githubProfile: { title: "GITHUB PROFILE",    sub: "@Japiahh · 18",   cta: "OPEN ↗",  dx: 0,   dy: -48 },
  selfModels:    { title: "SELF-MODELS",       sub: "PyTorch · ★2",    cta: "REPO ↗",  dx: 62,  dy: -46 },
};

function repositionRoom2Showcase() {
  if (!r2ShowcaseActive || r2ShowcaseItems.length === 0) return;
  const padX = 96;
  const padY = 46;
  r2ShowcaseItems.forEach((entry) => {
    const vp = sceneToViewport(entry.sceneX, entry.sceneY);
    const x = Math.max(padX, Math.min(window.innerWidth - padX, vp.x));
    const y = Math.max(88, Math.min(window.innerHeight - padY, vp.y));
    entry.cardEl.style.left = `${Math.round(x)}px`;
    entry.cardEl.style.top = `${Math.round(y)}px`;
  });
}

function hideRoom2InteractablesShowcase() {
  r2ShowcaseActive = false;
  r2ShowcaseItems = [];
  if (r2ShowcaseLayer) {
    r2ShowcaseLayer.classList.remove("visible");
    setTimeout(() => {
      if (!r2ShowcaseActive && r2ShowcaseLayer) {
        r2ShowcaseLayer.innerHTML = "";
      }
    }, 480);
  }
}

function showRoom2InteractablesShowcase(runId) {
  if (!r2ShowcaseLayer || editLayoutMode) return;
  r2ShowcaseLayer.innerHTML = "";
  r2ShowcaseItems = [];

  const banner = document.createElement("div");
  banner.className = "r2-scan-banner";
  banner.innerHTML = `<span class="r2-scan-dot"></span><span>INTERACTIVE OBJECTS DETECTED — HOVER OR CLICK TO EXPLORE</span>`;
  r2ShowcaseLayer.appendChild(banner);

  const hotspots = getRoom2Hotspots();
  let delayIdx = 0;
  hotspots.forEach((h) => {
    // Show one clean speaker badge (speakerR) instead of duplicating on both speakers
    if (h.id === "speakerL") return;
    const cfg = SHOWCASE_CONFIG[h.id];
    if (!cfg) return;

    // Compute quad centroid in 1344x756 scene space
    const cx = (h.quad[0][0] + h.quad[1][0] + h.quad[2][0] + h.quad[3][0]) * 0.25;
    const cy = (h.quad[0][1] + h.quad[1][1] + h.quad[2][1] + h.quad[3][1]) * 0.25;
    const sx = cx + cfg.dx;
    const sy = cy + cfg.dy;

    const card = document.createElement("div");
    card.className = "r2-showcase-card";
    if (h.accent === "red") card.classList.add("accent-red");
    if (h.accent === "emerald") card.classList.add("accent-emerald");
    const subText = h.id === "speakerR" ? (lofiPlaying ? "72 BPM · ON" : "72 BPM · OFF") : cfg.sub;
    const ctaText = h.id === "speakerR" ? (lofiPlaying ? "MUTE ♪" : "PLAY ♪") : cfg.cta;

    card.innerHTML = `
      <div class="r2-sc-head"><span class="r2-sc-dot"></span><span>${cfg.title}</span></div>
      <div class="r2-sc-sub"><span>${subText}</span><span class="r2-sc-cta">${ctaText}</span></div>
    `;

    card.addEventListener("click", (e) => {
      e.stopPropagation();
      if (h.action === "toggleLofi") {
        toggleLofiMusic();
        const subEl = card.querySelector(".r2-sc-sub");
        if (subEl) {
          subEl.innerHTML = `<span>${lofiPlaying ? "72 BPM · ON" : "72 BPM · OFF"}</span><span class="r2-sc-cta">${lofiPlaying ? "MUTE ♪" : "PLAY ♪"}</span>`;
        }
      } else if (h.url) {
        window.open(h.url, "_blank", "noopener,noreferrer");
      }
    });

    r2ShowcaseLayer.appendChild(card);
    r2ShowcaseItems.push({ id: h.id, cardEl: card, sceneX: sx, sceneY: sy });

    const staggerMs = 95 * delayIdx;
    delayIdx += 1;
    const showT = setTimeout(() => {
      if (runId !== r2RunId || !r2ShowcaseActive) return;
      card.classList.add("shown");
      if (typeof playHoverCardSfx === "function") playHoverCardSfx();
    }, 120 + staggerMs);
    r2Timers.push(showT);
  });

  r2ShowcaseActive = true;
  repositionRoom2Showcase();
  requestAnimationFrame(() => {
    if (r2ShowcaseActive && r2ShowcaseLayer) {
      r2ShowcaseLayer.classList.add("visible");
    }
  });
}

function stopRoom2IdleExperience() {
  r2RunId += 1;
  r2Timers.forEach((id) => clearTimeout(id));
  r2Timers = [];
  hideRoom2InteractablesShowcase();
  if (r2DotInterval) {
    clearInterval(r2DotInterval);
    r2DotInterval = null;
  }
  if (gitaRingInterval) {
    clearInterval(gitaRingInterval);
    gitaRingInterval = null;
  }
  if (r2ActiveTypingEl && r2ActiveTypingEl.parentNode) {
    r2ActiveTypingEl.parentNode.removeChild(r2ActiveTypingEl);
  }
  r2ActiveTypingEl = null;
  gitaCallbackOffered = false;
  r2Phase = "idle";
  room2CommsBox.classList.remove("visible", "mode-ig", "mode-gita-call", "has-gita-notif");
  r2ChatMessages.hidden = false;
  r2ChatMessages.innerHTML = "";
  r2Doomscroll.hidden = true;
  if (gitaCallBanner) {
    gitaCallBanner.classList.remove("visible", "under-ig");
    gitaCallBanner.hidden = true;
  }
  r2IgStories.innerHTML = "";
  r2FeedTrack.innerHTML = "";
  doomScrollY = 0;
}

function drawMiniPixelPostArt(canvasEl, kind) {
  const w = 112, h = 44;
  canvasEl.width = w;
  canvasEl.height = h;
  const g = canvasEl.getContext("2d");
  g.imageSmoothingEnabled = false;
  g.fillStyle = "#12175c";
  g.fillRect(0, 0, w, h);

  if (kind === "cat") {
    g.fillStyle = "#1d2578";
    g.fillRect(0, 29, w, 15);
    g.fillStyle = "#293496";
    g.fillRect(0, 28, w, 2);
    // Cozy pixel cat sitting & staring at glowing 14U rack / router
    g.fillStyle = "#0c1044";
    g.fillRect(24, 18, 14, 15);
    g.fillRect(25, 13, 12, 7);
    g.fillRect(25, 9, 3, 4);
    g.fillRect(34, 9, 3, 4);
    g.fillRect(18, 28, 7, 3);
    g.fillRect(16, 25, 3, 4);
    g.fillStyle = "#cfd8ff";
    g.fillRect(28, 15, 2, 2);
    g.fillRect(33, 15, 2, 2);
    // Glowing mini server rack on right
    g.fillStyle = "#283292";
    g.fillRect(68, 12, 24, 21);
    for (let r = 0; r < 4; r++) {
      g.fillStyle = "#131858";
      g.fillRect(71, 15 + r * 4, 18, 3);
      g.fillStyle = r % 2 === 0 ? "#9eb6ff" : "#df7eb8";
      g.fillRect(85, 16 + r * 4, 3, 1);
    }
  } else if (kind === "moon") {
    // Glowing full moon reflected over cyberpunk highway & skyline
    for (let b = 0; b < 11; b++) {
      const bh = 10 + ((b * 9) % 16);
      g.fillStyle = b % 2 === 0 ? "#1b2374" : "#242e8a";
      g.fillRect(b * 10 + 1, 34 - bh, 8, bh);
      g.fillStyle = b % 3 === 0 ? "#c872b8" : "#7c98ff";
      g.fillRect(b * 10 + 3, 34 - bh + 3, 2, 2);
      g.fillRect(b * 10 + 3, 34 - bh + 7, 2, 2);
    }
    g.fillStyle = "#171e68";
    g.fillRect(0, 34, w, 10);
    g.fillStyle = "#d4dcff";
    g.fillRect(76, 5, 14, 14);
    g.fillStyle = "#a4b0f0";
    g.fillRect(79, 8, 4, 3);
    g.fillRect(84, 13, 3, 3);
    // Reflection shimmer on water/road below moon
    g.fillStyle = "rgba(184, 198, 255, 0.55)";
    g.fillRect(77, 36, 12, 2);
    g.fillRect(79, 39, 8, 2);
  } else if (kind === "ramen") {
    // Midnight steaming ramen counter
    g.fillStyle = "#1c2474";
    g.fillRect(0, 30, w, 14);
    g.fillStyle = "#3440a8";
    g.fillRect(36, 22, 40, 11);
    g.fillRect(42, 33, 28, 3);
    g.fillStyle = "#98a8ff";
    g.fillRect(39, 20, 34, 3);
    g.fillStyle = "#df7eb8";
    g.fillRect(45, 18, 9, 4);
    g.fillStyle = "#d8e0ff";
    g.fillRect(60, 18, 8, 4);
    // Rising pixel steam wisps
    g.fillStyle = "rgba(196, 208, 255, 0.72)";
    g.fillRect(46, 8, 2, 8);
    g.fillRect(55, 5, 2, 10);
    g.fillRect(65, 9, 2, 7);
    // Chopsticks resting on bowl
    g.fillStyle = "#c0ccff";
    g.fillRect(64, 15, 26, 2);
  } else if (kind === "chart") {
    // Dark terminal plot with spiking bug bar
    g.fillStyle = "#2b3896";
    g.fillRect(14, 36, 84, 1);
    g.fillRect(14, 6, 1, 30);
    const pts = [30, 27, 29, 22, 25, 17, 20, 10, 14, 7];
    pts.forEach((py, i) => {
      g.fillStyle = i >= 7 ? "#df7eb8" : "#829eff";
      g.fillRect(18 + i * 8, py, 6, 36 - py);
    });
  } else if (kind === "rack") {
    // Glowing 14U server cabinet close-up
    g.fillStyle = "#283294";
    g.fillRect(36, 4, 40, 36);
    g.fillStyle = "#13195c";
    g.fillRect(40, 7, 32, 30);
    for (let r = 0; r < 6; r++) {
      g.fillStyle = "#222c84";
      g.fillRect(42, 9 + r * 4, 28, 3);
      g.fillStyle = r % 2 === 0 ? "#bcc8ff" : "#df7eb8";
      g.fillRect(65, 10 + r * 4, 3, 1);
      g.fillStyle = "#7c98ff";
      g.fillRect(44, 10 + r * 4, 12, 1);
    }
  } else {
    // Rainy cyberpunk city overpass
    for (let b = 0; b < 12; b++) {
      const bh = 12 + ((b * 11) % 22);
      g.fillStyle = b % 2 === 0 ? "#242e88" : "#1c2474";
      g.fillRect(2 + b * 9, 44 - bh, 8, bh);
      g.fillStyle = b % 3 === 0 ? "#c872b8" : "#829eff";
      g.fillRect(4 + b * 9, 44 - bh + 3, 3, 2);
      g.fillRect(4 + b * 9, 44 - bh + 8, 3, 2);
    }
    // Rain streaks
    g.fillStyle = "rgba(182, 198, 255, 0.45)";
    for (let r = 0; r < 14; r++) {
      g.fillRect((r * 19) % w, (r * 7) % 34, 1, 5);
    }
  }
}

function buildDoomscrollFeed() {
  // 1. Build Instagram Stories ring strip at top
  r2IgStories.innerHTML = "";
  IG_STORIES.forEach((st) => {
    const item = document.createElement("div");
    item.className = "r2-ig-story";
    item.innerHTML = `
      <div class="r2-ig-ring ${st.seen ? "seen" : ""}">
        <div class="r2-ig-ring-inner" style="background:${st.color}"></div>
      </div>
      <span class="r2-ig-story-name">${st.name}</span>
    `;
    r2IgStories.appendChild(item);
  });

  // 2. Build Instagram post cards (duplicated twice for seamless infinite doomscrolling)
  r2FeedTrack.innerHTML = "";
  const doubled = [...DOOMSCROLL_POSTS, ...DOOMSCROLL_POSTS];
  doubled.forEach((post, idx) => {
    const card = document.createElement("div");
    card.className = "r2-post";
    card.dataset.autoLike = post.autoLike ? "1" : "0";
    card.dataset.baseLikes = String(post.likes);

    const head = document.createElement("div");
    head.className = "r2-post-head";
    head.innerHTML = `
      <div class="r2-post-user">
        <span class="r2-post-avatar" style="background:${post.color}"></span>
        <div class="r2-post-meta">
          <span class="r2-post-handle">${post.user}</span>
          <span class="r2-post-loc">${post.loc}</span>
        </div>
      </div>
      <span class="r2-post-more">...</span>
    `;
    card.appendChild(head);

    const mediaWrap = document.createElement("div");
    mediaWrap.className = "r2-post-media";
    const cv = document.createElement("canvas");
    drawMiniPixelPostArt(cv, post.media);
    mediaWrap.appendChild(cv);
    const heartPop = document.createElement("div");
    heartPop.className = "r2-ig-heart-pop";
    heartPop.textContent = "♥";
    mediaWrap.appendChild(heartPop);
    card.appendChild(mediaWrap);

    const actions = document.createElement("div");
    actions.className = "r2-ig-actions";
    actions.innerHTML = `
      <div class="r2-ig-actions-left">
        <span class="r2-like">♥</span>
        <span>□</span>
        <span>➤</span>
      </div>
      <span>⌷</span>
    `;
    card.appendChild(actions);

    const likesEl = document.createElement("div");
    likesEl.className = "r2-ig-likes";
    likesEl.textContent = `${post.likes.toLocaleString("en-US")} likes`;
    card.appendChild(likesEl);

    const body = document.createElement("div");
    body.className = "r2-post-body";
    body.innerHTML = `<strong>${post.user}</strong>${post.text} <span class="r2-post-tags">${post.tags}</span>`;
    card.appendChild(body);

    r2FeedTrack.appendChild(card);
  });

  doomScrollY = 0;
  doomPauseUntil = performance.now() + randRange(1800, 2900);
  doomNextStopY = 162;
  doomLastTick = performance.now();
  r2FeedTrack.style.transform = "translateY(0px)";

  requestAnimationFrame(() => {
    doomLoopHeight = Math.max(260, r2FeedTrack.scrollHeight * 0.5);
  });
}

function playGitaRingSfx() {
  if (!ambientOn || !ambCtx || !ambMaster) return;
  const now = ambCtx.currentTime;
  [523.25, 659.25, 783.99].forEach((freq, i) => {
    const t = now + i * 0.09;
    const osc = ambCtx.createOscillator();
    const env = ambCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, t);
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(0.042, t + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
    osc.connect(env).connect(ambMaster);
    osc.start(t);
    osc.stop(t + 0.26);
  });
}

function showGitaCallbackBanner(runId) {
  if (runId !== r2RunId || roomIndex !== 1) return;
  if (r2Phase === "gita-call" || r2Phase === "ch4-outro" || ch4TransitionLaunched) return;
  if (!gitaCallBanner) return;
  gitaCallbackOffered = true;
  room2CommsBox.classList.add("has-gita-notif");
  gitaCallBanner.classList.toggle("under-ig", r2Phase === "doomscroll");
  gitaCallBanner.hidden = false;
  requestAnimationFrame(() => {
    gitaCallBanner.classList.add("visible");
  });
  playGitaRingSfx();
  if (gitaRingInterval) clearInterval(gitaRingInterval);
  gitaRingInterval = setInterval(() => {
    if (runId !== r2RunId || !gitaCallBanner || gitaCallBanner.hidden) {
      clearInterval(gitaRingInterval);
      gitaRingInterval = null;
      return;
    }
    playGitaRingSfx();
  }, 5400);
}

function launchCh3ToCh4Transition() {
  if (ch4TransitionLaunched) return;
  ch4TransitionLaunched = true;
  r2Phase = "ch4-outro";
  if (window.parent && window.parent !== window) {
    window.parent.postMessage({ type: "PORTFOLIO_SCENE_MOOD", mood: "blackout" }, "*");
  }

  // Smoothly fade out Room 2 Lo-Fi & ambient audio into peaceful silence
  try {
    if (lofiCtx && lofiMaster) {
      lofiMaster.gain.cancelScheduledValues(lofiCtx.currentTime);
      lofiMaster.gain.setTargetAtTime(0.0001, lofiCtx.currentTime, 0.55);
    }
    if (ambCtx && ambMaster) {
      ambMaster.gain.cancelScheduledValues(ambCtx.currentTime);
      ambMaster.gain.setTargetAtTime(0.0001, ambCtx.currentTime, 0.55);
    }
  } catch (_) {}

  room2CommsBox.classList.remove("visible");

  if (ch4CinematicOverlay) {
    ch4CinematicOverlay.setAttribute("aria-hidden", "false");
    ch4CinematicOverlay.classList.add("active");
  }

  // Reveal centered epigraph once the screen settles into quiet midnight black
  const t1 = setTimeout(() => {
    if (ch4Epigraph) ch4Epigraph.classList.add("visible");
  }, 2100);

  // Fade out epigraph & bloom gently into warm morning daylight matching Chapter 4's arrival veil
  const t2 = setTimeout(() => {
    if (ch4Epigraph) ch4Epigraph.classList.add("fade-out");
  }, 6300);

  const t3 = setTimeout(() => {
    if (ch4CinematicOverlay) ch4CinematicOverlay.classList.add("dawn-bloom");
    stopLofiMusic();
    stopAmbientSoundscape();
  }, 7400);

  // Seamless handoff into Chapter 4 (Citra — Daytime Café Live2D)
  const t4 = setTimeout(() => {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: "PORTFOLIO_NAV", chapter: 4, instant: true }, "*");
    } else {
      window.location.href = "../ch4-contact/index.html";
    }
  }, 8900);

  r2Timers.push(t1, t2, t3, t4);
}

function acceptGitaCallback() {
  if (roomIndex !== 1 || ch4TransitionLaunched || r2Phase === "gita-call") return;
  if (window.parent && window.parent !== window) {
    window.parent.postMessage({ type: "PORTFOLIO_SCENE_MOOD", mood: "gita-call" }, "*");
  }

  // Immediately interrupt & replace any active group chat or doomscroll cleanly!
  r2RunId += 1;
  const runId = r2RunId;
  r2Timers.forEach((id) => clearTimeout(id));
  r2Timers = [];
  if (r2DotInterval) {
    clearInterval(r2DotInterval);
    r2DotInterval = null;
  }
  if (gitaRingInterval) {
    clearInterval(gitaRingInterval);
    gitaRingInterval = null;
  }
  if (r2ActiveTypingEl && r2ActiveTypingEl.parentNode) {
    r2ActiveTypingEl.parentNode.removeChild(r2ActiveTypingEl);
  }
  r2ActiveTypingEl = null;
  hideRoom2InteractablesShowcase();

  if (gitaCallBanner) {
    gitaCallBanner.classList.remove("visible", "under-ig");
    gitaCallBanner.hidden = true;
  }

  r2Phase = "gita-call";
  room2CommsBox.classList.remove("mode-ig", "has-gita-notif");
  room2CommsBox.classList.add("visible", "mode-gita-call");
  r2HeaderDot.className = "px-dot-r2 gita-live";
  r2HeaderTitle.textContent = "DIRECT // GITA";
  r2StatusTag.className = "px-chat-status";
  r2StatusTag.textContent = "LIVE";
  r2Doomscroll.hidden = true;
  r2ChatMessages.hidden = false;
  r2ChatMessages.innerHTML = "";

  let idx = 0;
  function playNextCallLine() {
    if (runId !== r2RunId || roomIndex !== 1 || r2Phase !== "gita-call") return;
    if (idx >= GITA_CALLBACK_SCRIPT.length) {
      launchCh3ToCh4Transition();
      return;
    }

    const item = GITA_CALLBACK_SCRIPT[idx];
    idx += 1;

    if (item.side === "system") {
      const el = document.createElement("div");
      el.className = "px-msg system";
      el.textContent = item.text;
      r2ChatMessages.appendChild(el);
      r2ChatMessages.scrollTop = r2ChatMessages.scrollHeight;
      if (item.text.includes("CONNECTED")) {
        if (typeof playConnectSfx === "function") playConnectSfx();
      } else if (item.text.includes("ENDED")) {
        r2HeaderDot.className = "px-dot-r2 disconnected";
        r2StatusTag.textContent = "ENDED";
        if (typeof playDisconnectSfx === "function") playDisconnectSfx();
      }
      const nextT = setTimeout(playNextCallLine, item.pause || 1100);
      r2Timers.push(nextT);
      return;
    }

    if (typeof playTypingTickSfx === "function") playTypingTickSfx(item.side);
    const bubble = document.createElement("div");
    bubble.className = `px-msg ${item.side} typing-bubble`;
    bubble.textContent = ".";
    r2ChatMessages.appendChild(bubble);
    r2ChatMessages.scrollTop = r2ChatMessages.scrollHeight;
    r2ActiveTypingEl = bubble;

    r2StatusTag.className = "px-chat-status";
    if (item.side === "gita") {
      r2StatusTag.textContent = "GITA...";
      r2StatusTag.classList.add("typing-gita");
    } else {
      r2StatusTag.textContent = "TYPING...";
      r2StatusTag.classList.add("typing-char");
    }

    let dots = 1;
    r2DotInterval = setInterval(() => {
      if (runId !== r2RunId) return;
      dots = (dots % 3) + 1;
      bubble.textContent = ".".repeat(dots);
    }, 200);

    const typingMs =
      item.side === "outgoing"
        ? randRange(750, 1200)
        : 850 + Math.min(1650, Math.round(item.text.length * 19));

    const revealT = setTimeout(() => {
      if (runId !== r2RunId || r2Phase !== "gita-call") return;
      if (r2DotInterval) {
        clearInterval(r2DotInterval);
        r2DotInterval = null;
      }
      bubble.classList.remove("typing-bubble");
      bubble.innerHTML = "";
      if (item.sender) {
        const tag = document.createElement("span");
        tag.className = "px-msg-sender";
        tag.textContent = item.sender;
        bubble.appendChild(tag);
      }
      bubble.appendChild(document.createTextNode(item.text));
      if (typeof playCommsMsgSfx === "function") playCommsMsgSfx(item.side);
      r2ActiveTypingEl = null;
      r2StatusTag.className = "px-chat-status";
      r2StatusTag.textContent = "LIVE";
      r2ChatMessages.scrollTop = r2ChatMessages.scrollHeight;

      const readPauseMs = 1550 + Math.min(2100, Math.round(item.text.length * 22));
      const nextT = setTimeout(playNextCallLine, readPauseMs);
      r2Timers.push(nextT);
    }, typingMs);
    r2Timers.push(revealT);
  }

  playNextCallLine();
}

function enterRoom2Doomscroll(runId) {
  if (runId !== r2RunId) return;
  r2Phase = "doomscroll";
  room2CommsBox.classList.remove("mode-gita-call");
  room2CommsBox.classList.add("mode-ig");
  if (gitaCallBanner && gitaCallbackOffered) {
    room2CommsBox.classList.add("has-gita-notif");
    gitaCallBanner.hidden = false;
    gitaCallBanner.classList.add("visible", "under-ig");
  }
  r2HeaderDot.className = "px-dot-r2 feed-live";
  r2HeaderTitle.textContent = "INSTAPX";
  r2StatusTag.className = "px-chat-status";
  r2StatusTag.textContent = "IG";
  r2ChatMessages.hidden = true;
  r2Doomscroll.hidden = false;
  if (!editLayoutMode && roomIndex === 1) {
    room2CommsBox.classList.add("visible");
  }
  buildDoomscrollFeed();
  // Recalculate endless loop height once the portrait smartphone CSS transition settles
  const recalcT = setTimeout(() => {
    if (runId !== r2RunId || r2Phase !== "doomscroll") return;
    doomLoopHeight = Math.max(240, r2FeedTrack.scrollHeight * 0.5);
  }, 500);
  r2Timers.push(recalcT);

  // If visitor skipped straight to doomscroll before 30s elapsed, ensure Gita still calls after 30s!
  if (!gitaCallbackOffered) {
    const gitaFallbackTimer = setTimeout(() => {
      showGitaCallbackBanner(runId);
    }, GITA_CALLBACK_DELAY_MS);
    r2Timers.push(gitaFallbackTimer);
  }
}

function updateRoom2Doomscroll(nowMs) {
  if (r2Phase !== "doomscroll" || r2Doomscroll.hidden || editLayoutMode) {
    doomLastTick = nowMs;
    return;
  }
  const dt = Math.min(0.05, Math.max(0, (nowMs - doomLastTick) / 1000));
  doomLastTick = nowMs;

  if (doomLoopHeight <= 260 && r2FeedTrack.scrollHeight > 520) {
    doomLoopHeight = r2FeedTrack.scrollHeight * 0.5;
  }

  if (nowMs < doomPauseUntil) return;

  // Natural thumb-swipe scrolling (~66px/s) pausing on each Instagram post with random human dwell time
  doomScrollY += 66 * dt;
  if (doomScrollY >= doomNextStopY) {
    // Sometimes linger 2.4–4.2s to look at a post, sometimes quickly flick past (~0.9–1.5s)
    const quickSkip = Math.random() < 0.28;
    doomPauseUntil = nowMs + (quickSkip ? randRange(850, 1500) : randRange(2300, 4100));
    doomNextStopY = doomScrollY + randRange(148, 178);

    // Occasionally double-tap a visible Instagram post photo (brief center heart pop + increment likes!)
    const cards = r2FeedTrack.children;
    for (let i = 0; i < cards.length; i++) {
      const c = cards[i];
      const topRel = c.offsetTop - doomScrollY;
      if (topRel >= -24 && topRel <= 85 && c.dataset.autoLike === "1") {
        const likeEl = c.querySelector(".r2-like");
        if (likeEl && !likeEl.classList.contains("liked")) {
          likeEl.classList.add("liked");
          const popEl = c.querySelector(".r2-ig-heart-pop");
          const countEl = c.querySelector(".r2-ig-likes");
          const base = Number(c.dataset.baseLikes || 0);
          if (countEl && base > 0) countEl.textContent = `${(base + 1).toLocaleString("en-US")} likes`;
          if (popEl) {
            popEl.classList.add("show");
            setTimeout(() => popEl.classList.remove("show"), 520);
          }
          break;
        }
      }
    }
  }

  if (doomScrollY >= doomLoopHeight) {
    doomScrollY -= doomLoopHeight;
    doomNextStopY = doomScrollY + 162;
    Array.from(r2FeedTrack.querySelectorAll(".r2-post")).forEach((c) => {
      const likeEl = c.querySelector(".r2-like.liked");
      if (likeEl) likeEl.classList.remove("liked");
      const countEl = c.querySelector(".r2-ig-likes");
      const base = Number(c.dataset.baseLikes || 0);
      if (countEl && base > 0) countEl.textContent = `${base.toLocaleString("en-US")} likes`;
    });
  }

  r2FeedTrack.style.transform = `translateY(-${Math.round(doomScrollY)}px)`;
}

function startRoom2IdleExperience() {
  stopRoom2IdleExperience();
  const runId = r2RunId;
  r2Phase = "chat";
  room2CommsBox.classList.remove("mode-ig");
  r2HeaderDot.className = "px-dot-r2";
  r2HeaderTitle.textContent = "GROUP // RARA · LULU";
  r2StatusTag.className = "px-chat-status";
  r2StatusTag.textContent = "LIVE";
  r2ChatMessages.hidden = false;
  r2Doomscroll.hidden = true;

  // Step 1: Immediately showcase all interactive Room 2 objects with floating cards
  // so visitors have generous time to see every clickable item BEFORE LULU joins (~8.5s)!
  showRoom2InteractablesShowcase(runId);

  // Step 2: When LULU enters the channel, fade out showcase cards and open the group chat
  const openTimer = setTimeout(() => {
    if (runId !== r2RunId || roomIndex !== 1) return;
    hideRoom2InteractablesShowcase();
    if (!editLayoutMode) room2CommsBox.classList.add("visible");

    // Schedule Gita's persistent purple incoming call 30 seconds into the conversation!
    const gitaCallTimer = setTimeout(() => {
      showGitaCallbackBanner(runId);
    }, GITA_CALLBACK_DELAY_MS);
    r2Timers.push(gitaCallTimer);

    let idx = 0;
    function playNextLine() {
      if (runId !== r2RunId || roomIndex !== 1) return;
      if (idx >= ROOM2_IDLE_SCRIPT.length) {
        enterRoom2Doomscroll(runId);
        return;
      }

      const item = ROOM2_IDLE_SCRIPT[idx];
      idx += 1;

      if (item.side === "system") {
        const el = document.createElement("div");
        el.className = "px-msg system";
        el.textContent = item.text;
        r2ChatMessages.appendChild(el);
        r2ChatMessages.scrollTop = r2ChatMessages.scrollHeight;

        if (item.text.includes("JOINED")) {
          if (typeof playConnectSfx === "function") playConnectSfx();
        } else if (item.text.includes("LULU DISCONNECTED")) {
          r2HeaderTitle.textContent = "GROUP // RARA";
          if (typeof playDisconnectSfx === "function") playDisconnectSfx();
        } else if (item.text.includes("RARA DISCONNECTED")) {
          r2HeaderDot.className = "px-dot-r2 disconnected";
          r2HeaderTitle.textContent = "GROUP // 00";
          r2StatusTag.className = "px-chat-status";
          r2StatusTag.textContent = "OFFLINE";
          if (typeof playDisconnectSfx === "function") playDisconnectSfx();
        }

        const sysWait = (item.pause || 1400) + randRange(350, 950);
        const nextT = setTimeout(playNextLine, sysWait);
        r2Timers.push(nextT);
        return;
      }

      // Show animated "..." typing bubble on the active speaker's side
      if (typeof playTypingTickSfx === "function") playTypingTickSfx(item.side);
      const bubble = document.createElement("div");
      bubble.className = `px-msg ${item.side} typing-bubble`;
      bubble.textContent = ".";
      r2ChatMessages.appendChild(bubble);
      r2ChatMessages.scrollTop = r2ChatMessages.scrollHeight;
      r2ActiveTypingEl = bubble;

      r2StatusTag.className = "px-chat-status";
      if (item.side === "incoming") {
        r2StatusTag.textContent = "RARA...";
        r2StatusTag.classList.add("typing-rara");
      } else if (item.side === "lulu") {
        r2StatusTag.textContent = "LULU...";
        r2StatusTag.classList.add("typing-lulu");
      } else {
        r2StatusTag.textContent = "TYPING...";
        r2StatusTag.classList.add("typing-char");
      }

      let dots = 1;
      r2DotInterval = setInterval(() => {
        if (runId !== r2RunId) return;
        dots = (dots % 3) + 1;
        bubble.textContent = ".".repeat(dots);
      }, 210);

      // Humanized typing duration scaled to text length + random natural cadence
      const typingMs =
        item.side === "outgoing"
          ? randRange(950, 1650)
          : 1050 + Math.min(2100, Math.round(item.text.length * 24)) + randRange(200, 900);

      const revealT = setTimeout(() => {
        if (runId !== r2RunId) return;
        if (r2DotInterval) {
          clearInterval(r2DotInterval);
          r2DotInterval = null;
        }
        bubble.classList.remove("typing-bubble");
        bubble.innerHTML = "";
        if (item.sender) {
          const tag = document.createElement("span");
          tag.className = "px-msg-sender";
          tag.textContent = item.sender;
          bubble.appendChild(tag);
        }
        bubble.appendChild(document.createTextNode(item.text));
        if (typeof playCommsMsgSfx === "function") playCommsMsgSfx(item.side);
        r2ActiveTypingEl = null;
        r2StatusTag.className = "px-chat-status";
        r2StatusTag.textContent = "LIVE";
        r2ChatMessages.scrollTop = r2ChatMessages.scrollHeight;

        // Generous humanized reading pause + random delay so every message is comfortable to read!
        const nextItem = ROOM2_IDLE_SCRIPT[idx];
        const charExtraThink = nextItem && nextItem.side === "outgoing" ? randRange(1200, 2100) : 0;
        const readPauseMs =
          1750 + Math.min(2400, Math.round(item.text.length * 26)) + randRange(450, 1650) + charExtraThink;

        const nextT = setTimeout(playNextLine, readPauseMs);
        r2Timers.push(nextT);
      }, typingMs);
      r2Timers.push(revealT);
    }

    playNextLine();
  }, 8500);
  r2Timers.push(openTimer);
}

// Draw crisp 30%-opacity pixelated holographic optic wire from Room 2 idle comms box to balcony character's eye
function drawRoom2OpticWire(t) {
  if (roomIndex !== 1 || roomTransition || editLayoutMode || r2Phase === "idle") return;
  if (!room2CommsBox.classList.contains("visible")) return;

  const rect = room2CommsBox.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;

  // Compute balcony character's current eye position in 1344x756 Room 2 coordinates (tracks drag/scale/rotate/flip!)
  const ch = room2Layout.char;
  const drawH = Math.round(BALCONY_CHAR.drawH * ch.scale);
  const s = drawH / BALCONY_CHAR.srcH;
  const chItem = {
    x: Math.round(ch.footX - BALCONY_CHAR.anchorX * s),
    y: Math.round(ch.footY - BALCONY_CHAR.anchorY * s),
    scale: ch.scale,
    rot: ch.rot || 0,
    flip: Boolean(ch.flip),
  };
  const [ex, ey] = transformLocalPoint(
    BALCONY_EYE_LOCAL[0] * 2,
    BALCONY_EYE_LOCAL[1] * 2,
    chItem,
    BALCONY_CHAR.srcW * 2,
    BALCONY_CHAR.srcH * 2
  );

  const boxRight = viewportToScene(rect.right, rect.top + Math.min(34, rect.height * 0.25));
  const boxLeft  = viewportToScene(rect.left,  rect.top + Math.min(34, rect.height * 0.25));
  const boxCenterX = (boxLeft.x + boxRight.x) * 0.5;
  const boxIsLeft = boxCenterX <= ex;
  const bx = boxIsLeft ? boxRight.x : boxLeft.x;
  const by = boxRight.y;

  const step = 3;
  const dy = by - ey;
  const diagLen = Math.min(Math.abs(bx - ex) * 0.42, Math.abs(dy));
  const elbowX = boxIsLeft ? ex - diagLen : ex + diagLen;
  const elbowY = by;

  const glitchDip = Math.sin(t * 19.3) * Math.sin(t * 4.7) > 0.72 ? 0.42 : 1.0;
  const shimmer = 0.92 + 0.12 * Math.sin(t * 8.5);
  const lineAlpha = Math.max(0.08, Math.min(0.42, 0.30 * shimmer * glitchDip));
  const nodeAlpha = Math.max(0.14, Math.min(0.52, 0.38 * shimmer * glitchDip));

  const isGitaCallActive = r2Phase === "gita-call";
  const lineColor = isGitaCallActive
    ? `rgba(192, 132, 252, ${Math.min(0.55, lineAlpha * 1.35).toFixed(3)})`
    : `rgba(142, 174, 255, ${lineAlpha.toFixed(3)})`;
  const nodeColor = isGitaCallActive
    ? `rgba(226, 190, 255, ${Math.min(0.68, nodeAlpha * 1.35).toFixed(3)})`
    : `rgba(182, 206, 255, ${nodeAlpha.toFixed(3)})`;

  function drawR2PixLine(x0, y0, x1, y1, col) {
    let gx0 = Math.round(x0 / step);
    let gy0 = Math.round(y0 / step);
    const gx1 = Math.round(x1 / step);
    const gy1 = Math.round(y1 / step);
    const ddx = Math.abs(gx1 - gx0);
    const ddy = Math.abs(gy1 - gy0);
    const sx = gx0 < gx1 ? 1 : -1;
    const sy = gy0 < gy1 ? 1 : -1;
    let err = ddx - ddy;
    r2x.fillStyle = col;
    while (true) {
      r2x.fillRect(gx0 * step, gy0 * step, step, step);
      if (gx0 === gx1 && gy0 === gy1) break;
      const e2 = err * 2;
      if (e2 > -ddy) { err -= ddy; gx0 += sx; }
      if (e2 < ddx) { err += ddx; gy0 += sy; }
    }
  }

  r2x.save();
  drawR2PixLine(ex, ey, elbowX, elbowY, lineColor);
  drawR2PixLine(elbowX, elbowY, bx, by, lineColor);

  // Secondary PURPLE holographic optic wire connecting Citra's eye to Gita's wire notification directly below the chat!
  if (gitaCallBanner && !gitaCallBanner.hidden && gitaCallBanner.classList.contains("visible")) {
    const gRect = gitaCallBanner.getBoundingClientRect();
    if (gRect.width > 0 && gRect.height > 0) {
      const gRight = viewportToScene(gRect.right, gRect.top + gRect.height * 0.5);
      const gLeft  = viewportToScene(gRect.left,  gRect.top + gRect.height * 0.5);
      const gIsLeft = ((gLeft.x + gRight.x) * 0.5) <= ex;
      const gx = gIsLeft ? gRight.x : gLeft.x;
      const gy = gRight.y;
      const gDy = gy - ey;
      const gDiag = Math.min(Math.abs(gx - ex) * 0.40, Math.abs(gDy));
      const gElbowX = gIsLeft ? ex - gDiag : ex + gDiag;
      const gElbowY = gy;

      const gPulse = 0.86 + 0.22 * Math.sin(t * 6.4);
      const gLineA = Math.max(0.18, Math.min(0.62, 0.44 * gPulse * glitchDip));
      const gNodeA = Math.max(0.28, Math.min(0.76, 0.58 * gPulse * glitchDip));
      const gLineCol = `rgba(192, 132, 252, ${gLineA.toFixed(3)})`;
      const gNodeCol = `rgba(233, 213, 255, ${gNodeA.toFixed(3)})`;

      drawR2PixLine(ex, ey, gElbowX, gElbowY, gLineCol);
      drawR2PixLine(gElbowX, gElbowY, gx, gy, gLineCol);

      const ngx = Math.round(gx / step) * step;
      const ngy = Math.round(gy / step) * step;
      r2x.fillStyle = gNodeCol;
      r2x.fillRect(ngx - step, ngy - step, step * 2, step * 2);
    }
  }

  const nex = Math.round(ex / step) * step;
  const ney = Math.round(ey / step) * step;
  r2x.fillStyle = nodeColor;
  r2x.fillRect(nex - step * 2, ney - step * 2, step * 5, step);
  r2x.fillRect(nex - step * 2, ney + step * 2, step * 5, step);
  r2x.fillRect(nex - step * 2, ney - step, step, step * 3);
  r2x.fillRect(nex + step * 2, ney - step, step, step * 3);

  const nbx = Math.round(bx / step) * step;
  const nby = Math.round(by / step) * step;
  r2x.fillRect(nbx - step, nby - step, step * 2, step * 2);
  r2x.restore();
}

function getBalconyIdleState(nowMs) {
  let rem = nowMs % BALCONY_IDLE_CYCLE_MS;
  for (let i = 0; i < BALCONY_IDLE_SEQUENCE.length; i++) {
    const step = BALCONY_IDLE_SEQUENCE[i];
    if (rem < step.dur) {
      return {
        frame: step.frame,
        emberBoost: step.emberBoost,
        stepFrac: rem / step.dur,
      };
    }
    rem -= step.dur;
  }
  return { frame: 0, emberBoost: 0.72, stepFrac: 0 };
}

function drawFloorReflection(spriteImg, drawX, drawY, drawW, drawH, floorY, maxAlpha = 0.26) {
  const reflH = Math.min(reflCanvas.height, Math.round(drawH * 0.65));
  const useW = Math.min(reflCanvas.width, drawW);
  if (useW <= 0 || reflH <= 0) return;

  rfx.clearRect(0, 0, reflCanvas.width, reflCanvas.height);
  rfx.save();
  rfx.imageSmoothingEnabled = false;
  rfx.translate(0, reflH);
  rfx.scale(1, -reflH / drawH);
  rfx.drawImage(spriteImg, 0, 0, drawW, drawH);
  rfx.restore();

  rfx.save();
  rfx.globalCompositeOperation = "destination-in";
  const maskGrad = rfx.createLinearGradient(0, 0, 0, reflH * 0.76);
  maskGrad.addColorStop(0, `rgba(255, 255, 255, ${maxAlpha})`);
  maskGrad.addColorStop(0.55, `rgba(255, 255, 255, ${(maxAlpha * 0.38).toFixed(3)})`);
  maskGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
  rfx.fillStyle = maskGrad;
  rfx.fillRect(0, 0, useW, reflH);
  rfx.restore();

  r2x.save();
  r2x.imageSmoothingEnabled = false;
  r2x.drawImage(reflCanvas, 0, 0, useW, reflH, drawX, floorY - 2, useW, reflH);
  r2x.restore();
}

function withObjectTransform(ctx2d, x, y, w, h, rotDeg, flip, drawFn) {
  ctx2d.save();
  const cx = x + w * 0.5;
  const cy = y + h * 0.5;
  ctx2d.translate(cx, cy);
  if (rotDeg) ctx2d.rotate((rotDeg * Math.PI) / 180);
  if (flip) ctx2d.scale(-1, 1);
  ctx2d.translate(-w * 0.5, -h * 0.5);
  drawFn();
  ctx2d.restore();
}

function drawRoom2ObjectByKey(key, nowMs, t) {
  const item = room2Layout[key];
  if (!item || item.visible === false) return;

  // Generic Decor Props (poster, neon, shelf, vinyl, guitar, cat, books, snacks)
  if (ROOM2_DECOR_PROPS[key]) {
    const img = layerImgs[key];
    if (!img) return;
    const meta = ROOM2_DECOR_PROPS[key];
    const pw = Math.round(meta.w * item.scale);
    const ph = Math.round(meta.h * item.scale);

    withObjectTransform(r2x, item.x, item.y, pw, ph, item.rot, item.flip, () => {
      if (meta.glow) {
        r2x.save();
        r2x.globalCompositeOperation = "lighter";
        const gx = pw * 0.5;
        const gy = ph * 0.5;
        const gr = Math.round(Math.max(pw, ph) * 0.85);
        const pulse = 0.88 + 0.12 * Math.sin(t * 2.4);
        const grad = r2x.createRadialGradient(gx, gy, 4, gx, gy, gr);
        grad.addColorStop(0, meta.glow);
        grad.addColorStop(1, "rgba(60, 70, 200, 0)");
        r2x.globalAlpha = pulse;
        r2x.fillStyle = grad;
        r2x.fillRect(gx - gr, gy - gr, gr * 2, gr * 2);
        r2x.restore();
      }
      if (meta.shadow) {
        r2x.save();
        const sx = pw * 0.5;
        const sy = ph * 0.90;
        const sr = Math.round(pw * 0.54);
        const sh = r2x.createRadialGradient(sx, sy, 3, sx, sy, sr);
        sh.addColorStop(0, "rgba(6, 8, 36, 0.52)");
        sh.addColorStop(0.7, "rgba(6, 8, 36, 0.20)");
        sh.addColorStop(1, "rgba(6, 8, 36, 0)");
        r2x.fillStyle = sh;
        r2x.fillRect(sx - sr, sy - 12, sr * 2, 24);
        r2x.restore();
      }
      r2x.imageSmoothingEnabled = false;
      r2x.drawImage(img, 0, 0, pw, ph);
    });
    return;
  }

  if (key === "tv" && layerImgs.tv) {
    const tvW = Math.round(ROOM2_TV_BASE.w * item.scale);
    const tvH = Math.round(ROOM2_TV_BASE.h * item.scale);
    renderWallTvLinearReg(t);
    withObjectTransform(r2x, item.x, item.y, tvW, tvH, item.rot, item.flip, () => {
      r2x.save();
      r2x.globalCompositeOperation = "lighter";
      const tgX = tvW * 0.50;
      const tgY = tvH * 0.50;
      const tgR = Math.round(112 * item.scale);
      const tvGlow = r2x.createRadialGradient(tgX, tgY, 12, tgX, tgY, tgR);
      tvGlow.addColorStop(0, "rgba(128, 142, 255, 0.12)");
      tvGlow.addColorStop(0.55, "rgba(92, 96, 235, 0.05)");
      tvGlow.addColorStop(1, "rgba(32, 38, 150, 0)");
      r2x.fillStyle = tvGlow;
      r2x.fillRect(tgX - tgR, tgY - tgR, tgR * 2, tgR * 2);
      r2x.restore();

      r2x.imageSmoothingEnabled = false;
      r2x.drawImage(layerImgs.tv, 0, 0, tvW, tvH);
      r2x.drawImage(
        tvMon.dstCanvas,
        Math.round(tvMon.minX * item.scale),
        Math.round(tvMon.minY * item.scale),
        Math.round(tvMon.drawW * item.scale),
        Math.round(tvMon.drawH * item.scale)
      );
    });
    return;
  }

  if (key === "rack" && layerImgs.serverRack) {
    const rkW = Math.round(ROOM2_RACK_BASE.w * item.scale);
    const rkH = Math.round(ROOM2_RACK_BASE.h * item.scale);
    if (!item.rot && !item.flip) {
      drawFloorReflection(layerImgs.serverRack, item.x, item.y, rkW, rkH, item.y + Math.round(rkH * 0.90), 0.18);
    }
    withObjectTransform(r2x, item.x, item.y, rkW, rkH, item.rot, item.flip, () => {
      r2x.save();
      const shCx = rkW * 0.50;
      const shCy = rkH * 0.90;
      const shR = Math.round(58 * item.scale);
      const rackShade = r2x.createRadialGradient(shCx, shCy, 6, shCx, shCy, shR);
      rackShade.addColorStop(0, "rgba(6, 7, 32, 0.56)");
      rackShade.addColorStop(0.7, "rgba(6, 7, 32, 0.22)");
      rackShade.addColorStop(1, "rgba(6, 7, 32, 0)");
      r2x.fillStyle = rackShade;
      r2x.fillRect(shCx - shR, shCy - 18, shR * 2, 36);
      r2x.restore();

      r2x.imageSmoothingEnabled = false;
      r2x.drawImage(layerImgs.serverRack, 0, 0, rkW, rkH);

      const ledSz = Math.max(2, Math.round(2 * item.scale));
      r2x.save();
      RACK_LEDS_LOCAL.forEach(([lx, ly, col], idx) => {
        const freq = 2.1 + (idx % 5) * 1.7;
        const phase = idx * 1.93;
        const wave = Math.sin(t * freq + phase) * Math.sin(t * (freq * 0.43) + idx);
        const isSteady = idx === 12 || idx === 14 || idx === 17 || idx === 20;
        const on = isSteady || wave > -0.15;
        if (!on) return;
        const bright = isSteady || wave > 0.48;
        if (col === "cyan") r2x.fillStyle = bright ? "#bcc8ff" : "#6a7ee6";
        else if (col === "amber") r2x.fillStyle = bright ? "#d4a4e8" : "#8860b8";
        else if (col === "pink") r2x.fillStyle = bright ? "#df7eb8" : "#9c4a86";
        else r2x.fillStyle = bright ? "#88a0ff" : "#4b5ed4";
        r2x.fillRect(Math.round(lx * item.scale), Math.round(ly * item.scale), ledSz, ledSz);
      });
      r2x.restore();
    });
    return;
  }

  if (key === "desk" && layerImgs.desk) {
    const dkW = Math.round(ROOM2_DESK_BASE.w * item.scale);
    const dkH = Math.round(ROOM2_DESK_BASE.h * item.scale);
    renderTopMonitorPavita(t);
    renderBottomMonitorHoax(t);
    withObjectTransform(r2x, item.x, item.y, dkW, dkH, item.rot, item.flip, () => {
      r2x.save();
      const legLocal = [
        [26, 360, 28],
        [90, 378, 32],
        [284, 306, 26],
        [350, 330, 28],
      ];
      legLocal.forEach(([lx, ly, lr]) => {
        const sx = lx * item.scale;
        const sy = ly * item.scale;
        const sr = lr * item.scale;
        const g = r2x.createRadialGradient(sx, sy, 2, sx, sy, sr);
        g.addColorStop(0, "rgba(5, 6, 30, 0.56)");
        g.addColorStop(1, "rgba(5, 6, 30, 0)");
        r2x.fillStyle = g;
        r2x.fillRect(sx - sr, sy - 8, sr * 2, 18);
      });
      r2x.restore();

      r2x.save();
      r2x.globalCompositeOperation = "lighter";
      const wgX = 198 * item.scale;
      const wgY = 92 * item.scale;
      const wgR = 122 * item.scale;
      const wallGlow = r2x.createRadialGradient(wgX, wgY, 10, wgX, wgY, wgR);
      wallGlow.addColorStop(0, "rgba(92, 168, 255, 0.14)");
      wallGlow.addColorStop(0.55, "rgba(110, 88, 255, 0.06)");
      wallGlow.addColorStop(1, "rgba(40, 60, 180, 0)");
      r2x.fillStyle = wallGlow;
      r2x.fillRect(wgX - wgR, wgY - wgR, wgR * 2, wgR * 2);
      r2x.restore();

      r2x.imageSmoothingEnabled = false;
      r2x.drawImage(layerImgs.desk, 0, 0, dkW, dkH);
      r2x.drawImage(
        topMon.dstCanvas,
        Math.round(topMon.minX * item.scale),
        Math.round(topMon.minY * item.scale),
        Math.round(topMon.drawW * item.scale),
        Math.round(topMon.drawH * item.scale)
      );
      r2x.drawImage(
        botMon.dstCanvas,
        Math.round(botMon.minX * item.scale),
        Math.round(botMon.minY * item.scale),
        Math.round(botMon.drawW * item.scale),
        Math.round(botMon.drawH * item.scale)
      );

      r2x.save();
      r2x.globalCompositeOperation = "lighter";
      const dgX = 200 * item.scale;
      const dgY = 236 * item.scale;
      const dgR = 72 * item.scale;
      const deskGlow = r2x.createRadialGradient(dgX, dgY, 6, dgX, dgY, dgR);
      deskGlow.addColorStop(0, "rgba(104, 178, 255, 0.12)");
      deskGlow.addColorStop(0.6, "rgba(255, 86, 128, 0.04)");
      deskGlow.addColorStop(1, "rgba(40, 60, 180, 0)");
      r2x.fillStyle = deskGlow;
      r2x.fillRect(dgX - dgR, dgY - dgR, dgR * 2, dgR * 2);
      r2x.restore();

      if (lofiPlaying) {
        lofiBeatPulse *= 0.90;
        const p = Math.max(0.15, lofiBeatPulse);
        r2x.save();
        SPEAKER_CONES_LOCAL.forEach(([cx, cy], sIdx) => {
          const sx = cx * item.scale;
          const sy = cy * item.scale;
          r2x.strokeStyle = `rgba(178, 198, 255, ${(0.28 + p * 0.45).toFixed(3)})`;
          r2x.lineWidth = 2;
          const ringR = (6 + p * 7) * item.scale;
          r2x.strokeRect(Math.round(sx - ringR), Math.round(sy - ringR), Math.round(ringR * 2), Math.round(ringR * 2));
          for (let n = 0; n < 2; n++) {
            const phase = (t * 0.55 + sIdx * 0.45 + n * 0.5) % 1;
            const nx = Math.round(sx + Math.sin(t * 2.4 + n * 2.1 + sIdx) * 10 * item.scale);
            const ny = Math.round(sy - (18 + phase * 44) * item.scale);
            const alpha = Math.sin(phase * Math.PI) * 0.85;
            r2x.fillStyle = n === 0
              ? `rgba(186, 204, 255, ${alpha.toFixed(3)})`
              : `rgba(255, 214, 92, ${(alpha * 0.85).toFixed(3)})`;
            r2x.font = `${Math.max(8, Math.round(10 * item.scale))}px "Press Start 2P", monospace`;
            r2x.fillText(n === 0 ? "♪" : "♫", nx, ny);
          }
        });
        r2x.restore();
      }
    });
    return;
  }

  if (key === "chair" && layerImgs.chair) {
    const crW = Math.round(ROOM2_CHAIR_BASE.w * item.scale);
    const crH = Math.round(ROOM2_CHAIR_BASE.h * item.scale);
    withObjectTransform(r2x, item.x, item.y, crW, crH, item.rot, item.flip, () => {
      r2x.save();
      const csx = crW * 0.52;
      const csy = crH * 0.94;
      const csr = Math.round(48 * item.scale);
      const chairShade = r2x.createRadialGradient(csx, csy, 4, csx, csy, csr);
      chairShade.addColorStop(0, "rgba(6, 8, 36, 0.58)");
      chairShade.addColorStop(0.7, "rgba(6, 8, 36, 0.22)");
      chairShade.addColorStop(1, "rgba(6, 8, 36, 0)");
      r2x.fillStyle = chairShade;
      r2x.fillRect(csx - csr, csy - 14, csr * 2, 28);
      r2x.restore();
      r2x.imageSmoothingEnabled = false;
      r2x.drawImage(layerImgs.chair, 0, 0, crW, crH);
    });
    return;
  }

  if (key === "char") {
    const idle = getBalconyIdleState(nowMs);
    const sprite = balconyImgs[idle.frame];
    if (!sprite) return;
    const drawH = Math.round(BALCONY_CHAR.drawH * item.scale);
    const s = drawH / BALCONY_CHAR.srcH;
    const drawW = Math.round(BALCONY_CHAR.srcW * s);
    const drawX = Math.round(item.footX - BALCONY_CHAR.anchorX * s);
    const drawY = Math.round(item.footY - BALCONY_CHAR.anchorY * s);

    if (!item.rot && !item.flip) {
      drawFloorReflection(sprite, drawX, drawY, drawW, drawH, item.footY, 0.30);
    }

    r2x.save();
    const shoeR = Math.round(36 * item.scale);
    const shoeShadow = r2x.createRadialGradient(item.footX, item.footY + 1, 4, item.footX, item.footY + 1, shoeR);
    shoeShadow.addColorStop(0, "rgba(5, 7, 26, 0.62)");
    shoeShadow.addColorStop(0.65, "rgba(5, 7, 26, 0.24)");
    shoeShadow.addColorStop(1, "rgba(5, 7, 26, 0)");
    r2x.fillStyle = shoeShadow;
    r2x.fillRect(item.footX - shoeR - 2, item.footY - 8, shoeR * 2 + 4, 18);
    r2x.restore();

    withObjectTransform(r2x, drawX, drawY, drawW, drawH, item.rot, item.flip, () => {
      r2x.imageSmoothingEnabled = false;
      r2x.drawImage(sprite, 0, 0, drawW, drawH);
      const tip = BALCONY_EMBER_TIPS[idle.frame];
      if (tip) {
        const ex = Math.round(tip[0] * s);
        const ey = Math.round(tip[1] * s);
        const pulse = 0.80 + 0.20 * Math.sin(t * 7.2);
        const dragFlare = idle.frame === 2 ? Math.sin(idle.stepFrac * Math.PI) * 0.35 : 0;
        const glow = Math.min(1.15, idle.emberBoost * pulse + dragFlare);
        r2x.save();
        r2x.globalCompositeOperation = "lighter";
        const rOuter = (5 + glow * 5) * item.scale;
        const g = r2x.createRadialGradient(ex + 1, ey + 1, 0, ex + 1, ey + 1, rOuter);
        g.addColorStop(0, `rgba(255, 162, 68, ${(0.55 * glow).toFixed(3)})`);
        g.addColorStop(0.5, `rgba(255, 78, 28, ${(0.22 * glow).toFixed(3)})`);
        g.addColorStop(1, "rgba(255, 40, 15, 0)");
        r2x.fillStyle = g;
        r2x.fillRect(ex - rOuter, ey - rOuter, rOuter * 2 + 2, rOuter * 2 + 2);
        const coreSz = Math.max(2, Math.round(2 * item.scale));
        r2x.fillStyle = glow > 0.95 ? "#ffe596" : "#ff9b42";
        r2x.fillRect(ex, ey, coreSz, coreSz);
        r2x.restore();
      }
    });
    return;
  }

  if (key === "sofa" && layerImgs.sofa) {
    const sfW = Math.round(ROOM2_SOFA_BASE.w * item.scale);
    const sfH = Math.round(ROOM2_SOFA_BASE.h * item.scale);
    withObjectTransform(r2x, item.x, item.y, sfW, sfH, item.rot, item.flip, () => {
      r2x.save();
      const ssx = sfW * 0.48;
      const ssy = sfH * 0.84;
      const ssr = Math.round(120 * item.scale);
      const sofaShade = r2x.createRadialGradient(ssx, ssy, 14, ssx, ssy, ssr);
      sofaShade.addColorStop(0, "rgba(6, 8, 36, 0.56)");
      sofaShade.addColorStop(0.65, "rgba(6, 8, 36, 0.24)");
      sofaShade.addColorStop(1, "rgba(6, 8, 36, 0)");
      r2x.fillStyle = sofaShade;
      r2x.fillRect(ssx - ssr, ssy - 32, ssr * 2, 66);
      r2x.restore();
      r2x.imageSmoothingEnabled = false;
      r2x.drawImage(layerImgs.sofa, 0, 0, sfW, sfH);
    });
    return;
  }

  if (key === "table" && layerImgs.table) {
    const tbW = Math.round(ROOM2_TABLE_BASE.w * item.scale);
    const tbH = Math.round(ROOM2_TABLE_BASE.h * item.scale);
    withObjectTransform(r2x, item.x, item.y, tbW, tbH, item.rot, item.flip, () => {
      r2x.save();
      const tsx = tbW * 0.48;
      const tsy = tbH * 0.84;
      const tsr = Math.round(92 * item.scale);
      const tableShade = r2x.createRadialGradient(tsx, tsy, 10, tsx, tsy, tsr);
      tableShade.addColorStop(0, "rgba(6, 8, 36, 0.52)");
      tableShade.addColorStop(0.65, "rgba(6, 8, 36, 0.20)");
      tableShade.addColorStop(1, "rgba(6, 8, 36, 0)");
      r2x.fillStyle = tableShade;
      r2x.fillRect(tsx - tsr, tsy - 26, tsr * 2, 54);
      r2x.restore();
      r2x.imageSmoothingEnabled = false;
      r2x.drawImage(layerImgs.table, 0, 0, tbW, tbH);

      const sleepPulse = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * 2.1));
      const lx = Math.round(LAPTOP_LED_LOCAL[0] * item.scale);
      const ly = Math.round(LAPTOP_LED_LOCAL[1] * item.scale);
      const lsz = Math.max(2, Math.round(2 * item.scale));
      r2x.save();
      r2x.fillStyle = `rgba(176, 194, 255, ${sleepPulse.toFixed(3)})`;
      r2x.fillRect(lx, ly, lsz, lsz);
      r2x.restore();
    });
    return;
  }

  if (key === "sofa2" && layerImgs.sofa2) {
    const sf2W = Math.round(ROOM2_SOFA2_BASE.w * item.scale);
    const sf2H = Math.round(ROOM2_SOFA2_BASE.h * item.scale);
    withObjectTransform(r2x, item.x, item.y, sf2W, sf2H, item.rot, item.flip, () => {
      r2x.save();
      const s2x = sf2W * 0.50;
      const s2y = sf2H * 0.85;
      const s2r = Math.round(122 * item.scale);
      const sofa2Shade = r2x.createRadialGradient(s2x, s2y, 14, s2x, s2y, s2r);
      sofa2Shade.addColorStop(0, "rgba(6, 8, 36, 0.56)");
      sofa2Shade.addColorStop(0.65, "rgba(6, 8, 36, 0.24)");
      sofa2Shade.addColorStop(1, "rgba(6, 8, 36, 0)");
      r2x.fillStyle = sofa2Shade;
      r2x.fillRect(s2x - s2r, s2y - 32, s2r * 2, 66);
      r2x.restore();
      r2x.imageSmoothingEnabled = false;
      r2x.drawImage(layerImgs.sofa2, 0, 0, sf2W, sf2H);
    });
  }
}

// =========================================================================
// COHESIVE CYBERPUNK WINDOW LIGHTING ENGINE (Room 1 + Transition + Room 2)
// Drawn strictly inside exact measured inner window glass polygons, BEFORE
// bed/character/rail (Room 1) and BEFORE all 16 Room 2 objects (Room 2),
// keeping the original midnight cobalt-indigo palette crisp with zero bleed!
// =========================================================================

// Room 1 exact inner window glass polygons (1344x756, Dutch-tilted ~24° clockwise)
const ROOM1_MAIN_GLASS_POLY = [
  [696, 0],
  [706, 0],
  [1344, 281],
  [1344, 720],
  [410, 540],
];
const ROOM1_LEFT_GLASS_POLY = [
  [196, 0],
  [650, 0],
  [432, 468],
  [0, 382],
];

// Room 1 real measured lit skyscraper window anchors [x, y, paletteType]
const ROOM1_SKY_WINDOWS = [
  [802, 140, "c"], [824, 140, "c"], [846, 140, "c"], [868, 140, "w"],
  [802, 158, "w"], [824, 158, "c"], [846, 158, "c"], [868, 158, "c"],
  [802, 176, "c"], [824, 176, "w"], [846, 176, "c"],
  [648, 194, "c"], [516, 212, "c"], [626, 212, "w"],
  [626, 248, "c"], [758, 284, "c"], [362, 302, "c"],
  [736, 302, "w"], [1066, 302, "m"], [846, 356, "c"],
  [1124, 282, "m"], [1156, 316, "m"], [1096, 366, "m"], [1038, 412, "m"],
];
// Room 1 measured rooftop aviation/signal beacons [x, y, phase]
const ROOM1_BEACONS = [
  [640, 164, 0.0],
  [744, 248, 1.4],
  [1128, 264, 2.7],
  [1048, 296, 4.1],
];
// Room 1 subtle cyberpunk light beams (angled parallel to the tilted towers!)
const ROOM1_BEAMS = [
  { bx: 530, by: 460, w: 70, len: 520, color: [84, 168, 255],  alpha: 0.125, speed: 0.24, sweep: 0.09, phase: 0.4, pane: "left" },
  { bx: 790, by: 540, w: 90, len: 540, color: [76, 164, 255],  alpha: 0.145, speed: 0.29, sweep: 0.11, phase: 1.8, pane: "main" },
  { bx: 1030, by: 620, w: 88, len: 540, color: [204, 96, 248], alpha: 0.135, speed: 0.21, sweep: 0.10, phase: 3.5, pane: "main" },
  { bx: 1200, by: 680, w: 76, len: 500, color: [104, 148, 255], alpha: 0.120, speed: 0.33, sweep: 0.08, phase: 5.1, pane: "main" },
];
// Room 1 distant pixel aerial traffic lanes (traveling cleanly through the open sky parallel to the 24° tilt)
const ROOM1_TRAFFIC = [
  { baseY: 74,  dir:  1, speed: 34, offset: 0.12, len: 16, color: [152, 224, 255], tail: [72, 164, 255] },
  { baseY: 112, dir: -1, speed: 26, offset: 0.64, len: 14, color: [255, 132, 196], tail: [204, 72, 168] },
  { baseY: 146, dir:  1, speed: 22, offset: 0.41, len: 12, color: [176, 204, 255], tail: [96, 138, 255] },
];

// Room 2 exact curved inner glass polygons (1344x756, measured pixel-exact to the frame!)
const ROOM2_UPPER_SKY_POLY = [
  [543, 198], [620, 195], [720, 188], [840, 180], [960, 171], [1080, 158], [1200, 142], [1300, 126],
  [1300, 368], [1200, 365], [1080, 363], [960, 361], [840, 361], [720, 360], [620, 359], [543, 359],
];
const ROOM2_GLASS_POLY = [
  [543, 198], [620, 195], [720, 188], [840, 180], [960, 171], [1080, 158], [1200, 142], [1300, 126],
  [1300, 475], [1200, 464], [1080, 453], [960, 445], [840, 439], [720, 435], [620, 437], [543, 435],
];
// Room 2 real measured lit skyscraper window anchors (strictly on building facades, never on rail!)
const ROOM2_SKY_WINDOWS = [
  [656, 294, "c"], [1249, 305, "c"], [1278, 305, "w"], [989, 317, "c"], [1003, 317, "w"],
  [584, 328, "c"], [641, 328, "w"],  [1249, 328, "c"], [1278, 328, "c"],
  [1003, 339, "c"], [1148, 339, "m"], [1162, 339, "c"], [656, 350, "c"], [989, 350, "w"], [1003, 350, "c"],
  [902, 384, "m"], [931, 384, "c"],  [989, 384, "c"],  [1162, 384, "c"],
  [569, 395, "c"], [641, 395, "w"],  [656, 395, "c"],  [728, 395, "c"], [743, 395, "w"],
  [757, 395, "c"], [989, 395, "c"],  [1003, 395, "w"], [1249, 395, "c"],
];
// Room 2 measured rooftop aviation/signal beacons [x, y, phase]
const ROOM2_BEACONS = [
  [670, 270, 0.3],
  [974, 298, 1.9],
  [1166, 318, 3.2],
  [1242, 286, 4.7],
];
// Room 2 subtle cyberpunk sky searchlights rising cleanly behind the skyline
const ROOM2_BEAMS = [
  { bx: 646,  by: 362, w: 72, len: 215, color: [84, 168, 255],  alpha: 0.145, speed: 0.26, sweep: 0.11, phase: 0.2 },
  { bx: 822,  by: 362, w: 82, len: 228, color: [200, 96, 248],  alpha: 0.135, speed: 0.21, sweep: 0.10, phase: 2.1 },
  { bx: 1004, by: 363, w: 76, len: 238, color: [88, 156, 255],  alpha: 0.140, speed: 0.31, sweep: 0.09, phase: 3.8 },
  { bx: 1216, by: 366, w: 68, len: 248, color: [184, 104, 250], alpha: 0.125, speed: 0.24, sweep: 0.08, phase: 5.0 },
];
// Room 2 distant pixel aerial traffic cruising far above the skyscrapers
const ROOM2_TRAFFIC = [
  { y: 238, dir:  1, speed: 32, offset: 0.18, len: 16, color: [152, 224, 255], tail: [72, 164, 255] },
  { y: 266, dir: -1, speed: 24, offset: 0.72, len: 14, color: [255, 132, 196], tail: [204, 72, 168] },
  { y: 292, dir:  1, speed: 19, offset: 0.48, len: 12, color: [176, 204, 255], tail: [96, 138, 255] },
  { y: 212, dir: -1, speed: 38, offset: 0.91, len: 14, color: [138, 214, 255], tail: [68, 146, 255] },
];

function clipPolygon(ctx2d, poly) {
  ctx2d.beginPath();
  ctx2d.moveTo(poly[0][0], poly[0][1]);
  for (let i = 1; i < poly.length; i++) {
    ctx2d.lineTo(poly[i][0], poly[i][1]);
  }
  ctx2d.closePath();
  ctx2d.clip();
}

function drawCyberSearchlightBeam(ctx2d, bx, by, baseAngleRad, w, len, rgb, alpha, t, speed, sweep, phase) {
  const angle = baseAngleRad + Math.sin(t * speed + phase) * sweep;
  const breath = 0.72 + 0.28 * Math.sin(t * (speed * 1.45) + phase * 1.7);
  const aPeak = alpha * breath;
  const [r, g, b] = rgb;

  ctx2d.save();
  ctx2d.translate(bx, by);
  ctx2d.rotate(angle);

  // Soft vertical-tapering light cone fading smoothly to zero before edges
  const grad = ctx2d.createLinearGradient(0, 0, 0, -len);
  grad.addColorStop(0.0, `rgba(${r}, ${g}, ${b}, ${(aPeak * 0.22).toFixed(3)})`);
  grad.addColorStop(0.18, `rgba(${r}, ${g}, ${b}, ${aPeak.toFixed(3)})`);
  grad.addColorStop(0.62, `rgba(${r}, ${g}, ${b}, ${(aPeak * 0.42).toFixed(3)})`);
  grad.addColorStop(1.0, `rgba(${r}, ${g}, ${b}, 0)`);

  // Feathered trapezoid beam (3 concentric passes for silky zero-seam edge!)
  const passes = [
    { scaleW: 1.0, mult: 0.42 },
    { scaleW: 0.62, mult: 0.55 },
    { scaleW: 0.28, mult: 0.65 },
  ];
  passes.forEach((p) => {
    const bw = w * 0.34 * p.scaleW;
    const tw = w * 0.92 * p.scaleW;
    ctx2d.globalAlpha = p.mult;
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.moveTo(-bw, 0);
    ctx2d.lineTo(bw, 0);
    ctx2d.lineTo(tw, -len);
    ctx2d.lineTo(-tw, -len);
    ctx2d.closePath();
    ctx2d.fill();
  });
  ctx2d.restore();
}

function drawSkyWindowTwinkles(ctx2d, anchors, t, pxSize) {
  for (let i = 0; i < anchors.length; i++) {
    const [wx0, wy0, type] = anchors[i];
    // Slow organic staggered twinkle wave per window
    const wave = Math.sin(t * (0.48 + (i % 7) * 0.13) + i * 2.17);
    const pulse = Math.sin(t * (1.15 + (i % 5) * 0.19) + i * 1.31);
    const strength = Math.max(0, wave * 0.65 + pulse * 0.35 - 0.18);
    if (strength <= 0.02) continue;

    const a = Math.min(0.68, strength * 0.72);
    if (type === "m") {
      ctx2d.fillStyle = `rgba(228, 126, 255, ${a.toFixed(3)})`;
    } else if (type === "w") {
      ctx2d.fillStyle = `rgba(208, 224, 255, ${a.toFixed(3)})`;
    } else {
      ctx2d.fillStyle = `rgba(118, 188, 255, ${a.toFixed(3)})`;
    }
    const sx = Math.round(wx0 / 2) * 2;
    const sy = Math.round(wy0 / 2) * 2;
    ctx2d.fillRect(sx, sy, pxSize, pxSize);
  }
}

function drawRooftopBeacons(ctx2d, beacons, t) {
  ctx2d.save();
  ctx2d.globalCompositeOperation = "lighter";
  for (let i = 0; i < beacons.length; i++) {
    const [bx, by, phase] = beacons[i];
    // Crisp rhythmic aviation pulse (sharp peak, quiet off-cycle)
    const raw = Math.max(0, Math.sin(t * 2.1 + phase));
    const blink = Math.pow(raw, 4);
    if (blink < 0.06) continue;

    const r = 7 + blink * 6;
    const g = ctx2d.createRadialGradient(bx + 1, by + 1, 0, bx + 1, by + 1, r);
    g.addColorStop(0, `rgba(255, 92, 162, ${(0.58 * blink).toFixed(3)})`);
    g.addColorStop(0.55, `rgba(214, 62, 180, ${(0.22 * blink).toFixed(3)})`);
    g.addColorStop(1, "rgba(180, 40, 160, 0)");
    ctx2d.fillStyle = g;
    ctx2d.fillRect(bx - r, by - r, r * 2 + 2, r * 2 + 2);

    ctx2d.fillStyle = `rgba(255, 164, 206, ${(0.88 * blink).toFixed(3)})`;
    ctx2d.fillRect(Math.round(bx / 2) * 2, Math.round(by / 2) * 2, 2, 2);
  }
  ctx2d.restore();
}

function drawMoonHalo(ctx2d, mx, my, radius, t) {
  const breath = 0.78 + 0.22 * Math.sin(t * 0.85);
  ctx2d.save();
  ctx2d.globalCompositeOperation = "lighter";
  const g = ctx2d.createRadialGradient(mx, my, radius * 0.22, mx, my, radius);
  g.addColorStop(0, `rgba(168, 194, 255, ${(0.125 * breath).toFixed(3)})`);
  g.addColorStop(0.5, `rgba(112, 146, 255, ${(0.065 * breath).toFixed(3)})`);
  g.addColorStop(1, "rgba(72, 96, 220, 0)");
  ctx2d.fillStyle = g;
  ctx2d.fillRect(mx - radius, my - radius, radius * 2, radius * 2);
  ctx2d.restore();
}

function drawRoom1CyberpunkWindowFX(t) {
  // Exact ~24 deg clockwise Dutch-tilt angle of Room 1's window horizon/skyline
  const tiltRad = 0.415;

  // 1. Left window pane: subtle tilted searchlight
  wx.save();
  clipPolygon(wx, ROOM1_LEFT_GLASS_POLY);
  wx.globalCompositeOperation = "lighter";
  const leftBeam = ROOM1_BEAMS[0];
  drawCyberSearchlightBeam(
    wx, leftBeam.bx, leftBeam.by, tiltRad,
    leftBeam.w, leftBeam.len, leftBeam.color, leftBeam.alpha,
    t, leftBeam.speed, leftBeam.sweep, leftBeam.phase
  );
  wx.restore();

  // 2. Main center-right window pane: searchlights + soft dual-tone horizon pulse + aerial traffic + moon halo + beacons
  wx.save();
  clipPolygon(wx, ROOM1_MAIN_GLASS_POLY);
  wx.globalCompositeOperation = "lighter";

  // Soft breathing cyberpunk city-horizon glow behind the skyline (electric cyan-blue + magenta accent)
  const hPulse = 0.78 + 0.22 * Math.sin(t * 0.62);
  const cyanHorizon = wx.createRadialGradient(780, 420, 20, 780, 420, 320);
  cyanHorizon.addColorStop(0, `rgba(74, 162, 255, ${(0.115 * hPulse).toFixed(3)})`);
  cyanHorizon.addColorStop(0.55, `rgba(68, 122, 240, ${(0.048 * hPulse).toFixed(3)})`);
  cyanHorizon.addColorStop(1, "rgba(40, 70, 200, 0)");
  wx.fillStyle = cyanHorizon;
  wx.fillRect(420, 80, 720, 620);

  const magPulse = 0.74 + 0.26 * Math.sin(t * 0.51 + 1.9);
  const magHorizon = wx.createRadialGradient(1120, 460, 18, 1120, 460, 290);
  magHorizon.addColorStop(0, `rgba(206, 86, 242, ${(0.105 * magPulse).toFixed(3)})`);
  magHorizon.addColorStop(0.55, `rgba(148, 68, 224, ${(0.042 * magPulse).toFixed(3)})`);
  magHorizon.addColorStop(1, "rgba(90, 40, 180, 0)");
  wx.fillStyle = magHorizon;
  wx.fillRect(780, 140, 580, 580);

  // Subtle sweeping cyberpunk skyline searchlights aligned with the tilted skyscrapers
  for (let i = 1; i < ROOM1_BEAMS.length; i++) {
    const bm = ROOM1_BEAMS[i];
    drawCyberSearchlightBeam(
      wx, bm.bx, bm.by, tiltRad,
      bm.w, bm.len, bm.color, bm.alpha,
      t, bm.speed, bm.sweep, bm.phase
    );
  }

  // Subtle moon halo breathing around [826, 154]
  drawMoonHalo(wx, 826, 154, 96, t);

  // Distant cyberpunk aerial traffic cruising along the tilted skyline horizon
  const cosT = Math.cos(tiltRad);
  const sinT = Math.sin(tiltRad);
  const span = 820;
  for (let i = 0; i < ROOM1_TRAFFIC.length; i++) {
    const tr = ROOM1_TRAFFIC[i];
    const progress = ((t * tr.speed / span) + tr.offset) % 1;
    const dist = tr.dir > 0 ? progress * span : (1 - progress) * span;
    const ox = 560;
    const oy = tr.baseY;
    const hx = ox + dist * cosT;
    const hy = oy + dist * sinT;

    // Crisp pixel-stepped fading tail
    for (let s = 1; s <= tr.len; s += 2) {
      const fade = (1 - s / tr.len) * 0.58;
      const tx = Math.round((hx - tr.dir * s * 2.2 * cosT) / 2) * 2;
      const ty = Math.round((hy - tr.dir * s * 2.2 * sinT) / 2) * 2;
      wx.fillStyle = `rgba(${tr.tail[0]}, ${tr.tail[1]}, ${tr.tail[2]}, ${fade.toFixed(3)})`;
      wx.fillRect(tx, ty, 2, 2);
    }
    const px = Math.round(hx / 2) * 2;
    const py = Math.round(hy / 2) * 2;
    wx.fillStyle = `rgba(${tr.color[0]}, ${tr.color[1]}, ${tr.color[2]}, 0.92)`;
    wx.fillRect(px, py, 4, 2);
  }

  // Crisp twinkling skyscraper windows + blinking rooftop beacons
  drawSkyWindowTwinkles(wx, ROOM1_SKY_WINDOWS, t, 4);
  drawRooftopBeacons(wx, ROOM1_BEACONS, t);
  wx.restore();
}

function drawRoom2CyberpunkWindowFX(t) {
  // Pass 1: Strictly clipped ABOVE the balcony railing bar (sky searchlights, horizon glow, moon halo, aerial traffic, rooftop beacons)
  // This guarantees the crisp bright metallic balcony railing & walls stay 100% razor-sharp!
  r2x.save();
  clipPolygon(r2x, ROOM2_UPPER_SKY_POLY);
  r2x.globalCompositeOperation = "lighter";

  // Soft dual-tone cyberpunk skyline horizon glow along the lower sky behind the towers
  const hPulse = 0.78 + 0.22 * Math.sin(t * 0.58);
  const cyanGlow = r2x.createRadialGradient(740, 368, 16, 740, 368, 250);
  cyanGlow.addColorStop(0, `rgba(76, 164, 255, ${(0.12 * hPulse).toFixed(3)})`);
  cyanGlow.addColorStop(0.55, `rgba(68, 122, 240, ${(0.05 * hPulse).toFixed(3)})`);
  cyanGlow.addColorStop(1, "rgba(40, 68, 200, 0)");
  r2x.fillStyle = cyanGlow;
  r2x.fillRect(540, 120, 520, 260);

  const magPulse = 0.75 + 0.25 * Math.sin(t * 0.49 + 2.2);
  const magGlow = r2x.createRadialGradient(1120, 370, 16, 1120, 370, 260);
  magGlow.addColorStop(0, `rgba(198, 88, 244, ${(0.11 * magPulse).toFixed(3)})`);
  magGlow.addColorStop(0.55, `rgba(142, 68, 224, ${(0.045 * magPulse).toFixed(3)})`);
  magGlow.addColorStop(1, "rgba(86, 40, 180, 0)");
  r2x.fillStyle = magGlow;
  r2x.fillRect(840, 120, 470, 260);

  // 4 slow-sweeping cyberpunk sky searchlights rising behind the city skyline
  for (let i = 0; i < ROOM2_BEAMS.length; i++) {
    const bm = ROOM2_BEAMS[i];
    drawCyberSearchlightBeam(
      r2x, bm.bx, bm.by, 0,
      bm.w, bm.len, bm.color, bm.alpha,
      t, bm.speed, bm.sweep, bm.phase
    );
  }

  // Subtle moon halo breathing around [1120, 231]
  drawMoonHalo(r2x, 1120, 231, 82, t);

  // Distant pixel-stepped cyberpunk aerial traffic cruising far across the midnight sky
  const span = 820;
  for (let i = 0; i < ROOM2_TRAFFIC.length; i++) {
    const tr = ROOM2_TRAFFIC[i];
    const progress = ((t * tr.speed / span) + tr.offset) % 1;
    const hx = tr.dir > 0 ? 520 + progress * span : 1340 - progress * span;
    const hy = tr.y + Math.sin(t * 0.4 + i * 1.9) * 2;

    for (let s = 1; s <= tr.len; s += 2) {
      const fade = (1 - s / tr.len) * 0.56;
      const tx = Math.round((hx - tr.dir * s * 2.2) / 2) * 2;
      const ty = Math.round(hy / 2) * 2;
      r2x.fillStyle = `rgba(${tr.tail[0]}, ${tr.tail[1]}, ${tr.tail[2]}, ${fade.toFixed(3)})`;
      r2x.fillRect(tx, ty, 2, 2);
    }
    const px = Math.round(hx / 2) * 2;
    const py = Math.round(hy / 2) * 2;
    r2x.fillStyle = `rgba(${tr.color[0]}, ${tr.color[1]}, ${tr.color[2]}, 0.90)`;
    r2x.fillRect(px, py, 4, 2);
  }

  // Blinking rooftop aviation beacons on the skyscraper roofs
  drawRooftopBeacons(r2x, ROOM2_BEACONS, t);
  r2x.restore();

  // Pass 2: Full inner glass clip for crisp twinkling skyscraper windows (both above & below the railing)
  r2x.save();
  clipPolygon(r2x, ROOM2_GLASS_POLY);
  r2x.globalCompositeOperation = "lighter";
  drawSkyWindowTwinkles(r2x, ROOM2_SKY_WINDOWS, t, 4);
  r2x.restore();
}

function renderRoom2Buffer(nowMs, t) {
  r2x.clearRect(0, 0, W, H);
  r2x.imageSmoothingEnabled = false;

  if (layerImgs.roomNext) {
    r2x.drawImage(layerImgs.roomNext, 0, 0, W, H);
    drawRoom2CyberpunkWindowFX(t);
  }

  // Sort all 16 Room 2 objects dynamically by their Z-order so user can layer props cleanly!
  const sortedKeys = [...ALL_ROOM2_KEYS].sort((a, b) => (room2Layout[a].z || 0) - (room2Layout[b].z || 0));
  sortedKeys.forEach((key) => drawRoom2ObjectByKey(key, nowMs, t));

  // Gentle holographic scan outlines around all clickable objects during post-transition showcase (until LULU joins!)
  if (!editLayoutMode && r2ShowcaseActive && roomIndex === 1 && !roomTransition) {
    const scanPulse = 0.42 + 0.34 * (0.5 + 0.5 * Math.sin(t * 4.4));
    const hs = getRoom2Hotspots();
    r2x.save();
    r2x.setLineDash([6, 4]);
    r2x.lineWidth = 2;
    hs.forEach((h) => {
      if (h.id === "speakerL") return;
      const q = h.quad;
      r2x.strokeStyle =
        h.accent === "red"
          ? `rgba(255, 102, 142, ${scanPulse.toFixed(3)})`
          : h.accent === "emerald"
          ? `rgba(192, 206, 255, ${scanPulse.toFixed(3)})`
          : `rgba(126, 182, 255, ${scanPulse.toFixed(3)})`;
      r2x.beginPath();
      r2x.moveTo(q[0][0], q[0][1]);
      r2x.lineTo(q[1][0], q[1][1]);
      r2x.lineTo(q[2][0], q[2][1]);
      r2x.lineTo(q[3][0], q[3][1]);
      r2x.closePath();
      r2x.stroke();
    });
    r2x.setLineDash([]);
    r2x.restore();
  }

  // Subtle crisp outline highlight when user hovers over any visible interactive Room 2 repo/profile/speaker object
  if (!editLayoutMode && hoveredHotspot && roomIndex === 1 && !roomTransition) {
    const q = hoveredHotspot.quad;
    r2x.save();
    r2x.strokeStyle =
      hoveredHotspot.accent === "red"
        ? "rgba(218, 110, 174, 0.82)"
        : hoveredHotspot.accent === "emerald"
        ? "rgba(176, 190, 255, 0.85)"
        : "rgba(136, 162, 255, 0.82)";
    r2x.lineWidth = 2;
    r2x.beginPath();
    r2x.moveTo(q[0][0], q[0][1]);
    r2x.lineTo(q[1][0], q[1][1]);
    r2x.lineTo(q[2][0], q[2][1]);
    r2x.lineTo(q[3][0], q[3][1]);
    r2x.closePath();
    r2x.stroke();
    r2x.restore();
  }

  // Pixelated holographic optic wire connecting Room 2 idle group chat / doomscroll feed to her eye (when char is visible!)
  if (room2Layout.char.visible !== false) {
    drawRoom2OpticWire(t);
  }

  // Dev Mode Layout Editor Selection Boxes (only for visible items; selected box highlighted in bright red!)
  if (editLayoutMode && roomIndex === 1 && !roomTransition) {
    sortedKeys.forEach((key) => {
      if (room2Layout[key].visible === false) return;
      const b = getEditableBounds(key);
      const isSel = key === selectedObj;
      r2x.save();
      const cx = b.x + b.w * 0.5;
      const cy = b.y + b.h * 0.5;
      r2x.translate(cx, cy);
      if (b.rot) r2x.rotate((b.rot * Math.PI) / 180);
      r2x.translate(-b.w * 0.5, -b.h * 0.5);

      r2x.setLineDash(isSel ? [6, 4] : [4, 6]);
      r2x.lineWidth = isSel ? 2 : 1;
      r2x.strokeStyle = isSel ? "#ff5c78" : "rgba(111, 182, 255, 0.45)";
      r2x.strokeRect(1, 1, b.w - 2, b.h - 2);
      r2x.setLineDash([]);

      if (isSel) {
        r2x.fillStyle = "rgba(255, 71, 100, 0.92)";
        r2x.fillRect(0, -16, 72, 15);
        r2x.fillStyle = "#ffffff";
        r2x.font = '8px "Press Start 2P", monospace';
        r2x.fillText(b.label, 5, -5);
      }
      r2x.restore();
    });
  }
}

const EMBER = [[481, 190], [699, 188], [698, 188], [686, 558], [902, 566], [900, 566]];

function drawSmoothRoomDim(cig) {
  wx.save();
  wx.globalCompositeOperation = "source-over";
  const dimGrad = wx.createLinearGradient(80, H, 920, 90);
  dimGrad.addColorStop(0, "rgba(5, 8, 24, 0.56)");
  dimGrad.addColorStop(0.5, "rgba(6, 10, 28, 0.34)");
  dimGrad.addColorStop(0.82, "rgba(8, 12, 34, 0.14)");
  dimGrad.addColorStop(1, "rgba(8, 12, 34, 0.04)");
  wx.fillStyle = dimGrad;
  wx.fillRect(0, 0, W, H);

  if (cig) {
    wx.globalCompositeOperation = "lighter";
    const warmR = 72 + cig.glow * 34;
    const warm = wx.createRadialGradient(cig.x, cig.y, 2, cig.x, cig.y, warmR);
    warm.addColorStop(0, `rgba(255, 138, 56, ${(0.30 * cig.glow * cig.presence).toFixed(3)})`);
    warm.addColorStop(0.45, `rgba(255, 86, 28, ${(0.12 * cig.glow * cig.presence).toFixed(3)})`);
    warm.addColorStop(1, "rgba(255, 50, 15, 0)");
    wx.fillStyle = warm;
    wx.fillRect(cig.x - warmR, cig.y - warmR, warmR * 2, warmR * 2);
  }
  wx.restore();
}

function drawEmber(cig) {
  if (!cig) return;
  wx.save();
  wx.globalAlpha = cig.presence;
  wx.globalCompositeOperation = "lighter";
  const r = 15 + cig.glow * 16;
  const g = wx.createRadialGradient(cig.x, cig.y, 0, cig.x, cig.y, r);
  g.addColorStop(0, `rgba(255, 168, 70, ${Math.min(1, cig.glow)})`);
  g.addColorStop(0.5, `rgba(255, 88, 28, ${(0.50 * cig.glow).toFixed(3)})`);
  g.addColorStop(1, "rgba(255, 45, 15, 0)");
  wx.fillStyle = g;
  wx.fillRect(cig.x - r, cig.y - r, r * 2, r * 2);
  wx.fillStyle = "#ffe08a";
  wx.fillRect(cig.x - 3, cig.y - 3, 6, 6);
  wx.restore();
}

// =========================================================================
// COPYRIGHT-FREE PROCEDURAL LATE-NIGHT LO-FI CHILLHOP SYNTHESIZER (72 BPM)
// Triggered ON/OFF by clicking either Studio Speaker on the Room 2 desk!
// =========================================================================
let lofiPlaying = false;
let lofiUserMuted = false; // Auto-plays after transitioning into Room 2 unless user mutes speaker
let lofiCtx = null;
let lofiMaster = null;
let lofiTimer = null;
let lofiStep = 0;
let lofiNoiseNode = null;
let lofiBeatPulse = 0;

// Warm late-night jazz 7th chord progression (Fmaj7 -> Em7 -> Dm7 -> Cmaj7) in Hz
const LOFI_CHORDS = [
  { bass: 87.31,  notes: [174.61, 220.00, 261.63, 329.63], arp: [349.23, 440.00, 523.25, 659.25] }, // Fmaj7
  { bass: 82.41,  notes: [164.81, 196.00, 246.94, 293.66], arp: [329.63, 392.00, 493.88, 587.33] }, // Em7
  { bass: 73.42,  notes: [146.83, 174.61, 220.00, 261.63], arp: [293.66, 349.23, 440.00, 523.25] }, // Dm7
  { bass: 65.41,  notes: [130.81, 164.81, 196.00, 246.94], arp: [261.63, 329.63, 392.00, 493.88] }, // Cmaj7
];

function createVinylCrackleBuffer(actx) {
  const len = actx.sampleRate * 3;
  const buf = actx.createBuffer(1, len, actx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    // Ultra-soft tape hiss + tiny warm vinyl dust pops
    let v = (Math.random() * 2 - 1) * 0.012;
    if (Math.random() < 0.00055) v += (Math.random() * 2 - 1) * 0.24;
    data[i] = v;
  }
  return buf;
}

function playLofiChord(actx, dest, chord, time, durSec) {
  const filter = actx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(1050, time);
  filter.Q.value = 0.8;

  const env = actx.createGain();
  env.gain.setValueAtTime(0.0001, time);
  env.gain.linearRampToValueAtTime(0.11, time + 0.09);
  env.gain.exponentialRampToValueAtTime(0.045, time + durSec * 0.65);
  env.gain.exponentialRampToValueAtTime(0.0001, time + durSec);

  filter.connect(env).connect(dest);

  // Subtle lo-fi tape wow detune per voice
  chord.notes.forEach((freq, idx) => {
    const osc = actx.createOscillator();
    osc.type = idx % 2 === 0 ? "triangle" : "sine";
    osc.frequency.setValueAtTime(freq, time);
    osc.detune.setValueAtTime((idx - 1.5) * 4.5 + (Math.random() - 0.5) * 4, time);
    osc.connect(filter);
    osc.start(time);
    osc.stop(time + durSec + 0.04);
  });

  // Warm sub-bass root note
  const bass = actx.createOscillator();
  const bEnv = actx.createGain();
  bass.type = "sine";
  bass.frequency.setValueAtTime(chord.bass, time);
  bEnv.gain.setValueAtTime(0.0001, time);
  bEnv.gain.linearRampToValueAtTime(0.14, time + 0.05);
  bEnv.gain.exponentialRampToValueAtTime(0.0001, time + durSec * 0.92);
  bass.connect(bEnv).connect(dest);
  bass.start(time);
  bass.stop(time + durSec);
}

function playLofiPluck(actx, dest, freq, time) {
  const osc = actx.createOscillator();
  const filt = actx.createBiquadFilter();
  const env = actx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(freq, time);
  osc.detune.setValueAtTime((Math.random() - 0.5) * 9, time);
  filt.type = "lowpass";
  filt.frequency.setValueAtTime(1600, time);
  filt.frequency.exponentialRampToValueAtTime(420, time + 0.55);
  env.gain.setValueAtTime(0.0001, time);
  env.gain.linearRampToValueAtTime(0.055, time + 0.02);
  env.gain.exponentialRampToValueAtTime(0.0001, time + 0.65);
  osc.connect(filt).connect(env).connect(dest);
  osc.start(time);
  osc.stop(time + 0.68);
}

function playLofiKick(actx, dest, time) {
  const osc = actx.createOscillator();
  const env = actx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(118, time);
  osc.frequency.exponentialRampToValueAtTime(42, time + 0.13);
  env.gain.setValueAtTime(0.28, time);
  env.gain.exponentialRampToValueAtTime(0.0001, time + 0.24);
  osc.connect(env).connect(dest);
  osc.start(time);
  osc.stop(time + 0.26);
  lofiBeatPulse = 1.0;
}

function playLofiSnare(actx, dest, noiseBuf, time) {
  const src = actx.createBufferSource();
  src.buffer = noiseBuf;
  const filt = actx.createBiquadFilter();
  filt.type = "bandpass";
  filt.frequency.setValueAtTime(1250, time);
  filt.Q.value = 0.9;
  const env = actx.createGain();
  env.gain.setValueAtTime(0.11, time);
  env.gain.exponentialRampToValueAtTime(0.0001, time + 0.14);
  src.connect(filt).connect(env).connect(dest);
  src.start(time, Math.random() * 1.5, 0.16);
}

function playLofiHat(actx, dest, noiseBuf, time, accent) {
  const src = actx.createBufferSource();
  src.buffer = noiseBuf;
  const filt = actx.createBiquadFilter();
  filt.type = "highpass";
  filt.frequency.setValueAtTime(5200, time);
  const env = actx.createGain();
  env.gain.setValueAtTime(accent ? 0.032 : 0.018, time);
  env.gain.exponentialRampToValueAtTime(0.0001, time + 0.045);
  src.connect(filt).connect(env).connect(dest);
  src.start(time, Math.random() * 1.5, 0.06);
}

function startLofiMusic() {
  if (lofiPlaying) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  lofiCtx = new AC();

  // Warm soft-knee limiter so louder Lo-Fi mix stays full and punchy with zero clipping
  const lofiComp = lofiCtx.createDynamicsCompressor();
  lofiComp.threshold.value = -10;
  lofiComp.knee.value = 18;
  lofiComp.ratio.value = 4;
  lofiComp.attack.value = 0.008;
  lofiComp.release.value = 0.18;
  lofiComp.connect(lofiCtx.destination);

  lofiMaster = lofiCtx.createGain();
  lofiMaster.gain.setValueAtTime(0.0001, lofiCtx.currentTime);
  lofiMaster.gain.linearRampToValueAtTime(1.38, lofiCtx.currentTime + 0.45);

  // Master warm lo-fi low-pass filter
  const warmBus = lofiCtx.createBiquadFilter();
  warmBus.type = "lowpass";
  warmBus.frequency.value = 2850;
  warmBus.connect(lofiMaster).connect(lofiComp);

  // Cozy continuous vinyl crackle bed
  const crackleBuf = createVinylCrackleBuffer(lofiCtx);
  lofiNoiseNode = lofiCtx.createBufferSource();
  lofiNoiseNode.buffer = crackleBuf;
  lofiNoiseNode.loop = true;
  const crackleGain = lofiCtx.createGain();
  crackleGain.gain.value = 0.30;
  lofiNoiseNode.connect(crackleGain).connect(lofiMaster);
  lofiNoiseNode.start();

  // Snare/Hat white noise buffer
  const drumLen = lofiCtx.sampleRate * 2;
  const drumNoiseBuf = lofiCtx.createBuffer(1, drumLen, lofiCtx.sampleRate);
  const dData = drumNoiseBuf.getChannelData(0);
  for (let i = 0; i < drumLen; i++) dData[i] = Math.random() * 2 - 1;

  // 72 BPM -> 8th-note step = 416ms (slight lo-fi swing on off-beats!)
  const stepMs = 416;
  lofiStep = 0;
  lofiPlaying = true;

  function tickStep() {
    if (!lofiPlaying || !lofiCtx) return;
    const now = lofiCtx.currentTime + 0.02;
    const barStep = lofiStep % 8; // 8 eighth-notes per bar
    const chordIdx = Math.floor(lofiStep / 8) % LOFI_CHORDS.length;
    const chord = LOFI_CHORDS[chordIdx];
    const swingOffset = barStep % 2 === 1 ? 0.028 : 0;
    const t = now + swingOffset;

    if (barStep === 0) {
      playLofiChord(lofiCtx, warmBus, chord, t, (stepMs * 8) / 1000);
    }
    // Dusty boom-bap kick on 1, syncopated 2-and (step 3), and occasional step 5
    if (barStep === 0 || barStep === 3 || (barStep === 5 && chordIdx % 2 === 1)) {
      playLofiKick(lofiCtx, warmBus, t);
    }
    // Muffled lo-fi snare on beats 2 & 4 (steps 2 & 6)
    if (barStep === 2 || barStep === 6) {
      playLofiSnare(lofiCtx, warmBus, drumNoiseBuf, t);
    }
    // Gentle swung hi-hat on every 8th note
    playLofiHat(lofiCtx, warmBus, drumNoiseBuf, t, barStep % 2 === 0);

    // Sparse, dreamy pentatonic Rhodes bell note floating gently over the chords
    if ((barStep === 2 || barStep === 5 || barStep === 7) && Math.random() < 0.58) {
      const note = chord.arp[Math.floor(Math.random() * chord.arp.length)];
      playLofiPluck(lofiCtx, warmBus, note, t);
    }

    lofiStep += 1;
  }

  tickStep();
  lofiTimer = setInterval(tickStep, stepMs);
}

function stopLofiMusic() {
  lofiPlaying = false;
  if (lofiTimer) {
    clearInterval(lofiTimer);
    lofiTimer = null;
  }
  if (lofiCtx && lofiMaster) {
    const ctxRef = lofiCtx;
    try {
      lofiMaster.gain.cancelScheduledValues(ctxRef.currentTime);
      lofiMaster.gain.setValueAtTime(Math.max(0.0001, lofiMaster.gain.value), ctxRef.currentTime);
      lofiMaster.gain.exponentialRampToValueAtTime(0.0001, ctxRef.currentTime + 0.16);
      setTimeout(() => {
        try { ctxRef.close(); } catch (_) {}
      }, 200);
    } catch (_) {
      try { ctxRef.close(); } catch (__) {}
    }
  }
  lofiCtx = null;
  lofiMaster = null;
  lofiNoiseNode = null;
  lofiBeatPulse = 0;
}

function toggleLofiMusic() {
  if (lofiPlaying) {
    lofiUserMuted = true;
    stopLofiMusic();
  } else {
    lofiUserMuted = false;
    startLofiMusic();
  }
}

function ensureRoom2LofiStarted() {
  if (roomIndex !== 1 || lofiUserMuted || !ambientOn) return;
  if (!lofiPlaying) {
    startLofiMusic();
  } else if (lofiCtx && lofiCtx.state === "suspended") {
    lofiCtx.resume().catch(() => {});
  }
}

// =========================================================================
// SCENE-AWARE PROCEDURAL CYBERPUNK AMBIENT & ELECTRONIC SFX ENGINE
// Driven by HUD [SOUND: ON/OFF] button. Crossfades smoothly between:
//   - Room 1 (Bedroom): quiet indoor city hum + cigarette ember crackle/sizzle
//     + electronic incoming call & chat notification chimes
//   - Transition: smooth cinematic divider-wall airlock glide whoosh
//   - Room 2 (Balcony Penthouse): high-altitude night breeze + server fan hum +
//     stereo-panned Doppler flying-car pass-bys + balcony ember drag crackle
// =========================================================================
let ambientOn = false;
let ambCtx = null;
let ambMaster = null;
let ambRoom1Gain = null;
let ambRoom2Gain = null;
let ambNoiseBuf = null;
let ambTimers = [];
let ambLastBalconyFrame = -1;
let ambEmberPulse = 0;

function createPinkNoiseBuffer(actx, seconds = 4) {
  const len = actx.sampleRate * seconds;
  const buf = actx.createBuffer(1, len, actx.sampleRate);
  const out = buf.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.96900 * b2 + white * 0.1538520;
    b3 = 0.86650 * b3 + white * 0.3104856;
    b4 = 0.55000 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.0168980;
    out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.08;
    b6 = white * 0.115926;
  }
  return buf;
}

function createWhiteNoiseBuffer(actx, seconds = 2) {
  const len = actx.sampleRate * seconds;
  const buf = actx.createBuffer(1, len, actx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  return buf;
}

// Delicate realistic cigarette ember crackle + papery tobacco sizzle burst
function triggerCigaretteCrackle(intensity = 1.0, inRoom2 = false) {
  if (!ambientOn || !ambCtx || !ambNoiseBuf || !ambMaster) return;
  const now = ambCtx.currentTime;
  const dest = inRoom2 ? ambRoom2Gain : ambRoom1Gain;
  if (!dest) return;

  // 2 to 4 crisp micro-pops + tiny high-passed paper sizzle
  const pops = intensity > 1.05 ? 4 : 2;
  for (let i = 0; i < pops; i++) {
    const start = now + i * (0.032 + Math.random() * 0.048);
    const dur = 0.014 + Math.random() * 0.024;
    const src = ambCtx.createBufferSource();
    src.buffer = ambNoiseBuf;

    const hp = ambCtx.createBiquadFilter();
    hp.type = "bandpass";
    hp.frequency.setValueAtTime(3400 + Math.random() * 3400, start);
    hp.Q.value = 1.8 + Math.random() * 2.2;

    const g = ambCtx.createGain();
    const peak = (0.068 + Math.random() * 0.056) * intensity * (inRoom2 ? 0.88 : 1.05);
    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(peak, start + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);

    src.connect(hp).connect(g).connect(dest);
    src.start(start, Math.random() * 1.4, dur + 0.01);
  }

  // On stronger ember drag flare, add a warm burning-paper inhale hiss (~280ms)
  if (intensity > 1.02) {
    const src = ambCtx.createBufferSource();
    src.buffer = ambNoiseBuf;
    const bp = ambCtx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(2400, now);
    bp.frequency.linearRampToValueAtTime(4200, now + 0.22);
    bp.Q.value = 1.1;

    const g = ambCtx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.056 * intensity, now + 0.07);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.30);

    src.connect(bp).connect(g).connect(dest);
    src.start(now, Math.random() * 1.2, 0.32);
  }
}

// Futuristic stereo-panned Doppler flying car pass-by swoosh
function triggerFlyingCarPassBy(muffled = false) {
  if (!ambientOn || !ambCtx || !ambNoiseBuf || !ambMaster) return;
  const now = ambCtx.currentTime;
  const dir = Math.random() < 0.5 ? 1 : -1;
  const dur = muffled ? 2.4 + Math.random() * 1.1 : 1.9 + Math.random() * 1.4;
  const mid = now + dur * 0.45;

  const panner = ambCtx.createStereoPanner ? ambCtx.createStereoPanner() : null;
  if (panner) {
    panner.pan.setValueAtTime(-0.88 * dir, now);
    panner.pan.linearRampToValueAtTime(0.88 * dir, now + dur);
    panner.connect(ambMaster);
  }
  const target = panner || ambMaster;

  // 1. Sci-fi hover turbine hum with smooth Doppler pitch drop
  const osc = ambCtx.createOscillator();
  osc.type = "triangle";
  const baseHz = muffled ? 130 + Math.random() * 45 : 210 + Math.random() * 110;
  osc.frequency.setValueAtTime(baseHz * 1.28, now);
  osc.frequency.exponentialRampToValueAtTime(baseHz * 0.68, now + dur);

  const oscFilt = ambCtx.createBiquadFilter();
  oscFilt.type = "lowpass";
  oscFilt.frequency.setValueAtTime(muffled ? 320 : 960, now);

  const oscGain = ambCtx.createGain();
  const oPeak = muffled ? 0.032 : 0.082;
  oscGain.gain.setValueAtTime(0.0001, now);
  oscGain.gain.linearRampToValueAtTime(oPeak, mid);
  oscGain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

  osc.connect(oscFilt).connect(oscGain).connect(target);
  osc.start(now);
  osc.stop(now + dur + 0.05);

  // 2. Filtered jet-air Doppler whoosh
  const src = ambCtx.createBufferSource();
  src.buffer = ambNoiseBuf;
  const airFilt = ambCtx.createBiquadFilter();
  airFilt.type = "bandpass";
  airFilt.Q.value = muffled ? 1.8 : 2.3;
  airFilt.frequency.setValueAtTime(muffled ? 420 : 1350, now);
  airFilt.frequency.exponentialRampToValueAtTime(muffled ? 160 : 340, now + dur);

  const airGain = ambCtx.createGain();
  const aPeak = muffled ? 0.038 : 0.115;
  airGain.gain.setValueAtTime(0.0001, now);
  airGain.gain.linearRampToValueAtTime(aPeak, mid);
  airGain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

  src.connect(airFilt).connect(airGain).connect(target);
  src.start(now, Math.random() * 0.5, dur + 0.08);
}

// Electronic notification & UI sound effects (only sound when SOUND: ON!)
function playIncomingCallSfx() {
  if (!ambientOn || !ambCtx || !ambMaster) return;
  const now = ambCtx.currentTime;
  const notes = [880, 1174.66, 1318.51];
  notes.forEach((freq, idx) => {
    const start = now + idx * 0.085;
    const osc = ambCtx.createOscillator();
    const filt = ambCtx.createBiquadFilter();
    const env = ambCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, start);
    filt.type = "lowpass";
    filt.frequency.value = 3400;
    env.gain.setValueAtTime(0.0001, start);
    env.gain.linearRampToValueAtTime(0.165, start + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, start + 0.28);
    osc.connect(filt).connect(env).connect(ambMaster);
    osc.start(start);
    osc.stop(start + 0.30);
  });
}

function playConnectSfx() {
  if (!ambientOn || !ambCtx || !ambMaster) return;
  const now = ambCtx.currentTime;
  [587.33, 880].forEach((freq, i) => {
    const t = now + i * 0.065;
    const osc = ambCtx.createOscillator();
    const env = ambCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, t);
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(0.115, t + 0.01);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    osc.connect(env).connect(ambMaster);
    osc.start(t);
    osc.stop(t + 0.18);
  });
}

function playDisconnectSfx() {
  if (!ambientOn || !ambCtx || !ambMaster) return;
  const now = ambCtx.currentTime;
  [622.25, 392.0].forEach((freq, i) => {
    const t = now + i * 0.08;
    const osc = ambCtx.createOscillator();
    const env = ambCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, t);
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(0.105, t + 0.01);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
    osc.connect(env).connect(ambMaster);
    osc.start(t);
    osc.stop(t + 0.20);
  });
}

function playCommsMsgSfx(side) {
  if (!ambientOn || !ambCtx || !ambMaster) return;
  const now = ambCtx.currentTime;
  const osc = ambCtx.createOscillator();
  const env = ambCtx.createGain();

  if (side === "lulu") {
    // Playful bright dual-chirp electronic blip for LULU
    osc.type = "triangle";
    osc.frequency.setValueAtTime(740, now);
    osc.frequency.exponentialRampToValueAtTime(1046.5, now + 0.065);
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.105, now + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
  } else if (side === "incoming") {
    // Sleek holographic telemetry ping for RARA
    osc.type = "sine";
    osc.frequency.setValueAtTime(523.25, now);
    osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.075);
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.115, now + 0.009);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.145);
  } else {
    // Quiet muted glass-optic tick for character's own reply
    osc.type = "sine";
    osc.frequency.setValueAtTime(415, now);
    osc.frequency.exponentialRampToValueAtTime(349, now + 0.055);
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.072, now + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
  }

  osc.connect(env).connect(ambMaster);
  osc.start(now);
  osc.stop(now + 0.16);
}

function playTypingTickSfx(side) {
  if (!ambientOn || !ambCtx || !ambMaster) return;
  const now = ambCtx.currentTime;
  const osc = ambCtx.createOscillator();
  const env = ambCtx.createGain();
  osc.type = "square";
  const f = side === "lulu" ? 1320 : side === "incoming" ? 980 : 760;
  osc.frequency.setValueAtTime(f, now);
  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(0.028, now + 0.003);
  env.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);
  osc.connect(env).connect(ambMaster);
  osc.start(now);
  osc.stop(now + 0.04);
}

function playHoverCardSfx() {
  if (!ambientOn || !ambCtx || !ambMaster) return;
  const now = ambCtx.currentTime;
  const osc = ambCtx.createOscillator();
  const env = ambCtx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(1180, now);
  osc.frequency.exponentialRampToValueAtTime(1480, now + 0.028);
  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(0.048, now + 0.004);
  env.gain.exponentialRampToValueAtTime(0.0001, now + 0.048);
  osc.connect(env).connect(ambMaster);
  osc.start(now);
  osc.stop(now + 0.055);
}

function playRoomTransitionSfx(targetRoom) {
  if (!ambientOn || !ambCtx || !ambNoiseBuf || !ambMaster) return;
  const now = ambCtx.currentTime;
  const dur = 1.15;

  // Smooth airlock / horizontal camera glide swoosh
  const src = ambCtx.createBufferSource();
  src.buffer = ambNoiseBuf;
  const filt = ambCtx.createBiquadFilter();
  filt.type = "bandpass";
  filt.Q.value = 1.6;
  if (targetRoom === 1) {
    filt.frequency.setValueAtTime(190, now);
    filt.frequency.exponentialRampToValueAtTime(760, now + dur * 0.55);
    filt.frequency.exponentialRampToValueAtTime(340, now + dur);
  } else {
    filt.frequency.setValueAtTime(640, now);
    filt.frequency.exponentialRampToValueAtTime(190, now + dur);
  }

  const g = ambCtx.createGain();
  g.gain.setValueAtTime(0.0001, now);
  g.gain.linearRampToValueAtTime(0.165, now + dur * 0.35);
  g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

  src.connect(filt).connect(g).connect(ambMaster);
  src.start(now, 0.1, dur + 0.05);
}

function scheduleAmbientLoopers() {
  // 1. Periodic cigarette ember crackle loop (active in Room 1 frames 0..5)
  function nextCrackle() {
    if (!ambientOn) return;
    const camFrac = Math.max(0, Math.min(1, cameraX / ROOM2_X));
    if (camFrac < 0.35 && currentFrame <= 5.4) {
      const intensity = ambEmberPulse > 0.85 ? 1.24 : 0.82 + Math.random() * 0.28;
      triggerCigaretteCrackle(intensity, false);
    }
    const id = setTimeout(nextCrackle, 950 + Math.random() * 1750);
    ambTimers.push(id);
  }
  ambTimers.push(setTimeout(nextCrackle, 500));

  // 2. Periodic flying-car pass-by loop (prominent stereo Doppler in Room 2, muffled distant in Room 1)
  function nextSkyCar() {
    if (!ambientOn) return;
    const camFrac = Math.max(0, Math.min(1, cameraX / ROOM2_X));
    if (camFrac > 0.55) {
      triggerFlyingCarPassBy(false);
      const id = setTimeout(nextSkyCar, 3800 + Math.random() * 4200);
      ambTimers.push(id);
    } else {
      if (Math.random() < 0.65) triggerFlyingCarPassBy(true);
      const id = setTimeout(nextSkyCar, 8000 + Math.random() * 5800);
      ambTimers.push(id);
    }
  }
  ambTimers.push(setTimeout(nextSkyCar, 1500));
}

function startAmbientSoundscape(silentStart = false) {
  if (ambientOn && ambCtx) {
    if (ambCtx.state === "suspended") ambCtx.resume().catch(() => {});
    return;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  ambCtx = new AC();

  // Gentle master compressor so louder ambient + electronic SFX stay crystal-clear with zero clipping
  const comp = ambCtx.createDynamicsCompressor();
  comp.threshold.value = -12;
  comp.knee.value = 18;
  comp.ratio.value = 4;
  comp.attack.value = 0.006;
  comp.release.value = 0.16;
  comp.connect(ambCtx.destination);

  ambMaster = ambCtx.createGain();
  ambMaster.gain.setValueAtTime(0.0001, ambCtx.currentTime);
  ambMaster.gain.linearRampToValueAtTime(1.45, ambCtx.currentTime + 0.45);
  ambMaster.connect(comp);

  ambNoiseBuf = createWhiteNoiseBuffer(ambCtx, 2);
  const pinkBuf = createPinkNoiseBuffer(ambCtx, 4);

  const camFrac = Math.max(0, Math.min(1, cameraX / ROOM2_X));

  // --- ROOM 1 BED: Quiet midnight bedroom indoor tone + soft glass air hush ---
  ambRoom1Gain = ambCtx.createGain();
  ambRoom1Gain.gain.value = 1 - camFrac;
  ambRoom1Gain.connect(ambMaster);

  const r1DroneFilt = ambCtx.createBiquadFilter();
  r1DroneFilt.type = "lowpass";
  r1DroneFilt.frequency.value = 185;
  r1DroneFilt.connect(ambRoom1Gain);

  [54, 81].forEach((freq, idx) => {
    const o = ambCtx.createOscillator();
    const g = ambCtx.createGain();
    o.type = "sine";
    o.frequency.value = freq;
    g.gain.value = idx === 0 ? 0.088 : 0.048;
    o.connect(g).connect(r1DroneFilt);
    o.start();
  });

  const r1Air = ambCtx.createBufferSource();
  r1Air.buffer = pinkBuf;
  r1Air.loop = true;
  const r1AirFilt = ambCtx.createBiquadFilter();
  r1AirFilt.type = "bandpass";
  r1AirFilt.frequency.value = 285;
  r1AirFilt.Q.value = 0.7;
  const r1AirGain = ambCtx.createGain();
  r1AirGain.gain.value = 0.135;
  r1Air.connect(r1AirFilt).connect(r1AirGain).connect(ambRoom1Gain);
  r1Air.start();

  // --- ROOM 2 BED: High-altitude balcony night breeze + server fan hum + cyberpunk distant skyline pad ---
  ambRoom2Gain = ambCtx.createGain();
  ambRoom2Gain.gain.value = camFrac;
  ambRoom2Gain.connect(ambMaster);

  // Night wind breeze with slow LFO filter sweep
  const r2Wind = ambCtx.createBufferSource();
  r2Wind.buffer = pinkBuf;
  r2Wind.loop = true;
  const r2WindFilt = ambCtx.createBiquadFilter();
  r2WindFilt.type = "bandpass";
  r2WindFilt.frequency.value = 390;
  r2WindFilt.Q.value = 1.05;

  const windLfo = ambCtx.createOscillator();
  const windLfoGain = ambCtx.createGain();
  windLfo.frequency.value = 0.11;
  windLfoGain.gain.value = 165;
  windLfo.connect(windLfoGain).connect(r2WindFilt.frequency);
  windLfo.start();

  const r2WindGain = ambCtx.createGain();
  r2WindGain.gain.value = 0.30;
  r2Wind.connect(r2WindFilt).connect(r2WindGain).connect(ambRoom2Gain);
  r2Wind.start();

  // Quiet 14U server rack cooling hum + dark midnight cyberpunk city pad
  [65.41, 98.0, 146.83].forEach((freq, idx) => {
    const o = ambCtx.createOscillator();
    const g = ambCtx.createGain();
    const lp = ambCtx.createBiquadFilter();
    o.type = idx === 2 ? "triangle" : "sine";
    o.frequency.value = freq;
    lp.type = "lowpass";
    lp.frequency.value = 280;
    g.gain.value = idx === 0 ? 0.064 : idx === 1 ? 0.036 : 0.018;
    o.connect(lp).connect(g).connect(ambRoom2Gain);
    o.start();
  });

  ambientOn = true;
  soundBtn.textContent = "SOUND: ON";
  scheduleAmbientLoopers();
  if (!silentStart) playConnectSfx();
}

function stopAmbientSoundscape() {
  ambientOn = false;
  ambTimers.forEach((id) => clearTimeout(id));
  ambTimers = [];
  ambLastBalconyFrame = -1;
  if (ambCtx && ambMaster) {
    const ref = ambCtx;
    try {
      ambMaster.gain.cancelScheduledValues(ref.currentTime);
      ambMaster.gain.setValueAtTime(Math.max(0.0001, ambMaster.gain.value), ref.currentTime);
      ambMaster.gain.exponentialRampToValueAtTime(0.0001, ref.currentTime + 0.18);
      setTimeout(() => { try { ref.close(); } catch (_) {} }, 220);
    } catch (_) {
      try { ref.close(); } catch (__) {}
    }
  }
  ambCtx = null;
  ambMaster = null;
  ambRoom1Gain = null;
  ambRoom2Gain = null;
  ambNoiseBuf = null;
  soundBtn.textContent = "SOUND: OFF";
}

function updateAmbientMix(nowMs) {
  if (!ambientOn || !ambCtx || !ambRoom1Gain || !ambRoom2Gain) return;
  const camFrac = Math.max(0, Math.min(1, cameraX / ROOM2_X));
  const now = ambCtx.currentTime;
  ambRoom1Gain.gain.setTargetAtTime(1 - camFrac, now, 0.08);
  ambRoom2Gain.gain.setTargetAtTime(camFrac, now, 0.08);

  // Trigger a balcony cigarette ember sizzle whenever she takes a drag (frame 2) in Room 2!
  if (camFrac > 0.7 && room2Layout.char.visible !== false) {
    const idle = getBalconyIdleState(nowMs);
    if (idle.frame === 2 && ambLastBalconyFrame !== 2) {
      triggerCigaretteCrackle(1.18, true);
    }
    ambLastBalconyFrame = idle.frame;
  }
}

// Default SOUND: ON on startup — silently resumes AudioContext on the very first user gesture if browser pauses autoplay
function unlockAudioOnFirstGesture() {
  if (ambientOn) {
    if (!ambCtx) {
      startAmbientSoundscape(true);
    } else if (ambCtx.state === "suspended") {
      ambCtx.resume().catch(() => {});
    }
  }
  if (roomIndex === 1 && !lofiUserMuted && ambientOn) {
    ensureRoom2LofiStarted();
  }
}

["pointerdown", "keydown", "wheel", "touchstart"].forEach((evt) => {
  window.addEventListener(evt, unlockAudioOnFirstGesture, { passive: true });
});

const soundBtn = document.getElementById("soundBtn");
soundBtn.addEventListener("click", () => {
  if (ambientOn) {
    stopAmbientSoundscape();
    stopLofiMusic();
  } else {
    startAmbientSoundscape(false);
    if (roomIndex === 1 && !lofiUserMuted) {
      startLofiMusic();
    }
  }
});

const CH3_STANDBY_INIT = new URLSearchParams(window.location.search).get("standby") === "1";
let ch3IsStandby = CH3_STANDBY_INIT;
let ch3StandbySoundAllowed = true;
if (ch3IsStandby) {
  document.body.classList.add("is-standby");
}

// Initialize default ON ambient soundscape right away (deferred if mounted silently in standby behind Ch2 outro!)
if (!ch3IsStandby) {
  try {
    startAmbientSoundscape(true);
  } catch (_) {
    ambientOn = true;
    soundBtn.textContent = "SOUND: ON";
  }
} else {
  ambientOn = false;
  soundBtn.textContent = "SOUND: ON";
}

// Listen for seamless router activation & standby audio fade-in from Chapter 2's lighter outro!
window.addEventListener("message", (e) => {
  if (!e.data || typeof e.data !== "object") return;
  if (e.data.type === "PORTFOLIO_DEV_MODE") {
    setDevMode(Boolean(e.data.active), true);
  } else if (e.data.type === "PORTFOLIO_SET_SOUND") {
    const enabled = Boolean(e.data.enabled);
    if (!enabled) {
      stopAmbientSoundscape();
      stopLofiMusic();
    } else if (!isPaused) {
      startAmbientSoundscape(false);
      if (roomIndex === 1 && !lofiUserMuted) {
        startLofiMusic();
      }
    }
  } else if (e.data.type === "PORTFOLIO_DEV_ACTION") {
    const act = e.data.action;
    if (act === "ch3_prev") {
      if (roomIndex === 1) returnToBedroom();
      else if (currentBeat > 0) {
        currentBeat -= 1;
        targetFrame = STORY_BEATS[currentBeat].frame;
        renderMessagesInstantUpTo(currentBeat);
      }
    } else if (act === "ch3_room2") {
      jumpToTransition();
    } else if (act === "ch3_r2skip") {
      if (roomIndex !== 1) return;
      if (r2Phase === "gita-call") {
        launchCh3ToCh4Transition();
      } else if (!gitaCallbackOffered) {
        showGitaCallbackBanner(r2RunId);
      } else {
        r2Timers.forEach((id) => clearTimeout(id));
        r2Timers = [];
        hideRoom2InteractablesShowcase();
        if (r2DotInterval) { clearInterval(r2DotInterval); r2DotInterval = null; }
        if (r2ActiveTypingEl && r2ActiveTypingEl.parentNode) {
          r2ActiveTypingEl.parentNode.removeChild(r2ActiveTypingEl);
        }
        r2ActiveTypingEl = null;
        enterRoom2Doomscroll(r2RunId);
      }
    } else if (act === "ch3_edit") {
      if (!devMode) setDevMode(true);
      setEditLayoutMode(!editLayoutMode);
    } else if (act === "ch3_r2replay") {
      if (roomIndex === 1) startRoom2IdleExperience();
    } else if (act === "ch3_reset") {
      resetScene();
    }
  } else if (e.data.type === "PORTFOLIO_PAUSE") {
    isPaused = Boolean(e.data.paused);
    if (isPaused) {
      if (ambCtx && ambCtx.state === "running") ambCtx.suspend().catch(() => {});
      if (lofiCtx && lofiCtx.state === "running") lofiCtx.suspend().catch(() => {});
    } else {
      doomLastTick = performance.now();
      if (ambCtx && ambCtx.state === "suspended" && ambientOn) ambCtx.resume().catch(() => {});
      if (lofiCtx && lofiCtx.state === "suspended" && ambientOn && !lofiUserMuted) lofiCtx.resume().catch(() => {});
    }
  } else if (e.data.type === "CH3_SET_STANDBY_VOLUME") {
    const level = Math.max(0, Math.min(1, Number(e.data.level) || 0));
    ch3StandbySoundAllowed = e.data.soundOn !== false;
    if (!ch3StandbySoundAllowed) {
      stopAmbientSoundscape();
      return;
    }
    if (level > 0.01) {
      if (!ambCtx) {
        try { startAmbientSoundscape(true); } catch (_) {}
      } else if (ambCtx.state === "suspended") {
        ambCtx.resume().catch(() => {});
      }
      if (ambCtx && ambMaster) {
        try { ambMaster.gain.cancelScheduledValues(ambCtx.currentTime); } catch (_) {}
        ambMaster.gain.setTargetAtTime(Math.max(0.0001, level * 1.45), ambCtx.currentTime, 0.22);
      }
    }
  } else if (e.data.type === "CH3_ACTIVATE") {
    ch3IsStandby = false;
    document.body.classList.remove("is-standby");
    if (ch3StandbySoundAllowed) {
      if (!ambCtx) {
        try { startAmbientSoundscape(true); } catch (_) {}
      } else if (ambCtx.state === "suspended") {
        ambCtx.resume().catch(() => {});
      }
      if (ambCtx && ambMaster) {
        try { ambMaster.gain.cancelScheduledValues(ambCtx.currentTime); } catch (_) {}
        ambMaster.gain.setTargetAtTime(1.45, ambCtx.currentTime, 0.25);
      }
    }
  }
});

let isPaused = false;
function renderLoop(now = 0) {
  if (isPaused) {
    doomLastTick = now;
    requestAnimationFrame(renderLoop);
    return;
  }
  const t = now / 1000;
  currentFrame += (targetFrame - currentFrame) * 0.16;
  if (Math.abs(targetFrame - currentFrame) < 0.002) currentFrame = targetFrame;

  // Update horizontal divider-wall camera pan transition
  if (roomTransition) {
    const raw = (now - roomTransition.startTime) / roomTransition.duration;
    if (raw >= 1) {
      cameraX = roomTransition.toX;
      roomIndex = roomTransition.targetRoom;
      roomTransition = null;
      if (roomIndex === 1) {
        syncLiveGitHubMetadataOnce();
        ensureRoom2LofiStarted();
        if (r2Phase === "idle") {
          startRoom2IdleExperience();
        }
      }
    } else {
      const clamped = Math.max(0, raw);
      const eased = easeInOutCubic(clamped);
      cameraX = roomTransition.fromX + (roomTransition.toX - roomTransition.fromX) * eased;
    }
  }

  // Smoothly damp intra-room horizontal panoramic pan on narrow/mobile viewports
  const maxPan = getMaxPanSceneX();
  if (maxPan > 0) {
    panTargetSceneX = Math.max(-maxPan, Math.min(maxPan, panTargetSceneX));
    const prevPan = panOffsetSceneX;
    panOffsetSceneX += (panTargetSceneX - panOffsetSceneX) * 0.18;
    if (Math.abs(panTargetSceneX - panOffsetSceneX) < 0.05) panOffsetSceneX = panTargetSceneX;
    if (r2ShowcaseActive && Math.abs(panOffsetSceneX - prevPan) > 0.05) {
      repositionRoom2Showcase();
    }
  } else if (panOffsetSceneX !== 0) {
    panOffsetSceneX = 0;
    panTargetSceneX = 0;
  }

  // Advance endless doomscroll feed smoothly when active in Room 2
  updateRoom2Doomscroll(now);
  // Advance ping-pong auto-scroll on the hovered Repository Info Card
  updateRepoDescAutoScroll(now);
  // Smoothly crossfade Room 1 / Room 2 ambient audio mix + sync balcony ember crackle
  updateAmbientMix(now);

  updateHUD(currentFrame);

  // Only composite Room 1 offscreen buffer when Room 1 is visible
  if (cameraX < ROOM2_X - 0.5) {
    const near = Math.min(MAX_FRAME, Math.round(currentFrame));
    const a = Math.min(MAX_FRAME, Math.floor(currentFrame));
    const b = Math.min(MAX_FRAME, a + 1);
    const frac = currentFrame - a;

    wx.clearRect(0, 0, W, H);
    wx.imageSmoothingEnabled = false;

    wx.globalAlpha = 1;
    wx.drawImage(layerImgs.bg, 0, 0, W, H);
    drawRoom1CyberpunkWindowFX(t);
    wx.drawImage(layerImgs.bed, 0, 0, W, H);

    if (smoothBlend) {
      if (charImgs[a]) {
        wx.globalAlpha = 1 - frac;
        wx.drawImage(charImgs[a], 0, 0, W, H);
      }
      if (b !== a && frac > 0 && charImgs[b]) {
        wx.globalAlpha = frac;
        wx.drawImage(charImgs[b], 0, 0, W, H);
      }
      wx.globalAlpha = 1;
    } else if (charImgs[near]) {
      wx.globalAlpha = 1;
      wx.drawImage(charImgs[near], 0, 0, W, H);
    }

    wx.globalAlpha = 1;
    wx.drawImage(layerImgs.rail, 0, 0, W, H);

    const cigPresence = 1 - Math.min(0.5, Math.abs(currentFrame - near));
    const cig =
      EMBER[near] && cigPresence > 0.02
        ? {
            x: EMBER[near][0],
            y: EMBER[near][1],
            glow: Math.min(1.15, 0.62 + 0.18 * Math.sin(t * 9) + 0.36 * Math.max(0, Math.sin(t * 1.4)) ** 6),
            presence: cigPresence,
          }
        : null;
    ambEmberPulse = cig ? cig.glow * cig.presence : 0;

    drawSmoothRoomDim(cig);
    drawEmber(cig);
    drawPixelOpticWire(currentFrame, currentBeat, t);
  }

  // Composite Room 2 offscreen buffer whenever Room 2 is visible (including during divider-wall pan!)
  if (cameraX > 0.5) {
    renderRoom2Buffer(now, t);
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawPanoramaWorld();
  requestAnimationFrame(renderLoop);
}

window.addEventListener("resize", () => {
  resizeCanvas();
  repositionRoom2Showcase();
});

modeToggle.addEventListener("click", () => {
  smoothBlend = !smoothBlend;
  modeToggle.textContent = smoothBlend ? "BLEND: SMOOTH" : "BLEND: STEPPED";
});

prevBtn.addEventListener("click", stepBackward);
jumpEndBtn.addEventListener("click", jumpToTransition);
editLayoutBtn.addEventListener("click", () => {
  if (!devMode) return;
  // If user clicks EDIT while still in Room 1, jump cleanly to Room 2 first so they can immediately drag!
  if (roomIndex !== 1) {
    roomTransition = null;
    currentBeat = MAX_BEAT;
    targetFrame = STORY_BEATS[MAX_BEAT].frame;
    currentFrame = targetFrame;
    renderMessagesInstantUpTo(MAX_BEAT);
    cameraX = ROOM2_X;
    roomIndex = 1;
  }
  setEditLayoutMode(!editLayoutMode);
});
resetBtn.addEventListener("click", resetScene);
scrollRoomBtn.addEventListener("click", enterNextRoom);

// Gita persistent purple call banner (click anywhere on card or OPEN CALL button to replace active chat!)
if (gitaCallBanner) {
  gitaCallBanner.addEventListener("click", acceptGitaCallback);
  gitaCallBanner.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      acceptGitaCallback();
    }
  });
}
if (gitaAcceptBtn) {
  gitaAcceptBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    acceptGitaCallback();
  });
}

// Dev-only Room 2 quick review controls:
//   - If Gita banner isn't shown yet -> trigger Gita's purple call notification immediately
//   - If inside Gita's direct call -> jump straight to the Ch3 -> Ch4 epigraph transition
//   - Otherwise -> jump to Doomscroll
r2SkipBtn.addEventListener("click", () => {
  if (!devMode || roomIndex !== 1) return;
  if (r2Phase === "gita-call") {
    launchCh3ToCh4Transition();
  } else if (!gitaCallbackOffered) {
    showGitaCallbackBanner(r2RunId);
  } else {
    // Cancel pending chat timers/typing without wiping Gita's active notification!
    r2Timers.forEach((id) => clearTimeout(id));
    r2Timers = [];
    hideRoom2InteractablesShowcase();
    if (r2DotInterval) {
      clearInterval(r2DotInterval);
      r2DotInterval = null;
    }
    if (r2ActiveTypingEl && r2ActiveTypingEl.parentNode) {
      r2ActiveTypingEl.parentNode.removeChild(r2ActiveTypingEl);
    }
    r2ActiveTypingEl = null;
    enterRoom2Doomscroll(r2RunId);
  }
});
r2ReplayBtn.addEventListener("click", () => {
  if (!devMode || roomIndex !== 1) return;
  startRoom2IdleExperience();
});

// Dev Layout Toolbar button handlers
layoutTabs.forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedObj = btn.dataset.target;
    updateLayoutReadout();
  });
});
scaleDownBtn.addEventListener("click", () => scaleSelectedObject(-0.02));
scaleUpBtn.addEventListener("click", () => scaleSelectedObject(0.02));
rotLeftBtn.addEventListener("click", () => rotateSelectedObject(-2));
rotRightBtn.addEventListener("click", () => rotateSelectedObject(2));
flipObjBtn.addEventListener("click", flipSelectedObject);
zBackBtn.addEventListener("click", () => shiftSelectedZ(-2));
zFrontBtn.addEventListener("click", () => shiftSelectedZ(2));
toggleVisBtn.addEventListener("click", toggleSelectedVisibility);
saveLayoutBtn.addEventListener("click", saveRoom2LayoutToStorage);
resetLayoutBtn.addEventListener("click", resetRoom2LayoutToDefault);
copyLayoutBtn.addEventListener("click", () => {
  const json = JSON.stringify(room2Layout, null, 2);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(json).then(() => {
      copyLayoutBtn.textContent = "COPIED!";
      setTimeout(() => { copyLayoutBtn.textContent = "COPY"; }, 1200);
    }).catch(() => {});
  }
});

// Interactive Room 2 Hover, Click & Dev Drag-and-Drop
function hitTestRoom2(clientX, clientY) {
  if (roomIndex !== 1 || roomTransition) return null;
  const pt = viewportToScene(clientX, clientY);
  const hotspots = getRoom2Hotspots();
  for (let i = 0; i < hotspots.length; i++) {
    if (pointInConvexQuad(pt.x, pt.y, hotspots[i].quad)) {
      return hotspots[i];
    }
  }
  return null;
}

function hitTestEditableObject(clientX, clientY) {
  const pt = viewportToScene(clientX, clientY);
  // Check front-most visible objects first by descending Z-order!
  const order = [...ALL_ROOM2_KEYS]
    .filter((k) => room2Layout[k] && room2Layout[k].visible !== false)
    .sort((a, b) => (room2Layout[b].z || 0) - (room2Layout[a].z || 0));
  for (let i = 0; i < order.length; i++) {
    const key = order[i];
    const b = getEditableBounds(key);
    const cx = b.x + b.w * 0.5;
    const cy = b.y + b.h * 0.5;
    const dx = pt.x - cx;
    const dy = pt.y - cy;
    const rad = (-(b.rot || 0) * Math.PI) / 180;
    const lx = dx * Math.cos(rad) - dy * Math.sin(rad);
    const ly = dx * Math.sin(rad) + dy * Math.cos(rad);
    if (lx >= -b.w * 0.5 && lx <= b.w * 0.5 && ly >= -b.h * 0.5 && ly <= b.h * 0.5) {
      return { key, pt };
    }
  }
  return null;
}

let mousePanActive = false;
let mousePanLastX = 0;
let mousePanTotalPx = 0;
let mousePanVelSceneX = 0;

canvas.addEventListener("mousedown", (e) => {
  if (e.button !== 0) return;
  if (!editLayoutMode) {
    if (!roomTransition && getMaxPanSceneX() > 0) {
      mousePanActive = true;
      mousePanLastX = e.clientX;
      mousePanTotalPx = 0;
      mousePanVelSceneX = 0;
      canvas.style.cursor = "grabbing";
    }
    return;
  }
  if (roomIndex !== 1) return;
  const hit = hitTestEditableObject(e.clientX, e.clientY);
  if (!hit) return;
  e.preventDefault();
  selectedObj = hit.key;
  const item = room2Layout[selectedObj];
  dragState = {
    key: selectedObj,
    startSceneX: hit.pt.x,
    startSceneY: hit.pt.y,
    origX: selectedObj === "char" ? item.footX : item.x,
    origY: selectedObj === "char" ? item.footY : item.y,
  };
  canvas.style.cursor = "grabbing";
  updateLayoutReadout();
});

window.addEventListener("mousemove", (e) => {
  if (mousePanActive && !editLayoutMode) {
    const maxPan = getMaxPanSceneX();
    if (maxPan > 0) {
      const dx = e.clientX - mousePanLastX;
      mousePanLastX = e.clientX;
      const scale = Math.max(window.innerWidth / W, window.innerHeight / H);
      const deltaScene = -(dx / scale) * 1.15;
      mousePanVelSceneX = deltaScene;
      mousePanTotalPx += Math.abs(dx);
      panTargetSceneX = Math.max(-maxPan, Math.min(maxPan, panTargetSceneX + deltaScene));
      if (mousePanTotalPx > 36 && !panHasMoved) {
        panHasMoved = true;
        if (panCue) panCue.classList.add("is-dismissed");
      }
    }
    return;
  }

  if (editLayoutMode && dragState) {
    const pt = viewportToScene(e.clientX, e.clientY);
    const dx = pt.x - dragState.startSceneX;
    const dy = pt.y - dragState.startSceneY;
    const item = room2Layout[dragState.key];
    if (dragState.key === "char") {
      item.footX = Math.round(dragState.origX + dx);
      item.footY = Math.round(dragState.origY + dy);
    } else {
      item.x = Math.round(dragState.origX + dx);
      item.y = Math.round(dragState.origY + dy);
    }
    updateLayoutReadout();
    return;
  }

  if (editLayoutMode && roomIndex === 1) {
    const over = hitTestEditableObject(e.clientX, e.clientY);
    canvas.style.cursor = over ? "grab" : "default";
    activeCardId = null;
    roomTooltip.hidden = true;
    return;
  }

  const hit = hitTestRoom2(e.clientX, e.clientY);
  hoveredHotspot = hit;
  if (hit) {
    canvas.style.cursor = "pointer";
    roomTooltip.hidden = false;
    if (activeCardId !== hit.id) {
      activeCardId = hit.id;
      populateRepoInfoCard(hit, false);
      playHoverCardSfx();
    }
    positionRepoInfoCard(e.clientX, e.clientY);
  } else {
    canvas.style.cursor = getMaxPanSceneX() > 0 ? "grab" : "default";
    activeCardId = null;
    roomTooltip.hidden = true;
  }
});

window.addEventListener("mouseup", () => {
  if (mousePanActive) {
    const maxPan = getMaxPanSceneX();
    if (mousePanTotalPx > 8) {
      if (maxPan > 0) {
        panTargetSceneX = Math.max(-maxPan, Math.min(maxPan, panTargetSceneX + mousePanVelSceneX * 4));
      }
      lastPanDragEndAt = performance.now();
    }
    mousePanActive = false;
    canvas.style.cursor = getMaxPanSceneX() > 0 ? "grab" : "default";
  }
  if (dragState) {
    dragState = null;
    canvas.style.cursor = editLayoutMode ? "grab" : "default";
  }
});

canvas.addEventListener("mouseleave", () => {
  if (dragState) return;
  hoveredHotspot = null;
  activeCardId = null;
  canvas.style.cursor = "default";
  roomTooltip.hidden = true;
});

canvas.addEventListener("click", (e) => {
  if (editLayoutMode || performance.now() - lastPanDragEndAt < 240) return;
  const hit = hitTestRoom2(e.clientX, e.clientY);
  if (!hit) return;
  if (hit.action === "toggleLofi") {
    toggleLofiMusic();
    // Immediately refresh speaker card so user sees PLAYING / STANDBY feedback right away!
    const refreshed = hitTestRoom2(e.clientX, e.clientY);
    if (refreshed) {
      hoveredHotspot = refreshed;
      populateRepoInfoCard(refreshed, true);
      positionRepoInfoCard(e.clientX, e.clientY);
    }
    return;
  }
  if (hit.url) {
    window.open(hit.url, "_blank", "noopener,noreferrer");
  }
});

// Click anywhere on the stage in Room 1 (outside interactive controls) to advance beats effortlessly
const stageViewportEl = document.getElementById("stageViewport");
if (stageViewportEl) {
  stageViewportEl.addEventListener("click", (e) => {
    if (roomIndex !== 0 || roomTransition || editLayoutMode) return;
    if (performance.now() - lastPanDragEndAt < 240) return;
    if (e.target && e.target.closest && e.target.closest("button, a, input, .hud-top, .dev-layout-bar")) {
      return;
    }
    stepForward();
  });
}

loadAllLayers();
