const LINE = "#7d95d6";
const BLUE = "#2f6bff";
const PALE = "#dfe7ff";
const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

const hex = (x: number, y: number, r: number) => Array.from({ length: 6 }, (_, i) => `${(x + r * Math.sin((i * Math.PI) / 3)).toFixed(1)},${(y - r * Math.cos((i * Math.PI) / 3)).toFixed(1)}`).join(" ");
const Hex = ({ x, y, r, fill = BLUE, at = 0, ...rest }: { x: number; y: number; r: number; fill?: string; at?: number } & React.SVGProps<SVGPolygonElement>) => <polygon points={hex(x, y, r)} fill={fill} className="fade-in" style={d(at)} {...rest} />;
const Wire = ({ path, at = 0, lit }: { path: string; at?: number; lit?: boolean }) => <path d={path} pathLength={1} className="draw" style={d(at)} fill="none" stroke={lit ? BLUE : LINE} strokeWidth={lit ? 3 : 1.5} strokeOpacity={lit ? 1 : 0.6} />;
const Pulse = ({ path, wait = 0 }: { path: string; wait?: number }) => (
  <circle r="4.5" fill="#fff" className="motion-reduce:hidden">
    <animateMotion dur="3s" begin={`${-wait}s`} repeatCount="indefinite" path={path} />
  </circle>
);
/** A small page with a few lines of writing on it. */
const Sheet = ({ x, y, w = 110, h = 86, at = 0, solid }: { x: number; y: number; w?: number; h?: number; at?: number; solid?: boolean }) => (
  <g className="fade-in" style={d(at)}>
    <rect x={x} y={y} width={w} height={h} rx="8" fill={solid ? PALE : "#14235a"} stroke={solid ? "none" : LINE} strokeOpacity="0.6" strokeWidth="1.5" />
    {[0.5, 0.72, 0.6].map((k, i) => (
      <rect key={i} x={x + 16} y={y + h * 0.26 + i * h * 0.2} width={(w - 32) * k + 12} height="5" rx="2.5" fill={i ? (solid ? "#9db2ea" : LINE) : solid ? BLUE : PALE} fillOpacity={i && !solid ? 0.55 : 1} />
    ))}
  </g>
);

/** Three systems, typed into by hand, become one flow. */
function Joined() {
  const paths = [70, 197, 324].map((y) => `M170 ${y}C260 ${y} 250 197 330 197`);
  const out = "M330 197H470";
  return (
    <>
      {paths.map((p, i) => (
        <Wire key={p} path={p} at={0.2 + i * 0.1} />
      ))}
      <Wire path={out} at={0.6} lit />
      {[27, 154, 281].map((y, i) => (
        <Sheet key={y} x={60} y={y} at={i * 0.1} />
      ))}
      {paths.map((p, i) => (
        <Pulse key={p} path={p} wait={i} />
      ))}
      <Hex x={330} y={197} r={44} at={0.45} />
      <path d="m312 198 13 13 25-27" fill="none" stroke="#fff" strokeWidth="5" />
      <Sheet x={470} y={132} w={122} h={130} at={0.7} solid />
    </>
  );
}

/** Ten past three in the morning, and the reply is already there. */
function Awake() {
  return (
    <>
      {[150, 112].map((r, i) => (
        <circle key={r} cx="320" cy="197" r={r} fill="none" stroke={LINE} strokeOpacity={0.5 - i * 0.15} strokeWidth="1.5" className="fade-in" />
      ))}
      <path d="M320 47A150 150 0 0 1 463 243" pathLength={1} className="draw" style={d(0.2)} fill="none" stroke={BLUE} strokeWidth="4" />
      <Hex x={463} y={243} r={12} fill="#fff" at={0.8} />
      <text x="320" y="196" textAnchor="middle" dominantBaseline="central" fill="#fff" fontSize="56" className="display fade-in">
        03:12
      </text>
      <g className="fade-in" style={d(0.4)}>
        <path d="M62 78h156a14 14 0 0 1 14 14v36a14 14 0 0 1-14 14H76l-14 14z" fill={PALE} />
        <text x="84" y="117" fill="#0b1430" fontSize="19" fontWeight="600">
          Are you open?
        </text>
      </g>
      <g className="fade-in" style={d(0.75)}>
        <path d="M424 262h154v74l-14-14H424a14 14 0 0 1-14-14v-32a14 14 0 0 1 14-14z" fill={BLUE} />
        <text x="430" y="299" fill="#fff" fontSize="19" fontWeight="600">
          I am. Ask away.
        </text>
      </g>
    </>
  );
}

