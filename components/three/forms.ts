import { Vector3 } from "three";
import { glyphShape } from "@/components/ui/HexGlyph";

/** Where one metal plate sits, which way it faces and whether it glows. */
export type Plate = { p: Vector3; n: Vector3; lit: boolean };
type Surface = (u: number, v: number) => [number, number, number];

const TAU = Math.PI * 2;

/** Tiles a parametric surface; `lit` picks the glowing plates. */
function surface(fn: Surface, nu: number, nv: number, lit: (u: number, v: number) => boolean = () => false, flip = 1): Plate[] {
  const at = (u: number, v: number) => new Vector3(...fn(u, v));
  return Array.from({ length: nu * nv }, (_, i) => {
    const row = i % nv;
    const u = (Math.floor(i / nv) + (row % 2) * 0.5) / nu;
    const v = (row + 0.5) / nv;
    const p = at(u, v);
    const du = at(u + 0.001, v).sub(p);
    const dv = at(u, v + 0.001).sub(p);
    const n = du.cross(dv).multiplyScalar(flip).normalize();
    return { p, n: n.lengthSq() ? n : new Vector3(0, 1, 0), lit: lit(u, v) };
  });
}

function sphere(x: number, y: number, z: number, r: number, count: number, lit = false): Plate[] {
  return Array.from({ length: count }, (_, i) => {
    const h = 1 - (2 * (i + 0.5)) / count;
    const s = Math.sqrt(1 - h * h);
    const n = new Vector3(Math.cos(i * 2.39996) * s, h, Math.sin(i * 2.39996) * s);
    return { p: n.clone().multiplyScalar(r).add(new Vector3(x, y, z)), n, lit };
  });
}

/** Tiles the six faces of a box; `skip` leaves faces out. */
function box(c: [number, number, number], size: [number, number, number], step: number, lit = false, skip = ""): Plate[] {
  const plates: Plate[] = [];
  const axes = ["x", "y", "z"] as const;
  axes.forEach((axis, a) => {
    const [b, d] = [(a + 1) % 3, (a + 2) % 3];
    const nb = Math.max(1, Math.round(size[b] / step));
    const nd = Math.max(1, Math.round(size[d] / step));
    for (const side of [1, -1]) {
      if (skip.includes((side > 0 ? "+" : "-") + axis)) continue;
      for (let i = 0; i < nb; i++)
        for (let j = 0; j < nd; j++) {
          const at = [0, 0, 0];
          at[a] = (size[a] / 2) * side;
          at[b] = ((i + 0.5) / nb - 0.5) * size[b];
          at[d] = ((j + 0.5) / nd - 0.5) * size[d];
          const n = [0, 0, 0];
          n[a] = side;
          plates.push({ p: new Vector3(at[0] + c[0], at[1] + c[1], at[2] + c[2]), n: new Vector3(...n), lit });
        }
    }
  });
  return plates;
}

/** Wraps plates around a curve. */
function tube(path: (t: number) => Vector3, radius: number | ((t: number) => number), nu: number, nv: number, lit?: (u: number, v: number) => boolean, flip = 1) {
  const r = typeof radius === "number" ? () => radius : radius;
  return surface(
    (u, v) => {
      const c = path(u);
      const t = path(u + 0.002).sub(path(u - 0.002)).normalize();
      const side = new Vector3(0.12, 0.2, 1).cross(t).normalize();
      const up = t.clone().cross(side);
      const a = v * TAU;
      const q = c.add(side.multiplyScalar(Math.cos(a) * r(u))).add(up.multiplyScalar(Math.sin(a) * r(u)));
      return [q.x, q.y, q.z];
    },
    nu,
    nv,
    lit,
    flip,
  );
}

const turn = (plates: Plate[], axis: Vector3, angle: number, move = new Vector3()) =>
  plates.map((q) => ({ ...q, p: q.p.clone().applyAxisAngle(axis, angle).add(move), n: q.n.clone().applyAxisAngle(axis, angle) }));
const X = new Vector3(1, 0, 0);
const Y = new Vector3(0, 1, 0);
const Z = new Vector3(0, 0, 1);

const ring = (R: number, r: number, nu: number, nv: number, lit?: (u: number, v: number) => boolean) =>
  tube((t) => new Vector3(Math.cos(t * TAU) * R, Math.sin(t * TAU) * R, 0), r, nu, nv, lit);

