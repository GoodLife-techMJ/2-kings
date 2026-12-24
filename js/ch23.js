// 列王紀下第二十三章：約西亞盡心、盡性、盡力地歸向耶和華
import { Actor, Beast, P2, bg, dustUp, fade, fire, glint, glow, later, people, play, setMood, tally, tween, tweenEnv } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, setOut, standBy, tell, walkAndListen } from './narrate.js';
import { glimpse, pictureHeight, pictureRow } from './visions.js';
import { callOut, cast, heaven, holding } from './actors.js';
import { cheer, crowdOf, openGround } from './kingdom.js';
import { templeCourt } from './temple.js';
import { army, mounted, quake, smokeColumn, troopSize } from './battle.js';

async function readToAllThePeople() {
  templeCourt(SKY.gold, { stage: 4, centre: 11, pillars: true, mood: 'light' }); const king = cast('約西亞', 13, { z: -2.6, face: 'down' }), folk = crowdOf(P2() ? 5 : 10, P2() ? 5.4 : 1.4, { spacing: P2() ? 1.3 : 1.1, z: -0.9 }); folk.forEach(person => person.face('up')); const roll = holding(king, 'bookroll', { dx: 0.35, dy: 0.7, scale: 0.42 }); void roll; await arrive(10.4, '走到殿前的眾民中間');
  await tell(1, 2, { '眾長老來': 'horn', '無論大小': 'step', '念給他們聽': () => { king.named(2.4); glimpse('bookroll', 10.4, pictureHeight() + 0.2, { size: 1.9, seconds: 5 }); play('harp'); } });
  await tell(3, 3, { '王站在柱旁': () => { glint(13.7, 5, -4, '#ffd890', 30); play('chime'); }, '盡心盡性地順從': () => { const light = heaven(11, { rest: 0.4 }); light.pulse(3); play('light'); }, '都服從這約': () => { folk.forEach(person => person.face('bow')); play('horn'); } }, { endHold: 2.6 }); await close();
}

async function beatenToDust() {
  // 一路從殿裡走到汲淪溪、陀斐特、橄欖山：像一樣一樣被搬出來燒掉、打碎
  openGround({ ...SKY.dusk, place: 'salem' }, { mood: 'war', width: 190, path: 0.9, grass: 700, hill: 0.8, town: 4, trees: [[-7, -5.6, 'olive'], [18, -5.8, 'olive'], [42, -5.6, 'oak'], [66, -5.8, 'olive']] });
  const smash = (item, name = 'rubble:1', scale = 0.7) => { if (item.gone) return; item.gone = true; play('crash'); quake(0.16, 0.8); dustUp(item.p.x, 3, 40); new Actor(name, item.p.x, item.p.z + 0.2, { scale }); item.remove(); };
  const pole = new Actor('asherah', 9.4, -2.6, { scale: 0.86 }), idol = new Actor('baal', 12.6, -2.6, { scale: 0.8 }), porters = people([['priest', 6.6, -1.2, 'linen'], ['priestb', 14.6, -1, 'linen']]), burning = fire(8, -2, 0.8, 1.1, 0.2); smokeColumn(8, -2.4, { y: 2, strength: 1.3, colour: '#8c7c74' }); porters.forEach(person => person.face('side'));
  const high = [27.2, 30.8].map(x => new Actor('baalaltar', x, -2.8, { scale: 0.86 })), sun = new Actor('chariot', 33.8, -1.8, { scale: 0.8 }); new Actor('monument', 48.6, -2.8, { scale: 0.9 }); const stones = [46.2, 51].map(x => new Actor('carvedimage', x, -2.4, { scale: 0.86 })), king = cast('約西亞', 48.4, { z: -1 }); await setOut(-3.6);
  await walkAndListen([
    [8.6, '走到汲淪溪旁的田間', 4, 6, { '從耶和華殿裡搬出來': 'rumble', '田間燒了': () => { bg(tween(2, t => { burning.k = 0.2 + t; })); play('fire'); }, '王都廢去': () => smash(idol), '打碎成灰': () => smash(pole) }],
    [29.4, '走到城門旁的邱壇', 7, 11, { '拆毀城門旁的邱壇': () => smash(high[0]), '吃無酵餅': 'breath', '不許人在那裡': () => { play('drum'); smash(high[1]); }, '焚燒日車': () => { play('fire'); fire(33.8, -1.6, 0.9, 1, 1); later(1.4, () => smash(sun, 'rubble:2')); } }],
    [48.2, '走到約西亞身邊', 12, 14, { '王都拆毀打碎了': () => { king.named(2.4); play('crash'); }, '倒在汲淪溪中': 'splash', '所羅門在耶路撒冷前': 'low', '打碎柱像': () => { smash(stones[0]); later(0.7, () => smash(stones[1], 'rubble:2')); } }],
  ]); await close();
}

