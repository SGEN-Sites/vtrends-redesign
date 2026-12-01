// geo.mjs: place a longitude/latitude on the us-atlas "albers" map (d3.geoAlbersUsa lower-48 settings:
// conic equal-area, parallels 29.5/45.5, rotate [96, 0], center [-0.6, 38.7], scale 1300, translate [487.5, 305]).
const rad = Math.PI / 180;
const P0 = 29.5 * rad, P1 = 45.5 * rad;
const sy0 = Math.sin(P0);
const n = (sy0 + Math.sin(P1)) / 2;
const c = 1 + sy0 * (2 * n - sy0);
const r0 = Math.sqrt(c) / n;
const raw = (lam, phi) => { const r = Math.sqrt(c - 2 * n * Math.sin(phi)) / n; return [r * Math.sin(lam * n), r0 - r * Math.cos(lam * n)]; };
const K = 1300, TX = 487.5, TY = 305;
const [CX, CY] = raw(-0.6 * rad, 38.7 * rad);
export const albers = (lon, lat) => { const [x, y] = raw((lon + 96) * rad, lat * rad); return [TX + K * (x - CX), TY - K * (y - CY)]; };
