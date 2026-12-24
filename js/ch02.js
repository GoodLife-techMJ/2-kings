// 列王紀下第二章：以利亞乘旋風升天，以利沙拾起外衣
import { Actor, P, P2, R, bg, fade, fly, glint, glow, later, lerp, people, play, setMood, splash, tally, tween, tweenEnv } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, setOut, standBy, tell, walkAndListen } from './narrate.js';
import { cast, heaven, holding, sparkle } from './actors.js';
import { farTown } from './town.js';
import { openGround } from './kingdom.js';
import { riverside } from './citadel.js';
import { whirlwind } from './prophets.js';
import { quake } from './battle.js';

async function iWillNotLeaveYou() {
  openGround({ ...SKY.morning, place: 'ephraimhills' }, { mood: 'hold', width: 190, path: 0.9, town: 20, grass: 700, trees: [[-7, -5.6, 'olive'], [10, -5.8, 'oak'], [40, -5.6, 'olive'], [58, -5.8, 'palm'], [84, -5.6, 'palm']] }); farTown(56, -9, { scale: 0.6, houses: 6, seed: 5 }); const master = cast('以利亞', 5.4, { z: -1, speed: 1.6 }), pupil = cast('以利沙', 4, { z: -0.9, speed: 1.6 }), bethel = people([['prophetb', 25.6, -1.4, 'moss'], ['prophetc', 27, -1.6, 'wool'], ['prophetb', 28.4, -1.3, 'clay']]), jericho = people([['prophetc', 59.6, -1.4, 'wool'], ['prophetb', 61, -1.6, 'ochre'], ['prophetc', 62.4, -1.3, 'moss']]); [...bethel, ...jericho].forEach(person => person.face('side', true)); const onward = x => { bg(walkTo(master, x + 1.6, -1)); bg(walkTo(pupil, x, -0.9)); play('step'); }; await setOut(-3.6);
  const promise = () => { pupil.face('side'); play('heart'); };
  await walkAndListen([
    [3.4, '跟上以利亞和以利沙', 1, 2, { '從吉甲前往': () => { master.named(2.4); pupil.named(2.4); }, '我必不離開你': promise, '下到伯特利': () => onward(22) }],
    [21.4, '跟著他們往伯特利', 3, 4, { '出來見以利沙': () => { bethel.forEach(person => bg(walkTo(person, person.p.x - 1.4, person.p.z, true))); play('step'); }, '你們不要作聲': 'breath', '我必不離開你': promise, '到了耶利哥': () => onward(55.6) }],
    [55, '跟著他們往耶利哥', 5, 6, { '就近以利沙': () => { jericho.forEach(person => bg(walkTo(person, person.p.x - 1.2, person.p.z, true))); play('step'); }, '你們不要作聲': 'breath', '我必不離開你': promise, '於是二人一同前往': () => onward(74) }],
  ]); await close();
}

