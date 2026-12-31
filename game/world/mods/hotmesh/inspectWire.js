import{run as $run}from"../../../../spawn/core/run.mjs";import{module as $module}from"../../../../spawn/core/world.mjs";import*as $m from"./inspectWire.js";$run.rule=3;
import {mul,trs} from "./inspectShape.js"

const zz = (v) => (v >>> 1) ^ -(v & 1);
function vbyte(d, at) { let r = 0, s = 0, b; do { b = d[at.i++]; r |= (b & 127) << s; s += 7; } while (b & 128 && s < 35); return r >>> 0; }
function attributes(d, count, size) {
  if ((d[0] & 0xf0) !== 0xa0 || (d[0] & 15) !== 0) throw new Error("vertex codec " + d[0].toString(16));
  
  const out = new Uint8Array(count * size), last = d.slice(d.length - size);
  let block = Math.floor(8192 / size) & ~15; block = Math.min(block, 256);
  let at = 1; const buf = new Uint8Array(256);
  for (let base = 0; base < count; base += block) {
    const n = Math.min(block, count - base), aligned = (n + 15) & ~15, groups = aligned / 16, head = (groups + 3) >> 2;
    for (let k = 0; k < size; k++) {
      const h = at; at += head;
      for (let gi = 0; gi < groups; gi++) {
        const bits = (d[h + (gi >> 2)] >> ((gi & 3) * 2)) & 3, o = gi * 16;
        if (bits === 0) { buf.fill(0, o, o + 16); continue; }
        if (bits === 3) { for (let j = 0; j < 16; j++) buf[o + j] = d[at + j]; at += 16; continue; }
        const w = bits === 1 ? 2 : 4, full = (1 << w) - 1; let extra = at + w * 2, byte = 0, left = 0;
        for (let j = 0; j < 16; j++) {
          if (left === 0) { byte = d[at++]; left = 8; }
          const e = (byte >> (8 - w)) & full; byte = (byte << w) & 255; left -= w;
          if (e === full) buf[o + j] = d[extra++]; else buf[o + j] = e;
        }
        at = extra;
      }
      let p = last[k];
      for (let i = 0; i < n; i++) { const v = buf[i]; p = (p + ((v >>> 1) ^ -(v & 1))) & 255; out[(base + i) * size + k] = p; }
      last[k] = p;
    }
  }
  return out;
}
function triangleCodes(d, count) {
  if ((d[0] & 0xf0) !== 0xe0) throw new Error("index codec " + d[0].toString(16));
  const version = d[0] & 15, fecmax = version >= 1 ? 13 : 15, out = new Uint32Array(count);
  const ef = new Int32Array(32).fill(-1), vf = new Int32Array(16).fill(-1); let eo = 0, vo = 0, next = 0, last = 0;
  let code = 1; const at = { i: 1 + count / 3 }, aux = d.length - 16;
  const pv = (v, c = 1) => { vf[vo] = v; vo = (vo + c) & 15; };
  const pe = (a, b) => { ef[eo * 2] = a; ef[eo * 2 + 1] = b; eo = (eo + 1) & 15; };
  const idx = () => (last = (last + zz(vbyte(d, at))) >>> 0);
  for (let i = 0; i < count; i += 3) {
    const t = d[code++]; let a, b, c;
    if (t < 0xf0) {
      const fe = t >> 4, e = (eo - 1 - fe) & 15; a = ef[e * 2]; b = ef[e * 2 + 1];
      const fec = t & 15;
      if (fec < fecmax) { c = fec === 0 ? next : vf[(vo - 1 - fec) & 15]; const f0 = fec === 0 ? 1 : 0; next += f0; pv(c, f0); }
      else { c = last = fec !== 15 ? (last + (fec - (fec ^ 3))) >>> 0 : idx(); pv(c); }
      out[i] = a; out[i + 1] = b; out[i + 2] = c; pe(c, b); pe(a, c);
    } else {
      let feb, fec;
      if (t < 0xfe) { const x = d[aux + (t & 15)]; feb = x >> 4; fec = x & 15; a = next++; }
      else { const x = d[at.i++]; if (x === 0) next = 0; feb = x >> 4; fec = x & 15; a = t === 0xfe ? next++ : idx(); }
      b = feb === 0 ? next++ : feb === 15 && t >= 0xfe ? idx() : vf[(vo - feb) & 15];
      c = fec === 0 ? next++ : fec === 15 && t >= 0xfe ? idx() : vf[(vo - fec) & 15];
      out[i] = a; out[i + 1] = b; out[i + 2] = c;
      pv(a); pv(b, feb === 0 || (feb === 15 && t >= 0xfe) ? 1 : 0); pv(c, fec === 0 || (fec === 15 && t >= 0xfe) ? 1 : 0);
      pe(b, a); pe(c, b); pe(a, c);
    }
  }
  return out;
}
function indexSequence(d, count) {
  if ((d[0] & 0xf0) !== 0xd0) throw new Error("sequence codec " + d[0].toString(16));
  const out = new Uint32Array(count), last = [0, 0], at = { i: 1 };
  for (let i = 0; i < count; i++) { let v = vbyte(d, at); const cur = v & 1; v >>>= 1; last[cur] = (last[cur] + zz(v)) >>> 0; out[i] = last[cur]; }
  return out;
}

