import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowIcon } from "./Icons";
import RunwayPlayback from "./RunwayPlayback";

/*
  Jaipur runway scene: an airliner rolling down the runway while a safari jeep
  keeps pace on the perimeter road and its passengers photograph the plane.

  How it moves: the camera "tracks" the plane and jeep. They stay roughly in
  frame (with a slow, eased drift) while the world scrolls past in parallax
  layers: far hills slowest, the road nearest the camera fastest. Every
  animation is a CSS transform or opacity change, so it runs on the compositor
  thread and never triggers layout. RunwayPlayback pauses it all off screen,
  and prefers-reduced-motion shows a still frame.

  Every layer shares one coordinate space: a 1600 x 560 tile drawn three times
  side by side (4800 wide), so a layer can slide one tile left and loop
  seamlessly at any screen width.
*/

const TILE = 1600;
const H = 560;

function Track({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className={`runway__layer runway__layer--${name}`} aria-hidden>
      <svg viewBox={`0 0 ${TILE * 3} ${H}`} preserveAspectRatio="xMinYMax meet">
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${i * TILE} 0)`}>
            {children}
          </g>
        ))}
      </svg>
    </div>
  );
}

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/* ---------- Shared paint (gradients + patterns, referenced by id) ---------- */

function Defs() {
  return (
    <svg className="runway__defs" aria-hidden focusable="false">
      <defs>
        <linearGradient id="rw-grass-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="rw-stop rw-stop--grass-a" />
          <stop offset="1" className="rw-stop rw-stop--grass-b" />
        </linearGradient>
        <linearGradient id="rw-tarmac" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="rw-stop rw-stop--tarmac-a" />
          <stop offset="1" className="rw-stop rw-stop--tarmac-b" />
        </linearGradient>
        <linearGradient id="rw-road" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="rw-stop rw-stop--road-a" />
          <stop offset="1" className="rw-stop rw-stop--road-b" />
        </linearGradient>
        <linearGradient id="rw-skid" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset="0.2" stopColor="#000" stopOpacity="0.16" />
          <stop offset="0.35" stopColor="#000" stopOpacity="0.04" />
          <stop offset="0.6" stopColor="#000" stopOpacity="0.2" />
          <stop offset="0.8" stopColor="#000" stopOpacity="0.06" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="rw-cabglass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="rw-stop rw-stop--glass-a" />
          <stop offset="1" className="rw-stop rw-stop--glass-b" />
        </linearGradient>

        {/* Aircraft */}
        <linearGradient id="rw-fuse" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="rw-stop rw-stop--fuse-a" />
          <stop offset="0.55" className="rw-stop rw-stop--fuse-b" />
          <stop offset="1" className="rw-stop rw-stop--fuse-c" />
        </linearGradient>
        <linearGradient id="rw-tail" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2f6440" />
          <stop offset="1" stopColor="#1c3a27" />
        </linearGradient>
        <linearGradient id="rw-cheat" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a0632a" />
          <stop offset="0.5" stopColor="#e2ae5e" />
          <stop offset="1" stopColor="#f0d5a3" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="rw-nacelle" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="rw-stop rw-stop--fuse-a" />
          <stop offset="0.6" className="rw-stop rw-stop--fuse-b" />
          <stop offset="1" className="rw-stop rw-stop--nacelle-c" />
        </linearGradient>
        <linearGradient id="rw-wing" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="rw-stop rw-stop--wing-a" />
          <stop offset="1" className="rw-stop rw-stop--wing-b" />
        </linearGradient>
        <linearGradient id="rw-cockpit" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#40596e" />
          <stop offset="1" stopColor="#141d26" />
        </linearGradient>
        <radialGradient id="rw-shadow">
          <stop offset="0" stopColor="#000" stopOpacity="0.38" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="rw-heat">
          <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="rw-flash">
          <stop offset="0" stopColor="#fff" stopOpacity="1" />
          <stop offset="0.25" stopColor="#fffbe6" stopOpacity="0.85" />
          <stop offset="1" stopColor="#fff6d6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="rw-glow">
          <stop offset="0" stopColor="#ffe7a8" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rw-beam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff3cf" stopOpacity="0.75" />
          <stop offset="1" stopColor="#fff3cf" stopOpacity="0" />
        </linearGradient>

        {/* Jeep */}
        <linearGradient id="rw-jeep" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6b8a4c" />
          <stop offset="0.55" stopColor="#4c6a37" />
          <stop offset="1" stopColor="#2f4523" />
        </linearGradient>

        {/* Terminal: glass curtain wall and the jaali-style arcade below it */}
        <pattern id="rw-glass" width="14" height="22" patternUnits="userSpaceOnUse">
          <rect width="14" height="22" className="rw-glass" />
          <rect x="12.6" width="1.4" height="22" className="rw-mullion" />
          <rect y="10.5" width="14" height="1" className="rw-mullion" />
        </pattern>
        <pattern id="rw-arches" width="18" height="14" patternUnits="userSpaceOnUse">
          <rect width="18" height="14" className="rw-terminal-dark" />
          <path d="M3 14 V7 Q9 1 15 7 V14 Z" className="rw-arch" />
        </pattern>
        <pattern id="rw-fence" width="40" height="8" patternUnits="userSpaceOnUse">
          <rect x="0" width="1.2" height="8" className="rw-fence" />
        </pattern>
      </defs>
    </svg>
  );
}

/* ---------- Layer tiles ---------- */

const Clouds = (
  <g className="rw-cloud">
    <ellipse cx="180" cy="120" rx="120" ry="14" />
    <ellipse cx="240" cy="110" rx="70" ry="12" />
    <ellipse cx="640" cy="70" rx="160" ry="11" />
    <ellipse cx="720" cy="62" rx="80" ry="9" />
    <ellipse cx="1120" cy="150" rx="140" ry="12" />
    <ellipse cx="1060" cy="142" rx="60" ry="9" />
    <ellipse cx="1460" cy="96" rx="110" ry="10" />
  </g>
);

const Hills = (
  <>
    <path
      className="rw-hill-far"
      d="M0 292 C90 272 170 250 260 258 C340 265 380 236 470 232 C560 228 610 262 700 258 C800 254 850 218 960 222 C1060 226 1110 256 1200 252 C1290 248 1340 228 1430 240 C1510 251 1560 280 1600 292 L1600 340 L0 340Z"
    />
    <path
      className="rw-hill-near"
      d="M0 314 C120 302 200 290 300 296 C400 302 450 282 560 284 C660 286 720 306 820 300 C900 295 950 276 1050 272 C1150 270 1200 296 1300 300 C1400 304 1480 296 1600 314 L1600 340 L0 340Z"
    />
    {/* Hill fort on the ridge, an Aravalli landmark silhouette */}
    <g className="rw-fort">
      <rect x="1000" y="262" width="110" height="12" />
      {range(13).map((i) => (
        <rect key={i} x={1002 + i * 8.4} y="258" width="4.4" height="5" />
      ))}
      <rect x="994" y="252" width="13" height="22" />
      <rect x="1103" y="252" width="13" height="22" />
      <path d="M994 252 Q1000.5 242 1007 252Z M1103 252 Q1109.5 242 1116 252Z" />
      <rect x="1046" y="248" width="18" height="14" />
      <path d="M1043 249 Q1055 232 1067 249Z" />
      <rect x="1054.2" y="228" width="1.6" height="6" />
    </g>
  </>
);

function Tree({ x, s = 1 }: { x: number; s?: number }) {
  return (
    <g transform={`translate(${x} 336) scale(${s})`}>
      <rect x="-1.6" y="-16" width="3.2" height="16" className="rw-trunk" />
      <ellipse cx="-8" cy="-22" rx="14" ry="10" className="rw-tree-dark" />
      <ellipse cx="7" cy="-24" rx="15" ry="11" className="rw-tree" />
      <ellipse cx="0" cy="-31" rx="12" ry="9" className="rw-tree" />
    </g>
  );
}

function Chhatri({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 280)`} className="rw-terminal-dark">
      <rect x="-12" y="-4" width="24" height="4" />
      <rect x="-10" y="-14" width="2.4" height="10" />
      <rect x="7.6" y="-14" width="2.4" height="10" />
      <rect x="-12.5" y="-17" width="25" height="3" />
      <path d="M-10.5 -17 Q0 -35 10.5 -17Z" />
      <rect x="-0.7" y="-38" width="1.4" height="6" />
    </g>
  );
}

