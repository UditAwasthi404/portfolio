"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { projects } from "@/lib/site";
import { rig } from "@/lib/rig";
import { mulberry32, vnoise, ribbon, mergeGeometries } from "./geo";

const DIE = 4.4;
const MODULE_POS: [number, number][] = [
  [-4.6, -2.3],
  [4.6, -2.3],
  [0, -4.7],
  [-4.6, 2.3],
  [4.6, 2.3],
  [0, 4.7],
];

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/* ------------------------------------------------------------------ */
/* Die: thousands of instanced cells that fly in and lock into place.  */
/* ------------------------------------------------------------------ */

const cellVert = /* glsl */ `
  uniform float uTime;
  uniform float uAssemble;
  uniform float uCell;
  attribute vec3 aTarget;   // x, z, height
  attribute vec3 aScatter;
  attribute vec4 aSeed;
  varying vec3 vN;
  varying float vTop;
  varying float vLock;
  varying vec2 vXZ;
  varying float vSeed;
  varying float vH;

  vec3 rot(vec3 v, vec3 k, float a){
    float c = cos(a), s = sin(a);
    return v*c + cross(k,v)*s + k*dot(k,v)*(1.0-c);
  }

  void main(){
    float d = aSeed.x;
    float t = smoothstep(d*0.72, d*0.72 + 0.28, uAssemble);
    float h = aTarget.z;
    float w = uCell * 0.84;
    vec3 sc = vec3(w, mix(w, h, t), w);
    vec3 local = position * sc;
    vec3 n = normal;
    vec3 axis = normalize(vec3(aSeed.y-0.5, aSeed.z-0.5, aSeed.w-0.5) + 0.001);
    float ang = (1.0 - t) * (uTime * (0.4 + aSeed.y) + aSeed.z * 6.2831);
    local = rot(local, axis, ang);
    n = rot(n, axis, ang);
    vec3 target = vec3(aTarget.x, 0.21 + mix(w, h, t) * 0.5, aTarget.y);
    vec3 drift = vec3(sin(uTime*0.31 + aSeed.w*9.0), cos(uTime*0.23 + aSeed.y*7.0), sin(uTime*0.27 + aSeed.z*5.0)) * 0.35;
    vec3 c = mix(aScatter + drift, target, t);
    vec3 world = c + local;
    vN = normalize(normalMatrix * n);
    vTop = step(0.49, position.y) * t;
    vLock = t;
    vXZ = aTarget.xy;
    vSeed = aSeed.w;
    vH = h;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(world, 1.0);
  }
`;

const cellFrag = /* glsl */ `
  uniform float uTime;
  uniform float uPulse;
  uniform vec3 uTint;
  uniform float uTintMix;
  varying vec3 vN;
  varying float vTop;
  varying float vLock;
  varying vec2 vXZ;
  varying float vSeed;
  varying float vH;
  void main(){
    vec3 L = normalize(vec3(0.4, 1.0, 0.3));
    float diff = max(dot(normalize(vN), L), 0.0);
    vec3 base = vec3(0.012, 0.014, 0.02) + diff * vec3(0.03, 0.035, 0.05);
    vec3 cyan = vec3(0.25, 0.85, 1.0);
    vec3 col = mix(cyan, uTint, uTintMix);
    // radial power wave across the die
    float r = length(vXZ);
    float wave = pow(1.0 - abs(fract(r * 0.35 - uTime * 0.28) - 0.5) * 2.0, 10.0);
    float flicker = step(0.93, fract(vSeed * 91.7 + floor(uTime * 2.0 + vSeed * 13.0) * 0.137));
    float tall = smoothstep(0.12, 0.35, vH);
    float e = vTop * uPulse * (wave * 1.2 + flicker * 0.7 + tall * 0.06 + 0.03);
    // scattered cells glow like data particles during the intro
    e += (1.0 - vLock) * 0.85;
    vec3 outc = base + col * e;
    gl_FragColor = vec4(outc, 1.0);
    #include <colorspace_fragment>
  }
`;

