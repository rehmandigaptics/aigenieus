"use client";

import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  CanvasTexture,
  CylinderGeometry,
  Group,
  IcosahedronGeometry,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  PointLight,
  Quaternion,
  ShaderMaterial,
  Sprite,
  SpriteMaterial,
  TorusGeometry,
  Vector3,
} from "three";
import { type RefObject, useEffect, useRef } from "react";
import { bakeStudio } from "./bakeStudio";
import { createStage } from "./createStage";

const RADIUS = 1.5;
const UP = new Vector3(0, 1, 0);

function glowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, "rgba(120,165,255,0.95)");
  g.addColorStop(0.28, "rgba(47,107,255,0.42)");
  g.addColorStop(0.6, "rgba(70,60,220,0.1)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  return new CanvasTexture(canvas);
}

const plasmaVertex = /* glsl */ `
  varying vec3 vPos;
  varying vec3 vNormal2;
  void main() {
    vPos = position;
    vNormal2 = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const plasmaFragment = /* glsl */ `
  uniform float uTime, uPower;
  varying vec3 vPos;
  varying vec3 vNormal2;
  void main() {
    vec3 p = vPos * 2.6;
    float n = 0.0;
    for (int i = 0; i < 4; i++) {
      p += sin(p.yzx * 1.7 + uTime * 0.6) * 0.55;
      n += abs(sin(p.x + p.y + p.z)) * 0.25;
    }
    float vein = pow(1.0 - abs(n - 0.62), 7.0);
    float rim = pow(1.0 - abs(vNormal2.z), 2.0);
    vec3 color = mix(vec3(0.03, 0.12, 0.62), vec3(0.45, 0.68, 1.0), vein) + vec3(0.32, 0.25, 0.9) * rim * 0.5;
    gl_FragColor = vec4(color * uPower, 1.0);
  }
