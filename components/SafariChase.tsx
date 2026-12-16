/* ---------- Safari chase strip ----------
   A decorative band between the stats and the safari grid: a leopard bounds
   across the grass while a safari jeep follows, its guests snapping photos.
   Pure SVG + CSS animation (see `.chase` in globals.css), so it costs no JS. */

// Small seeded PRNG so the grass is identical on server and client (no hydration mismatch).
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const W = 1440; // grass viewBox width
const H = 60; // grass viewBox height
const CLUMPS = 8; // blades are split into clumps that sway out of step

function grassClumps(seed: number, minH: number, maxH: number, density: number) {
  const r = rng(seed);
  const clumps: string[] = Array.from({ length: CLUMPS }, () => "");
  for (let x = 0; x < W; x += density + r() * density) {
    const tuft = 2 + Math.floor(r() * 3);
    for (let b = 0; b < tuft; b++) {
      const bx = x + b * 3;
      const h = minH + r() * (maxH - minH);
      const lean = (r() - 0.35) * 14;
      const tipX = bx + lean;
      const tipY = H - h;
      clumps[Math.min(CLUMPS - 1, Math.floor((bx / W) * CLUMPS))] +=
        `M${bx.toFixed(1)} ${H}Q${(bx + lean * 0.3).toFixed(1)} ${(H - h * 0.55).toFixed(1)} ${tipX.toFixed(1)} ${tipY.toFixed(1)}` +
        `Q${(bx + lean * 0.4 + 3).toFixed(1)} ${(H - h * 0.5).toFixed(1)} ${(bx + 4).toFixed(1)} ${H}Z`;
    }
  }
  return clumps;
}

function trackPath() {
  // A gently wavy dirt line, like the sketch.
  let d = `M0 ${H}L0 30`;
  for (let x = 0; x <= W; x += 20) {
    const y = 30 + Math.sin(x / 47) * 2.5 + Math.sin(x / 13) * 1.2;
    d += `L${x} ${y.toFixed(1)}`;
  }
  return d + `L${W} ${H}Z`;
}

const backGrass = grassClumps(7, 14, 40, 9);
const frontGrass = grassClumps(23, 10, 34, 8);
const track = trackPath();

function Grass({ clumps, className }: { clumps: string[]; className: string }) {
  return (
    <svg className={`chase__grass ${className}`} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden>
      {clumps.map((d, i) => (
        <path key={i} d={d} style={{ animationDelay: `${-i * 0.37}s` }} />
      ))}
    </svg>
  );
}

/* ---------- Leopard ----------
   Side view, facing right, drawn from reference photos of a walking leopard:
   long low body, deep chest, tucked waist, high shoulder blades, head carried
   low, and a long tail that hangs and curls up at the tip. The coat is shaded
   dark along the spine to a cream belly, and covered in irregular rosettes
   (clusters of black blotches around a darker tawny centre) generated from a
   seeded PRNG so server and client render the same markup.

   Each leg has two jointed segments animated separately, and the legs follow
   a cat's lateral-sequence walk: left hind, left fore, right hind, right fore,
   a quarter-cycle apart. The shoulder blade rises and falls with the near
   foreleg, the way a real cat's scapula rolls when it walks. */

const GAIT = 1.1; // seconds per full stride; keep in sync with --gait in globals.css

const BODY =
  "M84 50C96 42 116 42 136 46C156 50 172 44 188 38C198 34 210 36 218 42C228 48 236 54 244 60L248 78C240 84 232 88 226 92C220 98 210 101 198 100C178 98 160 94 142 94C128 94 118 97 108 99C96 100 84 98 78 90C70 80 72 60 84 50Z";
// The head is drawn in its own 100-unit local space (nose at x≈100) and
// placed with HEAD_AT, which keeps the facial detail easy to read and tweak.
const HEAD_AT = "translate(240 47) scale(0.52)";
const HEAD =
  "M-6 34C2 22 14 14 30 10C40 8 48 8 54 10C66 12 78 20 88 30C93 35 97 40 99 46C100 50 99 54 96 56C98 60 98 66 94 70C90 74 84 76 78 75C80 79 78 84 72 85C60 87 44 86 32 84C18 82 4 76-6 66Z";
