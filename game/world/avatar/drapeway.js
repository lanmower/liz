import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./drapeway.js";$run.rule=3;


export const drape = relief => `var<uniform> avatarDrapes: array<vec4u, 2>;
struct AvatarCloth { way: vec3f, lay: f32, thread: f32 }
fn avatarThread(at: vec2f, felt: bool) -> vec2f { let t = 0.015625 + 0.21875 * fract(at / select(0.056, 0.112, felt)); return vec2f(t.x + select(0.0, 0.25, felt), (t.y + 1.0) / 3.0); }
fn avatarCloth(dn: u32, uv: vec2f, at: vec2f, felt: bool) -> AvatarCloth {
  var o = AvatarCloth(vec3f(0.5, 0.5, 1.0), 0.5, 0.5); let di = avatarDrapes[dn >> 2u][dn & 3u]; let two = avatarDrapes[1].w == 1u;
  if (di < textureNumLayers(drapeWay)) { let e = 1.5 / f32(textureDimensions(drapeWay).y); let y = clamp(uv.y, e, 1.0 - e);
    let light = drapeWay(vec2f(uv.x, (y + 2.0) / 3.0), di); o.way.z = light.b; o.lay = select(0.5, light.a, two);
    if (${relief}) {
      let a = drapeWay(vec2f(uv.x, y / 3.0), di);
      let b = drapeWay(select(vec2f(uv.x, (y + 1.0) / 3.0), avatarThread(at, felt), two), di);
      o.way.x = a.r; o.way.y = select(b.r, a.a, two); o.thread = select(0.5, b.a, two);
    }
  }
  return o;
}
fn avatarHung(dn: u32, uv: vec2f) -> vec3f { return avatarCloth(dn, uv, vec2f(0.0), false).way; }`;

export const hungWay = drape("true");

;$run.rule=2;$module("avatar/drapeway.js",$m,{});
