// 列王紀下第十八章：希西家專靠耶和華，拉伯沙基在水溝旁喊叫
import { Actor, P2, R, bg, dustUp, fire, glint, later, onUpdate, people, play, setMood, tally } from './kit.js';
import { sky } from './stagecraft.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight, pictureRow } from './visions.js';
import { cast, heaven } from './actors.js';
import { cityGate, standAt } from './town.js';
import { crowdOf, saulsCamp } from './kingdom.js';
import { riverside } from './citadel.js';
import { goldenHall, templeCourt } from './temple.js';
import { army, quake, troopSize } from './battle.js';

async function theBronzeSerpent() {
  templeCourt(SKY.dawn, { stage: 4, centre: 16, pillars: true, mood: 'land' }); const snake = new Actor('nehushtan:whole', 12, -1.8, { scale: 0.86 }), king = cast('希西家', 9.6, { z: -1 }), folk = crowdOf(P2() ? 2 : 4, P2() ? 6.4 : 4.4, { spacing: 1.1, z: -1.4 }), smoke = fire(12.8, -1.2, 0.8, 0.4, 1); void smoke; folk.forEach(person => person.face('bow')); await arrive(10.4, '走到希西家身邊');
  await tell(1, 3, { '兒子希西家登基': () => { king.named(2.6); play('horn'); }, '二十九年': () => { bg(tally('作王', 0, 29, '年', 1.6)); }, '看為正的事': () => { const light = heaven(9.6, { rest: 0.4 }); light.pulse(2.2); play('harp'); } });
  await tell(4, 4, { '砍下木偶': 'dig', '打碎摩西所造的銅蛇': () => { bg(walkTo(king, 10.8, -1.1)); later(0.5, () => { play('crash'); quake(0.2, 0.8); snake.remove(); new Actor('nehushtan:broken', 12, -1.4, { scale: 0.8 }); dustUp(12, 2, 24); folk.forEach(person => person.face('up')); }); }, '為銅塊': 'thud' });
  await tell(5, 8, { '倚靠耶和華': () => { king.face('pray'); play('harp'); }, '沒有一個及他的': 'chime', '專靠耶和華': () => { const light = heaven(10.8, { rest: 0.5 }); light.pulse(2.6); play('light'); }, '不肯事奉亞述王': 'drum' }, { endHold: 2.4 }); await close();
}

async function goldFromTheDoors() {
  cityGate({ ...SKY.storm, place: 'ephraimhills' }, { centre: 15.4, elders: 0, extras: false }); setMood('war'); new Actor('siegetower', 9.6, -2.4, { scale: 0.86 }); army('assyria', troopSize(4, 8), P2() ? 5.4 : 2.4, { spacing: 1, z: -1 }); await arrive(10.4, '走到被圍困的撒馬利亞');
  await tell(9, 12, { '上來圍困撒馬利亞': 'drum', '過了三年': () => { bg(tally('過了', 0, 3, '年', 1.4)); }, '擄到亞述': 'flute', '違背他的約': 'low' }, { endHold: 0.6 }); await close(0.9);
  const lachish = await changeScene(() => { saulsCamp({ ...SKY.dust, place: 'shephelah' }, { place: 'shephelah', tents: 5 }); setMood('war'); new Actor('throne', 13, -2.4, { scale: 0.86 }); return { king: cast('亞述王', 13, { z: -1.5, face: 'sit' }), guards: people([['assyrian', 15, -1.3, 'iron'], ['assyrianb', 11.2, -1.6, 'crimson']]), envoy: people([['scribe', 9.4, -0.9, 'sky']])[0] }; }, { dark: 0.1 }); standBy(10.4);
  await tell(13, 14, { '亞述王西拿基立': () => { lachish.king.named(2.6); play('horn'); quake(0.14, 1.6); }, '我有罪了': () => { lachish.envoy.face('bow'); play('low'); }, '三百他連得': () => { bg(tally('銀子', 0, 300, '他連得', 1.6)); play('chime'); } }, { endHold: 0.6 }); await close(0.9);
  const door = await changeScene(() => { goldenHall({ centre: 10.4, furnished: false, door: 'shut', lamps: P2() ? [7.6, 13.2] : [4.6, 16.2] }); setMood('grief'); return { king: cast('希西家', 8.4, { z: -1, face: 'glum' }), men: people([['servant', 11.6, -2.2, 'ash'], ['cutter', 9.6, -2.4, 'moss']]) }; }, { dark: 0.1 }); door.men.forEach(person => person.face('smith')); standBy(10.4);
  await tell(15, 16, { '所有的銀子': 'chime', '都刮下來': () => { const scrape = { t: 0, n: 0 }; onUpdate(dt => { scrape.t += dt; if (scrape.n < 14 && scrape.t > 0.4) { scrape.t = 0; scrape.n += 1; play('scribble'); glint(9.4 + R() * 2, 1.6 + R() * 4, -4.2, '#ffd860', 10); } }); door.king.named(2); } }, { endHold: 2.4 }); await close();
}

