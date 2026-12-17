import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useQualitySettings } from '../hooks/useQualitySettings';

const CLOUDS = [
  { pos: [-28, 9, -16], scale: 1.45, speed: 0.14 },
  { pos: [26, 11, -18], scale: 1.75, speed: 0.11 },
  { pos: [-24, 12, 19], scale: 1.25, speed: 0.13 },
  { pos: [28, 8, 17], scale: 1.5, speed: 0.17 },
  { pos: [0, 15, -34], scale: 2.1, speed: 0.09 },
  { pos: [-36, 7, 2], scale: 1.35, speed: 0.15 },
  { pos: [36, 10, 0], scale: 1.65, speed: 0.12 },
  { pos: [8, 13, 30], scale: 1.4, speed: 0.12 },
];

const MAX_PARTICLES = 60;

function SkyDome() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: {
          topColor: { value: new THREE.Color('#071226') },
          midColor: { value: new THREE.Color('#14294A') },
          horizonColor: { value: new THREE.Color('#2D4A6E') },
          warmGlow: { value: new THREE.Color('#EA7A38') },
        },
        vertexShader: `
          varying vec3 vWorldPos;
          void main() {
            vec4 wp = modelMatrix * vec4(position, 1.0);
            vWorldPos = wp.xyz;
            gl_Position = projectionMatrix * viewMatrix * wp;
          }
        `,
        fragmentShader: `
          uniform vec3 topColor;
          uniform vec3 midColor;
          uniform vec3 horizonColor;
          uniform vec3 warmGlow;
          varying vec3 vWorldPos;
          void main() {
            float h = normalize(vWorldPos).y;
            vec3 col = mix(horizonColor, midColor, smoothstep(-0.15, 0.28, h));
            col = mix(col, topColor, smoothstep(0.25, 0.85, h));
            float sunBand = exp(-abs(h - 0.03) * 14.0) * 0.25;
            col = mix(col, warmGlow, sunBand);
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      }),
    [],
  );

  return (
    <mesh material={material} renderOrder={-1}>
      <sphereGeometry args={[110, 40, 28]} />
    </mesh>
  );
}

function SoftCloud({ position, scale = 1, speed = 0.15, index = 0 }) {
  const groupRef = useRef(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.position.x =
      position[0] + Math.sin(t * speed + index * 1.4) * 2.4;
    groupRef.current.position.y =
      position[1] + Math.cos(t * speed * 1.2 + index) * 0.35;
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[1.65, 20, 16]} />
        <meshStandardMaterial color="#F1F5F9" roughness={0.92} transparent opacity={0.88} />
      </mesh>
      <mesh position={[1.35, -0.25, 0.25]}>
        <sphereGeometry args={[1.25, 18, 14]} />
        <meshStandardMaterial color="#E2E8F0" roughness={0.92} transparent opacity={0.85} />
      </mesh>
      <mesh position={[-1.3, -0.28, -0.15]}>
        <sphereGeometry args={[1.2, 18, 14]} />
        <meshStandardMaterial color="#E2E8F0" roughness={0.92} transparent opacity={0.85} />
      </mesh>
      <mesh position={[0.2, 0.55, -0.3]}>
        <sphereGeometry args={[1.05, 16, 12]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.9} transparent opacity={0.82} />
      </mesh>
    </group>
  );
}

function AmbientParticles({ count }) {
  const pointsRef = useRef(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(MAX_PARTICLES * 3);
    for (let i = 0; i < MAX_PARTICLES; i++) {
      arr[i * 3] = (Math.sin(i * 12.9898) * 0.5) * 38;
      arr[i * 3 + 1] = 1.2 + ((i * 7.23) % 10);
      arr[i * 3 + 2] = (Math.cos(i * 78.233) * 0.5) * 38;
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = clock.getElapsedTime() * 0.025;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={Math.min(count, MAX_PARTICLES)}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#FDBA74"
        size={0.18}
        sizeAttenuation
        transparent
        opacity={0.7}
        depthWrite={false}
      />
    </points>
  );
}

export default function Atmosphere() {
  const { cloudCount, particleCount } = useQualitySettings();

  return (
    <group>
      <SkyDome />
      <fog attach="fog" args={['#172C4D', 42, 108]} />

      {CLOUDS.slice(0, cloudCount).map((cloud, idx) => (
        <SoftCloud
          key={idx}
          position={cloud.pos}
          scale={cloud.scale}
          speed={cloud.speed}
          index={idx}
        />
      ))}

      <AmbientParticles count={particleCount} />
    </group>
  );
}
