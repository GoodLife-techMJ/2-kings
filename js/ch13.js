// 列王紀下第十三章：得勝的箭，打地三次就停了
import { Actor, P2, R, bg, dustUp, fly, glint, glow, later, people, play, setMood, tally, tweenEnv, wait } from './kit.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven, sparkle } from './actors.js';
import { home, standAt } from './town.js';
import { threshingFloor } from './land.js';
import { dot, lights } from './handy.js';
import { openGround } from './kingdom.js';
import { shoot } from './elah.js';
import { ivoryHouse } from './temple.js';
import { army, quake, troopSize } from './battle.js';

async function dustOfTheFloor() {
  ivoryHouse({ throne: 12.6, mood: 'grief', dim: true }); const king = cast('約哈斯', 12.6, { z: -2, face: 'sit' }); await arrive(10.4, '走進約哈斯的宮');
  await tell(1, 3, { '約哈斯在撒馬利亞': () => { king.named(2.6); play('horn'); }, '十七年': () => { bg(tally('作王', 0, 17, '年', 1.4)); }, '屢次交在': 'thunder' });
  await tell(4, 6, { '懇求耶和華': () => { king.face('pray'); const light = heaven(12.6, { rest: 0.4 }); light.pulse(2.4); play('harp'); }, '一位拯救者': 'light', '留下亞舍拉': 'low' }, { endHold: 0.6 }); await close(0.9);
  const floor = await changeScene(() => { openGround({ ...SKY.dust, place: 'jezreel' }, { mood: 'war', trees: [] }); threshingFloor(11, -1.8, { oxen: 2, walking: true }); return army('israel', troopSize(2, 4), P2() ? 6.4 : 5, { spacing: 1.1 }); }, { dark: 0.1 }); standBy(10.4); floor.forEach(person => person.face('glum'));
  await tell(7, 9, { '禾場上的塵沙': () => { play('wind'); dustUp(11, 8, 70); }, '五十馬兵': () => { bg(tally('馬兵', 100, 50, '人', 1.6)); play('low'); }, '兒子約阿施': 'horn' }, { endHold: 2.2 }); await close();
}

async function strikeTheGround() {
  home({ ...SKY.dusk }, { centre: 30, family: false, table: false, day: true, door: 40, lamps: [6] }); setMood('hold'); new Actor('bed', 12.4, -1.9, { scale: 0.95 }); const prophet = cast('年老的以利沙', 12.2, { z: -1.5, face: 'sit' }), king = cast('以色列王約阿施', 9.6, { z: -0.9 }); standAt(prophet, 1.45); const room = { window: new Actor('lattice', 15.6, -4.9, { y: 2.2, scale: 0.9, sink: 0, shadow: false }) }; void room; await arrive(8.4, '走進以利沙的屋子');
  await tell(10, 13, { '約阿施在撒馬利亞登基': () => { king.named(2.6); play('horn'); }, '十六年': () => { bg(tally('作王', 0, 16, '年', 1.4)); }, '以色列諸王記': 'scribble' });
  await tell(14, 15, { '必死的病': () => { prophet.named(2.6); play('flute'); }, '伏在他臉上哭泣': () => { bg(walkTo(king, 11, -0.9).then(() => king.face('bow'))); weep(king, 9); play('heart'); }, '以色列的戰車馬兵': 'horn', '取弓箭來': 'breath' });
  const bow = new Actor('bow', 11.4, -0.8, { y: 1.1, scale: 0.6, sink: 0, shadow: false });
  await tell(16, 17, { '用手拿弓': () => { king.face('side'); play('clang'); }, '按手在王的手上': () => { glint(11.4, 2, -0.7, '#ffe2a0', 30); play('light'); }, '開朝東的窗戶': () => { bg(tweenEnv({ ...SKY.dawn, stars: 0 }, 2)); glow(15.6, 4, -2, () => 1, { c: '#ffe8b8', dist: 14, k: 20 }); play('chime'); }, '射箭吧': () => { play('wind'); shoot(11.6, 2, 17, -0.8, { seconds: 0.9, high: 2.6 }); }, '得勝箭': () => { play('horn'); const light = heaven(11.4, { rest: 0.5 }); light.pulse(2.4); } }); bow.remove();
  const quiver = new Actor('quiver', 8.6, -0.7, { scale: 0.6 }); void quiver; let hits = 0; const strikeOnce = () => { hits += 1; bg((async () => { king.face('up'); await wait(0.16); king.face('bow'); play('thud'); dustUp(king.p.x + 0.6, 1.4, 14); quake(0.06, 0.3); await wait(0.3); king.face('side'); })()); };
  await tell(18, 18, { '取幾枝箭來': 'chime', '打地吧': () => { king.face('down'); play('drum'); }, '打了三次': () => { strikeOnce(); later(0.9, strikeOnce); later(1.8, strikeOnce); }, '便止住了': () => { king.face('side'); play('low'); } });
  await tell(19, 19, { '五六次': () => { play('thunder'); prophet.face('up'); }, '只能打敗亞蘭人三次': () => { king.face('glum'); bg(tally('得勝', 0, 3, '次', 1.4)); } }, { endHold: 2.6 }); void hits; await close();
}

