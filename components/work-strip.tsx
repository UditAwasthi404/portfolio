"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import * as THREE from "three";
import { allProjects, type Project } from "@/lib/content";
import { paintCover } from "@/lib/covers";

const total = String(allProjects.length).padStart(2, "0");

const previewVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const previewFragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uTime;
  uniform vec2 uShift;
  varying vec2 vUv;
  void main() {
    float ripple = sin(vUv.y * 48.0 + uTime * 3.0) * 0.006;
    vec2 redUv = vUv + uShift * 0.03 + vec2(ripple, 0.0);
    vec2 blueUv = vUv - uShift * 0.03 - vec2(ripple, 0.0);
    float r = texture2D(uMap, redUv).r;
    float g = texture2D(uMap, vUv).g;
    float b = texture2D(uMap, blueUv).b;
    gl_FragColor = vec4(r, g, b, 1.0);
  }
`;

function Cover({ seed }: { seed: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(320, Math.floor((rect.width || 480) * dpr));
    canvas.height = Math.max(200, Math.floor((rect.height || 300) * dpr));
    paintCover(canvas, seed);
  }, [seed]);
  return <canvas ref={ref} className="cover" aria-hidden="true" />;
}

export function WorkStrip() {
  const [active, setActive] = useState<Project | null>(null);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const preview = useRef<HTMLDivElement>(null);
  const glCanvas = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduce || !fine) return;

    const onMove = (event: PointerEvent) => {
      pointer.current.x = event.clientX;
      pointer.current.y = event.clientY;
      const node = preview.current;
      if (!node) return;
      const width = 360;
      const height = 230;
      const x = Math.min(window.innerWidth - width - 16, event.clientX + 24);
      const y = Math.min(window.innerHeight - height - 16, event.clientY - height * 0.5);
      node.style.transform = `translate3d(${Math.max(12, x)}px, ${Math.max(12, y)}px, 0)`;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => {
    const canvas = glCanvas.current;
    if (!canvas || !active) return;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(360, 230, false);
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const source = document.createElement("canvas");
    source.width = 640;
    source.height = 400;
    paintCover(source, active.name);
    const texture = new THREE.CanvasTexture(source);
    texture.colorSpace = THREE.SRGBColorSpace;
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uMap: { value: texture },
        uTime: { value: 0 },
        uShift: { value: new THREE.Vector2(pointer.current.x / window.innerWidth - 0.5, 0) },
      },
      vertexShader: previewVertex,
      fragmentShader: previewFragment,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(mesh);
    let frame = 0;
    const loop = () => {
      frame = requestAnimationFrame(loop);
      material.uniforms.uTime.value += 0.016;
      material.uniforms.uShift.value.set(pointer.current.x / window.innerWidth - 0.5, pointer.current.y / window.innerHeight - 0.5);
      renderer.render(scene, camera);
    };
    loop();
    return () => {
      cancelAnimationFrame(frame);
      texture.dispose();
      material.dispose();
      mesh.geometry.dispose();
      renderer.dispose();
    };
  }, [active]);

  return (
    <>
      <div data-pin>
        <div data-track>
          {allProjects.map((project, index) => (
            <article
              key={project.name}
              className="project-card"
              onPointerEnter={() => setActive(project)}
              onPointerLeave={() => setActive(null)}
            >
              <Cover seed={project.name} />
              <div className="project-copy">
                <p className="project-index">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span>
                    {" / "}
                    {total}
                  </span>
                </p>
                <h3>{project.name}</h3>
                <p className="project-role">{project.subtitle}</p>
                <p className="project-info">{project.description}</p>
                <ul className="project-tags" aria-label={`${project.name} technologies`}>
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                {project.href && project.repoLabel ? (
                  <a href={project.href} target="_blank" rel="noopener noreferrer" data-magnetic>
                    {project.repoLabel}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
      {mounted
        ? createPortal(
            <div ref={preview} className={active ? "hover-preview is-on" : "hover-preview"} aria-hidden="true">
              <canvas ref={glCanvas} width={360} height={230} />
              <p>{active?.name}</p>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
