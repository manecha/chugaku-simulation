# 単元の一覧に出す小さな画像（thumbs/<タブ>.webp）を作る。先に python3 src/build.py で組み立てておく。
# 使い方：python3 src/thumbs.py            … まだ画像のないページだけ
#         python3 src/thumbs.py matter     … その単元のページを全部作り直す
#         python3 src/thumbs.py --all      … 全部作り直す
# 最初の画面のままだと何の図か分かりにくいページは、src/thumbs.json に「撮る前にする操作」を書く。
#   例  "タブ": {"click": ["ボタンの文字や #id"], "set": {"バーの id": 値}, "wait": 1500, "svg": 0}
# "_unit" は、トップ画面の単元の絵にするページ（書いていない単元は最初のページ）
# 文字の形を合わせるため、環境変数 ZEN に @fontsource/zen-maru-gothic のフォルダーを渡すと、そのフォントを使う
import sys, os, re, json, io, http.server, threading, functools
from playwright.sync_api import sync_playwright
from PIL import Image, ImageChops
S = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(S); OUT = os.path.join(ROOT, 'thumbs'); os.makedirs(OUT, exist_ok=True)
s = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read(); DO = json.load(open(os.path.join(S, 'thumbs.json'), encoding='utf-8'))
tabs = re.findall(r'<section[^>]*data-tab="([^"]+)"', s); a = sys.argv[1:]
if a and a[0] != '--all':
    tabs = [t for i in a for m in [re.search(r'<main data-view="' + i + r'"[^>]*>(.*?)</main>', s, re.S)] for t in (re.findall(r'data-tab="([^"]+)"', m[1]) if m else [i])]
elif not a: tabs = [t for t in tabs if not os.path.exists(os.path.join(OUT, t + '.webp'))]
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT)); threading.Thread(target=srv.serve_forever, daemon=True).start()
ZEN = os.environ.get('ZEN'); CSS = ''
if ZEN:
    for w in (500, 700, 900): CSS += open(f'{ZEN}/{w}.css', encoding='utf-8').read().replace('./files/', 'https://fonts.gstatic.com/z/')
def font(r):
    u = r.request.url
    if not ZEN: return r.abort()
    if '/z/' in u: return r.fulfill(body=open(f'{ZEN}/files/{u.split("/z/")[1]}', 'rb').read(), content_type='font/woff2', headers={'access-control-allow-origin': '*'})
    return r.fulfill(body=CSS, content_type='text/css')
def fit(im, W=400, H=260, m=9):  # まわりの余白を切り、図を枠いっぱいに入れる。余った所は図の背景の色でぬる
    bg = max(im.resize((im.width // 4, im.height // 4), Image.NEAREST).getcolors(1 << 24))[1]
    d = ImageChops.difference(im, Image.new('RGB', im.size, bg)).convert('L').point(lambda v: 255 if v > 14 else 0); x, y, X, Y = d.getbbox() or (0, 0, *im.size)
    im = im.crop((x, y, X, Y)); k = min((W - 2 * m) / im.width, (H - 2 * m) / im.height, 1.1); full = X - x > .97 * d.width and Y - y > .97 * d.height
    if full: k = min(W / im.width, H / im.height)
    im = im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS); o = Image.new('RGB', (W, H), bg); o.paste(im, ((W - im.width) // 2, (H - im.height) // 2)); return o
BOX = '''([t,k])=>{const c=document.querySelector(`[data-tab="${t}"]`);let L=[...c.querySelectorAll('svg,canvas')].filter(e=>!e.parentElement.closest('svg')&&!e.closest('button,.ctl,.say,label')).map(e=>e.getBoundingClientRect()).filter(r=>r.width>150&&r.height>90);
 if(!L.length)L=[...c.querySelectorAll('svg')].map(e=>e.getBoundingClientRect()).filter(r=>r.width>100&&r.height>60);if(!L.length)L=[c.getBoundingClientRect()];if(k!=null)L=[L[k]];else if(L.length>1){const w=Math.max(...L.map(r=>r.right))-Math.min(...L.map(r=>r.left)),h=Math.max(...L.map(r=>r.bottom))-Math.min(...L.map(r=>r.top));if(w/h>2.1||w/h<.8)L=[L.reduce((a,b)=>b.width*b.height>a.width*a.height*1.05?b:a)]}
 const x=Math.min(...L.map(r=>r.left)),y=Math.min(...L.map(r=>r.top)),X=Math.max(...L.map(r=>r.right)),Y=Math.max(...L.map(r=>r.bottom));return{x,y:y+scrollY,width:X-x,height:Y-y}}'''
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(viewport={'width': 1180, 'height': 1400}, color_scheme='light'); g.route('**/fonts.g*/**', font)
    g.add_init_script("let z=7;Math.random=()=>(z=(z*16807)%2147483647)/2147483647;")
    for t in tabs:
        d = DO.get(t, {}); g.goto(f'http://127.0.0.1:{srv.server_port}/index.html?{t}#{t}'); g.add_style_tag(content='section svg,section :has(>svg){border-radius:0!important}'); g.evaluate('document.fonts.ready'); g.wait_for_timeout(350)
        try:
            for k, v in d.get('set', {}).items(): g.locator('#' + k).evaluate('(e,v)=>{e.value=v;e.dispatchEvent(new Event("input"));e.dispatchEvent(new Event("change"))}', v)
            for c in d.get('click', []):
                (g.locator(c) if c[0] == '#' else g.locator(f'[data-tab="{t}"] button:visible', has_text=c)).first.click(timeout=2000); g.wait_for_timeout(250)
        except Exception as x: print('操作できない', t, str(x)[:80])
        g.wait_for_timeout(d.get('wait', 150)); r = g.evaluate(BOX, [t, d.get('svg')])
        im = fit(Image.open(io.BytesIO(g.screenshot(clip=r, full_page=True, animations='disabled'))).convert('RGB')); im.save(os.path.join(OUT, t + '.webp'), quality=72, method=6)
    b.close()
print('サムネイル', len(tabs), '枚')
