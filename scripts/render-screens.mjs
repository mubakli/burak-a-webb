/**
 * Switches on the four computers in public/museum-room.webp, and draws the
 * screens of the projects that have no computer in the photo.
 *
 * Each picture is drawn as a small one-bit bitmap, bent onto the glass, and added
 * to the photo as light, so the real reflections and the dark tube edge survive.
 * Writes to public/screens, per project:
 *   <slug>.webp         the lit glass, laid over the photo
 *   <slug>-moves.webp   the part of that glass that changes, one frame under another;
 *                       pixels equal to the lit glass are left out
 *   <slug>-screen.webp   the whole picture, flat, for the project lists
 *   <slug>-window.webp   only the program's window, for the project page
 *   <slug>-steps.webp   the changing part of the two flat pictures, in full
 * and, next to the home page code, screens.json and more-screens.json (where it all
 * goes) and screens.css (when each frame shows). Projects outside the photo only get
 * the flat pictures.
 *
 *   node scripts/render-screens.mjs
 *   node scripts/render-screens.mjs --flat   seconds instead of half a minute: leaves
 *                                            the pictures on the photo as they are
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const W = 128;
const H = 96;
/** Output pixels per unit of the 1200x1600 photo. The photo file itself has 2. */
const SCALE = 4;
const MARGIN = 14;

// ---------------------------------------------------------------- drawing

const FONT = {
  A: "0110 1001 1111 1001 1001", C: "0111 1000 1000 1000 0111", D: "1110 1001 1001 1001 1110",
  E: "1111 1000 1110 1000 1111", G: "0111 1000 1011 1001 0111", K: "1001 1010 1100 1010 1001",
  L: "1000 1000 1000 1000 1111", M: "10001 11011 10101 10001 10001", N: "1001 1101 1011 1001 1001",
  O: "0110 1001 1001 1001 0110", P: "1110 1001 1110 1000 1000", R: "1110 1001 1110 1010 1001",
  S: "0111 1000 0110 0001 1110", T: "11111 00100 00100 00100 00100", U: "1001 1001 1001 1001 0110",
  V: "10001 10001 10001 01010 00100", Y: "10001 01010 00100 00100 00100", H: "1001 1001 1111 1001 1001", I: "1 1 1 1 1", W: "10001 10001 10101 11011 10001",
  B: "1110 1001 1110 1001 1110", F: "1111 1000 1110 1000 1000", J: "0011 0001 0001 1001 0110", X: "1001 1001 0110 1001 1001",
  $: "01111 10100 01110 00101 11110", 0: "0110 1001 1001 1001 0110", 1: "010 110 010 010 111", 2: "1110 0001 0110 1000 1111",
  ".": "0 0 0 0 1", "?": "1110 0001 0110 0000 0100", " ": "00 00 00 00 00",
};

function canvas() {
  const bits = new Uint8Array(W * H).fill(1);
  /** Pixels that belong to a window rather than the desktop. */
  const windows = new Uint8Array(W * H);
  const set = (x, y, on) => {
    if (x >= 0 && y >= 0 && x < W && y < H) bits[y * W + x] = on;
  };
  const c = {
    bits,
    windows,
    /** Marks a box and its one-pixel shadow. */
    own(x, y, w, h) {
      for (let j = 0; j <= h; j++) for (let i = 0; i <= w; i++) {
        if ((i < w && j < h) || (i > 0 && j > 0)) windows[(y + j) * W + x + i] = 1;
      }
    },
    fill(x, y, w, h, on = 0) {
      for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) set(i, j, on);
    },
    frame(x, y, w, h) {
      c.fill(x, y, w, 1); c.fill(x, y + h - 1, w, 1); c.fill(x, y, 1, h); c.fill(x + w - 1, y, 1, h);
    },
    dither(x, y, w, h) {
      for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) set(i, j, (i + j) % 2);
    },
    width: (text, size = 1) => [...text].reduce((sum, ch) => sum + (FONT[ch].indexOf(" ") + 1) * size, -size),
    text(x, y, text, on = 0, size = 1) {
      for (const ch of text) {
        const rows = ch === " " ? ["00"] : FONT[ch].split(" ");
        rows.forEach((row, j) => [...row].forEach((bit, i) => bit === "1" && c.fill(x + i * size, y + j * size, size, size, on)));
        x += (rows[0].length + 1) * size;
      }
    },
    /** Grey desktop with a menu bar across the top. */
    desktop(menus) {
      c.dither(0, 0, W, H);
      c.fill(0, 0, W, 9, 1);
      c.fill(0, 9, W, 1);
      let x = 5;
      for (const menu of menus) { c.text(x, 2, menu); x += c.width(menu) + 7; }
    },
    window(x, y, w, h, title) {
      c.own(x, y, w, h);
      c.fill(x + 1, y + 1, w, h);
      c.fill(x, y, w, h, 1);
      c.frame(x, y, w, h);
      for (let j = y + 2; j < y + 9; j += 2) c.fill(x + 2, j, w - 4, 1);
      c.fill(x, y + 10, w, 1);
      c.fill(x + 4, y + 2, 7, 7, 1); c.frame(x + 4, y + 2, 7, 7);
      const tw = c.width(title);
      const tx = x + Math.round((w - tw) / 2);
      c.fill(tx - 3, y + 1, tw + 6, 9, 1);
      c.text(tx, y + 3, title);
    },
    tick(x, y, on = 0) {
      for (let i = 0; i < 3; i++) c.fill(x + i, y + 3 + i, 2, 2, on);
      for (let i = 0; i < 6; i++) c.fill(x + 2 + i, y + 5 - i, 2, 2, on);
    },
  };
  return c;
}