function Die({ lite }: { lite: boolean }) {
  const N = lite ? 36 : 60;
  const mat = useRef<THREE.ShaderMaterial>(null);
  const geo = useMemo(() => {
    const box = new THREE.BoxGeometry(1, 1, 1);
    const g = new THREE.InstancedBufferGeometry();
    g.index = box.index;
    g.setAttribute("position", box.getAttribute("position"));
    g.setAttribute("normal", box.getAttribute("normal"));
    const count = N * N;
    const target = new Float32Array(count * 3);
    const scatter = new Float32Array(count * 3);
    const seed = new Float32Array(count * 4);
    const rnd = mulberry32(404);
    const cell = DIE / N;
    let i = 0;
    for (let x = 0; x < N; x++) {
      for (let z = 0; z < N; z++) {
        const px = -DIE / 2 + cell * (x + 0.5);
        const pz = -DIE / 2 + cell * (z + 0.5);
        const n1 = vnoise(px * 0.9 + 3.1, pz * 0.9 + 7.7);
        const n2 = vnoise(px * 3.0, pz * 3.0);
        let h = 0.035 + Math.pow(n1, 4) * 0.55 + n2 * 0.03;
        // a few "functional unit" towers
        if (n1 > 0.8 && n2 > 0.55) h += 0.25;
        // core block in the middle
        const r = Math.hypot(px, pz);
        if (r < 0.55) h = 0.42 + n2 * 0.08;
        target.set([px, pz, h], i * 3);
        // scatter on a thick shell around the camera path
        const th = rnd() * Math.PI * 2;
        const ph = Math.acos(2 * rnd() - 1);
        const rad = 3.5 + Math.pow(rnd(), 0.6) * 9;
        scatter.set(
          [Math.sin(ph) * Math.cos(th) * rad, Math.cos(ph) * rad * 0.55 + 1.5, Math.sin(ph) * Math.sin(th) * rad],
          i * 3,
        );
        // delay: centre locks first, edges last, with jitter
        const delay = Math.min(1, (r / (DIE * 0.72)) * 0.75 + rnd() * 0.25);
        seed.set([delay, rnd(), rnd(), rnd()], i * 4);
        i++;
      }
    }
    g.setAttribute("aTarget", new THREE.InstancedBufferAttribute(target, 3));
    g.setAttribute("aScatter", new THREE.InstancedBufferAttribute(scatter, 3));
    g.setAttribute("aSeed", new THREE.InstancedBufferAttribute(seed, 4));
    g.instanceCount = count;
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 20);
    return g;
  }, [N]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAssemble: { value: 0 },
      uPulse: { value: 0 },
      uCell: { value: DIE / N },
      uTint: { value: new THREE.Color("#22d3ee") },
      uTintMix: { value: 0 },
    }),
    [N],
  );

  const tint = useMemo(() => new THREE.Color(), []);
  useFrame((state) => {
    const s = stageSmoothed.v;
    if (!mat.current) return;
    const u = mat.current.uniforms as typeof uniforms;
    u.uTime.value = rig.reduced ? 4 : state.clock.elapsedTime;
    u.uAssemble.value = smooth(0.02, 1.0, s);
    u.uPulse.value = smooth(0.7, 1.4, s);
    // tint the die toward the active project's colour
    const pi = Math.round(s) - 2;
    const on = pi >= 0 && pi < projects.length ? 1 - smooth(0.25, 0.6, Math.abs(s - (pi + 2))) : 0;
    if (pi >= 0 && pi < projects.length) tint.set(projects[pi].color);
    u.uTint.value.lerp(tint, 0.08);
    u.uTintMix.value += (on * 0.75 - u.uTintMix.value) * 0.08;
  });

  return (
    <mesh geometry={geo} frustumCulled={false}>
      <shaderMaterial ref={mat} vertexShader={cellVert} fragmentShader={cellFrag} uniforms={uniforms} />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/* Substrate, pins, modules, traces                                    */
/* ------------------------------------------------------------------ */

function Substrate() {
  const pins = useMemo(() => {
    const m = new THREE.InstancedMesh(
      new THREE.BoxGeometry(0.12, 0.05, 0.32),
      new THREE.MeshStandardMaterial({ color: "#c9a24a", metalness: 1, roughness: 0.3 }),
      4 * 36,
    );
    const o = new THREE.Object3D();
    let i = 0;
    for (let side = 0; side < 4; side++) {
      for (let k = 0; k < 36; k++) {
        const t = -6 + 0.35 + (k * 11.3) / 35;
        const e = 6.35;
        if (side === 0) o.position.set(t, 0, e);
        if (side === 1) o.position.set(t, 0, -e);
        if (side === 2) o.position.set(e, 0, t);
        if (side === 3) o.position.set(-e, 0, t);
        o.rotation.set(0, side >= 2 ? Math.PI / 2 : 0, 0);
        o.updateMatrix();
        m.setMatrixAt(i++, o.matrix);
      }
    }
    return m;
  }, []);
  return (
    <group>
      <mesh position={[0, -0.05, 0]} receiveShadow>
        <boxGeometry args={[12.4, 0.3, 12.4]} />
        <meshStandardMaterial color="#0a0c11" metalness={0.6} roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.12, 0]}>
        <boxGeometry args={[DIE + 0.35, 0.06, DIE + 0.35]} />
        <meshStandardMaterial color="#14171f" metalness={0.9} roughness={0.25} />
      </mesh>
      <primitive object={pins} />
    </group>
  );
}

