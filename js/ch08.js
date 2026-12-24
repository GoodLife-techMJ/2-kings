// 列王紀下第八章：書念的婦人回來了，以利沙在大馬士革哭了
import { Actor, Beast, bg, fade, fire, glint, glow, petals, play, setMood, tally, tween, tweenEnv } from './kit.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast } from './actors.js';
import { standAt } from './town.js';
import { openGround } from './kingdom.js';
import { cedarHall, palaceRoof } from './citadel.js';
import { ivoryHouse } from './temple.js';
import { advance, army, clash, retreat, troopSize } from './battle.js';
import { stoneHall } from './palace.js';

async function restoredToHer() {
  openGround({ ...SKY.dust, place: 'philistia' }, { mood: 'hold', width: 120, path: 0.7, trees: [[-7, -5.6, 'palm'], [24, -5.8, 'palm']] }); const lady = cast('書念婦人', 8.6, { z: -0.9, speed: 1.6 }), boy = cast('孩子', 7.4, { z: -0.7, scale: 0.84, speed: 1.6 }), beast = new Beast('donkey', 5.4, -1.6, { sp: 1.6 }); await arrive(10.4, '走到往非利士地的路上');
  await tell(1, 3, { '起身往你可住的地方': () => { lady.named(2.4); play('breath'); }, '饑荒降在這地七年': () => { bg(tally('饑荒', 0, 7, '年', 1.6)); play('wind'); }, '往非利士地去': () => { [lady, boy].forEach(person => bg(walkTo(person, person.p.x + 6, person.p.z))); bg(beast.go(11.4)); play('step'); }, '從非利士地回來': () => { [lady, boy].forEach(person => bg(walkTo(person, person.p.x - 22, person.p.z, true))); bg(beast.go(-10)); } }, { endHold: 0.6 }); await close(0.9);
  const court = await changeScene(() => { ivoryHouse({ throne: 12.8, mood: 'rest' }); return { king: cast('以色列王約蘭', 12.8, { z: -2, face: 'sit' }), servant: cast('基哈西', 10.6, { z: -1 }), lady: cast('書念婦人', -4, { z: -0.8, speed: 2 }), boy: cast('孩子', -5, { z: -0.6, scale: 0.84, speed: 2 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(4, 6, { '一切大事告訴我': () => { court.king.named(2); court.servant.named(2); play('chime'); }, '恰巧以利沙所救活': () => { bg(walkTo(court.lady, 8.6, -0.8)); bg(walkTo(court.boy, 7.4, -0.6)); play('step'); }, '這就是那婦人': () => { court.servant.face('side', true); play('light'); }, '都還給她': () => { play('harp'); court.lady.face('bow'); petals(9, 40); } }, { endHold: 2.4 }); await close();
}

async function whyDoesMyLordWeep() {
  stoneHall({}, { mood: 'grief', lamp: 13 }); new Actor('bed', 12.6, -2, { scale: 0.95 }); const king = cast('年老的便哈達', 12.4, { z: -1.6, face: 'glum' }); standAt(king, 1.45); const officer = cast('哈薛', 9.8, { z: -1 }); await arrive(10.4, '走進大馬士革王的內室');
  await tell(7, 8, { '便‧哈達正患病': () => { king.named(2.4); play('low'); }, '吩咐哈薛說': () => { officer.named(2.4); play('drum'); } }, { endHold: 0.6 }); await close(0.9);
  const road = await changeScene(() => { openGround({ ...SKY.gold, place: 'aram' }, { mood: 'hold', width: 120, path: 0.7, trees: [[-7, -5.6, 'cypress'], [24, -5.8, 'cypress']], town: 20 }); const prophet = cast('以利沙', 12.6, { z: -1, garb: 'camelhair', flip: true }), officer = cast('哈薛', 2, { z: -0.8, speed: 2 }), camels = [new Beast('camel', -1, -1.8, { sp: 2 }), new Beast('camel', -4, -1.6, { sp: 2 }), new Beast('camel', -7, -1.9, { sp: 2 })]; return { prophet, officer, camels }; }, { dark: 0.1 }); standBy(10.4); bg(walkTo(road.officer, 10, -0.8)); road.camels.forEach((camel, index) => bg(camel.go(7 - index * 3)));
  await tell(9, 10, { '四十個駱駝': () => { bg(tally('駱駝', 0, 40, '個', 1.6)); play('step'); }, '必要死': 'low' });
  await tell(11, 13, { '定睛看著哈薛': () => { road.prophet.face('side', true); setMood('still'); play('breath'); }, '神人就哭了': () => { road.prophet.named(2.4); weep(road.prophet, 16); play('flute'); }, '苦害以色列人': () => { bg(tweenEnv({ ...SKY.storm }, 3)); play('low'); }, '不過是一條狗': 'low', '你必作亞蘭王': 'drum' }, { endHold: 0.6 }); await close(0.9);
  const night = await changeScene(() => { stoneHall({ hemi: '#a8a0b8', key: '#c8b0c8', hemiI: 0.62, keyI: 0.6 }, { mood: 'still', lamp: 13, warmth: 14 }); new Actor('bed', 12.6, -2, { scale: 0.95 }); const king = cast('年老的便哈達', 12.4, { z: -1.6, face: 'glum' }); standAt(king, 1.45); return { king, officer: cast('哈薛', 9.8, { z: -1 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(14, 15, { '你必能好': 'breath', '蒙住王的臉': () => { bg(fade(1, 1.4)); play('low'); }, '篡了他的位': () => { night.king.a.mesh.visible = false; bg(fade(0, 2)); night.officer.face('down'); play('drum'); } }, { endHold: 2.4 }); await close();
}

async function aLampForDavid() {
  palaceRoof({ ...SKY.night }, { mood: 'still', centre: 10.4 }); const king = cast('猶大王約蘭', 11.6, { z: -1 }), stand = new Actor('lampstool', 9.2, -1.6, { scale: 0.8 }), flame = fire(9.2, -1.4, 2.8, 0.4, 0), halo = { k: 0 }; void stand; glow(9.2, 3, 0, () => halo.k, { c: '#ffc070', dist: 16, k: 22 }); await arrive(10.4, '走上耶路撒冷王宮的平頂');
  await tell(16, 18, { '登基作了猶大王': () => { king.named(2.6); play('horn'); }, '作王八年': () => { bg(tally('作王', 0, 8, '年', 1.2)); }, '亞哈的女兒為妻': 'low' });
  await tell(19, 19, { '仍不肯滅絕猶大': 'harp', '永遠賜燈光': () => { play('light'); bg(tween(2, t => { flame.k = t; halo.k = t; })); glint(9.2, 3, -1, '#ffd890', 40); } }, { endHold: 1 }); await close(0.9);
  const edom = await changeScene(() => { openGround({ ...SKY.deepnight, place: 'seir', hemiI: 0.76 }, { mood: 'war', width: 120, trees: [] }); return { king: cast('猶大王約蘭', 8, { z: -1, garb: 'iron' }), ours: army('israel', troopSize(3, 6), 5.4, { spacing: 1, speed: 3 }), theirs: army('moab', troopSize(4, 7), 13, { spacing: 1, faceLeft: true, speed: 3 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(20, 24, { '以東人背叛猶大': 'drum', '夜間起來': () => { advance(edom.ours, 3); clash(11.4, { width: 6, power: 0.18 }); }, '各回各家去了': () => { retreat(edom.ours, 22, { speed: 4 }); play('step'); }, '猶大列王記': 'scribble', '兒子亞哈謝': 'horn' }, { endHold: 2.2 }); await close();
}

async function visitingJoram() {
  cedarHall({ mood: 'hold' }); const king = cast('猶大王亞哈謝', 12.4, { z: -2.1, face: 'sit' }), mother = cast('亞他利雅', 14.8, { z: -1.4, flip: true }); await arrive(10.4, '走進亞哈謝的宮');
  await tell(25, 27, { '兒子亞哈謝登基': () => { king.named(2.6); play('horn'); }, '名叫亞他利雅': () => { mother.named(2.6); play('low'); }, '亞哈家的女婿': 'low' }, { endHold: 0.6 }); await close(0.9);
  const room = await changeScene(() => { ivoryHouse({ throne: null, mood: 'hold', dim: true }); new Actor('bed', 12.6, -2, { scale: 0.95 }); const hurt = cast('以色列王約蘭', 12.4, { z: -1.6, face: 'glum' }); standAt(hurt, 1.45); return { hurt, guest: cast('猶大王亞哈謝', 2, { z: -0.9, speed: 1.8 }) }; }, { dark: 0.1 }); standBy(10.4); bg(walkTo(room.guest, 9.8, -0.9));
  await tell(28, 29, { '打傷了約蘭': () => { room.hurt.named(2.4); play('thud'); }, '下到耶斯列看望他': () => { room.guest.named(2.2); play('step'); } }, { endHold: 3.2 }); await close(1.6);
}

export const SCENES = [restoredToHer, whyDoesMyLordWeep, aLampForDavid, visitingJoram];
