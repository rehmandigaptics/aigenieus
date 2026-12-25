import { PerspectiveCamera, Scene, WebGLRenderer } from "three";
import { MOTION_OK } from "@/lib/gsap";

type StageOptions = {
  host: HTMLElement;
  antialias?: boolean;
  onResize?: (width: number, height: number, pixelRatio: number) => void;
  onFrame: (elapsed: number, delta: number) => void;
};

/**
 * Transparent WebGL stage that fills its host, renders only while on screen,
 * and draws a single still frame when the visitor prefers reduced motion.
 * Returns null when WebGL is unavailable, leaving the page itself intact.
 */
export function createStage({ host, antialias = false, onResize, onFrame }: StageOptions) {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ alpha: true, antialias, powerPreference: "high-performance" });
  } catch {
    return null;
  }

  const scene = new Scene();
  const camera = new PerspectiveCamera(38, 1, 0.1, 50);
  const animate = window.matchMedia(MOTION_OK).matches;
  renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
  host.appendChild(renderer.domElement);

  let frame = 0;
  let last = 0;
  let elapsed = 0;

  const draw = (delta: number) => {
    elapsed += delta;
    onFrame(elapsed, delta);
    renderer.render(scene, camera);
  };
  const loop = (now: number) => {
    draw(last ? Math.min((now - last) / 1000, 0.05) : 0);
    last = now;
    frame = requestAnimationFrame(loop);
  };
  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
  };

  const resize = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    const ratio = Math.min(window.devicePixelRatio, 1.75);
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    onResize?.(w, h, ratio);
    draw(animate ? 0 : 1);
  });
  const visibility = new IntersectionObserver(([entry]) => {
    if (!animate) return;
    if (entry.isIntersecting && !frame) frame = requestAnimationFrame(loop);
    if (!entry.isIntersecting) stop();
  });

  return {
    scene,
    camera,
    renderer,
    animate,
    renderOnce: () => draw(0),
    start() {
      resize.observe(host);
      visibility.observe(host);
    },
    dispose() {
      stop();
      resize.disconnect();
      visibility.disconnect();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
