import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const TREE_POSITIONS = [
  [-15.2, 7.5, 1.15],
  [-15.6, -4.8, 1.0],
  [-10.2, -13.5, 1.18],
  [9.8, -13.8, 1.05],
  [15.4, -5.0, 1.0],
  [14.2, 8.8, 1.12],
  [-6.8, 15.0, 0.95],
  [2.5, 16.0, 0.9],
  [-13.5, 11.2, 1.02],
  [14.5, -10.5, 0.95],
];

const SATELLITE_ISLANDS = [
  { pos: [-25, -2.0, 11], radius: 3.4, speed: 0.65, phase: 0, hasTree: true },
  { pos: [26, -1.4, -7], radius: 3.8, speed: 0.52, phase: 1.7, hasTree: true },
  { pos: [-20, -3.0, -21], radius: 2.8, speed: 0.72, phase: 3.2, hasTree: false },
  { pos: [19, -3.4, 18], radius: 3.0, speed: 0.58, phase: 4.4, hasTree: true },
];

const LAMP_POSITIONS = [
  [-2.2, 11.5],
  [2.2, 11.5],
  [-6.5, 3.0],
  [6.5, 3.0],
  [-5.5, -6.5],
  [5.5, -6.5],
  [5.2, 9.2],
];

function StylizedTree({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      {/* Trunk */}
      <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.16, 0.28, 1.5, 16]} />
        <meshStandardMaterial color="#6D4C3D" roughness={0.88} />
      </mesh>
      {/* Rounded Lush Foliage Clusters (smooth high-segment spheres) */}
      <mesh position={[0, 2.05, 0]} castShadow receiveShadow>
        <sphereGeometry args={[1.05, 22, 18]} />
        <meshStandardMaterial color="#2D6A4F" roughness={0.82} />
      </mesh>
      <mesh position={[0.55, 1.85, 0.35]} castShadow receiveShadow>
        <sphereGeometry args={[0.72, 18, 14]} />
        <meshStandardMaterial color="#40916C" roughness={0.82} />
      </mesh>
      <mesh position={[-0.5, 1.9, -0.3]} castShadow receiveShadow>
        <sphereGeometry args={[0.7, 18, 14]} />
        <meshStandardMaterial color="#52B788" roughness={0.82} />
      </mesh>
      <mesh position={[0, 2.75, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.65, 18, 14]} />
        <meshStandardMaterial color="#52B788" roughness={0.8} />
      </mesh>
    </group>
  );
}

function StreetLamp({ position }) {
  return (
    <group position={[position[0], 0, position[1]]}>
      <mesh position={[0, 1.45, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.09, 2.9, 14]} />
        <meshStandardMaterial color="#334155" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0, 2.95, 0]}>
        <sphereGeometry args={[0.2, 16, 12]} />
        <meshStandardMaterial
          color="#FDE68A"
          emissive="#F59E0B"
          emissiveIntensity={1.8}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

