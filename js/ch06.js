// 列王紀下第六章：斧頭漂上來，滿山有火車火馬
import { Actor, P2, bg, fade, fire, fly, glint, later, onUpdate, people, plant, play, setMood, splash, tally, tween, tweenEnv } from './kit.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { cityGate, home } from './town.js';
import { openGround, saulsCamp } from './kingdom.js';
import { riverside } from './citadel.js';
import { fieryHost } from './prophets.js';
import { army, lowerWeapons, quake, retreat, troopSize } from './battle.js';

async function theAxeHeadFloats() {
  riverside({ ...SKY.morning }, { mood: 'land', wide: 9, near: 1.7, place: 'jordanbank', reeds: 12 }); plant([[4.6, -1.6, 'willow', 1.1], [16, -1.8, 'willow', 1.2]]); const master = cast('以利沙', 12.4, { z: -0.8, garb: 'camelhair', flip: true }), men = people([['prophetb', 6, -1, 'moss'], ['prophetc', 8.6, -1.2, 'wool'], ['prophetb', 15, -1.1, 'clay']]); men[0].face('dig'); men[2].face('dig'); const chop = { t: 0 }; onUpdate(dt => { chop.t += dt; if (chop.t > 1.3) { chop.t = 0; play('dig'); } }); await arrive(10.4, '走到約旦河邊', { pitch: 16, up: [4.2, 3.4], lane: 1.4 });
  await tell(1, 4, { '過於窄小': () => { master.named(2.4); men[1].face('side'); }, '一根木料': 'thud', '求你與僕人同去': 'chime', '砍伐樹木': 'dig' });
  const head = new Actor('axehead', 9.4, -1.1, { y: 2, scale: 0.6, sink: 0, shadow: false });
  await tell(5, 7, { '斧頭掉在水裡': () => { bg(fly(head, () => [10, -0.9, -3], 0.8, 1.4).then(() => { play('splash'); splash(10, -3, 12, 1); })); }, '是借的': () => { men[1].face('glum'); play('heart'); }, '砍了一根木頭': () => { const branch = new Actor('branch', 12.4, -0.9, { y: 1.8, scale: 0.6, sink: 0, shadow: false }); play('wind'); bg(fly(branch, () => [10.4, -0.2, -3], 0.9, 2).then(() => { splash(10.4, -3, 10, 1); play('splash'); })); }, '斧頭就漂上來了': () => { bg(tween(2, t => { head.p.set(10 + Math.sin(t * 6) * 0.2, -0.9 + 1.3 * t, -2.8); })); play('light'); glint(10, 0.8, -2.6, '#e0f8ff', 30); }, '伸手拿起來': () => { bg(walkTo(men[1], 9.8, -1.4)); bg(fly(head, () => [9.9, 1.7, -1.2], 0.8, 1)); play('chime'); } }, { endHold: 2.6 }); await close();
}