async function whatMonumentIsThis() {
  openGround({ ...SKY.ember, place: 'bethel' }, { mood: 'hold', hill: 1.6, trees: [[-7, -5.6, 'oak'], [25, -5.8, 'oak']] }); const altar = new Actor('calfaltar:whole', 7.4, -2.6, { scale: 0.86 }), king = cast('約西亞', 9.8, { z: -1 }), man = people([['judge', 12, -1, 'wool']])[0]; new Actor('cave', 15.4, -3.6, { scale: 0.46 }); const stone = new Actor('monument', 12.8, -2.4, { scale: 0.8 }); await arrive(10.4, '走到伯特利的壇前');
  await tell(15, 16, { '尼八的兒子耶羅波安': 'low', '都拆毀焚燒': () => { play('crash'); quake(0.3, 1.4); dustUp(7.4, 5, 60); altar.remove(); new Actor('calfaltar:split', 7.4, -2.6, { scale: 0.86 }); fire(7.4, -2.2, 0.9, 0.8, 1); }, '神人宣傳': () => { bg(tweenEnv({ ...SKY.dusk }, 3)); play('wind'); } });
  await tell(17, 18, { '我所看見的是甚麼碑': () => { bg(walkTo(king, 11, -1)); king.named(2.2); glint(12.8, 2.4, -2, '#ffe2a0', 30); play('chime'); }, '從猶大來': () => { man.face('side', true); glimpse('human:prophetb:side:camelhair', 10.4, pictureHeight(), { size: 2.6, seconds: 5 }); play('flute'); }, '由他吧': () => { king.face('bow'); const light = heaven(12.8, { rest: 0.4 }); light.pulse(2.6); play('harp'); setMood('still'); }, '不動他的骸骨': 'breath' });
  await tell(19, 20, { '約西亞都廢去了': 'crash', '殺在壇上': () => { bg(fade(0.9, 1.4)); play('low'); later(3, () => bg(fade(0, 2))); }, '回耶路撒冷去了': 'step' }, { endHold: 2.2 }); void stone; await close();
}

async function noPassoverLikeIt() {
  templeCourt({ ...SKY.dusk, stars: 0.5 }, { stage: 4, centre: 11, pillars: true, mood: 'light' }); const king = cast('約西亞', 11, { z: -2, face: 'down' }), folk = crowdOf(P2() ? 5 : 10, P2() ? 5.4 : 1.4, { spacing: P2() ? 1.3 : 1.1, z: -0.8 }); [[8, -2.4], [14, -2.4]].forEach(([x, z]) => { new Actor('lampstool', x, z, { scale: 0.8 }); glow(x, 2.7, -1.4, () => 1, { c: '#ffbe70', dist: 10, k: 14 }); }); [6.8, 9.4, 12.6, 15].forEach((x, index) => new Beast('sheep', x, 0.4 + index % 2 * 0.3, { flip: index % 2 > 0 })); await arrive(10.4, '走進守逾越節的眾民中間');
  await tell(21, 23, { '守逾越節': () => { king.named(2.4); play('horn'); const row = pictureRow(['bread', 'lampstool', 'cup'], 10.4, pictureHeight() + 0.2, { size: 1.6 }); row.show(); later(5, () => row.hide()); }, '自從士師治理': 'harp', '約西亞王十八年': () => { cheer(folk, 11, { flowers: 50 }); play('chime'); } });
  await tell(24, 25, { '都除掉': 'crash', '盡心、盡性、盡力': () => { king.face('up'); const light = heaven(11, { rest: 0.5 }); light.pulse(3.4); play('light'); }, '摩西的一切律法': 'harp' });
  await tell(26, 28, { '仍不止息': () => { bg(tweenEnv({ ...SKY.storm }, 4)); setMood('grief'); play('thunder'); }, '從我面前趕出': 'low', '猶大列王記': 'scribble' }, { endHold: 2.4 }); await close();
}

async function megiddo() {
  openGround({ ...SKY.dust, place: 'jezreel' }, { mood: 'war', width: 150, trees: [] }); const egypt = army('egypt', troopSize(4, 8), P2() ? 13 : 14, { spacing: 1, speed: 2.4, faceLeft: true }), king = mounted('josiah', 'iron', 7, -0.9, { beast: 'horse', sp: 2.4 }), nico = cast('法老尼哥', P2() ? 12.4 : 13, { z: -0.7, flip: true }); void egypt; await arrive(10.4, '走到米吉多的平原');
  await tell(29, 30, { '法老尼哥': () => { nico.named(2.6); play('horn'); quake(0.14, 1.6); }, '去抵擋他': () => { callOut(king.rider, '約西亞', 2.4); bg(king.go(9.4)); play('drum'); }, '就殺了他': () => { bg(fade(1, 1.2)); play('low'); }, '用車將他的屍首': () => { play('flute'); }, '兒子約哈斯': 'horn' }, { endHold: 1.2 }); await close(0.6);
  const court = await changeScene(() => { openGround({ ...SKY.dusk, place: 'salem' }, { mood: 'grief', town: 5, path: 0.8 }); const folk = crowdOf(P2() ? 5 : 9, P2() ? 5 : 1.4, { spacing: 1.2, z: -1, garb: 'sack' }); folk.forEach(person => person.face('glum')); return folk; }, { dark: 0.1 }); void court; standBy(10.4); const young = cast('猶大王約哈斯', 9.8, { z: -0.6 });
  await tell(31, 33, { '約哈斯登基': () => { young.named(2.6); bg(tally('作王', 0, 3, '個月', 1.2)); play('horn'); }, '鎖禁在哈馬地': () => { bg(walkTo(young, 26, -0.6)); play('clang'); }, '一百他連得': 'chime' });
  const chosen = cast('約雅敬', 8.6, { z: -0.7 });
  await tell(34, 35, { '改名叫約雅敬': () => { chosen.named(2.6); play('low'); }, '死在那裡': 'flute', '征取金銀': () => { glimpse('ingots', 10.4, pictureHeight(), { size: 1.6, seconds: 4 }); play('chime'); } });
  await tell(36, 37, { '十一年': () => { bg(tally('作王', 0, 11, '年', 1.4)); }, '看為惡的事': 'low' }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [readToAllThePeople, beatenToDust, whatMonumentIsThis, noPassoverLikeIt, megiddo];
