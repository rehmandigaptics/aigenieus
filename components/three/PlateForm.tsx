"use client";

import { ACESFilmicToneMapping, AdditiveBlending, CanvasTexture, CylinderGeometry, Group, InstancedMesh, Matrix4, MeshStandardMaterial, PointLight, Quaternion, Sprite, SpriteMaterial, Vector3 } from "three";
import { useEffect, useRef } from "react";
import { bakeStudio } from "./bakeStudio";
import { createStage } from "./createStage";
import { FACING, FORMS, PLATE, type FormName } from "./forms";

const UP = new Vector3(0, 1, 0);
const easeOut = (t: number) => 1 - (1 - t) ** 4;

function haloTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(47,107,255,0.5)");
  g.addColorStop(0.5, "rgba(50,70,220,0.13)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return new CanvasTexture(canvas);
}

type Placed = { p: Vector3; n: Vector3; turn: Quaternion; size: number };
type Slot = { at: (Placed | null)[]; seed: number; lift: number; from: Vector3; tumble: Quaternion };

const BASE = 0.12;

/** Gives every plate a seat in each form, so one body can become the next. */
function seatPlates(forms: FormName[], lit: boolean): Slot[] {
  const sets = forms.map((form) =>
    FORMS[form]()
      .filter((q) => q.lit === lit)
      .map((q): Placed => ({ p: q.p, n: q.n, turn: new Quaternion().setFromUnitVectors(UP, q.n), size: (PLATE[form] ?? BASE) / BASE })),
  );
  return Array.from({ length: Math.max(...sets.map((set) => set.length)) }, (_, i) => {
    const seed = ((i * 7919 + (lit ? 311 : 0)) % 997) / 997;
    const first = sets.find((set) => set[i])![i];
    return {
      at: sets.map((set) => set[i] ?? null),
      seed,
      lift: 0,
      from: first.p.clone().multiplyScalar(1.8 + seed * 2.4).add(new Vector3((seed - 0.5) * 5, ((seed * 13) % 1) * 5 - 2.5, ((seed * 29) % 1) * 5 - 1)),
      tumble: new Quaternion().setFromAxisAngle(new Vector3(seed, 1 - seed, 0.4).normalize(), 3 + seed * 4),
    };
  });
}

type Props = {
  forms: readonly FormName[];
  /** Which form is showing. Fractions are part-way between two. */
  step?: React.RefObject<number>;
  /** Offset from the centre, as a share of half the stage, on wide screens. */
  x?: number;
  y?: number;
  zoom?: number;
  /** The same offsets on upright screens. */
  tallX?: number;
  tallY?: number;
};

/**
 * The homepage core's metal plates, rearranged into a sculpture for each page.
 * They fly together on arrival, lift toward the pointer and part on scroll.
 * Given several forms and a step, the same plates travel from one to the next.
 */
