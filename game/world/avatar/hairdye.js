import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./hairdye.js";$run.rule=3;



import { MATTER as M, FI as F } from "./person.js";
export const DYEASKED = `  let locks9 = laid == ${M.hair}u && c.uv.y > 3.5; /* (how far from its root: a lock's corner says it where an edge says how far in it is, and where across it a streak runs down, dressed.js dyed9: two strands of it, and the whole of a lock that is no wider, streaks.js) */ let said9 = c.shade.y * 255.0 - 1.0; let takes9 = clamp(floor((said9 + 0.5) / 63.0), 0.0, 3.0); let dyes9 = select(-1.0 - c.strip.y, select(-1.0, (said9 - 63.0 * takes9) / 62.0, said9 > -0.5), locks9); var lock9 = 0.0; if (dyes9 > -0.5 && (piece || laid == ${M.hair}u)) { if (locks9) { let id9 = floor(c.uv.x * 0.5 + 0.01); lock9 = min(1.2 * (avatarHash(vec2f(id9, 17.0)) - 0.5), 0.2); if (takes9 > 0.5) { let many9 = c.what.z >> 24u; let half9 = select(1.0, min(0.8 / f32(many9 & 31u), 0.5), many9 < 64u); let pt9 = max(fwidth(c.uv.x), 0.05); lock9 = mix(0.6, lock9, smoothstep(half9 - pt9, half9 + pt9, abs(clamp(c.uv.x - 2.0 * id9, 0.0, 1.0) - 0.5 - (0.5 - min(half9, 0.5)) * 0.8 * (takes9 - 2.0)))); } } else { let at_ = c.rest - vec3f(avatar_face(k, ${F.headX}), avatar_face(k, ${F.headY}), avatar_face(k, ${F.headZ})); let r_ = length(at_.xz); let q = atan2(at_.x, at_.z) * 0.09; let a = avatarStrand(q, 0.02, fwidth(q)); let off = (1.0 - a.y) * 0.01 * r_ / 0.09; let px_ = max(fwidth(off), 0.0005); let way = 1.2 * (a.x - 0.5); lock9 = mix(min(way, 0.2), way, (1.0 - smoothstep(0.0035 - px_, 0.0035 + px_, off)) * smoothstep(0.025, 0.05, r_)); } }
`;
export const DYELAID = `      if (m == ${M.hair}u && dyes9 > -0.5) { tone = avatarHair(tone, k, dyes9, lock9, clamp(dot(tone, vec3f(0.3, 0.6, 0.1)) / max(dot(first, vec3f(0.3, 0.6, 0.1)), 0.003), 0.35, 1.6)); }
`;

;$run.rule=2;$module("avatar/hairdye.js",$m,{});
