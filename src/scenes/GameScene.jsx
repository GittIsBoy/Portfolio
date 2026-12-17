import { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import FloatingIsland from '../world/FloatingIsland';
import Atmosphere from '../world/Atmosphere';
import ZonesAndProps from '../world/ZonesAndProps';
import PlayerController from '../character/PlayerController';
import { useQualitySettings } from '../hooks/useQualitySettings';
import WebGLFallback from '../ui/WebGLFallback';

export default function GameScene() {
  const quality = useQualitySettings();
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    setContextLost(false);
  }, [quality.shadowMapSize]);

  if (contextLost) {
    return <WebGLFallback />;
  }

  return (
    <Canvas
      dpr={quality.dpr}
      shadows={quality.shadows}
      camera={{ position: [0, 11.5, 27], fov: 60, near: 0.15, far: 160 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', (e) => {
          e.preventDefault();
          setContextLost(true);
        });
      }}
    >
      <color attach="background" args={['#0B1528']} />

      {/* Warm Sunlight + Sky Fill */}
      <hemisphereLight args={['#BAE6FD', '#1E293B', 0.95]} />
      <ambientLight intensity={0.38} />
      <directionalLight
        key={quality.shadowMapSize}
        position={[20, 30, 18]}
        intensity={1.6}
        color="#FFF7ED"
        castShadow={quality.shadows}
        shadow-mapSize={[quality.shadowMapSize, quality.shadowMapSize]}
        shadow-camera-near={5}
        shadow-camera-far={80}
        shadow-camera-left={-22}
        shadow-camera-right={22}
        shadow-camera-top={22}
        shadow-camera-bottom={-22}
        shadow-bias={-0.0004}
        shadow-normalBias={0.04}
      />

      <Atmosphere />
      <FloatingIsland />
      <Suspense fallback={null}>
        <ZonesAndProps />
      </Suspense>
      <PlayerController />
    </Canvas>
  );
}
