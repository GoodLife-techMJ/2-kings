// 列王紀下第十九章：希西家把書信在耶和華面前展開
import { Actor, P2, bg, enter, fade, flash, fly, glint, later, look, people, petals, play, setMood, tween, tweenEnv, until } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { callOut, cast, heaven } from './actors.js';
import { home } from './town.js';
import { vineyard } from './land.js';
import { reachEach } from './deeds.js';
import { saulsCamp } from './kingdom.js';
import { palaceRoof } from './citadel.js';
import { goldenHall, templeCourt } from './temple.js';
import { army, mounted, troopSize } from './battle.js';
import { stoneHall } from './palace.js';

async function sackcloth() {
  templeCourt(SKY.storm, { stage: 4, centre: 14, pillars: true, mood: 'grief' }); const king = cast('希西家', 9, { z: -1, garb: 'sack', speed: 1.2 }); await arrive(8.4, '走到希西家身邊');
  await tell(1, 2, { '披上麻布': () => { king.named(2.4); king.face('glum'); play('crack'); }, '進了耶和華的殿': () => { bg(walkTo(king, 13.6, -2)); play('step'); }, '先知以賽亞': 'chime' }, { endHold: 0.6 }); await close(0.9);
  const house = await changeScene(() => { home({ ...SKY.gold }, { centre: 9.4, family: false, table: true, day: true }); setMood('hold'); return { prophet: cast('以賽亞', 12, { z: -1, flip: true }), men: [cast('以利亞敬', 9.4, { z: -1, garb: 'sack' }), cast('舍伯那', 8.2, { z: -1.3, garb: 'sack' })], elder: people([['priest', 7, -0.9, 'sack']])[0] }; }, { dark: 0.1 }); standBy(10.4);
  await tell(3, 4, { '急難、責罰、凌辱': () => { house.men[0].face('bow'); play('flute'); }, '沒有力量生產': 'heart', '揚聲禱告': 'breath' });
  await tell(5, 7, { '以賽亞對他們說': () => { house.prophet.named(2.6); play('chime'); }, '不要懼怕': () => { const light = heaven(12, { rest: 0.4 }); light.pulse(2.4); play('light'); }, '他要聽見風聲': 'wind' }, { endHold: 2.2 }); await close();
}

async function spreadBeforeTheLord() {
  saulsCamp({ ...SKY.dust, place: 'shephelah' }, { place: 'shephelah', tents: 5 }); setMood('war'); const king = cast('亞述王', 12, { z: -1 }), runner = people([['assyrian', 9.6, -0.9, 'iron'], ['assyrianb', 8.4, -1.2, 'crimson']], { sp: 2.6 }); await arrive(10.4, '走進亞述王的營');
  await tell(8, 10, { '攻打立拿': 'drum', '古實王特哈加': () => { king.named(2.4); play('horn'); }, '欺哄你': () => { runner.forEach(person => bg(walkTo(person, -12, person.p.z, true))); play('step'); } });
  await tell(11, 13, { '盡行滅絕': 'low', '何曾拯救': 'drum', '都在哪裡呢': 'wind' }, { endHold: 0.6 }); await close(0.9);
  // 一卷信，放在殿裡的地上，自己把它展開
  const hall = await changeScene(() => { goldenHall({ centre: 10.4, door: 'shut' }); setMood('still'); return { king: cast('希西家', 12.7, { z: -1, garb: 'sack', speed: 1.4, flip: true }), light: heaven(10.4, { rest: 0.3 }) }; }, { dark: 0.1 }); let opened = false; const rolled = new Actor('bookroll', 6.6, 0.5, { scale: 0.7, edge: '#ffe2a0' }); enter(-1.6, 1.9, -5.6, 20, 3.7, 1.4);
  let told = false; bg(tell(14, 14, { '接過書信來': 'scribble', '在耶和華面前展開': () => { hall.king.named(2.2); play('breath'); } }, { endHold: 0.8 }).then(() => { told = true; }));
  await reachEach([rolled], '幫希西家把書信展開', letter => { play('scribble'); bg(fly(letter, () => [10.4, 0.8, -0.8], 0.9, 1.4).then(() => { letter.remove(); const sheet = new Actor('openletter', 10.4, -0.5, { scale: 0.62, birth: 0.001, shadow: false }); bg(tween(1.2, t => { sheet.u.uBirth.value = Math.max(0.001, t); })); play('chime'); opened = true; })); }, 1.4); await until(() => told && opened); look(10.4, [6.1, 10, 8.2], { turn: 'side', up: [3.5, 2.9] }); hall.king.face('pray');
  await tell(15, 17, { '坐在二基路伯上': () => { hall.light.pulse(3); play('light'); }, '側耳而聽': 'breath', '睜眼而看': () => { glint(10.4, 1.6, -0.5, '#fff0c8', 40); play('heart'); } });
  await tell(18, 19, { '木頭石頭的': 'thud', '惟獨你': () => { hall.light.pulse(3.2); play('harp'); } }, { endHold: 2.6 }); await close();
}