export default function PlateForm({ forms, step, x = 0.44, y = 0.1, zoom = 1, tallX = 0.12, tallY = 0.3 }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const key = forms.join();

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const names = key.split(",") as FormName[];

    const geometry = new CylinderGeometry(BASE * 0.9, BASE, 0.07, 6);
    const metal = new MeshStandardMaterial({ color: 0x9ba3b0, metalness: 1, roughness: 0.27 });
    const light = new MeshStandardMaterial({ color: 0x3f78ff, metalness: 0.75, roughness: 0.3, emissive: 0x1f56f0, emissiveIntensity: 0.95 });
    const meshes = [metal, light].map((material, i) => {
      const plates = seatPlates(names, i === 1);
      return { mesh: new InstancedMesh(geometry, material, plates.length), plates };
    });
    const texture = haloTexture();
    const haloMaterial = new SpriteMaterial({ map: texture, blending: AdditiveBlending, depthWrite: false, transparent: true });
    const halo = new Sprite(haloMaterial);
    halo.position.z = -2.2;
    halo.scale.setScalar(8);

    const centres = names.map((_, k) => {
      const seats = meshes[1].plates.flatMap((q) => q.at[k] ?? []);
      return seats.reduce((sum, q) => sum.add(q.p), new Vector3()).divideScalar(Math.max(1, seats.length));
    });
    const lamp = new PointLight(0x3b73ff, 14, 6, 1.6);

    const root = new Group();
    const body = new Group();
    meshes.forEach(({ mesh }) => {
      mesh.frustumCulled = false;
      body.add(mesh);
    });
    body.add(lamp);
    root.add(halo, body);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0, near: 0, tNear: 0 };
    const half = { w: 1, h: 1 };
    const sway = names.map((n) => (FACING.has(n) || names.length > 1 ? 1 : 0));
    const matrix = new Matrix4();
    const position = new Vector3();
    const scale = new Vector3();
    const focus = new Vector3();
    const seat = new Vector3();
    const normal = new Vector3();
    const turn = new Quaternion();
    const quaternion = new Quaternion();
    const inverse = new Quaternion();

    const stage = createStage({
      host: el,
      antialias: true,
      onResize: (w, h) => {
        const aspect = w / h;
        const tall = aspect < 0.9;
        const distance = (tall ? 9.4 : 7.6) / zoom;
        half.h = Math.tan((38 * Math.PI) / 360) * distance;
        half.w = half.h * aspect;
        root.position.set(half.w * (tall ? tallX : x), half.h * (tall ? tallY : y), 0);
        if (stage) stage.camera.position.z = distance;
      },
      onFrame: (time) => {
        const still = !stage?.animate;
        const intro = still ? 1 : Math.min(1, time / 2.4);
        const at = Math.min(names.length - 1, Math.max(0, step?.current ?? 0));
        const a = Math.floor(at);
        const b = Math.min(names.length - 1, a + 1);
        const across = at - a;
        const facing = sway[a] === 1;
        lamp.position.lerpVectors(centres[a], centres[b], across);
        const part = still || names.length > 1 ? 0 : Math.min(1, Math.max(0, -el.getBoundingClientRect().top / el.clientHeight));
        pointer.x += (pointer.tx - pointer.x) * 0.06;
        pointer.y += (pointer.ty - pointer.y) * 0.06;
        pointer.near += (pointer.tNear - pointer.near) * 0.06;

        body.rotation.y = (facing ? -0.42 + Math.sin(time * 0.35) * 0.3 : time * 0.2 - 0.5) + pointer.x * 0.35;
        body.rotation.x = (facing ? 0.1 : 0.24) - pointer.y * 0.18;

        focus.set(pointer.x * half.w - root.position.x, pointer.y * half.h - root.position.y, 0.9);
        focus.applyQuaternion(inverse.copy(body.quaternion).invert());

        for (const { mesh, plates } of meshes) {
          plates.forEach((q, i) => {
            const here = q.at[a] ?? q.at[b];
            const next = q.at[b] ?? q.at[a];
            if (!here || !next) {
              mesh.setMatrixAt(i, matrix.makeScale(0, 0, 0));
              return;
            }
            const go = across && Math.min(1, Math.max(0, across * 1.5 - q.seed * 0.5));
            const m = go * go * (3 - 2 * go);
            seat.lerpVectors(here.p, next.p, m).multiplyScalar(1 + Math.sin(m * Math.PI) * (0.12 + q.seed * 0.5));
            normal.lerpVectors(here.n, next.n, m);
            turn.copy(here.turn).slerp(next.turn, m);
            const size = (q.at[a] ? here.size : 0) * (1 - m) + (q.at[b] ? next.size : 0) * m;

            const t = easeOut(Math.min(1, Math.max(0, intro * 1.7 - q.seed * 0.7)));
            const target = Math.max(0, 1 - seat.distanceTo(focus) / 0.9) ** 2 * 0.4 * pointer.near + Math.max(0, Math.sin(seat.y * 2 + seat.x * 1.5 - time * 1.1)) * 0.025;
            q.lift += (target - q.lift) * 0.12;
            position.copy(seat).addScaledVector(normal, q.lift);
            const out = Math.max(1 - t, part * part * (0.3 + q.seed));
            position.lerp(q.from, out);
            quaternion.copy(turn).slerp(inverse.copy(turn).multiply(q.tumble), Math.min(1, out));
            scale.setScalar(Math.min(1, t * 1.4) * size);
            mesh.setMatrixAt(i, matrix.compose(position, quaternion, scale));
          });
          mesh.instanceMatrix.needsUpdate = true;
        }
        haloMaterial.opacity = intro * (1 - part);
      },
    });
    const clean = () => {
      [geometry, metal, light, texture, haloMaterial].forEach((d) => d.dispose());
      meshes.forEach(({ mesh }) => mesh.dispose());
    };
    if (!stage) {
      clean();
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
      clean();
      stage.dispose();
    };
  }, [key, step, x, y, zoom, tallX, tallY]);

  return <div ref={host} aria-hidden="true" className="absolute inset-0" />;
}
