/**
 * Layout and timeline for the Process page "ball run".
 *
 * Everything is a pure function of the journey value s (0-6): s = 0 is the
 * intro, s = k is "arrived at phase k". The ball rolls left to right through
 * six stations laid out along +x, so scrolling back plays everything in
 * reverse. No physics engine: each motion is scripted, which keeps it smooth
 * and exactly reversible.
 */

import * as THREE from "three";

export const R = 0.32; // ball radius
export const TOTAL = 6;

export const clamp01 = (v) => Math.min(Math.max(v, 0), 1);
export const lerp = (a, b, t) => a + (b - a) * t;
export const range = (s, a, b) => clamp01((s - a) / (b - a));
export const smooth = (v) => v * v * (3 - 2 * v);
export const smoother = (v) => v * v * v * (v * (v * 6 - 15) + 10);
export const easeIn = (v) => v * v;
export const easeOut = (v) => 1 - (1 - v) * (1 - v);

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const EASE = { linear: (v) => v, in: easeIn, out: easeOut, inOut: smooth };

/* ------------------------------------------------------------------ */
/* Palette                                                             */
/* ------------------------------------------------------------------ */

export const BG = "#FDE9F0";
export const FLOOR = "#F9DDE7";
export const PINK = "#FF4F9A";
export const PINK_DEEP = "#E11D74";
export const PINK_SOFT = "#FFC2DA";
export const WHITE = "#FFFFFF";
export const INK = "#2B2530";
export const LIME = "#8FE63B";
export const PAINTS = ["#8FE63B", "#3BA7FF", "#FFC83D", "#8B5CF6"];

/* ------------------------------------------------------------------ */
/* Station 0: start tower                                              */
/* ------------------------------------------------------------------ */

export const START = { x: -10.7, top: 2.4, rampFrom: -9.8, rampTo: -5.4 };

/* ------------------------------------------------------------------ */
/* Station 1: Discover — maze                                          */
/* ------------------------------------------------------------------ */

export const MAZE = { cx: 2, cell: 1.3, n: 5, wallH: 0.5, wallT: 0.14 };
export const cellPos = (c, r) => V(MAZE.cx + (c - 2) * MAZE.cell, 0, (r - 2) * MAZE.cell);

// The right way through, and the dead ends that branch off it.
export const MAZE_PATH = [
  [0, 2], [1, 2], [1, 3], [1, 4], [2, 4], [3, 4], [3, 3], [3, 2], [3, 1], [4, 1], [4, 2],
];
export const MAZE_BRANCHES = [
  { at: 1, cells: [[1, 1], [1, 0], [0, 0], [0, 1]] },
  { at: 3, cells: [[0, 4], [0, 3]] },
  { at: 5, cells: [[4, 4], [4, 3]] },
  { at: 7, cells: [[2, 2], [2, 3]] },
  { at: 8, cells: [[3, 0], [2, 0], [2, 1]] },
];

const edgeKey = (a, b) => {
  const [p, q] = [`${a[0]},${a[1]}`, `${b[0]},${b[1]}`].sort();
  return `${p}|${q}`;
};

/** Wall segments: { x, z, len, alongX } */
export function mazeWalls() {
  const open = new Set();
  for (let i = 1; i < MAZE_PATH.length; i++) open.add(edgeKey(MAZE_PATH[i - 1], MAZE_PATH[i]));
  for (const b of MAZE_BRANCHES) {
    const chain = [MAZE_PATH[b.at], ...b.cells];
    for (let i = 1; i < chain.length; i++) open.add(edgeKey(chain[i - 1], chain[i]));
  }
  const { cx, cell, n } = MAZE;
  const half = (n / 2) * cell;
  const walls = [];
  // Vertical walls (between columns, and the left/right borders).
  for (let c = -1; c < n; c++) {
    for (let r = 0; r < n; r++) {
      const x = cx + (c - 2 + 0.5) * cell;
      const z = (r - 2) * cell;
      if (c === -1 && r === 2) continue; // entrance
      if (c === n - 1 && r === 2) continue; // exit
      if (c >= 0 && c < n - 1 && open.has(edgeKey([c, r], [c + 1, r]))) continue;
      walls.push({ x, z, len: cell + MAZE.wallT, alongX: false });
    }
  }
  // Horizontal walls (between rows, and the top/bottom borders).
  for (let r = -1; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const z = (r - 2 + 0.5) * cell;
      const x = cx + (c - 2) * cell;
      if (r >= 0 && r < n - 1 && open.has(edgeKey([c, r], [c, r + 1]))) continue;
      walls.push({ x, z, len: cell + MAZE.wallT, alongX: true });
    }
  }
  return { walls, half };
}

