# 中学シミュレーション教室

公立中学校の数学と理科を、図を動かしながら学べる教材サイトです。

**サイトを開く → https://chugaku-sim.com/**

- 矢印や点を指で動かしたり、バーで数値を変えたりして、変化をその場で確かめられます
- iPadでの利用を中心に、スマートフォンとパソコンにも対応しています
- 一度開いたページは、オフラインでも使えます（ホーム画面への追加もできます）

## 単元

### 数学

| 単元 | 学年 | 内容 |
|---|---|---|
| [一次関数](https://chugaku-sim.com/#tank) | 中2 | 一次関数とは、傾きと切片、変化の割合、変域、2点から式へ、交点と連立方程式 |
| [一次関数の利用](https://chugaku-sim.com/#trip) | 中2 | 往復と休けい、追いつく問題、動く点と面積、直線と三角形、料金くらべ、段のある水そう |
| [関数 y = ax²](https://chugaku-sim.com/#roll) | 中3 | 2乗に比例とは、グラフの形、変化の割合、変域 |
| [関数 y = ax² の利用](https://chugaku-sim.com/#sqline) | 中3 | 放物線と直線、重なる図形、動く2点、放物線と正方形、バスと自転車 |

### 理科

| 単元 | 学年 | 内容 |
|---|---|---|
| [光と音](https://chugaku-sim.com/#straight) | 中1 | 直進と影、光の反射、光の屈折、浮いて見える、プリズム、凸レンズの像、凸レンズの作図、虚像とは、音の伝わり方、音の速さ、音の大小と高低 |
| [力のはたらき](https://chugaku-sim.com/#farrow) | 中1 | 力の表し方、重さと質量、ばねののび、2力のつり合い、摩擦力、磁石の力、電気の力 |
| [電流と回路](https://chugaku-sim.com/#bulbs) | 中2 | 豆電球、電池、電圧とは、オームの法則、直列と並列、電流計・電圧計、比例のグラフ、合成抵抗、電力と発熱 |
| [電流と磁界](https://chugaku-sim.com/#magnet) | 中2 | 磁石、導線、コイル、力の向き、電気ブランコ、モーター、電磁誘導、発電機、直流と交流 |
| [力と運動](https://chugaku-sim.com/#fline) | 中3 | 力の矢印、力の合成、力の分解、斜面の力、斜面を下る運動、下りたあと |
| [身のまわりの物質](https://chugaku-sim.com/#density) | 中1 | 密度、水溶液と濃度、溶解度と再結晶、状態変化と粒子、融点と沸点、蒸留、気体の集め方 |
| [化学変化とイオン](https://chugaku-sim.com/#atom) | 中3 | 原子とイオン、電離、電解質と電流、電気分解、pHと指示薬、イオンの移動、中和、金属とイオン、ダニエル電池 |
| [地震](https://chugaku-sim.com/#quake) | 中1 | ゆれの伝わり方、距離と時間のグラフ、P波とS波のちがい、震度とマグニチュード、プレートと地震 |
| [大地の変化](https://chugaku-sim.com/#volcano) | 中1 | 火山の形、火成岩、流れる水のはたらき、地層のでき方、堆積岩、柱状図をつなぐ、断層としゅう曲、隆起と沈降、化石の分類 |
| [地球と宇宙](https://chugaku-sim.com/#place) | 中3 | 時刻と方位、動く角度、星座と公転、星の動き、太陽の動き、季節と地軸、黒点、月の満ち欠け、日食と月食、金星、惑星 |

準備中：空間図形の切断（中1〜3）

## 更新の記録

- 2026-12-22 作り方を整理（ソースを src/ にまとめ、単元ごとに別々に作って統合できるようにした）
- 2026-12-22 「身のまわりの物質」を追加（密度、水溶液と濃度、溶解度と再結晶、状態変化と粒子、融点と沸点、蒸留、気体の集め方）
- 2026-12-22 サイト左上のロゴにフラスコのマークを追加
- 2026-12-21 「地震」に「震度とマグニチュード」を追加、トップの単元を分野ごとに整理
- 2026-12-21　「大地の変化」を追加（火山の形、火成岩、流れる水のはたらき、地層のでき方、堆積岩、柱状図をつなぐ、断層としゅう曲、隆起と沈降、化石の分類）
- 2026-12-21　「地震」に「プレートと地震」を追加
- 2026-12-21　「力のはたらき」を追加（力の表し方、重さと質量、ばねののび、2力のつり合い、摩擦力、磁石の力、電気の力）
- 2026-12-21　「光と音」を追加（直進と影、光の反射、光の屈折、浮いて見える、プリズム、凸レンズの像、凸レンズの作図、虚像とは、音の伝わり方、音の速さ、音の大小と高低）
- 2026-12-21　「関数 y = ax² の利用」を追加（放物線と直線、重なる図形、動く2点、放物線と正方形、バスと自転車）。式は中学の範囲だけになるようにした
- 2026-12-21　「関数 y = ax²」を追加（2乗に比例とは、グラフの形、変化の割合、変域）
- 2026-12-20　「一次関数の利用」を追加（往復と休けい、動く点と面積、直線と三角形、料金くらべ、段のある水そう）
- 2026-12-20　指での操作をなめらかに。「変域」「交点と連立方程式」を、図を直接動かす形に作り直し
- 2026-12-20　更新した直後に、図が空になることがある不具合を修正
- 2026-12-20　「一次関数」を7ページに作り直し
- 2026-12-20　「電流と回路」「力と運動」「電離」「電解質と電流」を追加。地震、発電機、中和、天体などを改良

## しくみ

HTML・CSS・JavaScriptだけで作った静的なサイトです。`index.html` をブラウザで開けば動きます。図の中の動きや大きさは、見やすいように実際と変えている所があります。

---

# 作り方（開発者・単元チャット向け）

## ファイル構成

```
（リポジトリの一番上）   ← GitHub Pages で公開されるフォルダー。ここのファイルは src/build.py が作る
  index.html, *.js, style.css, sw.js, manifest.json, icon.png, README.md, CNAME
src/
  build.py        組み立て。src/ から上のファイルを全部作る
  check.py        動作の点検（エラー・画面のはみ出し・リセット）
  index.src       トップ画面と、以前からある単元のページのもと
  parts/*.html    以前からある単元のページ（一部）
  js/*.js         共通の部品と、以前からある単元のプログラム
  style.css       共通のデザイン
  units.json      以前からある単元の一覧（トップ画面の並び・準備中の単元を含む）
  history.txt     更新の記録（README に入る）
  GUIDE.md        この説明（README の後半に入る）
  units/<id>/     ★ 新しい単元はここに置く（1単元1フォルダー）
    unit.json     単元の情報
    <id>.html     単元のページ
    <id>.js       単元のプログラム
```

例として `src/units/matter/`（身のまわりの物質）が、この形で作ってあります。新しい単元はこれをまねてください。

## 新しい単元を追加する手順（単元チャット）

1. `main` から `unit/<英語の単元名>` ブランチを作る（例：`unit/plants`）
2. `src/units/<id>/` を作り、次の3つを置く。`<id>` は英小文字の単元名（例：`plants`）
   - `unit.json`
     ```json
     {"id":"plants","subject":"理科","name":"植物のつくり","grade":"中1","field":"生物",
      "start":"flower","status":"公開","prefix":"pl","page":"plants.html","script":"plants.js",
      "sheet":["花のつくり（被子植物・裸子植物）"]}
     ```
     - `subject`：数学／理科　`field`：数学は 数と式・関数・図形・データの活用、理科は 物理・化学・生物・地学
     - `start`：最初のタブの名前（ページの最初の `<a href="#...">` と同じ）
     - `prefix`：英小文字2文字。ページの中の **id はすべてこの2文字で始める**（ほかの単元と重ならないように）
     - `sheet`：スプレッドシートの「細かい内容」のうち、この単元でできるもの
   - `<id>.html`：`src/units/matter/matter.html` と同じ形
   - `<id>.js`：`src/units/matter/matter.js` と同じ形（全体を `{ }` で囲む）
3. `python3 src/build.py --check` で決まりを点検し、`python3 src/build.py` で組み立てて `index.html#<最初のタブ>` を開いて確かめる。`python3 src/check.py <id>` で動作も点検できる
4. **ブランチに保存するのは `src/units/<id>/` の中だけ**。組み立てでできた一番上の `index.html` などは保存しない（`git checkout -- .` で戻してから `git add src/units/<id>` する）
5. まとめ役のチャットに「`unit/<名前>` を統合して」と頼む

### 単元チャットが変更してはいけないもの

`src/units/<自分の単元>/` 以外はすべて変更しない。特に次のものは共通なので、まとめ役のチャットだけが変更します。

- `src/index.src`（トップ画面）、`src/units.json`、`src/parts/`、`src/js/`（共通の部品・ほかの単元）
- `src/style.css`、`src/build.py`、`src/check.py`、`src/history.txt`、`src/GUIDE.md`
- 一番上の公開ファイル（`index.html`、`*.js`、`style.css`、`sw.js`、`manifest.json`、`icon.png`、`README.md`、`CNAME`）
- ほかの単元のフォルダー

共通の部品に足りないものがあるときは、自分の `<id>.js` の中に書く。共通にしたほうがよいものは、まとめ役に伝える。

## ページの形

```html
<!-- 理科：植物のつくり（中1） -->
<main data-view="plants" class="sci unit" hidden>          <!-- 数学は class="math unit" -->
<style>.pl2{display:grid;gap:10px;grid-template-columns:repeat(2,minmax(0,1fr))}</style>  <!-- この単元だけのCSS。名前は prefix で始める -->
<div class="head"><h1>植物のつくり</h1><div class="tabs">
  <div class="grp"><span>花</span><div><a href="#flower">花のつくり</a><a href="#pollen">受粉</a></div></div>
</div></div>

<section data-tab="flower"><h2 data-reset="flower">（このページで分かること）</h2><p>（何をすればいいか、1〜2文）</p>
<div class="lab"><svg id="plf1" viewBox="0 0 620 450" role="img" aria-label="（図の説明）"></svg>
<div class="ctl">
  <div class="pl2 wide"><button id="plfgo" class="main">（主な操作）</button><button id="plfre">はじめから</button></div>
  <div class="wide"><label for="plfa">（バーの名前） <output id="plfao"></output></label><input type="range" id="plfa" min="0" max="10" step="1" value="5"></div>
  <p class="say wide" id="plfsay"></p>
</div></div></section>

<section data-tab="pollen" hidden> … </section>   <!-- 2ページ目からは hidden を付ける -->
</main>
```

- 1ページ＝`<section data-tab="名前">`。タブ名はサイト全体で重ならない英語にする
- `<h2 data-reset="タブ名">` にすると、右にリセットボタンが自動で付く
- 図は `viewBox="0 0 620 450"` の SVG。右側の `.ctl` に操作を置く（スマホでは図の下に回る）
- `.wide` は操作欄の横幅いっぱい。2列・3列のボタンは自分の prefix のクラスで grid にする

## プログラムの形（`<id>.js`）

```js
// 理科：植物のつくり（中1）
{
/* ---- 1. 花のつくり ---- */
{
const M={a:5,run:false,key:''};
$('plfgo').onclick=()=>{M.run=!M.run};
inp('plfa',v=>{M.a=v});                       // バー
const step=dt=>{                               // 毎フレーム呼ばれる（開いているページだけ）
  const k=[M.a,M.run].join();if(k===M.key)return;M.key=k;   // 変化がなければ描かない
  $('plf1').innerHTML=`<rect width="620" height="450" rx="18" fill="#f3f8fa"/>…`;
  $('plfao').textContent=M.a;
  put('plfsay','説明文');
};
animate($('plf1'),step);
parts.flower={get:()=>({a:M.a}),start:d=>{if(d){M.a=d.a}M.run=false;M.key='';setv('plfa',M.a,1);step(0)}};
}
}
```

- **`parts.<タブ名>` を必ず作る**。`get()` は保存したい設定を返し、`start(d)` はそれで画面を作り直す。リセットは最初の `get()` の値で `start` を呼ぶ（`get()` の中に `c` という名前は使わない）
- 単元全体と各ページを `{ }` で囲み、変数がほかのファイルとぶつからないようにする

### 使える共通の部品（`src/js/` で定義済み）

| 部品 | 使い方 |
|---|---|
| `$(id)`、`all(セレクタ)` | 要素を取る |
| `press(ボタン, true/false)` | ボタンを押された見た目にする（選択中の表示） |
| `animate(svg, step)` | `step(dt)` を毎フレーム呼ぶ（そのページが見えている間だけ） |
| `dragOn(svgのid, つかむ要素のid, (p)=>{}, 押したとき, 放したとき)` | 図の部品を指で動かす。`p.x, p.y` は viewBox の座標。つかむ要素には `class="grab"` |
| `inp(id, v=>{}, live)` | バー。段が60以下なら、指に合わせてなめらかに動き、放すと目盛りに収まる |
| `setv(id, 値, true)` | バーの値を書きかえる（リセットのとき） |
| `glide()` | 画面に出す値を、目標の値へなめらかに近づける（`step(T,dt)`・`hold`・`free`・`live`） |
| `ease(今, 目標, dt, 速さ)`、`clamp(v, a, b)` | なめらかな動き、範囲に収める |
| `put(id, html)` | 中身が変わったときだけ書きかえる |
| `quiz(id, 問題の配列)` | 選択式のクイズ（`src/js/common.js` の説明を参照） |
| `calm` | 「視差効果を減らす」設定が on なら true（動きを止める・短くする） |
| `INK` | 文字や線の基本色 `#233b47` |

`src/units/matter/matter.js` の先頭に、文字・線・矢印などをかく小さな関数（`tx`・`ln`・`card` など）があるので、必要ならコピーして使ってよい。

## 共通デザイン

- **色**：数学は水色 `#c9e9f8`、理科は黄緑 `#dff0b4`（`class="math"` / `"sci"` で自動）。文字は `#233b47`。図の背景は `#f3f8fa` の角丸
  - 図の中でよく使う色：赤 `#cf2438`、青 `#1f6fd0`、緑 `#1f8a4c`、オレンジ `#e0782a`、黄 `#ffd21f`、灰 `#8a9aa3`
- **文字**：図の中の文字は太字（900）。白いふちどりを付けて、線と重なっても読めるようにする
- **配置**：シンプルなページは「左に図1つ、右に操作」。くらべるページは図を2つ並べる。図と文字を重ねない
- **ボタン**：主な操作は `class="main"`。選択式のボタンは `press()` で選んだものを示す
- **バー**：`<label>` と `<output>` で、名前と今の値を出す
- **説明**：`.say` の中に短く。大事な言葉は `<b>`
- **動き**：なめらかに。自分から勝手に動き出さない（ボタンを押したら動く）。物理っぽく遊べる操作は歓迎
- **範囲**：中学校の学習指導要領の範囲を超えない。簡単なところから始める
- **画面**：iPad が中心。幅 390px（スマホ）でも横にはみ出さないこと

## 統合（まとめ役のチャット）

1. `unit/<名前>` を最新の `main` と合わせ、`src/units/<id>/` 以外の変更がないか確かめる
2. `python3 src/build.py --check`、`python3 src/build.py`、`python3 src/check.py` で表示・動作・はみ出しを点検し、デザインの統一と中学の範囲を確認する
3. 問題がなければ `main` に統合し、`src/history.txt` に1行足して組み立て直し、README とトップ画面を更新して保存する
