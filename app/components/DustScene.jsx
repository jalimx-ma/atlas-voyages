"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

// Poussière dorée du désert : tout le mouvement est calculé sur le GPU (shader),
// le CPU ne met à jour que deux uniforms par image.
const vert = /* glsl */ `
  uniform float uTime; uniform vec2 uPointer; uniform float uPx;
  attribute vec4 aSeed; varying float vA;
  void main() {
    vec3 p = position;
    float t = uTime * (0.05 + aSeed.w * 0.08);
    p.x += sin(t * 2.0 + aSeed.x * 6.28) * 0.35;
    p.y = mod(p.y + t * 1.2 + 3.0, 6.0) - 3.0;
    p.z += cos(t * 1.6 + aSeed.y * 6.28) * 0.25;
    vec2 d = p.xy - uPointer * vec2(4.2, 2.4);
    float f = exp(-dot(d, d) * 0.9);
    p.xy += normalize(d + 1e-4) * f * 0.55;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (3.0 + aSeed.z * 6.0) * uPx * (5.0 / -mv.z);
    vA = (0.25 + aSeed.z * 0.6) * smoothstep(-3.0, -1.6, p.y) * (1.0 - smoothstep(1.6, 3.0, p.y));
  }`;
const frag = /* glsl */ `
  varying float vA;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d) * vA;
    gl_FragColor = vec4(vec3(1.0, 0.74, 0.22) * (0.8 + a), a);
  }`;

function Dust({ count }) {
  const mat = useRef();
  const gl = useThree((s) => s.gl);
  const [geo] = useState(() => new THREE.BufferGeometry());
  useMemo(() => {
    const pos = new Float32Array(count * 3);
    const seed = new Float32Array(count * 4);
    for (let i = 0; i < count; i++) {
      pos.set([(Math.random() - 0.5) * 12, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 4], i * 3);
      seed.set([Math.random(), Math.random(), Math.random(), Math.random()], i * 4);
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 4));
  }, [count, geo]);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uPointer: { value: new THREE.Vector2() }, uPx: { value: 1 } }), []);
  const target = useRef(new THREE.Vector2());
  useEffect(() => {
    const onMove = (e) => target.current.set((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1));
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  useFrame((_, dt) => {
    uniforms.uTime.value += Math.min(dt, 0.05);
    uniforms.uPointer.value.lerp(target.current, 1 - Math.pow(0.001, dt));
    uniforms.uPx.value = gl.getPixelRatio();
  });
  return (
    <points geometry={geo} frustumCulled={false}>
      <shaderMaterial ref={mat} vertexShader={vert} fragmentShader={frag} uniforms={uniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

export default function DustScene({ active }) {
  const [ready, setReady] = useState(false);
  const count = typeof window !== "undefined" && window.innerWidth < 700 ? 260 : 520;
  return (
    <Canvas
      className={`hero-canvas${ready ? " is-ready" : ""}`}
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5], fov: 50 }}
      gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
      onCreated={() => requestAnimationFrame(() => setReady(true))}
    >
      <Dust count={count} />
    </Canvas>
  );
}