/** Where each dead end's gate sits (the opening between junction and branch). */
export function branchGates() {
  return MAZE_BRANCHES.map((b) => {
    const a = cellPos(...MAZE_PATH[b.at]);
    const c = cellPos(...b.cells[0]);
    return { x: (a.x + c.x) / 2, z: (a.z + c.z) / 2, alongX: a.x === c.x };
  });
}

/* ------------------------------------------------------------------ */
/* Station 2: Strategy — dominoes                                      */
/* ------------------------------------------------------------------ */

// fall = how long one domino takes to topple; rest = its final lean (they settle
// parallel, each resting on the next); last = the final one lies almost flat.
export const DOMINO = { h: 0.95, w: 0.5, t: 0.12, gap: 0.42, start: 1.6, step: 0.012, fall: 0.07, rest: 1.19, last: 1.45 };
export const DOMINO_CURVE = new THREE.CatmullRomCurve3(
  [V(8.6, 0, 0), V(10.4, 0, -0.3), V(12.4, 0, -1.3), V(14.6, 0, -1.6), V(16.8, 0, -0.9), V(18.7, 0, -0.5)],
  false,
  "centripetal"
);
export const DOMINO_COUNT = Math.floor(DOMINO_CURVE.getLength() / DOMINO.gap) + 1;
export const FLAG = { x: 19.55, z: -0.45 };
export const DOMINO_END = DOMINO.start + (DOMINO_COUNT - 1) * DOMINO.step + DOMINO.fall;

/* ------------------------------------------------------------------ */
/* Station 3: Design — paint + black & white screen                    */
/* ------------------------------------------------------------------ */

export const PUDDLES = [
  { x: 22.0, z: -0.8, r: 0.72 },
  { x: 23.7, z: -0.1, r: 0.7 },
  { x: 25.3, z: -0.9, r: 0.74 },
  { x: 26.9, z: -0.2, r: 0.68 },
];
export const SCREEN = { x: 30, z: -3.2, w: 5.6, h: 3.4, bottom: 0.1, depth: 0.15 };
export const SCREEN_FRONT = SCREEN.z + SCREEN.depth / 2;
export const SCREEN_HIT = { s: 2.84, uv: [0.5, (R - SCREEN.bottom) / SCREEN.h] };

/* ------------------------------------------------------------------ */
/* Station 4: Development — giant keyboard + code monitor              */
/* ------------------------------------------------------------------ */

export const KEYBOARD = { cx: 41, cz: 0.2, cols: 11, rows: 4, pitch: 0.7, key: 0.6, top: 0.26 };
export const CODE_MONITOR = { x: 41, z: -3.7, w: 4.8, h: 3.0, y: 2.15 };
export const TYPE_WINDOW = [3.6, 4.0];

/* ------------------------------------------------------------------ */
/* Station 5: Testing & Launch — gates, ramp, seesaw, rocket           */
/* ------------------------------------------------------------------ */

export const GATES = [
  { x: 48.6, label: "SPEED" },
  { x: 50.6, label: "MOBILE" },
  { x: 52.6, label: "SECURE" },
];
export const LAUNCH_RAMP = { from: 53.8, to: 57.0, top: 1.75, ledgeTo: 57.5 };
export const SEESAW = { x: 59.9, y: 0.58, half: 2.3, thick: 0.12, width: 0.9, theta: THREE.MathUtils.degToRad(13) };
export const ROCKET_LOCAL_X = 1.95;
const BALL_ON_PLANK_X = -1.9;
export const TIP = [4.78, 4.86]; // ball lands -> plank slams down
export const LAUNCH_END = 5.45;

export function plankAngle(s) {
  const t = easeIn(range(s, TIP[0], TIP[1]));
  return lerp(-SEESAW.theta, SEESAW.theta, t);
}

/** World position of a point on the plank (local x along it, local y above its centre). */
export function onPlank(lx, ly, angle, target) {
  const c = Math.cos(angle);
  const sn = Math.sin(angle);
  return target.set(SEESAW.x + lx * c - ly * sn, SEESAW.y + lx * sn + ly * c, 0);
}

/* ------------------------------------------------------------------ */
/* Station 6: Support & Evolution — seed hole, plant, growth bars      */
/* ------------------------------------------------------------------ */