function makeLabelTexture(code: string, name: string, color: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const g = c.getContext("2d")!;
  g.fillStyle = "#000";
  g.fillRect(0, 0, 512, 512);
  g.strokeStyle = color;
  g.globalAlpha = 0.35;
  g.lineWidth = 2;
  for (let i = 32; i < 512; i += 32) {
    g.beginPath();
    g.moveTo(i, 24);
    g.lineTo(i, 488);
    g.stroke();
  }
  g.globalAlpha = 1;
  g.lineWidth = 6;
  g.strokeRect(20, 20, 472, 472);
  g.fillStyle = "#000";
  g.fillRect(56, 170, 400, 172);
  g.fillStyle = color;
  g.font = "600 34px monospace";
  g.textAlign = "center";
  g.fillText(code, 256, 222);
  g.font = "700 54px sans-serif";
  g.fillText(name.length > 12 ? name.slice(0, 12) : name, 256, 300);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function Module({ index }: { index: number }) {
  const p = projects[index];
  const [x, z] = MODULE_POS[index];
  const group = useRef<THREE.Group>(null);
  const top = useRef<THREE.MeshStandardMaterial>(null);
  const tex = useMemo(() => makeLabelTexture(p.code, p.name, p.color), [p]);
  useEffect(() => () => tex.dispose(), [tex]);
  useFrame(() => {
    const s = stageSmoothed.v;
    const focus = 1 - smooth(0.3, 0.75, Math.abs(s - (index + 2)));
    const all = smooth(7.6, 8.2, s) * 0.7;
    const boot = smooth(0.8, 1.3, s) * 0.12;
    const on = Math.max(focus, all, boot);
    if (group.current) {
      const y = focus * 0.7;
      group.current.position.y += (y - group.current.position.y) * 0.1;
      group.current.rotation.y = focus * Math.sin(index) * 0.15;
    }
    if (top.current) top.current.emissiveIntensity = 0.15 + on * 2.4;
  });
  const yaw = Math.atan2(x, z);
  return (
    <group position={[x, 0, z]} rotation={[0, yaw, 0]}>
      <group ref={group}>
        <mesh position={[0, 0.25, 0]}>
          <boxGeometry args={[1.9, 0.28, 1.9]} />
          <meshStandardMaterial color="#10131a" metalness={0.7} roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.395, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.7, 1.7]} />
          <meshStandardMaterial
            ref={top}
            color="#05060a"
            emissive={p.color}
            emissiveMap={tex}
            emissiveIntensity={0.2}
            metalness={0}
            roughness={0.95}
          />
        </mesh>
      </group>
    </group>
  );
}

