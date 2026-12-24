// 列王紀下第四章：一瓶油，書念的婦人，鍋裡的湯和二十個餅
import { Actor, P, P2, R, bg, enter, fade, fire, fly, glint, glow, later, look, people, petals, play, setMood, tally, tween, tweenEnv, until } from './kit.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight, pictureRow } from './visions.js';
import { cast, heaven, holding, sparkle } from './actors.js';
import { home, standAt, village } from './town.js';
import { grainField, reapers } from './land.js';
import { reachEach } from './deeds.js';
import { lieDown } from './handy.js';
import { openGround } from './kingdom.js';
import { mounted, quake, smokeColumn } from './battle.js';

async function oneJarOfOil() {
  village({ ...SKY.dusk, place: 'gilead' }, { start: 4, houses: P2() ? 3 : 5, well: null }); setMood('grief'); const widow = cast('寡婦', 9.4, { z: -0.9 }), prophet = cast('以利沙', 12, { z: -1, garb: 'camelhair', flip: true }), boys = [cast('大兒子', 8, { z: -1.1, scale: 0.8 }), cast('小兒子', 7, { z: -0.8, scale: 0.68 })]; await arrive(10.4, '走到以利沙和寡婦身邊');
  await tell(1, 4, { '我丈夫死了': () => { widow.named(2.4); widow.face('bow'); play('flute'); }, '作奴僕': () => { boys.forEach(boy => boy.face('glum')); play('heart'); }, '一瓶油之外': () => { glimpse('oilcruse', 10.4, pictureHeight(), { size: 1.8, seconds: 4 }); play('chime'); }, '借空器皿': () => { prophet.named(2); play('breath'); } }, { endHold: 0.6 }); await close(0.9);
  await changeScene(() => { home({ ...SKY.night }, { centre: 30, family: false, table: false, day: false, door: 40, lamps: [2, 14] }); setMood('hold'); return null; }, { dark: 0.1 }); const mother = cast('寡婦', 14.6, { z: -1, flip: true }), sons = [cast('大兒子', 16, { z: -1.2, scale: 0.8, flip: true }), cast('小兒子', 13.2, { z: -1.4, scale: 0.68 })]; holding(mother, 'oilcruse', { dx: -0.44, dy: 0.9, scale: 0.44 }); void sons; let told = false, filled = 0; enter(-1.6, 1.9, -5.6, 24, 3.7, 1.4);
  const jars = Array.from({ length: 6 }, (_, index) => new Actor('emptyjar', 2.6 + index * 1.7, index % 2 ? 0.8 : 0.2, { scale: 0.7, edge: '#ffe2a0' }));
  bg(tell(5, 5, { '關上門': 'thud', '她就倒油': 'pop' }, { hold: 0.6, endHold: 1 }).then(() => { told = true; }));
  await reachEach(jars, '把空器皿拿給婦人倒油', (jar, index) => { const x = P2() ? 9.4 + index * 0.8 : 7.6 + index * 1.05; play('pop'); bg(fly(jar, () => [x, 0.75, -1.7], 0.8, 1.6).then(() => { jar.setArt('oiljar'); jar.p.set(x, 0.75, -1.7 - index % 2 * 0.4); glint(x, 2.2, -1.5, '#ffd860', 16); play('splash'); later(0.4, () => play('chime')); filled += 1; })); }, 1.25); await until(() => told && filled >= 6); look(10.6, [6.1, 10, 8.2], { turn: 'side', up: [3.5, 2.9] });
  await tell(6, 7, { '器皿都滿了': () => { jars.forEach((jar, index) => later(index * 0.15, () => glint(jar.p.x, 2.2, -1.4, '#ffe08a', 12))); play('harp'); }, '再沒有器皿了': 'breath', '油就止住了': () => { mother.face('up'); const light = heaven(13, { rest: 0.4 }); light.pulse(2.2); play('light'); }, '賣油還債': 'chime' }, { endHold: 2.4 }); await close();
}

