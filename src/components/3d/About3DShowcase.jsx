"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox, Sparkles } from "@react-three/drei";

export function AboutHeroOrbScene({ pointerPos = { x: 0, y: 0 } }) {
  const rootRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);
  const ring3Ref = useRef(null);
  const coreRef = useRef(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    if (rootRef.current) {
      const targetRotY = pointerPos.x * 0.45 + Math.sin(t * 0.35) * 0.15;
      const targetRotX = -pointerPos.y * 0.3 + Math.cos(t * 0.4) * 0.08;
      rootRef.current.rotation.y += (targetRotY - rootRef.current.rotation.y) * 0.06;
      rootRef.current.rotation.x += (targetRotX - rootRef.current.rotation.x) * 0.06;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.45;
      coreRef.current.rotation.z += delta * 0.2;
    }

    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.55;
    if (ring2Ref.current) ring2Ref.current.rotation.z -= delta * 0.42;
    if (ring3Ref.current) ring3Ref.current.rotation.z += delta * 0.32;
  });

  return (
    <group>
      <ambientLight intensity={0.75} />
      <directionalLight position={[6, 8, 6]} intensity={2.0} color="#FFFFFF" />
      <directionalLight position={[-6, -4, -4]} intensity={1.6} color="#8FE63B" />
      <pointLight position={[2, 2, 4]} intensity={2.5} color="#F5D029" distance={10} />
      <pointLight position={[-2, -2, 3]} intensity={1.8} color="#20A85A" distance={8} />

      <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.45}>
        <group ref={rootRef}>
          {/* Inner Sculpted Obsidian Crystal Core */}
          <group ref={coreRef}>
            <mesh>
              <octahedronGeometry args={[0.92, 0]} />
              <meshPhysicalMaterial
                color="#141918"
                roughness={0.14}
                metalness={0.85}
                clearcoat={1}
                clearcoatRoughness={0.08}
              />
            </mesh>
            <mesh scale={[1.08, 1.08, 1.08]}>
              <octahedronGeometry args={[0.92, 0]} />
              <meshStandardMaterial
                color="#F5D029"
                emissive="#F5D029"
                emissiveIntensity={0.7}
                wireframe
              />
            </mesh>
            {/* Glowing Heart */}
            <mesh>
              <sphereGeometry args={[0.42, 24, 24]} />
              <meshStandardMaterial
                color="#8FE63B"
                emissive="#8FE63B"
                emissiveIntensity={1.4}
              />
            </mesh>
          </group>

          {/* Ring 01: START (Studio Yellow) */}
          <group rotation={[Math.PI / 3.2, 0.35, 0]}>
            <group ref={ring1Ref}>
              <mesh>
                <torusGeometry args={[1.52, 0.028, 16, 72]} />
                <meshStandardMaterial
                  color="#F5D029"
                  emissive="#F5D029"
                  emissiveIntensity={1.1}
                />
              </mesh>
              <mesh position={[1.52, 0, 0]}>
                <sphereGeometry args={[0.09, 16, 16]} />
                <meshStandardMaterial
                  color="#FFFFFF"
                  emissive="#F5D029"
                  emissiveIntensity={1.6}
                />
              </mesh>
            </group>
          </group>

          {/* Ring 02: DEVELOP (Growoora Lime) */}
          <group rotation={[-Math.PI / 3.5, -0.5, 0.3]}>
            <group ref={ring2Ref}>
              <mesh>
                <torusGeometry args={[1.82, 0.025, 16, 72]} />
                <meshStandardMaterial
                  color="#8FE63B"
                  emissive="#8FE63B"
                  emissiveIntensity={1.0}
                />
              </mesh>
              <RoundedBox position={[-1.82, 0, 0]} args={[0.2, 0.2, 0.2]} radius={0.04}>
                <meshStandardMaterial
                  color="#8FE63B"
                  emissive="#8FE63B"
                  emissiveIntensity={1.2}
                />
              </RoundedBox>
            </group>
          </group>

          {/* Ring 03: EVOLVE (Emerald) */}
          <group rotation={[0.4, Math.PI / 2.6, -0.35]}>
            <group ref={ring3Ref}>
              <mesh>
                <torusGeometry args={[2.1, 0.02, 16, 72]} />
                <meshStandardMaterial
                  color="#20A85A"
                  emissive="#20A85A"
                  emissiveIntensity={0.95}
                />
              </mesh>
              <mesh position={[0, 2.1, 0]}>
                <sphereGeometry args={[0.08, 16, 16]} />
                <meshStandardMaterial
                  color="#FFFFFF"
                  emissive="#20A85A"
                  emissiveIntensity={1.5}
                />
              </mesh>
            </group>
          </group>
        </group>
      </Float>

      <Sparkles
        count={42}
        scale={[5.5, 5.5, 5.5]}
        size={2.6}
        speed={0.45}
        opacity={0.7}
        color="#F5D029"
      />
    </group>
  );
}

export function AboutMissionGlobeScene({ mode = "mission" }) {
  const globeRef = useRef(null);
  const orbitRef = useRef(null);
  const accentColor = mode === "mission" ? "#F5D029" : "#8FE63B";

  useFrame((state, delta) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * (mode === "mission" ? 0.35 : 0.55);
      globeRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.14;
    }
    if (orbitRef.current) {
      orbitRef.current.rotation.z -= delta * 0.45;
    }
  });

  return (
    <group>
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 6, 5]} intensity={1.8} color="#FFFFFF" />
      <pointLight position={[0, 0, 3.5]} intensity={2.6} color={accentColor} distance={9} />

      <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.35}>
        <group ref={globeRef}>
          {/* Inner Solid Dark Globe */}
          <mesh>
            <sphereGeometry args={[1.18, 32, 32]} />
            <meshStandardMaterial color="#052B2C" roughness={0.35} metalness={0.65} />
          </mesh>

          {/* Outer Connected Network Geodesic Cage */}
          <mesh>
            <icosahedronGeometry args={[1.3, 2]} />
            <meshStandardMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={0.65}
              wireframe
            />
          </mesh>

          {/* Equatorial Signal Halo */}
          <group ref={orbitRef} rotation={[Math.PI / 2.4, 0.25, 0]}>
            <mesh>
              <torusGeometry args={[1.72, 0.025, 16, 72]} />
              <meshStandardMaterial
                color={accentColor}
                emissive={accentColor}
                emissiveIntensity={1.2}
              />
            </mesh>
            <mesh position={[1.72, 0, 0]}>
              <sphereGeometry args={[0.085, 16, 16]} />
              <meshStandardMaterial color="#FFFFFF" emissive={accentColor} emissiveIntensity={1.8} />
            </mesh>
            <mesh position={[-1.72, 0, 0]}>
              <sphereGeometry args={[0.075, 16, 16]} />
              <meshStandardMaterial color="#FFFFFF" emissive={accentColor} emissiveIntensity={1.5} />
            </mesh>
          </group>
        </group>
      </Float>

      <Sparkles
        count={36}
        scale={[4.8, 4.8, 4.8]}
        size={2.5}
        speed={0.4}
        opacity={0.7}
        color={accentColor}
      />
    </group>
  );
}