/** A payment stopped by an alert box. Any state but "stopped" is still being checked. */
function paymentGuard(state = "STOPPED") {
  const c = canvas();
  c.desktop(["PAY", "EDIT", "RULES"]);
  c.window(6, 14, 94, 62, "INVOICES");
  for (let i = 0; i < 6; i++) { c.fill(12, 30 + i * 7, 26 + ((i * 11) % 17), 2); c.fill(78, 30 + i * 7, 14, 2); }
  // Alert, on top; the project page shows only this box.
  c.windows.fill(0);
  c.own(22, 32, 101, 56);
  c.fill(23, 33, 101, 56); c.fill(22, 32, 100, 55, 1); c.frame(22, 32, 100, 55); c.frame(24, 34, 96, 51); c.frame(25, 35, 94, 49);
  // Shield: a peak in the middle, straight sides, then a point.
  for (let i = 0; i < 28; i++) {
    const top = 42 + Math.round(Math.abs(i - 13.5) / 3.4);
    const drop = Math.abs(i - 13.5) / 14;
    c.fill(33 + i, top, 1, Math.round(72 - 17 * drop ** 1.7) - top);
  }
  if (state === "STOPPED") for (let i = 0; i < 11; i++) { c.fill(39 + i, 49 + i, 4, 1, 1); c.fill(51 - i, 49 + i, 4, 1, 1); }
  c.text(68, 43, "PAYMENT", 0); c.text(68, 51, state === "BLINK" ? "STOPPED" : state, 0);
  c.fill(76, 66, 32, 13); c.fill(77, 67, 30, 11, 1); c.fill(78, 68, 28, 9); c.fill(79, 69, 26, 7, 1);
  c.text(88, 70, "OK");
  return c;
}

/** `step` counts half bars, drawn from left to right. */
function report(step = 10) {
  const c = canvas();
  c.desktop(["REPORT", "EDIT", "PERIOD"]);
  c.window(6, 14, 115, 77, "PAGES");
  c.fill(16, 30, 1, 53); c.fill(16, 82, 98, 1);
  for (let y = 36; y < 82; y += 10) for (let x = 18; x < 113; x += 3) c.fill(x, y, 1, 1);
  [[16, 22], [27, 24], [20, 33], [35, 31], [28, 47]].forEach(([before, now], i) => {
    const x = 22 + i * 18;
    c.dither(x, 82 - before, 6, before); c.frame(x, 82 - before, 6, before);
    const height = Math.round((now * Math.min(2, Math.max(0, step - i * 2))) / 2);
    c.fill(x + 7, 82 - height, 6, height);
  });
  return c;
}