// front profile only (brow, nose bridge, lip, chin): outlined so the face reads crisply
const PROFILE = "M50 9.5C64 11 77 19 88 30C93 35 97 40 99 46C100 50 99 54 96 56C98 60 98 66 94 70C90 74 84 76 78 75C80 79 78 84 72 85";
const TAIL = "M84 54C64 58 52 72 46 88C40 102 30 110 20 104C12 99 12 90 18 86";

const f = (n: number) => n.toFixed(1);

// An irregular, rounded blob: the building block of every spot.
function blob(r: () => number, cx: number, cy: number, rx: number, ry: number, rot: number) {
  const n = 7;
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const k = 0.72 + r() * 0.5;
    const x = Math.cos(a) * rx * k;
    const y = Math.sin(a) * ry * k;
    return [cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)];
  });
  const mid = (i: number) => {
    const [x1, y1] = pts[i % n];
    const [x2, y2] = pts[(i + 1) % n];
    return [(x1 + x2) / 2, (y1 + y2) / 2];
  };
  let d = `M${f(mid(0)[0])} ${f(mid(0)[1])}`;
  for (let i = 1; i <= n; i++) {
    const [px, py] = pts[i % n];
    const [mx, my] = mid(i);
    d += `Q${f(px)} ${f(py)} ${f(mx)} ${f(my)}`;
  }
  return d + "Z";
}

// Coat pattern for the torso: rosettes on the flanks (an irregular tawny
// centre ringed by a broken black outline), small solid spots along the spine
// and on the belly.
type Rosette = { d: string; w: number; dash: string; off: number };
const coat = (() => {
  const r = rng(11);
  const rosettes: Rosette[] = [];
  let dots = "";
  for (let y = 38; y < 104; y += 8.8) {
    const row = Math.round((y - 38) / 8.8);
    for (let x = 68 + (row % 2) * 6; x < 252; x += 11.5) {
      const cx = x + (r() - 0.5) * 8;
      const cy = y + (r() - 0.5) * 6;
      if (r() < 0.08) continue;
      if (cy < 49 || cy > 87 || cx > 222) {
        // spine band, belly and neck: small solid spots
        const s = cy > 87 ? 1.7 + r() * 0.8 : 2;
        dots += blob(r, cx, cy, s + r() * 1.3, s * 0.75 + r() * 0.8, r() * 3);
        if (cy < 49 && r() < 0.6) dots += blob(r, cx + 5, cy + 2 * (r() - 0.5), 1.4, 1.1, r() * 3);
        continue;
      }
      const R = 3.5 + r() * 1.7 - (Math.abs(cy - 70) / 22) * 1.1;
      const a = 2 + r() * 4, b = 1 + r() * 1.6, c = 2 + r() * 3.5, e = 1.2 + r() * 2;
      rosettes.push({
        d: blob(r, cx, cy, R * (0.85 + r() * 0.35), R * (0.62 + r() * 0.25), (r() - 0.5) * 1.2),
        w: 1.3 + r() * 0.7,
        dash: `${a.toFixed(1)} ${b.toFixed(1)} ${c.toFixed(1)} ${e.toFixed(1)}`,
        off: r() * 10,
      });
    }
  }
  return { rosettes, dots };
})();

const headSpots = (() => {
  const r = rng(5);
  let d = "";
  // forehead and crown: small, dense freckles that shrink towards the nose bridge
  for (let i = 0; i < 46; i++) {
    const x = 16 + r() * 56;
    const y = 12 + r() * 16 + (x - 16) * 0.12;
    if (y < 10 + Math.max(0, (x - 54) * 0.6) + 3) continue; // stay inside the brow line
    if (Math.hypot(x - 66, y - 29) < 10) continue; // keep the eye clear
    const k = 1.5 - (x - 16) / 80;
    d += blob(r, x, y, k * (0.9 + r() * 0.5), k * (0.75 + r() * 0.4), r() * 3);
  }
  // cheeks: three curved rows of spots running back from below the eye
  for (let row = 0; row < 3; row++) {
    for (let x = 62 - row * 4; x > 18; x -= 5.5 + r() * 1.5) {
      const y = 42 + row * 8 + (62 - x) * 0.12 + (r() - 0.5) * 2;
      const k = 1.3 + (62 - x) / 45;
      d += blob(r, x, y, k * (0.9 + r() * 0.4), k * (0.7 + r() * 0.3), r() * 3);
    }
  }
  // behind the jaw and on the nape: larger, irregular spots
  for (let i = 0; i < 10; i++) {
    const x = 8 + r() * 14;
    const y = 30 + r() * 40;
    d += blob(r, x, y, 2 + r() * 1.4, 1.5 + r(), r() * 3);
  }
  return d;
})();

