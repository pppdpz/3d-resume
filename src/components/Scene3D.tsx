import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Float,
  Grid,
  Lightformer,
  Sparkles,
} from '@react-three/drei';
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import { FOCUS_POINTS } from '../data/focusPoints';

interface Scene3DProps {
  scrollProgressRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}

/**
 * Interpolates camera position & lookAt target across FOCUS_POINTS
 * directly from scrollProgress (0 -> 1), mirroring sen-3d-resume's
 * "scroll is camera movement" paradigm.
 */
function ScrollCameraRig({
  scrollProgressRef,
  mouseRef,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const { camera } = useThree();
  const currentPos = useRef(new THREE.Vector3(...FOCUS_POINTS[0].cameraPos));
  const currentLookAt = useRef(new THREE.Vector3(...FOCUS_POINTS[0].targetPos));
  const desiredPos = useMemo(() => new THREE.Vector3(), []);
  const desiredLookAt = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    const t = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);

    // Locate surrounding focus points
    let prev = FOCUS_POINTS[0];
    let next = FOCUS_POINTS[FOCUS_POINTS.length - 1];
    for (let i = 0; i < FOCUS_POINTS.length - 1; i++) {
      if (t >= FOCUS_POINTS[i].progress && t <= FOCUS_POINTS[i + 1].progress) {
        prev = FOCUS_POINTS[i];
        next = FOCUS_POINTS[i + 1];
        break;
      }
    }

    const span = Math.max(next.progress - prev.progress, 0.0001);
    const localT = THREE.MathUtils.clamp((t - prev.progress) / span, 0, 1);
    // Smoothstep easing between stops
    const eased = localT * localT * (3 - 2 * localT);

    desiredPos.set(
      THREE.MathUtils.lerp(prev.cameraPos[0], next.cameraPos[0], eased) +
        mouseRef.current.x * 0.22,
      THREE.MathUtils.lerp(prev.cameraPos[1], next.cameraPos[1], eased) +
        mouseRef.current.y * 0.14,
      THREE.MathUtils.lerp(prev.cameraPos[2], next.cameraPos[2], eased)
    );

    desiredLookAt.set(
      THREE.MathUtils.lerp(prev.targetPos[0], next.targetPos[0], eased),
      THREE.MathUtils.lerp(prev.targetPos[1], next.targetPos[1], eased),
      THREE.MathUtils.lerp(prev.targetPos[2], next.targetPos[2], eased)
    );

    const smooth = Math.min(1, delta * 4.5);
    currentPos.current.lerp(desiredPos, smooth);
    currentLookAt.current.lerp(desiredLookAt, smooth);

    camera.position.copy(currentPos.current);
    camera.lookAt(currentLookAt.current);
  });

  return null;
}

/**
 * Articulated Embodied AI / Humanoid Robotics bust + 6-DoF manipulator arms +
 * cursor-tracking optical visor + floating orbital maintenance CubeSat.
 */