async function aRoomOnTheRoof() {
  openGround({ ...SKY.gold, place: 'jezreel' }, { mood: 'rest', path: 0.7, town: null, trees: [[-7, -5.6, 'fig'], [24, -5.8, 'olive']] }); new Actor('roofhouse', 13, -3.6, { scale: 0.86 }); const lady = cast('書念婦人', 11.2, { z: -1, flip: true }), man = cast('丈夫', 13.6, { z: -1.2, flip: true }), prophet = cast('以利沙', 2, { z: -0.9, garb: 'camelhair', speed: 1.6 }), servant = cast('基哈西', 0.8, { z: -0.7, speed: 1.6 }); await arrive(10.4, '走到書念的一戶人家'); bg(walkTo(prophet, 9.4, -0.9)); bg(walkTo(servant, 8, -0.7));
  await tell(8, 9, { '強留他吃飯': () => { lady.named(2.4); prophet.named(2.2); play('chime'); }, '聖潔的神人': 'harp' }, { endHold: 0.6 }); await close(0.9);
  await changeScene(() => { openGround({ ...SKY.night, place: 'jezreel' }, { mood: 'still', path: 0.7, town: null, trees: [[-7, -5.6, 'fig'], [24, -5.8, 'olive']] }); new Actor('loft', 12, -3.4, { scale: 0.84 }); glow(13.4, 6, -2, () => 1, { c: '#ffc870', dist: 12, k: 16 }); cast('書念婦人', 9.6, { z: -0.9, face: 'up' }); cast('丈夫', 8.2, { z: -1.1, face: 'up' }); }, { dark: 0.1 }); standBy(10.4);
  await tell(10, 11, { '蓋一間小樓': 'thud', '床榻、桌子、椅子、燈臺': () => { const row = pictureRow(['bed', 'longtable', 'elderbench', 'lampstool'], 10.4, pictureHeight() + 0.6, { size: 1.3 }); row.show(); ['pop', 'pop', 'pop', 'light'].forEach((sound, index) => later(index * 0.5, () => play(sound))); later(5, () => row.hide()); }, '進了那樓躺臥': 'breath' }, { endHold: 0.6 }); await close(0.9);
  const room = await changeScene(() => { home({ ...SKY.morning }, { centre: 30, family: false, table: false, day: true, door: 5, lamps: [] }); setMood('rest'); new Actor('bed', 14, -2.2, { scale: 0.8 }); new Actor('lampstool', 16, -2.4, { scale: 0.7 }); return { prophet: cast('以利沙', 12, { z: -1, garb: 'camelhair', flip: true }), servant: cast('基哈西', 10.4, { z: -1.2 }), lady: cast('書念婦人', 2, { z: -0.9, speed: 1.8 }) }; }, { dark: 0.1 }); standBy(10.4); bg(walkTo(room.lady, 8, -0.9));
  await tell(12, 15, { '僕人基哈西': () => { room.servant.named(2.4); play('step'); }, '安居無事': () => { room.lady.face('side'); play('chime'); }, '她沒有兒子': 'heart', '站在門口': 'step' });
  await tell(16, 17, { '你必抱一個兒子': () => { play('light'); const light = heaven(8, { rest: 0.4 }); light.pulse(2.4); }, '不要那樣欺哄': () => room.lady.face('bow'), '生了一個兒子': () => { play('harp'); petals(9, 50); glimpse('basketwide', 10.4, pictureHeight(), { size: 1.6, seconds: 4 }); } }, { endHold: 2.4 }); await close();
}

