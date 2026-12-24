// 列王紀下第二十章：希西家的眼淚，日影往後退了十度
import { Actor, P2, R, T, bg, fire, glint, glow, later, onUpdate, people, play, setMood, stage, tally, tween, tweenEnv } from './kit.js';
import { sky } from './stagecraft.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven, sparkle } from './actors.js';
import { standAt } from './town.js';
import { openGround } from './kingdom.js';
import { insideTheCave } from './wild.js';
import { cedarHall, cedarPorch } from './citadel.js';

const sickroom = (sky = SKY.dusk) => { cedarHall({ dim: true, mood: 'grief', throne: null }); new Actor('bed', 12.4, -2.3, { scale: 1 }); new Actor('lampstool', 15, -2.4, { scale: 0.8 }); glow(15, 2.7, -1, () => 1, { c: '#ffbe70', dist: 11, k: 14 }); void sky; const king = cast('希西家', 12.6, { z: -1.9, face: 'glum' }); standAt(king, 1.5); return king; };
async function faceToTheWall() {
  const king = sickroom(), prophet = cast('以賽亞', 9.6, { z: -1, speed: 1.8 }); await arrive(10.4, '走進希西家的內室');
  await tell(1, 3, { '病得要死': () => { king.named(2.4); play('low'); }, '留遺命': () => { prophet.named(2.4); play('drum'); later(1.4, () => bg(walkTo(prophet, -8, -1, true))); }, '轉臉朝牆': () => { king.face('up'); play('breath'); }, '希西家就痛哭了': () => { weep(king, 12); play('flute'); } }, { endHold: 0.6 }); await close(0.9);
  const yard = await changeScene(() => { cedarPorch(SKY.dusk, { mood: 'hold' }); return { prophet: cast('以賽亞', 10.4, { z: -1, speed: 1.8 }), light: heaven(10.4, { rest: 0.3 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(4, 6, { '還沒有到中院': () => { yard.light.pulse(2.6); play('light'); yard.prophet.face('up'); }, '看見了你的眼淚': 'heart', '到第三日': 'chime', '十五年的壽數': () => { bg(tally('加增', 0, 15, '年', 2)); play('harp'); } }, { endHold: 0.6 }); await close(0.9);
  const king2 = await changeScene(() => { const king = sickroom(); return { king, prophet: cast('以賽亞', 10, { z: -1 }), cake: new Actor('figcake', 11.4, -0.5, { scale: 0.6 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(7, 7, { '無花果餅': () => { glint(11.4, 1.4, -0.4, '#ffe2a0', 20); play('pop'); }, '王便痊癒了': () => { king2.king.face('down'); sparkle(king2.king, '#ffe8b0', 40, 1.6); play('harp'); setMood('light'); } }, { endHold: 2.4 }); await close();
}

async function tenStepsBack() {
  openGround({ ...SKY.gold, place: 'salem' }, { mood: 'still', trees: [[-7, -5.6, 'olive'], [25, -5.8, 'olive']], town: 24 }); const size = P2() ? 0.62 : 0.9, at = P2() ? 12.3 : 12.6, steps = new Actor('sundial', at, -2.4, { scale: size }), left = at - 138 / 32 * size, unit = 12 / 16 * size, shadow = { k: 7 }; void steps; // 日影：一階一階蓋住，從最高的一階算起
  const shades = Array.from({ length: 10 }, (_, index) => { const tall = (8 + 6.4 * index) / 16 * size, shade = new T.Mesh(new T.PlaneGeometry(unit * 1.02, tall + 0.14 * size), new T.MeshBasicMaterial({ color: 0x141838, transparent: true, opacity: 0, depthWrite: false })); shade.position.set(left + (4 + 12 * index + 6) / 16 * size, 0.75 + tall / 2 + 0.04, -2.34); stage.add(shade); return shade; }); onUpdate(() => shades.forEach((shade, index) => { shade.material.opacity = 0.6 * Math.max(0, Math.min(1, shadow.k - (9 - index))); }));
  const king = cast('希西家', P2() ? 6.8 : 6.9, { z: -1 }), prophet = cast('以賽亞', P2() ? 8.2 : 8.4, { z: -0.9 }); await arrive(8.4, '走到亞哈斯的日晷旁邊');
  await tell(8, 10, { '有甚麼兆頭呢': () => { king.named(2.4); play('breath'); }, '向前進十度呢': () => { prophet.named(2.2); bg(tween(1.6, t => { shadow.k = 7 + t * 1; })); play('chime'); }, '往後退十度': () => { king.face('up'); play('heart'); } });
  await tell(11, 11, { '求告耶和華': () => { prophet.face('pray'); const light = heaven(12.6, { rest: 0.4 }); light.pulse(3); play('light'); bg(tween(1.4, t => { shadow.k = 8 + 2 * t; })); }, '往後退了十度': () => { bg((async () => { for (let i = 0; i < 10; i++) { const from = shadow.k; await tween(0.34, t => { shadow.k = from - t; }); play('chime'); } })()); bg(tally('退了', 0, 10, '度', 3.4)); bg(tweenEnv({ ...SKY.noon }, 4)); } }, { endHold: 4 }); await close();
}

async function everythingInHisTreasury() {
  cedarHall({ mood: 'city', throne: null }); [['goldshield', 6.4, -2.2, 0.8], ['gemchest', 8.4, -1.9, 0.8], ['spicejars', 14.4, -2, 0.8], ['goldvessel', 15.8, -2, 0.8], ['ingots', 13, -1.6, 0.7]].forEach(([name, x, z, scale]) => new Actor(name, x, z, { scale })); const king = cast('希西家', 9.8, { z: -1 }), guests = [cast('巴比倫的使者', 11.8, { z: -1, flip: true }), ...people([['envoy', 13.2, -1.2, 'plum']])]; guests[1].face('side', true); await arrive(10.4, '走進希西家的寶庫');
  await tell(12, 13, { '米羅達‧巴拉但': () => { guests[0].named(2.6); play('flute'); }, '送書信和禮物': 'chime', '都給他們看': () => { king.named(2.2); [6.4, 8.4, 13, 14.4, 15.8].forEach((x, index) => later(index * 0.3, () => { glint(x, 2.2, -1.6, '#ffe08a', 16); play('chime'); })); }, '沒有一樣不給': 'low' }, { endHold: 0.6 }); guests.forEach(person => bg(walkTo(person, 32, person.p.z))); const prophet = cast('以賽亞', 2, { z: -0.8, speed: 2 }); bg(walkTo(prophet, 7.8, -0.8));
  await tell(14, 15, { '這些人說甚麼': () => { prophet.named(2.4); king.face('side', true); play('breath'); }, '從遠方的巴比倫來': 'low', '他們都看見了': 'low' });
  await tell(16, 19, { '不留下一樣': () => { play('thunder'); bg(tweenEnv({ hemiI: 0.4, keyI: 0.34 }, 3)); }, '當太監的': 'flute', '太平和穩固': () => { king.face('glum'); play('chime'); } }, { endHold: 2.4 }); await close();
}

async function waterIntoTheCity() {
  // 挖在石頭裡的水道：水從一頭慢慢流到另一頭
  insideTheCave({ mouth: 24, mood: 'still', x1: 30 }); const diggers = people([['mason', 9, -1.2, 'ash'], ['mason', 12, -1.4, 'clay']]); diggers.forEach(person => person.face('dig')); const torch = fire(10.6, -3, 3, 0.4, 1); void torch; glow(10.6, 3.6, -1, () => 1, { c: '#ffb060', dist: 14, k: 18 }); const knock = { t: 0 }; onUpdate(dt => { knock.t += dt; if (knock.t > 1) { knock.t = 0; play('dig'); glint(diggers[0].p.x + 0.6, 1.4, -1, '#ffe0b0', 5); } }); await arrive(8.4, '走進挖在石頭裡的水道');
  await tell(20, 20, { '挖池、挖溝': 'dig', '引水入城': () => { play('bigsplash'); const water = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ color: 0x6cc4dc, transparent: true, opacity: 0.72 })); water.rotation.x = -Math.PI / 2; stage.add(water); const flow = { k: 0 }; bg(tween(5, t => { flow.k = t; }, t => t)); onUpdate(() => { water.scale.set(Math.max(0.01, 34 * flow.k), 3.4, 1); water.position.set(24 - 17 * flow.k, 0.8, 0.1); if (R() < 0.3) glint(24 - 34 * flow.k + R() * 2, 0.95, -0.2, '#e0fcff', 3); }); diggers.forEach(person => person.face('up')); play('harp'); } }, { endHold: 2.4 });
  await tell(21, 21, { '兒子瑪拿西': 'low' }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [faceToTheWall, tenStepsBack, everythingInHisTreasury, waterIntoTheCity];