// whisker-pad spots: neat rows on the white muzzle
const whiskerDots = (() => {
  let d = "";
  for (let row = 0; row < 4; row++) {
    for (let i = 0; i < 4 - (row === 3 ? 1 : 0); i++) {
      const x = 82 + i * 3.6 + row * 0.6;
      const y = 57 + row * 3.6 + i * 0.5;
      d += `M${f(x)} ${f(y)}m-0.7 0a0.7 0.62 0 1 0 1.4 0a0.7 0.62 0 1 0-1.4 0`;
    }
  }
  return d;
})();

const tailSpots = (() => {
  const r = rng(17);
  // sample the tail centreline and drop blotches along it
  const pts: [number, number][] = [
    [74, 56], [64, 60], [56, 67], [51, 75], [47, 84], [43, 93], [37, 101], [30, 106], [23, 105], [17, 99],
  ];
  return pts.map(([x, y], i) => blob(r, x, y + (i % 2 ? 2 : -2), 2.6, 1.8, r() * 3)).join("");
})();

type LegKind = "fore" | "hind";
const LEG = {
  hind: {
    // heavy thigh that melts into the haunch, then a long hock angled back and a broad paw
    up: "M-19-16C-22 4-14 20-6 30A6 6 0 0 0 6 30C10 18 15 2 13-16Z",
    len: 30,
    lo: "M-5 0A5 5 0 0 1 5 0L4.6 23.5C6.5 25.4 9.5 26 11.6 27.2C13.6 28.4 12.8 31 9.5 31L-2.5 31C-5 31-5.6 28.5-4.8 26Z",
  },
  fore: {
    // shoulder muscle tapering to a slim forearm, wrist, then a large round paw
    up: "M-14-18C-15 0-10 14-5.5 26A5.5 5.5 0 0 0 5.5 26C7.5 14 10 0 10-18Z",
    len: 26,
    lo: "M-4.8 0A4.8 4.8 0 0 1 4.8 0L4.4 22.5C6.5 24.4 10 25.2 12.2 26.6C14.2 28 13.4 31 10 31L-2.5 31C-5.2 31-6 28.5-5 26.5C-4.4 24-4.2 21-4.2 18Z",
  },
};

// Solid spots that shrink towards the paw. They start below the top of each
// segment so nothing floats on the transparent fade where a thigh meets the body.
const legSpots = (() => {
  const r = rng(29);
  const make = (from: number, h: number, w: number, size: number) => {
    let d = "";
    for (let y = from; y < h; y += 3.4) {
      const k = 1 - (y - from) / (h * 1.5);
      d += blob(r, (r() - 0.5) * w * k, y, size * k, size * 0.72 * k, r() * 3);
      if (r() < 0.5) d += blob(r, (r() - 0.5) * w * k, y + 1.7, size * 0.7 * k, size * 0.55 * k, r() * 3);
    }
    return d;
  };
  return { hindUp: make(4, 28, 18, 2.2), foreUp: make(0, 24, 12, 1.8), lo: make(3, 21, 6, 1.35) };
})();

function Leg({ x, y, kind, phase, far }: { x: number; y: number; kind: LegKind; phase: number; far?: boolean }) {
  const L = LEG[kind];
  const delay = { animationDelay: `${(-phase * GAIT).toFixed(3)}s` };
  const tone = far ? "-far" : "";
  return (
    <g transform={`translate(${x} ${y})`} className={far ? "leopard__leg leopard__leg--far" : "leopard__leg"}>
      <g className={`leopard__${kind}-up`} style={delay}>
        <g transform={`translate(0 ${L.len})`}>
          <g className={`leopard__${kind}-lo`} style={delay}>
            <path d={L.lo} fill={`url(#leo-lo${tone})`} className="leopard__edge" />
            <path d={legSpots.lo} className="leopard__ink" />
            <path d="M6 31V28.2M9 31V28.6" className="leopard__toe" />
          </g>
        </g>
        {/* upper segment drawn last so its rounded end covers the joint */}
        <path d={L.up} fill={`url(#leo-up${tone})`} />
        <path d={kind === "hind" ? legSpots.hindUp : legSpots.foreUp} className="leopard__ink" />
      </g>
    </g>
  );
}