function LightPole({ x }: { x: number }) {
  return (
    <g className="rw-pole">
      <rect x={x} y="292" width="1.6" height="44" />
      <rect x={x - 5} y="291" width="11" height="2.2" />
      <circle cx={x + 0.8} cy="294" r="9" className="rw-glow" />
    </g>
  );
}

const Airport = (
  <>
    <Tree x={70} s={1.1} />
    <Tree x={118} s={0.8} />

    {/* Terminal in Jaipur pink sandstone, roof chhatris, glass and arcade */}
    <rect className="rw-terminal" x="180" y="284" width="600" height="52" />
    <rect x="196" y="296" width="568" height="22" fill="url(#rw-glass)" />
    <rect x="196" y="320" width="568" height="16" fill="url(#rw-arches)" />
    <path className="rw-roof" d="M166 287 Q330 268 480 280 Q630 268 794 287 L794 292 L166 292Z" />
    {[240, 360, 600, 720].map((x) => (
      <Chhatri key={x} x={x} />
    ))}
    <g transform="translate(480 276)" className="rw-terminal-dark">
      <rect x="-18" y="-4" width="36" height="4" />
      <path d="M-15 -4 Q0 -30 15 -4Z" />
      <rect x="-0.8" y="-34" width="1.6" height="7" />
    </g>
    <rect x="436" y="298" width="88" height="11" rx="1.5" className="rw-sign-bg" />
    <text x="480" y="306.6" className="rw-sign-text" textAnchor="middle">
      JAIPUR
    </text>

    {/* Jet bridge with a parked aircraft nosed in */}
    <path className="rw-bridge" d="M780 304 L862 310 L862 319 L780 315Z" />
    <rect className="rw-bridge" x="858" y="306" width="10" height="16" rx="2" />
    <rect className="rw-pole" x="860" y="319" width="2" height="16" />
    <g transform="translate(1046 302) scale(-0.33 0.33)" className="rw-parked">
      <path d="M0 22 C10 14 30 12 60 12 L470 12 C500 12 520 20 528 28 C520 35 500 38 470 38 L60 38 C30 38 10 30 0 26Z" />
      <path d="M40 14 L6 -44 L30 -44 L104 12Z" className="rw-parked-tail" />
      <path d="M220 30 L330 30 L250 60 L226 60Z" />
      <rect x="250" y="40" width="50" height="16" rx="8" />
      <rect x="80" y="42" width="8" height="58" />
      <rect x="250" y="42" width="8" height="58" />
      <rect x="470" y="38" width="6" height="62" />
    </g>
    <Tree x={1100} s={0.9} />

    {/* Control tower with a sweeping radar */}
    <path className="rw-tower" d="M1172 336 L1176 214 L1188 214 L1192 336Z" />
    <rect className="rw-tower-dark" x="1160" y="206" width="44" height="8" />
    <path d="M1158 206 L1154 186 L1210 186 L1206 206Z" fill="url(#rw-cabglass)" />
    <path d="M1170 186 L1172 206 M1182 186 L1182 206 M1194 186 L1192 206" className="rw-mullion-line" />
    <rect className="rw-tower" x="1150" y="180" width="64" height="6" rx="1.5" />
    <rect className="rw-tower-dark" x="1181" y="158" width="2" height="22" />
    <circle cx="1182" cy="157" r="2.2" className="rw-red-light rw-blink" />
    <rect className="rw-tower-dark" x="1199" y="172" width="2" height="8" />
    <rect className="rw-tower-dark rw-radar" x="1190" y="168" width="20" height="4" rx="2" />

    {/* Hangar */}
    <path className="rw-hangar" d="M1290 336 L1290 300 Q1380 274 1470 300 L1470 336Z" />
    <rect className="rw-hangar-door" x="1306" y="304" width="148" height="32" />
    {range(7).map((i) => (
      <rect key={i} className="rw-hangar" x={1326 + i * 20} y="304" width="1.2" height="32" />
    ))}
    <Tree x={1520} s={1.15} />
    <Tree x={1566} s={0.85} />

    {[140, 820, 1250, 1500].map((x) => (
      <LightPole key={x} x={x} />
    ))}
  </>
);