/** The bar is on row `at`; `done` rows already have their mark. */
function matching(at = 3, done = 5) {
  const c = canvas();
  c.desktop(["DATA", "EDIT", "MATCH"]);
  c.window(5, 14, 117, 77, "PROGRAMS");
  c.fill(5, 34, 117, 1); c.text(12, 27, "OLD"); c.text(56, 27, "NEW");
  const rows = [[30, 28], [22, 25], [33, 33], [26, 19], [24, 30]];
  rows.forEach(([a, b], i) => {
    const y = 39 + i * 10;
    const chosen = i === at;
    if (chosen) c.fill(7, y - 2, 113, 10);
    c.fill(12, y + 1, a, 3, chosen ? 1 : 0);
    c.fill(56, y + 1, b, 3, chosen ? 1 : 0);
    if (i >= done) return;
    if (i === 3) c.text(106, y, "?", chosen ? 1 : 0); else c.tick(104, y - 1, chosen ? 1 : 0);
  });
  return c;
}

/** The left half is behind Burak's head, so both windows sit to the right. */
function translation(typed = "EN", caret = false) {
  const c = canvas();
  c.desktop(["SITE", "EDIT", "SYNC", "PULL"]);
  c.window(52, 12, 50, 36, "SITE");
  c.text(60, 25, "TR", 0, 3);
  c.window(73, 42, 50, 34, "SITE");
  if (typed) c.text(83, 57, typed, 0, 3);
  if (caret) c.fill(83 + typed.length * 15, 57, 2, 15);
  return c;
}

/** Candles between the two prices at which the program sells by itself. */
function market(candles = 9) {
  const c = canvas();
  c.desktop(["TRADE", "EDIT", "ORDERS"]);
  c.window(6, 14, 115, 77, "MARKET");
  for (let x = 13; x < 87; x += 4) { c.fill(x, 33, 2, 1); c.fill(x, 80, 2, 1); }
  [[62, 9, 0], [58, 10, 0], [60, 8, 1], [51, 13, 0], [54, 9, 1], [58, 12, 1], [47, 15, 0], [42, 9, 0], [35, 11, 0]]
    .slice(0, candles).forEach(([y, h, down], i) => {
      const x = 14 + i * 8;
      c.fill(x + 2, y - 4, 1, h + 8);
      c.fill(x, y, 5, h);
      if (!down) c.fill(x + 1, y + 1, 3, h - 2, 1);
    });
  c.text(92, 31, "SELL"); c.text(92, 78, "STOP");
  c.fill(91, 48, 24, 16); c.text(95, 53, "BUY", 1);
  return c;
}

/** One bill on the left, what everybody owes on the right. */
function bill(paid = 2) {
  const c = canvas();
  c.desktop(["BILL", "EDIT", "GROUP"]);
  c.window(6, 14, 115, 77, "DINNER");
  c.frame(14, 30, 37, 50);
  for (let i = 0; i < 9; i++) { c.fill(14 + i * 4, 79, 4, 1, 1); c.fill(15 + i * 4, 80, 3, 1); c.fill(16 + i * 4, 81, 1, 1); }
  for (let i = 0; i < 4; i++) { c.fill(19, 36 + i * 6, 12 + ((i * 5) % 7), 2); c.fill(41, 36 + i * 6, 5, 2); }
  c.fill(19, 61, 27, 1); c.text(19, 67, "$120");
  [40, 40, 24, 16].forEach((share, i) => {
    const y = 30 + i * 14;
    c.fill(59, y, 4, 4); c.fill(57, y + 5, 8, 4);
    c.frame(69, y, 34, 9);
    c.dither(70, y + 1, Math.round((share / 40) * 32), 7);
    if (i < paid) { c.fill(69, y, Math.round((share / 40) * 32) + 2, 9); c.tick(107, y); }
  });
  return c;
}

/** The same question in four languages. */
function survey(language = 1) {
  const c = canvas();
  c.desktop(["GUEST", "EDIT", "EXCEL"]);
  c.window(6, 14, 115, 77, "SURVEY");
  ["TR", "EN", "DE", "RU"].forEach((name, i) => {
    const x = 15 + i * 25;
    if (i === language) c.fill(x, 29, 22, 11); else c.frame(x, 29, 22, 11);
    c.text(x + 6, 32, name, i === language ? 1 : 0);
  });
  [1, 0, -1].forEach((mood, i) => {
    const x = 20 + i * 32, y = 48, chosen = i === 0;
    for (let j = 0; j < 23; j++) for (let k = 0; k < 23; k++) {
      const r = Math.hypot(j - 11, k - 11);
      if (r <= 11.4 && (chosen || r > 10.2)) c.fill(x + k, y + j, 1, 1);
    }
    const on = chosen ? 1 : 0;
    c.fill(x + 6, y + 7, 3, 3, on); c.fill(x + 14, y + 7, 3, 3, on);
    for (let k = -5; k <= 5; k++) c.fill(x + 11 + k, y + 16 - Math.round((mood * k * k) / 8) + (mood > 0 ? 1 : mood < 0 ? -2 : 0), 1, 2, on);
  });
  c.fill(20, 78, 87, 1); c.fill(20, 83, 52, 1);
  return c;
}

