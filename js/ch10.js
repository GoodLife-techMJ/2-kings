// 列王紀下第十章：耶戶拉約拿達上車，在以色列中滅了巴力
import { Actor, Beast, P2, bg, dustUp, fade, fire, fly, glint, people, play, setMood, tally, tween } from './kit.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { cast, heaven } from './actors.js';
import { cityGate, standAt } from './town.js';
import { mapOfCanaan } from './landmap.js';
import { crowdOf, openGround } from './kingdom.js';
import { ivoryHouse } from './temple.js';
import { quake } from './battle.js';
import { stoneHall } from './palace.js';

async function theLetters() {
  ivoryHouse({ throne: null, mood: 'grief', dim: true }); const elders = people([['judge', 9, -1.1, 'wool'], ['chief', 10.4, -1.3, 'ochre'], ['scribe', 11.8, -1.1, 'sky'], ['judge', 13.2, -1.3, 'ash']]), runner = people([['messenger', 2, -0.8, 'clay']], { sp: 2.4 })[0]; elders.forEach(person => person.face('down')); await arrive(8.4, '走進撒馬利亞的宮');
  await tell(1, 5, { '寫信送到撒馬利亞': () => { bg(walkTo(runner, 7.6, -0.8)); play('step'); glimpse('sealedletter', 10.4, pictureHeight(), { size: 1.8, seconds: 4 }); }, '卻甚懼怕': () => { tremble(elders, 0.07); play('heart'); }, '你看怎樣好': () => { elders.forEach(person => person.face('bow')); play('low'); } });
  await tell(6, 8, { '首級帶到': () => { bg(fade(1, 1.8)); play('low'); }, '擱到明日': 'drum' }, { endHold: 0.6 }); await close(0.6);
  const gate = await changeScene(() => { cityGate({ ...SKY.ash, place: 'jezreel' }, { centre: 15, elders: 0, extras: false }); setMood('grief'); return { hero: cast('耶戶王', 11, { z: -1, face: 'down' }), folk: crowdOf(P2() ? 4 : 7, P2() ? 5.4 : 2.6, { spacing: 1.05, z: -1.4 }) }; }, { dark: 0.1 }); gate.folk.forEach(person => person.face('glum')); standBy(10.4);
  await tell(9, 11, { '你們都是公義的': () => { gate.hero.named(2.4); play('horn'); }, '一句沒有落空': 'thunder', '沒有留下一個': 'low' }, { endHold: 0.6 }); await close(0.9);
  await changeScene(() => { openGround({ ...SKY.dusk, place: 'ephraimhills' }, { mood: 'grief', path: 0.8 }); new Actor('wellmouth', 13, -2, { scale: 0.8 }); [new Beast('sheep', 6, -1.8), new Beast('sheeps', 16, -2)]; return cast('耶戶王', 9.6, { z: -1 }); }, { dark: 0.1 }); standBy(10.4);
  await tell(12, 14, { '牧人剪羊毛': 'sheep', '你們是誰': 'breath', '活捉他們': () => { bg(fade(1, 1.8)); play('low'); } }, { endHold: 2 }); await close();
}

async function giveMeYourHand() {
  openGround({ ...SKY.gold, place: 'drycanaan' }, { mood: 'hold', path: 0.8, width: 130, trees: [] }); const cart = new Actor('chariot', 7.6, -1.4, { scale: 0.98 }), horse = new Beast('horse', 10.2, -1.4, { sp: 2.4 }), hero = cast('耶戶王', 7.4, { z: -1.5 }), friend = cast('約拿達', 14, { z: -0.8, speed: 1.6, flip: true }); standAt(hero, 1.6); await arrive(10.4, '走到耶戶的車旁邊'); bg(walkTo(friend, 9.4, -0.7, true));
  await tell(15, 17, { '約拿達來迎接他': () => { friend.named(2.6); play('step'); }, '像我誠心待你嗎': () => { hero.named(2.2); play('breath'); }, '向我伸手': () => { friend.face('up'); play('heart'); glint(8.6, 2.4, -1, '#ffe2a0', 24); }, '拉他上車': () => { bg(fly(friend.a, () => [8.2, 1.6, -1.45], 0.7, 1).then(() => { standAt(friend, 1.6); friend.p.x = 8.2; friend.p.z = -1.45; friend.face('side'); })); play('chime'); }, '怎樣熱心': () => { play('rumble'); bg(horse.go(34)); const from = cart.p.x; bg(tween(10, t => { cart.p.x = from + 23.8 * t; hero.p.x = from - 0.2 + 23.8 * t; friend.p.x = from + 0.6 + 23.8 * t; }, t => t)); }, '直到滅盡': 'low' }, { endHold: 2.4 }); await close();
}