const EdgeLights = ({ y, r }: { y: number; r: number }) => (
  <>
    {range(16).map((i) => (
      <g key={i}>
        <circle cx={i * 100 + 50} cy={y} r={r * 4} className="rw-glow" />
        <circle cx={i * 100 + 50} cy={y} r={r} className="rw-edge-light" />
      </g>
    ))}
  </>
);

const Field = (
  <>
    <rect x="0" y="326" width={TILE} height="48" fill="url(#rw-grass-far)" />
    <rect x="0" y="333" width={TILE} height="1" className="rw-fence" />
    <rect x="0" y="333" width={TILE} height="8" fill="url(#rw-fence)" />

    {/* Parallel taxiway with a baggage tug parked on it */}
    <rect x="0" y="347" width={TILE} height="11" className="rw-taxiway" />
    <rect x="0" y="352" width={TILE} height="1" className="rw-yellow" />
    <g transform="translate(980 344)">
      <rect x="0" y="0" width="18" height="9" rx="2" className="rw-tug" />
      <rect x="4" y="-5" width="9" height="6" rx="1" className="rw-tug-cab" />
      <rect x="22" y="1" width="22" height="8" rx="1" className="rw-cart" />
      <rect x="48" y="1" width="22" height="8" rx="1" className="rw-cart" />
      {[4, 14, 26, 40, 52, 66].map((x) => (
        <circle key={x} cx={x} cy="10" r="2" className="rw-tyre" />
      ))}
    </g>

    {/* Windsock streaming downwind */}
    <rect x="429" y="334" width="2" height="30" className="rw-pole" />
    <g className="rw-sock" transform="translate(430 336)">
      <path d="M0 -4.5 L-36 -2.2 L-36 2.2 L0 4.5Z" className="rw-sock-white" />
      <path d="M0 -4.5 L-7 -4 L-7 4 L0 4.5Z M-14 -3.6 L-21 -3.1 L-21 3.1 L-14 3.6Z M-28 -2.6 L-36 -2.2 L-36 2.2 L-28 2.6Z" className="rw-sock-orange" />
    </g>

    {/* Taxiway signs */}
    {[760, 1340].map((x) => (
      <g key={x} transform={`translate(${x} 359)`}>
        <rect x="0" y="0" width="13" height="10" className="rw-sign-black" />
        <text x="6.5" y="8" className="rw-sign-yellow" textAnchor="middle">B</text>
        <rect x="13" y="0" width="22" height="10" className="rw-sign-red" />
        <text x="24" y="8" className="rw-sign-white" textAnchor="middle">26</text>
        <rect x="4" y="10" width="1.2" height="4" className="rw-pole" />
        <rect x="30" y="10" width="1.2" height="4" className="rw-pole" />
      </g>
    ))}
    <EdgeLights y={371} r={1.8} />
  </>
);

