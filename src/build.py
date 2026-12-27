# サイトを組み立てる。src/ の中身から、リポジトリの一番上（公開されるフォルダー）に
# index.html・js・css・sw.js・manifest.json・icon.png・README.md を作る。
# 使い方：python3 src/build.py          （リポジトリのどこから実行してもよい）
#         python3 src/build.py --check  （作らずに、単元のファイルの決まりだけ調べる）
import re, json, glob, os, sys, shutil, hashlib, html as H
S = os.path.dirname(os.path.abspath(__file__))          # src/
ROOT = os.path.dirname(S)                                # 公開されるフォルダー
rd = lambda p: open(p, encoding='utf-8').read()
T = lambda x: re.sub(r'<[^>]+>', '', x).strip()
err = []

# ---- 1. 単元チャットで作った単元（src/units/<id>/）を集める ----
NEW = []
for d in sorted(glob.glob(os.path.join(S, 'units', '*', 'unit.json'))):
    u = json.load(open(d, encoding='utf-8')); base = os.path.dirname(d); uid = os.path.basename(base)
    for k in ('id', 'subject', 'name', 'grade', 'field', 'start', 'status', 'prefix', 'page', 'script'):
        if k not in u: err.append(f'{uid}/unit.json に "{k}" がありません')
    if u.get('id') != uid: err.append(f'{uid}/unit.json の id はフォルダー名と同じにしてください')
    u['_html'] = rd(os.path.join(base, u.get('page', ''))) if os.path.exists(os.path.join(base, u.get('page', '-'))) else ''
    u['_js'] = os.path.join(base, u.get('script', ''))
    if not os.path.exists(u['_js']): err.append(f'{uid}: {u.get("script")} がありません')
    if f'data-view="{uid}"' not in u['_html']: err.append(f'{uid}: {u.get("page")} に <main data-view="{uid}"> がありません')
    NEW.append(u)

# ---- 2. index.html を組み立てる ----
s = rd(os.path.join(S, 'index.src'))
PARTS = {'MOTOR': 'motor', 'STRATA': 'strata', 'FORCE1': 'force1', 'LIGHT': 'light', 'LINE': 'line', 'SU': 'squse',
         'SQ': 'square', 'USES': 'uses', 'MOTION': 'motion', 'CIRCUIT': 'circuit', 'CHEM': 'chem'}
for k, f in PARTS.items(): s = s.replace(f'@@{k}@@', rd(os.path.join(S, 'parts', f + '.html')))
LK = json.load(open(os.path.join(S, 'links.json'), encoding='utf-8'))  # X・YouTube・Instagram・ご意見フォームのアドレス
XI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4L20 20M19.5 4L4.5 20" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>'
YI = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1.5" y="4.5" width="21" height="15" rx="4.5" fill="currentColor"/><path d="M10 8.6V15.4L15.8 12Z" fill="var(--bg)"/></svg>'
II = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7H7.6L9.4 4.4H14.6L16.4 7H20A2 2 0 0 1 22 9V18A2 2 0 0 1 20 20H4A2 2 0 0 1 2 18V9A2 2 0 0 1 4 7Z" fill="currentColor"/><circle cx="12" cy="13.2" r="3.4" fill="none" stroke="var(--bg)" stroke-width="2"/></svg>'
s = s.replace('@@INFO@@', rd(os.path.join(S, 'parts', 'info.html')))
# 「この教材について」の下の「更新のお知らせ」。src/news.txt の新しい5件を見せ、残りは折りたたむ
def news(L):
    G = {}
    for l in L:
        d, t = l.split(' ', 1); m = re.search(r' (#[\w-]+)$', t); t = t[:m.start()] if m else t
        G.setdefault(d, []).append(f'<a href="{m[1]}">{t}</a>' if m else t)
    return '<ul class="news">' + ''.join(f'<li><time datetime="{d}">{d.replace("-", ".")}</time><div>{"".join(f"<p>{t}</p>" for t in T)}</div></li>' for d, T in G.items()) + '</ul>'
