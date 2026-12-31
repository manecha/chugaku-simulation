## しくみ

HTML・CSS・JavaScriptだけで作った静的なサイトです。`index.html` をブラウザで開けば動きます。図の中の動きや大きさは、見やすいように実際と変えている所があります。

---

# 作り方（開発者・単元チャット向け）

## ファイル構成

```
（リポジトリの一番上）   ← GitHub Pages で公開されるフォルダー。ここのファイルは src/build.py が作る
  index.html, *.js, style.css, sw.js, manifest.json, icon.png, og.png, README.md, CNAME
  thumbs/<タブ>.webp      一覧に出す小さな画像。src/thumbs.py が作る
  <アドレス>/index.html   単元ごとのページ（検索から来た人の入口）。これも src/build.py が作る
src/
  build.py        組み立て。src/ から上のファイルを全部作る
  check.py        動作の点検（エラー・画面のはみ出し・リセット）
  index.src       トップ画面と、以前からある単元のページのもと
  parts/*.html    以前からある単元のページ（一部）
  js/*.js         共通の部品と、以前からある単元のプログラム
  style.css       共通のデザイン
  units.json      以前からある単元の一覧（トップ画面の並び・準備中の単元を含む）
  slugs.json      単元ごとのページのアドレス
  thumbs.py       一覧に出す小さな画像（サムネイル）を作る。thumbs.json に、撮る前の操作とトップ画面の単元の絵を書く
  history.txt     更新の記録（README に入る）
  news.txt        「この教材について」に出る更新のお知らせ。使う人が気づく変化だけを、1日1行にまとめて上に足す（同じ日の変化は、その日の行に書き足す）。[ことば](#ページ) と書くとリンクになる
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
     - `order`（省略できる）：同じ学年・同じ分野の中での並び順。小さいほど上に出る（まとめ役が決める）
     - `sheet`：スプレッドシートの「小単元」のうち、この単元でできるもの。単元チャット1つが受け持つのは、スプレッドシートの「大単元」1つ
   - `<id>.html`：`src/units/matter/matter.html` と同じ形
   - `<id>.js`：`src/units/matter/matter.js` と同じ形（全体を `{ }` で囲む）
3. `python3 src/build.py --check` で決まりを点検し、`python3 src/build.py` で組み立てて `index.html#<最初のタブ>` を開いて確かめる。`python3 src/check.py <id>` で動作も点検できる
4. **ブランチに保存するのは `src/units/<id>/` の中だけ**。組み立てでできた一番上の `index.html` などは保存しない（`git checkout -- .` で戻してから `git add src/units/<id>` する）
5. まとめ役のチャットに「`unit/<名前>` を統合して」と頼む

### 単元チャットが変更してはいけないもの

`src/units/<自分の単元>/` 以外はすべて変更しない。特に次のものは共通なので、まとめ役のチャットだけが変更します。

- `src/index.src`（トップ画面）、`src/units.json`、`src/parts/`、`src/js/`（共通の部品・ほかの単元）
- `src/slugs.json`、`src/thumbs.json`、`thumbs/`、`src/style.css`、`src/build.py`、`src/check.py`、`src/history.txt`、`src/news.txt`、`src/GUIDE.md`
- 単元ごとのページ（`pythagorean-theorem/index.html` など）と、一番上の公開ファイル（`index.html`、`*.js`、`style.css`、`sw.js`、`manifest.json`、`icon.png`、`og.png`、`README.md`、`CNAME`）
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
  <div class="pl2 wide"><button id="plfgo" class="go">（始める操作）</button><button id="plfre">はじめから</button></div>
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

値を `toFixed` で丸めて `k` に入れるときは、`M.p.toFixed(3),M.p%1===0` のように、終わったかどうかも入れます。丸めた値だけだと 0.9996 と 1 が同じになり、最後の1コマ（仕上がりの文字など）が描かれません。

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
| `calm` | いつも false。「視差効果を減らす」設定でも、図の動きは省かない（新しい単元では使わなくてよい） |
| `INK` | 文字や線の基本色 `#233b47` |

`src/units/matter/matter.js` の先頭に、文字・線・矢印などをかく小さな関数（`tx`・`ln`・`card` など）があるので、必要ならコピーして使ってよい。

### ふりがな

メニューの「ふりがなをつける」を押すと、`src/js/yomi.js` が画面の漢字に読みを付ける。読みの一覧は `src/yomi.txt`（`語=よみ` を1行に1つ。長い語が先に当てはまる）。新しい単元で一覧にない漢字を使うと、`build.py` が知らせるので、`src/yomi.txt` に足す。前後で読みが変わる1字の漢字（本・分・方・中など）は、`yomi.js` の `R` で読み分けている。図（SVG）の中の文字には直接付けられないので、図の下に「図のことば」としてならべる。

## 共通デザイン

- **色**：数学は水色 `#c9e9f8`、理科は黄緑 `#dff0b4`（`class="math"` / `"sci"` で自動）。文字は `#233b47`。図の背景は `#f3f8fa` の角丸
  - 図の中でよく使う色：赤 `#cf2438`、青 `#1f6fd0`、緑 `#1f8a4c`、オレンジ `#e0782a`、黄 `#ffd21f`、灰 `#8a9aa3`
