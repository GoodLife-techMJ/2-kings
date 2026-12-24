// 列王紀下第七章：四個長大痲瘋的人，丟滿一路的衣服
import { Actor, Beast, P2, bg, enter, fade, fire, glint, later, look, people, play, setMood, tween, until, wait } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell, walkAndListen } from './narrate.js';
import { pictureHeight, pictureRow } from './visions.js';
import { callOut, cast, heaven } from './actors.js';
import { cityGate, home } from './town.js';
import { reachEach } from './deeds.js';
import { crowdOf, openGround, saulsCamp } from './kingdom.js';
import { ivoryHouse } from './temple.js';
import { quake } from './battle.js';

async function windowsOfHeaven() {
  home({ ...SKY.night }, { centre: 9.4, family: false, table: true, day: false }); setMood('hold'); const prophet = cast('以利沙', 9.8, { z: -1, garb: 'camelhair' }), king = cast('以色列王約蘭', 12, { z: -1, garb: 'sack', flip: true }), captain = cast('軍長', 13.4, { z: -1.2, flip: true }); void king; await arrive(10.4, '走進以利沙的家');
  await tell(1, 2, { '你們要聽': () => { prophet.named(2.4); play('horn'); }, '一細亞細麵': () => { const row = pictureRow(['flourjar', 'sheaf'], 10.4, pictureHeight() + 0.2, { size: 1.8 }); row.show(); play('chime'); later(5, () => row.hide()); }, '開了窗戶': () => { captain.named(2.2); play('low'); }, '卻不得吃': 'drum' }, { endHold: 2.4 }); await close();
}

