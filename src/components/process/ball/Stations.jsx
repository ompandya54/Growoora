"use client";

import React, { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  CODE_MONITOR, DOMINO, DOMINO_COUNT, DOMINO_CURVE, DOMINO_END, FLAG, GATES, GROW, HOLE, INK, KEYBOARD,
  LAUNCH_END, LAUNCH_RAMP, LIME, MAZE, MAZE_BRANCHES, MAZE_CELL_S, MAZE_PATH, PAINTS, PINK, PINK_DEEP, PINK_SOFT,
  PUDDLES, PUDDLE_S, R, ROCKET_LOCAL_X, SCREEN, SCREEN_FRONT, SCREEN_HIT, SEESAW, START, TIP, TYPE_WINDOW, WHITE,
  ballAt, branchGates, cellPos, clamp01, easeIn, easeOut, mazeWalls, onPlank, plankAngle, range, rollAt, smooth,
} from "./path";
import { BALL_PAINT, CODE_CHARS, drawCode, getBallMaterial, getCodeTexture, getLabelTexture, getScreenMaterial, setScreenReveal } from "./textures";

// Per-frame scratch objects (each station exists once).
const P = new THREE.Vector3();
const Q = new THREE.Quaternion();
const M = new THREE.Matrix4();
const M2 = new THREE.Matrix4();
const C = new THREE.Color();
const SCALE = new THREE.Vector3();

const shadow = { castShadow: true, receiveShadow: true };

function makeWedge(len, height, width, rising) {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.lineTo(len, 0);
  if (rising) s.lineTo(len, height);
  else s.lineTo(0, height);
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: width, bevelEnabled: false });
  g.translate(0, 0, -width / 2);
  return g;
}

/* ------------------------------------------------------------------ */
/* Ball                                                                */
/* ------------------------------------------------------------------ */

