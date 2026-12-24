// 列王紀下第十二章：櫃蓋上鑽一個窟窿，修理耶和華的殿
import { Actor, G, R, S, bg, dustUp, enter, fade, fly, glint, later, look, onUpdate, people, play, setMood, tally, title, tweenEnv, until, wait } from './kit.js';
import { sky } from './stagecraft.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { reachEach } from './deeds.js';
import { openGround } from './kingdom.js';
import { templeCourt } from './temple.js';
import { army, clash, troopSize } from './battle.js';

const cracked = (sky, options) => { const court = templeCourt(sky, { stage: 4, centre: 12, pillars: true, mood: 'hold', ...options }); return court; };
async function whyNotRepaired() {
  cracked(SKY.dust, { centre: 14 }); [[8, -2.6, 1], [18.6, -2.8, 2]].forEach(([x, z, kind]) => new Actor('rubble:' + kind, x, z, { scale: 0.7 })); const king = cast('約阿施', 10.8, { z: -1 }), teacher = cast('耶何耶大', 12.6, { z: -1.2, flip: true }); await arrive(10.4, '走到破損的殿前');
  await tell(1, 3, { '約阿施登基': () => { king.named(2.6); play('horn'); }, '作王四十年': () => { bg(tally('作王', 0, 40, '年', 1.6)); }, '耶何耶大教訓他': () => { teacher.named(2.4); play('chime'); }, '邱壇還沒有廢去': 'low' });
  const priests = people([['priest', 8.6, -1.2, 'linen'], ['priestb', 7.4, -0.9, 'linen']]);
  await tell(4, 6, { '修理殿的一切破壞': () => { king.face('up'); play('thud'); dustUp(14, 4, 20); }, '二十三年': () => { bg(tally('約阿施王', 0, 23, '年', 1.6)); play('low'); } });
  await tell(7, 8, { '你們怎麼不修理': () => { king.face('side', true); play('drum'); priests.forEach(person => person.face('bow')); }, '不再收百姓': 'breath' }, { endHold: 2.2 }); await close();
}

async function aHoleInTheLid() {
  cracked(SKY.morning, { centre: 18, altar: null }); const chest = new Actor('offeringchest', 13.4, -1.1, { scale: 0.86 }), priest = cast('耶何耶大', 15.6, { z: -1.2, flip: true }), folk = people([['father', 9, -1.5, 'ochre'], ['mother', 11, -1.6, 'teal'], ['judge', 17.4, -1.4, 'wool']]); folk.forEach(person => person.face('side', person.p.x > 13)); let told = false, dropped = 0; enter(-1.6, 1.9, -5.6, 26, 3.7, 1.4); await title(S.part);
  const coins = [2.8, 4.6, 6.4, 8.2, 10].map((x, index) => new Actor('silver', x, index % 2 ? 0.8 : 0.2, { scale: 0.8, y: 1.1, sink: 0, edge: '#ffffff' })); onUpdate(() => coins.forEach((coin, index) => { if (!coin.gone) coin.p.y = 1.1 + Math.sin(G.time * 3 + index) * 0.08; }));
  bg(tell(9, 10, { '鑽了一個窟窿': () => { play('dig'); glint(13.4, 2.8, -0.8, '#ffe2a0', 24); priest.named(2.2); }, '投在櫃裡': 'chime', '數算包起來': 'scribble' }, { endHold: 1 }).then(() => { told = true; }));
  await reachEach(coins, '把銀子投進櫃子裡', coin => { coin.gone = true; play('pop'); bg(fly(coin, () => [13.4, 3, -1], 0.9, 1.8).then(() => { coin.remove(); dropped += 1; play('chime'); glint(13.4, 3, -0.8, '#ffffff', 14); })); }, 1.2); await until(() => told && dropped >= 5); look(11.6, [6.1, 10, 8.2], { turn: 'side', up: [3.5, 2.9] }); void chest; await wait(0.8); await close(0.9);
  const work = await changeScene(() => { cracked(SKY.noon, { centre: 11 }); const men = people([['cutter', 7.4, -1.6, 'moss'], ['mason', 9.2, -2, 'ash'], ['mason', 13.4, -1.8, 'clay'], ['cutter', 15, -1.5, 'ochre']]); men.forEach(person => person.face('smith')); new Actor('hallstone', 12, -1.1, { scale: 0.5 }); new Actor('logs', 6, -1, { scale: 0.6 }); return men; }, { dark: 0.1 }); standBy(10.4); const beat = { t: 0 }; onUpdate(dt => { beat.t += dt; if (beat.t > 1.1) { beat.t = 0; play('dig'); const man = work[Math.floor(R() * 4)]; glint(man.p.x + 0.5, 1.7, man.p.z, '#fff0c0', 5); } });
  await tell(11, 13, { '木匠和工人': 'dig', '鑿成的石頭': 'thud', '沒有用以做': 'low' });
  await tell(14, 16, { '修理耶和華的殿': () => { glint(11, 5, -4.6, '#fff4d0', 40); play('chime'); }, '他們辦事誠實': () => { const light = heaven(11, { rest: 0.4 }); light.pulse(2.4); play('harp'); } }, { endHold: 2.4 }); await close();
}

async function goldSentAway() {
  openGround({ ...SKY.ember, place: 'philistia' }, { mood: 'war', town: 5, trees: [[-7, -5.6, 'palm'], [24, -5.8, 'palm']] }); const king = cast('哈薛王', 11.6, { z: -1 }), troop = army('aram', troopSize(4, 8), 8, { spacing: 1, speed: 2 }); await arrive(10.4, '走到迦特城外');
  await tell(17, 17, { '哈薛上來攻打': () => { king.named(2.6); play('horn'); clash(6, { width: 5, power: 0.16 }); }, '攻打耶路撒冷': 'drum' }, { endHold: 0.6 }); await close(0.9);
  const court = await changeScene(() => { cracked(SKY.dusk, { centre: 18 }); setMood('grief'); const king = cast('約阿施', 12, { z: -1, face: 'glum' }), carriers = people([['servant', 8.4, -1.1, 'ash'], ['servant', 7, -0.9, 'clay'], ['servant', 5.6, -1.2, 'sky']], { sp: 1.6 }); carriers.forEach((person, index) => holding(person, ['ingots', 'goldvessel', 'gemchest'][index], { dx: 0.3, dy: 0.6, scale: 0.4 })); return { king, carriers }; }, { dark: 0.1 }); standBy(10.4);
  await tell(18, 18, { '分別為聖的物': () => { court.king.named(2.2); play('low'); }, '送給亞蘭王': () => { court.carriers.forEach(person => bg(walkTo(person, person.p.x - 18, person.p.z, true))); play('step'); }, '就不上耶路撒冷': 'chime' });
  await tell(19, 21, { '猶大列王記': 'scribble', '起來背叛': () => { bg(fade(0.94, 1.6)); play('low'); later(3, () => { court.king.a.mesh.visible = false; bg(tweenEnv({ ...SKY.night }, 0.1)); bg(fade(0, 2)); }); }, '兒子亞瑪謝': () => { const heir = cast('亞瑪謝', 11.6, { z: -1, face: 'glum' }); heir.named(2.6); play('horn'); } }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [whyNotRepaired, aHoleInTheLid, goldSentAway];