async function theWhirlwind() {
  riverside({ ...SKY.dusk }, { mood: 'hold', wide: 10, near: 1.7, place: 'jordanbank', reeds: 14 }); const master = cast('以利亞', 10.6, { z: -1 }), pupil = cast('以利沙', 9, { z: -0.8 }), far = people(Array.from({ length: P2() ? 4 : 7 }, (_, index) => ['prophet' + 'bc'[index % 2], (P2() ? 5 : 2) + index * 0.9, -0.2 + index % 2 * 0.3, ['moss', 'wool', 'clay', 'ochre'][index % 4], 0.62])); far.forEach(person => person.face('up')); await arrive(10.4, '走到約旦河邊', { pitch: 16, up: [4.2, 3.4], lane: 1.4 });
  await tell(7, 8, { '在約旦河邊站住': () => { master.named(2.2); pupil.named(2.2); play('splash'); }, '外衣捲起來': () => { play('wind'); bg(fly(new Actor('mantle', 10.6, -0.9, { y: 1.8, scale: 0.4, sink: 0, shadow: false }), () => [10.6, 0.6, -2.6], 0.7, 1.4)); }, '水就左右分開': () => { play('bigsplash'); quake(0.16, 1.4); for (let i = 0; i < 10; i++) later(i * 0.08, () => { splash(10.6 - i * 0.7, -3, 8, 1.2); splash(10.6 + i * 0.7, -3, 8, 1.2); }); } }, { endHold: 0.6 }); await close(0.9);
  const plain = await changeScene(() => { openGround({ ...SKY.ember, place: 'jordan' }, { mood: 'still', width: 130, trees: [[-9, -5.8, 'willow'], [27, -5.8, 'willow']], grass: 420 }); const master = cast('以利亞', 11.6, { z: -1.2, speed: 1.2 }), pupil = cast('以利沙', 9, { z: -0.8, speed: 1.2 }); return { master, pupil, storm: whirlwind(12.4, { z: -1.8 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(9, 10, { '只管求我': () => { plain.master.face('side', true); play('breath'); }, '加倍地感動我': () => { plain.pupil.face('bow'); play('heart'); }, '你若看見我': 'chime' });
  const chariot = new Actor('firechariot', -12, -1.5, { y: 0.9, scale: 0.86, sink: 0, shadow: false, lit: 0.62 }), horses = [0, 1].map(index => new Actor('firehorse', -8.4, -1.4 - index * 0.3, { y: 1, scale: 0.8, sink: 0, shadow: false, lit: 0.62 })), blaze2 = { k: 0 }; glow(11, 4, -0.6, () => blaze2.k, { c: '#ff9c48', dist: 26, k: 40 }); const run = (from, to, seconds) => tween(seconds, t => { const x = lerp(from, to, t); chariot.p.x = x; horses.forEach((horse, index) => { horse.p.x = x + 3.6 + index * 0.7; horse.p.y = 1 + Math.abs(Math.sin(t * 40 + index)) * 0.2; }); }, t => t);
  await tell(11, 11, { '忽有火車火馬': () => { play('fire'); play('rumble'); bg(tween(1, t => { blaze2.k = t; })); bg(run(-10, 10.2, 1.4)); quake(0.24, 2); bg(walkTo(plain.pupil, 7.8, -0.8, true).then(() => plain.pupil.face('up'))); }, '乘旋風升天': () => { play('wind'); plain.storm.to(1.4, 0.8); later(1.4, () => { play('light'); const rise = [plain.master.a.mesh, chariot.mesh, ...horses.map(horse => horse.mesh)], base = rise.map(mesh => mesh.position.clone()); plain.master.to = null; bg(tween(7, t => { rise.forEach((mesh, index) => { mesh.position.set(base[index].x + (12.4 - base[index].x) * t * 0.6, base[index].y + t * t * 15, base[index].z); }); }, t => t).then(() => rise.forEach(mesh => { mesh.visible = false; }))); }); later(8, () => { plain.storm.to(0, 2); bg(tween(2, t => { blaze2.k = 1 - t; })); }); } }, { endHold: 5.4 });
  const cloak = new Actor('mantle', 11.4, -0.9, { y: 9, scale: 0.5, sink: 0, shadow: false }); cloak.mesh.visible = false;
  await tell(12, 13, { '我父啊': () => { plain.pupil.face('pray'); play('horn'); }, '不再見他了': () => { setMood('grief'); play('flute'); }, '撕為兩片': () => { play('crack'); plain.pupil.face('bow'); }, '掉下來的外衣': () => { cloak.mesh.visible = true; bg(tween(2.4, t => { cloak.p.y = 13 - 12.2 * t; cloak.p.x = 11.4 + Math.sin(t * 9) * 0.6 * (1 - t); })); play('wind'); later(2.4, () => { bg(walkTo(plain.pupil, 11, -0.8).then(() => { cloak.remove(); plain.pupil.wear('camelhair'); play('chime'); sparkle(plain.pupil, '#ffe2a0', 30, 1.6); })); }); } }, { endHold: 1.4 }); await close(0.9);
  const back = await changeScene(() => { riverside({ ...SKY.gold }, { mood: 'hold', wide: 10, near: 1.7, place: 'jordanbank', reeds: 14 }); return cast('以利沙', 10.4, { z: -1, garb: 'camelhair' }); }, { dark: 0.1 }); standBy(10.4, { pitch: 16, up: [4.2, 3.4], lane: 1.4 });
  await tell(14, 14, { '在哪裡呢': () => { back.face('up'); play('drum'); }, '水也左右分開': () => { play('bigsplash'); quake(0.16, 1.4); for (let i = 0; i < 10; i++) later(i * 0.08, () => { splash(10.4 - i * 0.7, -3, 8, 1.2); splash(10.4 + i * 0.7, -3, 8, 1.2); }); const light = heaven(10.4, { rest: 0.4 }); light.pulse(2.4); play('light'); } }, { endHold: 2.4 }); await close();
}

async function threeDaysSearching() {
  openGround({ ...SKY.morning, place: 'jordan' }, { mood: 'hold', town: 3, path: 0.8, trees: [[-7, -5.6, 'palm'], [24, -5.8, 'palm']] }); const master = cast('以利沙', 11.8, { z: -0.9, garb: 'camelhair', flip: true }), pupils = people([['prophetc', 9.2, -1.2, 'wool'], ['prophetb', 8, -0.9, 'moss'], ['prophetc', 6.8, -1.3, 'clay'], ['prophetb', 5.6, -1, 'ochre']], { sp: 2.6 }); await arrive(10.4, '走到耶利哥的先知門徒中間');
  await tell(15, 16, { '感動以利沙了': () => { sparkle(master, '#ffe2a0', 30, 1.6); play('chime'); }, '俯伏於地': () => pupils.forEach(person => person.face('bow')), '五十個壯士': () => { pupils.forEach(person => person.face('side')); play('drum'); }, '不必打發人去': 'breath' });
  await tell(17, 18, { '尋找了三天': () => { pupils.forEach((person, index) => bg(walkTo(person, index % 2 ? -12 : 32, person.p.z, index % 2 === 1))); bg(tally('尋找', 0, 3, '天', 2)); play('step'); }, '也沒有找著': 'wind', '我豈沒有告訴你們': () => { pupils.forEach((person, index) => { person.p.x = index % 2 ? -6 : 26; bg(walkTo(person, 9.4 - index * 1.2, person.p.z).then(() => person.face('glum'))); }); play('step'); } }, { endHold: 2.4 }); await close();
}

async function saltInTheSpring() {
  riverside({ ...SKY.noon, deep: '#4c4c2c', shallow: '#8c8450' }, { mood: 'hold', wide: 6, near: 1.8, place: 'jordan', reeds: 4, grass: 200 }); const master = cast('以利沙', 11, { z: -0.9, garb: 'camelhair' }), folk = people([['judge', 8.4, -1.1, 'wool'], ['father', 7.2, -0.8, 'clay'], ['mother', 14, -1.1, 'teal']]), flask = holding(folk[0], 'saltflask', { dx: 0.36, dy: 0.7, scale: 0.5 }); await arrive(10.4, '走到耶利哥的水源', { pitch: 16, up: [4.2, 3.4], lane: 1.4 });
  await tell(19, 20, { '水惡劣': () => { folk.forEach(person => person.face('glum')); play('low'); }, '裝鹽給我': () => { play('step'); bg(walkTo(folk[0], 9.8, -1)); } });
  await tell(21, 22, { '將鹽倒在水中': () => { flask.drop(); play('splash'); for (let i = 0; i < 40; i++) later(i * 0.03, () => P().emit({ x: 11 + R() * 1.4, y: 1.8, z: -1.8, vx: 0.4 + R() * 0.6, vy: 0.6, g: 6, life: 0.9, size: 0.07, color: '#ffffff', bright: 1.2 })); }, '我治好了這水': () => { bg(tweenEnv({ ...SKY.noon, deep: '#1f6c8c', shallow: '#7cc8c4' }, 2)); const light = heaven(11.6, { rest: 0.4 }); light.pulse(2.4); play('light'); for (let i = 0; i < 8; i++) glint(6 + i * 1.4, 0.8, -3, '#d8fcff', 8); folk.forEach(person => person.face('up')); play('harp'); } }, { endHold: 1 }); await close(0.9);
  const road = await changeScene(() => { openGround({ ...SKY.dusk, place: 'bethel' }, { mood: 'grief', path: 0.8, town: 22 }); return cast('以利沙', 9.4, { z: -0.9, garb: 'camelhair', speed: 1.4 }); }, { dark: 0.1 }); standBy(10.4);
  await tell(23, 24, { '戲笑他說': 'low', '奉耶和華的名': () => { road.face('side', true); play('drum'); }, '兩個母熊': () => { bg(fade(1, 1.6)); play('low'); } }, { endHold: 1.4 });
  await tell(25, 25, { '上迦密山': () => { bg(fade(0, 1.6)); bg(walkTo(road, 28, -0.9)); play('step'); } }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [iWillNotLeaveYou, theWhirlwind, threeDaysSearching, saltInTheSpring];