const Runway = (
  <>
    <rect x="0" y="372" width={TILE} height="80" fill="url(#rw-tarmac)" />
    <rect x="0" y="400" width={TILE} height="6" fill="url(#rw-skid)" />
    <rect x="0" y="418" width={TILE} height="8" fill="url(#rw-skid)" />
    {[[180, 380, 260], [940, 430, 180], [1320, 392, 140]].map(([x, y, w]) => (
      <rect key={x} x={x} y={y} width={w} height="10" className="rw-patch" />
    ))}
    <rect x="0" y="375" width={TILE} height="1.6" className="rw-paint" />
    <rect x="0" y="446" width={TILE} height="2.8" className="rw-paint" />
    {range(8).map((i) => (
      <rect key={i} x={i * 200 + 40} y="409" width="110" height="3.4" className="rw-paint" />
    ))}
    <rect x="600" y="384" width="120" height="5" className="rw-paint rw-paint--soft" />
    <rect x="600" y="430" width="140" height="7" className="rw-paint rw-paint--soft" />

    {/* Near grass strip, edge lights and a distance-remaining board */}
    <rect x="0" y="452" width={TILE} height="30" className="rw-grass-mid" />
    <g transform="translate(1180 458)">
      <rect x="0" y="0" width="22" height="15" rx="1" className="rw-sign-black" />
      <text x="11" y="12" className="rw-sign-white rw-sign-white--lg" textAnchor="middle">4</text>
      <rect x="4" y="15" width="1.6" height="5" className="rw-pole" />
      <rect x="16" y="15" width="1.6" height="5" className="rw-pole" />
    </g>
    <EdgeLights y={457} r={2.6} />
  </>
);

