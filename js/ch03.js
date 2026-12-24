// 列王紀下第三章：沒有風沒有雨，山谷卻滿了水
import { Actor, Beast, P2, bg, dustUp, enter, fade, glint, later, look, people, play, setMood, splash, tally, tween, tweenEnv, until } from './kit.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { pastureLand } from './land.js';
import { reachEach } from './deeds.js';
import { openGround, saulsCamp } from './kingdom.js';
import { harpNotes } from './elah.js';
import { riverside } from './citadel.js';
import { ivoryHouse } from './temple.js';
import { advance, army, clash, retreat, troopSize } from './battle.js';

async function sevenDaysMarch() {
  ivoryHouse({ throne: 12.6, mood: 'hold' }); const king = cast('以色列王約蘭', 12.6, { z: -2, face: 'sit' }), pillar = new Actor('monument', 8, -2.6, { scale: 0.8 }), men = people([['servant', 6.8, -1.6, 'ash']]); void men; await arrive(10.4, '走進約蘭的宮');
  await tell(1, 3, { '兒子約蘭在撒馬利亞': () => { king.named(2.6); play('horn'); }, '巴力的柱像': () => { play('crash'); bg(tween(1, t => { pillar.mesh.rotation.z = -t * 1.4; pillar.p.y = 0.75 - t * 0.2; })); dustUp(8, 2, 20); }, '總不離開': 'low' }, { endHold: 0.6 }); await close(0.9);
  const moab = await changeScene(() => { pastureLand({ ...SKY.gold, place: 'moabhighland' }, { sheep: P2() ? 8 : 14, centre: 10, mood: 'land' }); return cast('米沙', 11, { z: -0.9 }); }, { dark: 0.1 }); standBy(10.4);
  await tell(4, 6, { '摩押王米沙': () => { moab.named(2.6); play('sheep'); }, '十萬羊羔': () => { bg(tally('羊羔', 0, 100000, '隻', 1.6)); }, '背叛以色列王': () => { moab.face('side', true); play('drum'); }, '數點以色列眾人': 'step' }, { endHold: 0.6 }); await close(0.9);
  const desert = await changeScene(() => { openGround({ ...SKY.scorch, place: 'arabia' }, { mood: 'hold', trees: [], grass: 40, width: 130 }); const kings = [cast('以色列王約蘭', 11.4, { z: -1, speed: 1.2 }), cast('約沙法', 9.8, { z: -0.8, speed: 1.2 }), cast('以東王', 8.2, { z: -1.1, speed: 1.2 })], troop = army('israel', troopSize(3, 6), P2() ? 4.8 : 1.6, { spacing: 1, speed: 1.2 }), beast = new Beast('donkey', 13.6, -1.6, { sp: 1 }); void beast; return { kings, troop }; }, { dark: 0.1 }); standBy(10.4);
  await tell(7, 9, { '你我不分彼此': () => { desert.kings[1].named(2.2); play('chime'); }, '以東曠野的路': () => { desert.kings[2].named(2.2); play('step'); }, '七日的路程': () => { bg(tally('繞行', 0, 7, '日', 1.6)); play('wind'); }, '沒有水喝': () => { desert.troop.forEach(person => person.face('glum')); play('low'); } });
  await tell(10, 12, { '哀哉': () => { desert.kings[0].named(2); desert.kings[0].face('glum'); play('heart'); }, '求問耶和華': () => { desert.kings[1].face('side'); play('breath'); }, '倒水在以利亞手上': 'splash', '都下去見他': 'step' }, { endHold: 2.2 }); await close();
}

