import { Suspense, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, useTexture } from '@react-three/drei';
import { INTERACTABLES, PROFESSIONAL_PROJECTS } from '../data/portfolioData';
import { useGameStore } from '../store/useGameStore';

function ProjectScreenTexture({ url }) {
  const texture = useTexture(encodeURI(url));
  return <meshBasicMaterial map={texture} toneMapped={false} />;
}

function InteractBeacon({ targetId, position, color = '#F97316', crystalY = 2.6 }) {
  const nearbyTarget = useGameStore((s) => s.nearbyTarget);
  const discoveredIds = useGameStore((s) => s.discoveredIds);
  const isHighlighted = nearbyTarget?.id === targetId;
  const isDiscovered = discoveredIds.includes(targetId);

  const ringRef = useRef(null);
  const crystalRef = useRef(null);

  const activeColor = isDiscovered ? '#22C55E' : color;

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ringRef.current) {
      const s = isHighlighted ? 1.18 + Math.sin(t * 6) * 0.08 : 1;
      ringRef.current.scale.set(s, s, 1);
    }
    if (crystalRef.current) {
      crystalRef.current.rotation.y = t * (isDiscovered ? 0.8 : 1.9);
      crystalRef.current.position.y =
        crystalY + Math.sin(t * (isDiscovered ? 1.6 : 3.2)) * 0.14;
    }
  });

  return (
    <group>
      <mesh ref={ringRef} position={position} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.55, 0.72, 32]} />
        <meshStandardMaterial
          color={activeColor}
          emissive={activeColor}
          emissiveIntensity={isHighlighted ? 2.4 : isDiscovered ? 0.55 : 1.25}
          transparent
          opacity={isHighlighted ? 0.95 : 0.65}
        />
      </mesh>

      {/* Floating Curiosity / Discovery Marker */}
      <mesh
        ref={crystalRef}
        position={[position[0], crystalY, position[2]]}
      >
        <octahedronGeometry args={[isDiscovered ? 0.14 : 0.21, 0]} />
        <meshStandardMaterial
          color={activeColor}
          emissive={activeColor}
          emissiveIntensity={isDiscovered ? 0.9 : 2.0}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

/* Central Crossroads Signpost — Guides Visitors to Explore */
function CrossroadsSignpost() {
  return (
    <group position={[1.8, 0.05, 3.6]}>
      <mesh position={[0, 1.3, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.11, 2.6, 14]} />
        <meshStandardMaterial color="#6D4C3D" roughness={0.85} />
      </mesh>
      {/* North: Projects */}
      <group position={[0, 2.35, -0.35]}>
        <mesh castShadow>
          <boxGeometry args={[0.28, 0.34, 1.35]} />
          <meshStandardMaterial color="#1E293B" />
        </mesh>
        <Text position={[-0.16, 0, 0]} rotation={[0, -Math.PI / 2, 0]} fontSize={0.14} color="#FDBA74" anchorX="center">
          6 PROJECTS ↑
        </Text>
      </group>
      {/* West: Technical Skills */}
      <group position={[-0.55, 1.92, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.35, 0.34, 0.26]} />
          <meshStandardMaterial color="#1E293B" />
        </mesh>
        <Text position={[0, 0, 0.15]} fontSize={0.12} color="#7DD3FC" anchorX="center">
          ← TECH SKILLS
        </Text>
      </group>
      {/* East: MOVARA */}
      <group position={[0.55, 1.52, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.35, 0.34, 0.26]} />
          <meshStandardMaterial color="#1E293B" />
        </mesh>
        <Text position={[0, 0, 0.15]} fontSize={0.13} color="#D8B4FE" anchorX="center">
          MOVARA LAB →
        </Text>
      </group>
    </group>
  );
}

