import { MAP_H, MAP_W, cities, optimized, project, rajasthanPath } from "@/lib/rajasthan";

// Rajasthan-shaped photo collage for the hero, split into tiles like a
// mosaic. Pure SVG + CSS: no JS needed.
const tiles = [
  { id: "t1", x: 0, y: 0, w: 262, h: MAP_H, tone: "tone-desert", img: optimized("/images/our-safari-location/jhalana-animal-landscape.jpg", 1080) },
  { id: "t2", x: 262, y: 0, w: MAP_W - 262, h: 228, tone: "tone-natural", img: optimized("/images/our-safari-location/ranthambore-animal-landscape.jpg", 828) },
  { id: "t3", x: 262, y: 228, w: MAP_W - 262, h: MAP_H - 228, tone: "tone-forest", img: optimized("/images/our-safari-location/hathi-gaon-animal-landscpae.jpg", 828) },
];

export default function HeroMap() {
  return (
    <div className="hero-map" aria-label="Map of Rajasthan showing our safari locations">
      <svg viewBox={`-20 -20 ${MAP_W + 40} ${MAP_H + 40}`} role="img" className="hero-map__svg">
        <title>Rajasthan safari destinations</title>
        <defs>
          <clipPath id="raj-clip">
            <path d={rajasthanPath} />
          </clipPath>
          {tiles.map((t) => (
            <clipPath key={t.id} id={`clip-${t.id}`}>
              <rect x={t.x} y={t.y} width={t.w} height={t.h} />
            </clipPath>
          ))}
          <filter id="raj-shadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#5E3815" floodOpacity=".28" />
          </filter>
        </defs>

        {/* soft sand shadow behind the state */}
        <path d={rajasthanPath} className="hero-map__base" filter="url(#raj-shadow)" />

        <g clipPath="url(#raj-clip)">
          {tiles.map((t) => (
            <g key={t.id} clipPath={`url(#clip-${t.id})`} className={`hero-map__tile ${t.tone}`}>
              <image
                href={t.img}
                x={t.x - 30}
                y={t.y - 30}
                width={t.w + 60}
                height={t.h + 60}
                preserveAspectRatio="xMidYMid slice"
              />
            </g>
          ))}
          {/* tile separators */}
          <path d={`M262 0 V${MAP_H} M262 228 H${MAP_W}`} className="hero-map__seams" />
        </g>
        <path d={rajasthanPath} className="hero-map__outline" />

        {cities.map((c) => {
          const p = project(c.lon, c.lat);
          return c.name === "Jaipur" ? null : (
            <text key={c.name} x={p.x} y={p.y} className="hero-map__city">{c.name}</text>
          );
        })}
      </svg>

      <div className="hero-map__badge hero-map__badge--top">
        <strong>5</strong>
        <span>Signature<br />safaris</span>
      </div>
      <div className="hero-map__badge hero-map__badge--bottom">
        <span className="dot-live" /> Morning &amp; evening safaris daily
      </div>
    </div>
  );
}
