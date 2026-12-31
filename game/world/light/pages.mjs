import{adds as $adds,run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./pages.mjs";$run.rule=3;const $z=(v)=>{$run.add=0;return v};

export const PAGES = 127, GRID = 64, GUARD = 8, SAMPLES = 32;
export { DISC8, WEIGHTS, traceText } from "./filter.js";
const AREA = 2 * GRID * GRID;
export function resolution(px, target, largest) {
  const bits = Math.log2(Math.min(largest, Math.max(64, target)));
  return px && Math.abs(bits - Math.log2(px)) < 0.75 ? px : 2 ** Math.round(bits);
}





export function budget(p, pixels, ms, detail, render = 1) {
  const part = Math.min(detail, render) ** 2;
  const rate = ms > 0 ? 1e9 / (60 * 64 * ms) : 0;
  
  
  const work = 8 * rate * part / Math.max(1e6, pixels);
  p.strata = work >= 16 ? 4 : work >= 4 ? 2 : 1;
  const area = Math.max(64 ** 2, Math.min(2 * pixels * part, Math.max(rate * part, (512 * detail) ** 2)));
  if (area >= p.area * 0.8 && area <= p.area * 1.25) return false;
  p.area = area;
  
  
  
  const target = Math.max(Math.min(256, Math.sqrt(area / 4)), Math.sqrt(area / 16));
  return tiles(p, area, target);
}
export function tiles(p, area, target, group = 1) {
  const px = resolution(p.px, target, 512);
  const count = area / (px * px);
  const limit = Math.max(1, Math.min(PAGES, group * Math.round(count / group) || Math.round(count)));
  const changed = px !== p.px || limit !== p.limit;
  p.px = px; p.limit = limit;
  return changed;
}
const words = images => 4 * (3 + images * 4 + PAGES * 5);
export const tableOf = images => new Uint32Array(words(images));
export function pool(images, table = tableOf(images)) {
  return { images, px: 0, limit: 0, area: 0, used: 0, last: 0, keys: new Int32Array(PAGES),
    
    by: [], nodes: [null], heap: [], table, floats: new Float32Array(table.buffer),
    bytes: new Uint8Array(table.buffer), published: new Int32Array(PAGES), remap: false, dirty: 0 };
}
export const imageOf = key => Math.floor(key / AREA);
export const gridOf = key => 1 << ((31 - Math.clz32(key % AREA)) >> 1);
export const column = (key, n) => key & (n - 1);
export const line = (key, n) => (key / n) & (n - 1);



export function mark(p, image, x, y, wanted, base) {
  if (!p.limit || !(x >= 0 && x < 1 && y >= 0 && y < 1 && wanted > base)) return;
  const nodes = p.nodes, by = p.by[image] ??= new Uint32Array(AREA);
  const gain = Math.log2(wanted / base), inner = p.px - 2 * GUARD;
  const col = x * GRID | 0, row = y * GRID | 0, offset = image * AREA;
  let parent = null;
  for (let level = 1, shift = Math.log2(GRID) - 1, step = Math.log2(2 * inner / base); shift >= 0; level++, shift--, step++) {
    if (step <= 0) continue;
    const address = (((1 << level) + (row >>> shift)) << level) + (col >>> shift), key = offset + address;
    let i = by[address];
    
    
    let c = nodes[i];
    if (i > p.used || !c || c.key !== key) {
      by[address] = i = ++p.used;
      c = nodes[i] ??= { value: 0, key: 0, parent: null, step: 0, count: 0, benefit: 0, held: false, taken: false };
      c.key = key; c.parent = parent; c.step = step;
      c.count = c.benefit = 0; c.held = c.taken = false;
      p.heap[i] = c;
    }
    parent = c; $z(parent.count += $adds(1)); parent.benefit += Math.min(gain, step);
    if (step >= gain) break;
  }
}
const nodeOf = (p, k) => {
  if (!k) return null;
  const i = p.by[imageOf(k)][k % AREA];
  return i && i <= p.used && p.nodes[i].key === k ? p.nodes[i] : null;
};
function priority(c) {
  let covered = 0;
  for (let a = c.parent; a; a = a.parent) if (a.taken) { covered = a.step; break; }
  return (c.benefit - covered * c.count) * (c.held ? 2 ** 0.25 : 1);
}
const higher = (a, b) => a.value === b.value ? a.key < b.key : a.value > b.value;
function sift(h, i, end, top) {
  for (let j; (j = 2 * i) <= end; i = j) {
    if (j < end && higher(h[j + 1], h[j])) j++;
    if (!higher(h[j], top)) break;
    h[i] = h[j];
  }
  h[i] = top;
}




export function allocate(p) {
  const { heap, keys, limit, nodes } = p;
  if (!p.used || !limit) {
    if (p.last) keys.fill(0, 0, p.last);
    p.used = p.last = 0;
    return;
  }
  for (let i = 0; i < p.last; i++) {
    const c = nodeOf(p, keys[i]);
    if (c) c.held = true;
  }
  for (let i = p.used; i > 0; i--) {
    const c = nodes[i];
    c.value = c.benefit * (c.held ? 2 ** 0.25 : 1);
    if (2 * i <= p.used) sift(heap, i, p.used, c);
  }
  let end = p.used, n = 0;
  while (end && n < limit) {
    const c = heap[1], value = c.count ? priority(c) : 0;
    if (value > 0 && value < c.value) {
      c.value = value; sift(heap, 1, end, c); continue;
    }
    const tail = heap[end--];
    if (end) sift(heap, 1, end, tail);
    if (!(value > 0)) continue;
    c.taken = true; n++;
    for (let a = c.parent; a; a = a.parent) {
      $z(a.count -= $adds(c.count)); a.benefit -= c.count * a.step;
      if (a.taken) {
        if (!a.count) { a.taken = false; n--; }
        break;
      }
    }
  }
  
  
  let last = 0;
  for (let i = 0; i < p.last; i++) {
    const c = nodeOf(p, keys[i]);
    if (!c?.taken || i >= limit) keys[i] = 0;
    else { last = i + 1; c.taken = false; }
  }
  for (let i = 1, next = 0; i <= p.used; i++) {
    const c = nodes[i], k = c.key;
    if (!c.taken) continue;
    while (keys[next]) next++;
    keys[next++] = k;
    last = Math.max(last, next);
  }
  p.used = 0; p.last = last;
}
function set(p, i, v) {
  if (p.floats[i] !== Math.fround(v)) { p.floats[i] = v; p.dirty = Math.max(p.dirty, i + 1); }
}
export function publish(p, i, slot, x, y) {
  const key = slot >= 0 ? p.keys[i] : 0;
  if (p.published[i] !== key) { p.published[i] = key; p.remap = true; }
  if (!key) return;
  const o = 12 + 4 * i;
  set(p, o, x); set(p, o + 1, y); set(p, o + 2, gridOf(key)); set(p, o + 3, slot);
}


export function phase(p, k, slot, x, y) {
  set(p, k, slot + 1); set(p, k + 4, x - Math.round(x)); set(p, k + 8, y - Math.round(y));
}
const MAP = 12 + 4 * PAGES;
export function directory(p) {
  if (p.remap) {
    const { bytes, published, images } = p, start = MAP * 4;
    bytes.fill(0, start, start + 64 * images);
    let dirs = 0;
    
    for (let n = 1; n <= GRID; n *= 2) for (let i = 0; i < p.last; i++) {
      const key = published[i];
      if (!key || gridOf(key) !== n) continue;
      let at = start + imageOf(key) * 64, side = 8 / n;
      const x = column(key, n), y = line(key, n);
      if (n > 8) {
        const cell = at + Math.floor(x * side) + 8 * Math.floor(y * side);
        if (bytes[cell] < 128) {
          const block = start + 64 * (images + dirs);
          bytes.fill(bytes[cell], block, block + 64);
          bytes[cell] = 128 + dirs++;
        }
        at = start + 64 * (images + bytes[cell] - 128); side = GRID / n;
      }
      at += (x * side & 7) + 8 * (y * side & 7);
      for (let j = 0; j < side; j++, at += 8) bytes.fill(i + 1, at, at + side);
    }
    p.dirty = MAP + 16 * (images + dirs);
    p.remap = false;
  }
  const words = p.dirty; p.dirty = 0;
  return words;
}
export const pageText = (name, tex, images, centered) => `
var<uniform> ${name}Pages: array<vec4u, ${words(images) / 4}>;
fn ${name}Code_(o: u32) -> u32 {
  let v = ${name}Pages[${MAP / 4}u + (o >> 4u)];
  // Keep the four component indexes literal. Dynamic indexing read
  // only the first word of the address on older Vulkan drivers.
  let pair = select(v.xy, v.zw, (o & 8u) != 0u);
  let w = select(pair.x, pair.y, (o & 4u) != 0u);
  return (w >> ((o & 3u) * 8u)) & 255u;
}
fn ${name}Cell_(cell: vec2u, k: u32) -> u32 {
  let root = ${name}Code_(64u*k + (cell.x >> 3u) + (cell.y & 56u));
  var code = root;
  if root >= 128u { code = ${name}Code_(64u*(${images}u + root - 128u) + (cell.x & 7u) + 8u*(cell.y & 7u)); }
  return code;
}
fn ${name}Page_(uv: vec2f, image: u32, radius: f32) -> vec4f {
  ${centered ? `let matches = bitcast<vec4f>(sunPages[0]) == vec4f(f32(image + 1u));
  if !any(matches) { return vec4f(0.0); }
  let k = u32(dot(vec4f(matches), vec4f(0.0, 1.0, 2.0, 3.0)));
  let turn = vec2f(bitcast<f32>(sunPages[1][k]), bitcast<f32>(sunPages[2][k]));
  let g = (uv + turn + 1.0) * 64.0;` : `let k = image;
  let g = clamp(uv * 64.0, vec2f(0.0), vec2f(63.99999));`}
  let cell = vec2u(g) & vec2u(63u);
  let code = ${name}Cell_(cell, k);
  if code == 0u { return vec4f(0.0); }
  let r = bitcast<vec4f>(${name}Pages[2u + code]);
  let slot = u32(r.w); let view = ${tex}_camera[slot].viewport;
  let px = ${tex}_camera[slot].resolution.x;
  let delta = uv - r.xy;
  let border = (0.5 / r.z - abs(delta)) * px;
  let room = min(border.x, border.y);
  if radius * px > room + ${GUARD - 1}.0 || px < 2.0 { return vec4f(0.0); }
  var weight = 1.0;
  ${centered ? `// Fade only where the next cell has no refinement. Shared
  // boundaries must not cut thin shadows in two.
  if room < ${GUARD}.0 {
    let step = select(vec2u(63u), vec2u(1u), delta > vec2f(0.0));
    let other = (cell + step) & vec2u(63u);
    if border.x < ${GUARD}.0 && sunCell_(vec2u(other.x, cell.y), k) == 0u { weight = smoothstep(0.0, ${GUARD}.0, border.x); }
    if border.y < ${GUARD}.0 && sunCell_(vec2u(cell.x, other.y), k) == 0u { weight = min(weight, smoothstep(0.0, ${GUARD}.0, border.y)); }
  }` : ""}
  let on = ${centered ? "delta + 0.5" : "uv"};
  return vec4f(view.xy + on * view.zw, 1.0 / px, weight);
}
`;

;$run.rule=2;$module("light/pages.mjs",$m,{});
