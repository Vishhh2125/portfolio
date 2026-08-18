import { useTexture, Float } from '@react-three/drei';
import * as THREE from 'three';

export default function AvatarModel() {
  // useTexture suspends until the image is ready — no conditional render needed
  const texture = useTexture('/profile.jpeg');

  // Fix texture orientation (flip Y for correct display)
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;

  return (
    <Float speed={2} rotationIntensity={0.1} floatIntensity={0.3}>
      <mesh>
        <planeGeometry args={[3.2, 4.2]} />
        <meshStandardMaterial map={texture} roughness={0.8} transparent />
      </mesh>
    </Float>
  );
}