const conduit = (sky, mood = 'war') => { riverside({ ...sky }, { mood, wide: 3, near: 4.4, place: 'salem', reeds: 0, grass: 160 }); for (let i = -1; i < 3; i++) new Actor('courtwall', i * 11.94 + 2, -9.4, { y: 0.72, sink: 0, shadow: false, scale: 1 }); const watchers = people(Array.from({ length: P2() ? 5 : 10 }, (_, index) => [['father', 'judge', 'mother', 'youth', 'man'][index % 5], (P2() ? 5.4 : 1.6) + index * (P2() ? 2.2 : 1.8), -9.2, ['clay', 'wool', 'teal', 'moss', 'ochre'][index % 5], 0.82])); watchers.forEach(person => { standAt(person, 4.2); person.face('down'); }); return watchers; };
async function whomDoYouTrust() {
  const watchers = conduit(SKY.dust); void watchers; const speaker = cast('拉伯沙基', 8, { z: -1 }), others = people([['assyrian', 6.6, -1.3, 'iron'], ['assyrianb', 5.4, -1, 'crimson']]), ours = [cast('以利亞敬', 11.6, { z: -1, flip: true }), cast('舍伯那', 12.8, { z: -1.3, flip: true }), cast('約亞', 14, { z: -1, flip: true })]; void others; await arrive(10.4, '走到上池的水溝旁');
  await tell(17, 18, { '率領大軍': () => { play('horn'); quake(0.16, 2); }, '上池的水溝旁': 'splash', '出來見他們': () => { ours.forEach(person => person.named(2.6)); play('step'); } });
  await tell(19, 21, { '拉伯沙基說': () => { speaker.named(2.6); play('drum'); }, '你到底倚靠誰': 'low', '壓傷的葦杖': () => { const row = pictureRow(['reeds:1'], 10.4, pictureHeight(), { size: 1.8 }); row.show(); play('crack'); later(4, () => row.hide()); } });
  await tell(22, 25, { '我們倚靠耶和華': 'harp', '二千匹馬': () => { glimpse('beast:horse', 10.4, pictureHeight(), { size: 2, seconds: 4 }); play('rumble'); }, '軍長呢': 'low', '吩咐我說': 'thunder' }, { endHold: 2.2 }); await close();
}

async function theyAnsweredNotAWord() {
  const watchers = conduit(SKY.dusk, 'hold'); const speaker = cast('拉伯沙基', 8.4, { z: -1 }), ours = [cast('以利亞敬', 11.6, { z: -1, flip: true }), cast('舍伯那', 12.8, { z: -1.3, flip: true }), cast('約亞', 14, { z: -1, flip: true })]; people([['assyrian', 6.6, -1.3, 'iron']]); await arrive(10.4, '走到城牆下');
  await tell(26, 27, { '用亞蘭言語': () => { ours[0].face('bow'); play('breath'); }, '坐在城上': () => { speaker.face('up'); watchers.forEach(person => person.face('glum')); play('low'); } });
  await tell(28, 32, { '用猶大言語大聲喊': () => { quake(0.12, 1.2); play('horn'); }, '必要拯救我們': 'chime', '自己葡萄樹和無花果樹': () => { const row = pictureRow(['grapes', 'figs', 'honeycomb'], 10.4, pictureHeight() + 0.2, { size: 1.6 }); row.show(); play('flute'); later(5, () => row.hide()); }, '不要聽他的話': 'low' });
  await tell(33, 35, { '哪一個救他本國': 'drum', '脫離我的手嗎': 'low', '難道耶和華': 'thunder' });
  await tell(36, 37, { '百姓靜默不言': () => { setMood('silent'); watchers.forEach(person => person.face('down')); ours.forEach(person => person.face('glum')); play('wind'); }, '都撕裂衣服': () => { play('crack'); ours.forEach(person => person.wear('sack')); later(1, () => ours.forEach(person => bg(walkTo(person, person.p.x + 18, person.p.z)))); } }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [theBronzeSerpent, goldFromTheDoors, whomDoYouTrust, theyAnsweredNotAWord];
