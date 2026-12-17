"use client";

/**
 * Scroll-driven 3D journey for the Process page.
 *
 * The page writes scroll progress (0-1) into stateRef.current.target. Here the
 * camera glides along a path from a wide overview (keyframe 0) through six
 * stations (keyframes 1-6), and each station's model "builds" as the camera
 * arrives (its activation goes 0 -> 1 near its keyframe).
 */

import React, { useLayoutEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Edges, Environment, Lightformer, RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";

const LIME = "#8FE63B";
const BG = "#0D0E0E";
const PAPER = "#ECECE6";

// Station centres: a zig-zag that climbs and moves away from the overview camera.
const STATIONS = [
  [0, 0, 0],
  [7, 1.6, -9],
  [-1, 3.2, -18],
  [7, 4.8, -27],
  [-1, 6.4, -36],
  [6, 8, -45],
].map((p) => new THREE.Vector3(...p));

const OVERVIEW_CAM = new THREE.Vector3(14, 17, 16);
const OVERVIEW_LOOK = new THREE.Vector3(3, 3.5, -22);

// Camera sits in front of each station, alternating sides for a swinging flight.
const CAM_KEYS = [
  OVERVIEW_CAM,
  ...STATIONS.map((s, i) => s.clone().add(new THREE.Vector3(i % 2 ? 2.6 : -2.6, 2.1, 7.2))),
];
const LOOK_KEYS = [OVERVIEW_LOOK, ...STATIONS.map((s) => s.clone().add(new THREE.Vector3(0, 1.4, 0)))];

const AXIS_X = new THREE.Vector3(1, 0, 0);
const clamp01 = (v) => Math.min(Math.max(v, 0), 1);
const smooth = (v) => v * v * (3 - 2 * v);
const smoother = (v) => v * v * v * (v * (v * 6 - 15) + 10);
const easeOutCubic = (v) => 1 - Math.pow(1 - v, 3);

// How "arrived" the camera is at keyframe k (1-6): 1 at the station, 0 one step away.
const activation = (s, k) => smooth(clamp01(1 - Math.abs(s - k)));

/* ------------------------------------------------------------------ */
/* Camera                                                              */
/* ------------------------------------------------------------------ */

// Scratch vectors reused every frame (only one camera rig exists).
const SCRATCH = { look: new THREE.Vector3(), dir: new THREE.Vector3(), right: new THREE.Vector3(), up: new THREE.Vector3(0, 1, 0) };

function CameraRig({ stateRef }) {
  const camCurve = useMemo(() => new THREE.CatmullRomCurve3(CAM_KEYS, false, "centripetal"), []);
  const lookCurve = useMemo(() => new THREE.CatmullRomCurve3(LOOK_KEYS, false, "centripetal"), []);
  useFrame((frame, dt) => {
    // Camera and size come from the frame state (not useThree) so the compiler
    // knows these per-frame writes happen outside render.
    const { camera, size } = frame;
    const tmp = SCRATCH;
    const st = stateRef.current;
    st.time = frame.clock.elapsedTime;
    // Ease the scroll value so the flight never jerks with the wheel.
    st.s = THREE.MathUtils.damp(st.s, st.target * 6, 3, Math.min(dt, 0.05));

    // Dwell: the camera slows near each station so there's time to read.
    const seg = Math.min(Math.floor(st.s), 5);
    const eased = seg + smoother(clamp01(st.s - seg));
    const u = eased / 6;

    camCurve.getPoint(u, camera.position);
    lookCurve.getPoint(u, tmp.look);

    // Framing: on wide screens push the model right of the text card;
    // on tall screens lift it above the bottom card.
    const k = clamp01(eased);
    const aspect = size.width / size.height;
    if (aspect > 1.05) {
      // In the overview the headline fills the left, so the path slides further right.
      tmp.dir.subVectors(tmp.look, camera.position).normalize();
      tmp.right.crossVectors(tmp.dir, tmp.up).normalize();
      // Put the model in the gap between the text card (left) and the phase
      // list (right): ~130px right of centre on any screen width.
      const dist = camera.position.distanceTo(tmp.look);
      const halfW = dist * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * aspect;
      const phaseShift = Math.min((200 / size.width) * halfW, 2.1);
      tmp.look.addScaledVector(tmp.right, -(phaseShift * k + 7 * (1 - k)));
    } else {
      // Tall screens: phases sit above the bottom card; the overview sits below the headline.
      tmp.look.y -= 1.5 * k - 6 * (1 - k);
    }
    camera.lookAt(tmp.look);

    // Open the fog in the overview so the whole path glows; close it at the stations.
    const fog = frame.scene.fog;
    if (fog) {
      fog.near = 11 + 22 * (1 - k);
      fog.far = 38 + 40 * (1 - k);
    }

    const fov = aspect < 0.8 ? 66 : aspect < 1.05 ? 56 : 42;
    if (camera.fov !== fov) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
  });
  return null;
}

/* ------------------------------------------------------------------ */
/* Shared pieces                                                       */
/* ------------------------------------------------------------------ */

function Platform({ index, stateRef }) {
  const ring = useRef(null);
  useFrame(() => {
    const a = activation(stateRef.current.s, index + 1);
    if (ring.current) {
      ring.current.material.opacity = 0.25 + 0.75 * a;
      ring.current.scale.setScalar(0.92 + 0.08 * a);
    }
  });
  return (
    <group>
      <mesh position-y={-0.06} receiveShadow>
        <cylinderGeometry args={[2.4, 2.55, 0.12, 64]} />
        <meshStandardMaterial color="#171919" roughness={0.6} metalness={0.2} />
      </mesh>
      <mesh ref={ring} rotation-x={-Math.PI / 2} position-y={0.01}>
        <ringGeometry args={[2.25, 2.4, 96]} />
        <meshBasicMaterial color={LIME} transparent opacity={0.4} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Path() {
  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(STATIONS.map((s) => s.clone().add(new THREE.Vector3(0, 0.02, 0))), false, "centripetal"),
    []
  );
  const packets = useRef([]);
  useFrame(({ clock }) => {
    packets.current.forEach((m, k) => {
      if (!m) return;
      curve.getPointAt((clock.elapsedTime * 0.035 + k / 4) % 1, m.position);
    });
  });
  return (
    <group>
      <mesh>
        <tubeGeometry args={[curve, 400, 0.04, 8, false]} />
        <meshBasicMaterial color={LIME} toneMapped={false} />
      </mesh>
      <mesh>
        <tubeGeometry args={[curve, 400, 0.16, 8, false]} />
        <meshBasicMaterial color={LIME} transparent opacity={0.08} toneMapped={false} />
      </mesh>
      {[0, 1, 2, 3].map((k) => (
        <mesh key={k} ref={(m) => (packets.current[k] = m)}>
          <sphereGeometry args={[0.11, 16, 16]} />
          <meshBasicMaterial color="#ffffff" toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* 01 Discover: an idea inside a glass orb, insights pulled into orbit */
/* ------------------------------------------------------------------ */

const INSIGHTS = 42;

// Fresnel rim: glass on a dark background is read mostly by its bright edges.
const RIM_VERT = `
  varying vec3 vN;
  varying vec3 vV;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vN = normalize(normalMatrix * normal);
    vV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;
const RIM_FRAG = `
  uniform vec3 uColor;
  uniform float uStrength;
  varying vec3 vN;
  varying vec3 vV;
  void main() {
    float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.6);
    gl_FragColor = vec4(uColor * f * uStrength, f * uStrength);
  }
`;

// Seeded so the layout is the same on every visit.
function makeInsights() {
  let seed = 7;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const list = [];
  for (let k = 0; k < INSIGHTS; k++) {
    list.push({
      loose: new THREE.Vector3((rnd() - 0.5) * 5, (rnd() - 0.5) * 3.2, (rnd() - 0.5) * 4),
      radius: 0.55 + (k % 3) * 0.14,
      tilt: (k % 3) * 0.9,
      phase: rnd() * Math.PI * 2,
      speed: 0.6 + rnd() * 0.5,
    });
  }
  return list;
}
const INSIGHT_DATA = makeInsights();

function Discover({ stateRef }) {
  const group = useRef(null);
  const core = useRef(null);
  const gimbal = useRef(null);
  const scanner = useRef(null);
  const dots = useRef(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  // Each insight has a loose "drifting" spot and a tidy orbit around the core.
  const insights = INSIGHT_DATA;
  const orbit = useMemo(() => new THREE.Vector3(), []);
  const rim = useRef(null);
  const rimUniforms = useMemo(() => ({ uColor: { value: new THREE.Color("#c9ff9a") }, uStrength: { value: 0.6 } }), []);

  useLayoutEffect(() => {
    const color = new THREE.Color();
    for (let k = 0; k < INSIGHTS; k++) dots.current.setColorAt(k, color.set(k % 4 === 0 ? "#ffffff" : LIME));
    dots.current.instanceColor.needsUpdate = true;
  }, []);

  useFrame((_, dt) => {
    const st = stateRef.current;
    const a = activation(st.s, 1);
    const t = st.reduced ? 0 : st.time;
    group.current.scale.setScalar(0.6 + 0.4 * easeOutCubic(a));

    if (!st.reduced) {
      core.current.rotation.y += dt * 0.5;
      core.current.rotation.x += dt * 0.2;
      gimbal.current.rotation.y += dt * 0.35;
    }
    // The idea glows brighter as it's understood.
    core.current.material.emissiveIntensity = 0.35 + 1.1 * a;
    rim.current.uniforms.uStrength.value = 0.55 + 0.6 * a;

    // Insights drift loose, then get pulled inside the glass into neat orbits.
    const pull = smoother(clamp01(a * 1.25));
    insights.forEach((d, k) => {
      const ang = d.phase + t * d.speed;
      orbit.set(Math.cos(ang) * d.radius, 0, Math.sin(ang) * d.radius);
      orbit.applyAxisAngle(AXIS_X, d.tilt);
      dummy.position.lerpVectors(d.loose, orbit, pull);
      dummy.position.y += Math.sin(t * 0.8 + d.phase) * 0.12 * (1 - pull);
      dummy.scale.setScalar(0.7 + 0.3 * pull);
      dummy.updateMatrix();
      dots.current.setMatrixAt(k, dummy.matrix);
    });
    dots.current.instanceMatrix.needsUpdate = true;

    // A thin scan line sweeps the orb, sized to the sphere's slice.
    const y = Math.sin(t * 1.3) * 0.95 * a;
    scanner.current.position.y = y;
    scanner.current.scale.setScalar(Math.sqrt(Math.max(1.22 * 1.22 - y * y, 0.05)) / 1.22);
    scanner.current.material.opacity = 0.15 + 0.6 * a;
  });

  return (
    <group ref={group} position-y={1.7}>
      {/* Clear glass: refracts the path and lights behind it */}
      <mesh>
        <sphereGeometry args={[1.25, 64, 64]} />
        <meshPhysicalMaterial
          transmission={1}
          thickness={0.18}
          roughness={0.02}
          ior={1.22}
          clearcoat={1}
          clearcoatRoughness={0.03}
          specularIntensity={1}
          iridescence={0.4}
          iridescenceIOR={1.3}
          envMapIntensity={1.4}
          color="#ffffff"
        />
      </mesh>
      <mesh scale={1.004}>
        <sphereGeometry args={[1.25, 64, 64]} />
        <shaderMaterial
          ref={rim}
          vertexShader={RIM_VERT}
          fragmentShader={RIM_FRAG}
          uniforms={rimUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      {/* The idea: a faceted glowing crystal */}
      <mesh ref={core}>
        <icosahedronGeometry args={[0.36, 0]} />
        <meshStandardMaterial color={LIME} emissive={LIME} emissiveIntensity={0.5} roughness={0.25} metalness={0.1} flatShading />
      </mesh>
      <pointLight color={LIME} intensity={4} distance={3.5} />
      <instancedMesh ref={dots} args={[undefined, undefined, INSIGHTS]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
      {/* Precision gimbal around the orb */}
      <group ref={gimbal} rotation-z={0.35}>
        <mesh rotation-x={Math.PI / 2}>
          <torusGeometry args={[1.48, 0.028, 16, 128]} />
          <meshStandardMaterial color="#cfd3cf" metalness={1} roughness={0.18} />
        </mesh>
        {[1, -1].map((side) => (
          <mesh key={side} position-x={1.48 * side} rotation-z={Math.PI / 2}>
            <cylinderGeometry args={[0.07, 0.07, 0.12, 24]} />
            <meshStandardMaterial color={LIME} metalness={0.6} roughness={0.3} />
          </mesh>
        ))}
      </group>
      <mesh ref={scanner} rotation-x={Math.PI / 2}>
        <torusGeometry args={[1.22, 0.012, 8, 128]} />
        <meshBasicMaterial color="#ffffff" transparent toneMapped={false} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* 02 Strategy: blueprint layers fanning open                          */
/* ------------------------------------------------------------------ */

function Strategy({ stateRef }) {
  const layers = useRef([]);
  useFrame(() => {
    const st = stateRef.current;
    const a = easeOutCubic(activation(st.s, 2));
    layers.current.forEach((m, i) => {
      if (!m) return;
      m.position.y = 0.5 + i * (0.1 + 0.55 * a);
      m.rotation.y = -0.5 + i * 0.16 * a + (st.reduced ? 0 : Math.sin(st.time * 0.5 + i) * 0.03);
    });
  });
  return (
    <group>
      {[0, 1, 2, 3].map((i) => {
        const top = i === 3;
        return (
          <group key={i} ref={(m) => (layers.current[i] = m)}>
            <RoundedBox args={[3, 0.07, 2.1]} radius={0.03} smoothness={3}>
              <meshStandardMaterial
                color={top ? LIME : PAPER}
                transparent
                opacity={top ? 0.95 : 0.88}
                roughness={0.45}
              />
              <Edges color={top ? "#111111" : LIME} />
            </RoundedBox>
            <gridHelper
              args={[2.7, 9, top ? "#111111" : LIME, top ? "#3a5a16" : "#9fbf86"]}
              position-y={0.04}
              scale={[1, 1, 0.7]}
            />
          </group>
        );
      })}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* 03 Design: a phone UI exploding into layers                         */
/* ------------------------------------------------------------------ */

const UI_BLOCKS = [
  { p: [0, 1.0], s: [1.15, 0.36], c: LIME },
  { p: [0, 0.34], s: [1.15, 0.66], c: PAPER },
  { p: [-0.31, -0.38], s: [0.52, 0.52], c: PAPER },
  { p: [0.31, -0.38], s: [0.52, 0.52], c: LIME },
  { p: [0, -1.04], s: [1.15, 0.3], c: PAPER },
];

function Design({ stateRef }) {
  const phone = useRef(null);
  const blocks = useRef([]);
  useFrame(() => {
    const st = stateRef.current;
    const a = easeOutCubic(activation(st.s, 3));
    phone.current.rotation.y = -0.55 + 0.25 * a + (st.reduced ? 0 : Math.sin(st.time * 0.45) * 0.06);
    blocks.current.forEach((m, i) => {
      if (!m) return;
      m.position.z = 0.1 + a * (0.25 + i * 0.24);
      m.position.x = UI_BLOCKS[i].p[0] * (1 + 0.35 * a);
    });
  });
  return (
    <group ref={phone} position-y={1.9}>
      <RoundedBox args={[1.55, 3.0, 0.14]} radius={0.14} smoothness={4}>
        <meshStandardMaterial color="#121313" metalness={0.5} roughness={0.3} />
      </RoundedBox>
      <mesh position-z={0.075}>
        <planeGeometry args={[1.36, 2.78]} />
        <meshStandardMaterial color="#1c1f1f" roughness={0.8} />
      </mesh>
      {UI_BLOCKS.map((b, i) => (
        <group key={i} ref={(m) => (blocks.current[i] = m)} position={[b.p[0], b.p[1], 0.1]}>
          <RoundedBox args={[b.s[0], b.s[1], 0.05]} radius={0.04} smoothness={3}>
            <meshStandardMaterial color={b.c} roughness={0.4} emissive={b.c === LIME ? LIME : "#000000"} emissiveIntensity={0.15} />
          </RoundedBox>
        </group>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* 04 Development: blocks assembling into a structure                  */
/* ------------------------------------------------------------------ */

function Develop({ stateRef }) {
  const mesh = useRef(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const cubes = useMemo(() => {
    let seed = 11;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    const list = [];
    for (let y = 0; y < 4; y++)
      for (let x = 0; x < 3; x++)
        for (let z = 0; z < 3; z++) {
          list.push({
            end: new THREE.Vector3((x - 1) * 0.52, 0.3 + y * 0.52, (z - 1) * 0.52),
            start: new THREE.Vector3((rnd() - 0.5) * 4.5, 1.2 + rnd() * 3, (rnd() - 0.5) * 4),
            rot: new THREE.Euler(rnd() * 6, rnd() * 6, rnd() * 6),
            lime: (x + y + z) % 4 === 0,
          });
        }
    return list;
  }, []);

  useLayoutEffect(() => {
    const color = new THREE.Color();
    cubes.forEach((c, i) => mesh.current.setColorAt(i, color.set(c.lime ? LIME : PAPER)));
    mesh.current.instanceColor.needsUpdate = true;
  }, [cubes]);

  useFrame(() => {
    const a = activation(stateRef.current.s, 4);
    cubes.forEach((c, k) => {
      // Bottom layers land first.
      const e = easeOutCubic(clamp01(a * 1.8 - (k / cubes.length) * 0.8));
      dummy.position.lerpVectors(c.start, c.end, e);
      dummy.rotation.set(c.rot.x * (1 - e), c.rot.y * (1 - e), c.rot.z * (1 - e));
      // Cubes fade in (by scale) only as phase 04 approaches, so they never litter other stations.
      dummy.scale.setScalar(smooth(clamp01(a * 2.5)));
      dummy.updateMatrix();
      mesh.current.setMatrixAt(k, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, cubes.length]}>
      <boxGeometry args={[0.46, 0.46, 0.46]} />
      <meshStandardMaterial roughness={0.35} metalness={0.1} />
    </instancedMesh>
  );
}

/* ------------------------------------------------------------------ */
/* 05 Testing & Launch: a rocket rising through checkpoint rings       */
/* ------------------------------------------------------------------ */

const RING_Y = [2.3, 2.8, 3.3];

function Launch({ stateRef }) {
  const rocket = useRef(null);
  const flame = useRef(null);
  const rings = useRef([]);
  const lime = useMemo(() => new THREE.Color(LIME), []);
  const white = useMemo(() => new THREE.Color("#5d625f"), []);
  useFrame(() => {
    const st = stateRef.current;
    const a = activation(st.s, 5);
    const lift = easeOutCubic(a) * 1.3;
    rocket.current.position.y = 0.95 + lift;
    const flicker = st.reduced ? 1 : 0.85 + Math.sin(st.time * 30) * 0.15;
    flame.current.scale.set(1, (0.4 + a * 1.1) * flicker, 1);
    flame.current.material.opacity = 0.35 + 0.65 * a;
    const nose = rocket.current.position.y + 1.1;
    rings.current.forEach((m, i) => {
      if (!m) return;
      const passed = nose > RING_Y[i];
      m.material.color.lerp(passed ? lime : white, 0.15);
      m.rotation.z += 0.004;
    });
  });
  return (
    <group>
      <group ref={rocket}>
        <mesh>
          <cylinderGeometry args={[0.34, 0.38, 1.5, 32]} />
          <meshStandardMaterial color={PAPER} metalness={0.25} roughness={0.35} />
        </mesh>
        <mesh position-y={1.05}>
          <coneGeometry args={[0.34, 0.65, 32]} />
          <meshStandardMaterial color={LIME} emissive={LIME} emissiveIntensity={0.2} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.25, 0.33]}>
          <sphereGeometry args={[0.12, 24, 24]} />
          <meshStandardMaterial color="#111111" metalness={0.8} roughness={0.15} />
        </mesh>
        {[0, 1, 2].map((i) => {
          const ang = (i / 3) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.sin(ang) * 0.42, -0.55, Math.cos(ang) * 0.42]} rotation-y={ang}>
              <boxGeometry args={[0.05, 0.45, 0.32]} />
              <meshStandardMaterial color="#111111" />
            </mesh>
          );
        })}
        <mesh ref={flame} position-y={-0.95} rotation-x={Math.PI}>
          <coneGeometry args={[0.26, 0.8, 24, 1, true]} />
          <meshBasicMaterial color="#d7ff9e" transparent toneMapped={false} side={THREE.DoubleSide} />
        </mesh>
      </group>
      {RING_Y.map((y, i) => (
        <mesh key={y} ref={(m) => (rings.current[i] = m)} position-y={y} rotation-x={Math.PI / 2}>
          <torusGeometry args={[0.8, 0.045, 12, 64]} />
          <meshBasicMaterial color="#5d625f" toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* 06 Support & Evolution: a spiral that keeps growing                 */
/* ------------------------------------------------------------------ */

const NODES = 30;

function Evolve({ stateRef }) {
  const group = useRef(null);
  const mesh = useRef(null);
  const stem = useRef(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  useLayoutEffect(() => {
    const color = new THREE.Color();
    for (let k = 0; k < NODES; k++) mesh.current.setColorAt(k, color.set(k % 3 === 0 ? "#ffffff" : LIME));
    mesh.current.instanceColor.needsUpdate = true;
  }, []);
  useFrame((_, dt) => {
    const st = stateRef.current;
    const a = activation(st.s, 6);
    if (!st.reduced) group.current.rotation.y += dt * 0.3;
    const shown = a * NODES * 1.15;
    for (let k = 0; k < NODES; k++) {
      const ang = k * 0.52;
      const r = 0.55 + k * 0.035;
      dummy.position.set(Math.cos(ang) * r, 0.3 + k * 0.1, Math.sin(ang) * r);
      dummy.scale.setScalar(clamp01(shown - k) * (0.8 + (k % 3) * 0.2));
      dummy.updateMatrix();
      mesh.current.setMatrixAt(k, dummy.matrix);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
    const h = Math.max(a, 0.02);
    stem.current.scale.y = h;
    stem.current.position.y = 1.7 * h; // grows upward from the platform
  });
  return (
    <group ref={group}>
      <mesh ref={stem} position-y={0}>
        <cylinderGeometry args={[0.035, 0.035, 3.4, 8]} />
        <meshBasicMaterial color={LIME} toneMapped={false} />
      </mesh>
      <instancedMesh ref={mesh} args={[undefined, undefined, NODES]}>
        <sphereGeometry args={[0.13, 20, 20]} />
        <meshStandardMaterial roughness={0.3} emissive={LIME} emissiveIntensity={0.25} />
      </instancedMesh>
      <mesh rotation-x={Math.PI / 2} position-y={0.2}>
        <torusGeometry args={[1.5, 0.03, 8, 96]} />
        <meshBasicMaterial color={LIME} transparent opacity={0.6} toneMapped={false} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */

const MODELS = [Discover, Strategy, Design, Develop, Launch, Evolve];

function World({ stateRef }) {
  return (
    <>
      <color attach="background" args={[BG]} />
      <fog attach="fog" args={[BG, 11, 38]} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[6, 14, 8]} intensity={1.7} />
      <hemisphereLight args={["#e8ffe0", "#0d0e0e", 0.35]} />
      {/* Soft studio reflections, generated in-scene (no HDR file to download) */}
      <Environment resolution={256} frames={1} environmentIntensity={0.6}>
        <Lightformer form="rect" intensity={2.5} position={[0, 6, -4]} scale={[12, 3, 1]} />
        <Lightformer form="rect" intensity={1.5} position={[-6, 2, 4]} rotation-y={Math.PI / 2} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={1.5} position={[6, 2, 4]} rotation-y={-Math.PI / 2} scale={[8, 2, 1]} />
        <Lightformer form="ring" color={LIME} intensity={3} position={[0, 1, 6]} scale={3} />
      </Environment>

      <gridHelper args={[160, 80, "#1f2a1c", "#161a16"]} position={[3, -1.4, -22]} />
      <Sparkles count={140} scale={[34, 16, 64]} position={[3, 5, -22]} size={2.2} speed={0.25} color={LIME} opacity={0.55} />

      <Path />
      {STATIONS.map((pos, i) => {
        const Model = MODELS[i];
        return (
          <group key={i} position={pos}>
            <pointLight position={[0, 3.2, 2.5]} intensity={8} distance={9} color={LIME} />
            <Platform index={i} stateRef={stateRef} />
            <Model stateRef={stateRef} />
          </group>
        );
      })}
      <CameraRig stateRef={stateRef} />
    </>
  );
}

// Probe once per page load, and release the probe context right away so it
// never counts against the browser's WebGL context limit.
let webglSupport = null;
function hasWebGL() {
  if (webglSupport !== null) return webglSupport;
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    webglSupport = !!gl;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    webglSupport = false;
  }
  return webglSupport;
}

export default function ProcessJourneyScene({ stateRef }) {
  // This module only loads in the browser (dynamic import with ssr: false).
  const [supported] = useState(hasWebGL);
  if (!supported) {
    return (
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(143,230,59,0.18),transparent_60%)]" />
    );
  }
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={[1, 1.75]}
      camera={{ position: OVERVIEW_CAM.toArray(), fov: 42, near: 0.1, far: 120 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <World stateRef={stateRef} />
    </Canvas>
  );
}
