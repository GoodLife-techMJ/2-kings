// 列王紀下第五章：乃縵在約旦河裡沐浴七回
import { Actor, Beast, P2, bg, dustUp, glint, later, people, play, setMood, splash, tally, tween, until, wait } from './kit.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight, pictureRow } from './visions.js';
import { cast, heaven, holding, sparkle } from './actors.js';
import { home, village } from './town.js';
import { openGround } from './kingdom.js';
import { riverside } from './citadel.js';
import { ivoryHouse } from './temple.js';
import { stoneHall } from './palace.js';

async function theLittleMaid() {
  stoneHall({}, { mood: 'hold', lamp: 13 }); const lady = cast('乃縵的妻', 12.4, { z: -1.2, flip: true }), maid = cast('小女子', 10, { z: -0.9, scale: 0.8 }), general = cast('乃縵', 14.6, { z: -1, flip: true }); await arrive(10.4, '走進大馬士革乃縵的家');
  await tell(1, 3, { '元帥乃縵': () => { general.named(2.6); play('drum'); }, '只是長了大痲瘋': () => { general.face('glum'); play('low'); }, '一個小女子': () => { maid.named(2.6); play('flute'); }, '必能治好他': () => { maid.face('up'); const light = heaven(10, { rest: 0.3 }); light.pulse(2.2); play('chime'); } }, { endHold: 0.4 });
  await tell(4, 6, { '如此如此說': 'breath', '銀子十他連得': () => { const row = pictureRow(['jewelbag', 'ingots', 'linenrobes'], 10.4, pictureHeight() + 0.2, { size: 1.6 }); row.show(); play('chime'); later(5, () => row.hide()); }, '就要治好他': 'low' }, { endHold: 0.6 }); await close(0.9);
  const court = await changeScene(() => { ivoryHouse({ throne: 12.8, mood: 'hold' }); return { king: cast('以色列王約蘭', 12.8, { z: -2, face: 'sit' }), envoy: people([['aramean', 9.6, -1, 'plum']])[0], runner: cast('基哈西', -4, { z: -0.8, speed: 2.6 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(7, 8, { '撕裂衣服': () => { court.king.named(2.2); court.king.face('glum'); play('crack'); }, '使人死使人活': 'heart', '打發人去見王': () => { bg(walkTo(court.runner, 8, -0.8)); play('step'); }, '以色列中有先知了': 'horn' }, { endHold: 2.2 }); await close();
}

async function sevenTimesInTheJordan() {
  village({ ...SKY.morning, place: 'gilead' }, { start: 9, houses: P2() ? 2 : 3, well: null }); setMood('hold'); const general = cast('乃縵', 9, { z: -1, speed: 2.4 }), men = people([['aramean', 6.8, -1.3, 'plum'], ['arameanb', 5.4, -1, 'teal']], { sp: 2.4 }), horse = new Beast('horse', 3.4, -1.8, { sp: 2.4 }), runner = cast('基哈西', 12.6, { z: -0.9, flip: true }); void horse; await arrive(10.4, '走到以利沙的家門前');
  await tell(9, 10, { '站在門前': () => { general.named(2.4); play('rumble'); }, '沐浴七回': () => { runner.named(2); play('splash'); } });
  await tell(11, 13, { '卻發怒走了': () => { general.face('side', true); tremble([general], 0.08); bg(walkTo(general, 7.4, -0.9, true)); play('drum'); }, '亞罷拿和法珥法': 'splash', '氣忿忿地': 'thud', '我父啊': () => { bg(walkTo(men[0], 6, -1)); play('breath'); }, '大事，你豈不做嗎': () => { general.face('glum'); play('heart'); } }, { endHold: 0.6 }); await close(0.9);
  // 走進河裡七回：每走進水裡一次，就潔淨一點
  const river = await changeScene(() => { riverside({ ...SKY.gold }, { mood: 'rest', wide: 10, near: 1.6, place: 'jordanbank', reeds: 16 }); const general = cast('乃縵', 10.4, { z: -1, garb: 'dim', speed: 2 }), men = people([['aramean', 7.4, -0.9, 'plum'], ['arameanb', 13.4, -0.9, 'teal']]); men.forEach(person => person.face('side', person.p.x > 10)); return { general, men }; }, { dark: 0.1 }); standBy(10.4, { pitch: 16, up: [4.2, 3.4], lane: 1.4 });
  const dip = async count => { const base = river.general.p.y; await walkTo(river.general, 10.4, -2.4); play('bigsplash'); splash(10.4, -2.4, 14, 1); await tween(0.5, t => { river.general.a.mesh.position.y = base - 1.3 * t; }); await wait(0.25); splash(10.4, -2.4, 10, 1); glint(10.4, 1.4, -2.2, '#d8f4ff', 10 + count * 4); await tween(0.5, t => { river.general.a.mesh.position.y = base - 1.3 * (1 - t); }); await walkTo(river.general, 10.4, -1.2, true); };
  let bathed = false; bg((async () => { await wait(2.6); for (let i = 1; i <= 7; i++) await dip(i); bathed = true; })()); bg(later(2.6, () => bg(tally('第', 0, 7, '回', 14))));
  await tell(14, 14, { '乃縵下去': () => { river.general.named(2.2); play('step'); }, '好像小孩子': async () => { await until(() => bathed); const light = heaven(10.4, { rest: 0.6 }); light.pulse(3); river.general.wear('linen'); river.general.face('up'); sparkle(river.general, '#ffffff', 60, 1.8); play('light'); play('harp'); river.men.forEach(person => person.face('up')); } }, { hold: 1.6, endHold: 1 }); await until(() => bathed); await wait(3); await close();
}

async function twoMuleLoadsOfEarth() {
  village({ ...SKY.noon, place: 'gilead' }, { start: 9, houses: P2() ? 2 : 3, well: null }); setMood('light'); const general = cast('乃縵', 9.4, { z: -1, garb: 'linen', speed: 1.8 }), prophet = cast('以利沙', 12.2, { z: -1, garb: 'camelhair', flip: true }), men = people([['aramean', 7.4, -1.3, 'plum']], { sp: 1.8 }), mules = [new Beast('donkey', 5.4, -1.8, { sp: 1.8 }), new Beast('donkey', 3.4, -1.5, { sp: 1.8 })], servant = cast('基哈西', 14, { z: -1.3, flip: true }); await arrive(10.4, '走到以利沙和乃縵身邊');
  await tell(15, 16, { '普天下沒有': () => { general.named(2.2); general.face('up'); play('light'); }, '點僕人的禮物': () => { glimpse('ingots', 10.4, pictureHeight(), { size: 1.7, seconds: 4 }); play('chime'); }, '我必不受': () => { prophet.named(2.2); prophet.face('down'); play('drum'); } });
  await tell(17, 19, { '兩騾子馱的土': () => { mules.forEach(mule => dustUp(mule.p.x, 2, 12)); play('dig'); }, '臨門廟': 'low', '平平安安地回去': () => { play('harp'); general.face('bow'); later(1.4, () => { [general, ...men].forEach(person => bg(walkTo(person, person.p.x - 22, person.p.z, true))); mules.forEach(mule => bg(mule.go(mule.p.x - 22))); play('step'); }); } }, { endHold: 2.6 }); void servant; await close();
}

async function gehaziRan() {
  openGround({ ...SKY.dusk, place: 'ephraimhills' }, { mood: 'hold', width: 130, path: 0.8 }); const servant = cast('基哈西', 2, { z: -0.8, speed: 3 }), general = cast('乃縵', 12.4, { z: -1, garb: 'linen', speed: 2 }), cart = new Actor('chariot', 14.8, -1.8, { scale: 0.86 }), lads = people([['servant', 16.6, -1.1, 'ash'], ['servant', 17.8, -1.3, 'clay']], { sp: 2 }); void cart; await arrive(10.4, '走到乃縵的車旁邊');
  await tell(20, 22, { '基哈西心裡說': () => { servant.named(2.4); play('heart'); }, '追趕乃縵': () => { bg(walkTo(servant, 10.4, -0.8)); play('step'); }, '急忙下車': () => { general.face('side', true); }, '都平安嗎': 'chime', '兩套衣裳': 'low' });
  await tell(23, 24, { '請受二他連得': () => { glint(12.4, 1.8, -0.6, '#ffe08a', 24); play('chime'); }, '兩個口袋裡': () => { lads.forEach(person => holding(person, 'jewelbag', { dx: 0.3, dy: 0.7, scale: 0.44 })); }, '在基哈西前頭': () => { lads.forEach((person, index) => bg(walkTo(person, -8 - index, person.p.z, true))); bg(walkTo(servant, -10, -0.8, true)); play('step'); }, '放在屋裡': 'thud' }, { endHold: 0.6 }); await close(0.9);
  const house = await changeScene(() => { home({ ...SKY.night }, { centre: 9.4, family: false, table: true, day: false }); setMood('still'); return { prophet: cast('以利沙', 12, { z: -1, garb: 'camelhair', flip: true }), servant: cast('基哈西', 8.6, { z: -0.9, speed: 1.4 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(25, 27, { '你從哪裡來': () => { house.prophet.named(2.2); play('breath'); }, '沒有往哪裡去': 'low', '我的心豈沒有去呢': () => { house.servant.face('glum'); play('heart'); }, '必沾染你': () => { play('thunder'); house.servant.face('bow'); }, '像雪那樣白': () => { house.servant.wear('linen'); glint(8.6, 1.8, -0.6, '#ffffff', 30); bg(walkTo(house.servant, -10, -0.9, true)); play('low'); } }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [theLittleMaid, sevenTimesInTheJordan, twoMuleLoadsOfEarth, gehaziRan];
