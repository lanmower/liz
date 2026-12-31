import{canvas,pointer}from"../../../spawn/device/device.mjs";import{havingAt as $havingAt,module as $module,spawnAt as $spawnAt}from"../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./fit.js";$run.rule=3;const $s0=$site("boxes/fit.js",14,0),$s1=$site("boxes/fit.js",38,1);
export function clearWidth([left, top, w, h]) {
  const right = left + w;
  for (const [x, y, width, height] of canvas.cutouts)
    if (x > left && x + width >= right && height > 0 && y < top + h && y + height > top) w = Math.min(w, x - left);
  return w;
}


let before = null, typed = false;
function layoutArea() {
  const area = canvas.safeArea, { width, height } = canvas;
  let typing = false;
  for (const { textInput } of $havingAt($s0, "textInput")) if (textInput.focused || textInput.held) typing = true;
  typed = before !== null && before.width === width && before.height === height && (typing || (typed && area[3] < before.area[3]));
  if (!typed) before = { area, width, height };
  return before.area;
}

export function fit(short = 400) {
  const area = layoutArea(), [left, top, , h] = area, w = clearWidth(area);
  const s = Math.min(w, h) / short || 1;
  const length = n => Number.isNaN(+n) ? n : n * s + "px";
  return {
    w: w / s, h: h / s, wide: w > h, px: 1 / s,
    x: (pointer.x - left) / s, y: (pointer.y - top) / s,
    put(box, x, y, width, height, paint = "", font = 20) {const $r=$run.rule,$t=$run.thing;try{
      const u = Number.isNaN(+width), v = Number.isNaN(+height);
      const move = u || v ? `translate:${u ? "-50%" : "0"} ${v ? "-50%" : "0"};` : "";
      $run.rule=2;box.style = `position:absolute;left:${left + (u ? x : x - width / 2) * s}px;top:${top + (v ? y : y - height / 2) * s}px;width:${length(width)};height:${length(height)};${move}font-size:${length(font)};display:flex;align-items:center;justify-content:center;text-align:center;${paint}`;;$run.rule=$r;
    }finally{$run.rule=$r;$run.thing=$t}}
  };
}
export function box(text = "", button = false, icon) {
  const b = { text, style: "display:none" };
  if (button) b.press = {};
  if (icon) b.children = [{ style: "order:-1;flex:none;width:1.25em;height:1.25em;margin-right:.5em;pointer-events:none;" + art(icon) }];
  return $spawnAt($s1, b);
}

export function art(file, i = 0, cols = 1, rows = 1) {
  const sheet = cols > 1 || rows > 1;
  const size = sheet ? `${cols * 100}% ${rows * 100}%` : "contain";
  const position = sheet
    ? `${(i % cols) * 100 / Math.max(1, cols - 1)}% ${Math.floor(i / cols) * 100 / Math.max(1, rows - 1)}%`
    : "center";
  return `background-image:url('${file}');background-size:${size};background-position:${position};background-repeat:no-repeat;`;
}

;$run.rule=2;$module("boxes/fit.js",$m,{});