function unpack(e, bins) {
  if (!(e.byteStride > 0 && e.byteStride <= 256 && e.count >= 0 && e.count * e.byteStride <= 8388608) || (e.filter && e.filter!=="NONE")) throw Error("view")
  const src = bins[e.buffer].subarray(e.byteOffset || 0, (e.byteOffset || 0) + e.byteLength);
  if (e.mode === "ATTRIBUTES") return attributes(src, e.count, e.byteStride);
  const ix = e.mode === "TRIANGLES" ? triangleCodes(src, e.count) : indexSequence(src, e.count);
  const out = new Uint8Array(e.count * e.byteStride), dv = new DataView(out.buffer);
  for (let i = 0; i < e.count; i++) e.byteStride === 2 ? dv.setUint16(i * 2, ix[i], true) : dv.setUint32(i * 4, ix[i], true);
  return out;
}
const SIZE = { 5120: 1, 5121: 1, 5122: 2, 5123: 2, 5125: 4, 5126: 4 }, COMP = { MAT4: 16, SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };
function reader(g, bin) {
  const done = {};
  return (ai) => {
    const a = g.accessors[ai], bv = g.bufferViews[a.bufferView], mx = bv.extensions && bv.extensions.EXT_meshopt_compression;
    if (!(a.count > 0 && a.count <= 90000)) throw Error("limit")
    let base = bin, off = (bv.byteOffset || 0) + (a.byteOffset || 0);
    if (mx) { done[a.bufferView] = done[a.bufferView] || unpack(mx, [bin]); base = done[a.bufferView]; off = a.byteOffset || 0; }
    const n = COMP[a.type], cs = SIZE[a.componentType], stride = (mx ? mx.byteStride : bv.byteStride) || n * cs;
    const dv = new DataView(base.buffer, base.byteOffset + off);
    const out = new Float64Array(a.count * n), norm = a.normalized;
    for (let i = 0; i < a.count; i++) for (let c = 0; c < n; c++) {
      const o = i * stride + c * cs; let v;
      switch (a.componentType) {
        case 5126: v = dv.getFloat32(o, true); break;
        case 5125: v = dv.getUint32(o, true); break;
        case 5123: v = dv.getUint16(o, true); if (norm) v /= 65535; break;
        case 5122: v = dv.getInt16(o, true); if (norm) v = Math.max(v / 32767, -1); break;
        case 5121: v = dv.getUint8(o); if (norm) v /= 255; break;
        default: v = dv.getInt8(o); if (norm) v = Math.max(v / 127, -1);
      }
      out[i * n + c] = v;
    }
    return out;
  };
}

export function triangles(bytes) {
  const v = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const len = v.getUint32(12, true);
  const g = JSON.parse(new TextDecoder().decode(bytes.subarray(20, 20 + len)));
  const at = 20 + len, blen = v.getUint32(at, true), bin = bytes.subarray(at + 8, at + 8 + blen);
  const read = reader(g, bin), P = [], T = [], weld = new Map();
  let elements = 0, points = 0
  
  const W = [];
  const world = (ni, m) => { W[ni] = mul(m, trs(g.nodes[ni])); for (const c of g.nodes[ni].children || []) world(c, W[ni]); };
  for (const r of g.scenes[g.scene || 0].nodes) world(r, [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
  const walk = (ni, m) => {
    const n = g.nodes[ni], w = mul(m, trs(n));
    if (n.mesh !== undefined) for (const p of g.meshes[n.mesh].primitives) {
      if (p.mode !== undefined && p.mode !== 4) continue;
      elements += g.accessors[p.indices ?? p.attributes.POSITION].count; points += g.accessors[p.attributes.POSITION].count; if (elements > 54000 || points > 54000) throw Error("limit")
      const pos = read(p.attributes.POSITION), count = pos.length / 3;
      const map = new Int32Array(count);
      
      const sk = n.skin !== undefined && p.attributes.JOINTS_0 !== undefined ? g.skins[n.skin] : null;
      let J = null, Wt = null, B = null;
      if (sk) {
        J = read(p.attributes.JOINTS_0); Wt = read(p.attributes.WEIGHTS_0);
        const ib = sk.inverseBindMatrices !== undefined ? read(sk.inverseBindMatrices) : null;
        B = sk.joints.map((j, k) => mul(W[j], ib ? Array.from(ib.subarray(k * 16, k * 16 + 16)) : [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]));
      }
      for (let i = 0; i < count; i++) {
        const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2];
        let X, Y, Z;
        if (sk) {
          X = Y = Z = 0;
          for (let k = 0; k < 4; k++) {
            const wt = Wt[i * 4 + k]; if (!wt) continue; const q = B[J[i * 4 + k]];
            X += wt * (q[0] * x + q[4] * y + q[8] * z + q[12]); Y += wt * (q[1] * x + q[5] * y + q[9] * z + q[13]); Z += wt * (q[2] * x + q[6] * y + q[10] * z + q[14]);
          }
        } else { X = w[0] * x + w[4] * y + w[8] * z + w[12]; Y = w[1] * x + w[5] * y + w[9] * z + w[13]; Z = w[2] * x + w[6] * y + w[10] * z + w[14]; }
        const key = Math.round(X * 1e5) + "," + Math.round(Y * 1e5) + "," + Math.round(Z * 1e5);
        let id = weld.get(key); if (id === undefined) { id = P.length / 3; P.push(X, Y, Z); weld.set(key, id); }
        map[i] = id;
      }
      const idx = p.indices !== undefined ? read(p.indices) : null, nt = (idx ? idx.length : count) / 3;
      for (let t = 0; t < nt; t++) {
        const a = map[idx ? idx[t * 3] : t * 3], b = map[idx ? idx[t * 3 + 1] : t * 3 + 1], c = map[idx ? idx[t * 3 + 2] : t * 3 + 2];
        if (a !== b && b !== c && a !== c) T.push(a, b, c);
      }
    }
    for (const c of n.children || []) walk(c, w);
  };
  const I = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  for (const r of g.scenes[g.scene || 0].nodes) walk(r, I);
  return { P, T };
}

;$run.rule=2;$module("mods/hotmesh/inspectWire.js",$m,{"game":true});
