import { forwardRef, useRef } from 'react';
import { useFrame } from '@react-three/fiber';

const RobotCharacter = forwardRef(function RobotCharacter(
  { position = [0, 0, 9], isMovingRef, visible = true },
  ref,
) {
  const headRef = useRef(null);
  const leftArmRef = useRef(null);
  const rightArmRef = useRef(null);
  const leftLegRef = useRef(null);
  const rightLegRef = useRef(null);

  useFrame(({ clock }) => {
    if (!visible) return;
    const t = clock.getElapsedTime();
    const moving = isMovingRef ? isMovingRef.current : false;
    const walkAmp = moving ? 0.55 : 0.08;
    const walkFreq = moving ? 10 : 2.2;

    if (headRef.current) {
      headRef.current.rotation.y = moving ? 0 : Math.sin(t * 0.9) * 0.14;
    }
    if (leftArmRef.current && rightArmRef.current) {
      leftArmRef.current.rotation.x = Math.sin(t * walkFreq) * walkAmp;
      rightArmRef.current.rotation.x = -Math.sin(t * walkFreq) * walkAmp;
    }
    if (leftLegRef.current && rightLegRef.current) {
      leftLegRef.current.rotation.x = -Math.sin(t * walkFreq) * (moving ? 0.5 : 0);
      rightLegRef.current.rotation.x = Math.sin(t * walkFreq) * (moving ? 0.5 : 0);
    }
  });

  return (
    <group ref={ref} position={position} visible={visible}>
      {/* Hover / Ground Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
        <ringGeometry args={[0.32, 0.48, 28]} />
        <meshStandardMaterial
          color="#F97316"
          emissive="#F97316"
          emissiveIntensity={1.4}
          roughness={0.3}
        />
      </mesh>

      {/* Legs */}
      <mesh ref={leftLegRef} position={[-0.2, 0.42, 0]} castShadow>
        <capsuleGeometry args={[0.1, 0.28, 8, 12]} />
        <meshStandardMaterial color="#475569" metalness={0.4} roughness={0.4} />
      </mesh>
      <mesh ref={rightLegRef} position={[0.2, 0.42, 0]} castShadow>
        <capsuleGeometry args={[0.1, 0.28, 8, 12]} />
        <meshStandardMaterial color="#475569" metalness={0.4} roughness={0.4} />
      </mesh>

      {/* Torso */}
      <mesh position={[0, 0.95, 0]} castShadow>
        <boxGeometry args={[0.66, 0.68, 0.48]} />
        <meshStandardMaterial color="#E2E8F0" metalness={0.25} roughness={0.35} />
      </mesh>

      {/* Chest Reactor Core */}
      <mesh position={[0, 0.98, 0.25]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.11, 0.11, 0.05, 20]} />
        <meshStandardMaterial
          color="#F97316"
          emissive="#F97316"
          emissiveIntensity={1.8}
        />
      </mesh>

      {/* Arms */}
      <mesh ref={leftArmRef} position={[-0.45, 0.94, 0]} castShadow>
        <capsuleGeometry args={[0.09, 0.36, 8, 12]} />
        <meshStandardMaterial color="#64748B" metalness={0.4} roughness={0.4} />
      </mesh>
      <mesh ref={rightArmRef} position={[0.45, 0.94, 0]} castShadow>
        <capsuleGeometry args={[0.09, 0.36, 8, 12]} />
        <meshStandardMaterial color="#64748B" metalness={0.4} roughness={0.4} />
      </mesh>

      {/* Head Group */}
      <group ref={headRef} position={[0, 1.56, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.58, 0.44, 0.46]} />
          <meshStandardMaterial color="#F8FAFC" metalness={0.2} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.02, 0.24]}>
          <boxGeometry args={[0.44, 0.22, 0.03]} />
          <meshStandardMaterial color="#0B1120" roughness={0.15} metalness={0.6} />
        </mesh>
        <mesh position={[-0.1, 0.02, 0.26]}>
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshStandardMaterial color="#F97316" emissive="#F97316" emissiveIntensity={2} />
        </mesh>
        <mesh position={[0.1, 0.02, 0.26]}>
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshStandardMaterial color="#F97316" emissive="#F97316" emissiveIntensity={2} />
        </mesh>
        <mesh position={[0, 0.32, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.22, 10]} />
          <meshStandardMaterial color="#94A3B8" metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.45, 0]}>
          <sphereGeometry args={[0.055, 12, 12]} />
          <meshStandardMaterial color="#F97316" emissive="#F97316" emissiveIntensity={1.6} />
        </mesh>
      </group>
    </group>
  );
});

export default RobotCharacter;