function Leopard() {
  return (
    <svg className="leopard" viewBox="0 0 300 130" aria-hidden>
      <defs>
        {/* userSpaceOnUse so the body, shoulder blade and neck share one continuous shade */}
        <linearGradient id="leo-coat" gradientUnits="userSpaceOnUse" x1="0" y1="34" x2="0" y2="101">
          <stop offset="0" stopColor="#9c5f22" />
          <stop offset="0.22" stopColor="#c98a3c" />
          <stop offset="0.5" stopColor="#dba75c" />
          <stop offset="0.74" stopColor="#e8c48a" />
          <stop offset="0.9" stopColor="#f3e3c4" />
          <stop offset="1" stopColor="#f6ecd6" />
        </linearGradient>
        <linearGradient id="leo-headfill" gradientUnits="userSpaceOnUse" x1="0" y1="4" x2="0" y2="88">
          <stop offset="0" stopColor="#a96b2a" />
          <stop offset="0.3" stopColor="#c98d40" />
          <stop offset="0.55" stopColor="#dba85d" />
          <stop offset="0.8" stopColor="#e8c88f" />
          <stop offset="1" stopColor="#f2e2c3" />
        </linearGradient>
        <radialGradient id="leo-iris" cx="0.45" cy="0.45" r="0.6">
          <stop offset="0" stopColor="#f0d470" />
          <stop offset="0.55" stopColor="#d4a53a" />
          <stop offset="1" stopColor="#9a6a1c" />
        </radialGradient>
        <radialGradient id="leo-cheekglow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#f6e6c6" stopOpacity="0.7" />
          <stop offset="1" stopColor="#f6e6c6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="leo-head-fade-g" gradientUnits="userSpaceOnUse" x1="-6" y1="0" x2="16" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" stopOpacity="1" />
        </linearGradient>
        <mask id="leo-head-fade" maskUnits="userSpaceOnUse" x="-20" y="-10" width="140" height="110">
          <rect x="-20" y="-10" width="140" height="110" fill="url(#leo-head-fade-g)" />
        </mask>
        <clipPath id="leo-head-clip">
          <path d={HEAD} />
        </clipPath>
        {/* leg tops fade out so each thigh and shoulder melts into the torso */}
        <linearGradient id="leo-up" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d49c52" stopOpacity="0" />
          <stop offset="0.3" stopColor="#d6a057" />
          <stop offset="1" stopColor="#ddaf6c" />
        </linearGradient>
        <linearGradient id="leo-lo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ddaf6c" />
          <stop offset="0.65" stopColor="#e6c48e" />
          <stop offset="1" stopColor="#eed7ad" />
        </linearGradient>
        <linearGradient id="leo-up-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a56d2c" />
          <stop offset="1" stopColor="#b07c3e" />
        </linearGradient>
        <linearGradient id="leo-lo-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b07c3e" />
          <stop offset="1" stopColor="#bf9862" />
        </linearGradient>
        <radialGradient id="leo-sheen" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff3d6" stopOpacity="0.38" />
          <stop offset="1" stopColor="#fff3d6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="leo-shadow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#3a2412" stopOpacity="0.32" />
          <stop offset="1" stopColor="#3a2412" stopOpacity="0" />
        </radialGradient>
        <clipPath id="leo-clip">
          <path d={BODY} />
        </clipPath>
      </defs>

      <ellipse cx="160" cy="124" rx="98" ry="6" fill="url(#leo-shadow)" />

      <g className="leopard__all">
        {/* far side legs sit behind the body, in shadow */}
        <Leg x={112} y={64} kind="hind" phase={0.5} far />
        <Leg x={216} y={66} kind="fore" phase={0.75} far />

        <g className="leopard__tail">
          <path d={TAIL} className="leopard__tail-fur" />
          <path d={TAIL} className="leopard__tail-under" />
          <path d={tailSpots} className="leopard__ink" />
          <path d="M23 105C16 103 12 96 15 89C16 87 17 86 18 86" className="leopard__tail-tip" />
        </g>

        {/* shoulder blade: rolls up and down above the near foreleg */}
        <path d="M182 46C188 34 204 30 216 40C214 46 200 48 182 46Z" fill="url(#leo-coat)" className="leopard__scapula leopard__edge" />

        <path d={BODY} fill="url(#leo-coat)" className="leopard__edge" />
        <g clipPath="url(#leo-clip)">
          <ellipse cx="200" cy="64" rx="26" ry="20" fill="url(#leo-sheen)" />
          <ellipse cx="98" cy="66" rx="26" ry="22" fill="url(#leo-sheen)" />
          {coat.rosettes.map((ro, i) => (
            <path
              key={i}
              d={ro.d}
              className="leopard__rosette"
              strokeWidth={ro.w.toFixed(2)}
              strokeDasharray={ro.dash}
              strokeDashoffset={ro.off.toFixed(1)}
            />
          ))}
          <path d={coat.dots} className="leopard__ink" />
          {/* muscle contours: scapula edge, ribcage, haunch */}
          <path d="M186 44C182 58 186 74 196 86M120 60C134 70 156 74 176 72M108 52C120 62 122 80 112 96" className="leopard__contour" />
        </g>

        <g className="leopard__head">
          <g transform={HEAD_AT}>
            {/* ear: short and rounded, set back on the skull; black back with a pale rim */}
            <path d="M14 24C9 12 13 1 23 0C31 0 36 7 35 16Z" fill="url(#leo-headfill)" />
            <path d="M16 22C12 13 15 4 22.5 3.2C28.5 3 32 8.5 31.5 15Z" className="leopard__ear-back" />
            <path d="M20 20C18 14 19.5 8 23.5 7.2C27 7 29 11 28.6 15.5Z" className="leopard__ear-in" />
            <path d="M21 17L24 11M24 18L26 12" className="leopard__ear-fur" />

            <g mask="url(#leo-head-fade)">
            <path d={HEAD} fill="url(#leo-headfill)" />
            <g clipPath="url(#leo-head-clip)">
              {/* soft pale jaw, cheek and throat */}
              <path d="M20 64C34 60 54 60 72 66C78 72 78 82 72 86L30 88C20 82 16 72 20 64Z" className="leopard__jaw" />
              <ellipse cx="48" cy="52" rx="20" ry="13" fill="url(#leo-cheekglow)" />
              {/* brow ridge shadow above the eye */}
              <path d="M52 22C58 17 70 16 80 22C74 21 62 21 52 25Z" className="leopard__brow" />
              <path d={headSpots} className="leopard__ink" />
            </g>
            </g>

            {/* pale fur around the eye, above and below */}
            <path d="M55 30C58 22 70 19 78 25C72 23 62 24 55 30Z" className="leopard__eye-patch" />
            <path d="M56 33C62 38 72 37 77 30C74 37 64 40 56 33Z" className="leopard__eye-patch" />
            {/* eye: almond lids, amber iris, round pupil (big cats have round pupils) */}
            <path d="M57 31C60 24.6 69.5 22.6 75.6 27.4C72.6 33.6 63.2 35.4 57 31Z" className="leopard__eye-lid" />
            <clipPath id="leo-eye-clip">
              <path d="M58.4 30.8C61.2 25.6 69.4 24 74.4 27.8C71.6 32.8 63.6 34.4 58.4 30.8Z" />
            </clipPath>
            <g clipPath="url(#leo-eye-clip)">
              <circle cx="67" cy="29" r="6.2" fill="url(#leo-iris)" />
              <circle cx="67.6" cy="28.8" r="2.7" className="leopard__pupil" />
              <path d="M58 28C63 25 70 24.5 75 27" className="leopard__eye-shade" />
            </g>
            <circle cx="69" cy="27.4" r="0.9" className="leopard__glint" />
            {/* tear line from the inner corner down the muzzle, and the stripe behind the eye */}
            <path d="M75.4 28.6C79.4 34 82.6 41 84.4 49.5C83 41.6 80 35 75.4 28.6Z" className="leopard__mark" />
            <path d="M57.2 32C52 35 46 37 39.6 37.4C46 36 51.6 33.8 57.2 32Z" className="leopard__mark" />

            {/* white whisker pad and chin, with the dotted rows whiskers grow from */}
            <path d="M83 49C91 50.5 98 55 97.6 63.5C97 70 91 74 83 74.2C77 73.6 74 68 75.6 60C77 53.6 79.6 49.6 83 49Z" className="leopard__muzzle" />
            <path d="M70 77.6C76 76.4 81 79 80.2 83.2C77 86 70 85.8 66.8 83Z" className="leopard__muzzle" />
            <path d={whiskerDots} className="leopard__ink" />
            {/* nose leather with a nostril, philtrum and the long mouth line */}
            <path d="M90.6 40.6C94.6 39.2 99.2 42 100 46.8C100.4 50.6 98.4 53.4 95.2 53.6C93.2 50.4 91.6 45.4 90.6 40.6Z" className="leopard__nose" />
            <path d="M95.6 50.6C97.2 50.2 98.6 50.8 99 52" className="leopard__nostril" />
            <path d="M95.6 53.8C96.2 56.6 97.2 58.4 97.6 59.6" className="leopard__line" />
            <path d="M94.6 69.6C90 73.6 84 75.4 77.6 74.8C72 74.2 67.6 72.2 64.6 69.4" className="leopard__lip" />
            <path d={PROFILE} className="leopard__profile" />
            {/* whiskers */}
            <path d="M88 60C102 56 114 55 122 56.5M89 63C103 62 113 64 120 67M88 66C100 68 108 72 114 78M86 69C96 73 101 78 104 85" className="leopard__whisker" />
            <path d="M72 22C76 17 80 14.5 85 13" className="leopard__whisker" />
          </g>
        </g>

        {/* near side legs over the body */}
        <Leg x={104} y={66} kind="hind" phase={0} />
        <Leg x={208} y={68} kind="fore" phase={0.25} />
      </g>
    </svg>
  );
}

