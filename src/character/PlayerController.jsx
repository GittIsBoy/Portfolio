import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import RobotCharacter from './RobotCharacter';
import { INTERACTABLES, ISLAND_ZONES } from '../data/portfolioData';
import { useGameStore } from '../store/useGameStore';
import { mobileInputState } from '../hooks/useMobileInput';

const ISLAND_LIMIT_RADIUS = 17.1;
const EYE_HEIGHT = 1.68;

// Solid obstacle AABBs so player doesn't walk inside counters/walls
const OBSTACLES = [
  { minX: -1.6, maxX: 1.6, minZ: 6.5, maxZ: 7.9 }, // Spawn Resume Desk
  { minX: -13.5, maxX: -10.8, minZ: -1.3, maxZ: 4.3 }, // Developer Room back/desk
  { minX: 11.2, maxX: 13.1, minZ: -0.9, maxZ: 3.9 }, // MOVARA back wall
  { minX: 7.1, maxX: 8.9, minZ: 8.7, maxZ: 10.3 }, // Contact desk
];

function isBlocked(x, z, r = 0.45) {
  if (Math.hypot(x, z) > ISLAND_LIMIT_RADIUS) return true;
  for (let i = 0; i < OBSTACLES.length; i++) {
    const o = OBSTACLES[i];
    if (x + r > o.minX && x - r < o.maxX && z + r > o.minZ && z - r < o.maxZ) {
      return true;
    }
  }
  return false;
}

