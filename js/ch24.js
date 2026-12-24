// 列王紀下第二十四章：約雅斤投降，一萬人被擄到巴比倫
import { P2, bg, later, people, play, setMood, tally, tweenEnv } from './kit.js';
import { sky } from './stagecraft.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { pictureHeight, pictureRow } from './visions.js';
import { cast, holding } from './actors.js';
import { cityGate } from './town.js';
import { mapOfCanaan } from './landmap.js';
import { openGround } from './kingdom.js';
import { cedarHall } from './citadel.js';
import { goldenHall } from './temple.js';
import { army, quake, troopSize } from './battle.js';

async function kingOfBabylon() {
  cityGate({ ...SKY.storm, place: 'salem' }, { centre: 15.4, elders: 0, extras: false }); setMood('war'); const host = army('babylon', troopSize(4, 8), P2() ? 4.4 : 1.4, { spacing: 1, speed: 1.4, z: -1 }), lord = cast('巴比倫王', P2() ? 9.4 : 10, { z: -0.8 }); void host; await arrive(10.4, '走到耶路撒冷的城門前');
  await tell(1, 2, { '尼布甲尼撒上到猶大': () => { lord.named(2.8); play('horn'); quake(0.2, 2); }, '服事他三年': () => { bg(tally('服事', 0, 3, '年', 1.4)); play('low'); }, '眾先知所說的': 'thunder' });
  await tell(3, 4, { '從自己面前趕出': () => { bg(tweenEnv({ ...SKY.ash }, 4)); play('low'); }, '無辜人的血': 'flute', '決不肯赦免': 'thunder' }, { endHold: 0.6 }); await close(0.9);
  const map = await changeScene(() => mapOfCanaan([[35.5, 32.4]], { names: { 耶路撒冷: [35.2, 31.8], 撒馬利亞: [35.19, 32.28], 大馬士革: [36.2, 33.4] }, reach: P2() ? 14 : 24, sky: { ...SKY.dusk }, mood: 'hold', lift: 0.6 }), { dark: 0.1 }); play('low');
  await tell(5, 7, { '兒子約雅斤': 'horn', '從埃及小河直到': () => { map.shine([[34.4, 31.2], [35.2, 31.8], [36.2, 33.4]], '#ff8050'); play('drum'); } }, { endHold: 2.4 }); await close();
}

async function wentOutToSurrender() {
  cityGate({ ...SKY.dust, place: 'salem' }, { centre: 15.6, elders: 0, extras: false }); setMood('grief'); const guard = army('babylon', troopSize(3, 6), P2() ? 4.6 : 1.8, { spacing: 1.1, z: -1.2 }), lord = cast('巴比倫王', P2() ? 8.6 : 9, { z: -0.9 }), king = cast('約雅斤', 15.6, { z: -2.2, flip: true, speed: 1.1 }), family = people([['jehosheba', 16.4, -2.4, 'sack'], ['servant', 15, -2.6, 'dim'], ['officer', 16, -2.8, 'ash']], { sp: 1.1 }); void guard; await arrive(10.4, '走到城門外');
  await tell(8, 10, { '約雅斤登基': () => { king.named(2.6); play('horn'); }, '作王三個月': () => { bg(tally('作王', 0, 3, '個月', 1.2)); }, '圍困城': 'drum' });
  await tell(11, 12, { '親自來了': () => { lord.named(2.4); quake(0.16, 1.6); play('horn'); }, '一同出城': () => { bg(walkTo(king, 11, -0.9, true).then(() => king.face('bow'))); family.forEach((person, index) => bg(walkTo(person, 12.4 + index * 1.1, -1 - index % 2 * 0.3, true).then(() => person.face('bow')))); play('step'); }, '投降巴比倫王': 'flute', '便拿住他': 'clang' }, { endHold: 2.6 }); await close();
}

const longRoad = (sky, count) => { openGround({ ...sky, place: 'aramdry' }, { mood: 'grief', width: 170, path: 0.9, trees: [] }); const list = Array.from({ length: count }, (_, index) => [['officer', 'mason', 'mother', 'boy', 'cutter', 'judge', 'girl', 'soldier', 'father', 'widow'][index % 10], (P2() ? 3 : -1) + index * 1.3, -0.9 - index % 2 * 0.45, ['dim', 'clay', 'ash', 'sack', 'moss', 'wool', 'dim', 'ash', 'sack', 'dim'][index % 10], index % 10 === 3 || index % 10 === 6 ? 0.7 : 1]), folk = people(list, { sp: 0.4 }), guards = people([['babylonian', (P2() ? 3 : -1) + count * 1.3 + 0.6, -1, 'azure'], ['babylonian', (P2() ? 3 : -1) - 1.6, -1.1, 'azure']], { sp: 0.4 }); guards.forEach(person => holding(person, 'spear', { dx: 0.42, dy: 0.12, scale: 0.84 })); return [...folk, ...guards]; };
async function craftsmenAndSmiths() {
  goldenHall({ centre: 11, furnished: true, door: 'shut', light: 0.7 }); setMood('grief'); const men = people([['babylonian', 8.4, -1, 'azure'], ['babylonian', 13.2, -1.2, 'azure']], { sp: 1.6 }); holding(men[0], 'goldvessel', { dx: 0.3, dy: 0.6, scale: 0.42 }); holding(men[1], 'gemchest', { dx: 0.3, dy: 0.6, scale: 0.42 }); await arrive(10.4, '走進耶和華的殿');
  await tell(13, 13, { '寶物都拿去了': () => { men.forEach(person => bg(walkTo(person, -12, person.p.z, true))); play('step'); }, '都毀壞了': () => { play('crash'); bg(tweenEnv({ hemiI: 0.36, keyI: 0.3 }, 3)); } }, { endHold: 0.6 }); await close(0.9);
  const road = await changeScene(() => longRoad(SKY.ash, P2() ? 6 : 10), { dark: 0.1 }); standBy(10.4); road.forEach(person => bg(walkTo(person, person.p.x + 14, person.p.z)));
  await tell(14, 16, { '共一萬人': () => { bg(tally('被擄', 0, 10000, '人', 2.4)); play('flute'); }, '一切木匠、鐵匠': () => { const row = pictureRow(['logs', 'anvil'], 10.4, pictureHeight() + 0.2, { size: 1.6 }); row.show(); later(4, () => row.hide()); play('dig'); }, '沒有剩下的': 'wind', '七千人': 'step', '全擄到巴比倫去了': 'low' }, { endHold: 2.8 }); await close(1.2);
}

async function calledZedekiah() {
  cedarHall({ dim: true, mood: 'grief' }); const king = cast('西底家', 12.4, { z: -2.1, face: 'sit' }), envoy = cast('巴比倫王', 9.4, { z: -1 }), court = people([['officer', 7.6, -1.2, 'dim'], ['servant', 6.4, -0.9, 'ash']]); court.forEach(person => person.face('glum')); await arrive(10.4, '走進西底家的宮');
  await tell(17, 18, { '改名叫西底家': () => { king.named(2.8); envoy.named(2); play('low'); }, '十一年': () => { bg(tally('作王', 0, 11, '年', 1.4)); } });
  await tell(19, 20, { '看為惡的事': 'low', '從自己面前趕出': () => { bg(walkTo(envoy, -10, -1, true)); bg(tweenEnv({ hemiI: 0.34, keyI: 0.28 }, 4)); play('thunder'); } }, { endHold: 3.2 }); await close(1.6);
}

export const SCENES = [kingOfBabylon, wentOutToSurrender, craftsmenAndSmiths, calledZedekiah];