/* ---------- Safari jeep ----------
   A white soft-top Gypsy: canvas roof over the cab only, open rear bed with
   black bench seats, flat bonnet, grey wheel-arch flares and white steel rims.
   Guests stand in the rear bed with cameras trained on the leopard ahead. */

function Tourist({ x, shirt, lens = 0, delay }: { x: number; shirt: string; lens?: number; delay: number }) {
  return (
    <g>
      <path d={`M${x - 11} 66V40Q${x - 11} 32 ${x} 32Q${x + 11} 32 ${x + 11} 40V66Z`} fill={shirt} />
      <circle cx={x} cy={23} r={9} className="jeep__skin" />
      <path d={`M${x - 9} 21Q${x - 8} 11 ${x + 1} 12Q${x + 9} 13 ${x + 9} 19Z`} className="jeep__hair" />
      <path d={`M${x + 6} 38L${x + 13} 29`} className="jeep__arm" />
      <rect x={x + 7} y={17} width={13} height={10} rx={2} className="jeep__cam" />
      {lens > 0 && <rect x={x + 19} y={19} width={lens} height={6} rx={1.5} className="jeep__cam" />}
      <circle cx={x + 20 + lens} cy={22} r={2.6} className="jeep__lens" />
      <circle cx={x + 21 + lens} cy={22} r={12} className="jeep__flash" style={{ animationDelay: `${delay}s` }} />
    </g>
  );
}

