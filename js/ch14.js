// 列王紀下第十四章：蒺藜和香柏樹，以色列收回邊界
import { Actor, Beast, P2, bg, dustUp, fade, later, people, play, tally, tween, tweenEnv } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { callOut, cast, heaven, holding } from './actors.js';
import { mapOfCanaan } from './landmap.js';
import { cheer, crowdOf, openGround } from './kingdom.js';
import { cedarPorch } from './citadel.js';
import { ivoryHouse, lebanon } from './temple.js';
import { advance, army, clash, mounted, quake, retreat, troopSize } from './battle.js';

async function eachForHisOwnSin() {
  cedarPorch(SKY.morning, { mood: 'hold', throne: 12.8 }); const king = cast('亞瑪謝', 12.8, { z: -1.3, face: 'sit' }), court = people([['scribe', 9.6, -1, 'sky'], ['judge', 8.4, -1.3, 'wool']]), children = people([['boy', 6.4, -1, 'dim', 0.7], ['girl', 5.4, -1.2, 'dim', 0.66]]); await arrive(10.4, '走進亞瑪謝的宮');
  await tell(1, 4, { '兒子亞瑪謝登基': () => { king.named(2.6); play('horn'); }, '二十九年': () => { bg(tally('作王', 0, 29, '年', 1.6)); }, '不如他祖大衛': 'low' });
  await tell(5, 6, { '殺他父王的臣僕': 'low', '摩西律法書上': () => { glimpse('bookroll', 10.4, pictureHeight() + 0.2, { size: 1.9, seconds: 5 }); play('chime'); court[0].face('down'); }, '為本身的罪而死': () => { const light = heaven(6, { rest: 0.4 }); light.pulse(2.4); children.forEach(person => person.face('up')); play('harp'); } }, { endHold: 0.6 }); await close(0.9);
  await changeScene(() => { openGround({ ...SKY.dust, place: 'seir' }, { mood: 'war', trees: [] }); army('israel', troopSize(5, 9), 7, { spacing: 1 }); return null; }, { dark: 0.1 }); standBy(10.4);
  await tell(7, 7, { '以東人一萬': () => { clash(12, { width: 6, power: 0.18 }); play('drum'); }, '改名叫約帖': 'horn' }, { endHold: 2.2 }); await close();
}

