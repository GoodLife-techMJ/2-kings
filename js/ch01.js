// 列王紀下第一章：以利亞坐在山頂上
import { Actor, P2, bg, fade, flash, people, play, tween, tweenEnv, vanish, wait } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { cast, heaven } from './actors.js';
import { standAt } from './town.js';
import { openGround, strike } from './kingdom.js';
import { ivoryHouse } from './temple.js';
import { army, quake, troopSize } from './battle.js';

async function throughTheLattice() {
  ivoryHouse({ throne: null, mood: 'hold', dim: true }); new Actor('bed', 12.4, -2, { scale: 1 }); const king = cast('北國的亞哈謝', 12.4, { z: -1.6, face: 'glum' }); standAt(king, 1.45); const runners = people([['messenger', 9.6, -1, 'clay'], ['messenger', 8.4, -1.3, 'ash']], { sp: 2.6 }); await arrive(10.4, '走進撒馬利亞的宮');
  await tell(1, 2, { '摩押背叛以色列': 'drum', '掉下來': () => { play('crash'); king.named(2.6); }, '你們去問以革倫': () => { runners.forEach(person => bg(walkTo(person, -12, person.p.z, true))); play('step'); } }, { endHold: 0.6 }); await close(0.9);
  const road = await changeScene(() => { openGround({ ...SKY.dusk, place: 'shephelah' }, { mood: 'hold', path: 0.8, trees: [[-7, -5.6, 'olive'], [24, -5.8, 'olive']] }); return { prophet: cast('以利亞', 13, { z: -1, face: 'pray' }), light: heaven(13, { rest: 0.3 }), runners: people([['messenger', 1, -0.9, 'clay'], ['messenger', -0.4, -1.2, 'ash']], { sp: 2.2 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(3, 4, { '以利亞說': () => { road.prophet.named(2.6); road.light.pulse(2.4); play('light'); }, '去迎著': () => { road.prophet.face('side', true); road.runners.forEach((person, index) => bg(walkTo(person, 10.8 - index * 1.2, person.p.z))); play('step'); }, '你必不下你所上的床': () => { play('thunder'); road.runners.forEach(person => person.face('glum')); }, '以利亞就去了': () => { bg(walkTo(road.prophet, 30, -1)); } }, { endHold: 0.6 }); await close(0.9);
  const room = await changeScene(() => { ivoryHouse({ throne: null, mood: 'hold', dim: true }); new Actor('bed', 12.4, -2, { scale: 1 }); const king = cast('北國的亞哈謝', 12.4, { z: -1.6, face: 'side', flip: true }); standAt(king, 1.45); return { king, runners: people([['messenger', 9.6, -1, 'clay'], ['messenger', 8.4, -1.3, 'ash']]) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(5, 8, { '你們為甚麼回來': 'breath', '迎著我們來': 'low', '身穿毛衣，腰束皮帶': () => { glimpse('human:elijah:down:camelhair', 10.4, pictureHeight(), { size: 2.6, seconds: 5 }); play('drum'); }, '這必是提斯比人以利亞': () => { room.king.face('glum'); play('heart'); } }, { endHold: 2 }); await close();
}

async function onTheHilltop() {
  openGround({ ...SKY.storm, place: 'ridge' }, { mood: 'hold', hill: 1.6, trees: [] }); const mound = new Actor('hillrock', 13.4, -2.4, { scale: 1.1 }), prophet = cast('以利亞', 13.4, { z: -2.2, face: 'sit' }); standAt(prophet, 0.75 + mound.h - 0.3); const troop = (x, options = {}) => { const captain = cast('五十夫長', x + 1.6, { z: -0.8, speed: 2.2 }), men = army('israel', troopSize(3, 6), x - (P2() ? 1.4 : 4), { spacing: 1, speed: 2.2, ...options }); return { captain, men, all: [captain, ...men] }; }; const first = troop(-3); await arrive(8.4, '走到山腳下');
  const climb = group => { group.all.forEach(person => bg(walkTo(person, person.p.x + 11, person.p.z))); play('step'); }, fall = async group => { play('thunder'); bg(strike(10, 0.7)); bg(tween(1, t => { flash.white = 0.95 * (1 - t); })); bg(fade(0.92, 0.5)); quake(0.3, 1.4); await wait(1); group.all.forEach(person => { person.weapon?.remove?.(); vanish(person); }); await wait(0.8); bg(fade(0, 2)); };
  let second = null; await tell(9, 10, { '帶領五十人去見': () => { climb(first); }, '以利亞正坐在山頂上': () => prophet.named(2.6), '王吩咐你下來': 'horn', '燒滅五十夫長和他那五十人': () => bg(fall(first)) }, { endHold: 1.8 });
  await tell(11, 12, { '第二次差遣': () => { second = troop(-3); climb(second); }, '快快下來': 'horn', '燒滅五十夫長和他那五十人': () => bg(fall(second)) }, { endHold: 1.8 });
  const third = troop(-3); await tell(13, 14, { '第三次差遣': () => { climb(third); }, '雙膝跪在以利亞面前': () => { third.all.forEach(person => person.face('bow')); play('heart'); }, '看為寶貴': () => { const light = heaven(9, { rest: 0.4 }); light.pulse(2.2); play('flute'); } }, { endHold: 2.4 }); await close();
}

async function downToTheKing() {
  openGround({ ...SKY.gold, place: 'ridge' }, { mood: 'still', hill: 1.6, trees: [] }); new Actor('hillrock', 14.4, -2.8, { scale: 1 }); const prophet = cast('以利亞', 11.6, { z: -1, speed: 1.8 }), captain = cast('五十夫長', 9.4, { z: -0.9, speed: 1.8 }), light = heaven(11.6, { rest: 0.4 }); await arrive(10.4, '走到以利亞身邊');
  await tell(15, 15, { '不要怕他': () => { light.pulse(2.6); play('light'); prophet.named(2.4); }, '同著他下去見王': () => { bg(walkTo(captain, -12, -0.9, true)); bg(walkTo(prophet, -10, -1, true)); play('step'); } }, { endHold: 0.8 }); await close(0.9);
  const room = await changeScene(() => { ivoryHouse({ throne: null, mood: 'grief', dim: true }); new Actor('bed', 12.4, -2, { scale: 1 }); const king = cast('北國的亞哈謝', 12.4, { z: -1.6, face: 'glum' }); standAt(king, 1.45); return { king, prophet: cast('以利亞', 9.4, { z: -1 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(16, 18, { '可以求問嗎': 'drum', '必定要死': () => { play('thunder'); }, '亞哈謝果然死了': () => { room.king.face('glum'); bg(tweenEnv({ hemiI: 0.36, keyI: 0.3 }, 3)); play('flute'); }, '他兄弟約蘭': 'horn', '以色列諸王記': 'scribble' }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [throughTheLattice, onTheHilltop, downToTheKing];
