import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

const ACCENT = '#22d3ee';
const ACCENT_ALT = '#8b5cf6';

function Monitor({ position }) {
  const screenRef = useRef();

  useFrame(({ clock }) => {
    if (!screenRef.current) return;
    const t = clock.getElapsedTime();
    screenRef.current.emissiveIntensity = 0.55 + Math.sin(t * 2) * 0.12;
  });

  return (
    <group position={position}>
      <mesh castShadow receiveShadow position={[0, 0.55, 0]}>
        <boxGeometry args={[1.9, 1.15, 0.08]} />
        <meshStandardMaterial color="#111827" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.55, 0.045]}>
        <planeGeometry args={[1.65, 0.92]} />
        <meshStandardMaterial
          ref={screenRef}
          color="#0f172a"
          emissive={ACCENT}
          emissiveIntensity={0.55}
          metalness={0.2}
          roughness={0.4}
        />
      </mesh>
      <mesh castShadow position={[0, -0.05, 0]}>
        <boxGeometry args={[0.35, 0.12, 0.25]} />
        <meshStandardMaterial color="#1f2937" metalness={0.7} roughness={0.35} />
      </mesh>
      <mesh castShadow position={[0, -0.28, 0]}>
        <boxGeometry args={[0.7, 0.02, 0.45]} />
        <meshStandardMaterial color="#374151" metalness={0.6} roughness={0.45} />
      </mesh>
    </group>
  );
}

function PCTower({ position }) {
  const rgbRef = useRef();

  useFrame(({ clock }) => {
    if (!rgbRef.current) return;
    const t = clock.getElapsedTime();
    rgbRef.current.color.setHSL((t * 0.08) % 1, 0.75, 0.55);
  });

  return (
    <group position={position}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.55, 1.05, 0.55]} />
        <meshStandardMaterial color="#0b1220" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.15, 0.276]}>
        <planeGeometry args={[0.38, 0.72]} />
        <meshStandardMaterial color="#020617" transparent opacity={0.85} />
      </mesh>
      <mesh position={[0, 0.15, 0.278]}>
        <planeGeometry args={[0.34, 0.04]} />
        <meshStandardMaterial ref={rgbRef} color={ACCENT} emissive={ACCENT} emissiveIntensity={1.2} />
      </mesh>
      <mesh position={[0, -0.05, 0.278]}>
        <planeGeometry args={[0.34, 0.04]} />
        <meshStandardMaterial color={ACCENT_ALT} emissive={ACCENT_ALT} emissiveIntensity={0.9} />
      </mesh>
      <mesh position={[0, -0.25, 0.278]}>
        <planeGeometry args={[0.34, 0.04]} />
        <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.8} />
      </mesh>
    </group>
  );
}

function Peripherals() {
  return (
    <group position={[0, 0.02, 0.55]}>
      <mesh castShadow position={[0, 0, 0]}>
        <boxGeometry args={[1.05, 0.04, 0.32]} />
        <meshStandardMaterial color="#111827" metalness={0.5} roughness={0.55} />
      </mesh>
      <mesh castShadow position={[0.72, 0.025, 0.05]}>
        <boxGeometry args={[0.12, 0.05, 0.18]} />
        <meshStandardMaterial color="#1f2937" metalness={0.4} roughness={0.5} />
      </mesh>
      <mesh position={[0.72, 0.055, 0.05]}>
        <boxGeometry args={[0.06, 0.01, 0.1]} />
        <meshStandardMaterial color={ACCENT} emissive={ACCENT} emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
}

function Desk() {
  return (
    <mesh castShadow receiveShadow position={[0, -0.42, 0]}>
      <boxGeometry args={[3.2, 0.08, 1.6]} />
      <meshStandardMaterial color="#0f172a" metalness={0.35} roughness={0.65} />
    </mesh>
  );
}

export default function WorkstationModel() {
  const groupRef = useRef();

  // Gentle auto-rotate — float is handled by the FloatingModel wrapper in ModelCanvas
  useFrame((state) => {
    if (!groupRef.current) return;
    const { clock } = state;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      Math.sin(t * 0.4) * 0.08,
      0.02
    );
  });

  return (
    <group ref={groupRef}>
      <Desk />
      <Monitor position={[0, 0.15, -0.15]} />
      <PCTower position={[1.05, 0.05, -0.05]} />
      <Peripherals />
      <Sparkles count={30} scale={4} size={2.5} speed={0.35} opacity={0.45} color={ACCENT} />
      <ContactShadows position={[0, -0.48, 0]} opacity={0.55} scale={6} blur={2.5} far={3.5} />
    </group>
  );
}
