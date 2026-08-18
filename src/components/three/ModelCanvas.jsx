import { Component, Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';
import ComputerModel from './ComputerModel';
import WorkstationModel from './WorkstationModel';

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[5, 8, 5]} intensity={1.1} />
      <hemisphereLight intensity={0.25} groundColor="#04040a" color="#a78bfa" />
    </>
  );
}

/** Wraps model in a group that floats when not being dragged */
function FloatingModel({ children }) {
  const groupRef = useRef();
  const isDragging = useRef(false);
  const floatTime = useRef(0);

  // Track pointer drag state
  const onPointerDown = () => { isDragging.current = true; };
  const onPointerUp   = () => { isDragging.current = false; };

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    floatTime.current += delta;
    if (!isDragging.current) {
      // Smooth gentle float: vertical bob + slight tilt
      groupRef.current.position.y = Math.sin(floatTime.current * 0.8) * 0.12;
      groupRef.current.rotation.z = Math.sin(floatTime.current * 0.5) * 0.025;
    }
  });

  return (
    <group
      ref={groupRef}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      {children}
    </group>
  );
}

function ModelScene() {
  return (
    <FloatingModel>
      {/* Rotate model so its front faces the camera (model's native front is along +X) */}
      <group rotation={[0, -Math.PI / 2, 0]}>
        <ComputerModel />
      </group>
    </FloatingModel>
  );
}

function FallbackScene() {
  return (
    <FloatingModel>
      <group rotation={[0, -Math.PI / 2, 0]}>
        <WorkstationModel />
      </group>
    </FloatingModel>
  );
}

function CanvasFallback() {
  return (
    <mesh>
      <boxGeometry args={[0.5, 0.5, 0.5]} />
      <meshStandardMaterial color="#1e293b" wireframe />
    </mesh>
  );
}

class ModelErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.warn('[ModelCanvas] GLTF failed, using fallback:', error?.message);
  }

  render() {
    if (this.state.failed) {
      return <FallbackScene />;
    }
    return this.props.children;
  }
}

export default function ModelCanvas({ className = '' }) {
  return (
    <div
      className={`model-canvas-wrap ${className}`.trim()}
      data-cursor="grab"
      style={{ cursor: 'grab' }}
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.1, 5.5], fov: 38, near: 0.1, far: 100 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ width: '100%', height: '100%', background: 'transparent' }}
      >
        <Suspense fallback={<CanvasFallback />}>
          <SceneLights />
          <Environment preset="city" />
          <ModelErrorBoundary>
            <ModelScene />
          </ModelErrorBoundary>
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={(3 * Math.PI) / 4}
            rotateSpeed={0.7}
            dampingFactor={0.08}
            enableDamping
            target={[0, 0, 0]}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
