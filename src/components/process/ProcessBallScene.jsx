"use client";

/**
 * Process page: a pink ball rolls through six stations as you scroll.
 *
 * The page writes scroll progress (0-1) into stateRef.current.target. The
 * camera eases that into s (0-6) and every station reads s, so the whole run
 * plays forward and backward with the scroll. Layout and timing live in
 * ./ball/path.js; the stations live in ./ball/Stations.jsx.
 */

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { BG, FLOOR, ballAt, clamp01, smoother } from "./ball/path";
import { Ball, DesignStation, DevStation, Dominoes, GrowStation, LaunchStation, Maze, StartTower } from "./ball/Stations";

const V = (x, y, z) => new THREE.Vector3(x, y, z);

// What each keyframe looks at (0 = intro, 1-6 = phases) and where the camera sits relative to it.
const FOCUS = [V(-8.0, 1.4, 0), V(2, 0, 0.2), V(14.0, 0.4, -0.2), V(29.2, 1.5, -1.9), V(41, 1.3, -1.2), V(57.4, 2.1, 0), V(72.0, 1.4, -0.3)];
const OFFSET = [V(3.6, 3.8, 11.5), V(0.6, 10.6, 9.6), V(0.4, 6.4, 13.4), V(0.2, 3.2, 11.8), V(0.2, 5.6, 12.6), V(-0.6, 4.0, 14.6), V(-0.2, 3.0, 11.2)];

const SCRATCH = { look: V(0, 0, 0), cam: V(0, 0, 0), ball: V(0, 0, 0), off: V(0, 0, 0) };

function CameraRig({ stateRef }) {
  const lookCurve = useMemo(() => new THREE.CatmullRomCurve3(FOCUS, false, "centripetal"), []);
  const offCurve = useMemo(() => new THREE.CatmullRomCurve3(OFFSET, false, "centripetal"), []);
  const light = useRef(null);
  const lightTarget = useRef(null);

  useEffect(() => {
    if (light.current && lightTarget.current) light.current.target = lightTarget.current;
  }, []);

  useFrame((frame, dt) => {
    const { camera, size } = frame;
    const st = stateRef.current;
    const goal = st.target * 6;
    st.s = st.reduced ? goal : THREE.MathUtils.damp(st.s, goal, 2.6, Math.min(dt, 0.05));

    // The camera lingers at each phase so there is time to read; the ball keeps the raw s.
    const seg = Math.min(Math.floor(st.s), 5);
    const u = (seg + smoother(clamp01(st.s - seg))) / 6;
    const { look, cam, ball, off } = SCRATCH;
    lookCurve.getPoint(u, look);
    offCurve.getPoint(u, off);

    // Follow the ball a little so it never leaves the frame between stations.
    ballAt(st.s, ball);
    if (ball.y > -0.3) look.lerp(ball, 0.22);

    const aspect = size.width / size.height;
    if (aspect < 1) off.multiplyScalar(1 + (1 - aspect) * 0.75);
    cam.copy(look).add(off);
    camera.position.copy(cam);
    camera.lookAt(look);

    // Make room for the text: subject right of the card on wide screens,
    // above the card on tall ones (below the headline in the intro).
    const intro = 1 - clamp01(st.s);
    const fov = aspect < 0.8 ? 52 : aspect < 1.05 ? 46 : 38;
    if (camera.fov !== fov) camera.fov = fov;
    if (aspect >= 1.05) {
      camera.setViewOffset(size.width, size.height, -size.width * (0.11 + 0.06 * intro), 0, size.width, size.height);
    } else {
      camera.setViewOffset(size.width, size.height, 0, size.height * (0.17 - 0.47 * intro), size.width, size.height);
    }

    // Key light (and its shadow box) travels with the view.
    if (light.current && lightTarget.current) {
      lightTarget.current.position.copy(look);
      light.current.position.set(look.x + 5, look.y + 12, look.z + 7);
    }
  });

  const small = typeof window !== "undefined" && window.innerWidth < 768;
  return (
    <>
      <object3D ref={lightTarget} />
      <directionalLight
        ref={light}
        intensity={2.1}
        color="#FFF6F0"
        castShadow
        shadow-mapSize={[small ? 1024 : 2048, small ? 1024 : 2048]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
        shadow-camera-near={1}
        shadow-camera-far={45}
      />
    </>
  );
}

function World({ stateRef }) {
  return (
    <>
      <color attach="background" args={[BG]} />
      <fog attach="fog" args={[BG, 20, 48]} />
      <hemisphereLight args={["#FFFFFF", "#F4C4D6", 0.9]} />
      <CameraRig stateRef={stateRef} />
      <Environment resolution={256} frames={1} environmentIntensity={0.55}>
        <Lightformer form="rect" intensity={2.4} position={[0, 6, 4]} scale={[12, 4, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#FFD6E6" position={[-6, 2, -3]} scale={[6, 3, 1]} />
        <Lightformer form="ring" intensity={1.6} position={[5, 3, -4]} scale={3} />
      </Environment>

      <mesh rotation-x={-Math.PI / 2} position={[30, 0, 0]} receiveShadow>
        <planeGeometry args={[220, 90]} />
        <meshStandardMaterial color={FLOOR} roughness={0.92} />
      </mesh>

      <StartTower />
      <Maze stateRef={stateRef} />
      <Dominoes stateRef={stateRef} />
      <DesignStation stateRef={stateRef} />
      <DevStation stateRef={stateRef} />
      <LaunchStation stateRef={stateRef} />
      <GrowStation stateRef={stateRef} />
      <Ball stateRef={stateRef} />
    </>
  );
}

// Cache the probe and release its context: a leaked context per probe adds up.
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

export default function ProcessBallScene({ stateRef }) {
  // This module only loads in the browser (dynamic import with ssr: false).
  const [supported] = useState(hasWebGL);
  if (!supported) {
    return <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_45%,rgba(255,79,154,0.25),transparent_60%)]" />;
  }
  return (
    <Canvas
      className="!absolute inset-0"
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [-5, 4.5, 9], fov: 38, near: 0.1, far: 120 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.NeutralToneMapping;
      }}
    >
      <World stateRef={stateRef} />
    </Canvas>
  );
}