async function rootDownwardFruitUpward() {
  palaceRoof({ ...SKY.night }, { mood: 'hold', centre: 10.4 }); const prophet = cast('以賽亞', 11.4, { z: -1 }), king = cast('希西家', 9, { z: -0.9, garb: 'sack' }), light = heaven(11.4, { rest: 0.3 }); await arrive(10.4, '走上耶路撒冷的平頂');
  await tell(20, 22, { '我已聽見了': () => { prophet.named(2.4); light.pulse(2.6); play('light'); }, '向你搖頭': 'chime', '以色列的聖者': 'thunder' });
  await tell(23, 26, { '黎巴嫩極深之處': 'rumble', '踏乾埃及': 'step', '我早先所做的': 'harp', '房頂上的草': 'wind' });
  await tell(27, 28, { '我都知道': () => { king.face('up'); play('breath'); }, '鉤子鉤上你的鼻子': 'clang', '轉回去': 'low' }, { endHold: 0.6 }); await close(0.9);
  const field = await changeScene(() => { vineyard({ ...SKY.dawn }, { start: 0, mood: 'rest' }); const sprouts = Array.from({ length: P2() ? 8 : 14 }, (_, index) => new Actor('crop', (P2() ? 5 : 2) + index * 1.2, -0.6 - index % 2 * 0.4, { scale: 0.9 })); return { sprouts, folk: people([['father', 9, -1.2, 'ochre'], ['mother', 12.4, -1.2, 'teal'], ['boy', 13.4, -0.8, 'sky', 0.7]]) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(29, 31, { '一個證據': 'light', '耕種收割': () => { field.sprouts.forEach((sprout, index) => later(index * 0.12, () => { bg(tween(3, t => { sprout.u.uFrame.value = Math.min(3, Math.floor(t * 4)); })); })); play('chime'); }, '往下扎根，向上結果': () => { play('harp'); petals(10.4, 50); field.folk.forEach(person => person.face('up')); }, '耶和華的熱心': () => { const beam2 = heaven(10.4, { rest: 0.5 }); beam2.pulse(2.6); play('light'); } });
  await tell(32, 34, { '必不得來到這城': 'drum', '必從那條路回去': 'step', '必保護拯救這城': () => { play('harp'); } }, { endHold: 2.4 }); await close();
}

async function campOfSilence() {
  saulsCamp({ ...SKY.deepnight, place: 'salem', hemiI: 0.72 }, { place: 'salem', tents: 6 }); setMood('still'); const sentries = army('assyria', troopSize(3, 6), P2() ? 7 : 5, { spacing: P2() ? 1.8 : 2, z: -1 }), light = heaven(10.4, { rest: 0.1, width: 1.6 }); await arrive(10.4, '走到亞述的營邊');
  await tell(35, 35, { '耶和華的使者出去': () => { light.pulse(4); play('light'); bg(tween(1.4, t => { flash.white = 0.8 * Math.sin(t * Math.PI); })); bg(fade(0.9, 1.6)); setMood('silent'); }, '十八萬五千人': () => { sentries.forEach(person => { person.a.mesh.visible = false; person.weapon?.remove?.(); }); }, '清早有人起來': () => { bg(tweenEnv({ ...SKY.dawn }, 0.1)); bg(fade(0, 3)); play('wind'); } }, { endHold: 1.6 });
  await tell(36, 36, { '就拔營回去': () => { const king = mounted('assyrianking', 'crimson', 14, -0.8, { beast: 'horse', sp: 2.4, flip: true }); callOut(king.rider, '西拿基立', 2.4); bg(king.go(-14)); play('step'); } }, { endHold: 0.6 }); await close(0.9);
  const shrine = await changeScene(() => { stoneHall({ hemi: '#c0a8a8' }, { mood: 'grief', lamp: 12 }); new Actor('baal', 13.4, -2.8, { scale: 0.94 }); return cast('亞述王', 11.4, { z: -1.2, face: 'bow' }); }, { dark: 0.1 }); standBy(10.4);
  await tell(37, 37, { '廟裡叩拜': 'low', '用刀殺了他': () => { bg(fade(1, 1.2)); play('drum'); later(2, () => { shrine.a.mesh.visible = false; bg(fade(0, 2)); }); }, '以撒哈頓': 'horn' }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [sackcloth, spreadBeforeTheLord, rootDownwardFruitUpward, campOfSilence];
