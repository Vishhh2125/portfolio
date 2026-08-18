import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function ParticleSphere({ mouseRef }) {
  const meshRef = useRef();
  const materialRef = useRef();

  const count = 1500;
  const { positions, randoms } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const randoms = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      // Fibonacci sphere distribution for even spread
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 1.8 + (Math.random() - 0.5) * 0.3;
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
      randoms[i] = Math.random();
    }
    return { positions, randoms };
  }, []);

  const vertexShader = `
    attribute float aRandom;
    uniform float uTime;
    uniform vec2 uMouse;
    uniform float uDistortion;
    varying float vRandom;
    varying float vDistortion;

    void main() {
      vRandom = aRandom;
      vec3 pos = position;

      // Breathing animation
      float breathe = sin(uTime * 0.8 + aRandom * 6.28) * 0.04;
      pos *= (1.0 + breathe);

      // Mouse distortion — particles near mouse get pushed outward
      vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
      vec2 screenPos = mvPos.xy / (-mvPos.z) * 0.35;
      float dist = distance(screenPos, uMouse);
      float distortStrength = smoothstep(0.6, 0.0, dist) * uDistortion;
      pos *= (1.0 + distortStrength * 0.25);
      vDistortion = distortStrength;

      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      gl_PointSize = (3.0 + aRandom * 2.0) * (1.0 + distortStrength * 0.5) * (300.0 / -mvPos.z);
    }
  `;

  const fragmentShader = `
    uniform float uTime;
    varying float vRandom;
    varying float vDistortion;

    void main() {
      // Circular particle shape
      vec2 uv = gl_PointCoord - 0.5;
      float circle = length(uv);
      if (circle > 0.5) discard;

      // Gradient from purple to cyan based on random + distortion
      float t = vRandom + vDistortion * 0.5 + sin(uTime * 0.5) * 0.2;
      t = clamp(t, 0.0, 1.0);
      vec3 purple = vec3(0.486, 0.227, 0.929);
      vec3 cyan   = vec3(0.024, 0.714, 0.831);
      vec3 color  = mix(purple, cyan, t);

      float alpha = (1.0 - circle * 2.0) * (0.6 + vDistortion * 0.4);
      gl_FragColor = vec4(color, alpha);
    }
  `;

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uDistortion: { value: 0 },
  }), []);

  let targetDistortion = 0;

  useFrame(({ clock }) => {
    if (!materialRef.current) return;
    const t = clock.getElapsedTime();
    materialRef.current.uniforms.uTime.value = t;

    if (mouseRef?.current) {
      materialRef.current.uniforms.uMouse.value.set(
        mouseRef.current.normalX * 1.5,
        mouseRef.current.normalY * 1.5
      );
      const isMoving =
        Math.abs(mouseRef.current.normalX) > 0.01 ||
        Math.abs(mouseRef.current.normalY) > 0.01;
      targetDistortion = isMoving ? 1.0 : 0.0;
    }

    materialRef.current.uniforms.uDistortion.value +=
      (targetDistortion - materialRef.current.uniforms.uDistortion.value) * 0.05;

    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.06;
      meshRef.current.rotation.x = Math.sin(t * 0.03) * 0.15;
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-aRandom"
          args={[randoms, 1]}
        />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
