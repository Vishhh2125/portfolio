import { useMemo } from 'react';
import { useGLTF, ContactShadows, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

const MODEL_PATH = '/models/gaming_desktop_pc/scene.gltf';

function AutoFitModel({ scene: rawScene }) {
  const { fittedScene, centerOffset } = useMemo(() => {
    const cloned = rawScene.clone(true);
    cloned.traverse((child) => {
      if (child.isMesh) {
        child.frustumCulled = false;
        child.castShadow = false;
        child.receiveShadow = true;
        child.geometry?.computeBoundingBox();
        child.geometry?.computeBoundingSphere();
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

    const box = new THREE.Box3().setFromObject(cloned);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z);
    const targetSize = 3.2;
    const scaleFactor = maxDim > 0 ? targetSize / maxDim : 1;
    cloned.scale.setScalar(scaleFactor);
    cloned.updateMatrixWorld(true);

    const scaledBox = new THREE.Box3().setFromObject(cloned);
    const scaledCenter = new THREE.Vector3();
    scaledBox.getCenter(scaledCenter);

    return { fittedScene: cloned, centerOffset: scaledCenter };
  }, [rawScene]);

  return (
    <primitive
      object={fittedScene}
      position={[-centerOffset.x, -centerOffset.y, -centerOffset.z]}
    />
  );
}

export default function ComputerModel() {
  const { scene } = useGLTF(MODEL_PATH);

  return (
    <group>
      <pointLight position={[3, 3, 3]} color="#22d3ee" intensity={4} distance={12} />
      <pointLight position={[-3, 2, -2]} color="#8b5cf6" intensity={3.5} distance={10} />
      <AutoFitModel scene={scene} />
      <Sparkles count={35} scale={5} size={2.5} speed={0.35} opacity={0.5} color="#22d3ee" />
      <ContactShadows position={[0, -1.6, 0]} opacity={0.55} scale={8} blur={2.5} far={4.5} />
    </group>
  );
}

useGLTF.preload(MODEL_PATH);
