// 列王紀下第十七章：撒馬利亞陷落，以色列人被擄到亞述
import { Actor, Beast, P2, bg, fade, fire, glint, later, people, play, setMood, tally, tweenEnv } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, setOut, standBy, tell, walkAndListen } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { cityGate } from './town.js';
import { crowdOf, openGround } from './kingdom.js';
import { ivoryHouse } from './temple.js';
import { army, quake, smokeColumn, troopSize } from './battle.js';

// 被擄的人一長列往前走，前後有亞述兵
const exiles = (startX, { speed = 0.42, guards = 2, count = P2() ? 5 : 8 } = {}) => { const list = Array.from({ length: count }, (_, index) => [['father', 'mother', 'judge', 'boy', 'youth', 'widow', 'girl', 'father'][index % 8], startX + index * 1.3, -0.9 - index % 2 * 0.4, ['dim', 'ash', 'wool', 'sack', 'clay', 'dim', 'ash', 'sack'][index % 8], index % 8 === 3 || index % 8 === 6 ? 0.7 : 1]), folk = people(list, { sp: speed }), watch = people([['assyrian', startX + count * 1.3 + 0.8, -1, 'iron'], ['assyrianb', startX - 1.8, -1.2, 'crimson']].slice(0, guards), { sp: speed }); watch.forEach(person => holding(person, 'spear', { dx: 0.42, dy: 0.12, scale: 0.84 })); return [...folk, ...watch]; };
async function threeYearsSiege() {
  ivoryHouse({ throne: 12.6, mood: 'hold', dim: true }); const king = cast('何細亞', 12.6, { z: -2, face: 'sit' }), envoy = people([['messenger', 9.6, -1, 'clay']], { sp: 2 })[0]; await arrive(10.4, '走進何細亞的宮');
  await tell(1, 4, { '兒子何細亞在撒馬利亞': () => { king.named(2.6); play('horn'); }, '給他進貢': 'chime', '去見埃及王梭': () => { bg(walkTo(envoy, -12, -1, true)); play('step'); }, '囚在監裡': () => { king.face('glum'); play('clang'); bg(fade(0.6, 1.6)); } }, { endHold: 0.6 }); await close(0.9);
  await changeScene(() => { cityGate({ ...SKY.dust, place: 'ephraimhills' }, { centre: 15.4, elders: 0, extras: false }); setMood('war'); new Actor('siegetower', 9.4, -2.4, { scale: 0.86 }); army('assyria', troopSize(4, 8), P2() ? 5.4 : 2.4, { spacing: 1, z: -1 }); return null; }, { dark: 0.1 }); standBy(10.4);
  await tell(5, 5, { '圍困三年': () => { bg(tally('圍困', 0, 3, '年', 2)); play('drum'); quake(0.16, 2); later(2, () => play('thud')); } }, { endHold: 0.6 }); await close(0.9);
  const road = await changeScene(() => { openGround({ ...SKY.ash, place: 'aramdry' }, { mood: 'grief', width: 150, path: 0.9 }); return exiles(P2() ? 3 : 0); }, { dark: 0.1 }); standBy(10.4); road.forEach(person => bg(walkTo(person, person.p.x + 11, person.p.z)));
  await tell(6, 6, { '攻取了撒馬利亞': 'low', '擄到亞述': () => { play('flute'); play('step'); } }, { endHold: 2.6 }); await close(1.2);
}

async function stiffNecked() {
  // 先知一個一個走上來勸戒，眾民背著臉不聽
  openGround({ ...SKY.ember, place: 'ephraimhills' }, { mood: 'grief', width: 180, path: 0.8, grass: 600, trees: [[-7, -5.6, 'oak'], [14, -5.8, 'oak'], [44, -5.6, 'olive'], [70, -5.8, 'oak']] }); [[9, 0.9], [27, 0.8]].forEach(([x, scale]) => { new Actor('baalaltar', x, -2.8, { scale }); smokeColumn(x, -3, { y: 3, strength: 1, colour: '#5c5058' }); fire(x, -2.7, 2.4, 0.5, 1); }); [[12.4, 'monument'], [30.4, 'asherah']].forEach(([x, name]) => new Actor(name, x, -2.8, { scale: 0.8 })); const prophets = [cast('以利亞', 26, { z: -1.1 }), cast('以利沙', 28.2, { z: -1.3, garb: 'camelhair' })], folk = crowdOf(P2() ? 3 : 5, 31, { spacing: 1.1, z: -1.2 }); folk.forEach(person => person.face('side')); new Actor('calfaltar:whole', 49, -2.4, { scale: 0.9 }); new Actor('goldcalf', 49, -2.5, { y: 3.7, sink: 0, scale: 0.86 }); await setOut(-3.6);
  await walkAndListen([
    [7.4, '走過高岡上的邱壇', 7, 12, { '領他們出埃及地': 'harp', '去敬畏別神': 'low', '建築邱壇': 'crackle', '立柱像和木偶': 'low', '警戒他們不可行': 'drum' }],
    [25.4, '走到先知們身邊', 13, 15, { '藉眾先知、先見': () => { prophets.forEach(person => { person.face('side'); }); play('horn'); }, '離開你們的惡行': () => { const light = heaven(27, { rest: 0.4 }); light.pulse(2.4); play('light'); }, '硬著頸項': () => { folk.forEach(person => person.face('side')); play('low'); }, '成為虛妄': 'wind' }],
    [47.6, '走到金牛犢前面', 16, 18, { '兩個牛犢的像': () => { glint(49, 5, -2, '#ffe08a', 30); play('clang'); }, '敬拜天上的萬象': 'star', '使他們的兒女經火': () => { bg(fade(0.7, 1.2)); play('low'); later(3, () => bg(fade(0, 1.6))); }, '只剩下猶大一個支派': () => { bg(tweenEnv({ ...SKY.storm }, 3)); play('thunder'); } }],
  ]); await close(0.9);
  const road = await changeScene(() => { openGround({ ...SKY.dusk, place: 'aramdry' }, { mood: 'grief', width: 150, path: 0.9 }); return exiles(P2() ? 4 : 2, { speed: 0.36 }); }, { dark: 0.1 }); standBy(10.4); road.forEach(person => bg(walkTo(person, person.p.x + 9, person.p.z)));
  await tell(19, 23, { '猶大人也不遵守': 'low', '從大衛家奪回': 'crack', '陷在大罪裡': 'low', '直到今日': () => { bg(tweenEnv({ ...SKY.night }, 4)); play('flute'); } }, { endHold: 2.6 }); await close(1.2);
}