const traceVert = /* glsl */ `
  attribute float aU;
  attribute float aSide;
  attribute float aModule;
  varying float vU;
  varying float vSide;
  varying float vModule;
  void main(){
    vU = aU; vSide = aSide; vModule = aModule;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const traceFrag = /* glsl */ `
  uniform float uTime;
  uniform float uOn[7];
  uniform vec3 uCol[7];
  varying float vU;
  varying float vSide;
  varying float vModule;
  void main(){
    int m = int(vModule + 0.5);
    float on = 0.0; vec3 col = vec3(0.0);
    for (int i = 0; i < 7; i++) { if (i == m) { on = uOn[i]; col = uCol[i]; } }
    float core = 1.0 - abs(vSide);
    float pulse = pow(fract(vU * 0.35 - uTime * 0.9), 6.0);
    float a = 0.06 + on * (0.35 + pulse * 2.2);
    gl_FragColor = vec4(col * a * (0.5 + core), 1.0);
  }
`;

function Traces({ lite }: { lite: boolean }) {
  const { geometry, uniforms } = useMemo(() => {
    const geos: THREE.BufferGeometry[] = [];
    const mod: number[] = [];
    const half = DIE / 2 + 0.2;
    MODULE_POS.forEach(([mx, mz], mi) => {
      const lanes = lite ? 3 : 5;
      for (let l = 0; l < lanes; l++) {
        const off = (l - (lanes - 1) / 2) * 0.16;
        const pts: THREE.Vector2[] = [];
        if (Math.abs(mx) > 0.1) {
          const sx = Math.sign(mx) * half;
          const ex = mx - Math.sign(mx) * 0.95;
          const zz = mz * 0.55 + off;
          pts.push(new THREE.Vector2(sx, zz * 0.6), new THREE.Vector2((sx + ex) / 2, zz * 0.6), new THREE.Vector2((sx + ex) / 2 + Math.sign(mx) * 0.2, mz + off), new THREE.Vector2(ex, mz + off));
        } else {
          const sz = Math.sign(mz) * half;
          const ez = mz - Math.sign(mz) * 0.95;
          pts.push(new THREE.Vector2(off, sz), new THREE.Vector2(off, ez));
        }
        geos.push(ribbon(pts, 0.05, 0.11).geometry);
        mod.push(mi);
      }
    });
    // ambient bus traces around the substrate (module index 6)
    const rnd = mulberry32(7);
    const amb = lite ? 18 : 40;
    for (let k = 0; k < amb; k++) {
      const edge = Math.floor(rnd() * 4);
      const t = (rnd() - 0.5) * 10.5;
      const depth = 0.6 + rnd() * 1.2;
      const e = 6.0;
      let pts: THREE.Vector2[];
      if (edge === 0) pts = [new THREE.Vector2(t, e), new THREE.Vector2(t, e - depth), new THREE.Vector2(t + (rnd() - 0.5) * 1.5, e - depth - 0.4)];
      else if (edge === 1) pts = [new THREE.Vector2(t, -e), new THREE.Vector2(t, -e + depth), new THREE.Vector2(t + (rnd() - 0.5) * 1.5, -e + depth + 0.4)];
      else if (edge === 2) pts = [new THREE.Vector2(e, t), new THREE.Vector2(e - depth, t), new THREE.Vector2(e - depth - 0.4, t + (rnd() - 0.5) * 1.5)];
      else pts = [new THREE.Vector2(-e, t), new THREE.Vector2(-e + depth, t), new THREE.Vector2(-e + depth + 0.4, t + (rnd() - 0.5) * 1.5)];
      geos.push(ribbon(pts, 0.035, 0.11).geometry);
      mod.push(6);
    }
    const geometry = mergeGeometries(geos, (i) => ({ aModule: mod[i] }));
    const cols = projects.map((p) => new THREE.Color(p.color));
    cols.push(new THREE.Color("#5eead4"));
    const uniforms = {
      uTime: { value: 0 },
      uOn: { value: new Array(7).fill(0) as number[] },
      uCol: { value: cols },
    };
    return { geometry, uniforms };
  }, [lite]);

  const tmat = useRef<THREE.ShaderMaterial>(null);
  useFrame((state) => {
    const s = stageSmoothed.v;
    if (!tmat.current) return;
    const tu = tmat.current.uniforms as { uTime: { value: number }; uOn: { value: number[] } };
    tu.uTime.value = rig.reduced ? 2 : state.clock.elapsedTime;
    const all = smooth(7.6, 8.2, s);
    for (let i = 0; i < 6; i++) {
      const f = 1 - smooth(0.3, 0.8, Math.abs(s - (i + 2)));
      tu.uOn.value[i] = Math.max(f, all * 0.8, smooth(0.9, 1.4, s) * 0.15);
    }
    tu.uOn.value[6] = smooth(0.8, 1.6, s) * 0.5 + all * 0.5;
  });

  return (
    <mesh geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={tmat}
        vertexShader={traceVert}
        fragmentShader={traceFrag}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/* Core spark + beam + dust                                            */
/* ------------------------------------------------------------------ */

const glowVert = /* glsl */ `
  varying vec2 vUv;
  void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }
