import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Group, Points, ShaderMaterial } from 'three';
import * as THREE from 'three';

function usePrefersReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(query.matches);

    const handleChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    query.addEventListener('change', handleChange);
    return () => query.removeEventListener('change', handleChange);
  }, []);

  return reducedMotion;
}

function FractalParticleField({ reducedMotion }: { reducedMotion: boolean }) {
  const pointsRef = useRef<Points>(null);
  const materialRef = useRef<ShaderMaterial>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();

  const particleCount = reducedMotion ? 180 : 460;

  const positions = useMemo(() => {
    const data = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i += 1) {
      const t = i / particleCount;
      const arm = (i % 7) * ((Math.PI * 2) / 7);
      const radius = Math.sqrt(t) * 8.8;
      const angle = t * Math.PI * 18 + arm;

      data[i * 3] = Math.cos(angle) * radius + Math.sin(t * 44) * 0.25;
      data[i * 3 + 1] = Math.sin(angle) * radius * 0.62 + Math.cos(t * 31) * 0.3;
      data[i * 3 + 2] = Math.sin(t * Math.PI * 12) * 1.8 - 2.4;
    }

    return data;
  }, [particleCount]);

  useEffect(() => {
    const handlePointer = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('pointermove', handlePointer, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointer);
  }, []);

  useFrame(({ clock }) => {
    if (!pointsRef.current || !materialRef.current || reducedMotion) return;

    const elapsed = clock.getElapsedTime();

    // The background animation is intentionally centralized here: particles rotate slowly,
    // shader time drives a faint shimmer, and pointer input nudges the field without
    // moving layout or distracting from readable content.
    pointsRef.current.rotation.z = elapsed * 0.025;
    pointsRef.current.rotation.x = Math.sin(elapsed * 0.08) * 0.08 + pointer.current.y * 0.045;
    pointsRef.current.rotation.y = pointer.current.x * 0.075;
    materialRef.current.uniforms.uTime.value = elapsed;
  });

  return (
    <group position={[1.1, -0.25, -0.6]} scale={Math.min(viewport.width / 9, 1.55)}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <shaderMaterial
          ref={materialRef}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          uniforms={{
            uTime: { value: 0 },
            uColorA: { value: new THREE.Color('#71f7d4') },
            uColorB: { value: new THREE.Color('#72bbff') },
            uColorC: { value: new THREE.Color('#a98bff') },
            uColorD: { value: new THREE.Color('#ff86ad') },
          }}
          vertexShader={`
            uniform float uTime;
            varying float vDepth;
            varying float vHue;

            void main() {
              vec3 p = position;
              float wave = sin((p.x * 0.55) + (p.y * 0.32) + uTime * 0.65) * 0.16;
              p.z += wave;
              vDepth = smoothstep(-4.0, 2.0, p.z);
              vHue = 0.5 + 0.5 * sin((position.x * 0.42) + (position.y * 0.36));
              vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
              gl_PointSize = 3.1 * (1.0 / -mvPosition.z);
              gl_Position = projectionMatrix * mvPosition;
            }
          `}
          fragmentShader={`
            uniform vec3 uColorA;
            uniform vec3 uColorB;
            uniform vec3 uColorC;
            uniform vec3 uColorD;
            varying float vDepth;
            varying float vHue;

            void main() {
              vec2 uv = gl_PointCoord - 0.5;
              float d = length(uv);
              float alpha = smoothstep(0.5, 0.04, d) * 0.82;
              vec3 cool = mix(uColorA, uColorB, vDepth);
              vec3 warm = mix(uColorC, uColorD, vDepth);
              vec3 color = mix(cool, warm, smoothstep(0.2, 0.95, vHue));
              gl_FragColor = vec4(color, alpha);
            }
          `}
        />
      </points>
    </group>
  );
}