async function peopleBroughtIn() {
  openGround({ ...SKY.noon, place: 'ephraimhills' }, { mood: 'hold', width: 130, path: 0.8, town: 20 }); const settlers = people([['stranger', 2, -1, 'plum'], ['envoy', 0.6, -1.3, 'teal'], ['mother', -0.8, -0.9, 'coloured'], ['cushite', -2.2, -1.2, 'sun']], { sp: 1.6 }), camel = new Beast('camel', -5, -1.9, { sp: 1.6 }); await arrive(10.4, '走到撒馬利亞的路上'); settlers.forEach((person, index) => bg(walkTo(person, 11.4 - index * 1.4, person.p.z))); bg(camel.go(4));
  await tell(24, 26, { '巴比倫、古他': 'step', '叫獅子進入': () => { const lion = new Beast('lion', 26, -1.8, { flip: true, sp: 2 }); bg(lion.go(16)); play('roar'); settlers.forEach(person => person.face('glum')); }, '那地之神的規矩': 'low' });
  const priest = people([['priest', 24, -0.8, 'linen']], { sp: 1.8 })[0];
  await tell(27, 28, { '祭司回去一個': 'horn', '住在伯特利': () => { bg(walkTo(priest, 13.4, -0.8, true)); play('step'); }, '怎樣敬畏耶和華': 'chime' }, { endHold: 0.6 }); await close(0.9);
  const shrines = await changeScene(() => { openGround({ ...SKY.ash, place: 'bethel' }, { mood: 'grief', hill: 1.5, town: 22 }); [[6.4, 'baal'], [9, 'asherah'], [11.8, 'carvedimage'], [14.4, 'bedidol']].forEach(([x, name]) => new Actor(name, x, -2.6, { scale: 0.7 })); return people([['stranger', 6.8, -1, 'plum'], ['envoy', 9.4, -1.2, 'teal'], ['cushite', 12.2, -1, 'sun'], ['stranger', 14.8, -1.2, 'clay']]); }, { dark: 0.1 }); shrines.forEach(person => person.face('bow')); standBy(10.4);
  await tell(29, 33, { '各為自己製造神像': 'clang', '用火焚燒兒女': () => { bg(fade(0.8, 1.4)); play('low'); later(3, () => bg(fade(0, 2))); }, '又懼怕耶和華，又事奉': 'low' }, { endHold: 2.4 }); await close();
}

async function doNotForget() {
  openGround({ ...SKY.deepnight, place: 'horeb', hemiI: 0.74 }, { mood: 'still', trees: [], grass: 30, hill: 2 }); [[2.6, -4.4, 'a', 0.7], [17.6, -4.6, 'b', 0.8]].forEach(([x, z, kind, scale]) => new Actor('crag:' + kind, x, z, { scale })); const light = heaven(10.4, { rest: 0.6, width: 1.2 }), stone = new Actor('tablets', 10.4, -2, { scale: 1.1 }); void stone; await arrive(8.4, '走到寫著約的石版前面');
  await tell(34, 36, { '雅各，就是從前': 'harp', '不可敬畏別神': 'thunder', '伸出來的膀臂': () => { light.pulse(2.6); play('light'); } });
  await tell(37, 39, { '永遠謹守遵行': 'chime', '你們不可忘記': () => { light.pulse(3); play('heart'); glint(10.4, 2, -1.6, '#fff0c8', 50); }, '脫離一切仇敵': 'harp' });
  await tell(40, 41, { '他們卻不聽從': () => { bg(tweenEnv({ ...SKY.ash }, 4)); play('low'); }, '直到今日': 'wind' }, { endHold: 3.2 }); await close(1.6);
}

export const SCENES = [threeYearsSiege, stiffNecked, peopleBroughtIn, doNotForget];