`;
const sparkFrag = /* glsl */ `
  uniform float uI; uniform vec3 uC;
  varying vec2 vUv;
  void main(){
    float d = length(vUv - 0.5) * 2.0;
    float g = pow(max(0.0, 1.0 - d), 3.0) + pow(max(0.0, 1.0 - d), 24.0) * 3.0;
    gl_FragColor = vec4(uC * g * uI, 1.0);
  }
`;
const beamFrag = /* glsl */ `
  uniform float uI; uniform float uTime;
  varying vec2 vUv;
  void main(){
    float edge = pow(sin(vUv.x * 3.14159), 2.0);
    float fade = pow(1.0 - vUv.y, 1.6);
    float bands = 0.7 + 0.3 * sin(vUv.y * 40.0 - uTime * 6.0);
    gl_FragColor = vec4(vec3(0.35, 0.9, 1.0) * edge * fade * bands * uI, 1.0);
  }
`;

function Core() {
  const spark = useRef<THREE.Mesh>(null);
  const beam = useRef<THREE.Mesh>(null);
  const sU = useMemo(() => ({ uI: { value: 1 }, uC: { value: new THREE.Color("#7dd3fc") } }), []);
  const bU = useMemo(() => ({ uI: { value: 0 }, uTime: { value: 0 } }), []);
  const { camera } = useThree();
  useFrame((state) => {
    const s = stageSmoothed.v;
    const t = state.clock.elapsedTime;
    if (spark.current) {
      spark.current.quaternion.copy(camera.quaternion);
      const pre = 1 - smooth(0.0, 0.9, s);
      const breathe = rig.reduced ? 1 : 1 + Math.sin(t * 2.2) * 0.12;
      const sc = (1.6 + pre * 2.2) * breathe;
      spark.current.scale.setScalar(sc);
      spark.current.position.y = 0.6 + pre * 0.9;
      (spark.current.material as THREE.ShaderMaterial).uniforms.uI.value = 0.55 + pre * 1.4 + smooth(8.3, 9, s) * 1.2;
    }
    if (beam.current) {
      const bu = (beam.current.material as THREE.ShaderMaterial).uniforms;
      bu.uTime.value = rig.reduced ? 0 : t;
      bu.uI.value = smooth(8.2, 9, s) * 1.6;
      beam.current.visible = bu.uI.value > 0.001;
    }
  });
  return (
    <group>
      <mesh ref={spark} position={[0, 0.6, 0]}>
        <planeGeometry args={[1, 1]} />
        <shaderMaterial vertexShader={glowVert} fragmentShader={sparkFrag} uniforms={sU} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh ref={beam} position={[0, 7.5, 0]}>
        <cylinderGeometry args={[0.35, 0.6, 15, 32, 1, true]} />
        <shaderMaterial vertexShader={glowVert} fragmentShader={beamFrag} uniforms={bU} transparent depthWrite={false} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

const dustVert = /* glsl */ `
  uniform float uTime; uniform float uPx; uniform float uRise;
  attribute float aSeed;
  varying float vA;
  void main(){
    vec3 p = position;
    p.y = mod(p.y + uTime * (0.05 + aSeed * 0.15) * (1.0 + uRise * 6.0), 14.0) - 3.0;
    p.x += sin(uTime * 0.2 + aSeed * 30.0) * 0.4;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(uPx * (0.4 + aSeed) * (6.0 / -mv.z), 1.0, 6.0 * uPx);
    vA = 0.18 + aSeed * 0.4;
  }
