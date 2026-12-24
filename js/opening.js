// 開場畫面：天還沒亮的多坍，敵人的營火圍住了城。書名是暗淡的灰燼色；點一下，眼睛開了，書名一格一格燒起來，後面滿山都是火車火馬；章節清單出現時，書名移到上方
import { T, rig, camera, view, tween, tweenEnv, wait, bg, onUpdate, lerp, flash, abortAll, NOISE } from './engine.js';
import { stage, shared, GLYPH } from './world.js';
import { wipeUI, measure } from './story.js';
import { spawn, face, input } from './hero.js';
import { R, P } from './stagecraft.js';
import { play, setMood } from './audio.js';
import { BOOK } from './book.js';
import { Actor, fire, glow, later } from './kit.js';
import { cast } from './actors.js';
import { fieryHost } from './prophets.js';
import { openGround } from './kingdom.js';
import { SKY } from './skies.js';

const TITLE = BOOK.name, { uTime } = shared, MIDDLE = 9; // 畫面的中間
// ── 鏡頭：場景不動，用畫面平移把書名擺到想要的位置 ──
const lens = { x: 0, y: 0 };
export const leave = () => { camera.clearViewOffset(); camera.updateProjectionMatrix(); measure(); };
function cam(o) { const u = o.up ?? 0; rig.target = null; Object.assign(rig, { x: MIDDLE, y: 0, z: 0, reserve: -4000, res: -4000, shiftX: 0, ...o, up: view.portrait ? (u - 2) / 0.75 : u }); lens.x = o.lx || 0; lens.y = o.ly || 0; onUpdate(() => { rig.reserve = rig.res = -4000; camera.setViewOffset(view.w, view.h, -lens.x * view.w, -lens.y * view.h, view.w, view.h); }); } // 開場沒有字幕，不必替字幕留位置
const move = (o, d = 1.5) => { const a = { x: lens.x, y: lens.y, half: rig.half, dist: rig.dist }, b = { ...a, ...o }; return tween(d, t => { lens.x = lerp(a.x, b.x, t); lens.y = lerp(a.y, b.y, t); rig.half = lerp(a.half, b.half, t); rig.dist = lerp(a.dist, b.dist, t); }); };
// 量出畫面上的空位：字級、瀏海、螢幕大小每支手機都不同，所以書名和人物的位置用算的
const $ = id => document.getElementById(id), eye = new T.PerspectiveCamera(), V = new T.Vector3();
function spot(y, z, half = rig.half, dist = rig.dist) { // 世界上 (0,y,z) 這一點（不含平移）在畫面多高、那裡一單位是幾個像素
  const t = Math.tan(camera.fov * Math.PI / 360), d = Math.max(dist, half / (t * camera.aspect)), a = rig.pitch * Math.PI / 180, ty = rig.y + 0.9, up = view.portrait ? rig.up * 0.75 + 2 : rig.up; eye.fov = camera.fov; eye.aspect = camera.aspect; eye.updateProjectionMatrix();
  eye.position.set(0, ty + Math.sin(a) * d, Math.cos(a) * d); eye.lookAt(0, ty + up, 0); eye.updateMatrixWorld(); V.set(0, y, z).project(eye); const py = (1 - V.y) / 2 * view.h; V.set(1, y, z).project(eye); return { py, u: V.x * view.w / 2 };
}
function dock(b, d = 1.5) { // 章節頁：書名縮放、移動到清單以外的空位。b = 書名中心的高度、深度、寬、高
  const H = $('home'), first = [...H.children].find(e => e.offsetHeight > 4 && getComputedStyle(e).display !== 'none'), r = first.getBoundingClientRect(), top = parseFloat(getComputedStyle(H).paddingTop) || 20; let half = rig.half, box = view.portrait ? { x: view.w / 2, y: (top + r.top - 14) / 2, w: view.w * 0.86, h: r.top - 14 - top } : { x: r.left / 2 + 6, y: view.h * 0.46, w: r.left * 0.88, h: view.h * 0.8 };
  const want = Math.max(90, Math.min(box.w, box.h * b.w / b.h)); for (let i = 0; i < 9; i++) half *= b.w * spot(b.y, b.z, half, 6).u / want; return move({ half, dist: 6, x: box.x / view.w - 0.5, y: (box.y - spot(b.y, b.z, half, 6).py) / view.h }, d);
}
const start = () => { abortAll(); wipeUI(); flash.white = 0; flash.black = 1; };
const dawn = (d = 1) => bg(tween(d, t => flash.black = 1 - t));

