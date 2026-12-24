// 列王紀下第九章：耶戶受膏，車趕得甚猛
import { Actor, Beast, bg, dustUp, fade, later, people, play, setMood, tween, tweenEnv, wait } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { callOut, cast, holding, recast } from './actors.js';
import { cityGate, home, standAt } from './town.js';
import { vineyard } from './land.js';
import { anoint, cheer, openGround } from './kingdom.js';
import { shoot } from './elah.js';
import { blowHorn, mounted, quake } from './battle.js';

async function aFlaskOfOil() {
  openGround({ ...SKY.morning, place: 'gilead' }, { mood: 'hold', trees: [[-7, -5.6, 'oak'], [24, -5.8, 'oak']] }); const master = cast('以利沙', 9.4, { z: -1, garb: 'camelhair' }), pupil = cast('少年先知', 11.6, { z: -0.9, flip: true, speed: 3.2 }), flask = holding(master, 'oilcruse', { dx: 0.4, dy: 0.8, scale: 0.46 }); await arrive(10.4, '走到以利沙身邊');
  await tell(1, 3, { '手拿這瓶膏油': () => { master.named(2.4); flask.drop(); holding(pupil, 'oilcruse', { dx: 0.36, dy: 0.8, scale: 0.46 }); play('chime'); }, '兒子耶戶': 'drum', '不要遲延': () => { pupil.face('side'); play('breath'); } }, { endHold: 0.4 }); bg(walkTo(pupil, 30, -0.9)); play('step'); await wait(0.8); await close(0.9);
  const camp = await changeScene(() => { cityGate({ ...SKY.dust, place: 'gilead' }, { centre: 15, elders: 0, extras: false }); setMood('war'); const men = people([['officer', 8.6, -1.3, 'iron'], ['soldier', 7.4, -1, 'armour'], ['officer', 12.8, -1.2, 'ash']]); return { men, hero: cast('耶戶', 10.8, { z: -1.1, speed: 2 }), pupil: cast('少年先知', -4, { z: -0.7, speed: 3 }) }; }, { dark: 0.1 }); standBy(10.4); [camp.hero, ...camp.men].forEach(person => person.face('sit'));
  await tell(4, 5, { '往基列的拉末去了': () => { bg(walkTo(camp.pupil, 9.4, -0.7)); play('step'); }, '將軍哪，我要對你說': () => { camp.hero.face('up'); camp.hero.named(2.4); play('breath'); } }, { endHold: 0.4 }); await close(0.9);
  const room = await changeScene(() => { home({ ...SKY.night }, { centre: 30, family: false, table: false, day: false, door: 4, lamps: [8, 14] }); setMood('still'); return { hero: cast('耶戶', 11, { z: -1, face: 'bow' }), pupil: cast('少年先知', 9.6, { z: -0.9, speed: 4 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(6, 10, { '膏油倒在他頭上': () => { anoint(room.pupil, room.hero, { art: 'oilcruse', seconds: 3 }); }, '擊殺你主人亞哈的全家': () => { play('thunder'); room.hero.face('up'); }, '必都滅亡': 'low', '就開門逃跑了': () => { bg(walkTo(room.pupil, -12, -0.9, true)); play('step'); play('thud'); } }, { endHold: 2.2 }); await close();
}

async function cloaksOnTheSteps() {
  cityGate({ ...SKY.dust, place: 'gilead' }, { centre: 15, elders: 0, extras: false }); setMood('hold'); const hero = cast('耶戶', 11, { z: -1, speed: 1.6 }), men = people([['officer', 8.6, -1.3, 'iron'], ['soldier', 7.4, -1, 'armour'], ['officer', 13, -1.2, 'ash'], ['soldier', 6.2, -1.3, 'clay']]); men.forEach(person => person.face('side', person.p.x > 11)); await arrive(10.4, '走到耶戶和軍長們中間');
  await tell(11, 12, { '這狂妄的人': 'low', '這是假話': () => { men.forEach(person => person.face('up')); }, '我膏你作以色列王': () => { hero.named(2.4); play('horn'); } });
  await tell(13, 14, { '鋪在上層臺階': () => { ['garment:1', 'garment:2', 'garment:0', 'garment:3', 'garment:1'].forEach((name, index) => { const cloth = new Actor(name, 9.2 + index * 0.9, -0.5 - (index % 2) * 0.4, { scale: 0.8, birth: 0.001, shadow: false }); later(index * 0.2, () => { play('pop'); bg(tween(0.4, t => { cloth.u.uBirth.value = Math.max(0.001, t); })); }); }); }, '他們吹角': () => { blowHorn(men[1]); }, '耶戶作王了': () => { recastKing(hero); cheer(men, 11, { flowers: 20 }); play('drum'); }, '背叛約蘭': 'low' });
  await tell(15, 16, { '不容人逃出城': 'drum', '耶戶坐車往耶斯列去': () => { bg(walkTo(hero, 30, -1)); play('rumble'); } }, { endHold: 2 }); await close();
}
const recastKing = person => recast(person, '耶戶王');

async function furiousDriving() {
  openGround({ ...SKY.dust, place: 'jezreel' }, { mood: 'war', path: 0.7, width: 140, trees: [[-7, -5.6, 'olive'], [30, -5.8, 'olive']] }); const tower = new Actor('tower:2', 5.4, -3.2, { scale: 1.1 }), watch = people([['soldier', 5.4, -2.9, 'ash']])[0]; watch.p.z = tower.p.z - 0.12; standAt(watch, 0.75 + tower.h - 1.05); watch.face('side'); const king = cast('以色列王約蘭', 8, { z: -1 }), riders = [mounted('soldier', 'iron', 9.8, -1, { beast: 'horse', sp: 5 }), mounted('soldier', 'clay', 11.4, -1.4, { beast: 'horse', sp: 5 })]; await arrive(8.4, '走到耶斯列的樓下');
  await tell(17, 18, { '守望的人': () => { callOut(watch, '守望的人', 2.6); play('horn'); }, '平安不平安': () => { king.named(2.2); bg(riders[0].go(40)); play('rumble'); }, '卻不回來': 'low' });
  await tell(19, 20, { '又打發': () => { bg(riders[1].go(40)); play('rumble'); }, '也不回來': 'low', '車趕得甚猛': () => { quake(0.16, 2); play('rumble'); dustUp(18, 6, 40); } }, { endHold: 0.4 }); await close(0.9);
  const field = await changeScene(() => { vineyard({ ...SKY.storm, place: 'jezreel' }, { start: 0, mood: 'war' }); const near = [new Actor('chariot', 5.4, -1.4, { scale: 0.9 }), new Actor('chariot', 1.4, -1.9, { scale: 0.9 })], kings = [cast('以色列王約蘭', 5.2, { z: -1.5 }), cast('猶大王亞哈謝', 1.2, { z: -2 })]; kings.forEach(king => standAt(king, 1.6)); const his = new Actor('chariot', 26, -1.2, { scale: 0.96, flip: true }), hero = cast('耶戶王', 26.2, { z: -1.3, flip: true }), horse = new Beast('horse', 23.6, -1.2, { sp: 6, flip: true }); standAt(hero, 1.6); return { near, kings, his, hero, horse }; }, { dark: 0.1 }); standBy(10.4);
  await tell(21, 22, { '各坐自己的車': () => { play('rumble'); }, '拿伯的田那裡': () => { bg(field.horse.go(10.8)); bg(tween(2.1, t => { field.his.p.x = 26 - 12.8 * t; field.hero.p.x = 26.2 - 12.8 * t; }, t => t)); quake(0.16, 1.6); }, '焉能平安呢': () => { field.hero.named(2.4); play('drum'); } });
  await tell(23, 26, { '反了': () => { play('horn'); field.kings[0].face('side', true); }, '射中約蘭': () => { shoot(13, 2.4, 6, -1.2, { seconds: 0.7, high: 3, flip: true }); bg(fade(0.96, 0.8)); play('low'); later(2, () => { field.kings[0].a.mesh.visible = false; bg(fade(0, 2)); }); }, '拿伯的血': () => { play('thunder'); field.hero.face('down'); } });
  await tell(27, 29, { '從園亭之路逃跑': () => { const from = field.near[1].p.x; bg(tween(3, t => { field.near[1].p.x = from - 14 * t; field.kings[1].p.x = from - 0.2 - 14 * t; }, t => t)); play('rumble'); }, '死在那裡': () => { bg(tweenEnv({ ...SKY.night }, 3)); play('low'); }, '送到耶路撒冷': 'flute' }, { endHold: 2.2 }); await close();
}

async function whoIsOnMySide() {
  openGround({ ...SKY.dusk, place: 'jezreel' }, { mood: 'war', town: null, path: 0.6 }); const house = new Actor('jezreelwindow', 12.4, -3.6, { scale: 0.86 }), queen = cast('耶洗別', 12.4, { z: -3.4, face: 'down', scale: 0.9 }); standAt(queen, 0.75 + (177 - 84) / 16 * 0.86); void house; const cart = new Actor('chariot', 2, -1, { scale: 0.96 }), hero = cast('耶戶王', 1.8, { z: -1.1 }), horse = new Beast('horse', 4.4, -1, { sp: 2.4 }); standAt(hero, 1.6); await arrive(10.4, '走到耶斯列王宮的窗下'); bg(horse.go(8.8)); bg(tween(1.8, t => { cart.p.x = 2 + 4.4 * t; hero.p.x = 1.8 + 4.4 * t; }, t => t));
  await tell(30, 32, { '從窗戶裡往外觀看': () => { queen.named(2.6); play('low'); }, '殺主人的心利': 'drum', '誰順從我': () => { hero.named(2.4); hero.face('up'); play('horn'); } });
  await tell(33, 35, { '扔下來': () => { bg(fade(1, 0.6)); play('thud'); later(1.4, () => { queen.a.mesh.visible = false; }); }, '耶戶進去': () => { hero.a.mesh.visible = false; bg(fade(0.2, 2)); bg(tweenEnv({ ...SKY.night }, 2)); }, '王的女兒': 'low' });
  await tell(36, 37, { '僕人提斯比人': () => { glimpse('human:elijah:down:camelhair', 10.4, pictureHeight(), { size: 2.6, seconds: 5 }); play('thunder'); }, '這是耶洗別': 'wind' }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [aFlaskOfOil, cloaksOnTheSteps, furiousDriving, whoIsOnMySide];