async function hadCompassion() {
  openGround({ ...SKY.mist, place: 'gilead' }, { mood: 'grief', trees: [[-7, -5.6, 'oak'], [24, -5.8, 'oak']] }); new Actor('cave', 12.6, -3.4, { scale: 0.5 }); const men = people([['father', 9.6, -1, 'dim'], ['judge', 8.4, -1.3, 'ash'], ['youth', 7.2, -0.9, 'dim']], { sp: 3 }), bier = new Actor('bier', 10.6, -1.5, { scale: 0.7 }), band = army('moab', troopSize(3, 6), 26, { spacing: 1.1, faceLeft: true, speed: 2.6 }); await arrive(10.4, '走到以利沙的墳墓前');
  await tell(20, 21, { '以利沙死了': () => { play('flute'); men.forEach(person => person.face('bow')); }, '摩押人犯境': 'drum', '忽然看見一群人': () => { band.forEach(person => bg(walkTo(person, person.p.x - 9, person.p.z, true))); men.forEach(person => person.face('side')); play('horn'); }, '拋在以利沙的墳墓裡': () => { bg(fly(bier, () => [12.6, 0.9, -3], 0.6, 0.8).then(() => { bier.mesh.visible = false; play('thud'); })); men.forEach(person => bg(walkTo(person, -10, person.p.z, true))); }, '死人就復活': () => { const light = heaven(12.4, { rest: 0.5 }); light.pulse(3); play('light'); play('harp'); const risen = people([['father', 12.6, -2.2, 'linen']])[0]; risen.face('up'); sparkle(risen, '#fff0c8', 60, 1.8); bg(tweenEnv({ ...SKY.dawn }, 3)); setMood('light'); } }, { endHold: 1.4 }); await close(0.9);
  await changeScene(() => { openGround({ ...SKY.dusk, place: 'jezreel' }, { mood: 'still', town: 6 }); return cast('以色列王約阿施', 10.4, { z: -1, face: 'up' }); }, { dark: 0.1 }); standBy(10.4); const light = heaven(10.4, { rest: 0.4 });
  await tell(22, 23, { '屢次欺壓': 'low', '亞伯拉罕、以撒、雅各': () => { const sky = lights(120); for (let i = 0; i < 80; i++) dot(sky, 10.4 + (R() - 0.5) * 26, 4.6 + R() * 7, -10, { colour: i % 4 ? '#e0e8ff' : '#ffe8b0', size: 0.16 + R() * 0.2, delay: R() * 3 }); bg(tweenEnv({ ...SKY.night }, 3)); play('star'); }, '憐恤他們': () => { light.pulse(2.6); play('harp'); } });
  await tell(24, 25, { '三次打敗': () => { bg(tally('打敗', 0, 3, '次', 1.4)); play('horn'); }, '收回了以色列的城邑': 'chime' }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [dustOfTheFloor, strikeTheGround, hadCompassion];