nw = [l.strip() for l in open(os.path.join(S, 'news.txt'), encoding='utf-8') if l.strip()]
s = s.replace('@@NEWS@@', news(nw[:5]) + (f'<details class="news"><summary>これまでのお知らせ</summary>{news(nw[5:])}</details>' if nw[5:] else ''))
s = s.replace('@@FORM@@', f'<p><a class="big" href="{H.escape(LK["form"])}" target="_blank" rel="noopener">ご意見フォームを開く</a></p>' if LK['form'] else '<p><span class="big off">ご意見フォーム（準備中）</span></p>')
for k, v in (('X', LK['x']), ('YT', LK['youtube']), ('IG', LK['instagram']), ('XI', XI), ('YI', YI), ('II', II)): s = s.replace(f'@@{k}@@', v)
s = s.replace('@@UNITS@@', ''.join(u['_html'].strip() + '\n' for u in NEW))
s = s.replace('@@UNITJS@@', ''.join(f'<script src="{os.path.basename(u["_js"])}"></script>' for u in NEW))

# 最初の画面の一覧。ページの一覧は各単元のタブから自動で作り、ページの中に JSON として入れておく
U = json.load(open(os.path.join(S, 'units.json'), encoding='utf-8'))['units'] + [{k: v for k, v in u.items() if not k.startswith('_') and k not in ('prefix', 'page', 'script')} for u in NEW]
for u in U:
    u['pages'] = []
    if u['status'] != '公開': continue
    v = re.search(r'<main data-view="' + u['id'] + r'"[^>]*>(.*?)</main>', s, re.S)
    if not v: err.append(f'{u["id"]}: 単元のページが見つかりません'); continue
    tabs = v[1][v[1].index('class="tabs"'):]; tabs = tabs[:tabs.index('<section')]
    for g, body in re.findall(r'<div class="grp"><span>(.*?)</span><div>(.*?)</div></div>', tabs, re.S):
        for t, n in re.findall(r'<a href="#([^"]+)">(.*?)</a>', body): u['pages'].append({'tab': t, 'name': T(n), 'group': T(g), 'grade': u['grade'], 'field': u['field'], 'exam': None})
    if not u['pages']:
        for t, n in re.findall(r'<a href="#([^"]+)">(.*?)</a>', tabs): u['pages'].append({'tab': t, 'name': T(n), 'group': '', 'grade': u['grade'], 'field': u['field'], 'exam': None})
    if not u['pages'] or u['pages'][0]['tab'] != u['start']: err.append(f'{u["id"]}: start は最初のタブ（{u["pages"][:1]}）と同じにしてください')
for u in U:
    m = re.search(r'<main data-view="' + u['id'] + r'"[^>]*>(.*?)</main>', s, re.S)
    for p in u['pages']:
        h2 = re.search(r'data-tab="' + re.escape(p['tab']) + r'"[^>]*>.*?<h2[^>]*>(.*?)</h2>', m[1], re.S); p['say'] = re.sub(r'√\{([^}]*)\}', r'√\1', T(H.unescape(h2[1]))).replace('@', '') if h2 else ''
def li(u):
    if u['status'] == '公開': return f'<li><a href="#{u["start"]}">{H.escape(u["name"])}<small>{u["grade"]}</small></a></li>'
    return f'<li><span>{H.escape(u["name"])}<small>{u["grade"]}・準備中</small></span></li>'
FO = {'数学': ['数と式', '関数', '図形', 'データの活用'], '理科': ['物理', '化学', '生物', '地学']}
for sub in ('数学', '理科'):
    L = [u for u in U if u['subject'] == sub]; ho = ''
    for f in FO[sub]:
        G = sorted([u for u in L if u['field'] == f], key=lambda u: (u['status'] != '公開', u['grade'], u.get('order', 9)))
        if G: ho += f'<li class="fld">{f}</li>' + ''.join(map(li, G))
    s = s.replace('@@HOME:' + sub + '@@', '<ul>' + ho + '</ul>')