async function templeOfBaalTornDown() {
  cityGate({ ...SKY.dust, place: 'ephraimhills' }, { centre: 15, elders: 0, extras: false }); setMood('hold'); const hero = cast('耶戶王', 11, { z: -1, face: 'down' }), folk = crowdOf(P2() ? 4 : 7, P2() ? 5.4 : 2.6, { spacing: 1.05, z: -1.4 }); await arrive(10.4, '走到撒馬利亞的眾民中間');
  await tell(18, 20, { '耶戶卻更熱心': () => { hero.named(2.4); play('horn'); }, '是用詭計': 'low', '宣告嚴肅會': () => { folk.forEach(person => person.face('up')); play('drum'); } }, { endHold: 0.6 }); await close(0.9);
  const shrine = await changeScene(() => { stoneHall({ hemi: '#e0a890', key: '#ff9c70' }, { mood: 'hold', lamp: 11 }); const idol = new Actor('baal', 13, -2.6, { scale: 0.94 }), altar = new Actor('baalaltar', 10.2, -2.2, { scale: 0.86 }), flame = fire(10.2, -2, 2.4, 0.7, 1), men = people((P2() ? [6, 7.2, 14.8] : [3.4, 4.6, 5.8, 7, 15.4, 16.6]).map((x, index) => [index % 2 ? 'baalprophet' : 'priest', x, -1 - index % 2 * 0.4, index % 2 ? 'crimson' : 'plum'])); men.forEach(person => person.face('pray')); return { idol, altar, flame, men }; }, { dark: 0.1 }); standBy(10.4);
  await tell(21, 24, { '沒有一個不來的': () => { play('drum'); }, '拿出禮服來': () => { shrine.men.forEach(person => person.wear('linen')); play('chime'); }, '你們察看察看': 'breath', '八十人在廟外': 'step' });
  await tell(25, 28, { '不容一人出來': () => { bg(fade(1, 1.4)); play('low'); }, '拿出來燒了': () => { shrine.men.forEach(person => { person.a.mesh.visible = false; }); bg(fade(0, 1.8)); play('fire'); shrine.idol.mesh.rotation.z = -0.5; fire(13, -2, 1, 1.4, 1); }, '拆毀了巴力廟': () => { quake(0.5, 2.4); play('crash'); bg(tween(1.2, t => { shrine.idol.mesh.rotation.z = -0.5 - t * 1; shrine.idol.p.y = 0.75 - t * 0.3; })); shrine.altar.setArt('rubble:1'); dustUp(11, 8, 60); }, '滅了巴力': 'horn' }, { endHold: 2.4 }); await close();
}

async function notWithAllHisHeart() {
  openGround({ ...SKY.ember, place: 'bethel' }, { mood: 'grief', town: 22, hill: 1.5 }); new Actor('calfaltar:whole', 12, -2.2, { scale: 0.96 }); new Actor('goldcalf', 12, -2.3, { y: 3.9, sink: 0, scale: 0.9 }); const hero = cast('耶戶王', 9.6, { z: -1 }), light = heaven(9.6, { rest: 0.2 }); await arrive(10.4, '走到耶戶身邊');
  await tell(29, 31, { '只是耶戶不離開': () => { hero.named(2.4); play('low'); }, '辦好我眼中': () => { light.pulse(2.2); play('light'); }, '直到四代': 'chime', '不盡心遵守': () => { hero.face('glum'); play('low'); } }, { endHold: 0.6 }); await close(0.9);
  const map = await changeScene(() => mapOfCanaan([[35.7, 32.4]], { names: { 撒馬利亞: [35.19, 32.28], 基列: [35.8, 32.2], 巴珊: [35.95, 32.9], 亞羅珥: [35.82, 31.75], 大馬士革: [36.1, 33.35] }, reach: P2() ? 10.5 : 17, sky: { ...SKY.dusk }, mood: 'war', lift: 0.6 }), { dark: 0.1 });
  await tell(32, 33, { '割裂以色列國': () => { play('crack'); quake(0.14, 1); }, '約旦河東': () => { map.shine([[35.8, 32.2]], '#c890e0'); play('drum'); }, '基列和巴珊': () => { map.shine([[35.95, 32.9]], '#c890e0'); play('drum'); } }, { endHold: 0.6 }); await close(0.9);
  const hall = await changeScene(() => { ivoryHouse({ throne: 12.6, mood: 'hold', dim: true }); return cast('約哈斯', 12.6, { z: -2, face: 'sit' }); }, { dark: 0.1 }); standBy(10.4);
  await tell(34, 36, { '以色列諸王記': 'scribble', '兒子約哈斯': () => { hall.named(2.6); play('horn'); }, '二十八年': () => { bg(tally('耶戶作王', 0, 28, '年', 1.6)); } }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [theLetters, giveMeYourHand, templeOfBaalTornDown, notWithAllHisHeart];