const Road = (
  <>
    <rect x="0" y="478" width={TILE} height="16" className="rw-verge" />
    <rect x="0" y="492" width={TILE} height="48" fill="url(#rw-road)" />
    <rect x="0" y="495" width={TILE} height="1.6" className="rw-paint rw-paint--soft" />
    <rect x="0" y="535" width={TILE} height="1.8" className="rw-paint rw-paint--soft" />
    {range(10).map((i) => (
      <rect key={i} x={i * 160 + 30} y="514" width="56" height="2.6" className="rw-yellow" />
    ))}
    <rect x="0" y="540" width={TILE} height="20" className="rw-shoulder" />
    {[200, 600, 1000, 1400].map((x) => (
      <g key={x}>
        <rect x={x} y="476" width="3" height="16" className="rw-post" />
        <rect x={x} y="476" width="3" height="4" className="rw-red-light" />
      </g>
    ))}
  </>
);

// Blades of grass in the immediate foreground, blurred as if out of focus.
function tuft(x: number, h: number) {
  const blades = [
    [-10, 0.6],
    [-5, 0.9],
    [0, 1],
    [6, 0.8],
    [11, 0.55],
  ];
  return blades
    .map(([dx, k]) => `M${x + dx - 2.4} 560 Q${x + dx * 1.6} ${560 - h * k * 0.6} ${x + dx * 2.2} ${560 - h * k} Q${x + dx * 1.2 + 1} ${560 - h * k * 0.5} ${x + dx + 2.4} 560Z`)
    .join(" ");
}

const Foreground = (
  <>
    <path
      className="rw-fg"
      d={[
        [70, 30], [250, 22], [470, 40], [690, 26], [930, 34], [1160, 24], [1380, 42], [1540, 22],
      ]
        .map(([x, h]) => tuft(x, h))
        .join(" ")}
    />
    <ellipse cx="560" cy="560" rx="38" ry="9" className="rw-rock" />
    <ellipse cx="1260" cy="561" rx="28" ry="7" className="rw-rock" />
  </>
);

/* ---------- Vehicles ---------- */

function Wheel({ cx, cy, r, hub, spokes = 5, tone = "#18181a" }: {
  cx: number; cy: number; r: number; hub: string; spokes?: number; tone?: string;
}) {
  return (
    <g className="rw-spin">
      <circle cx={cx} cy={cy} r={r} fill={tone} />
      <circle cx={cx} cy={cy} r={r * 0.58} fill={hub} />
      {range(spokes).map((i) => {
        const a = (i / spokes) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={cx + Math.cos(a) * r * 0.55}
            y2={cy + Math.sin(a) * r * 0.55}
            stroke="#3a3c40"
            strokeWidth={r * 0.12}
            strokeLinecap="round"
          />
        );
      })}
      <circle cx={cx} cy={cy} r={r * 0.2} fill="#2a2b2e" />
    </g>
  );
}

