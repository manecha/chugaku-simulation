# 動作の点検。python3 src/check.py           … すべてのページ
#              python3 src/check.py matter    … その単元のページだけ
# 調べること：エラー、parts の有無、幅390px・820pxではみ出さないか、操作してからリセットで元に戻るか
import sys, os, re, json, http.server, threading, functools
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
if len(sys.argv) > 1:
    v = re.search(r'<main data-view="' + sys.argv[1] + r'"[^>]*>(.*?)</main>', s, re.S)
    if not v: sys.exit(f'単元 {sys.argv[1]} が index.html にありません（先に python3 src/build.py）')
    tabs = re.findall(r'data-tab="([^"]+)"', v[1])
else: tabs = re.findall(r'data-tab="([^"]+)"', s)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT)); threading.Thread(target=srv.serve_forever, daemon=True).start()
U = f'http://127.0.0.1:{srv.server_port}/index.html'
bad = 0
with sync_playwright() as p:
    b = p.chromium.launch()
    for w, h in ((1180, 820), (820, 1180), (390, 844)):
        g = b.new_page(viewport={'width': w, 'height': h}); E = []; g.on('pageerror', lambda e: E.append(str(e)[:200]))
        g.route('**/fonts.g*', lambda r: r.abort())
        for v in ['home'] + ['list-' + x for x in re.findall(r'<main data-view="([^"]+)"', s) if x != 'home' and (len(sys.argv) < 2 or x == sys.argv[1])]:  # トップ画面と、単元の一覧
            E.clear(); g.goto(f'{U}?{v}#{v}'); g.wait_for_timeout(200); sw = g.evaluate('document.documentElement.scrollWidth')
            if sw > w or E: bad += 1; print(f'× {w}px {v}: 横幅 {sw}px ' + ' / '.join(E[:2]))
        for t in tabs:
            E.clear(); g.goto(f'{U}?{t}#{t}'); g.wait_for_timeout(250)
            sw = g.evaluate('document.documentElement.scrollWidth'); ok = g.evaluate(f'!!parts["{t}"]'); msg = []
            if not ok: msg.append('parts がない')
            if sw > w: msg.append(f'横にはみ出し {sw}px')
            if w == 1180 and ok:
                st = lambda: g.evaluate("k=>JSON.stringify(parts[k].get(),(n,v)=>['t','w','th','ph','y','i','b','a'].includes(n)&&!['wire','coil','linear'].includes(k)?0:v)", t)  # 時間や角度など、動いている値は比べない
                a0 = st(); sec = g.locator(f'[data-tab="{t}"]')
                bt = sec.locator('.ctl button:visible:enabled'); rg = sec.locator('.ctl input[type=range]')
                try:
                    if rg.count(): rg.first.evaluate('e=>{e.value=e.min;e.dispatchEvent(new Event("input"));e.dispatchEvent(new Event("change"))}')
                    if bt.count() > 1: bt.nth(bt.count() - 1).click(timeout=1500)
                except Exception as x: msg.append('操作できない ' + str(x)[:60])
                g.wait_for_timeout(300); g.evaluate(f'reset("{t}")'); g.wait_for_timeout(200)
                if st() != a0: msg.append('リセットで元に戻らない')
            if E: msg.append('エラー ' + ' / '.join(E[:2]))
            if msg: bad += 1; print(f'× {w}px {t}: ' + '、'.join(msg))
        g.close()
print(f'{len(tabs)}ページを点検：' + ('問題なし' if not bad else f'{bad}件の問題'))
sys.exit(1 if bad else 0)