// ── 書名的格子：每一格知道自己上下左右有沒有鄰居 ──
function cells({ gap = 1.7, rows = [TITLE] } = {}) {
  const W = 11, H = 11, out = [], lines = rows.map(row => [...row].map(char => GLYPH[char]));
  lines.forEach((glyphs, line) => glyphs.forEach((glyph, index) => { const ox = (index - (glyphs.length - 1) / 2) * (W + gap), oy = ((lines.length - 1) / 2 - line) * (H + gap), has = (i, j) => glyph[j]?.[i] === '#';
    glyph.forEach((row, j) => [...row].forEach((char, i) => { if (char === '#') out.push({ i, j, x: ox + i - (W - 1) / 2, y: oy + (H - 1) / 2 - j, l: has(i - 1, j), r: has(i + 1, j), u: has(i, j - 1), d: has(i, j + 1) }); })); }));
  const span = (size, count) => size * count + gap * (count - 1); out.w = span(W, Math.max(...lines.map(line => line.length))); out.h = span(H, lines.length); return out;
}
// ═════════ 書名是火：一格一個火苗，從中間往兩邊燒起來 ═════════
const VERTEX = `attribute vec2 corner;attribute vec2 seat;attribute vec4 trait;uniform float shown;varying vec2 vCorner;varying vec4 vTrait;varying float vIn;
  void main(){vIn=smoothstep(0.,.3,shown*1.3-trait.y*.3);vCorner=corner;vTrait=trait;vec2 box=trait.z>1.5?vec2(corner.x*.74,corner.y*1.0+.86):corner*(trait.z>.5?.5:.92);gl_Position=projectionMatrix*modelViewMatrix*vec4(seat+box,0.,1.);}`;
const FRAGMENT = `varying vec2 vCorner;varying vec4 vTrait;varying float vIn;uniform float uTime,lit;${NOISE}
  void main(){float own=vTrait.y,on=smoothstep(0.,.05,lit*1.34-vTrait.x-own*.14);
    if(vTrait.z<.5){float soft=max(abs(vCorner.x),abs(vCorner.y));if(soft>.98)discard;gl_FragColor=vec4(mix(vec3(.03,.04,.11),vec3(.30,.05,.01),on),mix(.86,.92,on)*vIn);return;}
    if(vTrait.z>1.5){ // 火舌：只有燒起來才看得到，往上舔
      if(on<.02)discard;vec2 cell=(floor((vCorner*.5+.5)*vec2(9.,12.))+.5)/vec2(9.,12.);float rise=cell.y,side=abs(cell.x-.5)*2.;float beat=vn(vec2(cell.x*3.+own*17.,rise*2.6-uTime*(2.6+own)+own*31.));float body=beat*1.25+.42-rise*1.02-side*side*(.35+rise*.8);if(body<.34)discard;
      vec3 c=body>.86?vec3(1.,.93,.55):body>.66?vec3(1.,.70,.20):body>.49?vec3(.95,.42,.08):vec3(.70,.16,.03);gl_FragColor=vec4(c,on*vIn);return;}
    vec2 grain=(floor((vCorner*.5+.5)*8.)+.5)/8.;vec2 p=grain*2.-1.;float rim=max(abs(p.x),abs(p.y)),light=(p.y-p.x)*.5;float tone=.5+own*.2+step(.7,rim)*light*.5;tone=floor(tone*6.+.5)/6.;
    vec3 ash=mix(vec3(.26,.30,.50),vec3(.72,.78,.96),clamp(tone,0.,1.));float glowing=.62+.2*vn(vec2(grain.x*3.+own*9.,grain.y*3.-uTime*1.6))+.16*own-p.y*.06;glowing=floor(glowing*6.+.5)/6.;
    vec3 coal=mix(vec3(1.,.55,.10),vec3(1.,.97,.70),clamp((glowing-.5)*2.4,0.,1.));vec3 c=mix(ash,coal,on);float edge=lit*1.34-vTrait.x-own*.14;c+=vec3(1.,.8,.4)*smoothstep(.1,0.,abs(edge-.02))*step(.01,lit)*step(lit,.995)*.8;gl_FragColor=vec4(c,vIn);}`;
