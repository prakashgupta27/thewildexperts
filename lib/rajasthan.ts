// Simplified outline of Rajasthan (lon, lat), projected to SVG coordinates.
// Good enough for a decorative, interactive map; it is not survey-accurate.

const outline: [number, number][] = [
  // North tip (Sri Ganganagar) -> Hanumangarh -> Churu -> Jhunjhunu
  [73.88, 30.22], [74.08, 30.12], [74.28, 29.95], [74.55, 29.88], [74.72, 29.68],
  [75.05, 29.62], [75.32, 29.42], [75.42, 29.15], [75.65, 28.92], [75.95, 28.72],
  [76.12, 28.45], [76.38, 28.32], [76.58, 28.18],
  // Alwar -> Bharatpur -> Dholpur (eastern beak)
  [76.88, 28.22], [77.12, 27.95], [77.38, 27.85], [77.52, 27.68], [77.45, 27.45],
  [77.68, 27.32], [77.55, 27.12], [77.78, 26.98], [78.05, 26.92], [78.28, 26.82],
  [78.12, 26.68], [77.88, 26.65],
  // Chambal border (Karauli -> Sawai Madhopur -> Kota)
  [77.65, 26.52], [77.38, 26.35], [77.05, 26.18], [76.82, 25.95], [76.62, 25.68],
  [76.55, 25.45],
  // Baran & Jhalawar southeast peninsula
  [76.85, 25.42], [77.15, 25.25], [77.32, 24.98], [77.15, 24.75], [76.88, 24.62],
  [76.78, 24.38], [76.68, 24.12], [76.38, 23.95], [76.08, 24.08], [75.88, 24.28],
  // Deep MP/Neemuch indentation into Chittorgarh/Bhilwara
  [75.72, 24.55], [75.55, 24.85], [75.38, 25.08], [75.15, 24.92], [74.98, 24.72],
  [74.82, 24.48], [74.95, 24.22], [74.75, 23.92],
  // Pratapgarh -> Banswara (southern tip)
  [74.68, 23.62], [74.58, 23.32], [74.42, 23.08], [74.18, 23.12], [73.95, 23.32],
  // Dungarpur -> Udaipur -> Sirohi
  [73.72, 23.52], [73.52, 23.78], [73.28, 24.02], [73.02, 24.22], [72.72, 24.38],
  [72.42, 24.55],
  // Jalore -> Barmer
  [72.05, 24.62], [71.68, 24.55], [71.32, 24.62], [71.02, 24.72], [70.82, 25.02],
  [70.62, 25.35], [70.38, 25.68], [70.12, 25.95],
  // Jaisalmer westernmost nose -> Bikaner -> Sri Ganganagar
  [69.85, 26.25], [69.62, 26.52], [69.48, 26.82], [69.52, 27.08], [69.85, 27.32],
  [70.25, 27.58], [70.62, 27.82], [71.05, 27.88], [71.48, 27.95], [71.88, 28.18],
  [72.22, 28.52], [72.58, 28.88], [72.92, 29.22], [73.22, 29.55], [73.42, 29.88],
  [73.65, 30.08],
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
