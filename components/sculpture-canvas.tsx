"use client";

import { Environment, Lightformer, MeshTransmissionMaterial, PerformanceMonitor } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Bloom, ChromaticAberration, DepthOfField, EffectComposer, Noise } from "@react-three/postprocessing";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { stage } from "@/lib/stage";

const vertexShader = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vView;
  varying float vNoise;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.13));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float n000 = hash(i);
    float n100 = hash(i + vec3(1.0, 0.0, 0.0));
    float n010 = hash(i + vec3(0.0, 1.0, 0.0));
    float n110 = hash(i + vec3(1.0, 1.0, 0.0));
    float n001 = hash(i + vec3(0.0, 0.0, 1.0));
    float n101 = hash(i + vec3(1.0, 0.0, 1.0));
    float n011 = hash(i + vec3(0.0, 1.0, 1.0));
    float n111 = hash(i + vec3(1.0, 1.0, 1.0));
    float nx00 = mix(n000, n100, f.x);
    float nx10 = mix(n010, n110, f.x);
    float nx01 = mix(n001, n101, f.x);
    float nx11 = mix(n011, n111, f.x);
    return mix(mix(nx00, nx10, f.y), mix(nx01, nx11, f.y), f.z);
  }

  void main() {
    float n = noise(position * 1.45 + vec3(uTime * 0.18));
    vNoise = n;
    vec3 displaced = position + normal * (n - 0.5) * 0.42;
    vec4 viewPosition = modelViewMatrix * vec4(displaced, 1.0);
    vView = -viewPosition.xyz;
    vNormal = normalize(mat3(modelViewMatrix) * normal);
    gl_Position = projectionMatrix * viewPosition;
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;
  varying float vNoise;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vView);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.1);
    vec3 ink = vec3(0.07, 0.05, 0.045);
    vec3 ember = vec3(1.0, 0.22, 0.1);
    vec3 ice = vec3(0.72, 0.8, 1.0);
    vec3 color = mix(ink, ice, fresnel);
    color = mix(color, ember, smoothstep(0.35, 0.95, fresnel) * 0.85);
    color += ember * vNoise * 0.18;
    gl_FragColor = vec4(color, 1.0);
  }