function titleFlames(rows) { // 每一格三層：深色的底、炭、火舌；trait = 燒起來的先後、自己的亂數、第幾層
  const grid = cells({ gap: 1.8, rows }), corner = [], seat = [], trait = [], index = [], noise = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
  for (const layer of [0, 2, 1]) for (const cell of grid) { const own = noise(cell.i + cell.x * 3, cell.j + cell.y * 5), away = Math.hypot(cell.x / grid.w * 1.7, (cell.y + grid.h / 2) / grid.w), first = corner.length / 2; if (layer === 2 && cell.u) continue; for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { corner.push(x, y); seat.push(cell.x, cell.y); trait.push(away, own, layer, 0); } index.push(first, first + 1, first + 2, first, first + 2, first + 3); }
  const geometry = new T.BufferGeometry(); geometry.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(corner.length / 2 * 3), 3)); geometry.setAttribute('corner', new T.Float32BufferAttribute(corner, 2)); geometry.setAttribute('seat', new T.Float32BufferAttribute(seat, 2)); geometry.setAttribute('trait', new T.Float32BufferAttribute(trait, 4)); geometry.setIndex(index);
  return { geometry, w: grid.w + 2, h: grid.h + 3 };
}
const BEFORE_DAWN = { ...SKY.night, top: '#0a1030', mid: '#1c2450', bot: '#4c4870', fog: '#30345c', hemi: '#8c98cc', key: '#a0a8e0', hemiI: 0.72, keyI: 0.66, stars: 0.78, bloom: 0.4, vig: 0.56, dof: 0.16, spark: 0.1 };
const EYES_OPENED = { ...SKY.night, top: '#2c1440', mid: '#8c3038', bot: '#f08838', fog: '#8c4c3c', hemi: '#ffd0b0', key: '#ffb878', hemiI: 0.98, keyI: 1.05, stars: 0.5, bloom: 0.52, vig: 0.44 };
export function openingScene() {
  start(); const tall = view.portrait, lift = tall ? (view.h < 680 ? 0.08 : 0) : view.h < 480 ? 0.13 : 0; // 螢幕矮的手機，畫面往上移，經文才不會蓋到人
  const flames = titleFlames(tall ? ['列王', '紀下'] : [TITLE]); openGround(BEFORE_DAWN, { mood: 'still', town: null, hill: 2.4, trees: [], grass: 260, sun: null });
  for (const [x, z] of tall ? [[5.4, -5.4], [8, -6], [11.4, -5.6], [13.4, -6.2]] : [[0, -5.6], [4, -6.2], [7, -5.6], [12, -6], [15, -5.4], [19, -6.2]]) { new Actor('tent:' + (1 + Math.round(x) % 2), x, z, { scale: 0.62 }); fire(x + 1.6, z + 0.8, 0.8, 0.34, 1); }
  const host = fieryHost(MIDDLE, { count: tall ? 7 : 11, width: tall ? 11 : 22, near: -10, high: 1.7 }), prophet = cast('以利沙', MIDDLE + (tall ? 0.2 : 0.4), { z: -1, face: 'up', scale: 1.2, garb: 'camelhair' }), warm = { k: 0 }; glow(MIDDLE, 4, 1, () => warm.k, { c: '#ffb060', dist: 24, k: 26 });
  spawn(MIDDLE - (tall ? 1.5 : 2), 0.6, { bounds: [0, 18, -3, 4] }); face('up'); input.lock = true; cam({ half: tall ? 5.2 : 9.6, dist: 10, pitch: 8, up: tall ? 4.8 : 3, ly: -lift });
  // 書名：擺在山的上空，大小跟著畫面算；扁的畫面照高度縮小
  const depth = -20, y0 = tall ? 9 : 7, uniforms = { uTime, shown: { value: 0 }, lit: { value: 0 } }, title = new T.Mesh(flames.geometry, new T.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, depthTest: false, vertexShader: VERTEX, fragmentShader: FRAGMENT }));
  title.position.set(MIDDLE, y0, depth); title.renderOrder = 6; title.frustumCulled = false; stage.add(title);
  const top = parseFloat(getComputedStyle($('cover')).paddingTop) || 20, want = tall ? Math.min(view.w * 0.8, view.h * 0.3 * flames.w / flames.h) : Math.min(view.w * 0.6, view.h * 0.27 * flames.w / flames.h), tallness = flames.h * want / flames.w, goalY = top + tallness / 2 + (tall ? 12 : 8) + lift * view.h, scale = want / (spot(y0, depth).u * flames.w); title.scale.setScalar(scale);
  for (let i = 0; i < 30; i++) { const now = spot(title.position.y, depth); title.position.y += (now.py - goalY) / now.u; }
  onUpdate(dt => { if (R() < dt * (1 + uniforms.lit.value * 16)) P().emit({ x: MIDDLE + (R() - 0.5) * 18, y: 1.2 + R() * 5, z: -4 + R() * 4, vx: 0.2, vy: 0.7, life: 3, size: 0.05, color: uniforms.lit.value > 0.3 ? '#ffb050' : '#a0acd8', bright: 1.3, sw: 0.6 }); });
  dawn(1.6); bg((async () => { await wait(0.5); play('wind'); await tween(1.8, t => { uniforms.shown.value = t; }, t => t); })());
  let risen = false;
  const reveal = () => { if (risen) return; risen = true; prophet.face('pray'); play('light'); later(0.4, () => play('fire')); later(1, () => play('harp')); bg(tweenEnv(EYES_OPENED, 3.2)); bg(tween(3, t => { warm.k = t * 0.7; })); bg(tween(2.8, t => { uniforms.lit.value = t; }, t => t)); later(0.5, () => host.show(3)); };
  return { reveal, enter: () => {
    if (uniforms.shown.value < 1) bg(tween(0.6, t => { uniforms.shown.value = Math.max(uniforms.shown.value, t); }));
    reveal(); const from = title.position.y, to = from + lift * view.h / spot(from, depth).u; if (lift) bg(tween(1.8, t => { title.position.y = lerp(from, to, t); })); // 書名升回原來的高度
    return dock({ y: to, z: depth, w: flames.w * scale, h: flames.h * scale * (tall ? 1.2 : 2.6) }, 1.8);
  } };
}