function Plane() {
  return (
    <svg className="runway__plane" viewBox="0 0 700 230" aria-hidden overflow="visible">
      <ellipse cx="380" cy="216" rx="320" ry="9" fill="url(#rw-shadow)" />
      {/* Taxi light cone, visible at night */}
      <path d="M612 172 L780 140 L780 214 L612 180Z" fill="url(#rw-beam)" className="rw-beam" />

      <g className="rw-plane-body">
        {/* Far-side main gear, behind the fuselage */}
        <rect x="392" y="132" width="5" height="62" fill="#5b6067" />
        <Wheel cx={396} cy={201} r={12} hub="#6e737a" tone="#0f0f10" />

        <path d="M122 106 L36 112 Q30 113 34 116 L58 118 L130 113Z" fill="url(#rw-wing)" />
        <path d="M178 90 L98 14 Q94 10 88 10 L60 10 Q54 10 55 16 L70 98Z" fill="url(#rw-tail)" />
        <path d="M108 26 L150 66 L140 72 L94 32Z" fill="#e2ae5e" opacity="0.85" />
        <path d="M58 14 L71 96" stroke="#0e2015" strokeWidth="1.2" opacity="0.5" />

        <path
          d="M46 104 C70 96 110 89 160 88 L585 88 C625 88 652 98 664 110 C670 117 668 124 660 129 C648 135 625 137 600 137 L210 137 C160 137 100 124 46 110Z"
          fill="url(#rw-fuse)"
        />
        <path d="M160 89.5 L585 89.5" stroke="#fff" strokeWidth="1.4" opacity="0.7" />
        <path d="M110 117 L640 117 L652 121 L110 121Z" fill="url(#rw-cheat)" />
        <rect x="40" y="103.5" width="8" height="5" rx="1.5" fill="#7d838b" />

        {/* Cabin windows and doors */}
        {range(32).map((i) => {
          const x = 192 + i * 11.6;
          return x > 548 ? null : <rect key={i} x={x} y="99" width="5.6" height="8" rx="2.6" className="rw-window" />;
        })}
        <rect x="566" y="95" width="13" height="30" rx="3" fill="none" stroke="#9aa1a9" strokeWidth="1" />
        <rect x="170" y="95" width="12" height="30" rx="3" fill="none" stroke="#9aa1a9" strokeWidth="1" />
        <rect x="404" y="98" width="10" height="16" rx="2" fill="none" stroke="#9aa1a9" strokeWidth="0.8" />
        <path d="M618 98 L644 98.5 Q650 101 654 107 L624 107Z" fill="url(#rw-cockpit)" />
        <path d="M631 98 L633 107" stroke="#c9ced4" strokeWidth="1.2" />

        {/* Near wing, winglet, pylon and engine */}
        <path d="M444 126 L300 128 L212 160 Q206 164 212 166 L240 166 L456 134Z" fill="url(#rw-wing)" />
        <path d="M214 161 L200 138 Q199 135 202 136 L226 162Z" fill="url(#rw-tail)" />
        <path d="M362 140 L424 138 L416 128 L372 129Z" fill="#c7ccd2" />
        <path d="M334 148 L314 153 L334 158Z" fill="#7d838b" />
        <ellipse cx="318" cy="153" rx="34" ry="8" fill="url(#rw-heat)" className="rw-heat" />
        <path
          d="M352 139 L432 137 C446 137 453 144 453 153 C453 162 446 169 432 169 L352 167 C340 165 334 159 334 153 C334 147 340 141 352 139Z"
          fill="url(#rw-nacelle)"
        />
        <ellipse cx="449" cy="153" rx="5" ry="15" fill="#2a2e33" />
        <ellipse cx="451" cy="153" rx="3" ry="14" fill="none" stroke="#e8ebee" strokeWidth="2" />
        <path d="M352 160 L432 159" stroke="#000" strokeOpacity="0.12" strokeWidth="2" />

        {/* Near main gear and nose gear */}
        <rect x="372" y="132" width="6" height="62" fill="#8b9097" />
        <rect x="366" y="168" width="18" height="4" rx="1" fill="#6e737a" />
        <Wheel cx={376} cy={203} r={12} hub="#9aa0a7" />
        <rect x="603" y="134" width="5" height="60" fill="#8b9097" />
        <Wheel cx={606} cy={205} r={10} hub="#9aa0a7" />

        {/* Lights */}
        <circle cx="606" cy="172" r="2.6" fill="#fff6d8" />
        <circle cx="606" cy="172" r="14" fill="url(#rw-glow)" className="rw-night" />
        <circle cx="400" cy="86" r="2.6" className="rw-red-light rw-blink" />
        <circle cx="400" cy="86" r="12" fill="#ff3b30" className="rw-blink rw-halo" />
        <circle cx="430" cy="139" r="2.4" className="rw-red-light rw-blink rw-blink--late" />
        <circle cx="212" cy="164" r="2.4" fill="#ff4a3a" />
        <circle cx="212" cy="164" r="18" fill="url(#rw-flash)" className="rw-strobe" />
        <circle cx="44" cy="106" r="16" fill="url(#rw-flash)" className="rw-strobe rw-strobe--tail" />
      </g>
    </svg>
  );
}