function ChromaticFlowPlane({ reducedMotion }: { reducedMotion: boolean }) {
  const materialRef = useRef<ShaderMaterial>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointer = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('pointermove', handlePointer, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointer);
  }, []);

  useFrame(({ clock }) => {
    if (!materialRef.current || !meshRef.current || reducedMotion) return;

    const elapsed = clock.getElapsedTime();

    // This plane is the atmospheric core of the page: a low-frequency shader wash
    // that slowly changes color and follows the pointer by a few pixels in 3D space.
    materialRef.current.uniforms.uTime.value = elapsed;
    materialRef.current.uniforms.uPointer.value.set(pointer.current.x, pointer.current.y);
    meshRef.current.rotation.z = Math.sin(elapsed * 0.04) * 0.035;
    meshRef.current.position.x = pointer.current.x * 0.16;
    meshRef.current.position.y = -0.15 - pointer.current.y * 0.1;
  });

  return (
    <mesh ref={meshRef} position={[0.35, -0.15, -3.7]} scale={[1.18, 1.18, 1]}>
      <planeGeometry args={[18, 11, 64, 40]} />
      <shaderMaterial
        ref={materialRef}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        uniforms={{
          uTime: { value: 0 },
          uPointer: { value: new THREE.Vector2(0, 0) },
          uCyan: { value: new THREE.Color('#79f5d4') },
          uBlue: { value: new THREE.Color('#67b7ff') },
          uViolet: { value: new THREE.Color('#9d87ff') },
          uRose: { value: new THREE.Color('#ff7fa8') },
          uAmber: { value: new THREE.Color('#ffd37a') },
        }}
        vertexShader={`
          uniform float uTime;
          varying vec2 vUv;
          varying float vWave;

          void main() {
            vUv = uv;
            vec3 p = position;
            float waveA = sin((p.x * 0.85) + (uTime * 0.22));
            float waveB = cos((p.y * 1.2) - (uTime * 0.18));
            p.z += (waveA + waveB) * 0.06;
            vWave = 0.5 + 0.5 * sin((p.x * 0.6) + (p.y * 0.8) + uTime * 0.16);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
          }
        `}
        fragmentShader={`
          uniform float uTime;
          uniform vec2 uPointer;
          uniform vec3 uCyan;
          uniform vec3 uBlue;
          uniform vec3 uViolet;
          uniform vec3 uRose;
          uniform vec3 uAmber;
          varying vec2 vUv;
          varying float vWave;

          void main() {
            vec2 uv = vUv;
            float leftGlow = smoothstep(0.82, 0.08, distance(uv, vec2(0.18 + uPointer.x * 0.04, 0.68)));
            float rightGlow = smoothstep(0.76, 0.05, distance(uv, vec2(0.78, 0.42 + uPointer.y * 0.04)));
            float warmGlow = smoothstep(0.72, 0.05, distance(uv, vec2(0.48, 0.16)));
            float ribbon = 0.5 + 0.5 * sin((uv.x * 7.0) + (uv.y * 4.0) + uTime * 0.28);

            vec3 color = mix(uCyan, uBlue, uv.x);
            color = mix(color, uViolet, rightGlow * 0.78);
            color = mix(color, uRose, ribbon * 0.32);
            color = mix(color, uAmber, warmGlow * 0.38);

            float alpha = (leftGlow * 0.2) + (rightGlow * 0.24) + (warmGlow * 0.12) + (vWave * 0.06);
            gl_FragColor = vec4(color, alpha);
          }
        `}
      />
    </mesh>
  );
}

function ProceduralLineField({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();

  const gridPositions = useMemo(() => {
    const lines: number[] = [];
    const width = 8.2;
    const height = 4.6;
    const columns = 14;
    const rows = 8;

    for (let i = 0; i <= columns; i += 1) {
      const x = -width / 2 + (width * i) / columns;
      lines.push(x, -height / 2, 0, x, height / 2, 0);
    }

    for (let i = 0; i <= rows; i += 1) {
      const y = -height / 2 + (height * i) / rows;
      lines.push(-width / 2, y, 0, width / 2, y, 0);
    }

    return new Float32Array(lines);
  }, []);

  const polygonPositions = useMemo(
    () => [
      new Float32Array([-2.4, 0.7, 0.02, -0.9, 1.55, 0.02, 1.1, 0.78, 0.02, 2.15, -0.08, 0.02, 1.3, -1.1, 0.02, -1.35, -0.85, 0.02]),
      new Float32Array([-3.1, -0.2, 0.04, -1.55, 1.0, 0.04, 0.35, 1.0, 0.04, 2.8, -0.55, 0.04, 1.05, -1.55, 0.04, -1.8, -1.35, 0.04]),
      new Float32Array([-1.8, 1.55, 0.06, -0.15, 0.72, 0.06, 1.55, 1.42, 0.06, 2.35, 0.0, 0.06, 0.18, -1.15, 0.06, -2.45, -0.15, 0.06]),
    ],
    [],
  );

  useEffect(() => {
    const handlePointer = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('pointermove', handlePointer, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointer);
  }, []);

  useFrame(({ clock }) => {
    if (!groupRef.current || reducedMotion) return;

    const elapsed = clock.getElapsedTime();
    groupRef.current.rotation.z = Math.sin(elapsed * 0.055) * 0.055;
    groupRef.current.rotation.x = -0.08 + pointer.current.y * 0.028;
    groupRef.current.rotation.y = pointer.current.x * 0.04;
    groupRef.current.position.x = 1.35 + Math.sin(elapsed * 0.07) * 0.18;
    groupRef.current.position.y = 0.1 + Math.cos(elapsed * 0.06) * 0.12;
  });

  return (
    <group
      ref={groupRef}
      position={[1.35, 0.1, -2.2]}
      scale={Math.min(viewport.width / 9, 1.45)}
    >
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[gridPositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#9d87ff" transparent opacity={0.12} />
      </lineSegments>

      <lineSegments position={[0, 0, 0.08]}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[new Float32Array([-4.1, -2.3, 0, 4.1, -2.3, 0, 4.1, -2.3, 0, 4.1, 2.3, 0, 4.1, 2.3, 0, -4.1, 2.3, 0, -4.1, 2.3, 0, -4.1, -2.3, 0]), 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#79f5d4" transparent opacity={0.22} />
      </lineSegments>

      {polygonPositions.map((positions, index) => (
        <lineLoop key={index} position={[0.2 * index, -0.12 * index, 0.18 + index * 0.05]}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          </bufferGeometry>
          <lineBasicMaterial
            color={index === 0 ? '#79f5d4' : index === 1 ? '#ff7fa8' : '#ffd37a'}
            transparent
            opacity={index === 0 ? 0.34 : 0.22}
          />
        </lineLoop>
      ))}
    </group>
  );
}

export default function AmbientBackground() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div className="ambient-background" aria-hidden="true">
      <div className="static-aurora" />
      <Canvas
        camera={{ position: [0, 0, 9], fov: 48 }}
        dpr={[1, 1.65]}
        gl={{ antialias: false, powerPreference: 'high-performance' }}
      >
        <ChromaticFlowPlane reducedMotion={reducedMotion} />
        <ProceduralLineField reducedMotion={reducedMotion} />
        <FractalParticleField reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