async function eyesOpened() {
  saulsCamp({ ...SKY.dusk, place: 'aram' }, { place: 'aram', tents: 4 }); setMood('war'); const king = cast('亞蘭王', 11.8, { z: -1 }), men = people([['aramean', 9.4, -1.2, 'plum'], ['arameanb', 8.2, -0.9, 'teal'], ['aramean', 13.8, -1.2, 'crimson']]); await arrive(10.4, '走進亞蘭王的營');
  await tell(8, 10, { '某處某處安營': () => { king.named(2.4); play('drum'); }, '不要從某處經過': 'breath', '不止一兩次': 'chime' });
  await tell(11, 14, { '心裡驚疑': () => { tremble([king], 0.06); play('low'); }, '先知以利沙': () => { men[0].face('side'); play('light'); }, '他在多坍': 'step', '車馬和大軍': () => { play('horn'); quake(0.12, 1.4); }, '圍困那城': 'low' }, { endHold: 0.6 }); await close(0.9);
  const hill = await changeScene(() => { openGround({ ...SKY.night, place: 'dothan', stars: 0.7 }, { mood: 'war', town: null, hill: 2.4, trees: [], grass: 420 }); for (const [x, z] of P2() ? [[5, -5.4], [8, -6], [12, -5.6], [15, -6.2]] : [[0, -5.6], [4, -6.2], [8, -5.6], [12.6, -6], [16.4, -5.4], [20, -6.2]]) { new Actor('tent:' + (1 + Math.round(x) % 2), x, z, { scale: 0.62 }); fire(x + 1.6, z + 0.8, 0.8, 0.34, 1); } const foes = army('aram', troopSize(4, 8), P2() ? 12.6 : 13.4, { spacing: 1.2, z: -3.4, faceLeft: true }); return { host: fieryHost(10.4, { near: -9.6, high: 1.8 }), foes, prophet: cast('以利沙', 11, { z: -1, garb: 'camelhair', face: 'up' }), lad: cast('僕人', 9.4, { z: -0.9, face: 'up' }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(15, 16, { '圍困了城': 'drum', '哀哉': () => { hill.lad.face('side'); tremble([hill.lad], 0.06); play('heart'); }, '不要懼怕': () => { hill.prophet.named(2.4); hill.prophet.face('side', true); play('light'); }, '比與他們同在的更多': 'chime' });
  await tell(17, 17, { '以利沙禱告說': () => { hill.prophet.face('pray'); play('breath'); }, '滿山有火車火馬': () => { hill.lad.face('up'); play('fire'); play('harp'); hill.host.show(3); bg(tweenEnv({ ...SKY.night, top: '#2c1440', mid: '#8c3038', bot: '#f08838', fog: '#8c4c3c', hemi: '#ffd0b0', key: '#ffb878', hemiI: 0.98, keyI: 1.02, stars: 0.5 }, 3)); setMood('light'); quake(0.12, 2); } }, { endHold: 5 }); await close();
}

async function setBreadBeforeThem() {
  openGround({ ...SKY.mist, place: 'dothan' }, { mood: 'hold', width: 140, path: 0.8, trees: [[-7, -5.6, 'olive'], [24, -5.8, 'olive']] }); const prophet = cast('以利沙', 11.4, { z: -0.9, garb: 'camelhair', speed: 1.6 }), foes = army('aram', troopSize(5, 9), P2() ? 5 : 1.6, { spacing: 1, speed: 1.6 }), light = heaven(11.4, { rest: 0.3 }); await arrive(10.4, '走到以利沙身邊');
  await tell(18, 19, { '眼目昏迷': () => { light.pulse(2.4); play('light'); foes.forEach(person => { person.face('down'); glint(person.p.x, 2, -0.6, '#ffffff', 6); }); }, '跟我去': () => { bg(walkTo(prophet, 30, -0.9)); foes.forEach(person => bg(walkTo(person, person.p.x + 17, person.p.z))); play('step'); } }, { endHold: 0.6 }); await close(0.9);
  const city = await changeScene(() => { cityGate({ ...SKY.noon, place: 'ephraimhills' }, { centre: 16, elders: 0, extras: false }); setMood('hold'); return { prophet: cast('以利沙', 12, { z: -0.9, garb: 'camelhair' }), king: cast('以色列王約蘭', 14, { z: -1, flip: true }), foes: army('aram', troopSize(5, 8), P2() ? 5.6 : 3, { spacing: 1, z: -1.2 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(20, 22, { '他們就看見了': () => { city.foes.forEach(person => person.face('up')); play('light'); tremble(city.foes, 0.05); }, '我可以擊殺他們嗎': () => { city.king.named(2.2); play('drum'); }, '不可擊殺他們': () => { city.prophet.named(2.2); city.prophet.face('side'); play('horn'); }, '設擺飲食': () => { lowerWeapons(city.foes); play('chime'); } });
  await tell(23, 23, { '許多食物': () => { ['meal', 'barleycake', 'grapes', 'meal', 'barleycake'].forEach((name, index) => { const dish = new Actor(name, 5.4 + index * 1.4, 0.2 + index % 2 * 0.3, { scale: 0.56, birth: 0.001 }); bg(tween(0.6, t => { dish.u.uBirth.value = Math.max(0.001, t); })); }); city.foes.forEach(person => person.face('sit')); play('harp'); }, '回到他們主人那裡': () => { retreat(city.foes, 22, { speed: 2 }); play('step'); }, '不再犯': 'chime' }, { endHold: 2.4 }); await close();
}

async function besieged() {
  cityGate({ ...SKY.ash, place: 'ephraimhills' }, { centre: 15, elders: 0, extras: false }); setMood('grief'); const king = cast('以色列王約蘭', 11.6, { z: -1 }), folk = people([['mother', 8.4, -1, 'dim'], ['judge', 6.6, -1.3, 'ash'], ['father', 5.4, -0.9, 'dim']]); folk.forEach(person => person.face('glum')); army('aram', troopSize(3, 6), 17.6, { spacing: 1.1, z: -2.4, faceLeft: true }); await arrive(10.4, '走到被圍困的撒馬利亞');
  await tell(24, 27, { '圍困撒馬利亞': 'drum', '有饑荒': () => { bg(tally('一個驢頭', 0, 80, '舍客勒', 1.6)); play('wind'); }, '求你幫助': () => { folk[0].face('bow'); king.named(2.4); play('heart'); }, '我從何處幫助你': () => king.face('glum') });
  await tell(28, 30, { '將你的兒子取來': () => { bg(fade(1, 1.4)); setMood('still'); play('low'); }, '就撕裂衣服': () => { bg(fade(0, 2)); king.wear('sack'); king.face('bow'); play('crack'); } }, { endHold: 0.6 }); await close(0.9);
  const house = await changeScene(() => { home({ ...SKY.night }, { centre: 9.4, family: false, table: true, day: false }); setMood('hold'); return { prophet: cast('以利沙', 11, { z: -1, garb: 'camelhair' }), elders: people([['judge', 7.4, -1.3, 'wool'], ['chief', 13, -1.3, 'ochre']]), king: cast('以色列王約蘭', 22, { z: -0.8, garb: 'sack', speed: 2 }), runner: people([['messenger', 20, -0.9, 'ash']], { sp: 2.4 })[0] }; }, { dark: 0.1 }); standBy(10.4);
  await tell(31, 33, { '正坐在家中': () => house.prophet.named(2.2), '這兇手之子': 'low', '腳步的響聲': () => { for (let i = 0; i < 6; i++) later(i * 0.4, () => play('step')); bg(walkTo(house.runner, 14.4, -0.9, true)); }, '王也到了': () => { bg(walkTo(house.king, 13.6, -0.7, true)); }, '何必再仰望': () => { house.king.face('glum'); play('flute'); } }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [theAxeHeadFloats, eyesOpened, setBreadBeforeThem, besieged];