/* A. Spawn Hub — Welcome Arch & Cozy Warung-style Resume Kiosk */
function SpawnHubProps() {
  return (
    <group>
      {/* Welcome Arch Gate */}
      <group position={[0, 0, 12.6]}>
        <mesh position={[-2.2, 1.8, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.2, 3.6, 16]} />
          <meshStandardMaterial color="#1E293B" metalness={0.4} roughness={0.4} />
        </mesh>
        <mesh position={[2.2, 1.8, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.2, 3.6, 16]} />
          <meshStandardMaterial color="#1E293B" metalness={0.4} roughness={0.4} />
        </mesh>
        <mesh position={[0, 3.55, 0]} castShadow>
          <boxGeometry args={[5.2, 0.72, 0.36]} />
          <meshStandardMaterial color="#0F172A" metalness={0.3} roughness={0.45} />
        </mesh>
        <Text
          position={[0, 3.55, 0.2]}
          fontSize={0.28}
          color="#FDBA74"
          anchorX="center"
          anchorY="middle"
        >
          PORFOLIO OF SIGIT WA
        </Text>
      </group>

      {/* Resume Kiosk / Reception Booth */}
      <group position={[0, 0.12, 7.2]}>
        <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.8, 1.1, 1.1]} />
          <meshStandardMaterial color="#7C5843" roughness={0.82} />
        </mesh>
        <mesh position={[0, 1.14, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.0, 0.1, 1.25]} />
          <meshStandardMaterial color="#E2E8F0" roughness={0.5} />
        </mesh>
        <mesh position={[-1.25, 1.95, 0.4]} castShadow>
          <cylinderGeometry args={[0.05, 0.05, 1.6, 12]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
        <mesh position={[1.25, 1.95, 0.4]} castShadow>
          <cylinderGeometry args={[0.05, 0.05, 1.6, 12]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
        <mesh position={[0, 2.75, 0]} rotation={[0.16, 0, 0]} castShadow>
          <boxGeometry args={[3.2, 0.14, 1.8]} />
          <meshStandardMaterial color="#EA580C" roughness={0.65} />
        </mesh>
        <mesh position={[-0.45, 1.5, -0.1]} castShadow>
          <boxGeometry args={[0.9, 0.56, 0.06]} />
          <meshStandardMaterial color="#0F172A" />
        </mesh>
        <mesh position={[-0.45, 1.5, -0.06]}>
          <planeGeometry args={[0.8, 0.46]} />
          <meshStandardMaterial color="#38BDF8" emissive="#0284C7" emissiveIntensity={0.9} />
        </mesh>
        <mesh position={[0.55, 1.22, 0.12]} castShadow>
          <boxGeometry args={[0.42, 0.06, 0.54]} />
          <meshStandardMaterial color="#F97316" roughness={0.5} />
        </mesh>
        <mesh position={[0.98, 1.28, -0.15]} castShadow>
          <cylinderGeometry args={[0.08, 0.07, 0.16, 16]} />
          <meshStandardMaterial color="#F8FAFC" />
        </mesh>
        <Text position={[0, 2.42, 0.72]} fontSize={0.22} color="#FFFFFF" anchorX="center">
          RESUME &amp; INTRO [E]
        </Text>
      </group>

      <InteractBeacon targetId="spawn-resume-desk" position={[0, 0.15, 8.6]} color="#F97316" crystalY={3.3} />
    </group>
  );
}