`;

/**
 * The aigenieus core: a shell of machined plates around a lit interior.
 * Plates lift toward the pointer; `open` (0 to 1) drives the shell apart on scroll.
 */
export default function IntelligenceCore({ open }: { open: RefObject<{ value: number }> }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const count = window.innerWidth < 768 ? 300 : 460;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, near: 0, tNear: 0 };
    const half = { w: 1, h: 1 };
    const root = new Group();
    const shell = new Group();

    const plateRadius = Math.sqrt((4 * Math.PI * RADIUS * RADIUS) / count / 2.72);
    const plate = new CylinderGeometry(plateRadius * 0.9, plateRadius, 0.11, 6);
    const metal = new MeshStandardMaterial({ color: 0x9ba3b0, metalness: 1, roughness: 0.27 });
    const plates = new InstancedMesh(plate, metal, count);
    plates.frustumCulled = false;

    const layout = Array.from({ length: count }, (_, i) => {
      const y = 1 - (2 * (i + 0.5)) / count;
      const s = Math.sqrt(1 - y * y);
      const a = i * 2.39996;
      const dir = new Vector3(Math.cos(a) * s, y, Math.sin(a) * s);
      return { dir, turn: new Quaternion().setFromUnitVectors(UP, dir), seed: Math.random(), lift: 0 };
    });

    const plasmaUniforms = { uTime: { value: 0 }, uPower: { value: 1 } };
    const plasmaGeometry = new IcosahedronGeometry(RADIUS * 0.86, 12);
    const plasmaMaterial = new ShaderMaterial({ uniforms: plasmaUniforms, vertexShader: plasmaVertex, fragmentShader: plasmaFragment });
    const plasma = new Mesh(plasmaGeometry, plasmaMaterial);

    const texture = glowTexture();
    const glowMaterial = new SpriteMaterial({ map: texture, blending: AdditiveBlending, depthWrite: false, transparent: true });
    const glow = new Sprite(glowMaterial);
    glow.position.z = -1.7;

    const ringMetal = new MeshStandardMaterial({ color: 0xc6ccd5, metalness: 1, roughness: 0.18 });
    const ringGeometry = new TorusGeometry(2.15, 0.014, 10, 220);
    const outerGeometry = new TorusGeometry(2.5, 0.008, 8, 240);
    const ring = new Mesh(ringGeometry, ringMetal);
    const outer = new Mesh(outerGeometry, ringMetal);

    const lamp = new PointLight(0x3b73ff, 26, 7, 1.6);
    shell.add(plates, plasma, lamp);
    root.add(glow, shell, ring, outer);

    const matrix = new Matrix4();
    const position = new Vector3();
    const scale = new Vector3(1, 1, 1);
    const focus = new Vector3();
    const inverse = new Quaternion();

    const stage = createStage({
      host: el,
      antialias: true,
      onResize: (w, h) => {
        const aspect = w / h;
        const distance = aspect < 0.9 ? 8.6 : 7.1;
        half.h = Math.tan((38 * Math.PI) / 360) * distance;
        half.w = half.h * aspect;
        // Off-centre on wide screens, upper middle on phones.
        root.position.set(aspect < 0.9 ? half.w * 0.18 : half.w * 0.3, aspect < 0.9 ? half.h * 0.22 : 0.02, 0);
        const cam = stageCamera();
        if (cam) cam.position.z = distance;
      },
      onFrame: (time, delta) => {
        pointer.x += (pointer.tx - pointer.x) * 0.07;
        pointer.y += (pointer.ty - pointer.y) * 0.07;
        pointer.near += (pointer.tNear - pointer.near) * 0.06;
        const spread = open.current.value;

        shell.rotation.y += delta * (0.1 + spread * 0.25);
        shell.rotation.x = 0.28 + pointer.y * -0.14;
        root.rotation.y = pointer.x * 0.18;
        ring.rotation.set(1.25 + Math.sin(time * 0.21) * 0.16, 0.3, time * 0.05);
        outer.rotation.set(1.75, -0.45 + Math.cos(time * 0.17) * 0.14, 0);

        focus.set(pointer.x * half.w - root.position.x, pointer.y * half.h - root.position.y, 1.1);
        focus.applyQuaternion(inverse.copy(shell.quaternion).invert());

        layout.forEach((p, i) => {
          const breath = Math.max(0, Math.sin(p.dir.y * 3.2 + p.dir.x * 2 - time * 0.9)) * 0.045;
          const d = position.copy(p.dir).multiplyScalar(RADIUS).distanceTo(focus);
          const target = breath + Math.max(0, 1 - d / 0.95) ** 2 * 0.42 * pointer.near;
          p.lift += (target - p.lift) * 0.12;
          const r = RADIUS + p.lift + spread * (0.7 + p.seed * 3.4);
          position.copy(p.dir).multiplyScalar(r);
          scale.setScalar(1 - spread * 0.35 * p.seed);
          plates.setMatrixAt(i, matrix.compose(position, p.turn, scale));
        });
        plates.instanceMatrix.needsUpdate = true;

        const pulse = 1 + Math.sin(time * 1.3) * 0.07;
        plasmaUniforms.uTime.value = time;
        plasmaUniforms.uPower.value = (0.95 + spread * 0.5) * pulse;
        plasma.scale.setScalar(1 - spread * 0.35);
        glow.scale.setScalar((7.2 + spread * 3) * pulse);
      },
    });
    function stageCamera() {
      return stage?.camera;
    }
    const cleanScene = () => {
      [plate, metal, plasmaGeometry, plasmaMaterial, texture, glowMaterial, ringMetal, ringGeometry, outerGeometry].forEach((d) => d.dispose());
      plates.dispose();
    };
    if (!stage) {
      cleanScene();
      return;
    }

    stage.renderer.toneMapping = ACESFilmicToneMapping;
    const studio = bakeStudio(stage.renderer);
    stage.scene.environment = studio.texture;
    stage.scene.add(root);
    stage.start();

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      pointer.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      pointer.ty = 1 - ((e.clientY - r.top) / r.height) * 2;
      pointer.tNear = 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      studio.dispose();
      cleanScene();
      stage.dispose();
    };
  }, [open]);

  return <div ref={host} aria-hidden="true" className="absolute inset-0" />;
}