async function digDitches() {
  saulsCamp({ ...SKY.dusk, place: 'arabia' }, { place: 'arabia', tents: 3 }); setMood('hold'); const prophet = cast('以利沙', 12, { z: -1, garb: 'camelhair', flip: true }), kings = [cast('以色列王約蘭', 9.4, { z: -1 }), cast('約沙法', 8, { z: -0.8 }), cast('以東王', 6.6, { z: -1.1 })]; await arrive(10.4, '走到以利沙的帳棚前');
  await tell(13, 14, { '我與你何干': () => { prophet.named(2.4); play('drum'); }, '不要這樣說': () => kings[0].face('bow'), '約沙法的情面': () => { kings[1].named(2.2); play('chime'); } });
  const player = cast('彈琴的', 13.8, { z: -1, face: 'harp' }), light = heaven(12, { rest: 0.3 });
  await tell(15, 15, { '彈琴的時候': () => { player.named(2); play('harp'); harpNotes(player); later(2, () => play('harp')); }, '降在以利沙身上': () => { light.pulse(3); prophet.face('up'); play('light'); } }, { endHold: 0.8 }); await close(0.9);
  await changeScene(() => { openGround({ ...SKY.night, place: 'arabia' }, { mood: 'still', trees: [], grass: 30, hill: 1.4 }); return null; }, { dark: 0.1 }); const diggers = people([['father', 13.4, -2.2, 'clay'], ['youth', 15.8, -2.4, 'moss']]); diggers.forEach(person => person.face('dig')); let told = false, dug = 0; enter(-1.6, 1.9, -5.6, 24, 3.7, 1.4);
  const spots = [3.4, 6.2, 9, 11.8].map((x, index) => new Actor('spade', x, index % 2 ? 0.7 : 0.2, { scale: 0.7, edge: '#ffe2a0' })), trenches = [];
  bg(tell(16, 19, { '滿處挖溝': 'dig', '不見風，不見雨': 'wind', '這谷必滿了水': 'splash', '這還算為小事': 'light' }, { endHold: 1 }).then(() => { told = true; }));
  await reachEach(spots, '在谷中挖溝', spade => { play('dig'); const x = spade.p.x; bg(tween(0.8, t => { spade.p.y = 0.75 + Math.abs(Math.sin(t * Math.PI * 3)) * 0.5; }).then(() => { spade.remove(); dustUp(x, 2, 16); const ditch = new Actor('trench:dry', x, -1.4, { scale: 0.56, birth: 0.001, shadow: false }); trenches.push(ditch); bg(tween(0.7, t => { ditch.u.uBirth.value = Math.max(0.001, t); })); dug += 1; play('thud'); })); }, 1.3); await until(() => told && dug >= 4); look(8, [6.1, 10, 8.2], { turn: 'side', up: [3.5, 2.9] });
  await tell(20, 20, { '次日早晨': () => { bg(tweenEnv({ ...SKY.dawn }, 3)); play('chime'); }, '有水從以東而來': () => { play('bigsplash'); trenches.forEach((ditch, index) => later(index * 0.5, () => { ditch.setArt('trench:full'); splash(ditch.p.x, -1, 8, 0.9); glint(ditch.p.x, 1.2, -1, '#c8f0ff', 16); play('splash'); })); }, '滿了水': 'harp' }, { endHold: 2.4 }); await close();
}

async function redAsBlood() {
  riverside({ ...SKY.ember, deep: '#7c2018', shallow: '#e07850' }, { mood: 'war', wide: 9, near: 1.7, place: 'moabhills', reeds: 0, grass: 100 }); const troop = army('moab', troopSize(5, 9), P2() ? 7 : 5.6, { spacing: 1, speed: 3.2 }); await arrive(8.4, '走到摩押的邊界', { pitch: 16, up: [4.2, 3.4], lane: 1.4 });
  await tell(21, 23, { '站在邊界上': 'drum', '對面水紅如血': () => { play('low'); troop.forEach(person => person.face('up')); for (let i = 0; i < 8; i++) glint(4 + i * 1.6, 0.8, -4, '#ff8c60', 8); }, '這是血啊': 'horn', '搶奪財物': () => { troop.forEach(person => person.face('side')); advance(troop, 20); play('step'); } }, { endHold: 0.6 }); await close(0.9);
  const field = await changeScene(() => { openGround({ ...SKY.dust, place: 'moabhighland' }, { mood: 'war', width: 130 }); return { ours: army('israel', troopSize(5, 9), 2, { spacing: 1, speed: 3.4 }), theirs: army('moab', troopSize(5, 9), 14, { spacing: 1, speed: 4, faceLeft: true }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(24, 25, { '起來攻打他們': () => { advance(field.ours, 6); clash(11, { width: 7, power: 0.2 }); }, '逃跑': () => { retreat(field.theirs, 28, { speed: 5 }); }, '填滿一切美田': 'thud', '甩石的兵': 'crash' }, { endHold: 0.4 });
  await tell(26, 27, { '七百拿刀的兵': 'drum', '接續他作王的長子': () => { bg(fade(1, 1.8)); play('low'); }, '各回本國去了': () => { bg(fade(0, 2)); retreat(field.ours, 26, { speed: 2 }); setMood('grief'); play('step'); } }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [sevenDaysMarch, digDitches, redAsBlood];
