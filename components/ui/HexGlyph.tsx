/** A disc of metal plates that light up to draw a symbol. Coordinates run from -1 to 1. */

type Shape = (x: number, y: number) => boolean;

const line = (x: number, y: number, x1: number, y1: number, x2: number, y2: number, w = 0.12) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const t = Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(x - x1 - t * dx, y - y1 - t * dy) < w;
};
const ring = (x: number, y: number, cx: number, cy: number, r: number, w = 0.1) => Math.abs(Math.hypot(x - cx, y - cy) - r) < w;
const disc = (x: number, y: number, cx: number, cy: number, r: number) => Math.hypot(x - cx, y - cy) < r;

const SHAPES = {
  question: (x, y) => (ring(x, y, 0, -0.28, 0.34) && !(x < 0 && y > -0.24)) || line(x, y, 0, 0.08, 0, 0.24, 0.1) || disc(x, y, 0, 0.6, 0.12),
  arrow: (x, y) => line(x, y, -0.62, 0, 0.6, 0) || line(x, y, 0.62, 0, 0.12, -0.5) || line(x, y, 0.62, 0, 0.12, 0.5),
  lock: (x, y) =>
    (Math.abs(x) < 0.5 && y > -0.08 && y < 0.62 && !disc(x, y, 0, 0.26, 0.12)) || (ring(x, y, 0, -0.28, 0.32) && y < -0.24) || (Math.abs(Math.abs(x) - 0.32) < 0.1 && y >= -0.28 && y < 0),
  plug: (x, y) => (Math.abs(Math.abs(x) - 0.24) < 0.09 && y > -0.68 && y < -0.24) || (Math.abs(x) < 0.5 && y > -0.24 && y < 0) || (disc(x, y, 0, 0, 0.5) && y >= 0) || (Math.abs(x) < 0.09 && y > 0.4 && y < 0.8),
  pause: (x, y) => Math.abs(Math.abs(x) - 0.3) < 0.17 && Math.abs(y) < 0.52,
  person: (x, y) => disc(x, y, 0, -0.34, 0.27) || (Math.hypot(x / 0.58, (y - 0.62) / 0.52) < 1 && y < 0.62),
  steps: (x, y) => y < 0.56 && ((Math.abs(x + 0.44) < 0.15 && y > 0.18) || (Math.abs(x) < 0.15 && y > -0.18) || (Math.abs(x - 0.44) < 0.15 && y > -0.56)),
  pen: (x, y) => line(x, y, -0.3, 0.32, 0.42, -0.44, 0.17) || line(x, y, -0.56, 0.6, -0.36, 0.38, 0.08) || (Math.abs(y - 0.66) < 0.07 && x > -0.1 && x < 0.6),
  chat: (x, y) => (Math.abs(x) < 0.62 && y > -0.5 && y < 0.22 && !((disc(x, y, -0.3, -0.14, 0.1) || disc(x, y, 0, -0.14, 0.1) || disc(x, y, 0.3, -0.14, 0.1)))) || (x > -0.42 && x < 0.02 && y >= 0.22 && y < 0.22 + (0.02 - x) * 1.1),
  mail: (x, y) => Math.abs(x) < 0.66 && Math.abs(y) < 0.46 && Math.abs(y + 0.4 - (0.66 - Math.abs(x)) * 0.8) > 0.09,
  check: (x, y) => line(x, y, -0.5, 0.02, -0.14, 0.4, 0.13) || line(x, y, -0.14, 0.4, 0.54, -0.42, 0.13),
} satisfies Record<string, Shape>;

export type GlyphName = keyof typeof SHAPES;
export const glyphShape = (name: GlyphName): Shape => SHAPES[name];

const COLS = 25;
const W = 100 / COLS;
const ROW = W * 0.866;
const RADIUS = W * 0.53;
const METAL = ["#13161b", "#171a20", "#1c2027", "#22262e"];
const LIGHT = ["#2f6bff", "#4a7fff", "#7aa2ff", "#dbe5ff"];

const HEX = Array.from({ length: 6 }, (_, i) => {
  const a = (Math.PI / 3) * i + Math.PI / 6;
  return `${(RADIUS * Math.cos(a)).toFixed(2)},${(RADIUS * Math.sin(a)).toFixed(2)}`;
}).join(" ");

const plates = Array.from({ length: Math.ceil(100 / ROW) + 1 }, (_, row) =>
  Array.from({ length: COLS + 1 }, (_, col) => {
    const cx = col * W + (row % 2 ? W / 2 : 0);
    const cy = row * ROW;
    return { cx, cy, x: (cx - 50) / 50, y: (cy - 50) / 50, tone: (row * 7 + col * 13 + ((row * col) % 5)) % 4 };
  }),
)
  .flat()
  .filter((p) => Math.hypot(p.x, p.y) < 0.96);

export function HexGlyph({ name, className = "" }: { name: GlyphName; className?: string }) {
  const lit: Shape = SHAPES[name];
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {plates.map((p) => (
        <polygon
          key={`${p.cx}-${p.cy}`}
          points={HEX}
          transform={`translate(${p.cx.toFixed(2)} ${p.cy.toFixed(2)})`}
          className="fill-(--c) transition-[fill] delay-(--t) duration-500 hover:fill-ultra hover:delay-0 hover:duration-75 motion-reduce:transition-none"
          style={
            {
              "--c": (lit(p.x, p.y) ? LIGHT : METAL)[p.tone],
              "--t": `${Math.round((p.x + p.y + 2) * 110)}ms`,
            } as React.CSSProperties
          }
        />
      ))}
    </svg>
  );
}