- **文字**：図の中の文字は太字（900）。白いふちどりを付けて、線と重なっても読めるようにする
- **配置**：シンプルなページは「左に図1つ、右に操作」。くらべるページは図を2つ並べる。図と文字を重ねない
- **ボタンは3種類に分ける**（class を付けるだけで、置き場所は `common.js` の `arrange()` が整える）
  - `class="go"`：始める・動かすボタン（火をつける、電源を入れる、流す など）。オレンジ色で、操作欄のいちばん上に集まる。「はじめから」も同じ列に入る
  - ボタンの箱に `class="modes"`：図がすっかり変わる切りかえ。図の上に、濃い色のタブで並ぶ
  - それ以外：条件を変えるボタンやバー。選んだものは `press()` で示す。強調したいだけのボタンは `class="main"`
  - ①②③と順に進むページでは、ラベルに番号を付ければ、ボタンは番号の所にとどまる
- **バー**：`<label>` と `<output>` で、名前と今の値を出す
- **説明**：`.say` の中に短く。大事な言葉は `<b>`
- **動き**：なめらかに。自分から勝手に動き出さない（ボタンを押したら動く）。物理っぽく遊べる操作は歓迎
- **範囲**：中学校の学習指導要領の範囲を超えない。簡単なところから始める
- **画面**：iPad が中心。幅 390px（スマホ）でも横にはみ出さないこと

## 統合（まとめ役のチャット）

1. `unit/<名前>` を最新の `main` と合わせ、`src/units/<id>/` 以外の変更がないか確かめる
2. `python3 src/build.py --check`、`python3 src/build.py`、`python3 src/check.py` で表示・動作・はみ出しを点検し、デザインの統一と中学の範囲を確認する
3. 問題がなければ `main` に統合し、`src/history.txt` に1行足して組み立て直し、README とトップ画面を更新して保存する

## 単元ごとのページと検索

- トップの `index.html` は「#」で画面を切りかえるので、検索では全部で1ページとして扱われます。そこで `src/build.py` が、単元ごとに `https://chugaku-sim.com/<アドレス>/` のページを自動で作ります。中身はその単元のページだけで、題名・説明・サイトマップも単元の情報から作ります。手で直さないこと
- アドレスは `src/slugs.json` で決めます（まとめ役だけが変更）。新しい単元を統合するときに1つ足します。書かないと単元の id がアドレスになります。**公開したアドレスは変えない**（検索の登録やリンクが切れるため）
- 単元ごとのページでは `<html data-solo="最初のタブ">` が付き、`src/js/common.js` の `SOLO` で見分けます。今までの `https://chugaku-sim.com/#<タブ>` もそのまま使えます
- `src/index.src` の `google-site-verification` は、Google Search Console の持ち主の確認用。消すと確認が外れるので残す

## トップ画面と、単元の一覧

- トップ画面の動きは `src/js/home.js`、見た目は `src/index.src`。遊べる図（三角形・坂と発電）、並べかえ・しぼりこみ・検索が入っています
- 単元を開くと、まずシミュレーターの一覧（`#list-<id>`）が出ます。一覧は `src/build.py` がタブと見出し（h2）から自動で作ります。単元のほうに書くものはありません
- 単元を統合したとき、図を大きく変えたときは、組み立てたあとに `python3 src/thumbs.py <id>` でサムネイルを作り直します（まとめ役だけ）。最初の画面では空に見えるページは `src/thumbs.json` に「撮る前にする操作」を書きます

## アクセス数の記録

- GoatCounter（https://chugaku-sim.goatcounter.com/ ）に、どのページが開かれたかを送っています。Cookie は使わず、個人を特定する情報は送りません。プログラムは `src/js/common.js` の `tally`
- 数えるのは chugaku-sim.com で開いたときだけです。確認用ページや点検では数えません
- 自分の端末を数えないようにするには、「アクセス数の記録」のページのいちばん下の文を、続けて25回タップします。もう一度25回タップすると元に戻ります。ブラウザーとホーム画面のアプリは別々に設定します

## メニューと案内のページ

- 案内のページ（この教材について・使い方・ご意見・アクセス数の記録）と、画面のいちばん下のリンクは `src/parts/info.html`。右上のメニューは `src/index.src`
- 画面の色は、いつもパステルの明るい色。`light-dark(明, 暗)` の暗いほうは、「使い方」のページで「暗い画面にする」を選んだとき（`html` に `data-color="dark"` が付く）だけ使われます。端末のダークモードには合わせません
- サイトのアイコンは `src/icon.png`（512×512）、リンクを貼ったときに出る画像は `src/og.png`（1200×630）。同じ名前と大きさの画像に置きかえて組み立てれば替わります
- X・YouTube・Instagram・ご意見フォームのアドレスは `src/links.json`。フォームは、空のままだと「準備中」と出ます
