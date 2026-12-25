import { BackSide, Color, Mesh, MeshBasicMaterial, PlaneGeometry, PMREMGenerator, Scene, SphereGeometry, type WebGLRenderer } from "three";

/** A dark studio with softbox strips, baked into reflections for the metal. */
export function bakeStudio(renderer: WebGLRenderer) {
  const studio = new Scene();
  const disposables: { dispose(): void }[] = [];
  const room = new Mesh(new SphereGeometry(20, 16, 12), new MeshBasicMaterial({ color: 0x07080b, side: BackSide }));
  studio.add(room);
  disposables.push(room.geometry, room.material);

  const strip = (color: number, power: number, w: number, h: number, at: [number, number, number]) => {
    const light = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(color).multiplyScalar(power) }));
    light.position.set(...at);
    light.lookAt(0, 0, 0);
    studio.add(light);
    disposables.push(light.geometry, light.material);
  };
  strip(0xffffff, 9, 9, 2.2, [-3, 9, 5]);
  strip(0xdfe8ff, 5, 1.6, 9, [9, 2, 3]);
  strip(0x2f6bff, 12, 3, 9, [-9, -1, 1]);
  strip(0x9a8cff, 5, 8, 1.6, [3, -9, 2]);

  const pmrem = new PMREMGenerator(renderer);
  const target = pmrem.fromScene(studio, 0.03);
  pmrem.dispose();
  disposables.forEach((d) => d.dispose());
  return target;
}