/** Many possible routes, one chosen a step at a time. */
function Route() {
  const cols = [[197], [97, 197, 297], [57, 137, 217, 317], [117, 237]];
  const xs = [80, 230, 380, 530];
  const curve = (a: number, b: number, i: number) => `M${xs[i]} ${a}C${xs[i] + 75} ${a} ${xs[i] + 75} ${b} ${xs[i + 1]} ${b}`;
  const lit = [curve(197, 97, 0), curve(97, 217, 1), curve(217, 117, 2)];
  return (
    <>
      {cols.slice(0, -1).flatMap((col, i) => col.flatMap((a) => cols[i + 1].map((b) => <Wire key={`${i}${a}${b}`} path={curve(a, b, i)} at={i * 0.15} />)))}
      {lit.map((p, i) => (
        <Wire key={p} path={p} at={0.5 + i * 0.25} lit />
      ))}
      {cols.flatMap((col, i) => col.map((y) => <Hex key={`${i}${y}`} x={xs[i]} y={y} r={13} fill="#14235a" stroke={LINE} strokeWidth="1.5" at={i * 0.1} />))}
      {[197, 97, 217, 117].map((y, i) => (
        <Hex key={i} x={xs[i]} y={y} r={i === 3 ? 34 : 22} at={0.5 + i * 0.25} />
      ))}
      <path d="m516 118 10 10 19-21" fill="none" stroke="#fff" strokeWidth="4.5" />
      <Pulse path={lit.join("").replace(/(?!^)M[\d.]+ [\d.]+/g, "")} />
    </>
  );
}

/** One set of facts, several finished pieces. */
function Drafts() {
  const paths = [72, 197, 322].map((y) => `M210 197C300 197 290 ${y} 390 ${y}`);
  return (
    <>
      {paths.map((p, i) => (
        <Wire key={p} path={p} at={0.3 + i * 0.12} lit={i === 1} />
      ))}
      <Sheet x={70} y={112} w={140} h={170} solid />
      {paths.map((p, i) => (
        <Pulse key={p} path={p} wait={i * 0.9} />
      ))}
      <Sheet x={390} y={27} w={180} at={0.5} />
      <Sheet x={390} y={154} w={130} at={0.62} />
      <Sheet x={390} y={281} w={88} at={0.74} />
    </>
  );
}

/** Everything already in place, and the one piece made to fit between. */
function Fitted() {
  const ring = Array.from({ length: 6 }, (_, i) => [320 + 108 * Math.cos((i * Math.PI) / 3), 197 + 108 * Math.sin((i * Math.PI) / 3)]);
  const outer = [[104, 197], [536, 197], [158, 103.5], [482, 291]];
  return (
    <>
      {outer.map(([x, y], i) => (
        <Hex key={i} x={x} y={y} r={56} fill="none" stroke={LINE} strokeOpacity="0.28" strokeWidth="1.5" at={0.3} />
      ))}
      {ring.map(([x, y], i) => (
        <Hex key={i} x={x} y={y} r={56} fill="#14235a" stroke={LINE} strokeOpacity="0.7" strokeWidth="1.5" at={i * 0.06} />
      ))}
      <polygon points={hex(320, 197, 61)} fill="none" stroke={PALE} strokeWidth="2" strokeDasharray="6 7" />
      <g className="rise-in">
        <polygon points={hex(320, 197, 53)} fill={BLUE} />
        <path d="m300 198 14 14 27-30" fill="none" stroke="#fff" strokeWidth="5.5" />
      </g>
    </>
  );
}

/** Plenty of directions. A needle that settles on one. */
function Compass() {
  return (
    <>
      {[160, 115, 70].map((r, i) => (
        <circle key={r} cx="320" cy="197" r={r} fill="none" stroke={LINE} strokeOpacity={0.35 + i * 0.12} strokeWidth="1.5" />
      ))}
      {Array.from({ length: 24 }, (_, i) => (
        <path key={i} d={`M320 ${i % 6 ? 45 : 37}V57`} stroke={PALE} strokeOpacity={i % 6 ? 0.4 : 1} strokeWidth="2" transform={`rotate(${i * 15} 320 197)`} />
      ))}
      {[[208, 122], [246, 291], [410, 270], [352, 98], [214, 214], [395, 187]].map(([x, y], i) => (
        <Hex key={i} x={x} y={y} r={11} fill="#14235a" stroke={LINE} strokeWidth="1.5" at={i * 0.05} />
      ))}
      <g transform="rotate(48 320 197)">
        <g className="settle" style={{ transformOrigin: "320px 197px" }}>
          <path d="M320 92 338 197H302z" fill={BLUE} />
          <path d="M320 302 338 197H302z" fill={PALE} />
        </g>
      </g>
      <circle cx="320" cy="197" r="9" fill="#0b1430" />
      <Hex x={439} y={90} r={24} at={0.7} />
      <path d="m429 91 7 7 14-15" fill="none" stroke="#fff" strokeWidth="4" />
    </>
  );
}

const pictures = [Joined, Awake, Route, Drafts, Fitted, Compass];

/** The drawing beside each answer, in the order of the needs. */
export function NeedArt({ index }: { index: number }) {
  const Picture = pictures[index];
  return (
    <svg viewBox="40 20 560 354" className="size-full" aria-hidden="true">
      <Picture />
    </svg>
  );
}