function Jeep() {
  return (
    <svg className="runway__jeep" viewBox="0 0 320 180" aria-hidden overflow="visible">
      <ellipse cx="165" cy="176" rx="160" ry="7" fill="url(#rw-shadow)" />
      {range(5).map((i) => (
        <circle key={i} cx="40" cy="166" r="9" className="rw-dust" style={{ animationDelay: `${i * -0.32}s` } as CSSProperties} />
      ))}
      <path d="M300 112 L470 96 L470 140 L300 116Z" fill="url(#rw-beam)" className="rw-beam" />

      <g className="rw-jeep-body">
        {/* Spare wheel and roll cage, behind the passengers */}
        <ellipse cx="18" cy="112" rx="9" ry="22" fill="#1b1b1d" />
        <ellipse cx="17" cy="112" rx="4" ry="10" fill="#55595e" />
        <path d="M36 92 L40 44 L178 42 L180 92 M108 92 L108 43" stroke="#2a2a2a" strokeWidth="3.6" fill="none" strokeLinejoin="round" />

        {/* Rear: standing photographer with a DSLR and flash */}
        <path d="M46 92 L48 58 Q50 50 60 49 Q70 50 72 58 L74 92Z" fill="#c9a86a" />
        <path d="M52 58 Q60 46 76 38" stroke="#b57a55" strokeWidth="5" strokeLinecap="round" fill="none" />
        <circle cx="61" cy="40" r="9" fill="#b57a55" />
        <path d="M50 36 Q52 24 61 24 Q70 24 72 36Z" fill="#e4d3a8" />
        <ellipse cx="61" cy="36" rx="15" ry="2.6" fill="#d6c294" />
        <path d="M68 57 Q76 48 82 40" stroke="#b57a55" strokeWidth="5" strokeLinecap="round" fill="none" />
        <g transform="rotate(-20 82 34)">
          <rect x="73" y="28" width="15" height="10" rx="2" fill="#1d1d1f" />
          <rect x="88" y="29.5" width="9" height="7" rx="1" fill="#2f3033" />
          <rect x="76" y="25" width="5" height="3.4" rx="0.6" fill="#d9d9d9" />
        </g>
        <circle cx="78" cy="25" r="22" fill="url(#rw-flash)" className="rw-flash" />

        {/* Middle: passenger shooting on a phone */}
        <path d="M96 92 L98 66 Q100 60 108 59 Q116 60 118 66 L120 92Z" fill="#f1ede4" />
        <circle cx="108" cy="51" r="8" fill="#8d5a3b" />
        <path d="M100 50 Q100 40 108 40 Q117 40 117 49 Q111 44 100 50Z M100 48 Q97 60 102 65 L104 52Z" fill="#2a1d16" />
        <path d="M114 66 Q124 58 125 48" stroke="#8d5a3b" strokeWidth="4.6" strokeLinecap="round" fill="none" />
        <g transform="rotate(16 125 44)">
          <rect x="121.5" y="37" width="7.5" height="13" rx="1.6" fill="#161616" />
          <rect x="122.6" y="38.4" width="5.3" height="10" rx="1" className="rw-screen" />
        </g>
        <circle cx="128" cy="38" r="13" fill="url(#rw-flash)" className="rw-flash rw-flash--phone" />

        {/* Front-row passenger with a long telephoto lens */}
        <path d="M138 92 L140 62 Q142 55 150 54 Q158 55 160 62 L162 92Z" fill="#b4553a" />
        <path d="M145 62 Q154 54 162 45" stroke="#c48a63" strokeWidth="4.8" strokeLinecap="round" fill="none" />
        <circle cx="150" cy="45" r="8.5" fill="#c48a63" />
        <path d="M141.5 43 Q142 34 150 34 Q158 34 158.5 42Z" fill="#2f4a35" />
        <path d="M156 40 L166 41 L157 43Z" fill="#2f4a35" />
        <g transform="rotate(-24 164 42)">
          <rect x="155" y="37" width="11" height="9" rx="1.6" fill="#1e1e1e" />
          <rect x="166" y="38" width="22" height="7" rx="1.4" fill="#e8e6df" />
          <rect x="180" y="38" width="1.2" height="7" fill="#c0392b" />
          <rect x="187" y="37.2" width="4.5" height="8.6" rx="0.8" fill="#232323" />
          <circle cx="191" cy="41.5" r="1.6" className="rw-glint" />
        </g>
        <path d="M156 64 Q166 56 172 47" stroke="#c48a63" strokeWidth="4.8" strokeLinecap="round" fill="none" />

        {/* Driver */}
        <path d="M180 92 L182 70 Q184 64 191 63 Q198 64 200 70 L201 92Z" fill="#3f6a4a" />
        <circle cx="191" cy="56" r="8" fill="#9a6646" />
        <path d="M183 54 Q184 46 191 46 Q198 46 199 53Z" fill="#1f1a16" />
        <path d="M196 72 Q204 77 208 83" stroke="#9a6646" strokeWidth="4.4" strokeLinecap="round" fill="none" />
        <ellipse cx="209" cy="83" rx="2" ry="7" fill="none" stroke="#222" strokeWidth="2" />

        {/* Body */}
        <path
          d="M24 92 L212 92 L224 96 L292 102 Q302 104 302 112 L302 132 Q302 138 296 138 L282 138 A32 32 0 0 0 218 138 L110 138 A32 32 0 0 0 46 138 L26 138 Q20 138 20 132 L20 98 Q20 92 24 92Z"
          fill="url(#rw-jeep)"
        />
        <path d="M22 96 L212 96" stroke="#fff" strokeOpacity="0.18" strokeWidth="1.4" />
        <path d="M42 138 A36 36 0 0 1 114 138 M214 138 A36 36 0 0 1 286 138" stroke="#26361c" strokeWidth="4" fill="none" />
        <path d="M112 96 L112 134 M160 96 L160 134" stroke="#000" strokeOpacity="0.22" strokeWidth="1.2" />
        <rect x="148" y="104" width="8" height="2" rx="1" fill="#26361c" />
        <path d="M224 96 L296 102" stroke="#000" strokeOpacity="0.18" strokeWidth="1.2" />
        <text x="136" y="124" className="rw-jeep-text" textAnchor="middle">THE WILD EXPERTS</text>
        <rect x="299" y="104" width="3.4" height="20" fill="#2b2b2b" />
        <circle cx="296" cy="111" r="5.5" className="rw-headlight" />
        <rect x="292" y="127" width="18" height="6" rx="2" fill="#2a2a2a" />
        <rect x="16" y="124" width="8" height="5" rx="1" fill="#b83a26" />

        {/* Windscreen and mirror */}
        <path d="M201 52 L208 52 L216 92 L209 92Z" fill="#cfe6f0" fillOpacity="0.45" />
        <path d="M216 92 L207 50" stroke="#2a2a2a" strokeWidth="3" strokeLinecap="round" />
        <rect x="214" y="77" width="7" height="4" rx="1" fill="#2a2a2a" />
      </g>

      <Wheel cx={78} cy={148} r={27} hub="#3e4246" />
      <Wheel cx={250} cy={148} r={27} hub="#3e4246" />
    </svg>
  );
}