s = s.replace('</main>', '<script type="application/json" id="units">' + json.dumps(U, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + '</script></main>', 1)

# 重なりの点検：タブ名・要素の id・単元の頭文字
ids = re.findall(r'\sid="([^"]+)"', s); dup = sorted({i for i in ids if ids.count(i) > 1})
if dup: err.append('同じ id が2つ以上あります：' + ', '.join(dup[:20]))
tabs = re.findall(r'data-tab="([^"]+)"', s); dt = sorted({i for i in tabs if tabs.count(i) > 1})
if dt: err.append('同じタブ名が2つ以上あります：' + ', '.join(dt))
for u in NEW:
    p = u.get('prefix', '')
    if not re.fullmatch(r'[a-z]{2}', p or ''): err.append(f'{u["id"]}: prefix は英小文字2文字にしてください'); continue
    others = [i for i in re.findall(r'\sid="([^"]+)"', s.replace(u['_html'], '')) if i.startswith(p)]
    if others: err.append(f'{u["id"]}: prefix "{p}" はほかでも使われています（{others[0]} など）')
    bad = [i for i in re.findall(r'\sid="([^"]+)"', u['_html']) if not i.startswith(p)]
    if bad: err.append(f'{u["id"]}: id は "{p}" で始めてください（{", ".join(bad[:5])}）')
if err:
    print('\n'.join('× ' + e for e in err)); sys.exit(1)
if '--check' in sys.argv: print('OK'); sys.exit(0)

# ---- 3. 公開するファイルを書き出す ----
# 単元ごとの一覧（シミュレーターのカード）を、見出しのすぐ下に入れる
GRID = '<svg viewBox="0 0 16 16" aria-hidden="true"><g fill="currentColor"><rect width="7" height="7" rx="2"/><rect x="9" width="7" height="7" rx="2"/><rect y="9" width="7" height="7" rx="2"/><rect x="9" y="9" width="7" height="7" rx="2"/></g></svg>'
for u in U:
    if not u['pages']: continue
    i = s.index('<main data-view="' + u['id'] + '"'); j = s.index('</main>', i); m = s[i:j]; ov = ''; g0 = None
    for p in u['pages']:
        if p['group'] != g0:
            ov += ('</div>' if g0 is not None else '') + (f'<h2>{p["group"]}</h2>' if p['group'] else '') + '<div class="cards">'; g0 = p['group']
        sy = f'<span>{H.escape(p["say"])}</span>' if p['say'] and p['say'] != H.unescape(p['name']) else ''
        ov += f'<a href="#{p["tab"]}"><img src="thumbs/{p["tab"]}.webp" alt="" loading="lazy" width="400" height="260"><b>{p["name"]}</b>{sy}</a>'
    m = re.sub(r'<h1>(.*?)</h1>', lambda x: f'<div class="top"><h1>{x[1]}</h1><small>{u["grade"]}・{u["field"]}</small><a class="tolist" href="#list-{u["id"]}">{GRID}一覧</a></div>', m, count=1, flags=re.S)
    k = m.index('<section'); s = s[:i] + m[:k] + f'<section class="ov" hidden>{ov}</div></section>\n' + m[k:] + s[j:]
s = s.replace('@@NS@@', f'{sum(bool(u["pages"]) for u in U)}単元').replace('@@N@@', str(sum(len(u['pages']) for u in U)))
s = s.replace('@@COUNT@@', f'{sum(bool(u["pages"]) for u in U)}単元・{sum(len(u["pages"]) for u in U)}のシミュレーターがあります。')

for f in glob.glob(os.path.join(S, 'js', '*.js')) + [u['_js'] for u in NEW] + [os.path.join(S, 'style.css'), os.path.join(S, 'icon.png'), os.path.join(S, 'og.png')]:
    shutil.copy(f, os.path.join(ROOT, os.path.basename(f)))
# ふりがなの一覧（src/yomi.txt）を yomi.js に入れる。一覧にない漢字があれば知らせる
YO = rd(os.path.join(S, 'yomi.txt')).split(); yp = os.path.join(ROOT, 'yomi.js'); yj = rd(yp).replace('@@YOMI@@', ' '.join(YO)); open(yp, 'w', encoding='utf-8').write(yj)
kan = set(re.findall('[一-龥々]', T(re.sub(r'(?s)<(script|style).*?</\1>', '', s)) + ''.join(re.sub(r'(?m)(^|[ ;])//.*$|/\*.*?\*/', '', rd(u['_js'])) for u in NEW))); nk = sorted(kan - set(''.join(x.split('=')[0] for x in YO)))
if nk: print('ふりがなの一覧（src/yomi.txt）にない漢字：' + ''.join(nk))
s = re.sub(r'<meta name="claude:search"[^>]*>\n', '', s)  # 説明文は index.src の description を使う
s = s.replace('<link rel="stylesheet" href="style.css">', '''<link rel="stylesheet" href="style.css">
<link rel="manifest" href="manifest.json"><link rel="apple-touch-icon" href="icon.png"><link rel="icon" href="icon.png">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="中学シミュ">''', 1)
s = s.replace('<script>boot()</script>', '<script>boot();if("serviceWorker" in navigator&&location.protocol==="https:"||location.hostname==="localhost")navigator.serviceWorker.register("sw.js")</script>')
# ファイルの中身が変わると番号も変わるので、古い保存分と混ざらない
s = re.sub(r'(src|href)="([\w-]+\.(?:js|css))"', lambda m: f'{m[1]}="{m[2]}?v={hashlib.sha256(open(os.path.join(ROOT, m[2]), "rb").read()).hexdigest()[:8]}"', s)
SLUG = json.load(open(os.path.join(S, 'slugs.json'), encoding='utf-8'))
go = {u['start']: SLUG.get(u['id'], u['id']) for u in U if u['status'] == '公開'}
PIC = json.load(open(os.path.join(S, "thumbs.json"), encoding="utf-8")).get("_unit", {})  # トップ画面の単元の絵にするページ
BY = {u['start']: u for u in U}
def card(m):
    u = BY[m[1]]; return f'<li data-u="{u["id"]}"><a href="{go[m[1]]}/" data-go="list-{u["id"]}"><img src="thumbs/{PIC.get(u["id"], u["start"])}.webp" alt="" loading="lazy" width="83" height="54"><b>{m[2]}</b><small>{m[3]}</small></a></li>'
top = re.sub(r'<li><a href="#([^"]+)">(.*?)<small>(.*?)</small></a></li>', card, s)
open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8').write(top)
vs = re.findall(r'(?:src|href)="([\w-]+\.(?:js|css)\?v=\w+)"', s)
# 検索エンジン向け：単元ごとのページ・robots.txt・サイトマップ
# トップの index.html は「#」で画面を切りかえるので、検索では1ページとして扱われる。そこで、その単元だけを入れたページを <アドレス>/index.html に作る
import datetime
B0 = 'https://chugaku-sim.com/'; STY = ''.join(re.findall(r'<style>.*?</style>', s, re.S))
LIB = {'common', 'fields', 'force', 'induction', 'stars', 'space', 'quake', 'chem', 'circuit', 'motion', 'linear'}; nid = {u['id'] for u in NEW}; njs = {os.path.basename(u['_js'])[:-3]: u['id'] for u in NEW}
for u in U:
    if u['status'] != '公開': continue
    slug = SLUG.get(u['id'], u['id']); url = f'{B0}{slug}/'; own = re.search(r'<main data-view="' + u['id'] + r'".*?</main>', s, re.S)[0]; names = [H.unescape(p['name']) for p in u['pages']]
    title = f'{u["name"]}のシミュレーション（{u["grade"]}{u["subject"]}）｜中学シミュレーション教室'
    desc = f'{u["grade"]}{u["subject"]}「{u["name"]}」を、図を指で動かしながら学べる無料のシミュレーター。'
    for i, n in enumerate(names):
        if len(desc) + len(n) > 105: desc += 'など'; break
        desc += ('、' if i else '') + n
    desc += f'の全{len(names)}ページ。iPad・スマホ・パソコン対応。' if not desc.endswith('など') else f'全{len(names)}ページ。iPad・スマホ・パソコン対応。'
    e = lambda x: H.escape(x, quote=True); h = s[:s.index('</head>')]
    h = re.sub(r'<title>.*?</title>', lambda m: f'<title>{e(title)}</title>', h).replace('<html ', f'<html data-solo="{u["id"]}" ', 1).replace(f'rel="canonical" href="{B0}"', f'rel="canonical" href="{url}"')
    h = re.sub(r'(<meta name="description" content=")[^"]*', lambda m: m[1] + e(desc), h); h = re.sub(r'(<meta property="og:description" content=")[^"]*', lambda m: m[1] + e(desc), h)
    h = re.sub(r'(<meta property="og:title" content=")[^"]*', lambda m: m[1] + e(title), h).replace(f'property="og:url" content="{B0}"', f'property="og:url" content="{url}"')
    ld = [{'@context': 'https://schema.org', '@type': 'LearningResource', 'name': f'{u["name"]}のシミュレーション', 'description': desc, 'url': url, 'inLanguage': 'ja', 'isAccessibleForFree': True, 'learningResourceType': 'シミュレーション', 'educationalLevel': '中学校' + u['grade'][1:] + '年', 'about': f'{u["subject"]} {u["name"]}', 'isPartOf': {'@type': 'WebSite', 'name': '中学シミュレーション教室', 'url': B0}},
          {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': '中学シミュレーション教室', 'item': B0}, {'@type': 'ListItem', 'position': 2, 'name': u['name'], 'item': url}]}]
    h = re.sub(r'<script type="application/ld\+json">.*?</script>', lambda m: '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>', h, flags=re.S)
    nav = s[s.index('<nav'):s.index('</nav>') + 6].replace('href="#home"', 'href="../"').replace(' hidden>', '>')
    foot = s[s.index('<footer>'):s.index('</footer>') + 9].replace('href="#home"', 'href="../"')
    js = ''.join(m[0] for m in re.finditer(r'<script src="([\w-]+)\.js\?v=\w+"></script>', s) if (njs.get(m[1]) == u['id'] or m[1] in LIB if u['id'] in nid else m[1] not in njs))
    body = own.replace(' hidden>', '>', 1); body = re.sub(r'<style>.*?</style>', '', body, flags=re.S)
    page = h + STY + '</head><body>\n' + nav + '\n' + body + '\n' + foot + js + s[s.index('<script>boot();'):].replace('register("sw.js")', 'register("../sw.js")')
    page = re.sub(r'(src|href)="((?:[\w-]+\.(?:js|css)(?:\?v=\w+)?)|icon\.png|manifest\.json)"', r'\1="../\2"', page).replace('src="thumbs/', 'src="../thumbs/')
    os.makedirs(os.path.join(ROOT, slug), exist_ok=True); open(os.path.join(ROOT, slug, 'index.html'), 'w', encoding='utf-8').write(page)
today = datetime.date.today().isoformat()
open(os.path.join(ROOT, 'robots.txt'), 'w').write(f'User-agent: *\nAllow: /\nSitemap: {B0}sitemap.xml\n')
open(os.path.join(ROOT, 'sitemap.xml'), 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'<url><loc>{B0}{p}</loc><lastmod>{today}</lastmod></url>\n' for p in [''] + [SLUG.get(u['id'], u['id']) + '/' for u in U if u['status'] == '公開']) + '</urlset>\n')
open(os.path.join(ROOT, 'manifest.json'), 'w').write('{"name":"中学シミュレーション教室","short_name":"中学シミュ","start_url":"./","display":"standalone","background_color":"#ffffff","theme_color":"#ffffff","icons":[{"src":"icon.png","sizes":"512x512","type":"image/png"}]}')
open(os.path.join(ROOT, 'sw.js'), 'w').write('''// ネットがあるときは最新を読み、ないときは前回保存した分を使う
const N="chusim";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(N).then(c=>c.addAll(["./",%s])))});
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(fetch(e.request,new URL(e.request.url).origin===location.origin?{cache:"no-cache"}:{}).then(r=>{const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.delete(e.request,{ignoreSearch:e.request.url.startsWith(registration.scope)}).then(()=>c.put(e.request,k))).catch(()=>{}));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match(e.request,{ignoreSearch:true})).then(r=>r||Response.error())))});
''' % ','.join(f'"{f}"' for f in vs + ['index.html', 'manifest.json', 'icon.png']))

# ---- 4. README.md（単元の表は最初の画面から作る。後ろに作り方の説明 src/GUIDE.md をつなげる） ----
home = s[s.index('data-view="home"'):]; home = home[:home.index('</main>')]
o = '''# 中学シミュレーション教室

公立中学校の数学と理科を、図を動かしながら学べる教材サイトです。

**サイトを開く → https://chugaku-sim.com/**

- 矢印や点を指で動かしたり、バーで数値を変えたりして、変化をその場で確かめられます
- iPadでの利用を中心に、スマートフォンとパソコンにも対応しています
- 一度開いたページは、オフラインでも使えます（ホーム画面への追加もできます）

## 単元

'''
wip = []
for ul in re.findall(r'<ul>.*?</ul>', home, re.S):
    L = re.findall(r'<li><a href="#([^"]+)">(.*?)<small>(.*?)</small></a></li>', ul, re.S)
    wip += [T(a) + '（' + T(b).replace('・準備中', '') + '）' for a, b in re.findall(r'<li><span>(.*?)<small>(.*?)</small></span></li>', ul, re.S)]
    if not L: continue
    m0 = re.search(r'<main data-view="[^"]+" class="(math|sci)[^"]*"[^>]*>(?:(?!</main>).)*?data-tab="' + L[0][0] + '"', s, re.S)
    o += '### ' + ('数学' if m0[1] == 'math' else '理科') + '\n\n| 単元 | 学年 | 内容 |\n|---|---|---|\n'
    for h, n, g in L:
        i = s.index(f'data-tab="{h}"'); a = s.rindex('<main', 0, i); tab = s[a:i]; tab = tab[:tab.find('<section')]
        tl = [T(x) for x in re.findall(r'<a href="#[^"]+">(.*?)</a>', tab[tab.index('class="tabs"'):], re.S)]
        o += f'| [{T(n)}](https://chugaku-sim.com/{go.get(h, '#' + h)}{'/' if h in go else ''}) | {T(g)} | {"、".join(tl)} |\n'
    o += '\n'
if wip: o += '準備中：' + '、'.join(wip) + '\n\n'
o += '## 更新の記録\n\n' + ''.join(f'- {l}' for l in open(os.path.join(S, 'history.txt'), encoding='utf-8')) + '\n'
o += rd(os.path.join(S, 'GUIDE.md'))
open(os.path.join(ROOT, 'README.md'), 'w', encoding='utf-8').write(o)
miss = [p['tab'] for u in U for p in u['pages'] if not os.path.exists(os.path.join(ROOT, 'thumbs', p['tab'] + '.webp'))]
if miss: print('サムネイルがないページ', len(miss), '（python3 src/thumbs.py で作る）：' + ', '.join(miss[:8]))
print('作成しました：index.html ほか', len(vs), 'ファイル、単元', len(U), '（うち src/units から', len(NEW), '）')