/** An event with a poster and a way in. */
function events(pressed = false) {
  const c = canvas();
  c.desktop(["CLUB", "EDIT", "EVENTS"]);
  c.window(6, 14, 115, 77, "NEXT EVENT");
  // Poster: a microphone on a stand.
  c.fill(14, 30, 42, 54);
  for (let j = 0; j < 20; j++) {
    const half = j < 6 ? Math.round(Math.sqrt(36 - (6 - j) ** 2)) : j > 13 ? Math.round(Math.sqrt(Math.max(0, 36 - (j - 13) ** 2))) : 6;
    c.fill(35 - half, 36 + j, half * 2, 1, 1);
  }
  for (let j = 40; j < 50; j += 3) c.fill(29, j, 12, 1);
  c.fill(25, 48, 2, 7, 1); c.fill(43, 48, 2, 7, 1);
  for (let i = 0; i < 9; i++) { const y = 55 + Math.round(Math.sqrt(81 - (9 - i) ** 2) * 0.55); c.fill(25 + i, y, 2, 2, 1); c.fill(43 - i, y, 2, 2, 1); }
  c.fill(34, 61, 2, 14, 1); c.fill(27, 75, 16, 2, 1);
  c.text(64, 31, "TALK", 0, 2);
  [46, 38, 43].forEach((w, i) => c.fill(64, 47 + i * 5, w, 2));
  c.frame(64, 66, 48, 17); c.frame(65, 67, 46, 15);
  if (pressed) c.fill(67, 69, 42, 11);
  c.text(80, 72, "JOIN", pressed ? 1 : 0);
  return c;
}

/** A week. The second request for the taken hour is turned away. */
function booking(state = "refused") {
  const c = canvas();
  c.desktop(["WEEK", "EDIT", "BOOK"]);
  c.window(6, 14, 115, 77, "WEEK");
  for (let i = 0; i <= 5; i++) c.fill(13 + i * 20, 29, 1, 56);
  for (let i = 0; i <= 4; i++) c.fill(13, 29 + i * 14, 101, 1);
  [[0, 0, 2], [1, 1, 1], [3, 0, 1], [4, 1, 2], [0, 3, 1], [3, 3, 1]].forEach(([day, hour, long]) => {
    c.dither(15 + day * 20, 31 + hour * 14, 17, long * 14 - 3);
  });
  // The hour everybody wants, already full.
  c.fill(54, 58, 18, 13); c.tick(58, 60, 1);
  const [x, y] = state === "away" ? [80, 65] : state === "near" ? [70, 62] : [62, 65];
  c.fill(x, y, 24, 15, 1); c.frame(x, y, 24, 15);
  if (state === "refused") for (let i = 0; i < 9; i++) { c.fill(x + 7 + i, y + 3 + i, 2, 1); c.fill(x + 15 - i, y + 3 + i, 2, 1); }
  else c.text(x + 10, y + 5, "?");
  return c;
}

/** A letter hanging from a hook. */
function mail(pull = 0) {
  const c = canvas();
  c.desktop(["MAIL", "EDIT", "MODEL"]);
  c.window(6, 14, 115, 77, "INBOX");
  const y = 50 - pull;
  c.fill(16, y, 60, 34);
  for (let i = 0; i < 29; i++) { const j = Math.round(i * 0.5); c.fill(17 + i, y + 1 + j, 1, 1, 1); c.fill(74 - i, y + 1 + j, 1, 1, 1); }
  // Line, then the hook in front of the letter, with a dark edge so the flap stays behind it.
  c.fill(50, 25, 2, y - 25);
  const hook = [];
  for (let j = 0; j < 16; j++) hook.push([50, y + j]);
  for (let a = 0; a <= 40; a++) { const t = (a / 40) * Math.PI; hook.push([Math.round(42 + Math.cos(t) * 8), Math.round(y + 16 + Math.sin(t) * 9)]); }
  for (let j = 0; j < 4; j++) hook.push([34 + j, y + 11 + j], [34, y + 11 + j]);
  for (const [px, py] of hook) if (py > y) c.fill(px - 1, py - 1, 4, 4);
  for (const [px, py] of hook) c.fill(px, py, 2, 2, 1);
  c.text(85, 38, "REAL"); c.frame(85, 46, 29, 7);
  c.text(85, 60, "FAKE"); c.frame(85, 68, 29, 7); c.fill(85, 68, 27, 7);
  c.fill(85, 46, 3, 7);
  return c;
}