function Birds() {
  return (
    <div className="runway__birds" aria-hidden>
      {[
        [0, 0, 1],
        [3.2, 1.4, 0.8],
        [5.6, -0.8, 0.65],
      ].map(([x, y, s], i) => (
        <svg
          key={i}
          viewBox="0 0 24 8"
          className="runway__bird"
          style={{ left: `${x}%`, top: `${y}%`, width: `${s * 22}px`, animationDelay: `${i * -0.21}s` } as CSSProperties}
        >
          <path d="M0 6 Q6 -1 12 5 Q18 -1 24 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ))}
    </div>
  );
}

/* ---------- Section ---------- */

export default function RunwayScene() {
  return (
    <section className="runway" aria-labelledby="runway-title">
      <div className="container">
        <div className="runway__stage" id="runway-stage">
          <Defs />
          <div className="runway__sky" aria-hidden>
            <span className="runway__stars" />
            <span className="runway__sun" />
          </div>
          <Track name="clouds">{Clouds}</Track>
          <Birds />
          <Track name="hills">{Hills}</Track>
          <Track name="airport">{Airport}</Track>
          <div className="runway__haze" aria-hidden />
          <Track name="field">{Field}</Track>
          <Track name="runway">{Runway}</Track>
          <div className="runway__actor runway__actor--plane" aria-hidden>
            <Plane />
          </div>
          <Track name="road">{Road}</Track>
          <div className="runway__actor runway__actor--jeep" aria-hidden>
            <Jeep />
          </div>
          <Track name="fg">{Foreground}</Track>
          <div className="runway__grade" aria-hidden />

          <div className="runway__caption" data-reveal>
            <span className="eyebrow">From touchdown to treeline</span>
            <h2 id="runway-title">
              Land in Jaipur, <em>meet the wild</em>
            </h2>
            <p>Jhalana&rsquo;s leopards roam a short drive from Jaipur airport, so your safari can begin the day you land.</p>
            <Link href="#contact" className="link-arrow">
              Plan your arrival <ArrowIcon />
            </Link>
          </div>
          <p className="runway__hud" aria-hidden>
            <span className="runway__hud-dot" /> JAI <span>Runway 26</span>
          </p>
        </div>
      </div>
      <RunwayPlayback targetId="runway-stage" />
    </section>
  );
}