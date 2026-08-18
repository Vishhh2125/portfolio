import { useMemo, useRef } from 'react';
import { useGLTF, ContactShadows, Sparkles } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const MODEL_PATH = '/models/man_laptop/scene.gltf';

function SizedModel({ scene }) {
  const { scaleFactor, center } = useMemo(() => {
    // Apply material fixes directly to the scene
    scene.traverse((child) => {
      if (child.isMesh) {
        child.frustumCulled = false;
        child.castShadow = true;
        child.receiveShadow = true;
        if (child.material) {
          const materials = Array.isArray(child.material) ? child.material : [child.material];
          materials.forEach((mat) => {
            if (mat.map) mat.map.colorSpace = THREE.SRGBColorSpace;
            if (mat.emissiveMap) mat.emissiveMap.colorSpace = THREE.SRGBColorSpace;
            mat.envMapIntensity = 0.85;
          });
        }
      }
    });

    // Compute bounding box to determine scale and center
    const box = new THREE.Box3().setFromObject(scene);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z);
    const targetSize = 2.8; 
    const scale = maxDim > 0 ? targetSize / maxDim : 1;

    return {
      scaleFactor: scale,
      center: center
    };
  }, [scene]);

  return (
    <group scale={scaleFactor}>
      {/* Shift the primitive by the negative center to align its center to 0,0,0 before scaling */}
      <primitive object={scene} position={[-center.x, -center.y, -center.z]} />
    </group>
  );
}

export default function ManLaptopModel() {
  const { scene } = useGLTF(MODEL_PATH);
  
  const groupRef = useRef();
  const floatTime = useRef(0);

  // Subtle float/sway for the man laptop model
  useFrame((_, delta) => {
    if (!groupRef.current) return;
    floatTime.current += delta;
    groupRef.current.position.y = Math.sin(floatTime.current * 0.8) * 0.1;
    groupRef.current.rotation.z = Math.sin(floatTime.current * 0.5) * 0.02;
  });

  return (
    <group ref={groupRef}>
      <SizedModel scene={scene} />
      <Sparkles count={25} scale={4} size={2} speed={0.4} opacity={0.5} color="#8b5cf6" />
    </group>
  );
}

useGLTF.preload(MODEL_PATH);
