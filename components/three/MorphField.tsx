"use client";

import { AdditiveBlending, BufferAttribute, BufferGeometry, Points, ShaderMaterial, Vector4 } from "three";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { createStage } from "./createStage";

const TAU = Math.PI * 2;

/** Ask: a voice, drawn as concentric ripples. */
function ripple(i: number, n: number) {
  const r = Math.sqrt(i / n) * 2.15;
  const a = i * 2.39996;
  return [Math.cos(a) * r, Math.sin(r * 6.5) * 0.34 * (1 - r / 2.6), Math.sin(a) * r];
}

/** Reason: a folded sphere, dense at its creases. */
function cortex(i: number, n: number) {
  const y = 1 - (2 * (i + 0.5)) / n;
  const s = Math.sqrt(1 - y * y);
  const a = i * 2.39996;
  const x = Math.cos(a) * s;
  const z = Math.sin(a) * s;
  const fold = Math.sin(x * 7 + Math.sin(y * 6) * 2) * Math.cos(z * 6 + y * 4);
  const r = 1.45 + fold * 0.2;
  return [x * r, y * r, z * r];
}

/** Act: a trefoil loop that always returns to where it began. */
function knot(i: number, n: number) {
  const t = (i / n) * TAU;
  const tube = 0.3 * Math.sqrt(((i * 0.618034) % 1) * 0.8 + 0.2);
  const a = i * 2.39996;
  const k = 0.62;
  return [
    k * (Math.sin(t) + 2 * Math.sin(2 * t)) + Math.cos(a) * tube,
    k * (Math.cos(t) - 2 * Math.cos(2 * t)) + Math.sin(a) * tube,
    -k * Math.sin(3 * t) * 1.2 + Math.cos(a * 1.7) * tube,
  ];
}


/** Refine: a double helix, each turn building on the last. */
function helix(i: number, n: number) {
  const t = i / n;
  const strand = i % 2 ? Math.PI : 0;
  const a = t * TAU * 2.5 + strand;
  const j = i * 2.39996;
  const tube = 0.16 * Math.sqrt((i * 0.618034) % 1);
  return [Math.cos(a) * 0.95 + Math.cos(j) * tube, (t - 0.5) * 3.7 + Math.sin(j) * tube, Math.sin(a) * 0.95 + Math.sin(j * 1.7) * tube];
}

const vertexShader = /* glsl */ `
  attribute vec3 aRipple, aCortex, aKnot, aHelix;
  attribute float aSeed;
  uniform vec4 uMix;
  uniform float uTime, uBurst, uScale;
  varying float vHeat;
  varying float vDepth;

  void main() {
    vec3 wave = aRipple;
    wave.y += sin(length(aRipple.xz) * 5.0 - uTime * 2.2) * 0.12;
    vec3 p = wave * uMix.x + aCortex * uMix.y + aKnot * uMix.z + aHelix * uMix.w;
    vec3 drift = vec3(sin(aSeed * 91.0 + uTime), cos(aSeed * 57.0 + uTime * 0.8), sin(aSeed * 33.0 - uTime));
    p += drift * (0.018 + uBurst * 0.55 * aSeed);

    vec4 view = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * view;
    vDepth = smoothstep(-9.0, -4.0, view.z);
    vHeat = smoothstep(0.62, 1.0, sin(aSeed * 6.283 + uTime * 0.7 + p.x * 1.3) * 0.5 + 0.5);
    gl_PointSize = uScale * mix(0.012, 0.03, aSeed) / -view.z;
  }
`;

const fragmentShader = /* glsl */ `
  varying float vHeat;
  varying float vDepth;
  void main() {
    float glow = smoothstep(0.5, 0.05, length(gl_PointCoord - 0.5));
    vec3 color = mix(vec3(0.62, 0.68, 0.78), vec3(0.16, 0.42, 1.0), vHeat);
    gl_FragColor = vec4(color, glow * mix(0.18, 0.85, vDepth));
  }
`;

/** Particle sculpture that morphs between four forms and turns when dragged. */
export default function MorphField({ active }: { active: number }) {
  const host = useRef<HTMLDivElement>(null);
  const morph = useRef<((index: number) => void) | null>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const count = window.innerWidth < 768 ? 9000 : 20000;
    const uniforms = {
      uTime: { value: 0 },
      uBurst: { value: 0 },
      uScale: { value: 1 },
      uMix: { value: new Vector4(1, 0, 0, 0) },
    };
    const spin = { x: 0.5, y: 0, vx: 0, vy: 0 };

    const geometry = new BufferGeometry();
    const material = new ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
      depthTest: false,
      blending: AdditiveBlending,
    });
    const points = new Points(geometry, material);

    const stage = createStage({
      host: el,
      onResize: (w, h, ratio) => {
        uniforms.uScale.value = h * ratio * 1.45;
        stage!.camera.position.z = w / h < 1 ? 5.4 / Math.max(w / h, 0.62) : 6.6;
      },
      onFrame: (elapsed, delta) => {
        uniforms.uTime.value = elapsed;
        spin.vx *= 0.94;
        spin.vy *= 0.94;
        spin.x = Math.max(-0.9, Math.min(0.9, spin.x + spin.vx));
        spin.y += spin.vy + delta * 0.16;
        points.rotation.set(spin.x, spin.y, 0);
      },
    });
    if (!stage) {
      geometry.dispose();
      material.dispose();
      return;
    }

    const attribute = (shape: (i: number, n: number) => number[]) =>
      new BufferAttribute(Float32Array.from(Array.from({ length: count }, (_, i) => shape(i, count)).flat()), 3);
    geometry.setAttribute("position", new BufferAttribute(new Float32Array(count * 3), 3));
    geometry.setAttribute("aRipple", attribute(ripple));
    geometry.setAttribute("aCortex", attribute(cortex));
    geometry.setAttribute("aKnot", attribute(knot));
    geometry.setAttribute("aHelix", attribute(helix));
    geometry.setAttribute("aSeed", new BufferAttribute(Float32Array.from({ length: count }, Math.random), 1));
    points.frustumCulled = false;
    stage.scene.add(points);
    stage.start();

    let tween: gsap.core.Timeline | undefined;
    morph.current = (index) => {
      const mix = { x: +(index === 0), y: +(index === 1), z: +(index === 2), w: +(index === 3) };
      tween?.kill();
      if (!stage.animate) {
        uniforms.uMix.value.set(mix.x, mix.y, mix.z, mix.w);
        stage.renderOnce();
        return;
      }
      tween = gsap
        .timeline()
        .to(uniforms.uMix.value, { ...mix, duration: 1.7, ease: "expo.inOut" }, 0)
        .to(uniforms.uBurst, { value: 1, duration: 0.8, ease: "power2.in" }, 0)
        .to(uniforms.uBurst, { value: 0, duration: 1.2, ease: "expo.out" }, 0.8);
    };

    let dragging = false;
    const down = (e: PointerEvent) => {
      dragging = true;
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      spin.vy = e.movementX * 0.005;
      if (e.pointerType === "mouse") spin.vx = e.movementY * 0.004;
    };
    const up = () => {
      dragging = false;
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);

    return () => {
      tween?.kill();
      morph.current = null;
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      geometry.dispose();
      material.dispose();
      stage.dispose();
    };
  }, []);

  useEffect(() => {
    morph.current?.(active);
  }, [active]);

  return <div ref={host} aria-hidden="true" className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing" />;
}