export const FORMS = {
  /** About: two linked rings, one lit. */
  link: () => [...turn(ring(1.05, 0.3, 40, 8), X, 0.5, new Vector3(-0.58, 0, 0)), ...turn(ring(1.05, 0.3, 40, 8, (u, v) => v < 0.26), X, 0.5 + Math.PI / 2, new Vector3(0.58, 0, 0))],
  /** Solutions: one cube made of eight, one of them lit. */
  cube: () => [-1, 1].flatMap((x) => [-1, 1].flatMap((y) => [-1, 1].flatMap((z) => box([x * 0.68, y * 0.68, z * 0.68], [1.12, 1.12, 1.12], 0.29, x > 0 && y > 0 && z > 0)))),
  /** Agents: a mind with its tools in orbit. */
  orbit: () => [
    ...sphere(0, 0, 0, 0.82, 170),
    ...turn(ring(1.75, 0.07, 90, 3), X, 1.2),
    ...sphere(1.68, 0.2, 0.5, 0.3, 34, true),
    ...sphere(-1.5, -0.35, 0.85, 0.3, 34),
    ...sphere(-0.35, 0.65, -1.62, 0.3, 34, true),
  ],
  /** Automation: a belt that never stops. */
  belt: () =>
    tube((t) => new Vector3(Math.sin(t * TAU) * 1.75, Math.sin(t * TAU * 2) * 0.78, Math.cos(t * TAU) * 0.42), 0.27, 84, 8, (u) => Math.floor(u * 84) % 12 < 3),
  /** Generative: a bloom unfolding from a lit heart. */
  bloom: () => [
    ...sphere(0, 0, 0, 0.34, 44, true),
    ...[0, 1, 2].flatMap((k) =>
      surface(
        (u, v) => {
          const a = u * TAU + k * 0.42;
          const open = 0.45 + v * (0.75 + k * 0.42);
          const r = open * (0.78 + 0.32 * Math.cos(a * 5));
          return [Math.cos(a) * r, Math.sin(a) * r, (0.72 - k * 0.36) * v * v + 0.12 - k * 0.12];
        },
        44 + k * 14,
        5,
        () => false,
        -1,
      ),
    ),
  ],
  /** Chat: a voice spreading outward. */
  ripple: () => {
    const plates: Plate[] = [];
    for (let k = 0; k < 11; k++) {
      const r = 0.2 + k * 0.185;
      const n = Math.round((TAU * r) / 0.2);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * TAU + k * 0.3;
        const slope = Math.cos(r * 5.2) * 0.9;
        plates.push({ p: new Vector3(Math.cos(a) * r, Math.sin(r * 5.2) * 0.22, Math.sin(a) * r), n: new Vector3(-Math.cos(a) * slope, 1, -Math.sin(a) * slope).normalize(), lit: k < 1 || k === 5 });
      }
    }
    return turn(plates, X, 0.62);
  },
  /** Custom software: a frame built around a lit core. */
  frame: () => {
    const bars = [-1, 1].flatMap((a) =>
      [-1, 1].flatMap((b) => [
        ...box([a * 1.15, b * 1.15, 0], [0.24, 0.24, 2.06], 0.235),
        ...box([a * 1.15, 0, b * 1.15], [0.24, 2.06, 0.24], 0.235),
        ...box([0, a * 1.15, b * 1.15], [2.06, 0.24, 0.24], 0.235),
      ]),
    );
    return [...bars, ...box([0, 0, 0], [0.92, 0.92, 0.92], 0.235, true)];
  },
  /** Consulting: a path that climbs as it narrows. */
  spiral: () => {
    const path = (t: number) => new Vector3(Math.cos(t * TAU * 3) * (1.6 - t * 1.4), t * 3.1 - 1.5, Math.sin(t * TAU * 3) * (1.6 - t * 1.4));
    return tube(path, (t) => 0.23 - t * 0.12, 120, 5, (u) => u > 0.9);
  },
  /** Industries: a skyline. */
  city: () =>
    [-1.5, -0.75, 0, 0.75, 1.5].flatMap((x, i) =>
      [-0.8, 0, 0.8].flatMap((z, j) => {
        const h = 0.5 + ((i * 7 + j * 5 + i * j * 3) % 6) * 0.42;
        return box([x, h / 2 - 1.25, z], [0.5, h, 0.5], 0.25, i === 2 && j === 1, "-y");
      }),
    ),
  /** Healthcare: a double helix. */
  helix: () => [
    ...[0, Math.PI].flatMap((o) => tube((t) => new Vector3(Math.cos(t * TAU * 1.6 + o) * 0.85, (t - 0.5) * 4, Math.sin(t * TAU * 1.6 + o) * 0.85), 0.15, 56, 5)),
    ...Array.from({ length: 13 }, (_, i) => {
      const t = (i + 0.5) / 13;
      const a = t * TAU * 1.6;
      return tube((s) => new Vector3(Math.cos(a) * 0.72 * (1 - 2 * s), (t - 0.5) * 4, Math.sin(a) * 0.72 * (1 - 2 * s)), 0.055, 7, 3, () => i % 3 === 1);
    }).flat(),
  ],
  /** Real estate: a tower that turns as it rises. */
  tower: () =>
    surface(
      (u, v) => {
        const a = u * TAU;
        const s = 1 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))) ;
        const w = 0.62 - v * 0.14;
        const twist = v * 1.25;
        const x = Math.cos(a) * s * w;
        const z = Math.sin(a) * s * w;
        return [x * Math.cos(twist) - z * Math.sin(twist), v * 3.9 - 1.95, x * Math.sin(twist) + z * Math.cos(twist)];
      },
      26,
      22,
      (u, v) => (Math.floor(u * 26) * 5 + Math.floor(v * 22) * 3) % 11 === 0,
      -1,
    ),
  /** E-commerce: a parcel with something glowing inside. */
  parcel: () => [
    ...box([0, -0.35, 0], [2.1, 1.5, 2.1], 0.27, false, "+y"),
    ...sphere(0, 0.62, 0, 0.5, 80, true),
    ...turn(box([0, 0, 0], [2.1, 0.06, 0.95], 0.27, false, "+x-x+z-z-y"), X, -0.75, new Vector3(0, 0.72, 1.4)),
    ...turn(box([0, 0, 0], [2.1, 0.06, 0.95], 0.27, false, "+x-x+z-z-y"), X, 0.75, new Vector3(0, 0.72, -1.4)),
  ],
  /** Finance: columns of coins, each a little taller. */
  coins: () =>
    [0, 1, 2, 3].flatMap((i) => {
      const x = -1.5 + i;
      const layers = 2 + i * 2 + (i === 3 ? 1 : 0);
      return [
        ...surface((u, v) => [x + Math.cos(u * TAU) * 0.42, -1.35 + v * layers * 0.3, Math.sin(u * TAU) * 0.42], 13, layers, (_, v) => i === 3 && v > 1 - 1 / layers, -1),
        ...Array.from({ length: 7 }, (_, k) => ({
          p: new Vector3(x + (k ? Math.cos((k / 6) * TAU) * 0.24 : 0), -1.35 + layers * 0.3, k ? Math.sin((k / 6) * TAU) * 0.24 : 0),
          n: new Vector3(0, 1, 0),
          lit: i === 3,
        })),
      ];
    }),
  /** Education: an open book. */
  book: () =>
    turn(
      [0, 1, 2].flatMap((k) =>
        [-1, 1].flatMap((s) =>
          surface(
            (u, v) => {
              const x = 0.06 + u * 1.75;
              return [s * x, Math.sin(Math.min(1, u * 1.15) * Math.PI) * (0.34 - k * 0.1) - k * 0.16 + u * 0.12, (v - 0.5) * 2.4];
            },
            9,
            12,
            (u, v) => k === 0 && Math.floor(v * 12) % 3 === 1 && u > 0.12 && u < (Math.floor(v * 12) % 2 ? 0.8 : 0.6),
            -s,
          ),
        ),
      ),
      X,
      0.75,
    ),
  /** Professional services: a colonnade. */
  columns: () => [
    ...[-1.4, -0.47, 0.47, 1.4].flatMap((x, i) => surface((u, v) => [x + Math.cos(u * TAU) * 0.22, v * 2.1 - 1.15, Math.sin(u * TAU) * 0.22], 8, 11, () => i === 2, -1)),
    ...box([0, 1.13, 0], [3.5, 0.3, 0.8], 0.25),
    ...box([0, -1.3, 0], [3.5, 0.24, 0.8], 0.25),
    ...box([0, -1.55, 0], [3.9, 0.24, 1.1], 0.25),
  ],
  /** Product: a curved screen with live bars. */
  screen: () =>
    surface(
      (u, v) => {
        const a = (u - 0.5) * 1.7;
        return [Math.sin(a) * 2.35, (v - 0.5) * 2.5, 1.7 - Math.cos(a) * 1.7];
      },
      22,
      15,
      (u, v) => {
        const col = Math.floor(u * 22);
        return col % 4 > 1 && col > 1 && v > 0.12 && v < 0.12 + [0.3, 0.5, 0.42, 0.66, 0.78, 0.6][Math.floor(col / 4)];
      },
    ),
  /** Process: a loop that returns improved. */
  loop: () => {
    const k = 0.6;
    return tube((t) => new Vector3(k * (Math.sin(t * TAU) + 2 * Math.sin(2 * t * TAU)), k * (Math.cos(t * TAU) - 2 * Math.cos(2 * t * TAU)), -k * Math.sin(3 * t * TAU) * 1.3), 0.23, 108, 6, (u) => u < 0.2);
  },
  /** FAQs: the question itself. */
  question: () => glyphPlates("question"),
  /** Contact: a signal leaving its source. */
  signal: () => [
    ...sphere(-1.2, -1.1, 0, 0.42, 62, true),
    ...[1.15, 1.95, 2.75].flatMap((R, k) => tube((t) => new Vector3(-1.2 + Math.cos(t * 1.5) * R, -1.1 + Math.sin(t * 1.5) * R, 0), 0.2, 11 + k * 8, 7)),
  ],
  /** Get started: forward. */
  arrow: () =>
    [0, 1, 2].flatMap((k) =>
      [1, -1].flatMap((s) =>
        turn(box([0, 0, 0], [1.75, 0.36, 0.36], 0.24, k === 2), Z, -s * 0.8, new Vector3(-1.05 + k * 0.95, s * 0.58, 0)),
      ),
    ),
  /** 404: a zero with a piece adrift. */
  broken: () => {
    const plates = turn(ring(1.4, 0.38, 54, 9), Y, 0.35);
    return plates.map((q, i) => {
      const a = Math.atan2(q.p.y, q.p.x);
      if (a < 0.1 || a > 1.15) return q;
      const drift = 0.5 + ((i * 37) % 50) / 34;
      return { p: q.p.clone().multiplyScalar(1 + drift * 0.42).add(new Vector3(0, 0, Math.sin(i * 7) * 0.5)), n: q.n.clone().applyAxisAngle(X, drift * 2), lit: i % 2 === 0 };
    });
  },
} satisfies Record<string, () => Plate[]>;