`;

function Sculpture({ mobile }: { mobile: boolean }) {
  const group = useRef<THREE.Group>(null);
  const glass = useRef<{ time?: number }>(null);
  const core = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  useFrame((state, delta) => {
    const progress = stage.progress;
    const object = group.current;
    if (!object) return;
    if (core.current) core.current.uniforms.uTime.value += delta;
    if (glass.current && typeof glass.current.time === "number") {
      glass.current.time += delta;
    }

    const hero = 1 - Math.min(progress / 0.22, 1);
    const work = smoothstep(0.16, 0.34, progress) * (1 - smoothstep(0.58, 0.72, progress));
    const contact = smoothstep(0.78, 0.94, progress);
    const homeX = mobile ? 0 : 1.15;

    const targetX = homeX * hero + (mobile ? 0 : -1.35) * work + contact * (mobile ? 0 : 0.1);
    const targetY = (mobile ? 0.9 : 0.05) + Math.sin(progress * Math.PI) * 0.25;
    const targetScale = 1.05 * hero + 0.62 * work + 1.2 * contact + (1 - hero - work - contact) * 0.45;

    object.position.x = THREE.MathUtils.damp(object.position.x, targetX + stage.pointerX * 0.18, 2.4, delta);
    object.position.y = THREE.MathUtils.damp(object.position.y, targetY + stage.pointerY * 0.12, 2.4, delta);
    const scale = THREE.MathUtils.damp(object.scale.x, Math.max(0.35, targetScale), 2.2, delta);
    object.scale.setScalar(scale);
    object.rotation.y += delta * (0.18 + progress * 0.25);
    object.rotation.x = THREE.MathUtils.damp(
      object.rotation.x,
      stage.pointerY * 0.25 + progress * 0.6,
      2,
      delta,
    );

    const camX = stage.pointerX * 0.85 + Math.sin(progress * Math.PI) * 0.35;
    const camY = 0.15 + stage.pointerY * 0.45;
    const camZ = 5.15 - Math.sin(Math.min(progress, 1) * Math.PI) * 0.55;
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, camX, 2.6, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, camY, 2.6, delta);
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, camZ, 2.6, delta);
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <group ref={group} position={mobile ? [0, 0.9, 0] : [1.15, 0.05, 0]}>
      <mesh>
        <icosahedronGeometry args={[0.78, mobile ? 8 : 20]} />
        <shaderMaterial
          ref={core}
          uniforms={uniforms}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
        />
      </mesh>
      {mobile ? (
        <mesh>
          <torusKnotGeometry args={[1.02, 0.28, 90, 12]} />
          <meshPhysicalMaterial
            color="#1a120f"
            metalness={0.15}
            roughness={0.18}
            iridescence={1}
            iridescenceIOR={1.4}
            clearcoat={1}
            clearcoatRoughness={0.12}
            transmission={0.55}
            thickness={0.6}
            attenuationColor="#ff3b1f"
            attenuationDistance={0.9}
          />
        </mesh>
      ) : (
        <mesh>
          <torusKnotGeometry args={[1.05, 0.32, 180, 18]} />
          <MeshTransmissionMaterial
            ref={glass}
            backside
            samples={3}
            resolution={192}
            thickness={1.15}
            roughness={0.12}
            chromaticAberration={0.08}
            anisotropy={0.25}
            distortion={0.28}
            distortionScale={0.35}
            temporalDistortion={0.12}
            color="#fff4ee"
            attenuationColor="#ff3b1f"
            attenuationDistance={0.7}
          />
        </mesh>
      )}
    </group>
  );
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export default function SculptureCanvas({ mobile }: { mobile: boolean }) {
  const [lite, setLite] = useState(mobile);
  const [visible, setVisible] = useState(true);
  const premium = !mobile && !lite;

  useEffect(() => {
    const onVis = () => setVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  return (
    <Canvas
      frameloop={visible ? "always" : "never"}
      dpr={mobile ? 1 : [1, 1.5]}
      gl={{
        antialias: !mobile,
        alpha: false,
        powerPreference: mobile ? "low-power" : "high-performance",
      }}
      camera={{ position: [0.2, 0.15, 5.15], fov: 38 }}
      onCreated={({ gl }) => {
        gl.setClearColor("#0c0b0a");
        gl.domElement.setAttribute("aria-hidden", "true");
        gl.domElement.tabIndex = -1;
      }}
    >
      <PerformanceMonitor onDecline={() => setLite(true)} />
      <color attach="background" args={["#0c0b0a"]} />
      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 3, 4]} intensity={2.2} color="#fff6ee" />
      <directionalLight position={[-4, -1, -2]} intensity={2.4} color="#ff3b1f" />
      <Environment resolution={128}>
        <Lightformer intensity={4} color="#fff3ea" position={[0, 3, 2]} scale={[7, 2.5, 1]} />
        <Lightformer intensity={8} color="#ff3b1f" position={[-4, 0.4, -1]} scale={[1.4, 5, 1]} />
        <Lightformer form="circle" intensity={3} color="#9eb6ff" position={[3.5, -1.2, 1]} scale={2.4} />
      </Environment>
      <Sculpture mobile={mobile || lite} />
      {premium ? (
        <EffectComposer multisampling={0} enableNormalPass={false}>
          <DepthOfField focusDistance={0.018} focalLength={0.035} bokehScale={1.6} />
          <Bloom intensity={0.22} luminanceThreshold={0.78} luminanceSmoothing={0.2} mipmapBlur radius={0.35} />
          <ChromaticAberration offset={[0.0007, 0.0009]} />
          <Noise opacity={0.18} />
        </EffectComposer>
      ) : null}
    </Canvas>
  );
}
