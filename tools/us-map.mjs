// us-map.mjs: decode us-atlas states-albers-10m (TopoJSON, already Albers-USA projected to 975x610) into simplified
// SVG path data per state -> src/content/us-states.json. Node builtins only.
//   node tools/us-map.mjs [tolerance=0.55]
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const TOL = Number(process.argv[2] || 0.55);
const topo = JSON.parse(fs.readFileSync(path.join(ROOT, 'audit/data/geo/states-albers-10m.json'), 'utf8'));
const { scale = [1, 1], translate = [0, 0] } = topo.transform || {};

// decode delta-encoded, quantized arcs
const arcs = topo.arcs.map((arc) => { let x = 0, y = 0; return arc.map(([dx, dy]) => { x += dx; y += dy; return [x * scale[0] + translate[0], y * scale[1] + translate[1]]; }); });
const arcPts = (i) => (i >= 0 ? arcs[i] : arcs[~i].slice().reverse());
const ring = (ids) => { const out = []; ids.forEach((id, k) => { const p = arcPts(id); out.push(...(k ? p.slice(1) : p)); }); return out; };

// Douglas-Peucker
const dp = (pts, tol) => {
  if (pts.length < 4) return pts;
  const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop(); let max = 0, idx = -1;
    const [ax, ay] = pts[a], [bx, by] = pts[b]; const dx = bx - ax, dy = by - ay; const L = Math.hypot(dx, dy);
    // a closed ring starts and ends on the same point: measure plain distance from it instead of a line distance
    for (let i = a + 1; i < b; i++) { const d = L < 1e-6 ? Math.hypot(pts[i][0] - ax, pts[i][1] - ay) : Math.abs(dy * pts[i][0] - dx * pts[i][1] + bx * ay - by * ax) / L; if (d > max) { max = d; idx = i; } }
    if (max > tol && idx > -1) { keep[idx] = 1; stack.push([a, idx], [idx, b]); }
  }
  return pts.filter((_, i) => keep[i]);
};
const r1 = (n) => Math.round(n * 10) / 10;
const toD = (rings) => rings.map((r) => { const s = dp(r, TOL); if (s.length < 3) return ''; return 'M' + s.map(([x, y]) => `${r1(x)},${r1(y)}`).join('L') + 'Z'; }).join('');

const ABBR = { '01': 'AL', '02': 'AK', '04': 'AZ', '05': 'AR', '06': 'CA', '08': 'CO', '09': 'CT', '10': 'DE', '11': 'DC', '12': 'FL', '13': 'GA', '15': 'HI', '16': 'ID', '17': 'IL', '18': 'IN', '19': 'IA', '20': 'KS', '21': 'KY', '22': 'LA', '23': 'ME', '24': 'MD', '25': 'MA', '26': 'MI', '27': 'MN', '28': 'MS', '29': 'MO', '30': 'MT', '31': 'NE', '32': 'NV', '33': 'NH', '34': 'NJ', '35': 'NM', '36': 'NY', '37': 'NC', '38': 'ND', '39': 'OH', '40': 'OK', '41': 'OR', '42': 'PA', '44': 'RI', '45': 'SC', '46': 'SD', '47': 'TN', '48': 'TX', '49': 'UT', '50': 'VT', '51': 'VA', '53': 'WA', '54': 'WV', '55': 'WI', '56': 'WY', '72': 'PR', '60': 'AS', '66': 'GU', '69': 'MP', '78': 'VI' };
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const states = [];
for (const g of topo.objects.states.geometries) {
  const polys = g.type === 'Polygon' ? [g.arcs] : g.type === 'MultiPolygon' ? g.arcs : [];
  const rings = polys.flatMap((p) => p.map(ring));
  const d = toD(rings);
  if (!d) continue;
  // label point: centroid of the largest outer ring (area-weighted)
  let best = null, bestA = 0;
  for (const p of polys) { const r = ring(p[0]); let A = 0, cx = 0, cy = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const f = r[j][0] * r[i][1] - r[i][0] * r[j][1]; A += f; cx += (r[j][0] + r[i][0]) * f; cy += (r[j][1] + r[i][1]) * f; } A /= 2; if (Math.abs(A) > bestA) { bestA = Math.abs(A); best = [cx / (6 * A), cy / (6 * A)]; } }
  states.push({ fips: g.id, abbr: ABBR[g.id] || g.id, name: g.properties.name, slug: slug(g.properties.name), d, cx: r1(best[0]), cy: r1(best[1]), area: Math.round(bestA) });
}
states.sort((a, b) => a.name.localeCompare(b.name));
const out = { source: 'us-atlas 3.0.1 states-albers-10m (ISC licence; geometry from the US Census Bureau cartographic boundary files)', viewBox: '0 0 975 610', tolerance: TOL, states };
fs.writeFileSync(path.join(ROOT, 'src/content/us-states.json'), JSON.stringify(out));
console.log(`states ${states.length}, path bytes ${states.reduce((n, s) => n + s.d.length, 0)}`);
