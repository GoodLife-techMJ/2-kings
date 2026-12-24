// 列王紀下第十一章：藏在殿裡六年的孩子，七歲作王
import { Actor, P2, bg, fade, fly, glint, people, petals, play, setMood, tally, tween, tweenEnv } from './kit.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { cast, heaven, holding, sparkle } from './actors.js';
import { anoint, cheer, crowdOf } from './kingdom.js';
import { cedarHall, cedarPorch } from './citadel.js';
import { goldenHall, templeCourt } from './temple.js';
import { blowHorn, quake } from './battle.js';

async function hiddenForSixYears() {
  cedarHall({ dim: true, mood: 'war', throne: null }); const queen = cast('亞他利雅', 14, { z: -1.2, flip: true }), aunt = cast('約示巴', 9.6, { z: -0.9, speed: 2.4 }), nurse = cast('乳母', 8, { z: -1.1, speed: 2.4 }), child = holding(aunt, 'basketwide', { dx: 0.3, dy: 0.7, scale: 0.42 }); void child; await arrive(10.4, '走進大衛家的宮');
  await tell(1, 2, { '剿滅王室': () => { queen.named(2.4); bg(tweenEnv({ hemiI: 0.36, keyI: 0.3 }, 2)); play('low'); }, '妹子約示巴': () => { aunt.named(2.6); play('breath'); }, '偷出來': () => { bg(walkTo(aunt, -10, -0.9, true)); bg(walkTo(nurse, -11, -1.1, true)); play('step'); play('heart'); } }, { endHold: 0.6 }); await close(0.9);
  const inner = await changeScene(() => { goldenHall({ centre: 10.4 }); setMood('still'); return { aunt: cast('約示巴', 8, { z: -1 }), priest: cast('耶何耶大', 13, { z: -1.1, flip: true }), boy: cast('小約阿施', 9.8, { z: -0.8, scale: 0.5, garb: 'linen' }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(3, 3, { '殿裡六年': () => { inner.boy.named(2.6); bg(tally('藏了', 0, 6, '年', 3)); bg(tween(4, t => { inner.boy.a.mesh.scale.setScalar(1 + t * 0.36); })); const light = heaven(9.8, { rest: 0.4 }); light.pulse(1.5); play('harp'); }, '篡了國位': 'low' }, { endHold: 2.4 }); await close();
}

async function spearsOfDavid() {
  templeCourt(SKY.dawn, { stage: 4, centre: 14, pillars: true, mood: 'hold' }); const priest = cast('耶何耶大', 11, { z: -1 }), captains = people([['officer', 8.4, -1, 'armour'], ['soldier', 7.2, -1.3, 'iron'], ['officer', 6, -0.9, 'ash']]), boy = cast('小約阿施', 12.4, { z: -1.1, scale: 0.68, garb: 'linen' }); boy.a.mesh.visible = false; await arrive(10.4, '走到祭司耶何耶大身邊');
  await tell(4, 6, { '耶何耶大打發人': () => { priest.named(2.6); play('step'); }, '與他們立約': () => { captains.forEach(person => person.face('bow')); play('chime'); }, '指給他們看': () => { boy.a.mesh.visible = true; boy.named(2.6); sparkle(boy, '#ffe2a0', 30, 1.4); play('light'); captains.forEach(person => person.face('side')); }, '看守王宮': 'drum' });
  await tell(7, 9, { '殿裡護衛王': 'clang', '跟隨他': 'step', '各帶所管': 'step' });
  await tell(10, 11, { '大衛王的槍和盾牌': () => { captains.forEach((person, index) => { holding(person, index % 2 ? 'bigshield' : 'spear', { dx: 0.42, dy: 0.12, scale: index % 2 ? 0.6 : 0.8 }); glint(person.p.x, 2.4, -0.8, '#ffe08a', 16); }); play('clang'); }, '站在王子的四圍': () => { [[10.8, -1.6], [13.6, -1.6], [13.8, -0.7]].forEach(([x, z], index) => bg(walkTo(captains[index], x, z).then(() => captains[index].face('down')))); bg(walkTo(priest, 11.2, -0.8)); play('step'); } }, { endHold: 2.4 }); await close();
}

async function longLiveTheKing() {
  templeCourt(SKY.morning, { stage: 4, centre: 11, pillars: true, mood: 'light' }); const boy = cast('小約阿施', 11.2, { z: -2, scale: 0.76, face: 'down', garb: 'linen' }), priest = cast('耶何耶大', 10, { z: -1.6 }), guards = people([['soldier', 8.6, -2, 'armour'], ['soldier', 13.4, -2, 'armour']]), folk = crowdOf(P2() ? 4 : 8, P2() ? 5.4 : 2, { spacing: 1.05, z: -0.9 }); guards.forEach(person => { holding(person, 'spear', { dx: 0.42, dy: 0.12, scale: 0.84 }); person.face('down'); }); folk.forEach(person => person.face('up')); await arrive(10.4, '走到殿前的眾民中間');
  await tell(12, 12, { '戴上冠冕': () => { const crown = new Actor('goldcrown', 10.4, -1.4, { y: 3, scale: 0.4, sink: 0, shadow: false }); bg(fly(crown, () => [11.2, 2, -1.9], 1, 0.6).then(() => { crown.remove(); boy.wear('azure'); sparkle(boy, '#ffe08a', 40, 1.6); play('chime'); })); }, '律法書交給他': () => { glimpse('bookroll', 10.4, pictureHeight() + 0.2, { size: 1.8, seconds: 4 }); play('harp'); }, '膏他作王': () => { anoint(priest, boy, { seconds: 2.4 }); }, '願王萬歲': () => { cheer(folk, 11, { flowers: 70 }); play('horn'); play('drum'); } });
  const queen = cast('亞他利雅', 24, { z: -0.8, speed: 2.4, flip: true });
  await tell(13, 14, { '亞他利雅聽見': () => { bg(walkTo(queen, 14.8, -0.8, true)); play('step'); }, '歡樂吹號': () => { blowHorn(guards[0]); }, '反了': () => { queen.named(2.2); play('drum'); tremble([queen], 0.1); } });
  await tell(15, 16, { '趕出班外': () => { bg(walkTo(queen, 34, -0.8)); play('step'); }, '便在那裡被殺': () => { bg(fade(0.94, 1.6)); play('low'); } }, { endHold: 1.6 }); await close(0.8);
}

async function theCityWasQuiet() {
  templeCourt(SKY.gold, { stage: 4, centre: 13, pillars: true, mood: 'light' }); const priest = cast('耶何耶大', 11.6, { z: -1 }), boy = cast('小約阿施', 10, { z: -0.9, scale: 0.76 }), folk = crowdOf(P2() ? 4 : 7, P2() ? 5 : 2, { spacing: 1.05, z: -1.4 }), light = heaven(10.8, { rest: 0.4 }); await arrive(10.4, '走到耶何耶大和約阿施身邊');
  await tell(17, 18, { '與耶和華立約': () => { priest.named(2.2); [priest, boy, ...folk].forEach(person => person.face('pray')); light.pulse(2.4); play('harp'); }, '拆毀了廟': () => { quake(0.3, 1.6); play('crash'); }, '派官看守': 'step' }, { endHold: 0.6 }); await close(0.9);
  const hall = await changeScene(() => { cedarPorch(SKY.dusk, { mood: 'rest', throne: 12 }); const boy = cast('小約阿施', 12, { z: -1.3, scale: 0.76, face: 'sit' }); return { boy, folk: people([['judge', 9.6, -1, 'wool'], ['officer', 8.4, -1.3, 'armour'], ['mother', 7.2, -0.9, 'teal'], ['priest', 14.4, -1.2, 'linen']]) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(19, 21, { '坐了王位': () => { hall.boy.named(2.6); play('horn'); petals(12, 40); }, '閤城都安靜': () => { hall.folk.forEach(person => person.face('bow')); setMood('still'); play('breath'); }, '年方七歲': () => { bg(tally('年方', 0, 7, '歲', 1.6)); play('harp'); } }, { endHold: 3.4 }); await close(1.6);
}

export const SCENES = [hiddenForSixYears, spearsOfDavid, longLiveTheKing, theCityWasQuiet];
