"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { useIsCoarsePointer, usePrefersReducedMotion } from "@/lib/useReducedMotion";

/** Neutral studio reflections generated locally (no HDRI download). */
function StudioEnvironment() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    return () => {
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
}

function Sculpture({ pointer, lite, still }: { pointer: React.RefObject<{ x: number; y: number }>; lite: boolean; still: boolean }) {
  const group = useRef<THREE.Group>(null);
  const knot = useRef<THREE.Mesh>(null);
  const orbiters = useRef<THREE.Group>(null);

  const chrome = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#cfcfcf",
        metalness: 1,
        roughness: 0.16,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
      }),
    [],
  );
  const graphite = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color: "#151515", metalness: 0.7, roughness: 0.35, clearcoat: 0.6 }),
    [],
  );
  const line = useMemo(() => new THREE.MeshBasicMaterial({ color: "#5a5a5a" }), []);

  useFrame((state, delta) => {
    if (!group.current || still) return;
    const t = state.clock.elapsedTime;
    const p = pointer.current ?? { x: 0, y: 0 };
    // Subtle depth parallax toward the pointer
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, p.x * 0.35, 2.5, delta);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -p.y * 0.25, 2.5, delta);
    group.current.position.y = Math.sin(t * 0.6) * 0.08;
    if (knot.current) {
      knot.current.rotation.z += delta * 0.08;
      knot.current.rotation.y += delta * 0.12;
    }
    if (orbiters.current) orbiters.current.rotation.z -= delta * 0.05;
  });

  const seg = lite ? [140, 20] : [260, 40];

  return (
    <group ref={group}>
      <mesh ref={knot} material={chrome} rotation={[0.4, 0.2, 0]}>
        <torusKnotGeometry args={[0.95, 0.3, seg[0], seg[1], 2, 3]} />
      </mesh>
      <mesh material={graphite} position={[0.95, -0.85, 0.6]}>
        <sphereGeometry args={[0.36, lite ? 32 : 64, lite ? 32 : 64]} />
      </mesh>
      <group ref={orbiters} rotation={[1.2, 0.2, 0]}>
        <mesh material={line}>
          <torusGeometry args={[1.9, 0.006, 8, 160]} />
        </mesh>
        <mesh material={chrome} position={[1.9, 0, 0]}>
          <sphereGeometry args={[0.09, 32, 32]} />
        </mesh>
        <mesh material={chrome} position={[-1.34, 1.34, 0]}>
          <sphereGeometry args={[0.05, 24, 24]} />
        </mesh>
      </group>
      <mesh material={chrome} position={[-1.35, 1.05, -0.4]}>
        <icosahedronGeometry args={[0.16, 0]} />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [inView, setInView] = useState(true);
  const reduced = usePrefersReducedMotion();
  const coarse = useIsCoarsePointer();

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    if (wrap.current) io.observe(wrap.current);
    return () => {
      window.removeEventListener("pointermove", onMove);
      io.disconnect();
    };
  }, []);

  const still = reduced;

  return (
    <div ref={wrap} className="h-full w-full" aria-hidden>
      <Canvas
        dpr={coarse ? [1, 1.25] : [1, 1.75]}
        camera={{ position: [0, 0, 6], fov: 35 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={inView && !still ? "always" : "demand"}
        style={{ pointerEvents: "none" }}
      >
        <StudioEnvironment />
        <ambientLight intensity={0.15} />
        <directionalLight position={[3, 4, 5]} intensity={2.4} />
        <directionalLight position={[-4, -2, -3]} intensity={1.4} />
        <Sculpture pointer={pointer} lite={coarse} still={still} />
      </Canvas>
    </div>
  );
}