export default function PlayerController() {
  const { camera, gl } = useThree();

  const gamePhase = useGameStore((s) => s.gamePhase);
  const povMode = useGameStore((s) => s.povMode);
  const activePanel = useGameStore((s) => s.activePanel);
  const isQuickResumeOpen = useGameStore((s) => s.isQuickResumeOpen);
  const setPointerLocked = useGameStore((s) => s.setPointerLocked);
  const setNearbyTarget = useGameStore((s) => s.setNearbyTarget);
  const setActivePanel = useGameStore((s) => s.setActivePanel);
  const setCurrentZone = useGameStore((s) => s.setCurrentZone);
  const markDiscovered = useGameStore((s) => s.markDiscovered);
  const togglePovMode = useGameStore((s) => s.togglePovMode);

  const robotRef = useRef(null);
  const isMovingRef = useRef(false);

  // Physics & orientation refs
  const posRef = useRef(new THREE.Vector3(0, 0.12, 10.6));
  const velYRef = useRef(0);
  const groundedRef = useRef(true);
  const yawRef = useRef(0); // 0 = looking toward -Z (Spawn Desk & Island Center)
  const pitchRef = useRef(-0.08);
  const thirdPersonDistRef = useRef(5.5);
  const fpFovRef = useRef(65);
  const bobPhaseRef = useRef(0);
  const robotYawRef = useRef(Math.PI);

  const keysRef = useRef(Object.create(null));
  const draggingLookRef = useRef(false);
  const lastMouseRef = useRef({ x: 0, y: 0 });
  const menuAngleRef = useRef(0);

  // Reusable scratch vectors (avoid per-frame allocations)
  const forwardVec = useRef(new THREE.Vector3());
  const rightVec = useRef(new THREE.Vector3());
  const moveVec = useRef(new THREE.Vector3());
  const lookDirVec = useRef(new THREE.Vector3());
  const toTargetVec = useRef(new THREE.Vector3());
  const camTargetPos = useRef(new THREE.Vector3());
  const lookAtTarget = useRef(new THREE.Vector3());

  const canControl =
    gamePhase === 'playing' && !activePanel && !isQuickResumeOpen;

  // Release pointer lock when UI modal/menu opens
  useEffect(() => {
    if (!canControl && document.pointerLockElement === gl.domElement) {
      document.exitPointerLock();
    }
  }, [canControl, gl.domElement]);

  // Input & Pointer Lock Listeners
  useEffect(() => {
    const dom = gl.domElement;

    const onPointerLockChange = () => {
      setPointerLocked(document.pointerLockElement === dom);
    };

    const onMouseDown = (e) => {
      // Skip mouse pointer-lock / drag on touch devices
      if (window.matchMedia && !window.matchMedia('(pointer: fine)').matches) {
        return;
      }
      const state = useGameStore.getState();
      if (
        state.gamePhase !== 'playing' ||
        state.activePanel ||
        state.isQuickResumeOpen
      ) {
        return;
      }

      // Left-click when pointer locked and aiming at target -> interact (Warung Simulator feel!)
      if (document.pointerLockElement === dom) {
        if (e.button === 0 && state.nearbyTarget) {
          document.exitPointerLock();
          state.markDiscovered(state.nearbyTarget.id);
          state.setActivePanel(state.nearbyTarget);
        }
        return;
      }

      // Request pointer lock on canvas click, plus allow drag fallback
      if (e.button === 0) {
        draggingLookRef.current = true;
        lastMouseRef.current = { x: e.clientX, y: e.clientY };
        if (dom.requestPointerLock) {
          try {
            const res = dom.requestPointerLock();
            if (res && typeof res.catch === 'function') res.catch(() => {});
          } catch {
            // Fallback drag look remains active
          }
        }
      }
    };

    const onMouseUp = () => {
      draggingLookRef.current = false;
    };

    const onMouseMove = (e) => {
      const state = useGameStore.getState();
      if (
        state.gamePhase !== 'playing' ||
        state.activePanel ||
        state.isQuickResumeOpen
      ) {
        return;
      }

      let dx = 0;
      let dy = 0;
      if (document.pointerLockElement === dom) {
        dx = e.movementX || 0;
        dy = e.movementY || 0;
      } else if (draggingLookRef.current) {
        dx = e.clientX - lastMouseRef.current.x;
        dy = e.clientY - lastMouseRef.current.y;
        lastMouseRef.current = { x: e.clientX, y: e.clientY };
      } else {
        return;
      }

      const sensitivity = 0.0023;
      yawRef.current -= dx * sensitivity;
      pitchRef.current = Math.max(
        -1.2,
        Math.min(1.15, pitchRef.current - dy * sensitivity),
      );
    };

    const onWheel = (e) => {
      const state = useGameStore.getState();
      if (state.gamePhase !== 'playing' || state.activePanel) return;
      if (state.povMode === 'third-person') {
        thirdPersonDistRef.current = Math.max(
          3.2,
          Math.min(10.5, thirdPersonDistRef.current + e.deltaY * 0.004),
        );
      } else {
        fpFovRef.current = Math.max(
          48,
          Math.min(78, fpFovRef.current + e.deltaY * 0.015),
        );
      }
    };

    const onKeyDown = (e) => {
      const key = e.key.toLowerCase();
      keysRef.current[key] = true;

      const state = useGameStore.getState();
      if (state.gamePhase !== 'playing') return;

      if (key === 'v' && !state.activePanel && !state.isQuickResumeOpen) {
        togglePovMode();
        return;
      }

      if (key === 'e' && state.nearbyTarget && !state.activePanel && !state.isQuickResumeOpen) {
        e.preventDefault();
        if (document.pointerLockElement === dom) {
          document.exitPointerLock();
        }
        state.markDiscovered(state.nearbyTarget.id);
        state.setActivePanel(state.nearbyTarget);
      }
    };

    const onKeyUp = (e) => {
      keysRef.current[e.key.toLowerCase()] = false;
    };

    const onBlur = () => {
      keysRef.current = Object.create(null);
      draggingLookRef.current = false;
    };

    document.addEventListener('pointerlockchange', onPointerLockChange);
    dom.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mousemove', onMouseMove);
    dom.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);

    return () => {
      document.removeEventListener('pointerlockchange', onPointerLockChange);
      dom.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mousemove', onMouseMove);
      dom.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, [gl.domElement, setPointerLocked, togglePovMode]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);

    // Showcase orbit camera in Main Menu & Loading Screen
    if (gamePhase === 'menu' || gamePhase === 'loading') {
      menuAngleRef.current += dt * 0.14;
      const r = 27;
      camera.position.set(
        Math.sin(menuAngleRef.current) * r,
        11.5,
        Math.cos(menuAngleRef.current) * r,
      );
      camera.lookAt(0, 1.2, 0);
      return;
    }

    // Movement Input & Analog-Driven Camera Rotation
    let inputForward = 0;
    let inputRight = 0;
    let analogMagnitude = 0;

    if (canControl) {
      const k = keysRef.current;
      if (k['w'] || k['arrowup']) inputForward += 1;
      if (k['s'] || k['arrowdown']) inputForward -= 1;
      if (k['d'] || k['arrowright']) inputRight += 1;
      if (k['a'] || k['arrowleft']) inputRight -= 1;

      const mx = mobileInputState.moveX;
      const my = mobileInputState.moveY;
      analogMagnitude = Math.hypot(mx, my);
      if (analogMagnitude > 0.05) {
        // Rotate camera smoothly with analog horizontal axis instead of screen touch-swipe
        yawRef.current -= mx * 1.95 * dt;
        inputForward -= my;
        inputRight += mx * 0.45;
      }
    }

    const sprinting =
      canControl &&
      (Boolean(keysRef.current['shift']) ||
        mobileInputState.sprint ||
        analogMagnitude > 0.88);
    const moveSpeed = sprinting ? 8.4 : 5.2;

    // Camera horizontal forward & right vectors from yaw
    forwardVec.current.set(-Math.sin(yawRef.current), 0, -Math.cos(yawRef.current));
    rightVec.current.set(Math.cos(yawRef.current), 0, -Math.sin(yawRef.current));

    moveVec.current
      .set(0, 0, 0)
      .addScaledVector(forwardVec.current, inputForward)
      .addScaledVector(rightVec.current, inputRight);

    const isMoving = moveVec.current.lengthSq() > 0.002;
    isMovingRef.current = isMoving;

    if (isMoving) {
      moveVec.current.normalize();
      const stepX = moveVec.current.x * moveSpeed * dt;
      const stepZ = moveVec.current.z * moveSpeed * dt;

      if (!isBlocked(posRef.current.x + stepX, posRef.current.z)) {
        posRef.current.x += stepX;
      }
      if (!isBlocked(posRef.current.x, posRef.current.z + stepZ)) {
        posRef.current.z += stepZ;
      }

      // Smoothly rotate robot toward movement vector (for Third-Person mode)
      const targetRot = Math.atan2(moveVec.current.x, moveVec.current.z);
      let diff = targetRot - robotYawRef.current;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      robotYawRef.current += diff * Math.min(1, dt * 12);

      bobPhaseRef.current += dt * (sprinting ? 14 : 9.5);
    }

    // Jump & Gravity
    if (
      canControl &&
      groundedRef.current &&
      (keysRef.current[' '] || mobileInputState.jumpRequested)
    ) {
      velYRef.current = 6.4;
      groundedRef.current = false;
      mobileInputState.jumpRequested = false;
    }

    velYRef.current -= 18 * dt;
    posRef.current.y += velYRef.current * dt;
    const groundY = 0.08;
    if (posRef.current.y <= groundY) {
      posRef.current.y = groundY;
      velYRef.current = 0;
      groundedRef.current = true;
    }

    // Update Robot Mesh Transform
    if (robotRef.current) {
      robotRef.current.position.copy(posRef.current);
      robotRef.current.rotation.y = robotYawRef.current;
    }

    // Camera Positioning: First-Person POV (Warung Simulator) vs Third-Person Robot POV
    if (povMode === 'first-person') {
      const bobOffset = isMoving && groundedRef.current ? Math.sin(bobPhaseRef.current) * 0.045 : 0;
      camera.position.set(
        posRef.current.x,
        posRef.current.y + EYE_HEIGHT + bobOffset,
        posRef.current.z,
      );
      camera.rotation.order = 'YXZ';
      camera.rotation.y = yawRef.current;
      camera.rotation.x = pitchRef.current;
      camera.rotation.z = 0;

      const targetFov = sprinting && isMoving ? fpFovRef.current + 4 : fpFovRef.current;
      if (Math.abs(camera.fov - targetFov) > 0.1) {
        camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 10);
        camera.updateProjectionMatrix();
      }
    } else {
      // Smooth Third-Person Follow Camera (no OrbitControls)
      const dist = thirdPersonDistRef.current;
      const cosP = Math.cos(pitchRef.current * 0.65);
      const offsetX = Math.sin(yawRef.current) * dist * cosP;
      const offsetZ = Math.cos(yawRef.current) * dist * cosP;
      const offsetY = 2.1 - Math.sin(pitchRef.current * 0.75) * (dist * 0.55);

      camTargetPos.current.set(
        posRef.current.x + offsetX,
        Math.max(1.1, posRef.current.y + offsetY),
        posRef.current.z + offsetZ,
      );
      camera.position.lerp(camTargetPos.current, 1 - Math.exp(-10 * dt));
      lookAtTarget.current.set(
        posRef.current.x,
        posRef.current.y + 1.4,
        posRef.current.z,
      );
      camera.lookAt(lookAtTarget.current);
      if (Math.abs(camera.fov - 55) > 0.1) {
        camera.fov += (55 - camera.fov) * Math.min(1, dt * 8);
        camera.updateProjectionMatrix();
      }
    }

    // Current Zone Detection
    let closestZone = 'Island Plaza';
    let bestZoneDist = 6.2;
    for (let i = 0; i < ISLAND_ZONES.length; i++) {
      const z = ISLAND_ZONES[i];
      const d = Math.hypot(posRef.current.x - z.position[0], posRef.current.z - z.position[2]);
      if (d < bestZoneDist) {
        bestZoneDist = d;
        closestZone = z.name;
      }
    }
    if (useGameStore.getState().currentZone !== closestZone) {
      setCurrentZone(closestZone);
    }

    // Data-Driven Proximity + Crosshair Aim Detection
    camera.getWorldDirection(lookDirVec.current);
    let bestTarget = null;
    let bestScore = -Infinity;
    const minAimDot = povMode === 'first-person' ? 0.25 : -0.35;

    for (let i = 0; i < INTERACTABLES.length; i++) {
      const item = INTERACTABLES[i];
      const dx = item.position[0] - posRef.current.x;
      const dz = item.position[2] - posRef.current.z;
      const dist = Math.hypot(dx, dz);
      if (dist <= item.radius) {
        toTargetVec.current
          .set(
            item.position[0] - camera.position.x,
            item.position[1] - camera.position.y,
            item.position[2] - camera.position.z,
          )
          .normalize();
        const aimDot = lookDirVec.current.dot(toTargetVec.current);
        const score = aimDot * 2.0 - dist * 0.35;
        if (aimDot > minAimDot && score > bestScore) {
          bestScore = score;
          bestTarget = item;
        }
      }
    }

    const prevTarget = useGameStore.getState().nearbyTarget;
    if ((prevTarget?.id || null) !== (bestTarget?.id || null)) {
      setNearbyTarget(bestTarget);
    }
  });

  // Show robot mesh in Third-Person POV (or standing by Spawn Hub as friendly mascot in First-Person POV)
  return (
    <RobotCharacter
      ref={robotRef}
      position={[0, 0.08, 10.6]}
      isMovingRef={isMovingRef}
      visible={povMode === 'third-person' || gamePhase === 'menu' || gamePhase === 'loading'}
    />
  );
}
