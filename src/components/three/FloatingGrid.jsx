import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function FloatingGrid() {
  const materialRef = useRef();

  useFrame(({ clock }) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = clock.getElapsedTime();
    }
  });

  const vertexShader = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  const fragmentShader = `
    uniform float uTime;
    varying vec2 vUv;

    float grid(vec2 uv, float size) {
      vec2 g = abs(fract(uv * size) - 0.5) / fwidth(uv * size);
      return 1.0 - min(min(g.x, g.y), 1.0);
    }

    void main() {
      vec2 uv = vUv;
      float g = grid(uv, 20.0) * 0.3;
      float pulse = sin(uTime * 0.5) * 0.05 + 0.05;
      vec3 color = vec3(0.545, 0.361, 0.965) * g;
      float alpha = g * (0.15 + pulse);
      // Fade edges
      float fade = smoothstep(0.0, 0.3, uv.x) * smoothstep(1.0, 0.7, uv.x)
                 * smoothstep(0.0, 0.3, uv.y) * smoothstep(1.0, 0.7, uv.y);
      gl_FragColor = vec4(color, alpha * fade);
    }
  `;

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.5, 0]}>
      <planeGeometry args={[30, 30, 1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{ uTime: { value: 0 } }}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}
