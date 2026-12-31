import{gpu}from"../../../spawn/draw/gpu.mjs";import{changedAt as $changedAt,later as $later,module as $module,on,time,worldPosition}from"../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./sheets.js";$run.rule=3;const $s0=$site("avatar/sheets.js",67,0);
import { wordsOf, wordAt, PIECE } from "./words.js";
import { factsOf, lacks } from "./packs.js";
import { bodied, homes, came } from "./homes.js";
import { drapesOf } from "./drapes.js";
import { pieceCell, pieceHas, pieceLets, pieceMost, pieceTakes } from "./pieced.js";
import { FACE_WORN } from "./person.js";
import { STUFF, stuffsOf } from "./stuffs.js";
import { eye } from "../lib/eye.mjs";
import { cellsIn, pictured } from "./madeof.js";



const GREY = "#7f7f7f", FLAT = "#AAABgID/gA==", OWN = "#cb0000", drapeWay = [FLAT], wordPaint = [OWN], wordWay = [GREY], avatarDrapes = new Uint32Array(8).fill(255); avatarDrapes[7] = 1;
export const textures = { wordPaint: { source: wordPaint }, wordWay: { source: wordWay, format: "rgba8unorm" }, drapeWay: { source: drapeWay, format: "rgba8unorm" } };

export const buffers = { avatarDrapes };

const DRAPES = ["cdn/value.761bcb7da81fd33c5b1fd8d6d8465296cfccb64a1242e31c744038fc7993fb61.webp", "cdn/value.de73fa6dbd5712ad04db02040e9f46ab0375385ed524bf829ef248d1cf4fee18.webp", "cdn/value.fcf4d4a33604aa3faa106d24090bfba47c19a3baeda4d44cb9a080094715bda4.webp", "cdn/value.0ba5d5b1ab34ac52a254723175e09bb9c02f127c32c0bcb0093abecc4c151603.webp"], WAYS = [0, 1, 1, 1, 2, 3], hangs = (w, l) => { WAYS.forEach((k, d) => { if (k === w) avatarDrapes[d] = l; }); gpu.writeBuffer(avatarDrapes); }, waysOf = (P) => [...new Set(drapesOf(P).map((d) => WAYS[d]))];



const WORDS = { on: [], at: [], lists: [[wordPaint, OWN], [wordWay, GREY]], most: 99, since: NaN, due: NaN, low: NaN, fits: (n) => (n > 8 ? Math.min(99, Math.ceil(n / 8) * 8) : 2 ** Math.ceil(Math.log2(n || 1))) }, HUNG = { on: [], at: [], lists: [[drapeWay, FLAT]], most: 4, since: NaN, due: NaN, low: NaN, fits: (n) => n || 1 }, sheetOf = (w) => (typeof w === "number" ? HUNG : WORDS);
const wearsOf = new Map(), wearers = new Map(), spare = new Map(), NONE = [];

let until = Infinity, bell = 0; const wakes = (t) => { if (t < until) { until = t; clearTimeout(bell); bell = setTimeout(turns, Math.max(0, 1000 * (t - time.now))); } }, leaves = (w, s) => { spare.set(w, time.now + s); wakes(time.now + s); };
function tally(t, list) {
  for (const w of list) { wearers.set(w, (wearers.get(w) ?? 0) + 1); spare.delete(w); }
  for (const w of wearsOf.get(t) ?? NONE) { const n = wearers.get(w) - 1; if (n) wearers.set(w, n); else { wearers.delete(w); if (pieceHas(w) || sheetOf(w).on.includes(w)) leaves(w, 10); } }
  if (list.length) wearsOf.set(t, list); else wearsOf.delete(t);
}

export const unworn = (t, but) => tally(t, but ? (wearsOf.get(t) ?? NONE).filter(but) : NONE);
const says = (S, l) => S.lists.forEach(([list, none], k) => { list[l] = S.at[l] ? S.at[l][k] + none : none; gpu.writeBuffer(list); });
function long(S, n) { const had = S.lists[0][0].length; S.due = NaN; if (n < had) for (const [list] of S.lists) { list.length = n; gpu.writeBuffer(list); } for (let l = had; l < n; l++) says(S, l); }
function lies(S, l, at) { S.at[l] = at; if (l < S.lists[0][0].length) says(S, l); else if (time.now - S.since < 1) long(S, S.fits(S.on.length)); else if (S.due !== S.due) wakes((S.due = time.now) + 0.5); }
function turns() {
  until = Infinity;
  for (const [w, at] of spare) if (time.now < at) wakes(at); else { const S = sheetOf(w), l = S.on.indexOf(w); spare.delete(w); if (l < 0) pieceLets(w); else { S.on[l] = null; if (S === HUNG) hangs(w, 255); while (S.on.length && S.on.at(-1) === null) S.on.pop(); } }
  for (const S of [WORDS, HUNG]) {
    const n = S.fits(S.on.length); if (time.now - S.due >= 0.5) long(S, Math.max(n, S.lists[0][0].length)); else if (S.due === S.due) wakes(S.due + 0.5);
    if (S.lists[0][0].length < 2 * n) S.low = NaN; else if (time.now - S.low >= 60) { long(S, n); S.low = NaN; } else { if (S.low !== S.low) S.low = time.now; wakes(S.low + 60); }
  }
}

