import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./lies.js";$run.rule=3;

import { FI as F, MATTERS } from "./person.js";
import { SPARED } from "./spared.js";

const part = `let head9 = isWord && (flag & 1u) != 0u; let worn9 = select(select(0.0, select(1.0, 1.25, m == ${MATTERS.indexOf("hair")}u), (flag & 1u) == 0u), 2.0, head9);`;
export const asked = `${part} let coat = avatarCoat(k, worn9);`;
export const hh = `let hh = (c.rest - vec3f(avatar_face(k, ${F.headX}), avatar_face(k, ${F.headY}), avatar_face(k, ${F.headZ}))) / max(avatar_face(k, ${F.headS}), 1.0e-4);`;
export const place = "let up9 = !isWord && (flag & 1u) != 0u && c.strip.y > 3.5; var q = select(avatarPlace(k, select(c.rest, vec3f(c.uv, c.strip.x), up9), c.limb.x, c.limb.y), avatarOfHead(k, hh, c.rest), c.limb.z > 0.5); if (up9) { q.x = avatarAsLimb(c.strip.y - 3.0, q.x); }";
export const look = `let s9 = select(1.0, 0.034 / max(avatar_face(k, ${F.eyeX}), 0.01), head9); let f = avatarPainted(tone, k, hh.x * s9 * 1500.0, (hh.y - avatar_face(k, ${F.eyeY})) * s9 * 1450.0 - 8.0, select(1.0, word9.y, head9)); tone = mix(tone, f.rgb, select(1.0, word9.x, head9));`;



const shift = 17;
export const limb = `let skin_ = u32(avatar_lies(k)) & 3u;
  if (skin_ != 0u) {
    c.limb = avatarLimbs(v.bones, v.weights); c.what.z |= skin_ << ${shift}u;
  }`;


export function body(flat) {
  const glow = flat ? "lit9" : "glow";
  return `  let skin_ = (c.what.z >> ${shift}u) & 3u;
  if (skin_ != 0u) {
    ${part} let coat = avatarCoatOf(skin_, k, worn9);
    if (coat != 0u) {
      ${hh}
      if ((coat & 1u) != 0u && ${flat ? "" : "glow < 0.5 && "}${SPARED}) {
        ${place}
        avatarTurns(n, v, sunDirection());
        avatarLies_(${flat ? "vec3f(0.0), vec3f(0.0, 0.0, 1.0), vec2f(0.0)" : "lieAt, lieWay, dh"});
        let o = avatarSkinned(tone, k, q.x, q.y, q.z, q.w, px, worn9);
        if (head9) { tone = mix(tone, (o.tone - tone * (1.0 - o.much)) / max(o.much, 1.0e-3) * word9.y, o.much * word9.x); }
        else { tone = o.tone; }
        ${flat ? "" : `dh = o.dh; let on9 = o.much * saturate(1.0 + o.gloss.y);
        rough = mix(rough, o.gloss.x, on9); metal = mix(metal, o.gloss.z, on9); sheen = mix(sheen, o.gloss.w, on9);
        soft = max(soft * (1.0 - 0.8 * on9), 0.45);`}
        ${glow} = o.glow;
      }
      if ((coat & 2u) != 0u && c.limb.z > 0.5 && hh.z > 0.0) { ${look} ${glow} = max(${glow}, f.a); }
    }
  }
`;
}

;$run.rule=2;$module("avatar/lies.js",$m,{});
