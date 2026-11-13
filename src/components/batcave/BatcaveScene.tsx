"use client";

import { Canvas } from "@react-three/fiber";
import {
  Environment,
  OrbitControls,
  PerspectiveCamera,
  Stars,
  ContactShadows,
} from "@react-three/drei";
import HoloScreen, { type ScreenDef } from "./HoloScreen";
import BatEmblem from "./BatEmblem";

const screens: ScreenDef[] = [
  {
    id: "work",
    title: "Work",
    subtitle: "Mission logs & systems",
    href: "/work",
    position: [-3.2, 0.4, 0.4],
    rotation: [0, 0.55, 0],
    accent: "gold",
  },
  {
    id: "about",
    title: "Origins",
    subtitle: "Identity dossier",
    href: "/about",
    position: [0, 1.35, 0.9],
    rotation: [0.05, 0, 0],
    accent: "cyan",
  },
  {
    id: "contact",
    title: "Uplink",
    subtitle: "Secure channels",
    href: "/contact",
    position: [3.2, 0.4, 0.4],
    rotation: [0, -0.55, 0],
    accent: "gold",
  },
];

function CaveFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.6, 0]} receiveShadow>
      <circleGeometry args={[12, 64]} />
      <meshStandardMaterial
        color="#05060a"
        metalness={0.7}
        roughness={0.35}
        emissive="#0c1220"
        emissiveIntensity={0.4}
      />
    </mesh>
  );
}

function Ring() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.55, 0]}>
      <ringGeometry args={[3.2, 3.35, 64]} />
      <meshBasicMaterial color="#F5C518" transparent opacity={0.35} />
    </mesh>
  );
}

export default function BatcaveScene() {
  return (
    <div className="bat-canvas">
      <Canvas shadows dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}>
        <color attach="background" args={["#030406"]} />
        <fog attach="fog" args={["#030406", 6, 22]} />
        <PerspectiveCamera makeDefault position={[0, 1.2, 7.2]} fov={42} />

        <ambientLight intensity={0.15} />
        <spotLight
          position={[0, 8, 2]}
          angle={0.45}
          penumbra={0.7}
          intensity={40}
          color="#F5C518"
          castShadow
        />
        <spotLight
          position={[-4, 4, 4]}
          angle={0.5}
          penumbra={1}
          intensity={18}
          color="#5CE1FF"
        />
        <spotLight
          position={[4, 3, 3]}
          angle={0.5}
          penumbra={1}
          intensity={12}
          color="#F5C518"
        />

        <Stars
          radius={60}
          depth={40}
          count={2500}
          factor={3}
          saturation={0}
          fade
          speed={0.4}
        />

        <BatEmblem />
        <CaveFloor />
        <Ring />
        <ContactShadows
          position={[0, -1.58, 0]}
          opacity={0.55}
          scale={14}
          blur={2.5}
          far={6}
          color="#000000"
        />

        {screens.map((s) => (
          <HoloScreen key={s.id} {...s} />
        ))}

        <Environment preset="night" />
        <OrbitControls
          enablePan={false}
          minPolarAngle={Math.PI / 3.2}
          maxPolarAngle={Math.PI / 2.05}
          minDistance={5}
          maxDistance={11}
          autoRotate
          autoRotateSpeed={0.35}
          target={[0, 0.3, 0]}
        />
      </Canvas>
    </div>
  );
}