function InstancedRimDecor() {
  const postsRef = useRef(null);
  const grassRef = useRef(null);

  const postTransforms = useMemo(() => {
    const arr = [];
    const count = 36;
    const radius = 17.8;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      // Leave small opening near front welcome view if desired, or wrap evenly
      arr.push({ x: Math.cos(a) * radius, z: Math.sin(a) * radius, a });
    }
    return arr;
  }, []);

  const grassTransforms = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 90; i++) {
      const a = (i * 2.39996) % (Math.PI * 2);
      const r = 4 + ((i * 1.73) % 13.2);
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      // Avoid main walkways
      if (Math.abs(x) < 2.1 || Math.abs(z - 1.5) < 2.0) continue;
      arr.push({ x, z, scale: 0.7 + (i % 5) * 0.14 });
    }
    return arr;
  }, []);

  useEffect(() => {
    const dummy = new THREE.Object3D();
    if (postsRef.current) {
      postTransforms.forEach((p, i) => {
        dummy.position.set(p.x, 0.45, p.z);
        dummy.rotation.set(0, -p.a, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        postsRef.current.setMatrixAt(i, dummy.matrix);
      });
      postsRef.current.instanceMatrix.needsUpdate = true;
    }

    if (grassRef.current) {
      grassTransforms.forEach((g, i) => {
        dummy.position.set(g.x, 0.18, g.z);
        dummy.rotation.set(0, i * 0.7, 0);
        dummy.scale.set(g.scale, g.scale, g.scale);
        dummy.updateMatrix();
        grassRef.current.setMatrixAt(i, dummy.matrix);
      });
      grassRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [postTransforms, grassTransforms]);

  return (
    <group>
      <instancedMesh
        ref={postsRef}
        args={[null, null, postTransforms.length]}
        castShadow
        receiveShadow
      >
        <cylinderGeometry args={[0.08, 0.1, 0.9, 12]} />
        <meshStandardMaterial color="#7C5843" roughness={0.85} />
      </instancedMesh>

      <instancedMesh
        ref={grassRef}
        args={[null, null, grassTransforms.length]}
        receiveShadow
      >
        <coneGeometry args={[0.18, 0.42, 8]} />
        <meshStandardMaterial color="#40916C" roughness={0.9} />
      </instancedMesh>
    </group>
  );
}

export default function FloatingIsland() {
  const coreRef = useRef(null);
  const satRefs = useRef([]);

  // Smooth sculpted under-rock geometry (high segment, soft organic displacement)
  const rockGeometry = useMemo(() => {
    const geo = new THREE.ConeGeometry(16.8, 7.2, 64, 10);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const angle = Math.atan2(z, x);
      const wave = 1 + Math.sin(angle * 6 + y * 0.5) * 0.045 + Math.cos(angle * 9) * 0.03;
      if (y < 3.1) {
        pos.setX(i, x * wave);
        pos.setZ(i, z * wave);
      }
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.55;
      coreRef.current.position.y = -9.6 + Math.sin(t * 1.5) * 0.25;
    }
    satRefs.current.forEach((group, idx) => {
      if (!group) return;
      const cfg = SATELLITE_ISLANDS[idx];
      group.position.y = cfg.pos[1] + Math.sin(t * cfg.speed + cfg.phase) * 0.45;
      group.rotation.y = t * 0.06 * (idx % 2 === 0 ? 1 : -1);
    });
  });

  return (
    <group>
      {/* Smooth High-Segment Top Grass Surface (Top at y = 0) */}
      <mesh position={[0, -0.35, 0]} receiveShadow>
        <cylinderGeometry args={[18.5, 18.2, 0.7, 64]} />
        <meshStandardMaterial color="#3A6B52" roughness={0.88} />
      </mesh>

      {/* Grass Rim Bevel */}
      <mesh position={[0, -0.02, 0]} rotation={[Math.PI / 2, 0, 0]} receiveShadow>
        <torusGeometry args={[18.25, 0.25, 16, 64]} />
        <meshStandardMaterial color="#407A5C" roughness={0.86} />
      </mesh>

      {/* Sub-soil Layer */}
      <mesh position={[0, -1.35, 0]} receiveShadow>
        <cylinderGeometry args={[17.9, 16.4, 1.35, 64]} />
        <meshStandardMaterial color="#2D3A4F" roughness={0.92} />
      </mesh>

      {/* Smooth Organic Rock Underbelly */}
      <mesh
        geometry={rockGeometry}
        position={[0, -5.4, 0]}
        rotation={[Math.PI, 0, 0]}
        receiveShadow
      >
        <meshStandardMaterial color="#1E293B" roughness={0.94} />
      </mesh>

      {/* Glowing Island Core Crystal */}
      <mesh ref={coreRef} position={[0, -9.6, 0]}>
        <octahedronGeometry args={[1.35, 1]} />
        <meshStandardMaterial
          color="#F97316"
          emissive="#F97316"
          emissiveIntensity={1.6}
          roughness={0.22}
        />
      </mesh>

      {/* Stone Walkways (Top at y = 0.05) */}
      <mesh position={[0, 0.025, 0]} receiveShadow>
        <boxGeometry args={[2.5, 0.05, 22]} />
        <meshStandardMaterial color="#475569" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.025, 1.5]} receiveShadow>
        <boxGeometry args={[23, 0.05, 2.5]} />
        <meshStandardMaterial color="#475569" roughness={0.85} />
      </mesh>
      <mesh position={[4.4, 0.026, 9.6]} rotation={[0, 0.06, 0]} receiveShadow>
        <boxGeometry args={[7.4, 0.05, 2.1]} />
        <meshStandardMaterial color="#475569" roughness={0.85} />
      </mesh>

      {/* Zone Platforms (Top at y = 0.12) */}
      {[
        [0, 10, '#F97316'],
        [-11.5, 1.5, '#38BDF8'],
        [0, -10.5, '#F97316'],
        [11.5, 1.5, '#A855F7'],
        [8, 9.5, '#22C55E'],
      ].map(([x, z, color], idx) => (
        <group key={idx} position={[x, 0.06, z]}>
          <mesh receiveShadow>
            <cylinderGeometry args={[3.4, 3.6, 0.12, 48]} />
            <meshStandardMaterial color="#1E293B" roughness={0.7} metalness={0.18} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.07, 0]}>
            <ringGeometry args={[3.05, 3.28, 48]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={0.75}
              roughness={0.3}
            />
          </mesh>
        </group>
      ))}

      {/* Street Lamps */}
      {LAMP_POSITIONS.map((pos, idx) => (
        <StreetLamp key={idx} position={pos} />
      ))}

      {/* Instanced Perimeter Posts & Grass Tufts */}
      <InstancedRimDecor />

      {/* Trees */}
      {TREE_POSITIONS.map(([x, z, s], idx) => (
        <StylizedTree key={idx} position={[x, 0, z]} scale={s} />
      ))}

      {/* Distant Satellite Floating Mini-Islands */}
      {SATELLITE_ISLANDS.map((sat, idx) => (
        <group
          key={idx}
          ref={(el) => {
            satRefs.current[idx] = el;
          }}
          position={sat.pos}
        >
          <mesh receiveShadow>
            <cylinderGeometry args={[sat.radius, sat.radius * 0.9, 0.55, 32]} />
            <meshStandardMaterial color="#3A6B52" roughness={0.9} />
          </mesh>
          <mesh position={[0, -1.6, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[sat.radius * 0.9, 2.7, 24]} />
            <meshStandardMaterial color="#1E293B" roughness={0.94} />
          </mesh>
          {sat.hasTree && <StylizedTree position={[0, 0.28, 0]} scale={0.75} />}
        </group>
      ))}
    </group>
  );
}
