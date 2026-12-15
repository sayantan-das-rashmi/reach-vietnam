// Stylised dot-matrix map of the Philippines. Dots are generated from simplified island outlines.
type P = [number, number]; // lon, lat
const islands: P[][] = [
  // Luzon
  [[120.6,18.5],[122.2,18.5],[122.4,17.2],[121.7,15.9],[121.6,15.1],[122.0,14.3],[122.9,14.2],[123.9,13.4],[124.3,12.6],[123.8,12.5],[123.2,13.1],[122.4,13.7],[121.2,13.8],[120.6,13.8],[120.6,14.5],[120.1,14.8],[119.9,16.2],[120.4,16.3],[120.3,17.8]],
  // Mindoro
  [[120.3,13.5],[121.5,13.5],[121.5,12.5],[120.9,12.2],[120.4,13.0]],
  // Palawan
  [[117.2,8.4],[118.6,9.6],[119.5,11.4],[120.0,11.4],[119.3,9.6],[117.9,8.2]],
  // Panay
  [[121.9,11.9],[122.6,11.9],[123.1,11.3],[122.7,10.5],[122.0,10.6]],
  // Negros
  [[122.4,10.9],[123.2,10.8],[123.4,9.6],[123.2,9.0],[122.5,9.8]],
  // Cebu
  [[123.4,11.2],[124.0,10.5],[123.6,9.5],[123.3,9.8],[123.7,10.6]],
  // Bohol
  [[123.8,10.1],[124.6,10.1],[124.4,9.6],[123.9,9.6]],
  // Leyte
  [[124.3,11.5],[125.1,11.3],[125.2,10.2],[124.9,10.0],[124.3,10.8]],
  // Samar
  [[124.3,12.5],[125.7,12.5],[125.7,11.0],[125.0,11.2],[124.3,11.7]],
  // Masbate
  [[123.1,12.4],[124.0,12.5],[123.6,11.8]],
  // Mindanao
  [[122.0,7.0],[122.6,7.9],[123.4,8.7],[124.0,8.6],[125.2,9.6],[126.2,9.3],[126.5,8.2],[126.3,6.8],[125.7,5.9],[125.2,6.1],[124.2,6.1],[123.6,7.2],[123.0,7.8]],
];

const LON0 = 116.6, LON1 = 127, LAT0 = 4.6, LAT1 = 19;
const W = 520, H = Math.round(W * ((LAT1 - LAT0) / ((LON1 - LON0) * Math.cos((12 * Math.PI) / 180))));
const px = (lon: number) => ((lon - LON0) / (LON1 - LON0)) * W;
const py = (lat: number) => ((LAT1 - lat) / (LAT1 - LAT0)) * H;

function inside(pt: P, poly: P[]) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > pt[1] !== yj > pt[1] && pt[0] < ((xj - xi) * (pt[1] - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}

const dots: { x: number; y: number }[] = [];
for (let lat = LAT0; lat <= LAT1; lat += 0.17)
  for (let lon = LON0; lon <= LON1; lon += 0.17)
    if (islands.some((poly) => inside([lon, lat], poly))) dots.push({ x: px(lon), y: py(lat) });

export type Spot = { name: string; lon: number; lat: number; kind: 'copra' | 'charcoal' | 'port'; dx?: number; dy?: number };

export const spots: Spot[] = [
  { name: 'Quezon & Bicol', lon: 122.6, lat: 13.8, kind: 'copra', dx: 14, dy: 16 },
  { name: 'Eastern Visayas', lon: 125.0, lat: 11.3, kind: 'copra', dx: 12, dy: -6 },
  { name: 'Davao Region', lon: 125.7, lat: 7.3, kind: 'copra', dx: 12, dy: 4 },
  { name: 'Zamboanga', lon: 122.5, lat: 7.6, kind: 'copra', dx: -12, dy: 2 },
  { name: 'Caraga (Agusan)', lon: 125.8, lat: 8.7, kind: 'charcoal', dx: 12, dy: -4 },
  { name: 'Palawan', lon: 118.7, lat: 9.5, kind: 'charcoal', dx: -12, dy: 0 },
  { name: 'Sultan Kudarat', lon: 124.4, lat: 6.6, kind: 'charcoal', dx: -12, dy: 10 },
  { name: 'Manila', lon: 120.98, lat: 14.6, kind: 'port', dx: -12, dy: 2 },
  { name: 'Cebu', lon: 123.9, lat: 10.3, kind: 'port', dx: -12, dy: 2 },
  { name: 'Cagayan de Oro', lon: 124.65, lat: 8.48, kind: 'port', dx: -12, dy: 2 },
];

const sourcingConnections = (['copra', 'charcoal'] as const).map((kind) => ({
  kind,
  points: spots
    .filter((spot) => spot.kind === kind)
    .sort((a, b) => b.lat - a.lat)
    .map(({ lon, lat }) => [px(lon), py(lat)].join(','))
    .join(' '),
}));

export default function PhilippinesMap() {
  return (
    <svg viewBox={`-60 -10 ${W + 120} ${H + 20}`} className="pmap" role="img" aria-label="Map of the Philippines showing copra and Coconut Shell Charcoal sourcing regions and export ports">
      {/* Relief is sampled in the same longitude and latitude bounds as the markers. */}
      <image
        href="/philippines-relief.webp"
        width={W}
        height={H}
        preserveAspectRatio="none"
        className="pm-land"
        aria-hidden="true"
      />
      <g className="pm-dots" aria-hidden="true">
        {dots.map((d, i) => (<circle key={i} cx={d.x} cy={d.y} r="2.2" className="pm-dot" style={{ animationDelay: `${(i % 40) * 60}ms` }} />))}
      </g>
      <g aria-hidden="true">
        {sourcingConnections.map(({ kind, points }) => (
          <polyline key={kind} className={`pm-connection pm-${kind}`} points={points} pathLength={100} />
        ))}
      </g>
      {spots.map((s) => {
        const x = px(s.lon), y = py(s.lat);
        const left = (s.dx ?? 12) < 0;
        return (
          <g key={s.name} className={`pm-spot pm-${s.kind}`}>
            <circle cx={x} cy={y} r="16" className="pm-highlight-ring" />
            {s.kind !== 'port' && <circle cx={x} cy={y} r="14" className="pm-pulse" />}
            {s.kind === 'port' ? <rect x={x - 6.5} y={y - 6.5} width="13" height="13" rx="2" transform={`rotate(45 ${x} ${y})`} className="pm-mark" /> : <circle cx={x} cy={y} r="8" className="pm-mark" />}
            <text x={x + (s.dx ?? 12) + (left ? -5 : 5)} y={y + (s.dy ?? 0) + 4} textAnchor={left ? 'end' : 'start'} className="pm-label">{s.name}</text>
          </g>
        );
      })}
    </svg>
  );
}