function Wheel({ cx }: { cx: number }) {
  const holes = Array.from({ length: 6 }, (_, i) => {
    const a = (i * Math.PI) / 3;
    return [Math.cos(a) * 9.5, Math.sin(a) * 9.5];
  });
  return (
    <g transform={`translate(${cx} 122)`}>
      <circle r="24" className="jeep__tyre" />
      <circle r="21.5" className="jeep__tread" />
      <g className="jeep__spin">
        <circle r="15" className="jeep__rim" />
        <circle r="13.5" className="jeep__rim-ring" />
        {holes.map(([hx, hy], i) => (
          <circle key={i} cx={hx.toFixed(2)} cy={hy.toFixed(2)} r="2.4" className="jeep__rim-hole" />
        ))}
        <circle r="5.5" className="jeep__hubcap" />
        <circle cx="2.5" r="1" className="jeep__rim-hole" />
      </g>
    </g>
  );
}

function Jeep() {
  return (
    <svg className="jeep" viewBox="0 0 320 150" aria-hidden>
      <g className="jeep__dust">
        <circle cx="24" cy="138" r="9" />
        <circle cx="24" cy="138" r="7" />
        <circle cx="24" cy="138" r="11" />
      </g>
      <g className="jeep__chassis">
        {/* guests stand in the open rear bed, behind the bench seats */}
        <Tourist x={40} shirt="var(--hot)" delay={0.3} />
        <Tourist x={84} shirt="var(--sky-400)" lens={12} delay={1.4} />
        <Tourist x={130} shirt="var(--sand-500)" delay={2.3} />
        <path d="M20 68V50Q20 43 28 43H92Q99 43 99 50V68Z" className="jeep__seat" />
        <path d="M104 68V50Q104 43 112 43H158Q165 43 165 50V68Z" className="jeep__seat" />

        {/* body */}
        <path
          d="M14 66H170V30Q170 24 176 24H226Q232 24 234 30L244 70H296Q304 70 304 78V108H278A26 26 0 0 0 226 108H104A26 26 0 0 0 52 108H18Q14 108 14 104Z"
          className="jeep__paint"
        />
        {/* canvas soft top over the cab, with its door window */}
        <path d="M168 54V30Q168 21 177 21H226Q234 21 236 30L241 54Z" className="jeep__canvas" />
        {/* driver, seen through the door window */}
        <path d="M194 56V50Q194 45 202 45Q210 45 210 50V56Z" className="jeep__driver" />
        <circle cx="202" cy="39" r="6.5" className="jeep__skin" />
        <path d="M195 37Q196 31 202 31Q208 31 209 37Z" className="jeep__hat" />
        <path d="M208 49L218 45" className="jeep__arm" />
        <path d="M181 30H224L232 54H181Z" className="jeep__glass" />
        <path d="M234 28L245 70" className="jeep__pillar" />
        <path d="M14 66H170" className="jeep__belt" />
        <path d="M176 60V102H240V72" className="jeep__seam" />
        <path d="M186 70H196" className="jeep__handle" />
        <path d="M280 78H296M280 82H296M280 86H296" className="jeep__seam" />
        <path d="M14 78H170M244 92H304" className="jeep__seam" />
        <rect x="15" y="72" width="5" height="10" rx="1" className="jeep__taillight" />
        <rect x="297" y="80" width="6" height="5" rx="1" className="jeep__indicator" />
        <rect x="300" y="100" width="12" height="9" rx="2" className="jeep__bumper" />
        <rect x="6" y="100" width="12" height="9" rx="2" className="jeep__bumper" />
        <rect x="104" y="106" width="122" height="6" rx="2" className="jeep__bumper" />
        <path d="M46 110A32 32 0 0 1 110 110" className="jeep__flare" />
        <path d="M220 110A32 32 0 0 1 284 110" className="jeep__flare" />
        <Wheel cx={78} />
        <Wheel cx={252} />
      </g>
    </svg>
  );
}

export default function SafariChase() {
  return (
    <section
      className="chase"
      role="img"
      aria-label="Illustration: a leopard runs across the grass while guests in a safari jeep follow and take photos"
    >
      <svg className="chase__hills" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden>
        <path d="M0 120V78Q120 40 240 70T480 58Q600 20 720 62T980 50Q1100 24 1220 66T1440 54V120Z" />
        <g className="chase__acacia">
          <path d="M300 74V44M300 52L288 40M300 48L314 38" />
          <ellipse cx="300" cy="38" rx="34" ry="7" />
          <path d="M1130 66V40M1130 48L1120 36M1130 44L1142 34" />
          <ellipse cx="1130" cy="34" rx="28" ry="6" />
        </g>
      </svg>

      <Grass clumps={backGrass} className="chase__grass--back" />
      <svg className="chase__track" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden>
        <path d={track} />
      </svg>

      <div className="chase__run" aria-hidden>
        <Jeep />
        <div className="chase__lead">
          <Leopard />
        </div>
      </div>

      <Grass clumps={frontGrass} className="chase__grass--front" />
    </section>
  );
}