export const HOLE = { x: 70.5, z: 0 };
export const GROW = [5.84, 5.99];

/* ------------------------------------------------------------------ */
/* The ball's route                                                    */
/* ------------------------------------------------------------------ */

const curve = (pts) => new THREE.CatmullRomCurve3(pts, false, "centripetal");

const mazePts = [
  V(MAZE.cx - 2.5 * MAZE.cell - 1.0, R, 0),
  ...MAZE_PATH.map(([c, r]) => cellPos(c, r).setY(R)),
  V(MAZE.cx + 2.5 * MAZE.cell + 0.9, R, 0),
];

const LAND = onPlank(BALL_ON_PLANK_X, SEESAW.thick / 2 + R, -SEESAW.theta, V(0, 0, 0));
const RIDE_END = onPlank(BALL_ON_PLANK_X, SEESAW.thick / 2 + R, SEESAW.theta, V(0, 0, 0));
const contactZ = SCREEN_FRONT + R + 0.005;
const kTop = KEYBOARD.top + R;

const SEGMENTS = [
  // Intro -> roll off the start tower and down the ramp.
  { s: [0.22, 0.62], ease: "in", c: curve([V(START.x, START.top + R, 0), V(START.rampFrom + 0.1, START.top + R, 0), V(START.rampTo + 0.2, R + 0.05, 0), V(-3.0, R, 0), mazePts[0]]) },
  // 1. Find the way through the maze.
  { s: [0.62, 1.0], ease: "out", c: curve(mazePts) },
  { s: [1.0, 1.3], ease: "linear", c: curve([mazePts[mazePts.length - 1], V(6.9, R, 0)]) },
  // 2. Tap the first domino, bounce off and roll alongside the chain.
  { s: [1.3, DOMINO.start], ease: "in", c: curve([V(6.9, R, 0), V(DOMINO_CURVE.points[0].x - DOMINO.t / 2 - R, R, 0)]) },
  { s: [DOMINO.start, 2.05], ease: "out", c: curve([V(DOMINO_CURVE.points[0].x - DOMINO.t / 2 - R, R, 0), V(8.35, R, 0.55), V(9.6, R, 1.25), V(12.5, R, 1.35), V(14.5, R, 1.3)]) },
  { s: [2.05, 2.35], ease: "linear", c: curve([V(14.5, R, 1.3), V(16.0, R, 1.25)]) },
  // 3. Through the paint, into the screen, and back out.
  { s: [2.35, 2.62], ease: "linear", c: curve([V(16.0, R, 1.25), V(19.0, R, 0.4), V(21.0, R, -0.55)]) },
  { s: [2.62, SCREEN_HIT.s], ease: "linear", c: curve([V(21.0, R, -0.55), ...PUDDLES.map((p) => V(p.x, R, p.z)), V(28.6, R, -0.7), V(29.85, R, -2.0), V(SCREEN.x, R, contactZ)]) },
  { s: [SCREEN_HIT.s, 3.05], ease: "out", c: curve([V(SCREEN.x, R, contactZ), V(30.4, R, -1.9), V(31.7, R, -1.2), V(33.0, R, -1.0)]) },
  { s: [3.05, 3.35], ease: "linear", c: curve([V(33.0, R, -1.0), V(34.5, R, -0.9)]) },
  // 4. Up onto the keyboard and across the keys.
  { s: [3.35, TYPE_WINDOW[0]], ease: "linear", c: curve([V(34.5, R, -0.9), V(35.5, R, 0.4), V(36.6, kTop - 0.05, 1.0), V(37.35, kTop, 1.15)]) },
  { s: TYPE_WINDOW, ease: "linear", c: curve([V(37.35, kTop, 1.15), V(44.6, kTop, -0.85)]) },
  { s: [4.0, 4.3], ease: "linear", c: curve([V(44.6, kTop, -0.85), V(45.6, kTop - 0.1, -0.5), V(46.5, R, -0.2), V(47.2, R, 0)]) },
  // 5. Through the test gates, up the ramp, drop onto the seesaw.
  { s: [4.3, 4.55], ease: "linear", c: curve([V(47.2, R, 0), V(53.2, R, 0)]) },
  { s: [4.55, 4.72], ease: "out", c: curve([V(53.2, R, 0), V(53.9, 0.38, 0), V(55.4, 0.82 + 0.365, 0), V(LAUNCH_RAMP.to, LAUNCH_RAMP.top + R, 0), V(LAUNCH_RAMP.ledgeTo - 0.05, LAUNCH_RAMP.top + R, 0)]) },
  { s: [4.72, TIP[0]], ease: "in", c: curve([V(LAUNCH_RAMP.ledgeTo - 0.05, LAUNCH_RAMP.top + R, 0), V(57.7, LAUNCH_RAMP.top + R - 0.04, 0), V(57.95, 1.75, 0), LAND.clone()]) },
  { s: TIP, ride: true },
  { s: [4.95, 5.25], ease: "out", c: curve([RIDE_END.clone(), V(58.1, R, 0.85), V(59.4, R, 1.5), V(62.6, R, 1.5), V(64.6, R, 1.2)]) },
  { s: [5.25, 5.5], ease: "linear", c: curve([V(64.6, R, 1.2), V(66.2, R, 0.9)]) },
  // 6. Into the seed hole.
  { s: [5.5, 5.78], ease: "inOut", c: curve([V(66.2, R, 0.9), V(68.6, R, 0.35), V(70.0, R, 0.05), V(HOLE.x - 0.08, R - 0.06, 0)]) },
  { s: [5.78, GROW[0]], ease: "in", c: curve([V(HOLE.x - 0.08, R - 0.06, 0), V(HOLE.x, -0.2, 0), V(HOLE.x, -0.95, 0)]) },
];