// ---------------------------------------------------------------- the glass

/**
 * quad: corners in photo units: top-left, top-right, bottom-right, bottom-left.
 * frames: arguments for draw(); the first is the picture at rest.
 * timeline: [frame, how many ticks it stays], tick in milliseconds.
 */
const screens = [
  {
    slug: "risk-adaptive-agent-security", draw: paymentGuard,
    frames: [[], ["CHECK"], ["CHECK."], ["CHECK.."], ["CHECK..."], ["BLINK"]],
    tick: 300, timeline: [[0, 20], [1, 2], [2, 2], [3, 2], [4, 3], [0, 1], [5, 1], [0, 1], [5, 1], [0, 3]],
    quad: [[748, 757], [873, 773], [859, 862], [738, 842]],
    bulge: [0.03, 0.07], inset: 0.055, tube: true, light: [0.50, 0.60, 0.62],
  },
  {
    slug: "enterprise-analytics-dashboard", draw: report,
    frames: [[], ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((step) => [step])],
    tick: 130, timeline: [[0, 62], ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((frame) => [frame, frame === 1 ? 4 : 1]), [0, 10]],
    quad: [[912, 908], [1097, 944], [1073, 1066], [896, 1024]],
    bulge: [0.015, 0.04], inset: 0.04, tube: true, light: [0.55, 0.61, 0.57],
  },
  {
    slug: "osym-data-pipeline", draw: matching,
    frames: [[], [0, 0], [1, 1], [2, 2], [3, 3], [3, 4], [4, 4]],
    tick: 420, timeline: [[0, 14], [1, 1], [2, 1], [3, 1], [4, 2], [5, 1], [6, 1], [0, 4]],
    quad: [[380, 514], [514, 525], [501, 634], [369, 620]],
    bulge: [0, 0], inset: 0.02, tube: false, light: [0.72, 0.77, 0.82],
  },
  {
    slug: "bilingual-site-sync", draw: translation,
    frames: [[], ["EN", true], ["", true], ["", false], ["E", true]],
    tick: 450, timeline: [[0, 6], [1, 1], [0, 1], [1, 1], [0, 1], [1, 1], [2, 1], [3, 1], [2, 1], [4, 1], [1, 1], [0, 1], [1, 1], [0, 2]],
    quad: [[648, 607], [791, 623], [771, 736], [628, 715.5]],
    // The Macintosh in front hides the lower right corner.
    clip: [[600, 590], [800, 590], [800, 700], [767.5, 711], [729, 730.5], [600, 730]],
    bulge: [0, 0], inset: 0.02, tube: false, light: [0.75, 0.78, 0.74],
  },
];

/** Projects without a computer in the photo. */
const flatScreens = [
  { slug: "virtual-trade", draw: market, frames: [[], [6], [7], [8]], tick: 420, timeline: [[0, 12], [1, 2], [2, 2], [3, 2], [0, 3]] },
  { slug: "splitable", draw: bill, frames: [[], [0], [1], [3], [4]], tick: 420, timeline: [[0, 11], [3, 2], [4, 4], [1, 2], [2, 2], [0, 2]] },
  { slug: "hotel-survey", draw: survey, frames: [[], [2], [3], [0]], tick: 600, timeline: [[0, 8], [1, 2], [2, 2], [3, 2], [0, 2]] },
  { slug: "medeniyetekno", draw: events, frames: [[], [true]], tick: 220, timeline: [[0, 25], [1, 1], [0, 1], [1, 2], [0, 5]] },
  { slug: "scheduling-platform", draw: booking, frames: [[], ["away"], ["near"]], tick: 380, timeline: [[0, 14], [1, 3], [2, 1], [0, 1], [2, 1], [0, 4]] },
  { slug: "phishing-email-detection", draw: mail, frames: [[], [1], [2], [3]], tick: 260, timeline: [[0, 20], [1, 1], [2, 1], [3, 4], [2, 1], [1, 1], [0, 1], [1, 1], [2, 3], [1, 1], [0, 4]] },
];