`;
const dustFrag = /* glsl */ `
  varying float vA;
  void main(){
    float d = length(gl_PointCoord - 0.5);
    float a = (1.0 - smoothstep(0.0, 0.5, d)) * vA;
    if (d > 0.5) discard;
    gl_FragColor = vec4(vec3(0.45, 0.8, 1.0) * a, 1.0);
  }
`;

function Dust({ lite }: { lite: boolean }) {
  const count = lite ? 700 : 1800;
  const { gl } = useThree();
  const geo = useMemo(() => {
    const rnd = mulberry32(99);
    const p = new Float32Array(count * 3);
    const s = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      p.set([(rnd() - 0.5) * 34, rnd() * 14, (rnd() - 0.5) * 34], i * 3);
      s[i] = rnd();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(p, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(s, 1));
    return g;
  }, [count]);
  const u = useMemo(() => ({ uTime: { value: 0 }, uPx: { value: 1.6 * gl.getPixelRatio() }, uRise: { value: 0 } }), [gl]);
  const dmat = useRef<THREE.ShaderMaterial>(null);
  useFrame((state) => {
    if (!dmat.current) return;
    const du = dmat.current.uniforms;
    du.uTime.value = rig.reduced ? 0 : state.clock.elapsedTime;
    du.uRise.value = smooth(8.3, 9, stageSmoothed.v);
  });
  return (
    <points geometry={geo} frustumCulled={false}>
      <shaderMaterial ref={dmat} vertexShader={dustVert} fragmentShader={dustFrag} uniforms={u} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

/* ------------------------------------------------------------------ */
/* Camera rig: one keyframe per chapter, eased between, damped.        */
/* ------------------------------------------------------------------ */

const stageSmoothed = { v: 0 };

function moduleShot(i: number) {
  const [x, z] = MODULE_POS[i];
  const dir = new THREE.Vector3(x, 0, z).normalize();
  const side = new THREE.Vector3(-dir.z, 0, dir.x);
  const pos = new THREE.Vector3(x, 0, z).addScaledVector(dir, 4.3).addScaledVector(side, 1.8).add(new THREE.Vector3(0, 3.7, 0));
  const target = new THREE.Vector3(x, 0.4, z).addScaledVector(dir, -0.9);
  // frame the module away from the text panel (panel alternates right/left)
  const shift = side.clone().multiplyScalar(i % 2 === 0 ? -1.5 : 1.5);
  pos.add(shift);
  target.add(shift);
  return { pos, target };
}

const KEYS: { pos: THREE.Vector3; target: THREE.Vector3 }[] = [
  { pos: new THREE.Vector3(0, 2.2, 15), target: new THREE.Vector3(0, 1.4, 0) },
  { pos: new THREE.Vector3(7.5, 6.5, 8.5), target: new THREE.Vector3(0, 0.2, 0) },
  ...projects.map((_, i) => moduleShot(i)),
  { pos: new THREE.Vector3(0.01, 15.5, 4.2), target: new THREE.Vector3(0, 0, 0.4) },
  { pos: new THREE.Vector3(-9.5, 5.2, 11), target: new THREE.Vector3(0, 2.6, 0) },
];

function CameraRig({ mobile }: { mobile: boolean }) {
  const { camera, size } = useThree();
  const look = useRef(new THREE.Vector3(0, 1.4, 0));
  const tmpP = useMemo(() => new THREE.Vector3(), []);
  const tmpT = useMemo(() => new THREE.Vector3(), []);
  const first = useRef(true);
  useFrame((state, dt) => {
    const k = rig.reduced ? 1 : 1 - Math.exp(-dt * 3.2);
    stageSmoothed.v += (rig.stage - stageSmoothed.v) * k;
    const s = Math.min(KEYS.length - 1, Math.max(0, stageSmoothed.v));
    const i0 = Math.floor(s);
    const i1 = Math.min(KEYS.length - 1, i0 + 1);
    const f = smooth(0.15, 1.0, s - i0);
    tmpP.lerpVectors(KEYS[i0].pos, KEYS[i1].pos, f);
    tmpT.lerpVectors(KEYS[i0].target, KEYS[i1].target, f);
    // on portrait screens, pull back so the chip still fits
    const aspect = size.width / size.height;
    if (aspect < 1) {
      const back = (1 - aspect) * 1.25;
      tmpP.sub(tmpT).multiplyScalar(1 + back).add(tmpT);
    }
    // finale: slow orbit
    const orbit = rig.reduced ? 0 : smooth(8.5, 9, s) * state.clock.elapsedTime * 0.12;
    if (orbit) tmpP.sub(tmpT).applyAxisAngle(new THREE.Vector3(0, 1, 0), orbit % (Math.PI * 2)).add(tmpT);
    if (!rig.reduced && !mobile) {
      tmpP.x += rig.pointerX * 0.6;
      tmpP.y += rig.pointerY * 0.35;
    }
    const ck = first.current || rig.reduced ? 1 : 1 - Math.exp(-dt * 4);
    first.current = false;
    camera.position.lerp(tmpP, ck);
    look.current.lerp(tmpT, ck);
    camera.lookAt(look.current);
  });
  return null;
}

function Env() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl);
    const env = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = 0.35;
    return () => {
      env.dispose();
      pm.dispose();
    };
  }, [gl, scene]);
  return null;
}

function Ready({ onReady }: { onReady: () => void }) {
  const n = useRef(0);
  useFrame(() => {
    if (++n.current === 3) onReady();
  });
  return null;
}

export default function Scene({ lite, mobile, onReady }: { lite: boolean; mobile: boolean; onReady: () => void }) {
  return (
    <Canvas
      dpr={lite ? [1, 1.25] : [1, 1.75]}
      gl={{ antialias: false, powerPreference: "high-performance", alpha: false, stencil: false }}
      camera={{ fov: 42, near: 0.1, far: 120, position: [0, 2.2, 15] }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
      }}
    >
      <color attach="background" args={["#05060a"]} />
      <fog attach="fog" args={["#05060a", 16, 42]} />
      <ambientLight intensity={0.25} />
      <directionalLight position={[5, 10, 4]} intensity={1.1} color="#cfe8ff" />
      <pointLight position={[0, 2.5, 0]} intensity={8} distance={12} color="#38bdf8" />
      <Env />
      <group>
        <Substrate />
        <Die lite={lite} />
        {projects.map((_, i) => (
          <Module key={i} index={i} />
        ))}
        <Traces lite={lite} />
        <Core />
      </group>
      <Dust lite={lite} />
      <CameraRig mobile={mobile} />
      <Ready onReady={onReady} />
      {!lite && (
        <EffectComposer multisampling={0}>
          <Bloom mipmapBlur intensity={1.15} luminanceThreshold={0.55} luminanceSmoothing={0.2} radius={0.7} />
          <Vignette offset={0.25} darkness={0.75} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
