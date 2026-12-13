// Simplified outline of Rajasthan (lon, lat), projected to SVG coordinates.
// Good enough for a decorative, interactive map; it is not survey-accurate.

const outline: [number, number][] = [
  [73.88, 30.3], [74.35, 30.0], [74.55, 29.7], [75.1, 29.62], [75.4, 29.3],
  [75.6, 28.95], [75.95, 28.65], [76.15, 28.3], [76.55, 28.2], [76.95, 28.25],
  [77.15, 27.85], [77.5, 27.82], [77.62, 27.45], [77.95, 27.15], [78.25, 26.85],
  [78.05, 26.5], [77.45, 26.3], [76.95, 26.05], [76.75, 25.75], [76.6, 25.45],
  [77.05, 25.3], [77.35, 24.95], [77.0, 24.6], [76.65, 24.25], [76.2, 23.95],
  [75.85, 24.25], [75.55, 24.55], [75.2, 24.3], [74.85, 23.85], [74.55, 23.3],
  [74.2, 23.15], [73.75, 23.45], [73.4, 23.85], [73.1, 24.2], [72.65, 24.45],
  [72.1, 24.6], [71.6, 24.55], [71.1, 24.6], [70.7, 24.95], [70.45, 25.55],
  [70.05, 25.95], [69.6, 26.45], [69.5, 26.9], [69.9, 27.4], [70.6, 27.85],
  [71.3, 27.9], [71.9, 28.2], [72.35, 28.75], [72.85, 29.2], [73.25, 29.6],
  [73.4, 29.95],
];

export const MAP_W = 540;
export const MAP_H = 490;

const LON0 = 69.2;
const LAT0 = 30.55;
const SX = 58;
const SY = 63;

export const project = (lon: number, lat: number) => ({
  x: +((lon - LON0) * SX).toFixed(1),
  y: +((LAT0 - lat) * SY).toFixed(1),
});

export const rajasthanPath =
  outline
    .map(([lon, lat], i) => {
      const { x, y } = project(lon, lat);
      return `${i === 0 ? "M" : "L"}${x} ${y}`;
    })
    .join(" ") + " Z";

// A few cities for orientation on the map
export const cities = [
  { name: "Jaipur", lon: 75.79, lat: 26.91 },
  { name: "Jaisalmer", lon: 70.91, lat: 26.92 },
  { name: "Jodhpur", lon: 73.02, lat: 26.24 },
  { name: "Udaipur", lon: 73.71, lat: 24.58 },
  { name: "Bikaner", lon: 73.31, lat: 28.02 },
];

// The three Jaipur experiences are only a few km apart, so on a state-wide
// map their pins would overlap. Nudge them apart for display.
const pinNudge: Record<string, [number, number]> = {
  "jhalana-leopard-safari": [-16, 12],
  "amagarh-leopard-safari": [16, 6],
  "elephant-village-hathi-gaon": [-2, -16],
};

export const pinPos = (slug: string, lon: number, lat: number, spread = 1) => {
  const p = project(lon, lat);
  const [dx, dy] = pinNudge[slug] ?? [0, 0];
  return { x: p.x + dx * spread, y: p.y + dy * spread };
};

// URL of a Next-optimised (WebP/AVIF, resized) version of a /public image,
// for places like SVG <image> where <Image> can't be used.
export const optimized = (src: string, w = 828) =>
  `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=75`;