function glyphPlates(name: Parameters<typeof glyphShape>[0]): Plate[] {
  const plates: Plate[] = [];
  for (let y = -11; y <= 11; y++)
    for (let x = -11; x <= 11; x++) {
      const px = (x + (y % 2 ? 0.5 : 0)) / 11;
      const py = y / 11;
      if (!glyphShape(name)(px, py * 0.94)) continue;
      for (const s of [1, -1]) plates.push({ p: new Vector3(px * 2.3, -py * 2, s * 0.2), n: new Vector3(0, 0, s), lit: (x + y) % 3 === 0 });
    }
  return plates;
}

export type FormName = keyof typeof FORMS;

/** Forms that read best from the front sway instead of spinning. */
export const FACING: ReadonlySet<FormName> = new Set<FormName>(["question", "arrow", "screen", "book", "signal", "coins", "bloom", "loop", "columns", "belt", "broken", "ripple"]);
/** Plate radius, tuned to each form's density. */
export const PLATE: Partial<Record<FormName, number>> = { cube: 0.155, frame: 0.128, bloom: 0.115, helix: 0.105, tower: 0.125, city: 0.135, parcel: 0.145, book: 0.115, columns: 0.12, orbit: 0.115, screen: 0.115, question: 0.115, coins: 0.12, arrow: 0.13, ripple: 0.112, spiral: 0.1, loop: 0.125, belt: 0.125, link: 0.12, broken: 0.125, signal: 0.1 };
