# 列王紀下：與我們同在的更多

走進列王紀下的像素體驗遊戲（HD-2D 風格）。你是一位旅人，從以利亞坐在山頂上的那一天開始，看以利沙拾起掉下來的外衣、書念婦人的兒子睜開眼睛、乃縵在約旦河裡沐浴七回，再走過以色列和猶大最後的日子，直到巴比倫。經文會隨著畫面逐句亮起。

**開始玩：https://goodlife-techmj.github.io/2-kings/**

![遊戲畫面](cover.jpg)

所有書卷：[聖經目錄](https://goodlife-techmj.github.io/bible/)
前面幾卷：[創世記](https://goodlife-techmj.github.io/genesis/)、[出埃及記](https://goodlife-techmj.github.io/exodus/)、[利未記](https://goodlife-techmj.github.io/leviticus/)、[民數記](https://goodlife-techmj.github.io/numbers/)、[申命記](https://goodlife-techmj.github.io/deuteronomy/)、[約書亞記](https://goodlife-techmj.github.io/joshua/)、[士師記](https://goodlife-techmj.github.io/judges/)、[路得記](https://goodlife-techmj.github.io/ruth/)、[撒母耳記上](https://goodlife-techmj.github.io/1-samuel/)、[撒母耳記下](https://goodlife-techmj.github.io/2-samuel/)、[列王紀上](https://goodlife-techmj.github.io/1-kings/)

## 操作

- 手機：在畫面上拖曳
- 電腦：方向鍵或 WASD
- 進度存在自己的瀏覽器裡

## 章節

全卷 25 章、719 節都走得到。

- 第一章「山頂上的人」
- 第二章「旋風和外衣」
- 第三章「滿谷的水」
- 第四章「書念的婦人」
- 第五章「乃縵」
- 第六章「滿山火車馬」
- 第七章「有好信息」
- 第八章「我主為何哭」
- 第九章「耶戶作王」
- 第十章「向我伸手」
- 第十一章「七歲的王」
- 第十二章「櫃上的窟窿」
- 第十三章「得勝的箭」
- 第十四章「蒺藜香柏樹」
- 第十五章「一個接一個」
- 第十六章「壇的圖樣」
- 第十七章「北國被擄」
- 第十八章「希西家」
- 第十九章「展開的書信」
- 第二十章「日影往後退」
- 第二十一章「瑪拿西」
- 第二十二章「得了律法書」
- 第二十三章「約西亞」
- 第二十四章「一萬人被擄」
- 第二十五章「城破了」

## 帶學生讀之前

第一、二章和第三章的結尾、第六章的饑荒、第八到十一章的戰爭和殺戮、第十五到十七章北國的敗亡、第十九章亞述的營、第二十五章的城破，內容都很沉重。經文照原樣呈現，畫面不畫這些場面，這些章開始前也會先提醒。請老師先看過，再決定怎麼帶。

## 程式怎麼分

- `js/engine.js`、`world.js`、`hero.js`：畫面、地形、旅人
- `js/kit.js`、`stagecraft.js`、`troupe.js`、`actors.js`、`narrate.js`、`deeds.js`、`visions.js`、`handy.js`：各章共用的舞台零件和說書方式
- `js/prophets.js`：火車火馬、旋風、谷裡的溝、牆上的小樓、日晷、燒過的殿、巴比倫的城門
- `js/temple.js`：所羅門的殿、外殿和內殿、海港、象牙宮
- `js/citadel.js`：香柏木的王宮、廊子、平頂、城門樓、約旦河
- `js/shiloh.js`、`philistia.js`、`kingdom.js`、`elah.js`、`wild.js`：約櫃、牛車、人群、巨人、曠野和山洞
- `js/art.js`、`scenery.js`、`props.js`、`wares.js`、`relics.js`、`regalia.js`、`cast.js`、`places.js`：像素圖、器物、人物、地方
- `js/scriptureNN.js`、`js/chNN.js`：每一章的經文和劇本

## 在自己的電腦上執行

不需要安裝或編譯，用任何靜態網頁伺服器打開這個資料夾就可以，例如：

```
python3 -m http.server 8000
```

再用瀏覽器開啟 http://localhost:8000

## 出處與授權

- 經文：FHL和合本，取自[信望愛站](https://bible.fhl.net/index.html)
- 3D 程式庫：[three.js](https://threejs.org/)（MIT）
- 字型：俐方體 11 號（Cubic 11）、思源宋體（Noto Serif CJK TC，SIL OFL 1.1）

授權全文放在 `licenses/`。