/** Projective map from the quad to the unit square. */
function toUnit([[x0, y0], [x1, y1], [x2, y2], [x3, y3]]) {
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const det = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / det;
  const h = (dx1 * dy3 - dx3 * dy1) / det;
  const [a, b, c] = [x1 - x0 + g * x1, x3 - x0 + h * x3, x0];
  const [d, e, f] = [y1 - y0 + g * y1, y3 - y0 + h * y3, y0];
  const m = [e - f * h, c * h - b, b * f - c * e, f * g - d, a - c * g, c * d - a * f, d * h - e * g, b * g - a * h, a * e - b * d];
  return (x, y) => {
    const w = m[6] * x + m[7] * y + m[8];
    return [(m[0] * x + m[1] * y + m[2]) / w, (m[3] * x + m[4] * y + m[5]) / w];
  };
}

function inside(polygon, x, y) {
  let hit = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i], [xj, yj] = polygon[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}

/** Three box passes: close enough to a gaussian, on one float channel. */
function blur(source, w, h, sigma) {
  let from = Float32Array.from(source), to = new Float32Array(w * h);
  const r = Math.max(1, Math.round((Math.sqrt(4 * sigma * sigma + 1) - 1) / 2));
  const pass = (count, length, step, stride) => {
    for (let k = 0; k < count; k++) {
      let sum = 0;
      const at = (i) => (i < 0 || i >= length ? 0 : from[k * stride + i * step]);
      for (let i = -r; i <= r; i++) sum += at(i);
      for (let i = 0; i < length; i++) { to[k * stride + i * step] = sum / (2 * r + 1); sum += at(i + r + 1) - at(i - r); }
    }
    [from, to] = [to, from];
  };
  for (let i = 0; i < 3; i++) { pass(h, w, 1, w); pass(w, h, w, 1); }
  return from;
}

const toLinear = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const toSrgb = (v) => 255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * Math.min(v, 1) ** (1 / 2.4) - 0.055);
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/** Repeatable grain, so a second run gives the same files. */
let seed = 7;
const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

const INK = [20, 35, 31];
const PAPER = [214, 224, 218];

const save = (image, w, h, path) =>
  image.resize(w * 8, h * 8, { kernel: "nearest" }).webp({ lossless: true, effort: 6 }).toFile(path);

/** The flat pictures. Returns the window's box and the changing box, in bitmap pixels. */
async function saveFlat(slug, pictures) {
  const [{ bits: rest, windows }] = pictures;
  /** `skip` tells which pixels stay empty. */
  const pixels = (bits, skip) => {
    const data = Buffer.alloc(W * H * 4);
    for (let i = 0; i < W * H; i++) data.set([...(bits[i] ? PAPER : INK), skip?.(i) ? 0 : 255], i * 4);
    return sharp(data, { raw: { width: W, height: H, channels: 4 } });
  };
  const window = bounds(W, H, (i) => windows[i]);
  const tight = bounds(W, H, (i) => pictures.some(({ bits }) => bits[i] !== rest[i]));
  // One still pixel all round, or the edge of the box shows a hairline of the picture below.
  const moves = { left: tight.left - 1, top: tight.top - 1, width: tight.width + 2, height: tight.height + 2 };

  await save(pixels(rest), W, H, `public/screens/${slug}-screen.webp`);
  const cut = await pixels(rest, (i) => !windows[i]).extract(window).png().toBuffer();
  await save(sharp(cut), window.width, window.height, `public/screens/${slug}-window.webp`);
  const steps = await stack(await Promise.all(pictures.map(({ bits }) => pixels(bits).extract(moves).png().toBuffer())), moves);
  await save(sharp(steps), moves.width, moves.height * pictures.length, `public/screens/${slug}-steps.webp`);
  return { window, moves };
}

function bounds(w, h, test) {
  let [x0, y0, x1, y1] = [w, h, -1, -1];
  for (let i = 0; i < w * h; i++) {
    if (!test(i)) continue;
    const x = i % w, y = (i / w) | 0;
    x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
  }
  return { left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 };
}

