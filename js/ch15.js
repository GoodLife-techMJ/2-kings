// 列王紀下第十五章：一個王接一個王，亞述的腳步近了
import { Actor, P2, bg, fade, glint, later, people, play, tally, tweenEnv, wait } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { openGround } from './kingdom.js';
import { ivoryHouse, templeCourt } from './temple.js';
import { quake } from './battle.js';

async function aHouseApart() {
  openGround({ ...SKY.dusk, place: 'salem' }, { mood: 'still', trees: [[-7, -5.6, 'olive'], [24, -5.8, 'olive']], town: 20 }); new Actor('roofhouse', 12.6, -3.6, { scale: 0.84 }); const king = cast('亞撒利雅', 11.4, { z: -1.1, garb: 'dim', face: 'down' }), son = cast('約坦', 6.4, { z: -0.9 }); await arrive(10.4, '走到離宮很遠的一間屋子');
  await tell(1, 4, { '亞撒利雅登基': () => { king.named(2.6); play('horn'); }, '五十二年': () => { bg(tally('作王', 0, 52, '年', 1.8)); }, '獻祭燒香': 'low' });
  await tell(5, 7, { '使他長大痲瘋': () => { king.face('glum'); play('flute'); }, '別的宮裡': () => { bg(walkTo(king, 12.4, -1.8)); play('step'); }, '管理家事': () => { son.named(2.4); son.face('down'); play('chime'); }, '猶大列王記': 'scribble' }, { endHold: 2.4 }); await close();
}

async function oneAfterAnother() {
  // 同一個寶座，一個王坐上去、燈暗下來、又換一個王
  const hall = ivoryHouse({ throne: 11.6, mood: 'grief', dim: true }); void hall; const sit = name => { const king = cast(name, 11.6, { z: -2, face: 'sit' }); king.named(2.6); return king; }; let king = sit('撒迦利雅'); await arrive(8.4, '走進撒馬利亞的宮');
  const change = async (name, seconds = 1) => { bg(fade(0.96, seconds)); play('low'); await wait(seconds + 0.8); king.a.mesh.visible = false; king = sit(name); bg(fade(0, 1.4)); play('horn'); };
  await tell(8, 10, { '六個月': () => { bg(tally('作王', 0, 6, '個月', 1.2)); play('horn'); }, '沙龍背叛他': 'drum', '篡了他的位': () => bg(change('沙龍')) });
  await tell(11, 12, { '以色列諸王記': 'scribble', '果然應驗了': 'thunder' });
  await tell(13, 15, { '一個月': () => { bg(tally('作王', 0, 1, '個月', 1)); }, '篡了他的位': () => bg(change('米拿現')), '背叛的情形': 'scribble' });
  await tell(16, 18, { '擊殺城中一切的人': () => { bg(fade(0.8, 1.4)); play('low'); later(4, () => bg(fade(0, 2))); }, '作以色列王十年': () => { bg(tally('作王', 0, 10, '年', 1.2)); }, '終身不離開': 'low' }, { endHold: 0.6 });
  const envoys = people([['assyrian', -4, -0.9, 'iron'], ['assyrianb', -5.2, -1.2, 'crimson']], { sp: 2 });
  await tell(19, 22, { '亞述王普勒來攻擊': () => { envoys.forEach((person, index) => bg(walkTo(person, 9 - index * 1.2, person.p.z))); play('drum'); quake(0.14, 2); }, '一千他連得銀子': () => { bg(tally('銀子', 0, 1000, '他連得', 1.6)); play('chime'); }, '亞述王回去': () => { envoys.forEach(person => bg(walkTo(person, -12, person.p.z, true))); play('step'); }, '兒子比加轄': 'horn' }, { endHold: 2.2 }); await close();
}

async function carriedToAssyria() {
  ivoryHouse({ throne: 12.6, mood: 'grief', dim: true }); let king = cast('比加轄', 12.6, { z: -2, face: 'sit' }); const rebel = cast('比加', 9.4, { z: -1 }); await arrive(10.4, '走進撒馬利亞的宮');
  await tell(23, 26, { '比加轄在撒馬利亞': () => { king.named(2.6); play('horn'); }, '兒子比加背叛他': () => { rebel.named(2.6); play('drum'); }, '衛所殺了他': () => { bg(fade(0.96, 1)); play('low'); later(2, () => { king.a.mesh.visible = false; rebel.a.mesh.visible = false; king = cast('比加', 12.6, { z: -2, face: 'sit' }); bg(fade(0, 1.6)); }); } });
  await tell(27, 28, { '作以色列王二十年': () => { bg(tally('作王', 0, 20, '年', 1.4)); play('low'); } }, { endHold: 0.6 }); await close(0.9);
  const road = await changeScene(() => { openGround({ ...SKY.ash, place: 'gilead' }, { mood: 'grief', width: 140, path: 0.9, town: -6 }); const folk = people((P2() ? [6, 7.4, 8.8, 10.2] : [3, 4.4, 5.8, 7.2, 8.6, 10]).map((x, index) => [['father', 'mother', 'judge', 'boy', 'youth', 'girl'][index], x, -0.9 - index % 2 * 0.4, ['dim', 'ash', 'wool', 'sack', 'clay', 'dim'][index], index === 3 || index === 5 ? 0.7 : 1]), { sp: 0.36 }), guards = people([['assyrian', 13, -1, 'iron'], ['assyrianb', P2() ? 4.6 : 1.4, -1.2, 'crimson']], { sp: 0.36 }); guards.forEach(person => holding(person, 'spear', { dx: 0.42, dy: 0.12, scale: 0.84 })); return [...folk, ...guards]; }, { dark: 0.1 }); standBy(10.4); road.forEach(person => bg(walkTo(person, person.p.x + 9, person.p.z)));
  await tell(29, 29, { '奪了以雲': 'drum', '都擄到亞述去了': () => { play('flute'); play('step'); } }, { endHold: 0.8 });
  await tell(30, 31, { '何細亞背叛': 'low', '以色列諸王記': 'scribble' }, { endHold: 2.2 }); await close();
}

async function theUpperGate() {
  templeCourt(SKY.morning, { stage: 4, centre: 16, pillars: true, mood: 'land' }); const king = cast('約坦', 10.8, { z: -1 }), men = people([['mason', 7.4, -1.6, 'ash'], ['cutter', 13, -1.8, 'moss']]); men.forEach(person => person.face('smith')); await arrive(10.4, '走到約坦身邊');
  await tell(32, 35, { '兒子約坦登基': () => { king.named(2.6); play('horn'); }, '十六年': () => { bg(tally('作王', 0, 16, '年', 1.4)); }, '看為正的事': () => { const light = heaven(10.8, { rest: 0.4 }); light.pulse(2.2); play('harp'); }, '殿的上門': () => { play('thud'); glint(16, 4, -4.6, '#fff4d0', 40); } });
  await tell(36, 38, { '利汛和利瑪利的兒子': () => { bg(tweenEnv({ ...SKY.storm }, 3)); play('drum'); }, '兒子亞哈斯': 'horn' }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [aHouseApart, oneAfterAnother, carriedToAssyria, theUpperGate];