async function whySitHereUntilWeDie() {
  cityGate({ ...SKY.dusk, place: 'ephraimhills' }, { centre: 5, elders: 0, extras: false }); setMood('grief'); const four = [8.4, 9.6, 10.8, 12].map((x, index) => cast('長大痲瘋的', x, { z: -0.9 - index % 2 * 0.4, face: 'sit', garb: ['dim', 'ash', 'wool', 'sack'][index], speed: 1.5 })); await arrive(8.4, '走到城門口的四個人身邊');
  await tell(3, 4, { '坐在這裡等死': () => { callOut(four[1], '四個長大痲瘋的人', 3); play('flute'); }, '投降亞蘭人': () => { four.forEach(person => person.face('side')); play('breath'); }, '就死了吧': 'heart' }, { endHold: 0.4 }); four.forEach(person => bg(walkTo(person, person.p.x + 18, person.p.z))); await wait(1); await close(0.9);
  // 亞蘭人的營：帳棚都照舊，一個人也沒有
  await changeScene(() => { saulsCamp({ ...SKY.dusk, place: 'ridge' }, { place: 'ridge', tents: 5 }); setMood('still'); [[2.4, -1.8], [13.6, -1.8]].forEach(([x, z]) => new Beast('horse', x, z)); new Beast('donkey', 17, -2); fire(9, -1.2, 0.8, 0.5, 1); return null; }, { dark: 0.1 }); const friends = [0, 1.2, 2.4, 3.4].map((dx, index) => cast('長大痲瘋的', -4 - dx, { z: -1 - index % 2 * 0.4, garb: ['dim', 'ash', 'wool', 'sack'][index], speed: 2 })); let told = false, taken = 0; enter(-1.6, 1.9, -5.6, 24, 3.7, 1.4); friends.forEach((person, index) => bg(walkTo(person, [7, 10.6, 12, 15][index], person.p.z)));
  const goods = [['meal', 3.4, 0.2, 0.6], ['garment:2', 5.6, 0.7, 0.8], ['ingots', 7.8, 0.2, 0.66], ['garment:3', 10, 0.7, 0.8], ['jewelbag', 12.2, 0.2, 0.66]].map(([name, x, z, scale]) => new Actor(name, x, z, { scale, edge: '#ffe2a0' }));
  bg(tell(5, 9, { '不見一人在那裡': 'wind', '車馬的聲音': () => { play('rumble'); quake(0.12, 2); }, '只顧逃命': 'step', '吃了喝了': () => { friends.forEach(person => person.face('down')); play('chime'); }, '我們所做的不好': () => { friends.forEach(person => person.face('side', true)); play('heart'); }, '有好信息的日子': () => { play('horn'); const light = heaven(10, { rest: 0.4 }); light.pulse(2.4); } }, { endHold: 1 }).then(() => { told = true; }));
  await reachEach(goods, '看看營裡留下的東西', item => { taken += 1; play('pop'); glint(item.p.x, 1.6, item.p.z, '#ffe08a', 20); const base = item.p.y; bg(tween(0.6, t => { item.p.y = base + Math.sin(t * Math.PI) * 0.7; })); }, 1.3); await until(() => told && taken >= 5); look(10, [6.1, 10, 8.2], { turn: 'side', up: [3.5, 2.9] }); await wait(0.6); await close(0.9);
  const gate = await changeScene(() => { cityGate({ ...SKY.night, place: 'ephraimhills' }, { centre: 14, elders: 0, extras: false }); setMood('hold'); return { watch: people([['soldier', 12.6, -1, 'ash'], ['soldier', 15.4, -1.1, 'iron']]), four: [6, 7.2, 8.4, 9.6].map((x, index) => cast('長大痲瘋的', x, { z: -0.9 - index % 2 * 0.3, garb: ['dim', 'ash', 'wool', 'sack'][index] })) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(10, 11, { '叫守城門的': () => { gate.watch.forEach(person => person.face('side', true)); play('horn'); }, '只有拴著的馬': 'chime', '與王家報信': () => { bg(walkTo(gate.watch[1], 30, -1.1)); play('step'); } }, { endHold: 2.2 }); await close();
}

async function theRoadOfThrownThings() {
  ivoryHouse({ throne: null, mood: 'hold', dim: true }); const king = cast('以色列王約蘭', 12, { z: -1, garb: 'sack', flip: true }), men = people([['servant', 9.4, -1, 'ash'], ['scribe', 8.2, -1.3, 'sky']]); await arrive(10.4, '走進撒馬利亞的宮');
  await tell(12, 14, { '王夜間起來': () => king.named(2.2), '埋伏在田野': 'low', '五匹馬': () => { men[0].face('side'); play('breath'); }, '你們去窺探': 'step' }, { endHold: 0.6 }); await close(0.9);
  const { cart, horse } = await changeScene(() => { openGround({ ...SKY.dawn, place: 'jordan' }, { mood: 'light', width: 150, path: 0.9, trees: [[-8, -5.6, 'willow'], [18, -5.8, 'palm'], [40, -5.6, 'willow']] }); for (let i = 0; i < 22; i++) new Actor(['garment:1', 'garment:2', 'bronzehelm', 'garment:3', 'spear', 'jewelbag', 'garment:0', 'bigshield'][i % 8], 1 + i * 1.5, -0.6 - (i * 7 % 5) * 0.5, { scale: i % 8 === 4 ? 0.5 : 0.56 }); const cart = new Actor('chariot', 2, -2.4, { scale: 0.86 }), horse = new Beast('horse', 4.4, -2.4, { sp: 3.4 }); return { cart, horse }; }, { dark: 0.1 }); enter(-3.6, 1.9, -7.6, 60, 3.7, 1.4); later(1, () => { bg(horse.go(40)); bg(tween(10.4, t => { cart.p.x = 2 + 35.6 * t; }, t => t)); play('rumble'); });
  await walkAndListen([[9.6, '順著丟滿東西的路走', 15, 15, { '滿道上都是': () => { play('wind'); for (let i = 0; i < 6; i++) glint(6 + i * 1.6, 1, -0.8, '#ffe2a0', 6); }, '回來報告王': 'horn' }]]); await close(0.9);
  const market = await changeScene(() => { cityGate({ ...SKY.noon, place: 'ephraimhills' }, { centre: 15, elders: 0, extras: false }); setMood('light'); const folk = crowdOf(P2() ? 5 : 9, -6, { spacing: 1, z: -1.2, speed: 3 }), captain = cast('軍長', 13.4, { z: -1, face: 'down' }); [['flourjar', 6], ['sheaf', 7.6], ['flourjar', 9]].forEach(([name, x]) => new Actor(name, x, 0.2, { scale: 0.62 })); return { folk, captain }; }, { dark: 0.1 }); standBy(10.4);
  await tell(16, 17, { '眾人就出去': () => { market.folk.forEach((person, index) => bg(walkTo(person, 12 - index * 0.9, person.p.z))); play('rumble'); }, '正如耶和華所說': 'harp', '彈壓': () => { market.captain.named(2.2); }, '將他踐踏': () => { bg(fade(0.94, 1)); play('low'); later(2, () => { market.captain.a.mesh.visible = false; bg(fade(0, 1.6)); }); } });
  await tell(18, 20, { '神人曾對王說': 'breath', '開了窗戶': 'wind', '果然應驗': 'drum' }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [windowsOfHeaven, whySitHereUntilWeDie, theRoadOfThrownThings];