/* B. Technical Skills Booth */
function TechnicalSkillsBoothProps() {
  return (
    <group position={[-11.5, 0.12, 1.5]} rotation={[0, Math.PI / 2, 0]}>
      <mesh position={[0, 1.6, -1.7]} castShadow receiveShadow>
        <boxGeometry args={[5.4, 3.2, 0.2]} />
        <meshStandardMaterial color="#1E293B" roughness={0.75} />
      </mesh>
      <mesh position={[0, 3.25, -0.3]} castShadow>
        <boxGeometry args={[5.6, 0.18, 3.2]} />
        <meshStandardMaterial color="#0F172A" roughness={0.6} />
      </mesh>

      {/* Dual-Monitor Coding Desk */}
      <mesh position={[0, 0.45, -0.6]} castShadow receiveShadow>
        <boxGeometry args={[2.8, 0.9, 1.0]} />
        <meshStandardMaterial color="#334155" roughness={0.7} />
      </mesh>
      <mesh position={[-0.75, 1.25, -0.8]} rotation={[0, 0.16, 0]} castShadow>
        <boxGeometry args={[1.05, 0.6, 0.05]} />
        <meshStandardMaterial color="#020617" />
      </mesh>
      <mesh position={[-0.75, 1.25, -0.77]} rotation={[0, 0.16, 0]}>
        <planeGeometry args={[0.96, 0.52]} />
        <meshStandardMaterial color="#38BDF8" emissive="#0284C7" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[0.75, 1.25, -0.8]} rotation={[0, -0.16, 0]} castShadow>
        <boxGeometry args={[1.05, 0.6, 0.05]} />
        <meshStandardMaterial color="#020617" />
      </mesh>
      <mesh position={[0.75, 1.25, -0.77]} rotation={[0, -0.16, 0]}>
        <planeGeometry args={[0.96, 0.52]} />
        <meshStandardMaterial color="#F97316" emissive="#EA580C" emissiveIntensity={0.75} />
      </mesh>

      {/* Back Wall Tech Stack Display */}
      <mesh position={[0, 2.15, -1.55]} castShadow>
        <boxGeometry args={[3.4, 0.85, 0.08]} />
        <meshStandardMaterial color="#0F172A" />
      </mesh>
      <Text position={[0, 2.26, -1.49]} fontSize={0.18} color="#7DD3FC" anchorX="center">
        UNITY &bull; C# &bull; WEB APIs
      </Text>
      <Text position={[0, 1.98, -1.49]} fontSize={0.14} color="#FDBA74" anchorX="center">
        PHP &bull; LARAVEL &bull; MYSQL &bull; GIT
      </Text>

      <Text position={[0, 2.85, 1.32]} fontSize={0.24} color="#38BDF8" anchorX="center">
        TECHNICAL SKILLS [E]
      </Text>
      <InteractBeacon targetId="dev-skills-terminal" position={[0, 0.04, 0.95]} color="#38BDF8" crystalY={2.5} />
    </group>
  );
}

/* C. Project Zone — 6 Individual 3D Project Booths with Real Screenshots */
function ProjectBooth({ project, interactable, rotY = 0 }) {
  const nearbyTarget = useGameStore((s) => s.nearbyTarget);
  const discoveredIds = useGameStore((s) => s.discoveredIds);
  const isHighlighted = nearbyTarget?.id === interactable.id;
  const isDiscovered = discoveredIds.includes(interactable.id);

  return (
    <group position={[interactable.position[0], 0.06, interactable.position[2]]} rotation={[0, rotY, 0]}>
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.1, 0.9, 1.1]} />
        <meshStandardMaterial color="#1E293B" roughness={0.65} metalness={0.2} />
      </mesh>

      <mesh position={[0, 1.55, -0.2]} castShadow>
        <boxGeometry args={[2.0, 1.25, 0.14]} />
        <meshStandardMaterial
          color={isHighlighted ? '#F97316' : isDiscovered ? '#166534' : '#0F172A'}
          emissive={isHighlighted ? '#F97316' : '#000000'}
          emissiveIntensity={isHighlighted ? 0.35 : 0}
          roughness={0.4}
        />
      </mesh>

      <mesh position={[0, 1.55, -0.12]}>
        <planeGeometry args={[1.82, 1.04]} />
        {project.screenshot ? (
          <Suspense fallback={<meshStandardMaterial color="#1E293B" />}>
            <ProjectScreenTexture url={project.screenshot} />
          </Suspense>
        ) : (
          <meshStandardMaterial color="#0F172A" emissive="#F97316" emissiveIntensity={0.35} />
        )}
      </mesh>

      <Text position={[0, 2.42, 0]} fontSize={0.18} color="#F8FAFC" anchorX="center" maxWidth={2.2}>
        {project.title}
      </Text>
      <InteractBeacon targetId={interactable.id} position={[0, 0.03, 1.05]} color="#F97316" crystalY={2.85} />
    </group>
  );
}

