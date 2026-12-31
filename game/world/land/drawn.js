import{module as $module,on}from"../../../spawn/core/world.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./drawn.js";$run.rule=3;


import { LAND } from "./words.js";

let came = 0; const places = Array.from(Array(4096)), rows = [], spare = [], ears = [], tiers = [], tierBySize = new Map();
const colHash = (space, cx, cz, mask) => ((Math.imul(cx, 73856093) ^ Math.imul(cz, 19349663) ^ Math.imul(space, 83492791)) & mask);
const rehash = (tier) => {
  const mask = (tier.buckets.length << 1) - 1, buckets = new Array(mask + 1);
  for (let i = 0, list = tier.list; i < list.length; i++) { const c = list[i], h = colHash(c.of.space, c.cx, c.cz, mask); c.colNext = buckets[h]; buckets[h] = c; }
  tier.buckets = buckets; tier.mask = mask;
};
const packTier = (tier) => {
  const list = tier.list, size = tier.size; let cap = 256; while (cap < list.length) cap <<= 1;
  const b = (tier.bounds = new Float64Array(cap * 4));
  for (let i = 0, k = 0; i < list.length; i++, k += 4) { const o = list[i].of; b[k] = o.x; b[k + 1] = o.x + size; b[k + 2] = o.z; b[k + 3] = o.z + size; }
};
const lies = (c) => {
  const { space, x, z, size } = c.of; let tier = tierBySize.get(size);
  if (!tier) { tier = { size, list: [], buckets: new Array(256), mask: 255, bounds: new Float64Array(4 * 256) }; tierBySize.set(size, tier); tiers.push(tier); } 
  if (tier.bounds === undefined) packTier(tier);
  const ti = tier.list.length, k = ti * 4;
  if (k === tier.bounds.length) { const more = new Float64Array(2 * k); more.set(tier.bounds); tier.bounds = more; }
  const b = tier.bounds; b[k] = x; b[k + 1] = x + size; b[k + 2] = z; b[k + 3] = z + size;
  c.tier = tier; c.tRow = ti; c.cx = Math.floor(x / size); c.cz = Math.floor(z / size); tier.list.push(c);
  if (tier.list.length > tier.buckets.length) rehash(tier);
  else { const h = colHash(space, c.cx, c.cz, tier.mask); c.colNext = tier.buckets[h]; tier.buckets[h] = c; }
};

for (let c of places) for (; c; c = c.same) if (c.tier === undefined) lies(c);
for (let t = 0; t < tiers.length; t++) if (tiers[t].bounds === undefined) packTier(tiers[t]);
export const drawn = { get size() { return rows.length; }, values: () => rows.slice().sort((a, b) => a.came - b.came) };
export function hears(f) { ears.push(f); on("end", () => { const k = ears.indexOf(f); if (k >= 0) ears.splice(k, 1); }); }
export function over(space, x0, z0, x1, z1, f, y0, y1) {
  for (let t = 0; t < tiers.length; t++) {
    const tier = tiers[t], size = tier.size, list = tier.list, n = list.length;
    const cx0 = Math.floor(x0 / size), cx1 = Math.ceil(x1 / size) - 1, cz0 = Math.floor(z0 / size), cz1 = Math.ceil(z1 / size) - 1;
    if (cx1 < cx0 || cz1 < cz0) continue;
    if ((cx1 - cx0 + 1) * (cz1 - cz0 + 1) * 8 < n) {
      const buckets = tier.buckets, mask = tier.mask, hs = Math.imul(space, 83492791);
      for (let cz = cz0; cz <= cz1; cz++) {
        const hz = Math.imul(cz, 19349663) ^ hs;
        for (let cx = cx0; cx <= cx1; cx++) {
          for (let c = buckets[(Math.imul(cx, 73856093) ^ hz) & mask]; c; ) {
            const next = c.colNext, o = c.of;
            if (c.cx === cx && c.cz === cz && o.space === space && o.x < x1 && o.x + size > x0 && o.z < z1 && o.z + size > z0 && !(o.y >= y1 || o.y + size <= y0)) f(c);
            c = next;
          }
        }
      }
    } else {
      for (let b = tier.bounds, i = 0, k = 0; i < n; i++, k += 4) {
        if (b[k] < x1 && b[k + 1] > x0 && b[k + 2] < z1 && b[k + 3] > z0) {
          const c = list[i], o = c.of;
          if (o.space === space && !(o.y >= y1 || o.y + size <= y0)) f(c);
        }
      }
    }
  }
}
on("meshed", (mesh, of, lod, again) => {
  if (of.at !== undefined || of.size === undefined) return;
  
  const { space, x, y, z, size } = of, s = 31 - Math.clz32(size | 1), at = ((x >> s) + 37 * (z >> s) + 1021 * (y >> s) + 331 * s ^ space) & 4095, first = places[at]; let c = first, b, o;
  while (c && (o = c.of) !== of && !(c.mesh === mesh && o.x === x && o.y === y && o.z === z && o.size === size && o.space === space)) c = (b = c).same;
  if (!c && (mesh == null || lod === undefined)) return;
  if (lod === undefined) {
    if (b) b.same = c.same; else places[at] = c.same;
    const tier = c.tier, h = colHash(space, c.cx, c.cz, tier.mask);
    let prev, cur = tier.buckets[h]; while (cur && cur !== c) { prev = cur; cur = cur.colNext; }
    if (cur) { if (prev) prev.colNext = cur.colNext; else tier.buckets[h] = cur.colNext; }
    const tLast = tier.list.pop(), ti = c.tRow;
    if (tLast !== c) { tier.list[ti] = tLast; tLast.tRow = ti; const lastK = tier.list.length * 4; tier.bounds.copyWithin(ti * 4, lastK, lastK + 4); }
    if (tier.list.length === 0) { tierBySize.delete(size); const idx = tiers.indexOf(tier); if (idx >= 0) tiers.splice(idx, 1); }
    c.colNext = c.tier = undefined;
    spare.push(c); const last = rows.pop(), k = c.row; if (last !== c) { rows[k] = last; last.row = k; }
    for (let i = 0; i < ears.length; i++) (0, ears[i])(c, null, false); return;
  }
  const cell = LAND.cell === null ? size : LAND.cells ? size / LAND.cells(size, lod) : LAND.cell(size, lod), was = c?.cell;
  if (!c) {
    const n = rows.length;
    places[at] = c = spare.pop() ?? { mesh, of, cell, row: n, same: first, came, tier: undefined, tRow: 0, cx: 0, cz: 0, colNext: undefined };
    rows.push(c); c.row = n; c.same = first; c.came = came++;
  }
  c.mesh = mesh ?? c.mesh; c.of = of; c.cell = cell; if (c.tier === undefined) lies(c);
  for (let i = 0; i < ears.length; i++) (0, ears[i])(c, was, again === true);
});

;$run.rule=2;$module("land/drawn.js",$m,{});
