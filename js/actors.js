// 列王紀下的人物表：叫名字就請他上場。每個人有固定的樣子和衣服顏色
// 人物的長相在 cast.js，衣服的顏色在這裡的 ROLES
import { Actor, P, R, above, bg, carry, glint, later, onUpdate, people, play, presence, talk, tween, vanish, wait } from './kit.js';
import { nameTag, showName } from './troupe.js';

const ROLES = {
  以利亞: ['elijah', 'camelhair'], 以利沙: ['elisha', 'ochre'], 年老的以利沙: ['elishaold', 'ochre'], 基哈西: ['gehazi', 'sky'], 先知門徒: ['prophetb', 'moss'], 少年先知: ['prophetc', 'wool'], 寡婦: ['widow', 'dim'], 大兒子: ['son', 'ochre'], 小兒子: ['son', 'moss'], 書念婦人: ['shunammite', 'teal'], 丈夫: ['husband', 'clay'], 孩子: ['son', 'sky'], 以賽亞: ['isaiah', 'wool'], 戶勒大: ['huldah', 'teal'], 彈琴的: ['harpist', 'sun'], 長大痲瘋的: ['leper', 'dim'],
  北國的亞哈謝: ['ahaziah', 'crimson'], 以色列王約蘭: ['joram', 'crimson'], 耶戶: ['jehu', 'armour'], 耶戶王: ['jehuking', 'armour'], 耶洗別: ['jezebel', 'purple'], 約拿達: ['jehonadab', 'camelhair'], 約哈斯: ['northkingb', 'clay'], 以色列王約阿施: ['northking', 'crimson'], 耶羅波安: ['northkingc', 'ochre'], 撒迦利雅: ['northking', 'moss'], 沙龍: ['northkingc', 'ash'], 米拿現: ['northkingb', 'iron'], 比加轄: ['northking', 'sky'], 比加: ['northkingc', 'armour'], 何細亞: ['hoshea', 'ochre'], 軍長: ['officer', 'armour'], 五十夫長: ['officer', 'iron'],
  約沙法: ['jehoshaphat', 'azure'], 猶大王約蘭: ['jehoram', 'purple'], 猶大王亞哈謝: ['southahaziah', 'azure'], 亞他利雅: ['athaliah', 'crimson'], 約示巴: ['jehosheba', 'teal'], 乳母: ['nurse', 'plum'], 耶何耶大: ['jehoiada', 'linen'], 小約阿施: ['joash', 'azure'], 約阿施: ['joashking', 'azure'], 亞瑪謝: ['amaziah', 'purple'], 亞撒利雅: ['uzziah', 'azure'], 約坦: ['jotham', 'teal'], 亞哈斯: ['ahaz', 'plum'], 烏利亞: ['urijah', 'linen'], 希西家: ['hezekiah', 'azure'], 以利亞敬: ['eliakim', 'ochre'], 舍伯那: ['scribe', 'sky'], 約亞: ['recorder', 'plum'], 瑪拿西: ['manasseh', 'crimson'], 亞們: ['amon', 'crimson'], 小約西亞: ['josiahboy', 'azure'], 約西亞: ['josiah', 'azure'], 希勒家: ['hilkiah', 'linen'], 沙番: ['shaphan', 'sky'], 猶大王約哈斯: ['lastkingb', 'clay'], 約雅敬: ['lastking', 'crimson'], 約雅斤: ['lastkingb', 'plum'], 西底家: ['zedekiah', 'purple'], 基大利: ['gedaliah', 'moss'], 以實瑪利: ['officer', 'dim'],
  米沙: ['mesha', 'crimson'], 以東王: ['edomking', 'clay'], 乃縵: ['naaman', 'armour'], 小女子: ['littlemaid', 'sky'], 乃縵的妻: ['naamanwife', 'purple'], 亞蘭王: ['benhadad', 'plum'], 年老的便哈達: ['benhadadold', 'plum'], 哈薛: ['hazael', 'purple'], 哈薛王: ['hazaelking', 'purple'], 亞述王: ['assyrianking', 'crimson'], 拉伯沙基: ['rabshakeh', 'purple'], 巴比倫王: ['nebuchadnezzar', 'azure'], 巴比倫的使者: ['envoy', 'coloured'], 以未米羅達: ['evil', 'azure'], 護衛長: ['babylonian', 'iron'], 法老尼哥: ['pharaoh', 'linen'],
  報信的人: ['messenger', 'ash'], 使女: ['maid', 'rose'], 祭司: ['priest', 'linen'], 長老: ['judge', 'wool'], 僕人: ['servant', 'ash'],
};
// 同一個人在畫面上的名牌
const LABELS = { 年老的以利沙: '以利沙', 北國的亞哈謝: '亞哈謝', 以色列王約蘭: '約蘭', 耶戶王: '耶戶', 以色列王約阿施: '約阿施', 猶大王約蘭: '約蘭', 猶大王亞哈謝: '亞哈謝', 小約阿施: '約阿施', 小約西亞: '約西亞', 猶大王約哈斯: '約哈斯', 年老的便哈達: '便‧哈達', 哈薛王: '哈薛', 以未米羅達: '以未‧米羅達' };
export function cast(name, x, { z = -1.1, face = 'side', flip = false, garb, scale = 1, speed = 2.2, label = LABELS[name] || name, height = 2.35, hidden = false } = {}) {
  const [kind, cloth] = ROLES[name] || ['man', 'ochre'], person = people([[kind, x, z, garb || cloth, scale]], { sp: speed, ...(hidden ? { birth: 0.001 } : {}) })[0]; person.face(face, flip);
  person.tag = talk(label, above(person.p, height * scale)); person.named = (seconds = 2.8) => { showName(person.tag, seconds); return person; }; person.appear = (seconds = 1) => bg(person.a.birth(seconds)); person.leave = (seconds = 1) => bg(vanish(person, seconds)); return person;
}
// 換一個樣子（剪了頭髮、換了衣服）
export function recast(person, name) { const [kind, garb] = ROLES[name]; person.kind = kind; person.garb = garb; person.look(person.d || 'down', person.a.flip); return person; }
// 耶和華說話的光：.pulse() 亮一下
export function heaven(x, { z = -3, width = 0.46, rest = 0.55, lamp = 7 } = {}) { const light = presence(x, z, width, lamp); bg(light.to(rest, 1.6)); light.pulse = (peak = 1.6) => { play('light'); bg(light.to(peak, 0.9).then(() => light.to(rest + 0.2, 1.8))); }; return light; }
export const sparkle = (target, colour = '#ffe2a0', amount = 18, up = 1.4) => { const spot = target.p || target; glint(spot.x, spot.y + up, spot.z + 0.2, colour, amount); };
export const holding = (person, art, { dx = 0.4, dy = 0.1, scale = 0.8, ...rest } = {}) => carry(art, person, dx, dy, { scale, sink: 0, ...rest });
// 一排人依次做一件事
export const oneByOne = (group, gap, action) => group.forEach((person, index) => later(index * gap, () => action(person, index)));
export const exit = (group, distance, { speed, gap = 0.08 } = {}) => oneByOne(group, gap, person => { if (speed) person.sp = speed; person.rest = ['side', distance < 0]; bg(person.go(person.p.x + distance, person.p.z)); });
export const nod = (thing, angle, seconds = 0.8) => { const from = thing.mesh.rotation.z; return bg(tween(seconds, t => { thing.mesh.rotation.z = from + (angle - from) * t; })); };
export { wait, Actor, P, R };

// 在人或東西頭上亮出名字
export const callOut = (person, name, seconds = 2.6, height = 2.35) => showName(nameTag(person, name, height), seconds);