async function itIsWell() {
  grainField({ ...SKY.harvest, place: 'jezreel' }, { mood: 'land', wheat: [[-10, 34]] }); const father = cast('丈夫', 11.4, { z: -1 }), boy = cast('孩子', 3, { z: -0.8, scale: 0.72, speed: 2.2 }), men = reapers([[14.4, -1.4], [6.6, -1.6]]); void men; await arrive(10.4, '走到收割的麥田'); bg(walkTo(boy, 10, -0.8));
  await tell(18, 19, { '到他父親': 'step', '我的頭啊': () => { boy.face('glum'); play('heart'); }, '抱到他母親那裡': () => { father.named(2); play('low'); } }, { endHold: 0.4 }); await close(0.9);
  const room = await changeScene(() => { home({ ...SKY.noon }, { centre: 9.4, family: false, table: true, day: true }); setMood('grief'); const lady = cast('書念婦人', 11.6, { z: -1.2, face: 'sit' }), child = cast('孩子', 12.4, { z: -0.7, scale: 0.72, face: 'glum' }); return { lady, child }; }, { dark: 0.1 }); standBy(10.4);
  await tell(20, 22, { '到晌午就死了': () => { lieDown(room.child); setMood('still'); play('flute'); }, '放在神人的床上': () => { bg(fade(0.5, 1)); play('low'); later(2, () => bg(fade(0, 1))); room.child.a.mesh.visible = false; room.lady.face('side', true); }, '牽一匹驢來': 'step' }, { endHold: 0.4 }); await close(0.9);
  const hill = await changeScene(() => { openGround({ ...SKY.dust, place: 'carmel' }, { mood: 'hold', path: 0.7, trees: [] }); return { rider: mounted('shunammite', 'teal', -2, -0.9, { sp: 2.6 }), servant: cast('基哈西', 11, { z: -0.7, speed: 2.6, flip: true }), prophet: cast('以利沙', 13, { z: -1, garb: 'camelhair', flip: true }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(23, 26, { '平安無事': 'breath', '快快趕著走': () => { bg(hill.rider.go(8.4)); play('rumble'); }, '書念的婦人來了': () => { hill.prophet.named(2.2); hill.prophet.face('up'); }, '跑去迎接她': () => { bg(walkTo(hill.servant, 10.2, -0.7, true)); play('step'); }, '她說：「平安': 'low' });
  hill.rider.rider.mesh.visible = false; const lady = cast('書念婦人', 9.4, { z: -0.9, speed: 2.6 });
  await tell(27, 31, { '抱住神人的腳': () => { bg(walkTo(lady, 12.2, -0.9).then(() => lady.face('bow'))); weep(lady, 14); play('heart'); }, '由她吧': () => { hill.servant.face('glum'); play('flute'); }, '不要欺哄我嗎': 'low', '手拿我的杖': () => { bg(walkTo(hill.servant, -12, -0.7, true)); play('step'); }, '我必不離開你': () => { lady.face('up'); play('drum'); }, '沒有動靜': 'low', '還沒有醒過來': () => { bg(tweenEnv({ ...SKY.dusk }, 3)); play('low'); } }, { endHold: 2.4 }); await close();
}

async function heOpenedHisEyes() {
  home({ ...SKY.deepnight }, { centre: 30, family: false, table: false, day: false, door: 40, lamps: [6] }); setMood('still'); new Actor('bed', 12.4, -1.9, { scale: 0.9 }); const child = cast('孩子', 12.2, { z: -1.5, scale: 0.72 }); lieDown(child); child.p.y += 0.7; glow(9, 3, 0, () => 1, { c: '#ffc070', dist: 12, k: 12 }); const prophet = cast('以利沙', 9.8, { z: -1, garb: 'camelhair', speed: 1.4 }), light = heaven(12.2, { rest: 0.2 }); await arrive(8.4, '走進小樓裡');
  await tell(32, 33, { '看見孩子死了': () => { prophet.face('glum'); play('low'); }, '祈禱耶和華': () => { prophet.face('pray'); light.pulse(2.4); play('light'); } });
  await tell(34, 35, { '伏在孩子身上': () => { bg(walkTo(prophet, 11.6, -1.1).then(() => prophet.face('bow'))); play('heart'); }, '漸漸溫和了': () => { glint(12.2, 2, -1, '#ffc890', 24); play('heart'); }, '來往走了一趟': async () => { await walkTo(prophet, 7.6, -0.9, true); await walkTo(prophet, 11.6, -1); prophet.face('bow'); }, '七個噴嚏': () => { for (let i = 0; i < 7; i++) later(i * 0.4, () => { play('pop'); glint(12.4, 2, -1, '#ffffff', 5); }); }, '睜開眼睛了': () => { light.pulse(3); child.wake?.('down'); sparkle(child, '#ffe8b0', 50, 1.6); play('harp'); setMood('light'); bg(tweenEnv({ ...SKY.dawn }, 4)); } }, { endHold: 1 });
  const lady = cast('書念婦人', -4, { z: -0.8, speed: 2.4 });
  await tell(36, 37, { '叫了她來': () => { bg(walkTo(lady, 10, -0.8)); prophet.face('down'); bg(walkTo(prophet, 13.8, -1)); play('step'); }, '將你兒子抱起來': 'heart', '俯伏於地': () => { lady.face('bow'); play('chime'); }, '抱起她兒子出去了': () => { child.speed = 2.2; child.sp = 2.2; standAt(child, 0.75); bg(walkTo(child, -11, -0.6, true)); bg(walkTo(lady, -12, -0.9, true)); play('harp'); petals(9, 40); } }, { endHold: 3 }); await close();
}

async function thereWillBeLeftover() {
  openGround({ ...SKY.dust, place: 'drycanaan' }, { mood: 'hold', trees: [[-7, -5.6, 'olive'], [24, -5.8, 'olive']], grass: 100 }); const pot = new Actor('cauldron', 11.4, -1.4, { scale: 1.2 }); void pot; fire(11.4, -1.2, 0.8, 0.8, 1); glow(11.4, 2, 0, () => 1, { c: '#ff9c48', dist: 11, k: 16 }); smokeColumn(11.4, -1.6, { y: 2.6, strength: 0.7, colour: '#e0d8cc' }); const prophet = cast('以利沙', 13.8, { z: -1, garb: 'camelhair', flip: true }), pupils = people((P2() ? [6.4, 7.6, 8.8] : [4, 5.4, 6.8, 8.2]).map((x, index) => [index % 2 ? 'prophetb' : 'prophetc', x, -1.1 - index % 2 * 0.4, ['moss', 'wool', 'clay', 'ochre'][index % 4]])); pupils.forEach(person => person.face('sit')); await arrive(10.4, '走到吉甲的大鍋旁邊');
  await tell(38, 41, { '正有饑荒': 'wind', '大鍋放在火上': 'crackle', '一兜野瓜': () => { glimpse('gourds', 10.4, pictureHeight(), { size: 1.7, seconds: 4 }); play('pop'); }, '致死的毒物': () => { pupils.forEach(person => person.face('glum')); quake(0.1, 0.8); play('low'); }, '把麵撒在鍋中': () => { play('chime'); for (let i = 0; i < 30; i++) later(i * 0.03, () => P().emit({ x: 11.4 + (R() - 0.5) * 1.2, y: 3.2, z: -1.1, vx: 0, vy: -0.4, g: 2, life: 1, size: 0.06, color: '#fffbe8', bright: 1 })); }, '沒有毒了': () => { pupils.forEach(person => person.face('sit')); play('harp'); } }, { endHold: 0.6 });
  const farmer = people([['father', -4, -0.7, 'ochre']], { sp: 2 })[0]; holding(farmer, 'basketwide', { dx: 0.3, dy: 0.7, scale: 0.44 });
  await tell(42, 44, { '餅二十個': () => { bg(walkTo(farmer, 10, -0.7)); bg(tally('餅', 0, 20, '個', 1.4)); play('step'); }, '擺給一百人吃': 'breath', '眾人必吃了，還剩下': () => { const light = heaven(10, { rest: 0.4 }); light.pulse(2.4); play('light'); }, '果然還剩下': () => { for (let i = 0; i < 8; i++) later(i * 0.14, () => { const loaf = new Actor('barleycake', 5.4 + i * 1.1, 0.4 + (i % 2) * 0.4, { scale: 0.46, birth: 0.001 }); bg(tween(0.4, t => { loaf.u.uBirth.value = Math.max(0.001, t); })); play('pop'); }); play('harp'); } }, { endHold: 3.2 }); await close(1.6);
}

export const SCENES = [oneJarOfOil, aRoomOnTheRoof, itIsWell, heOpenedHisEyes, thereWillBeLeftover];
