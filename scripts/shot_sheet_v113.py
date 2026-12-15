"""케미 포스터 시트 미리보기 캡처 (390×844)"""
import functools, http.server, json, os, pathlib, socketserver, threading
_SYSLIBS='/workspace/.local/syslibs/usr/lib/x86_64-linux-gnu'
if os.path.isdir(_SYSLIBS): os.environ['LD_LIBRARY_PATH']=_SYSLIBS
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path('/workspace/work/saju-mbti/mvp'); OUT=ROOT/'docs'/'screenshots'/'v113'
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=socketserver.TCPServer(('127.0.0.1',0),functools.partial(Q,directory=str(ROOT)))
threading.Thread(target=srv.serve_forever,daemon=True).start(); PORT=srv.server_address[1]
STATE={'me':{'name':'종구','birth':'1987-06-17','time':'09:00','gender':'M','cal':'solar'},
 'people':[{'id':'p1','name':'김대리','birth':'1990-03-02','time':'11:30','gender':'M','relation':'동료','cal':'solar'}],
 'lastPair':{'aId':'me','bId':'p1'}}
with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--no-sandbox'])
    ctx=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,locale='ko-KR',timezone_id='Asia/Seoul')
    ctx.add_init_script(f"localStorage.setItem('chemitalk.v1', {json.dumps(json.dumps(STATE))});")
    page=ctx.new_page(); page.goto(f'http://127.0.0.1:{PORT}/index.html'); page.wait_for_timeout(1400)
    page.evaluate("() => { window.__chemi.app.tab='chemi'; window.__chemi.app.ui.pairOpen=true; location.hash='#chemi'; window.__chemi.render(); }")
    page.wait_for_timeout(900)
    page.evaluate("() => window.__chemi.openShare()")
    page.wait_for_timeout(900)
    page.screenshot(path=str(OUT/'chemi-08-poster-sheet.png'))
    print('canvas box', page.evaluate("() => { const c=document.getElementById('share-canvas'); const r=c.getBoundingClientRect(); return {w:Math.round(r.width),h:Math.round(r.height),nat:[c.width,c.height]}; }"))
    b.close()
