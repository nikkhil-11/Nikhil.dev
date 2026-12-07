'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

import { useReducedMotion } from '@/hooks/useReducedMotion';
import { lerp } from '@/lib/utils';

const ACCENT = '#B8FF45';
const VIOLET = '#7865FF';

function Icosphere({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const target = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();

  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1, 2), []);
  const wireframe = useMemo(() => new THREE.WireframeGeometry(geometry), [geometry]);

  /**
   * Orbiting dust on a Fibonacci sphere. Deterministic on purpose: the golden
   * angle spreads points more evenly than Math.random, and keeping render pure
   * means the geometry survives a re-render unchanged.
   */
  const dust = useMemo(() => {
    const count = 180;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i += 1) {
      const y = 1 - (i / (count - 1)) * 2;
      const ring = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      // Vary the orbit radius with a smooth function rather than noise.
      const r = 1.32 + 0.46 * (0.5 + 0.5 * Math.sin(i * 1.7));
      positions[i * 3] = Math.cos(theta) * ring * r;
      positions[i * 3 + 1] = y * r;
      positions[i * 3 + 2] = Math.sin(theta) * ring * r;
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return g;
  }, []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;

    const { x, y } = state.pointer;
    target.current.x = y * 0.42;
    target.current.y = x * 0.6;

    if (!reduced) {
      g.rotation.y += delta * 0.21;
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 0.65) * 0.022;
      g.scale.setScalar(pulse * Math.min(viewport.width, viewport.height) * 0.3);
    } else {
      g.scale.setScalar(Math.min(viewport.width, viewport.height) * 0.3);
    }

    g.rotation.x = lerp(g.rotation.x, target.current.x, 0.055);
    g.rotation.y = lerp(g.rotation.y, g.rotation.y + target.current.y * 0.0012, 0.055);
  });

  return (
    <group ref={group}>
      <lineSegments geometry={wireframe}>
        <lineBasicMaterial
          color={ACCENT}
          transparent
          opacity={0.42}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>

      <points geometry={geometry}>
        <pointsMaterial
          color="#F5F5F7"
          size={0.028}
          sizeAttenuation
          transparent
          opacity={0.85}
          depthWrite={false}
        />
      </points>

      <points geometry={dust}>
        <pointsMaterial
          color={VIOLET}
          size={0.02}
          sizeAttenuation
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Inner bloom — a back-facing sphere reads as volume without a post pass. */}
      <mesh scale={0.96}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial
          color={VIOLET}
          transparent
          opacity={0.14}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

/**
 * The hero's dimensional object. Imported dynamically with ssr:false from Hero,
 * so three.js never lands in the server bundle or the first-paint path.
 */
export default function OrbScene() {
  const reduced = useReducedMotion();

  return (
    <Canvas
      dpr={[1, 2]}
      frameloop={reduced ? 'demand' : 'always'}
      camera={{ position: [0, 0, 3.4], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <Icosphere reduced={reduced} />
    </Canvas>
  );
}
