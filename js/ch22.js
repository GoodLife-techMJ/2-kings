// 列王紀下第二十二章：修理殿的時候，得了律法書
import { Actor, P2, R, S, bg, dustUp, enter, fly, glint, later, look, onUpdate, people, play, setMood, tally, title, tweenEnv, until, wait } from './kit.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { cast, heaven, holding } from './actors.js';
import { home } from './town.js';
import { reachEach } from './deeds.js';
import { cedarHall, cedarPorch } from './citadel.js';
import { goldenHall, templeCourt } from './temple.js';

async function countingTheSilver() {
  cedarPorch(SKY.morning, { mood: 'light', throne: 12.8 }); const king = cast('約西亞', 12.8, { z: -1.3, face: 'sit' }), scribe = cast('沙番', 9.6, { z: -1 }); await arrive(10.4, '走進約西亞的宮');
  await tell(1, 2, { '年八歲': () => { king.named(2.6); bg(tally('年', 0, 8, '歲', 1.2)); play('horn'); }, '不偏左右': () => { const light = heaven(12.8, { rest: 0.4 }); light.pulse(2.4); play('harp'); } }, { endHold: 0.6 });
  await tell(3, 4, { '書記沙番': () => { scribe.named(2.6); play('chime'); }, '大祭司希勒家': () => { bg(walkTo(scribe, -10, -1, true)); play('step'); } }, { endHold: 0.6 }); await close(0.9);
  const court = await changeScene(() => { templeCourt(SKY.noon, { stage: 4, centre: 12, pillars: true, mood: 'land' }); const chest = new Actor('offeringchest', 11.6, -1.2, { scale: 0.8 }), priest = cast('希勒家', 13.6, { z: -1.2, flip: true }), men = people([['cutter', 8.4, -1.5, 'moss'], ['mason', 6.9, -1.8, 'ash'], ['mason', 15.8, -1.7, 'clay']]); men.forEach(person => person.face('smith')); new Actor('logs', 5.4, -1, { scale: 0.6 }); return { chest, priest, men }; }, { dark: 0.1 }); standBy(10.4); const beat = { t: 0 }; onUpdate(dt => { beat.t += dt; if (beat.t > 1.2) { beat.t = 0; play('dig'); const man = court.men[Math.floor(R() * 3)]; glint(man.p.x + 0.5, 1.7, man.p.z, '#fff0c0', 5); } });
  await tell(5, 7, { '修理殿的破壞之處': () => { court.priest.named(2.4); play('thud'); }, '鑿成的石頭': 'dig', '辦事誠實': () => { glint(11.6, 2.6, -1, '#ffffff', 30); play('chime'); } }, { endHold: 2.2 }); await close();
}

async function theBookIsFound() {
  // 殿的角落堆著舊的東西，自己把灰塵撥開，找到那一卷書
  goldenHall({ centre: 14, furnished: false, door: 'shut', lamps: P2() ? [10.6, 17.2] : [7.4, 20.6] }); setMood('still'); const priest = cast('希勒家', 15.4, { z: -1.2, flip: true }), scribe = cast('沙番', 17, { z: -0.9, flip: true }); enter(-1.6, 1.9, -5.6, 26, 3.7, 1.4); await title(S.part);
  const heaps = [['spicejars', 4.2, 0.9], ['logs', 7.4, 0.5], ['gemchest', 10.8, 0.8]].map(([name, x, scale]) => new Actor(name, x, -0.4, { scale: scale * 0.8, edge: '#ffe2a0' })); let looked = 0, book = null;
  await reachEach(heaps, '看看這裡面有甚麼', heap => { play('scribble'); dustUp(heap.p.x, 2, 24); looked += 1; if (looked === 3) { const x = heap.p.x; later(0.4, () => { book = new Actor('bookroll', x, 0.2, { y: 1, scale: 0.7, sink: 0, shadow: false }); const light = heaven(x, { rest: 0.5 }); light.pulse(3); glint(x, 1.8, 0.4, '#ffe8a0', 50); play('light'); }); } }, 1.4); await until(() => book); await wait(1.2);
  bg(fly(book, () => [15, 1.5, -0.8], 1, 1.6)); play('chime'); look(14, [6.1, 10, 8.2], { turn: 'side', up: [3.5, 2.9] });
  await tell(8, 8, { '得了律法書': () => { priest.named(2.4); play('harp'); }, '沙番就看了': () => { scribe.named(2.2); scribe.face('down'); play('breath'); } }, { endHold: 0.8 }); await close(0.9);
  const hall = await changeScene(() => { cedarPorch(SKY.dusk, { mood: 'hold', throne: 12.8 }); return { king: cast('約西亞', 12.8, { z: -1.3, face: 'sit' }), scribe: cast('沙番', 9.8, { z: -1 }), others: [cast('希勒家', 7.2, { z: -1.2 }), ...people([['officer', 6, -0.9, 'sky']])] }; }, { dark: 0.1 }); standBy(10.4); const roll = holding(hall.scribe, 'bookroll', { dx: 0.35, dy: 0.7, scale: 0.42 }); void roll;
  await tell(9, 10, { '倒出數算': 'chime', '遞給我一卷書': () => { glimpse('bookroll', 10.4, pictureHeight() + 0.2, { size: 1.9, seconds: 5 }); play('scribble'); }, '沙番就在王面前讀': () => { hall.scribe.face('down'); play('harp'); } });
  await tell(11, 13, { '便撕裂衣服': () => { hall.king.face('glum'); hall.king.wear('sack'); play('crack'); later(0.4, () => play('heart')); }, '求問耶和華': () => { hall.others.forEach(person => person.face('bow')); play('breath'); }, '發烈怒': 'thunder' }, { endHold: 2.4 }); await close();
}

async function huldah() {
  home({ ...SKY.gold }, { centre: 10.4, family: false, table: false, day: true }); setMood('hold'); [['linenrobes', 14.8, -2, 0.8], ['garment:2', 6, -1.6, 0.8]].forEach(([name, x, z, scale]) => new Actor(name, x, z, { scale })); const seer = cast('戶勒大', 12.4, { z: -1, flip: true }), men = [cast('希勒家', 9.6, { z: -1 }), cast('沙番', 8.3, { z: -1.3 }), ...people([['officer', 7, -0.9, 'sky']])], light = heaven(12.4, { rest: 0.4 }); await arrive(10.4, '走進戶勒大的家');
  await tell(14, 14, { '女先知戶勒大': () => { seer.named(2.8); play('flute'); }, '請問於她': () => { men.forEach(person => person.face('bow')); play('chime'); } });
  await tell(15, 17, { '她對他們說': () => { light.pulse(2.6); play('light'); }, '降禍與這地': 'thunder', '總不止息': () => { bg(tweenEnv({ hemiI: 0.4, keyI: 0.4 }, 3)); play('low'); } }, { endHold: 0.6 }); await close(0.9);
  const room = await changeScene(() => { cedarHall({ dim: true, mood: 'hold', throne: null }); return { king: cast('約西亞', 10.4, { z: -1, face: 'pray', garb: 'sack' }), light: heaven(10.4, { rest: 0.4 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(18, 20, { '你便心裡敬服': () => { weep(room.king, 8); play('heart'); }, '我應允了你': () => { room.light.pulse(3); play('light'); setMood('light'); }, '平平安安': () => { room.king.face('up'); play('harp'); }, '回覆王去了': 'step' }, { endHold: 3.2 }); await close(1.6);
}

export const SCENES = [countingTheSilver, theBookIsFound, huldah];
