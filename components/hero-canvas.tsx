"use client";

import { PerformanceMonitor } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uSize;
  uniform vec2 uPointer;
  varying float vLift;

  void main() {
    vec3 displaced = position;
    float wave = sin(position.x * 1.7 + uTime * 0.65) * 0.22;
    wave += cos(position.y * 2.1 - uTime * 0.5) * 0.18;
    float reach = distance(position.xy, uPointer * vec2(2.1, 1.3));
    float pull = exp(-reach * reach * 0.85);
    displaced.z += wave + pull * 0.7 - uScroll * 0.65;

    vec4 viewPosition = modelViewMatrix * vec4(displaced, 1.0);
    gl_Position = projectionMatrix * viewPosition;
    gl_PointSize = clamp(uSize * (42.0 / max(1.0, -viewPosition.z)), 1.5, 7.0);
    vLift = pull + wave;
  }
`;

const fragmentShader = /* glsl */ `
  varying float vLift;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float falloff = smoothstep(0.5, 0.12, dist);
    float alpha = falloff * (0.28 + clamp(vLift, 0.0, 1.0) * 0.45);
    gl_FragColor = vec4(0.804, 0.906, 0.914, alpha);
  }
`;

function DotSheet({ mobile }: { mobile: boolean }) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const group = useRef<THREE.Group>(null);
  const pointer = useRef(new THREE.Vector2());

  const geometry = useMemo(() => {
    const columns = mobile ? 18 : 46;
    const rows = mobile ? 12 : 28;
    const positions = new Float32Array(columns * rows * 3);
    let index = 0;
    for (let y = 0; y < rows; y += 1) {
      for (let x = 0; x < columns; x += 1) {
        positions[index] = (x / (columns - 1) - 0.5) * 5.4;
        positions[index + 1] = (y / (rows - 1) - 0.5) * 3.2;
        positions[index + 2] = 0;
        index += 3;
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [mobile]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uSize: { value: mobile ? 1.35 : 1.8 },
      uPointer: { value: new THREE.Vector2() },
    }),
    [mobile],
  );

  useFrame((state, delta) => {
    const mat = material.current;
    const mesh = group.current;
    if (!mat || !mesh) return;
    const targetX = state.pointer.x;
    const targetY = state.pointer.y;
    pointer.current.x = THREE.MathUtils.damp(pointer.current.x, targetX, 3, delta);
    pointer.current.y = THREE.MathUtils.damp(pointer.current.y, targetY, 3, delta);
    const scroll = Math.min(state.gl.domElement ? window.scrollY / window.innerHeight : 0, 1.4);
    mat.uniforms.uTime.value += delta;
    mat.uniforms.uScroll.value = scroll;
    mat.uniforms.uPointer.value.copy(pointer.current);
    mesh.rotation.y = THREE.MathUtils.damp(
      mesh.rotation.y,
      pointer.current.x * 0.38 + scroll * 0.55,
      2.4,
      delta,
    );
    mesh.rotation.x = THREE.MathUtils.damp(
      mesh.rotation.x,
      -pointer.current.y * 0.22 + scroll * 0.28,
      2.4,
      delta,
    );
    state.camera.position.z = THREE.MathUtils.damp(
      state.camera.position.z,
      4.7 + scroll * 0.85,
      2.2,
      delta,
    );
  });

  return (
    <group ref={group} position={mobile ? [0, 0.15, 0] : [0.55, 0, 0]}>
      <points geometry={geometry}>
        <shaderMaterial
          ref={material}
          uniforms={uniforms}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          transparent
          depthWrite={false}
          blending={THREE.NormalBlending}
        />
      </points>
    </group>
  );
}

export default function HeroCanvas({
  active,
  mobile,
}: {
  active: boolean;
  mobile: boolean;
}) {
  const [lite, setLite] = useState(mobile);
  const bloom = !mobile && !lite;

  return (
    <div className="hero-webgl" data-ready="true">
      <Canvas
        frameloop={active ? "always" : "never"}
        dpr={mobile ? 1 : [1, 1.5]}
        gl={{
          antialias: false,
          alpha: false,
          powerPreference: mobile ? "low-power" : "default",
        }}
        camera={{ position: [0.2, 0, 4.7], fov: 42 }}
        style={{ width: "100%", height: "100%" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x050505, 1);
          gl.domElement.setAttribute("aria-hidden", "true");
          gl.domElement.tabIndex = -1;
        }}
      >
        <PerformanceMonitor onDecline={() => setLite(true)} />
        <DotSheet mobile={mobile || lite} />
        {bloom ? (
          <EffectComposer multisampling={0} enableNormalPass={false}>
            <Bloom
              intensity={0.12}
              luminanceThreshold={0.72}
              luminanceSmoothing={0.2}
              mipmapBlur
              radius={0.25}
            />
          </EffectComposer>
        ) : null}
      </Canvas>
    </div>
  );
}