function layered(w) {
  const S = sheetOf(w); let l = S.on.indexOf(w); if (l >= 0) return l; l = S.on.indexOf(null);
  if (l < 0 && S.on.length < S.most) l = S.on.length;
  
  if (l < 0) for (const old of spare.keys()) if ((l = S.on.indexOf(old)) >= 0) { spare.delete(old); break; }
  if (l < 0) return l;
  S.on[l] = w; if (S.since !== S.since) S.since = time.now; lies(S, l, null); if (S === HUNG) hangs(w, l);
  bodied().then(() => (S === HUNG ? [DRAPES[w]] : $later("avatar/paints.js", () => import("./paints.js")).then(({ PAINTS }) => { const is = factsOf(w); return is ? [is.paint, is.way] : PAINTS[w]; }))).then((at) => { if (at && S.on[l] === w) lies(S, l, at); });
  return l;
}

came.push("");

const AT = new Float64Array(4), idle = (w) => !wearers.has(w);


const NIGH = 16, owed = new Set(), stood = [0, 0, 0], sq = (v) => Math.floor(v / NIGH); let housed = false;
const beside = (t) => AT[0] === stood[0] && (t.at.parent !== null || (Math.abs(sq(AT[1]) - stood[1]) < 2 && Math.abs(sq(AT[3]) - stood[2]) < 2));
function owes() {
  if (owed.size === 0 || eye.space === 0) return false;
  let is = eye.space !== stood[0] || sq(eye.x) !== stood[1] || sq(eye.z) !== stood[2];
  for (const t of $changedAt($s0, NIGH, "at", "avatar.person")) is ||= owed.has(t) && worldPosition(t, AT) && beside(t);
  return is;
}
export function stirs() {const $r=$run.rule,$t=$run.thing;try{
  owed.clear();
  const lacks = []; for (const w of wearers.keys()) if (typeof w === "string" && (STUFF[w] === undefined ? wordAt(w)?.mean : housed) && !pieceHas(w)) lacks.push(w); if (lacks.length === 0) return;
  stood[0] = eye.space; stood[1] = sq(eye.x); stood[2] = sq(eye.z);
  const far = new Map(), met = new Set(), at = new Set(), off = (w) => far.get(w) ?? Infinity, asks = (all) => { for (const [t, list] of wearsOf) if (!at.has(t) && (all || list.some((w) => lacks.includes(w)))) { at.add(t); if (t.at !== undefined && worldPosition(t, AT) && AT[0] === eye.space) { const d = (AT[1] - eye.x) ** 2 + (AT[2] - eye.y) ** 2 + (AT[3] - eye.z) ** 2, by = beside(t); for (const w of list) { if (d < off(w)) far.set(w, d); if (by) met.add(w); } } } };
  asks(false);
  const unmet = [];
  $run.rule=2;for (const w of lacks.sort((a, b) => off(a) - off(b) || 0)) { if (STUFF[w] !== undefined && !met.has(w)) { unmet.push(w); continue; } let old = w; if (pieceCell(w, idle) < 0) { asks(true); old = pieceTakes(w, far); } if (old === "") break; came.push("p8/w/" + w, "p8/w/" + old); }
  if (unmet.length !== 0) for (const t of at) if (wearsOf.get(t).some((w) => unmet.includes(w))) owed.add(t);;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
stirs.owes = owes;

stirs.owed = owed;

const most = (n) => { const lost = pieceMost(n); if (lost) { came.push(...lost.map((w) => "p8/w/" + w)); stirs(); } }, frees = () => most(Infinity);
export const paintings = (n) => { most(n); on("asks", frees); };
const celled = (w) => (wordAt(w)?.mean ? pieceCell(w, idle) : layered(w));

export function warms(P) { for (const w of [...waysOf(P), ...wordsOf(P, P.raw ?? {}, lacks).filter((w) => !PIECE.test(w) && pictured(w))]) if (celled(w) >= 0 && !wearers.has(w)) leaves(w, 60); }

export function wears(t, P, away) { bodied(); const lays = [0, 0, 0, 0], list = wordsOf(P, P.raw ?? {}, lacks), drapes = waysOf(P); tally(t, list.concat(drapes, stuffsOf(P))); if (!housed) bodied().then(() => { if (!housed) { housed = true; stirs(); came.push("p8/"); } }); drapes.forEach(layered); const pieces = list.filter((w) => PIECE.test(w)), here = pieces.every((w) => homes.has(w)), n = cellsIn(list, (w, i) => { 
  const p = PIECE.test(w), l = !pictured(w) || (p && !(here && factsOf(w))) ? 0 : celled(w) + 1 || (wordAt(w)?.mean ? 99 : 0); if (i < 12) lays[(i / 3) | 0] += l * 128 ** (i % 3); return (l && !away ? 1 : 0) + (p && away && here ? 128 : 0); }), a = t.avatar; if (a.l0 !== n[0]) a.l0 = n[0]; if (a.l1 !== n[1]) a.l1 = n[1]; if (a.l2 !== n[2]) a.l2 = n[2]; return lays; }

export { hungWay } from "./drapeway.js";
export const wornLayer = `fn avatarLayer(cell: u32, k: Thing) -> u32 { if (cell == 0u || cell >= 100u) { return cell; } let i = cell - 1u; return (u32(avatar_face(k, ${FACE_WORN}u + i / 3u) + 0.5) >> (7u * (i % 3u))) & 127u; }`;

;$run.rule=2;$module("avatar/sheets.js",$m,{});
