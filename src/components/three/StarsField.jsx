import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/** Multi-layer animated star field with twinkling and size variation */
export default function StarsField({ count = 4000 }) {
  const slowRef  = useRef(); // large, slow, colorful stars
  const fastRef  = useRef(); // tiny, fast-rotating distant stars
  const glowRef  = useRef(); // a handful of big glowing accent dots

  // ── Layer 1: main star field ──────────────────────────────────────
  const { positions: mainPos, colors: mainCol, sizes: mainSizes } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors    = new Float32Array(count * 3);
    const sizes     = new Float32Array(count);

    const palette = [
      new THREE.Color('#8b5cf6'), // purple
      new THREE.Color('#22d3ee'), // cyan
      new THREE.Color('#ffffff'), // white
      new THREE.Color('#a78bfa'), // lavender
      new THREE.Color('#60a5fa'), // blue
    ];

    for (let i = 0; i < count; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 120;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 120;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 120;

      const col = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3]     = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;

      sizes[i] = 0.04 + Math.random() * 0.12; // varied sizes
    }
    return { positions, colors, sizes };
  }, [count]);

  // ── Layer 2: distant tiny field ───────────────────────────────────
  const bgCount = 3000;
  const bgPos = useMemo(() => {
    const arr = new Float32Array(bgCount * 3);
    for (let i = 0; i < bgCount; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * 200;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 200;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 200;
    }
    return arr;
  }, []);

  // ── Layer 3: large glowing accent stars ───────────────────────────
  const accentCount = 60;
  const { accentPos, accentCol } = useMemo(() => {
    const accentPos = new Float32Array(accentCount * 3);
    const accentCol = new Float32Array(accentCount * 3);
    const palette = [
      new THREE.Color('#22d3ee'),
      new THREE.Color('#8b5cf6'),
      new THREE.Color('#f0abfc'),
    ];
    for (let i = 0; i < accentCount; i++) {
      accentPos[i * 3]     = (Math.random() - 0.5) * 80;
      accentPos[i * 3 + 1] = (Math.random() - 0.5) * 80;
      accentPos[i * 3 + 2] = (Math.random() - 0.5) * 80;
      const col = palette[Math.floor(Math.random() * palette.length)];
      accentCol[i * 3]     = col.r;
      accentCol[i * 3 + 1] = col.g;
      accentCol[i * 3 + 2] = col.b;
    }
    return { accentPos, accentCol };
  }, []);

  // ── Animation ─────────────────────────────────────────────────────
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (slowRef.current) {
      slowRef.current.rotation.y = t * 0.006;
      slowRef.current.rotation.x = t * 0.003;
      // Twinkle: pulse overall opacity
      slowRef.current.material.opacity = 0.55 + Math.sin(t * 1.2) * 0.12;
    }
    if (fastRef.current) {
      fastRef.current.rotation.y = -t * 0.004;
      fastRef.current.rotation.z =  t * 0.002;
    }
    if (glowRef.current) {
      glowRef.current.rotation.y = t * 0.008;
      // Twinkle accent dots more aggressively
      glowRef.current.material.opacity = 0.6 + Math.sin(t * 2.5) * 0.3;
      glowRef.current.material.size = 0.28 + Math.sin(t * 1.8) * 0.06;
    }
  });

  return (
    <>
      {/* Main colorful star layer */}
      <points ref={slowRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[mainPos, 3]} />
          <bufferAttribute attach="attributes-color"    args={[mainCol, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.08}
          vertexColors
          transparent
          opacity={0.6}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Distant tiny white stars */}
      <points ref={fastRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[bgPos, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.025}
          color="#ffffff"
          transparent
          opacity={0.25}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Large glowing accent dots */}
      <points ref={glowRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[accentPos, 3]} />
          <bufferAttribute attach="attributes-color"    args={[accentCol, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.28}
          vertexColors
          transparent
          opacity={0.75}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
}