async function thistleAndCedar() {
  lebanon({ ...SKY.noon }, { mood: 'land' }); const weed = new Actor('thistle', 9.4, -1, { scale: 0.86 }); const envoys = people([['messenger', 6.4, -0.8, 'clay'], ['scribe', 5.2, -1.1, 'sky']]); await arrive(8.4, '走到黎巴嫩的香柏樹下');
  await tell(8, 9, { '相見於戰場': 'drum', '黎巴嫩的蒺藜': () => { play('pop'); callOut(weed, '蒺藜', 3, 3.2); bg(tween(1, t => { weed.mesh.rotation.z = Math.sin(t * 12) * 0.1; })); }, '黎巴嫩的香柏樹': () => { play('harp'); envoys.forEach(person => person.face('up')); }, '一個野獸經過': () => { const beast = new Beast('ox', 24, -0.9, { flip: true, sp: 3.4 }); bg(beast.go(-10)); play('rumble'); quake(0.12, 2); }, '踐踏了': () => { play('crack'); later(1.4, () => { bg(tween(0.4, t => { weed.mesh.scale.y = 1 - t * 0.8; })); dustUp(9.4, 1.6, 20); }); } });
  await tell(10, 10, { '心高氣傲': 'low', '為何要惹禍': 'drum' }, { endHold: 0.6 }); await close(0.9);
  const field = await changeScene(() => { openGround({ ...SKY.storm, place: 'shephelah' }, { mood: 'war', width: 130 }); return { south: army('israel', troopSize(4, 8), 3, { spacing: 1, speed: 3.4 }), north: army('ephraim', troopSize(5, 9), 14, { spacing: 1, speed: 3.4, faceLeft: true }), king: cast('亞瑪謝', 8.6, { z: -0.8, garb: 'iron' }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(11, 12, { '卻不肯聽': () => { field.king.named(2.4); play('low'); }, '相見於戰場': () => { advance(field.north, 3); clash(11, { width: 7, power: 0.2 }); }, '各自逃回家裡': () => { retreat(field.south, 24, { speed: 5 }); play('step'); } }, { endHold: 0.4 }); await close(0.9);
  await changeScene(() => { openGround({ ...SKY.dust, place: 'salem' }, { mood: 'grief', town: null }); [2, 5.4].forEach(x => new Actor('courtwall', x - 6, -3.6, { y: 0.72, sink: 0, shadow: false })); [8.4, 11, 13.6].forEach((x, index) => new Actor('rubble:' + (1 + index), x, -3, { scale: 1 })); new Actor('courtwall', 22, -3.6, { y: 0.72, sink: 0, shadow: false }); const men = people([['servant', 9.4, -1, 'ash'], ['servant', 11, -1.2, 'clay']], { sp: 1.6 }); men.forEach(person => { holding(person, 'goldvessel', { dx: 0.3, dy: 0.7, scale: 0.42 }); bg(walkTo(person, person.p.x + 20, person.p.z)); }); }, { dark: 0.1 }); standBy(10.4);
  await tell(13, 14, { '拆毀耶路撒冷的城牆': () => { quake(0.4, 2); play('crash'); dustUp(11, 8, 60); }, '共四百肘': () => { bg(tally('拆毀', 0, 400, '肘', 1.6)); }, '都拿了去': 'low' }, { endHold: 2.4 }); await close();
}

async function fledToLachish() {
  openGround({ ...SKY.dusk, place: 'shephelah' }, { mood: 'war', width: 130, path: 0.8, town: 24 }); const rider = mounted('amaziah', 'purple', 7.4, -0.9, { beast: 'horse', sp: 3 }); await arrive(10.4, '走到往拉吉的路上');
  await tell(15, 18, { '以色列諸王記': 'scribble', '兒子耶羅波安': 'horn', '又活了十五年': () => { bg(tally('又活了', 0, 15, '年', 1.6)); } });
  await tell(19, 20, { '他就逃到拉吉': () => { callOut(rider.rider, '亞瑪謝', 2.4); bg(rider.go(34)); play('rumble'); }, '將他殺了': () => { bg(fade(0.94, 1.4)); play('low'); later(2.4, () => { bg(tweenEnv({ ...SKY.night }, 0.1)); bg(fade(0, 2)); }); } }, { endHold: 1.4 }); await close(0.9);
  const hall = await changeScene(() => { cedarPorch(SKY.dawn, { mood: 'hold', throne: 12.6 }); return { king: cast('亞撒利雅', 12.6, { z: -1.3, face: 'sit' }), folk: crowdOf(P2() ? 3 : 5, P2() ? 6 : 4, { spacing: 1.1, z: -1.2 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(21, 22, { '又名烏西雅': () => { hall.king.named(2.6); cheer(hall.folk, 11, { flowers: 30 }); play('horn'); }, '年十六歲': () => { bg(tally('年', 0, 16, '歲', 1.4)); }, '收回以拉他': 'chime' }, { endHold: 2.2 }); await close();
}

async function bordersRestored() {
  ivoryHouse({ throne: 12.6, mood: 'hold' }); const king = cast('耶羅波安', 12.6, { z: -2, face: 'sit' }), prophet = people([['prophetb', 9.4, -1, 'teal']])[0]; await arrive(10.4, '走進耶羅波安的宮');
  await tell(23, 24, { '耶羅波安在撒馬利亞': () => { king.named(2.6); play('horn'); }, '四十一年': () => { bg(tally('作王', 0, 41, '年', 1.6)); } }, { endHold: 0.6 });
  await tell(25, 25, { '先知約拿': () => { callOut(prophet, '約拿', 3); prophet.face('up'); play('light'); } }, { endHold: 0.6 }); await close(0.9);
  const map = await changeScene(() => mapOfCanaan([[35.6, P2() ? 32.6 : 32.8]], { names: { 撒馬利亞: [35.19, 32.28], 哈馬口: [36.2, 34.1], 亞拉巴海: [35.5, P2() ? 31.5 : 31.85], 大馬士革: [36.3, 33.5] }, reach: P2() ? 13 : 25, sky: { ...SKY.gold }, mood: 'land', lift: 0.6 }), { dark: 0.1 }); map.shine([[36.2, 34.1], [35.5, 31.5]], '#ffd070'); play('horn');
  await tell(26, 27, { '甚是艱苦': 'flute', '拯救他們': () => { map.shine([[35.19, 32.28]], '#ffe8b0'); play('harp'); } });
  await tell(28, 29, { '收回大馬士革': () => { map.shine([[36.3, 33.5]], '#ffd070'); play('drum'); }, '兒子撒迦利雅': 'horn' }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [eachForHisOwnSin, thistleAndCedar, fledToLachish, bordersRestored];