/** Ball centre at journey value s (written into target). */
export function ballAt(s, target) {
  let prev = null;
  for (const seg of SEGMENTS) {
    if (s < seg.s[0]) break;
    prev = seg;
    if (s <= seg.s[1]) {
      const u = (s - seg.s[0]) / (seg.s[1] - seg.s[0]);
      if (seg.ride) return onPlank(BALL_ON_PLANK_X, SEESAW.thick / 2 + R, plankAngle(s), target);
      return seg.c.getPointAt(EASE[seg.ease](u), target);
    }
  }
  if (!prev) return SEGMENTS[0].c.getPointAt(0, target);
  if (prev.ride) return onPlank(BALL_ON_PLANK_X, SEESAW.thick / 2 + R, plankAngle(s), target);
  return prev.c.getPointAt(1, target);
}

/* ------------------------------------------------------------------ */
/* Precomputed rolling + event times                                   */
/* ------------------------------------------------------------------ */

const SAMPLES = 3000;
const UP = V(0, 1, 0);

function buildRoll() {
  const quats = [new THREE.Quaternion()];
  const a = V(0, 0, 0);
  const b = V(0, 0, 0);
  const d = V(0, 0, 0);
  const axis = V(0, 0, 0);
  const step = new THREE.Quaternion();
  ballAt(0, a);
  for (let i = 1; i <= SAMPLES; i++) {
    ballAt((i / SAMPLES) * TOTAL, b);
    d.subVectors(b, a).setY(0);
    const dist = d.length();
    const q = quats[i - 1].clone();
    if (dist > 1e-6) {
      axis.crossVectors(UP, d).normalize();
      step.setFromAxisAngle(axis, dist / R);
      q.premultiply(step);
    }
    quats.push(q);
    a.copy(b);
  }
  return quats;
}

const ROLL = buildRoll();

/** Ball orientation at s, so it rolls exactly as far as it travels. */
export function rollAt(s, target) {
  const f = clamp01(s / TOTAL) * SAMPLES;
  const i = Math.min(Math.floor(f), SAMPLES - 1);
  return target.slerpQuaternions(ROLL[i], ROLL[i + 1], f - i);
}

/** First and last s at which the ball centre is within `radius` of (x, z). */
function window2D(x, z, radius, from, to) {
  const p = V(0, 0, 0);
  let first = null;
  let last = null;
  for (let i = 0; i <= 1200; i++) {
    const s = from + ((to - from) * i) / 1200;
    ballAt(s, p);
    if (Math.hypot(p.x - x, p.z - z) < radius) {
      if (first === null) first = s;
      last = s;
    }
  }
  return [first ?? from, last ?? from];
}

/** When the ball reaches each maze cell on the right path. */
export const MAZE_CELL_S = MAZE_PATH.map(([c, r]) => {
  const p = cellPos(c, r);
  const [a, b] = window2D(p.x, p.z, 0.25, 0.6, 1.02);
  return (a + b) / 2;
});

/** When the ball passes through each paint puddle. */
export const PUDDLE_S = PUDDLES.map((p) => window2D(p.x, p.z, p.r * 0.9, 2.5, SCREEN_HIT.s));
