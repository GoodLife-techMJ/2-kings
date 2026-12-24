// 列王紀下第二十一章：瑪拿西重建邱壇，準繩和線鉈
import { Actor, G, P2, T, bg, fade, fire, later, onUpdate, people, play, setMood, stage, tally, tween, tweenEnv } from './kit.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { cast, heaven } from './actors.js';
import { cheer, crowdOf, openGround } from './kingdom.js';
import { cedarHall, cedarPorch } from './citadel.js';
import { goldenHall, templeCourt } from './temple.js';
import { quake, smokeColumn } from './battle.js';

async function altarsInTheCourts() {
  templeCourt(SKY.ash, { stage: 4, centre: 16, pillars: true, mood: 'grief' }); const altars = [6.4, 10.6].map(x => { new Actor('baalaltar', x, -2.6, { scale: 0.8 }); smokeColumn(x, -2.8, { y: 3, strength: 1.2, colour: '#4c4450' }); return fire(x, -2.5, 2.2, 0.6, 1); }), king = cast('瑪拿西', 8.6, { z: -1 }), men = people([['baalprophet', 5, -1.1, 'crimson'], ['priest', 12.6, -1.2, 'plum']]); void altars; men.forEach(person => person.face('bow')); await arrive(10.4, '走到殿的院子裡');
  await tell(1, 3, { '瑪拿西登基': () => { king.named(2.6); play('horn'); }, '五十五年': () => { bg(tally('作王', 0, 55, '年', 1.8)); }, '所毀壞的邱壇': 'low', '天上的萬象': () => { bg(tweenEnv({ ...SKY.night }, 3)); play('star'); } });
  await tell(4, 6, { '必立我的名': 'harp', '殿的兩院中': 'low', '使他的兒子經火': () => { bg(fade(0.94, 1.4)); play('low'); later(3, () => bg(fade(0, 2))); }, '交鬼的': 'wind' }, { endHold: 0.6 }); await close(0.9);
  const hall = await changeScene(() => { goldenHall({ centre: 10.4, door: 'shut', furnished: false, light: 0.6, lamps: P2() ? [7.6, 13.2] : [4.6, 16.2] }); setMood('grief'); new Actor('asherah', 12.4, -2.4, { scale: 0.9 }); return cast('瑪拿西', 9.4, { z: -1, face: 'bow' }); }, { dark: 0.1 }); standBy(10.4); void hall;
  await tell(7, 9, { '雕刻的亞舍拉像': 'low', '直到永遠': () => { const light = heaven(10.4, { rest: 0.2 }); light.pulse(2.2); play('harp'); }, '他們卻不聽從': 'low' }, { endHold: 2.4 }); await close();
}

async function lineAndPlummet() {
  openGround({ ...SKY.storm, place: 'salem' }, { mood: 'grief', town: 11, trees: [[-7, -5.6, 'olive'], [25, -5.8, 'olive']] }); const seers = [cast('以賽亞', 8.4, { z: -1, garb: 'dim' }), ...people([['prophetb', 7, -1.2, 'wool']])]; void seers; const line = new T.Mesh(new T.PlaneGeometry(0.05, 7), new T.MeshBasicMaterial({ color: 0xffe2a0 })), bob = new Actor('smoothstone', 11.6, -3, { y: 3, scale: 0.6, sink: 0, shadow: false }); stage.add(line); const swing = { k: 0 }; onUpdate(() => { const angle = Math.sin(G.time * 1.2) * 0.12 * (1 - swing.k * 0.9); line.position.set(11.6 + Math.sin(angle) * 3.5, 6.6 - Math.cos(angle) * 0.1, -3.02); line.rotation.z = angle; bob.p.x = 11.6 + Math.sin(angle) * 7; bob.p.y = 2.9; line.visible = bob.mesh.visible = swing.k > 0.02; }); await arrive(10.4, '走到先知們身邊');
  await tell(10, 12, { '眾先知說': () => { play('drum'); }, '先前亞摩利人': 'low', '無不耳鳴': () => { quake(0.3, 1.6); play('thunder'); } });
  await tell(13, 15, { '準繩': () => { bg(tween(4, t => { swing.k = 0.03 + t * 0.97; })); play('chime'); }, '線鉈': 'thud', '如人擦盤': () => { glimpse('basin', 10.4, pictureHeight(), { size: 1.8, seconds: 5 }); play('scribble'); }, '擄掠之物': 'low' });
  await tell(16, 18, { '無辜人的血': () => { bg(fade(0.6, 2)); play('low'); }, '猶大列王記': 'scribble', '葬在自己宮院': () => { bg(fade(0, 2)); play('flute'); } }, { endHold: 2.4 }); await close();
}

async function amonAndHisSon() {
  cedarHall({ dim: true, mood: 'grief' }); const king = cast('亞們', 12.4, { z: -2.1, face: 'sit' }), men = people([['officer', 9.4, -1, 'dim'], ['officer', 8.2, -1.3, 'ash']]); await arrive(10.4, '走進亞們的宮');
  await tell(19, 22, { '亞們登基': () => { king.named(2.6); play('horn'); }, '作王二年': () => { bg(tally('作王', 0, 2, '年', 1)); }, '敬奉的偶像': 'low', '離棄耶和華': 'thunder' });
  await tell(23, 23, { '在宮裡殺了他': () => { bg(fade(1, 1.4)); play('low'); later(2, () => { king.a.mesh.visible = false; men.forEach(person => { person.a.mesh.visible = false; }); }); } }, { endHold: 1.4 }); await close(0.5);
  const hall = await changeScene(() => { cedarPorch(SKY.dawn, { mood: 'light', throne: 12 }); const boy = cast('小約西亞', 12, { z: -1.3, scale: 0.78, face: 'sit' }); return { boy, folk: crowdOf(P2() ? 4 : 7, P2() ? 5.4 : 3, { spacing: 1.05, z: -1.1 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(24, 26, { '兒子約西亞': () => { hall.boy.named(2.6); cheer(hall.folk, 11, { flowers: 40 }); play('horn'); }, '葬在烏撒的園內': 'flute' }, { endHold: 3.2 }); await close(1.6);
}

export const SCENES = [altarsInTheCourts, lineAndPlummet, amonAndHisSon];