export function Ball({ stateRef }) {
  const ref = useRef(null);
  const material = getBallMaterial();
  useFrame(() => {
    const s = stateRef.current.s;
    const m = ref.current;
    if (!m) return;
    ballAt(s, m.position);
    rollAt(s, m.quaternion);
    m.visible = m.position.y > -0.62;
    BALL_PAINT.value.set(...PUDDLE_S.map(([a, b]) => range(s, a, b)));
  });
  return (
    <mesh ref={ref} castShadow>
      <sphereGeometry args={[R, 64, 48]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/* Start tower                                                         */
/* ------------------------------------------------------------------ */

export function StartTower() {
  const ramp = useMemo(() => makeWedge(START.rampTo - START.rampFrom, START.top, 1.2, false), []);
  return (
    <group>
      <RoundedBox args={[1.8, START.top, 1.6]} radius={0.08} position={[START.x, START.top / 2, 0]} {...shadow}>
        <meshStandardMaterial color={WHITE} roughness={0.55} />
      </RoundedBox>
      <mesh geometry={ramp} position={[START.rampFrom, 0, 0]} {...shadow}>
        <meshStandardMaterial color={WHITE} roughness={0.55} />
      </mesh>
      <mesh position={[START.x, START.top * 0.55, 0.805]}>
        <planeGeometry args={[1.4, 0.44]} />
        <meshBasicMaterial map={getLabelTexture("START", { bg: PINK_DEEP, fg: "#FFFFFF" })} toneMapped={false} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* 1. Discover — maze                                                  */
/* ------------------------------------------------------------------ */

const TILE_BASE = new THREE.Color("#FBE3EC");
const TILE_IDLE = new THREE.Color("#F3D6E1");
const TILE_LIT = new THREE.Color(PINK);
const TILE_GLOW = new THREE.Color(PINK_SOFT);
const TILE_SHUT = new THREE.Color("#E3D5DB");

const MAZE_DATA = (() => {
  const { walls, half } = mazeWalls();
  const tiles = [];
  for (let c = 0; c < MAZE.n; c++) {
    for (let r = 0; r < MAZE.n; r++) {
      const pathIndex = MAZE_PATH.findIndex(([pc, pr]) => pc === c && pr === r);
      const branch = MAZE_BRANCHES.findIndex((b) => b.cells.some(([bc, br]) => bc === c && br === r));
      tiles.push({ pos: cellPos(c, r), pathIndex, branch });
    }
  }
  return { walls, half, tiles, gates: branchGates() };
})();

export function Maze({ stateRef }) {
  const tilesRef = useRef(null);
  const wallsRef = useRef(null);
  const gateRefs = useRef([]);
  const { walls, half, tiles, gates } = MAZE_DATA;

  useLayoutEffect(() => {
    const w = wallsRef.current;
    walls.forEach((wall, i) => {
      M.makeTranslation(wall.x, MAZE.wallH / 2, wall.z);
      if (!wall.alongX) M.multiply(M2.makeRotationY(Math.PI / 2));
      M.multiply(M2.makeScale(wall.len, 1, 1));
      w.setMatrixAt(i, M);
    });
    w.instanceMatrix.needsUpdate = true;
    const t = tilesRef.current;
    tiles.forEach((tile, i) => {
      t.setMatrixAt(i, M.makeTranslation(tile.pos.x, 0.05, tile.pos.z));
      t.setColorAt(i, TILE_BASE);
    });
    t.instanceMatrix.needsUpdate = true;
  }, [walls, tiles]);

  useFrame(() => {
    const s = stateRef.current.s;
    const t = tilesRef.current;
    if (!t) return;
    tiles.forEach((tile, i) => {
      if (tile.pathIndex >= 0) {
        const at = MAZE_CELL_S[tile.pathIndex];
        C.copy(TILE_BASE).lerp(TILE_LIT, range(s, at - 0.012, at + 0.008));
      } else if (tile.branch >= 0) {
        const at = MAZE_CELL_S[MAZE_BRANCHES[tile.branch].at];
        const glow = range(s, at - 0.02, at);
        const shut = range(s, at + 0.004, at + 0.03);
        C.copy(TILE_BASE).lerp(TILE_GLOW, glow).lerp(TILE_SHUT, shut);
      } else {
        C.copy(TILE_IDLE);
      }
      t.setColorAt(i, C);
    });
    t.instanceColor.needsUpdate = true;
    gates.forEach((g, i) => {
      const gate = gateRefs.current[i];
      if (!gate) return;
      const at = MAZE_CELL_S[MAZE_BRANCHES[i].at];
      gate.position.y = THREE.MathUtils.lerp(-0.32, MAZE.wallH / 2, smooth(range(s, at + 0.004, at + 0.03)));
    });
  });

  return (
    <group>
      <mesh position={[MAZE.cx, 0.02, 0]} receiveShadow>
        <boxGeometry args={[half * 2 + 0.5, 0.04, half * 2 + 0.5]} />
        <meshStandardMaterial color="#FFF3F7" roughness={0.8} />
      </mesh>
      <instancedMesh ref={tilesRef} args={[undefined, undefined, tiles.length]} receiveShadow>
        <boxGeometry args={[MAZE.cell * 0.9, 0.012, MAZE.cell * 0.9]} />
        <meshStandardMaterial roughness={0.6} />
      </instancedMesh>
      <instancedMesh ref={wallsRef} args={[undefined, undefined, walls.length]} {...shadow}>
        <boxGeometry args={[1, MAZE.wallH, MAZE.wallT]} />
        <meshStandardMaterial color={WHITE} roughness={0.5} />
      </instancedMesh>
      {gates.map((g, i) => (
        <mesh
          key={i}
          ref={(el) => (gateRefs.current[i] = el)}
          position={[g.x, -0.32, g.z]}
          rotation-y={g.alongX ? 0 : Math.PI / 2}
          {...shadow}
        >
          <boxGeometry args={[MAZE.cell - 0.1, MAZE.wallH, MAZE.wallT + 0.02]} />
          <meshStandardMaterial color={PINK_DEEP} roughness={0.45} />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Strategy — domino run                                            */
/* ------------------------------------------------------------------ */

// First contact lean: the top of a domino reaches the next one's face.
const FIRST_LEAN = Math.asin((DOMINO.gap - DOMINO.t) / DOMINO.h);
const ANGLES = new Float32Array(DOMINO_COUNT);

const DOMINO_DATA = (() => {
  const list = [];
  for (let i = 0; i < DOMINO_COUNT; i++) {
    const u = i / (DOMINO_COUNT - 1);
    const p = DOMINO_CURVE.getPointAt(u);
    const tg = DOMINO_CURVE.getTangentAt(u);
    list.push({
      pivot: p.clone().addScaledVector(tg, DOMINO.t / 2),
      yaw: Math.atan2(-tg.z, tg.x),
      start: DOMINO.start + i * DOMINO.step,
      final: i === DOMINO_COUNT - 1 ? DOMINO.last : DOMINO.rest,
    });
  }
  return list;
})();

export function Dominoes({ stateRef }) {
  const ref = useRef(null);
  const flagRef = useRef(null);
  const geometry = useMemo(() => new RoundedBoxGeometry(DOMINO.t, DOMINO.h, DOMINO.w, 2, 0.025), []);
  const flagBase = useRef(null);

  useLayoutEffect(() => {
    const mesh = ref.current;
    DOMINO_DATA.forEach((_, i) => mesh.setColorAt(i, C.set(i % 2 ? PINK_SOFT : WHITE)));
    mesh.instanceColor.needsUpdate = true;
    flagBase.current = Float32Array.from(flagRef.current.geometry.attributes.position.array);
  }, []);

  useFrame((frame) => {
    const s = stateRef.current.s;
    const mesh = ref.current;
    if (!mesh) return;
    // Each domino falls freely but can't pass through the next one: it may lean
    // at most FIRST_LEAN past it while that one stands, and lies parallel to it
    // once both are down. Solved from the end of the line backwards.
    for (let i = DOMINO_COUNT - 1; i >= 0; i--) {
      const d = DOMINO_DATA[i];
      const free = easeIn(range(s, d.start, d.start + DOMINO.fall)) * d.final;
      if (i === DOMINO_COUNT - 1) {
        ANGLES[i] = free;
      } else {
        const next = Math.min(ANGLES[i + 1], DOMINO.rest);
        ANGLES[i] = Math.min(free, next + FIRST_LEAN * (1 - next / DOMINO.rest));
      }
    }
    DOMINO_DATA.forEach((d, i) => {
      const a = ANGLES[i];
      M.makeTranslation(d.pivot.x, 0, d.pivot.z)
        .multiply(M2.makeRotationY(d.yaw))
        .multiply(M2.makeRotationZ(-a))
        .multiply(M2.makeTranslation(-DOMINO.t / 2, DOMINO.h / 2, 0));
      mesh.setMatrixAt(i, M);
    });
    mesh.instanceMatrix.needsUpdate = true;

    // Flag rises up the pole once the last domino lands, and waves.
    const flag = flagRef.current;
    const base = flagBase.current;
    if (flag && base) {
      flag.position.y = THREE.MathUtils.lerp(0.42, 1.72, smooth(range(s, DOMINO_END - 0.004, DOMINO_END + 0.06)));
      const pos = flag.geometry.attributes.position;
      const t = frame.clock.elapsedTime;
      for (let i = 0; i < pos.count; i++) {
        const x = base[i * 3] + 0.475;
        pos.setZ(i, Math.sin(x * 5 - t * 3.2) * 0.07 * x);
      }
      pos.needsUpdate = true;
    }
  });

  return (
    <group>
      <instancedMesh ref={ref} args={[geometry, undefined, DOMINO_COUNT]} {...shadow}>
        <meshStandardMaterial roughness={0.35} />
      </instancedMesh>
      <mesh position={[FLAG.x, 1.1, FLAG.z]} {...shadow}>
        <cylinderGeometry args={[0.035, 0.045, 2.2, 16]} />
        <meshStandardMaterial color={WHITE} roughness={0.4} />
      </mesh>
      <mesh position={[FLAG.x, 2.22, FLAG.z]} castShadow>
        <sphereGeometry args={[0.07, 16, 12]} />
        <meshStandardMaterial color={PINK_DEEP} />
      </mesh>
      <mesh ref={flagRef} position={[FLAG.x + 0.5, 0.42, FLAG.z]} castShadow>
        <planeGeometry args={[0.95, 0.6, 12, 4]} />
        <meshStandardMaterial
          map={getLabelTexture("PLAN ✓", { bg: PINK, fg: "#FFFFFF", w: 512, h: 320, size: 96 })}
          side={THREE.DoubleSide}
          roughness={0.7}
        />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Design — paint puddles and the black & white screen              */
/* ------------------------------------------------------------------ */

function blobGeometry(radius, seed) {
  const shape = new THREE.Shape();
  const n = 48;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const r = radius * (1 + 0.12 * Math.sin(3 * a + seed) + 0.07 * Math.sin(5 * a + seed * 2) + 0.04 * Math.sin(9 * a + seed));
    if (i === 0) shape.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else shape.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  const g = new THREE.ShapeGeometry(shape, 4);
  g.rotateX(-Math.PI / 2);
  return g;
}

const DROPS = [0.9, 2.3, 3.4, 4.6, 5.6];

export function DesignStation({ stateRef }) {
  const material = getScreenMaterial();
  const puddles = useMemo(() => PUDDLES.map((p, i) => blobGeometry(p.r, i * 1.9 + 0.7)), []);
  useFrame((frame) => {
    const s = stateRef.current.s;
    setScreenReveal(easeOut(range(s, SCREEN_HIT.s, SCREEN_HIT.s + 0.26)) * 1.65, frame.clock.elapsedTime);
  });

  return (
    <group>
      {PUDDLES.map((p, i) => (
        <group key={i} position={[p.x, 0, p.z]}>
          <mesh geometry={puddles[i]} position-y={0.012} receiveShadow>
            <meshPhysicalMaterial color={PAINTS[i]} roughness={0.12} clearcoat={1} clearcoatRoughness={0.05} />
          </mesh>
          {DROPS.map((a, j) => (
            <mesh
              key={j}
              position={[Math.cos(a + i) * (p.r + 0.25 + (j % 2) * 0.18), 0.014, Math.sin(a + i) * (p.r + 0.2 + (j % 3) * 0.1)]}
              rotation-x={-Math.PI / 2}
            >
              <circleGeometry args={[0.05 + (j % 3) * 0.03, 16]} />
              <meshPhysicalMaterial color={PAINTS[i]} roughness={0.15} clearcoat={1} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Screen: dark frame, display, stand feet */}
      <RoundedBox
        args={[SCREEN.w + 0.24, SCREEN.h + 0.2, SCREEN.depth]}
        radius={0.06}
        position={[SCREEN.x, SCREEN.bottom + SCREEN.h / 2, SCREEN.z]}
        {...shadow}
      >
        <meshStandardMaterial color={INK} roughness={0.35} metalness={0.2} />
      </RoundedBox>
      <mesh position={[SCREEN.x, SCREEN.bottom + SCREEN.h / 2, SCREEN_FRONT + 0.002]}>
        <planeGeometry args={[SCREEN.w, SCREEN.h]} />
        <primitive object={material} attach="material" />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh key={side} position={[SCREEN.x + side * (SCREEN.w / 2 - 0.4), 0.5, SCREEN.z - 0.45]} rotation-x={-0.35} {...shadow}>
          <boxGeometry args={[0.16, 1.1, 0.16]} />
          <meshStandardMaterial color={INK} roughness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Development — giant keyboard + monitor writing code              */
/* ------------------------------------------------------------------ */

const KEYS = (() => {
  const list = [];
  for (let r = 0; r < KEYBOARD.rows; r++) {
    for (let c = 0; c < KEYBOARD.cols; c++) {
      list.push({
        x: KEYBOARD.cx + (c - (KEYBOARD.cols - 1) / 2) * KEYBOARD.pitch,
        z: KEYBOARD.cz + (r - (KEYBOARD.rows - 1) / 2) * KEYBOARD.pitch,
      });
    }
  }
  return list;
})();
const KEY_UP = new THREE.Color(WHITE);
const KEY_DOWN = new THREE.Color(PINK);
const KB_W = KEYBOARD.cols * KEYBOARD.pitch + 0.5;
const KB_D = KEYBOARD.rows * KEYBOARD.pitch + 0.5;

export function DevStation({ stateRef }) {
  const keysRef = useRef(null);
  const keyGeo = useMemo(() => new RoundedBoxGeometry(KEYBOARD.key, 0.12, KEYBOARD.key, 2, 0.04), []);
  const rampIn = useMemo(() => makeWedge(1.25, KEYBOARD.top, 1.3, true), []);
  const rampOut = useMemo(() => makeWedge(1.25, KEYBOARD.top, 1.3, false), []);
  const codeTex = getCodeTexture();

  useFrame(() => {
    const s = stateRef.current.s;
    const keys = keysRef.current;
    if (!keys) return;
    ballAt(s, P);
    const onBoard = P.y > R + 0.12;
    KEYS.forEach((k, i) => {
      const d = Math.hypot(P.x - k.x, P.z - k.z);
      const press = onBoard ? clamp01(1 - (d - 0.12) / 0.34) : 0;
      keys.setMatrixAt(i, M.makeTranslation(k.x, 0.2 - press * 0.07, k.z));
      keys.setColorAt(i, C.copy(KEY_UP).lerp(KEY_DOWN, press));
    });
    keys.instanceMatrix.needsUpdate = true;
    keys.instanceColor.needsUpdate = true;
    drawCode(range(s, TYPE_WINDOW[0], TYPE_WINDOW[1] - 0.02) * CODE_CHARS);
  });

  const left = KEYBOARD.cx - KB_W / 2;
  const right = KEYBOARD.cx + KB_W / 2;
  return (
    <group>
      <RoundedBox args={[KB_W, 0.14, KB_D]} radius={0.05} position={[KEYBOARD.cx, 0.07, KEYBOARD.cz]} {...shadow}>
        <meshStandardMaterial color={INK} roughness={0.45} />
      </RoundedBox>
      <instancedMesh ref={keysRef} args={[keyGeo, undefined, KEYS.length]} {...shadow}>
        <meshStandardMaterial roughness={0.4} />
      </instancedMesh>
      <mesh geometry={rampIn} position={[left - 1.25, 0, 1.0]} {...shadow}>
        <meshStandardMaterial color={WHITE} roughness={0.55} />
      </mesh>
      <mesh geometry={rampOut} position={[right, 0, -0.65]} {...shadow}>
        <meshStandardMaterial color={WHITE} roughness={0.55} />
      </mesh>

      {/* Monitor on a stand */}
      <RoundedBox
        args={[CODE_MONITOR.w + 0.2, CODE_MONITOR.h + 0.2, 0.14]}
        radius={0.06}
        position={[CODE_MONITOR.x, CODE_MONITOR.y, CODE_MONITOR.z]}
        {...shadow}
      >
        <meshStandardMaterial color={INK} roughness={0.35} metalness={0.2} />
      </RoundedBox>
      <mesh position={[CODE_MONITOR.x, CODE_MONITOR.y, CODE_MONITOR.z + 0.072]}>
        <planeGeometry args={[CODE_MONITOR.w, CODE_MONITOR.h]} />
        <meshBasicMaterial map={codeTex} toneMapped={false} />
      </mesh>
      <mesh position={[CODE_MONITOR.x, 0.35, CODE_MONITOR.z - 0.05]} {...shadow}>
        <boxGeometry args={[0.3, 0.7, 0.14]} />
        <meshStandardMaterial color={INK} roughness={0.4} />
      </mesh>
      <RoundedBox args={[1.6, 0.06, 0.9]} radius={0.03} position={[CODE_MONITOR.x, 0.03, CODE_MONITOR.z]} {...shadow}>
        <meshStandardMaterial color={INK} roughness={0.4} />
      </RoundedBox>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Testing & Launch — check gates, ramp, seesaw, rocket             */
/* ------------------------------------------------------------------ */

const BADGE_OFF = new THREE.Color("#E4D6DC");
const BADGE_ON = new THREE.Color(LIME);
const PUFFS = 20;
const ROCKET_BASE = onPlank(ROCKET_LOCAL_X, SEESAW.thick / 2, SEESAW.theta, new THREE.Vector3());

function rocketAt(t, target) {
  return target.set(ROCKET_BASE.x - 0.5 * t, ROCKET_BASE.y + 15 * Math.pow(t, 1.8) + 0.6 * t, 0);
}

function Gate({ gate, stateRef }) {
  const badge = useRef(null);
  const tick = useRef(null);
  useFrame(() => {
    ballAt(stateRef.current.s, P);
    const on = smooth(range(P.x, gate.x - 0.1, gate.x + 0.5));
    if (badge.current) badge.current.material.color.copy(BADGE_OFF).lerp(BADGE_ON, on);
    if (tick.current) tick.current.scale.setScalar(Math.max(on, 0.001));
  });
  return (
    <group position={[gate.x, 0, 0]}>
      {[-0.8, 0.8].map((z) => (
        <mesh key={z} position={[0, 0.78, z]} {...shadow}>
          <boxGeometry args={[0.14, 1.56, 0.14]} />
          <meshStandardMaterial color={WHITE} roughness={0.45} />
        </mesh>
      ))}
      <mesh position={[0, 1.6, 0]} rotation-y={Math.PI / 2} {...shadow}>
        <boxGeometry args={[1.88, 0.16, 0.16]} />
        <meshStandardMaterial color={PINK_DEEP} roughness={0.45} />
      </mesh>
      <mesh position={[0, 1.98, 0.02]}>
        <planeGeometry args={[1.25, 0.39]} />
        <meshBasicMaterial map={getLabelTexture(gate.label)} toneMapped={false} />
      </mesh>
      <group position={[0, 2.5, 0.02]}>
        <mesh ref={badge} rotation-x={Math.PI / 2} castShadow>
          <cylinderGeometry args={[0.22, 0.22, 0.06, 32]} />
          <meshStandardMaterial color="#E4D6DC" roughness={0.4} />
        </mesh>
        <group ref={tick} position-z={0.035}>
          <mesh position={[-0.065, -0.015, 0]} rotation-z={-Math.PI / 4}>
            <boxGeometry args={[0.12, 0.045, 0.02]} />
            <meshBasicMaterial color={INK} />
          </mesh>
          <mesh position={[0.035, 0.025, 0]} rotation-z={Math.PI / 4}>
            <boxGeometry args={[0.22, 0.045, 0.02]} />
            <meshBasicMaterial color={INK} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

export function LaunchStation({ stateRef }) {
  const plank = useRef(null);
  const rocket = useRef(null);
  const flame = useRef(null);
  const puffs = useRef(null);
  const ramp = useMemo(() => makeWedge(LAUNCH_RAMP.to - LAUNCH_RAMP.from, LAUNCH_RAMP.top, 1.0, true), []);
  const pivot = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-0.42, 0);
    s.lineTo(0.42, 0);
    s.lineTo(0, SEESAW.y - SEESAW.thick / 2);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 1.0, bevelEnabled: false });
    g.translate(0, 0, -0.5);
    return g;
  }, []);

  useFrame((frame) => {
    const s = stateRef.current.s;
    const angle = plankAngle(s);
    if (plank.current) plank.current.rotation.z = angle;

    const t = range(s, TIP[1], LAUNCH_END);
    const r = rocket.current;
    if (r) {
      if (t <= 0) {
        onPlank(ROCKET_LOCAL_X, SEESAW.thick / 2, angle, r.position);
        r.rotation.z = angle;
      } else {
        rocketAt(t, r.position);
        r.rotation.z = SEESAW.theta * (1 - smooth(Math.min(1, t * 3)));
      }
      r.visible = t < 0.999;
    }
    if (flame.current) {
      const on = t > 0 && t < 1;
      flame.current.scale.set(on ? 1 : 0.001, on ? 1 + 0.3 * Math.sin(frame.clock.elapsedTime * 45) : 0.001, on ? 1 : 0.001);
    }

    const pm = puffs.current;
    if (pm) {
      for (let k = 0; k < PUFFS; k++) {
        let scale = 0;
        if (k < 6) {
          // Launch burst rolling out from the plank.
          const age = range(s, TIP[1], TIP[1] + 0.35);
          const a = (k / 6) * Math.PI * 2;
          P.set(ROCKET_BASE.x + Math.cos(a) * age * 1.6, ROCKET_BASE.y * 0.6 + age * 0.5, Math.sin(a) * age * 1.2);
          scale = age > 0 ? (0.16 + age * 0.5) * (1 - smooth(range(age, 0.45, 1))) : 0;
        } else {
          const born = 0.02 + (k - 6) * 0.045;
          const age = t - born;
          rocketAt(born, P);
          P.x += Math.sin(k * 7.1) * 0.12;
          P.y -= 0.15;
          if (age > 0) scale = (0.12 + age * 1.0) * (1 - smooth(range(age, 0.3, 0.75)));
        }
        M.compose(P, Q.identity(), SCALE.setScalar(Math.max(scale, 0.0001)));
        pm.setMatrixAt(k, M);
      }
      pm.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group>
      {GATES.map((g) => (
        <Gate key={g.label} gate={g} stateRef={stateRef} />
      ))}

      <mesh geometry={ramp} position={[LAUNCH_RAMP.from, 0, 0]} {...shadow}>
        <meshStandardMaterial color={WHITE} roughness={0.55} />
      </mesh>
      <mesh
        position={[(LAUNCH_RAMP.to + LAUNCH_RAMP.ledgeTo) / 2, LAUNCH_RAMP.top / 2, 0]}
        {...shadow}
      >
        <boxGeometry args={[LAUNCH_RAMP.ledgeTo - LAUNCH_RAMP.to, LAUNCH_RAMP.top, 1.0]} />
        <meshStandardMaterial color={WHITE} roughness={0.55} />
      </mesh>

      <mesh geometry={pivot} position={[SEESAW.x, 0, 0]} {...shadow}>
        <meshStandardMaterial color={PINK_DEEP} roughness={0.4} />
      </mesh>
      <group ref={plank} position={[SEESAW.x, SEESAW.y, 0]} rotation-z={-SEESAW.theta}>
        <RoundedBox args={[SEESAW.half * 2, SEESAW.thick, SEESAW.width]} radius={0.04} {...shadow}>
          <meshStandardMaterial color={WHITE} roughness={0.45} />
        </RoundedBox>
      </group>

      {/* Rocket (origin at its base) */}
      <group ref={rocket}>
        <mesh position-y={0.5} {...shadow}>
          <cylinderGeometry args={[0.2, 0.22, 0.75, 32]} />
          <meshStandardMaterial color={WHITE} roughness={0.3} />
        </mesh>
        <mesh position-y={1.05} castShadow>
          <coneGeometry args={[0.2, 0.36, 32]} />
          <meshStandardMaterial color={PINK} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.62, 0.19]}>
          <sphereGeometry args={[0.075, 20, 16]} />
          <meshPhysicalMaterial color={PAINTS[1]} roughness={0.1} clearcoat={1} />
        </mesh>
        {[0, 1, 2].map((i) => (
          <group key={i} rotation-y={(i * Math.PI * 2) / 3}>
            <mesh position={[0, 0.2, 0.24]} castShadow>
              <boxGeometry args={[0.04, 0.34, 0.22]} />
              <meshStandardMaterial color={PINK_DEEP} roughness={0.4} />
            </mesh>
          </group>
        ))}
        <mesh ref={flame} position-y={-0.12} rotation-x={Math.PI}>
          <coneGeometry args={[0.13, 0.42, 20]} />
          <meshBasicMaterial color="#FFB23D" toneMapped={false} />
        </mesh>
      </group>
      <instancedMesh ref={puffs} args={[undefined, undefined, PUFFS]}>
        <sphereGeometry args={[1, 18, 14]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.9} />
      </instancedMesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Support & Evolution — seed hole, plant, growth bars              */
/* ------------------------------------------------------------------ */

const STEM = new THREE.CatmullRomCurve3([
  new THREE.Vector3(HOLE.x, 0.03, HOLE.z),
  new THREE.Vector3(HOLE.x - 0.06, 0.8, HOLE.z + 0.05),
  new THREE.Vector3(HOLE.x + 0.1, 1.6, HOLE.z - 0.05),
  new THREE.Vector3(HOLE.x, 2.45, HOLE.z),
]);
const STEM_SEGS = 64;
const STEM_RADIAL = 8;
const LEAVES = [0.24, 0.34, 0.47, 0.57, 0.7, 0.79].map((t, i) => ({ t, side: i % 2 ? 1 : -1, size: 1.05 - i * 0.07 }));
const BARS = [0.8, 1.4, 2.1, 3.0];
const BAR_COLORS = [PINK_SOFT, "#FF9CC8", "#FF6FAA", PINK_DEEP];

export function GrowStation({ stateRef }) {
  const stem = useRef(null);
  const leafRefs = useRef([]);
  const flower = useRef(null);
  const barRefs = useRef([]);
  const stemGeo = useMemo(() => new THREE.TubeGeometry(STEM, STEM_SEGS, 0.055, STEM_RADIAL, false), []);
  const leafGeo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.bezierCurveTo(0.22, 0.14, 0.46, 0.17, 0.72, 0);
    s.bezierCurveTo(0.46, -0.17, 0.22, -0.14, 0, 0);
    return new THREE.ShapeGeometry(s, 12);
  }, []);

  useFrame(() => {
    const s = stateRef.current.s;
    const g = easeOut(range(s, GROW[0], GROW[1]));
    if (stem.current) {
      stem.current.geometry.setDrawRange(0, Math.floor(g * STEM_SEGS) * STEM_RADIAL * 6);
      stem.current.visible = g > 0.001;
    }
    LEAVES.forEach((leaf, i) => {
      const el = leafRefs.current[i];
      if (el) el.scale.setScalar(Math.max(smooth(range(g, leaf.t, leaf.t + 0.16)) * leaf.size, 0.0001));
    });
    if (flower.current) flower.current.scale.setScalar(Math.max(easeOut(range(g, 0.84, 1)), 0.0001));
    BARS.forEach((h, i) => {
      const el = barRefs.current[i];
      if (!el) return;
      const k = smooth(range(s, GROW[0] + i * 0.03, GROW[0] + 0.065 + i * 0.03));
      el.scale.y = Math.max(k, 0.0001);
      el.position.y = (h * k) / 2;
    });
  });

  const top = STEM.getPoint(1);
  return (
    <group>
      <mesh position={[HOLE.x + 0.6, 0.02, HOLE.z - 0.3]} receiveShadow>
        <cylinderGeometry args={[2.0, 2.1, 0.04, 64]} />
        <meshStandardMaterial color="#F2C6D6" roughness={0.95} />
      </mesh>
      <mesh position={[HOLE.x, 0.042, HOLE.z]} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[0.43, 40]} />
        <meshBasicMaterial color="#2A1A23" />
      </mesh>
      <mesh position={[HOLE.x, 0.05, HOLE.z]} rotation-x={-Math.PI / 2} {...shadow}>
        <torusGeometry args={[0.46, 0.05, 12, 48]} />
        <meshStandardMaterial color={WHITE} roughness={0.4} />
      </mesh>

      <mesh ref={stem} geometry={stemGeo} castShadow>
        <meshStandardMaterial color="#56B62B" roughness={0.5} />
      </mesh>
      {LEAVES.map((leaf, i) => {
        const p = STEM.getPoint(leaf.t);
        return (
          <group key={i} position={p} rotation={[0, leaf.side > 0 ? 0.35 : Math.PI + 0.35, 0.55]}>
            <mesh ref={(el) => (leafRefs.current[i] = el)} geometry={leafGeo} scale={0.0001} castShadow>
              <meshStandardMaterial color={LIME} roughness={0.5} side={THREE.DoubleSide} />
            </mesh>
          </group>
        );
      })}
      <group ref={flower} position={top} scale={0.0001}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <mesh
            key={i}
            position={[Math.cos((i * Math.PI) / 3) * 0.2, 0, Math.sin((i * Math.PI) / 3) * 0.2]}
            rotation-y={(-i * Math.PI) / 3}
            scale={[0.22, 0.07, 0.13]}
            castShadow
          >
            <sphereGeometry args={[1, 20, 14]} />
            <meshStandardMaterial color={PINK} roughness={0.4} />
          </mesh>
        ))}
        <mesh position-y={0.04} castShadow>
          <sphereGeometry args={[0.11, 20, 14]} />
          <meshStandardMaterial color="#FFC83D" roughness={0.5} />
        </mesh>
      </group>

      {BARS.map((h, i) => (
        <mesh key={i} ref={(el) => (barRefs.current[i] = el)} position={[HOLE.x + 1.7 + i * 0.85, 0, HOLE.z - 1.2]} scale-y={0.0001} {...shadow}>
          <boxGeometry args={[0.6, h, 0.6]} />
          <meshStandardMaterial color={BAR_COLORS[i]} roughness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