function EmbodiedRobotHero({
  scrollProgressRef,
  mouseRef,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const headRef = useRef<THREE.Group>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);
  const rightShoulderRef = useRef<THREE.Group>(null);
  const rightElbowRef = useRef<THREE.Group>(null);
  const leftShoulderRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const coreLightRef = useRef<THREE.Mesh>(null);

  // Shared materials
  const materials = useMemo(() => {
    return {
      ceramicWhite: new THREE.MeshStandardMaterial({
        color: '#dbe6f5',
        metalness: 0.25,
        roughness: 0.24,
      }),
      titaniumDark: new THREE.MeshStandardMaterial({
        color: '#1b2638',
        metalness: 0.78,
        roughness: 0.3,
      }),
      carbonFrame: new THREE.MeshStandardMaterial({
        color: '#0e1522',
        metalness: 0.65,
        roughness: 0.45,
      }),
      servoCopper: new THREE.MeshStandardMaterial({
        color: '#d98a36',
        metalness: 0.85,
        roughness: 0.22,
      }),
      visorGlass: new THREE.MeshPhysicalMaterial({
        color: '#050a14',
        metalness: 0.2,
        roughness: 0.08,
        clearcoat: 1,
        clearcoatRoughness: 0.06,
      }),
      cyanGlow: new THREE.MeshStandardMaterial({
        color: '#38bdf8',
        emissive: '#38bdf8',
        emissiveIntensity: 2.2,
        toneMapped: false,
      }),
      indigoGlow: new THREE.MeshStandardMaterial({
        color: '#818cf8',
        emissive: '#6366f1',
        emissiveIntensity: 1.8,
        toneMapped: false,
      }),
      solarGold: new THREE.MeshStandardMaterial({
        color: '#eab308',
        metalness: 0.9,
        roughness: 0.25,
      }),
    };
  }, []);

  useFrame((state, delta) => {
    const elapsed = state.clock.getElapsedTime();
    const scrollT = scrollProgressRef.current;

    // 1. Cursor-tracking head & optical sensors (inspired by sen-3d-resume eye-tracking)
    if (headRef.current) {
      const targetYaw = THREE.MathUtils.clamp(mouseRef.current.x * 0.45, -0.55, 0.55);
      const targetPitch = THREE.MathUtils.clamp(-mouseRef.current.y * 0.28, -0.3, 0.3);
      headRef.current.rotation.y = THREE.MathUtils.lerp(
        headRef.current.rotation.y,
        targetYaw,
        Math.min(1, delta * 6)
      );
      headRef.current.rotation.x = THREE.MathUtils.lerp(
        headRef.current.rotation.x,
        targetPitch,
        Math.min(1, delta * 6)
      );
    }

    // Subtle optical pupil shift inside visor
    const eyeShiftX = mouseRef.current.x * 0.035;
    const eyeShiftY = mouseRef.current.y * 0.02;
    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.position.x = -0.14 + eyeShiftX;
      leftEyeRef.current.position.y = 0.02 + eyeShiftY;
      rightEyeRef.current.position.x = 0.14 + eyeShiftX;
      rightEyeRef.current.position.y = 0.02 + eyeShiftY;
    }

    // 2. Scroll-reactive manipulator arm kinematics
    if (rightShoulderRef.current && rightElbowRef.current) {
      const reachFactor = Math.sin(scrollT * Math.PI);
      rightShoulderRef.current.rotation.x = THREE.MathUtils.lerp(
        rightShoulderRef.current.rotation.x,
        -0.35 - reachFactor * 0.55 + Math.sin(elapsed * 1.1) * 0.05,
        Math.min(1, delta * 4)
      );
      rightShoulderRef.current.rotation.z = THREE.MathUtils.lerp(
        rightShoulderRef.current.rotation.z,
        -0.18 - reachFactor * 0.12,
        Math.min(1, delta * 4)
      );
      rightElbowRef.current.rotation.x = THREE.MathUtils.lerp(
        rightElbowRef.current.rotation.x,
        -0.75 - reachFactor * 0.35 + Math.cos(elapsed * 1.1) * 0.06,
        Math.min(1, delta * 4)
      );
    }

    if (leftShoulderRef.current) {
      leftShoulderRef.current.rotation.x =
        -0.18 + Math.sin(elapsed * 0.9 + 1.2) * 0.07 + scrollT * 0.25;
      leftShoulderRef.current.rotation.z = 0.16 + Math.cos(elapsed * 0.8) * 0.04;
    }

    // 3. Telemetry orbital rings rotation
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = elapsed * 0.18 + scrollT * Math.PI * 0.7;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = -elapsed * 0.28 - scrollT * Math.PI * 0.5;
    }

    // 4. Breathing VLA core pulse
    if (coreLightRef.current) {
      const pulse = 1.6 + Math.sin(elapsed * 2.4) * 0.5;
      (coreLightRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity = pulse;
    }
  });

  return (
    <group position={[0, -0.3, 0]}>
      {/* Telemetry Pedestal */}
      <group position={[0, 0, 0]}>
        <mesh position={[0, 0.08, 0]} material={materials.titaniumDark} receiveShadow>
          <cylinderGeometry args={[1.55, 1.75, 0.16, 8]} />
        </mesh>
        <mesh position={[0, 0.17, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.38, 1.44, 64]} />
          <primitive object={materials.cyanGlow} attach="material" />
        </mesh>
        <mesh position={[0, 0.22, 0]} material={materials.carbonFrame}>
          <cylinderGeometry args={[0.92, 1.12, 0.14, 32]} />
        </mesh>
      </group>

      {/* Main Humanoid Spine & Pelvis */}
      <mesh position={[0, 0.62, 0]} material={materials.carbonFrame} castShadow>
        <cylinderGeometry args={[0.24, 0.34, 0.72, 16]} />
      </mesh>
      {/* Hydraulic Spine Rings */}
      {[0.44, 0.62, 0.8].map((y, idx) => (
        <mesh key={idx} position={[0, y, 0]} material={materials.servoCopper}>
          <torusGeometry args={[0.28 - idx * 0.015, 0.024, 12, 32]} />
        </mesh>
      ))}

      {/* Sculpted Chest / Torso Assembly */}
      <group position={[0, 1.24, 0]}>
        {/* Inner Chassis */}
        <mesh material={materials.titaniumDark} castShadow>
          <boxGeometry args={[0.96, 0.74, 0.52]} />
        </mesh>
        {/* Front Ceramic Armor Plate */}
        <mesh position={[0, 0.04, 0.25]} material={materials.ceramicWhite} castShadow>
          <boxGeometry args={[0.84, 0.58, 0.12]} />
        </mesh>
        {/* Shoulder Pauldrons */}
        <mesh position={[-0.64, 0.22, 0]} material={materials.ceramicWhite} castShadow>
          <boxGeometry args={[0.36, 0.28, 0.44]} />
        </mesh>
        <mesh position={[0.64, 0.22, 0]} material={materials.ceramicWhite} castShadow>
          <boxGeometry args={[0.36, 0.28, 0.44]} />
        </mesh>
        {/* VLA Latent Core Reactor */}
        <mesh position={[0, 0.06, 0.32]} material={materials.titaniumDark}>
          <cylinderGeometry args={[0.16, 0.16, 0.04, 24]} />
        </mesh>
        <mesh
          ref={coreLightRef}
          position={[0, 0.06, 0.345]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <torusGeometry args={[0.1, 0.022, 16, 32]} />
          <primitive object={materials.cyanGlow} attach="material" />
        </mesh>
        <mesh position={[0, 0.06, 0.34]} material={materials.indigoGlow}>
          <sphereGeometry args={[0.045, 16, 16]} />
        </mesh>
      </group>

      {/* Articulated Neck + Cursor-Tracking Head Unit */}
      <group position={[0, 1.72, 0]}>
        <mesh position={[0, -0.04, 0]} material={materials.carbonFrame}>
          <cylinderGeometry args={[0.14, 0.18, 0.22, 16]} />
        </mesh>
        <group ref={headRef} position={[0, 0.22, 0]}>
          {/* Helmet Shell */}
          <mesh material={materials.ceramicWhite} castShadow>
            <boxGeometry args={[0.64, 0.46, 0.56]} />
          </mesh>
          {/* Side Ear Actuators */}
          <mesh
            position={[-0.35, 0, 0]}
            rotation={[0, 0, Math.PI / 2]}
            material={materials.servoCopper}
          >
            <cylinderGeometry args={[0.11, 0.11, 0.08, 20]} />
          </mesh>
          <mesh
            position={[0.35, 0, 0]}
            rotation={[0, 0, Math.PI / 2]}
            material={materials.servoCopper}
          >
            <cylinderGeometry args={[0.11, 0.11, 0.08, 20]} />
          </mesh>
          {/* Top LiDAR / Telemetry Crest */}
          <mesh position={[0, 0.27, -0.02]} material={materials.titaniumDark}>
            <boxGeometry args={[0.2, 0.1, 0.36]} />
          </mesh>
          <mesh position={[0, 0.29, 0.16]} material={materials.cyanGlow}>
            <boxGeometry args={[0.12, 0.03, 0.03]} />
          </mesh>
          {/* Curved Obsidian Optical Visor */}
          <mesh position={[0, 0.01, 0.27]} material={materials.visorGlass}>
            <boxGeometry args={[0.56, 0.28, 0.06]} />
          </mesh>
          {/* Twin Optical Sensors (Track Cursor) */}
          <mesh ref={leftEyeRef} position={[-0.14, 0.02, 0.305]} material={materials.cyanGlow}>
            <boxGeometry args={[0.11, 0.055, 0.02]} />
          </mesh>
          <mesh ref={rightEyeRef} position={[0.14, 0.02, 0.305]} material={materials.cyanGlow}>
            <boxGeometry args={[0.11, 0.055, 0.02]} />
          </mesh>
        </group>
      </group>

      {/* Right 6-DoF Manipulator Arm (Interactive with Scroll) */}
      <group ref={rightShoulderRef} position={[0.84, 1.42, 0]}>
        <mesh material={materials.servoCopper}>
          <sphereGeometry args={[0.14, 20, 20]} />
        </mesh>
        <mesh position={[0.04, -0.34, 0]} material={materials.titaniumDark} castShadow>
          <cylinderGeometry args={[0.095, 0.085, 0.62, 16]} />
        </mesh>
        <group ref={rightElbowRef} position={[0.04, -0.68, 0]}>
          <mesh material={materials.servoCopper}>
            <sphereGeometry args={[0.11, 16, 16]} />
          </mesh>
          <mesh position={[0, -0.32, 0.08]} rotation={[0.25, 0, 0]} material={materials.ceramicWhite} castShadow>
            <cylinderGeometry args={[0.075, 0.065, 0.56, 16]} />
          </mesh>
          {/* Parallel Robotic Gripper */}
          <group position={[0, -0.64, 0.16]} rotation={[0.25, 0, 0]}>
            <mesh material={materials.titaniumDark}>
              <boxGeometry args={[0.16, 0.08, 0.12]} />
            </mesh>
            <mesh position={[-0.065, -0.1, 0.02]} material={materials.cyanGlow}>
              <boxGeometry args={[0.024, 0.16, 0.04]} />
            </mesh>
            <mesh position={[0.065, -0.1, 0.02]} material={materials.cyanGlow}>
              <boxGeometry args={[0.024, 0.16, 0.04]} />
            </mesh>
          </group>
        </group>
      </group>

      {/* Left 6-DoF Manipulator Arm */}
      <group ref={leftShoulderRef} position={[-0.84, 1.42, 0]}>
        <mesh material={materials.servoCopper}>
          <sphereGeometry args={[0.14, 20, 20]} />
        </mesh>
        <mesh position={[-0.04, -0.34, 0]} material={materials.titaniumDark} castShadow>
          <cylinderGeometry args={[0.095, 0.085, 0.62, 16]} />
        </mesh>
        <group position={[-0.04, -0.68, 0]} rotation={[-0.55, 0, 0.15]}>
          <mesh material={materials.servoCopper}>
            <sphereGeometry args={[0.11, 16, 16]} />
          </mesh>
          <mesh position={[0, -0.3, 0]} material={materials.ceramicWhite} castShadow>
            <cylinderGeometry args={[0.075, 0.065, 0.54, 16]} />
          </mesh>
          <mesh position={[0, -0.6, 0]} material={materials.titaniumDark}>
            <boxGeometry args={[0.14, 0.09, 0.11]} />
          </mesh>
        </group>
      </group>

      {/* Floating Orbital Maintenance CubeSat (Nod to Space Maintenance VLA Project) */}
      <Float speed={2.2} rotationIntensity={0.6} floatIntensity={0.45}>
        <group position={[1.55, 1.35, 0.75]} rotation={[0.3, -0.5, 0.15]}>
          <mesh material={materials.solarGold} castShadow>
            <boxGeometry args={[0.28, 0.28, 0.28]} />
          </mesh>
          {/* Solar Wing Left & Right */}
          <mesh position={[-0.36, 0, 0]} material={materials.titaniumDark}>
            <boxGeometry args={[0.36, 0.16, 0.02]} />
          </mesh>
          <mesh position={[0.36, 0, 0]} material={materials.titaniumDark}>
            <boxGeometry args={[0.36, 0.16, 0.02]} />
          </mesh>
          {/* Docking Beacon */}
          <mesh position={[0, 0, 0.16]} material={materials.cyanGlow}>
            <sphereGeometry args={[0.035, 12, 12]} />
          </mesh>
        </group>
      </Float>

      {/* Holographic Orbital Telemetry Rings */}
      <mesh
        ref={outerRingRef}
        position={[0, 1.25, 0]}
        rotation={[Math.PI / 2.4, 0.25, 0]}
      >
        <torusGeometry args={[2.15, 0.012, 12, 96]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={1.2}
          transparent
          opacity={0.45}
          toneMapped={false}
        />
      </mesh>
      <mesh
        ref={innerRingRef}
        position={[0, 1.25, 0]}
        rotation={[Math.PI / 1.85, -0.35, 0]}
      >
        <torusGeometry args={[1.75, 0.008, 12, 80]} />
        <meshStandardMaterial
          color="#818cf8"
          emissive="#818cf8"
          emissiveIntensity={1.1}
          transparent
          opacity={0.35}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

export const Scene3D: React.FC<Scene3DProps> = ({ scrollProgressRef, mouseRef }) => {
  return (
    <div className="scene-canvas-wrapper" aria-hidden="true">
      <Canvas
        shadows
        dpr={[1, 1.75]}
        camera={{ fov: 38, near: 0.1, far: 80, position: FOCUS_POINTS[0].cameraPos }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#060b14']} />
        <fog attach="fog" args={['#060b14', 8, 22]} />

        {/* Procedural Studio Lighting Environment (zero external HDR dependency) */}
        <Environment resolution={256}>
          <group rotation={[-Math.PI / 3, 0, 1]}>
            <Lightformer
              form="rect"
              intensity={2.4}
              position={[4, 5, 4]}
              scale={[6, 3, 1]}
              color="#e0f2fe"
            />
            <Lightformer
              form="ring"
              intensity={1.6}
              position={[-5, 3, -3]}
              scale={5}
              color="#38bdf8"
            />
            <Lightformer
              form="rect"
              intensity={1.2}
              position={[0, -3, 5]}
              scale={[8, 2, 1]}
              color="#f59e0b"
            />
          </group>
        </Environment>

        <ambientLight intensity={0.35} />
        <directionalLight
          position={[4, 6, 5]}
          intensity={1.6}
          color="#e2f1ff"
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <pointLight position={[-3.5, 2.5, -2.5]} intensity={3.2} color="#38bdf8" />
        <pointLight position={[3.2, 1.2, 2.2]} intensity={1.8} color="#f59e0b" />

        <ScrollCameraRig scrollProgressRef={scrollProgressRef} mouseRef={mouseRef} />
        <EmbodiedRobotHero scrollProgressRef={scrollProgressRef} mouseRef={mouseRef} />

        {/* Subtle Robotics Lab Floor Grid & Contact Shadows */}
        <Grid
          position={[0, -0.32, 0]}
          args={[24, 24]}
          cellSize={0.6}
          cellThickness={0.5}
          cellColor="#132238"
          sectionSize={3}
          sectionThickness={1}
          sectionColor="#1e3a5f"
          fadeDistance={14}
          fadeStrength={1.5}
        />
        <ContactShadows
          position={[0, -0.31, 0]}
          opacity={0.55}
          scale={10}
          blur={2.2}
          far={4}
        />

        {/* Ambient Spatial Data Particles */}
        <Sparkles
          count={75}
          scale={[10, 6, 10]}
          size={1.8}
          speed={0.3}
          opacity={0.45}
          color="#7dd3fc"
        />

        <EffectComposer multisampling={0}>
          <Bloom
            intensity={0.65}
            luminanceThreshold={0.95}
            luminanceSmoothing={0.35}
            mipmapBlur
          />
          <Vignette eskil={false} offset={0.22} darkness={0.65} />
        </EffectComposer>
      </Canvas>
    </div>
  );
};