/* D. Personal Lab — MOVARA Media Kiosk */
function PersonalLabProps() {
  return (
    <group position={[11.5, 0.12, 1.5]} rotation={[0, -Math.PI / 2, 0]}>
      <mesh position={[0, 1.45, -1.2]} castShadow receiveShadow>
        <boxGeometry args={[4.4, 2.9, 0.22]} />
        <meshStandardMaterial color="#1E1B4B" roughness={0.7} />
      </mesh>
      <mesh position={[0, 1.6, -1.05]}>
        <planeGeometry args={[3.4, 1.75]} />
        <meshStandardMaterial color="#581C87" emissive="#9333EA" emissiveIntensity={0.75} />
      </mesh>
      <Text position={[0, 1.7, -1.02]} fontSize={0.42} color="#F3E8FF" anchorX="center">
        MOVARA
      </Text>
      <Text position={[0, 1.25, -1.02]} fontSize={0.16} color="#D8B4FE" anchorX="center">
        https://movara.fun &bull; Press [E]
      </Text>
      <mesh position={[0, 0.42, 0.5]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 0.84, 0.75]} />
        <meshStandardMaterial color="#312E81" roughness={0.65} />
      </mesh>
      <InteractBeacon targetId="lab-movara" position={[0, 0.04, 1.4]} color="#A855F7" crystalY={3.2} />
    </group>
  );
}

/* E. Achievement & Contact Harbor Deck */
function ContactDeckProps() {
  return (
    <group position={[8, 0.12, 9.5]} rotation={[0, -0.55, 0]}>
      <mesh position={[0, 0.1, 0]} receiveShadow>
        <boxGeometry args={[3.6, 0.2, 3.2]} />
        <meshStandardMaterial color="#7C5843" roughness={0.85} />
      </mesh>
      <mesh position={[0, 1.7, -0.9]} castShadow>
        <cylinderGeometry args={[0.08, 0.14, 3.2, 16]} />
        <meshStandardMaterial color="#334155" metalness={0.5} />
      </mesh>
      <mesh position={[0, 3.35, -0.9]}>
        <sphereGeometry args={[0.18, 16, 12]} />
        <meshStandardMaterial color="#4ADE80" emissive="#22C55E" emissiveIntensity={2} />
      </mesh>
      <mesh position={[0, 0.65, 0]} castShadow>
        <boxGeometry args={[1.5, 1.0, 0.7]} />
        <meshStandardMaterial color="#0F172A" />
      </mesh>
      <Text position={[0, 1.55, 0]} fontSize={0.18} color="#86EFAC" anchorX="center">
        CONTACT &amp; EDU [E]
      </Text>
      <InteractBeacon targetId="contact-comms-desk" position={[0, 0.22, 1.25]} color="#22C55E" crystalY={2.5} />
    </group>
  );
}

export default function ZonesAndProps() {
  const projectMap = useMemo(() => {
    const map = {};
    PROFESSIONAL_PROJECTS.forEach((p) => {
      map[p.id] = p;
    });
    return map;
  }, []);

  const projectInteractables = useMemo(
    () => INTERACTABLES.filter((item) => item.type === 'project'),
    [],
  );

  return (
    <group>
      <CrossroadsSignpost />
      <SpawnHubProps />
      <TechnicalSkillsBoothProps />
      {projectInteractables.map((item) => {
        const proj = projectMap[item.projectId];
        if (!proj) return null;
        const rotY = Math.atan2(-item.position[0], -item.position[2]);
        return (
          <ProjectBooth
            key={item.id}
            project={proj}
            interactable={item}
            rotY={rotY}
          />
        );
      })}
      <PersonalLabProps />
      <ContactDeckProps />
    </group>
  );
}
