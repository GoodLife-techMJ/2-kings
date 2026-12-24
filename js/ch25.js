// 列王紀下第二十五章：耶路撒冷城破，約雅斤抬頭
import { Actor, P2, R, bg, dustUp, fade, fire, glint, glow, later, onUpdate, people, play, setMood, tally, tweenEnv } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { pictureHeight, pictureRow } from './visions.js';
import { cast, heaven, holding, sparkle } from './actors.js';
import { cityGate, standAt, village } from './town.js';
import { vineyard } from './land.js';
import { openGround } from './kingdom.js';
import { templeCourt } from './temple.js';
import { babylon, ruinedCourt } from './prophets.js';
import { advance, army, quake, smokeColumn, troopSize } from './battle.js';
import { stoneHall } from './palace.js';

async function theCityBroken() {
  cityGate({ ...SKY.storm, place: 'salem' }, { centre: 15.4, elders: 0, extras: false }); setMood('war'); [[8.8, 0.86], [4.4, 0.8]].forEach(([x, scale]) => new Actor('siegetower', x, -2.6, { scale })); army('babylon', troopSize(4, 8), P2() ? 5 : 1.4, { spacing: 1, z: -1 }); await arrive(10.4, '走到被圍困的耶路撒冷');
  await tell(1, 3, { '尼布甲尼撒率領全軍': () => { play('horn'); quake(0.2, 2); }, '四圍築壘': 'thud', '直到西底家王': () => { bg(tweenEnv({ ...SKY.dusk }, 3)); play('low'); }, '有大饑荒': 'flute' }, { endHold: 0.6 }); await close(0.9);
  const flight = await changeScene(() => { openGround({ ...SKY.night, place: 'jordan' }, { mood: 'war', width: 150, path: 0.7 }); return { king: cast('西底家', 6, { z: -0.9, speed: 2.6 }), men: people([['soldier', 4.6, -1.2, 'ash'], ['soldier', 3.4, -0.9, 'dim'], ['officer', 2.2, -1.2, 'ash']], { sp: 2.6 }), chase: army('babylon', troopSize(3, 6), -14, { spacing: 1, speed: 3, z: -1 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(4, 5, { '城被攻破': () => { play('crash'); quake(0.3, 1.4); }, '在夜間': () => { bg(walkTo(flight.king, 11.6, -0.9)); flight.men.forEach((person, index) => bg(walkTo(person, 9.8 - index * 1.2, person.p.z))); play('step'); }, '向亞拉巴逃走': 'wind', '追上他': () => { advance(flight.chase, P2() ? 18 : 16); play('drum'); }, '四散了': () => { flight.men.forEach((person, index) => bg(walkTo(person, index % 2 ? -14 : 34, person.p.z, index % 2 > 0))); } }, { endHold: 0.6 });
  await tell(6, 7, { '拿住王': () => { flight.king.named(2.4); flight.king.face('glum'); play('clang'); }, '西底家眼前': () => { bg(fade(1, 1.2)); play('low'); setMood('silent'); }, '帶到巴比倫去': 'flute' }, { endHold: 1.8 }); await close(0.6);
}

async function theHouseBurned() {
  templeCourt({ ...SKY.deepnight, hemiI: 0.7 }, { stage: 4, centre: 11, pillars: true, mood: 'grief' }); const captain = cast('護衛長', 7.6, { z: -0.9 }), men = people([['babylonian', 6.2, -1.2, 'azure'], ['babylonian', 15, -1, 'azure']]); men.forEach(person => holding(person, 'torch', { dx: 0.4, dy: 0.5, scale: 0.6 })); await arrive(10.4, '走到耶和華的殿前');
  const flames = []; await tell(8, 9, { '護衛長尼布撒拉旦': () => { captain.named(2.8); play('drum'); }, '用火焚燒': () => { [[9, 0.8], [11, 5.4], [13, 0.8], [8, 4.4], [14, 4.6]].forEach(([x, y], index) => later(index * 0.7, () => { flames.push(fire(x, -4.6, y, 1.1, 1)); play('fire'); })); smokeColumn(11, -5, { y: 6, strength: 2, colour: '#4c4048' }); bg(tweenEnv({ ...SKY.ember, keyI: 1 }, 5)); quake(0.14, 3); }, '各大戶家的房屋': 'crash' }, { endHold: 1.4 }); await close(1.2);
  const ruin = await changeScene(() => { ruinedCourt(SKY.ash, { centre: 11 }); setMood('still'); return people([['judge', 8.4, -0.9, 'sack'], ['widow', 14, -1.1, 'sack']]); }, { dark: 0.1 }); ruin.forEach(person => person.face('glum')); standBy(10.4);
  await tell(10, 11, { '拆毀耶路撒冷四圍': () => { play('crash'); quake(0.24, 1.6); dustUp(11, 10, 60); }, '都擄去了': 'flute' }, { endHold: 0.6 }); await close(0.9);
  const field = await changeScene(() => { vineyard({ ...SKY.dawn }, { start: 0, mood: 'still' }); return people([['widow', 9, -1, 'dim'], ['father', 11.6, -1.2, 'sack'], ['girl', 13, -0.9, 'dim', 0.7]]); }, { dark: 0.1 }); standBy(10.4); field[1].face('dig');
  await tell(12, 12, { '民中最窮的': 'breath', '耕種田地': () => { play('dig'); const light = heaven(11, { rest: 0.3 }); light.pulse(2.2); } }, { endHold: 2.4 }); await close();
}

async function bronzeCarriedAway() {
  ruinedCourt(SKY.dusk, { centre: 18 }); [[7.4, 0.8], [13.2, 0.8]].forEach(([x, scale]) => new Actor('brokenpillar', x, -2.6, { scale })); const men = people([['babylonian', 9, -1, 'azure'], ['babylonian', 11.6, -1.2, 'azure'], ['babylonian', 14.6, -0.9, 'azure']], { sp: 1.4 }), captain = cast('護衛長', 16.4, { z: -1, flip: true }); men.slice(0, 2).forEach(person => person.face('smith')); const beat = { t: 0, on: true }; onUpdate(dt => { beat.t += dt; if (beat.on && beat.t > 0.9) { beat.t = 0; play('clang'); glint((R() < 0.5 ? 7.6 : 13), 1.6, -2.2, '#ffd890', 12); } }); await arrive(10.4, '走到打碎的銅柱旁邊');
  await tell(13, 15, { '銅柱': 'crash', '運到巴比倫去了': () => { beat.on = false; men.forEach((person, index) => { holding(person, ['ingots', 'goldvessel', 'basin'][index], { dx: 0.3, dy: 0.6, scale: 0.42 }); bg(walkTo(person, 34, person.p.z)); }); play('step'); }, '火鼎、碗': 'chime' });
  await tell(16, 17, { '所羅門為耶和華殿': () => { const row = pictureRow(['bronzepillar', 'bronzesea'], 10.4, pictureHeight() + 0.2, { size: 2 }); row.show(); play('harp'); later(6, () => row.hide()); }, '多得無法可稱': 'low', '銅頂的周圍': 'chime' }, { endHold: 0.6 }); void captain; await close(0.9);
  const road = await changeScene(() => { openGround({ ...SKY.ash, place: 'aramdry' }, { mood: 'grief', width: 150, path: 0.9, trees: [] }); const folk = people((P2() ? [6, 7.3, 8.6, 9.9] : [2, 3.3, 4.6, 5.9, 7.2, 8.5, 9.8]).map((x, index) => [['priest', 'priestb', 'officer', 'judge', 'scribe', 'father', 'widow'][index], x, -0.9 - index % 2 * 0.4, ['dim', 'ash', 'dim', 'wool', 'sack', 'ash', 'sack'][index]]), { sp: 0.4 }), guards = people([['babylonian', 11.6, -1, 'azure']], { sp: 0.4 }); return [...folk, ...guards]; }, { dark: 0.1 }); road.forEach(person => bg(walkTo(person, person.p.x + 9, person.p.z))); standBy(10.4);
  await tell(18, 21, { '大祭司西萊雅': 'step', '六十個人': 'flute', '把他們擊殺': () => { bg(fade(0.94, 1.4)); play('low'); later(2.6, () => { road.forEach(person => { person.a.mesh.visible = false; }); bg(fade(0, 2)); }); }, '離開本地': 'wind' }, { endHold: 2.8 }); await close(1.2);
}

async function gedaliahAtMizpah() {
  village({ ...SKY.gold, place: 'mizpah' }, { mood: 'rest', centre: 14 }); const governor = cast('基大利', 12, { z: -1, flip: true }), chiefs = [cast('以實瑪利', 9.4, { z: -1 }), ...people([['officer', 8.2, -1.3, 'ash'], ['soldier', 7, -0.9, 'dim']])], folk = people([['widow', 14.6, -1.4, 'dim'], ['father', 16, -1.2, 'clay']]); void folk; await arrive(10.4, '走到米斯巴');
  await tell(22, 24, { '基大利作他們的省長': () => { governor.named(2.6); play('horn'); }, '以實瑪利': () => { chiefs[0].named(2.4); play('step'); }, '你們不必懼怕': () => { const light = heaven(12, { rest: 0.3 }); light.pulse(2.2); play('harp'); }, '就可以得福': 'chime' }, { endHold: 0.6 });
  await tell(25, 25, { '七月間': () => { bg(tweenEnv({ ...SKY.dusk }, 2)); setMood('war'); play('drum'); }, '殺了基大利': () => { bg(fade(1, 1.2)); play('low'); } }, { endHold: 1.6 }); await close(0.6);
  const road = await changeScene(() => { openGround({ ...SKY.dusk, place: 'negev' }, { mood: 'grief', width: 150, path: 0.8, trees: [] }); return people((P2() ? [14, 12.6, 11.2, 9.8] : [15, 13.6, 12.2, 10.8, 9.4, 8]).map((x, index) => [['father', 'mother', 'boy', 'officer', 'judge', 'widow'][index], x, -0.9 - index % 2 * 0.4, ['clay', 'dim', 'ash', 'ash', 'wool', 'sack'][index], index === 2 ? 0.7 : 1]), { sp: 0.6 }); }, { dark: 0.1 }); road.forEach(person => bg(walkTo(person, person.p.x - 11, person.p.z, true))); standBy(10.4);
  await tell(26, 26, { '無論大小': 'step', '往埃及去了': 'wind' }, { endHold: 2.4 }); await close();
}

async function headLiftedUp() {
  stoneHall({ hemi: '#8088a8', key: '#a0a8d0' }, { mood: 'grief', lamp: 14 }); const king = cast('約雅斤', 10.4, { z: -1.2, garb: 'dim', face: 'glum' }), bars = new Actor('lattice', 14, -4.6, { y: 2.6, scale: 0.9, sink: 0, shadow: false }), keeper = people([['babylonian', 5, -1, 'azure']], { sp: 1.6 })[0]; void bars; await arrive(8.4, '走進巴比倫的監牢');
  await tell(27, 27, { '後三十七年': () => { bg(tally('被擄後', 0, 37, '年', 2.6)); play('flute'); }, '以未．米羅達元年': () => { bg(walkTo(keeper, 8.6, -1)); play('step'); }, '抬頭': () => { king.face('up'); king.named(2.6); const light = heaven(10.4, { rest: 0.5 }); light.pulse(3); play('light'); setMood('light'); }, '提他出監': () => { later(0.6, () => { bg(walkTo(king, 24, -1.2)); }); play('chime'); } }, { endHold: 1 }); await close(0.9);
  await changeScene(() => { babylon(SKY.gold, { centre: 11 }); return null; }, { dark: 0.1 }); standBy(10.4); const freed = cast('約雅斤', 6, { z: -0.9, garb: 'dim', speed: 1.2 }), lord = cast('以未米羅達', 12.6, { z: -1, flip: true }); bg(walkTo(freed, 10.4, -0.9));
  await tell(28, 28, { '說恩言': () => { lord.named(2.8); play('harp'); }, '位高過': 'chime' }, { endHold: 0.8 }); await close(0.9);
  // 換下囚服，坐在王的席上；桌上有餅，一天一分
  const feast = await changeScene(() => { stoneHall({ hemi: '#ffe0b8', key: '#ffc880' }, { mood: 'rest', lamp: 8 }); new Actor('longtable', 11.4, -1.3, { scale: 0.56 }); [7.4, 15.4].forEach(x => { new Actor('lampstool', x, -2.6, { scale: 0.9 }); glow(x, 2.9, -1.4, () => 1, { c: '#ffbe70', dist: 12, k: 16 }); }); return { lord: cast('以未米羅達', 12.9, { z: -2.2, face: 'sit' }), king: cast('約雅斤', 9.8, { z: -2.1, face: 'sit', garb: 'dim' }) }; }, { dark: 0.1 }); standAt(feast.lord, 1.5); standAt(feast.king, 1.5); standBy(10.4);
  await tell(29, 30, { '脫了囚服': () => { feast.king.wear('azure'); sparkle(feast.king, '#ffe8b0', 40, 1.6); play('chime'); }, '終身常在': 'harp', '日日賜他一分': () => { const row = pictureRow(['bread', 'grapes', 'cup'], 10.4, pictureHeight() + 0.2, { size: 1.6 }); row.show(); play('heart'); later(6, () => row.hide()); const light = heaven(9.8, { rest: 0.5 }); light.pulse(3.4); } }, { endHold: 4.4 }); await close(2);
}

export const SCENES = [theCityBroken, theHouseBurned, bronzeCarriedAway, gedaliahAtMizpah, headLiftedUp];
