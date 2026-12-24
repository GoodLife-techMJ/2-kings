// 列王紀下第十六章：亞哈斯求亞述王，照大馬士革的樣子築壇
import { Actor, bg, dustUp, fade, fire, glint, later, people, play, tally, tween, tweenEnv } from './kit.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { cast, holding } from './actors.js';
import { openGround } from './kingdom.js';
import { templeCourt } from './temple.js';
import { army, clash, quake, smokeColumn, troopSize } from './battle.js';
import { stoneHall } from './palace.js';

async function onEveryHill() {
  openGround({ ...SKY.ash, place: 'judea' }, { mood: 'grief', hill: 1.8, trees: [[-7, -5.6, 'oak'], [15.4, -4.6, 'oak'], [26, -5.8, 'oak']] }); [[8, 0.9], [12.4, 1]].forEach(([x, scale]) => { new Actor('baalaltar', x, -2.6, { scale }); smokeColumn(x, -2.8, { y: 3, strength: 1, colour: '#5c5058' }); fire(x, -2.5, 2.4, 0.6, 1); }); const king = cast('亞哈斯', 10.4, { z: -1 }); await arrive(10.4, '走到猶大的山岡上');
  await tell(1, 4, { '兒子亞哈斯登基': () => { king.named(2.6); play('horn'); }, '十六年': () => { bg(tally('作王', 0, 16, '年', 1.4)); }, '使他的兒子經火': () => { bg(fade(0.94, 1.4)); play('low'); later(3, () => bg(fade(0, 2))); }, '各青翠樹下': 'low' }, { endHold: 0.6 }); await close(0.9);
  await changeScene(() => { openGround({ ...SKY.dusk, place: 'salem' }, { mood: 'war', town: 5 }); army('aram', troopSize(4, 8), 11, { spacing: 1, faceLeft: true }); return null; }, { dark: 0.1 }); standBy(10.4);
  await tell(5, 6, { '圍困亞哈斯': () => { play('drum'); clash(8, { width: 6, power: 0.16 }); }, '卻不能勝他': 'chime', '收回以拉他': 'step' }, { endHold: 2.2 }); await close();
}

async function iAmYourServant() {
  stoneHall({}, { mood: 'war', lamp: 13 }); new Actor('throne', 13, -3, { scale: 0.96 }); const king = cast('亞述王', 13, { z: -2, face: 'sit' }), envoys = people([['scribe', 9.8, -1, 'sky'], ['servant', 8.6, -1.3, 'ash'], ['servant', 7.4, -1, 'clay']]), guards = people([['assyrian', 15.4, -1.4, 'iron']]); holding(envoys[1], 'ingots', { dx: 0.3, dy: 0.6, scale: 0.42 }); holding(envoys[2], 'goldvessel', { dx: 0.3, dy: 0.6, scale: 0.42 }); void guards; await arrive(10.4, '走進亞述王的宮');
  await tell(7, 8, { '我是你的僕人': () => { envoys.forEach(person => person.face('bow')); king.named(2.4); play('low'); }, '求你來救我': 'heart', '為禮物': () => { glint(8, 1.8, -0.8, '#ffe08a', 24); play('chime'); } }, { endHold: 0.4 });
  await tell(9, 9, { '應允了他': 'drum', '攻打大馬士革': () => { quake(0.24, 2); play('horn'); bg(fade(0.6, 1.4)); }, '擄到吉珥': 'flute' }, { endHold: 2.4 }); await close();
}

async function aPatternFromDamascus() {
  openGround({ ...SKY.gold, place: 'aram' }, { mood: 'hold', town: 20, trees: [[-7, -5.6, 'cypress'], [24, -5.8, 'cypress']] }); new Actor('damascusaltar', 12.4, -2.4, { scale: 0.96 }); const king = cast('亞哈斯', 9.8, { z: -1 }), clerk = people([['scribe', 8.4, -1.2, 'sky']])[0]; await arrive(10.4, '走到大馬士革的壇前');
  await tell(10, 11, { '看見一座壇': () => { king.named(2.4); king.face('up'); glint(12.4, 3, -2, '#a0d0ff', 30); play('light'); }, '畫了圖樣': () => { clerk.face('down'); play('scribble'); }, '祭司烏利亞照著': () => { glimpse('human:urijah:down:linen', 10.4, pictureHeight(), { size: 2.4, seconds: 4 }); play('dig'); } }, { endHold: 0.6 }); await close(0.9);
  const court = await changeScene(() => { const made = templeCourt(SKY.dusk, { stage: 4, centre: 20, pillars: true, mood: 'grief' }); const old = new Actor('bronzealtar', 9.4, -2.4, { scale: 0.56 }), fresh = new Actor('damascusaltar', 13.6, -2.2, { scale: 0.86 }); fire(13.6, -2, 4, 0.9, 1); smokeColumn(13.6, -2.4, { y: 5, strength: 1, colour: '#786c6c' }); return { ...made, old, fresh, king: cast('亞哈斯', 11.6, { z: -0.9 }), priest: cast('烏利亞', 7, { z: -1 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(12, 14, { '在壇上獻祭': 'crackle', '將耶和華面前的銅壇': () => { play('rumble'); bg(tween(4, t => { court.old.p.x = 9.4 - 4.4 * t; court.old.p.z = -2.4 - 1.4 * t; }, t => t)); } });
  await tell(15, 16, { '都要燒在大壇上': () => { court.king.named(2.2); play('low'); }, '烏利亞就照著': () => { court.priest.named(2.2); court.priest.face('bow'); } }, { endHold: 0.6 }); await close(0.9);
  const yard = await changeScene(() => { templeCourt(SKY.ash, { stage: 4, centre: 22, pillars: true, mood: 'grief' }); const sea = new Actor('bronzesea', 11.4, -2.4, { scale: 0.6 }), stands = [5.6, 16.6].map(x => new Actor('laverstand', x, -2.4, { scale: 0.6 })); return { sea, stands, men: people([['servant', 8.4, -1.2, 'ash'], ['servant', 14.4, -1.2, 'clay']]) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(17, 18, { '打掉盆座': 'clang', '從馱海的銅牛上搬下來': () => { quake(0.3, 1.6); play('crash'); bg(tween(1.4, t => { yard.sea.p.y = 0.75 - 0.9 * t; })); dustUp(11.4, 5, 40); }, '挪移': 'rumble' });
  await tell(19, 20, { '猶大列王記': 'scribble', '兒子希西家': () => { bg(tweenEnv({ ...SKY.dawn }, 4)); play('harp'); } }, { endHold: 3.2 }); await close(1.6);
}

export const SCENES = [onEveryHill, iAmYourServant, aPatternFromDamascus];
