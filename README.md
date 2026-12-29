# 巴洛克音樂家挑戰 · Baroque Musician Challenge

在 360° 巴洛克教堂裡學習巴洛克作曲家的中英雙語音樂遊戲。
A bilingual (Traditional Chinese / English) music-learning game set in a 360° Baroque church.

## 遊戲內容 What's inside

| 教堂位置 Place | 挑戰 Challenge |
|---|---|
| 管風琴 Organ | 聽旋律猜曲名 Name That Melody：聽 8 段名曲開頭，看譜或只聽 |
| 主祭壇柱 Altar Columns | 誰比較早出生？ Who Was Born First? |
| 天頂畫 Ceiling Fresco | 作曲家與作品配對 Match Composers & Works |
| 側禮拜堂 Side Chapels | 作曲家圖鑑 Composer Gallery：時間軸、生日、代表作、學習進度與成就 |

另有錯題回顧、錯題加強模式、學習進度印章與 9 個成就徽章。分數與進度存在玩家自己的瀏覽器裡。

## 檔案 Files

```
index.html                 遊戲本體（教堂全景圖已內嵌在裡面）
js/data.js                 遊戲資料：旋律樂譜、作曲家、生日、作品、英文說明
assets/scroll.webp         卷軸
assets/kapellmeister.gif   樂長動畫（開門前）
assets/kapellmeister-still.jpg  樂長靜態圖（開門後）
assets/door/door-01..12.jpg     開門動畫的 12 張畫面
.nojekyll                  讓 GitHub Pages 原樣提供檔案
```

## 放上 GitHub Pages（全部在網頁上操作）

1. 登入 GitHub，按右上角「+」→「New repository」，取名例如 `baroque-game`，選 **Public**，按「Create repository」。
2. 在新專案頁點「uploading an existing file」，把這個資料夾裡的**所有檔案和資料夾**拖進去（包含 `js`、`assets` 資料夾），按「Commit changes」。
   - `.nojekyll` 是隱藏檔，拖不進去也沒關係，遊戲一樣能跑。
3. 到專案的「Settings」→ 左側「Pages」→「Branch」選 `main`、資料夾選 `/ (root)`，按「Save」。
4. 等 1–2 分鐘，頁面上方會出現網址，例如 `https://你的帳號.github.io/baroque-game/`。

## 之後怎麼修改 Editing later

- **改曲目、作曲家、生日、作品：** 只改 `js/data.js`。在 GitHub 打開檔案，點鉛筆圖示編輯，按「Commit changes」，1–2 分鐘後網站自動更新。
- **旋律格式** 是 ABC 記譜，例如 `f2 e2 | d2 c2 |]`；小寫是高八度，數字是長度，`|` 是小節線。
- **其他畫面或功能：** 把新的 `index.html` 拖進專案覆蓋舊檔即可。

## 需要網路 Internet needed

3D 教堂（three.js）、樂譜顯示（abcjs）和手寫字型（Google Fonts）從網路載入，玩的時候要連網。
雙擊 `index.html` 也能在自己電腦上直接試玩。

## 版權 Credits

- 樂曲皆為公有領域的巴洛克作品；遊戲中的旋律依樂譜以程式合成，未使用任何錄音。
- 教堂全景、大門動畫、樂長動畫與卷軸圖由作者提供。
- 使用 [three.js](https://threejs.org/)（MIT）、[abcjs](https://www.abcjs.net/)（MIT）、LXGW WenKai TC 與 IM Fell English 字型（SIL Open Font License）。