/** Frames under one another. */
const stack = (frames, { width, height }) =>
  sharp({ create: { width, height: height * frames.length, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite(frames.map((input, i) => ({ input, left: 0, top: i * height })))
    .png().toBuffer();

/** Where a box sits inside another, in percent. */
const within = (box, frame) => ({
  left: `${(((box.left - frame.left) / frame.width) * 100).toFixed(3)}%`,
  top: `${(((box.top - frame.top) / frame.height) * 100).toFixed(3)}%`,
  width: `${((box.width / frame.width) * 100).toFixed(3)}%`,
  height: `${((box.height / frame.height) * 100).toFixed(3)}%`,
});

mkdirSync("public/screens", { recursive: true });

/** The photo around one screen with `bits` glowing on its glass. */
async function light({ quad, clip, bulge, inset, tube, light }, bits) {
  seed = 7;
  const xs = quad.map(([x]) => x), ys = quad.map(([, y]) => y);
  const left = Math.floor(Math.min(...xs)) - MARGIN, top = Math.floor(Math.min(...ys)) - MARGIN;
  const width = Math.ceil(Math.max(...xs)) + MARGIN - left, height = Math.ceil(Math.max(...ys)) + MARGIN - top;
  const w = width * SCALE, h = height * SCALE;
  const unit = toUnit(quad);

  const photo = await sharp("public/museum-room.webp")
    .extract({ left: left * 2, top: top * 2, width: width * 2, height: height * 2 })
    .resize(w, h, { kernel: "cubic" }).removeAlpha().raw().toBuffer();

  const emitted = new Float32Array(w * h);
  const glass = new Float32Array(w * h);
  for (let py = 0; py < h; py++) {
    for (let px = 0; px < w; px++) {
      let light = 0, cover = 0;
      for (const [sx, sy] of [[0.25, 0.25], [0.75, 0.25], [0.25, 0.75], [0.75, 0.75]]) {
        const x = left + (px + sx) / SCALE, y = top + (py + sy) / SCALE;
        if (clip && !inside(clip, x, y)) continue;
        const [u, v] = unit(x, y).map((n) => n * 2 - 1);
        const bu = u / (1 + bulge[0] * (1 - v * v)), bv = v / (1 + bulge[1] * (1 - u * u));
        // Tubes have rounded corners; panels are cut square.
        const corner = tube ? (Math.abs(bu) ** 14 + Math.abs(bv) ** 14) ** (1 / 14) : Math.max(Math.abs(bu), Math.abs(bv));
        if (corner <= 1) cover++;
        const [iu, iv] = [bu / (1 - inset), bv / (1 - inset)];
        if (Math.abs(iu) >= 1 || Math.abs(iv) >= 1) continue;
        const cx = ((iu + 1) / 2) * W, cy = ((iv + 1) / 2) * H;
        const on = bits[Math.floor(cy) * W + Math.floor(cx)];
        const row = cy % 1;
        const line = tube
          ? 1 - 0.3 * Math.abs(row * 2 - 1) ** 2
          : 1 - 0.14 * Number(row < 0.14 || cx % 1 < 0.14);
        // Tubes fade to the edges and carry the camera's slow refresh band; panels fade with the angle.
        const field = tube
          ? (1 - 0.26 * (iu * iu + iv * iv) / 2) * (1 - 0.13 * Math.exp(-(((iv - 0.42) / 0.2) ** 2)))
          : 0.84 + 0.13 * iu * 0.5 + 0.1 * iv;
        light += (on ? 1 : tube ? 0.015 : 0.05) * line * field;
      }
      emitted[py * w + px] = light / 4;
      glass[py * w + px] = cover / 4;
    }
  }

  const focus = blur(emitted, w, h, SCALE * (tube ? 0.42 : 0.3));
  const halo = blur(emitted, w, h, SCALE * 2.2);
  const spill = blur(emitted, w, h, SCALE * 7);
  const out = Buffer.alloc(w * h * 4);
  const edge = 6 * SCALE;
  for (let i = 0; i < w * h; i++) {
    const px = i % w, py = (i / w) | 0;
    const x = left + px / SCALE, y = top + py / SCALE;
    const seen = !clip || inside(clip, x, y) ? 1 : 0;
    const grain = 1 + (random() + random() - 1) * 0.05;
    for (let k = 0; k < 3; k++) {
      const base = toLinear(photo[i * 3 + k]);
      const glow = (focus[i] * 0.9 + halo[i] * (tube ? 0.11 : 0.06)) * light[k] * grain;
      const onCase = base * spill[i] * light[k] * 0.55 * seen;
      out[i * 4 + k] = toSrgb(base + glow * glass[i] + onCase * (1 - glass[i]));
    }
    const near = Math.min(px, py, w - 1 - px, h - 1 - py);
    out[i * 4 + 3] = 255 * smooth(0, edge, near) * (glass[i] || seen);
  }
  return { out, w, h, patch: { x: left, y: top, width, height } };
}

const flatOnly = process.argv.includes("--flat");
const MANIFEST = "src/components/home/museum/screens.json";
const before = flatOnly ? JSON.parse(readFileSync(MANIFEST, "utf8")) : {};
const manifest = {};
let css = "/* Written by scripts/render-screens.mjs. Frames sit under one another; each key moves one into view. */\n";

/** Writes when each frame shows, and returns the numbers the page needs about it. */
function motion({ slug, frames, tick, timeline }, { window, moves }) {
  const total = timeline.reduce((sum, [, ticks]) => sum + ticks, 0);
  let at = 0;
  css += `@keyframes moves-${slug} {\n`;
  for (const [frame, ticks] of timeline) {
    css += `  ${((at / total) * 100).toFixed(2)}% { transform: translateY(${((-100 * frame) / frames.length).toFixed(4)}%); }\n`;
    at += ticks;
  }
  css += "}\n";
  return {
    window: { width: window.width * 8, height: window.height * 8 },
    steps: { width: moves.width * 8, height: moves.height * 8 * frames.length },
    onScreen: within(moves, { left: 0, top: 0, width: W, height: H }),
    onWindow: within(moves, window),
    frames: frames.length,
    seconds: (total * tick) / 1000,
    /** How long the first picture stays before anything moves. */
    rest: (timeline[0][1] * tick) / 1000,
  };
}

const more = {};
for (const screen of flatScreens) {
  more[screen.slug] = motion(screen, await saveFlat(screen.slug, screen.frames.map((args) => screen.draw(...args))));
}
writeFileSync("src/components/home/museum/more-screens.json", `${JSON.stringify(more, null, 2)}\n`);

for (const screen of screens) {
  const { slug, draw, frames } = screen;
  const pictures = frames.map((args) => draw(...args));
  const { window, moves } = await saveFlat(slug, pictures);
  if (flatOnly) {
    const { patch, area } = before[slug];
    manifest[slug] = { patch, area, ...motion(screen, { window, moves }) };
    continue;
  }

  const lit = [];
  for (const { bits } of pictures) lit.push(await light(screen, bits));
  const [{ out: rest, w, h, patch }] = lit;
  const image = (raw) => sharp(raw, { raw: { width: w, height: h, channels: 4 } });
  await image(rest).webp({ quality: 78, alphaQuality: 80, effort: 6 }).toFile(`public/screens/${slug}.webp`);

  const area = bounds(w, h, (i) => lit.some(({ out }) => Math.abs(out[i * 4 + 1] - rest[i * 4 + 1]) > 5));
  // Keep only what differs, with a little room around it so the edges stay soft.
  for (const { out } of lit.slice(1)) {
    const changed = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) changed[i] = Math.abs(out[i * 4 + 1] - rest[i * 4 + 1]) > 5 ? 1 : 0;
    const near = blur(changed, w, h, SCALE / 2);
    for (let i = 0; i < w * h; i++) out[i * 4 + 3] *= smooth(0.02, 0.2, near[i]);
  }
  const still = Buffer.from(rest);
  for (let i = 0; i < w * h; i++) still[i * 4 + 3] = 0;
  lit[0] = { out: still };
  const strip = await stack(await Promise.all(lit.map(({ out }) => image(out).extract(area).png().toBuffer())), area);
  const { size } = await sharp(strip).webp({ quality: 74, alphaQuality: 60, effort: 6 }).toFile(`public/screens/${slug}-moves.webp`);

  manifest[slug] = {
    patch,
    area: { x: patch.x + area.left / SCALE, y: patch.y + area.top / SCALE, width: area.width / SCALE, height: area.height / SCALE },
    ...motion(screen, { window, moves }),
  };
  console.log(slug, `${frames.length} frames, ${Math.round(size / 1024)} KB`);
}

writeFileSync(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`);
writeFileSync("src/components/home/museum/screens.css", css);
