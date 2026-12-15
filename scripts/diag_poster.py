import functools, http.server, json, os, pathlib, socketserver, sys, threading
_SYSLIBS='/workspace/.local/syslibs/usr/lib/x86_64-linux-gnu'
if os.path.isdir(_SYSLIBS): os.environ['LD_LIBRARY_PATH']=_SYSLIBS
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path('/workspace/work/saju-mbti/mvp')
W=int(sys.argv[1]) if len(sys.argv)>1 else 375
H=int(sys.argv[2]) if len(sys.argv)>2 else 667
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=socketserver.TCPServer(('127.0.0.1',0),functools.partial(Q,directory=str(ROOT)))
threading.Thread(target=srv.serve_forever,daemon=True).start()
PORT=srv.server_address[1]
STATE={'me':{'name':'종구','birth':'1987-06-17','time':'09:00','gender':'M','cal':'solar'},'people':[],'lastPair':None}
with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--no-sandbox'])
    ctx=b.new_context(viewport={'width':W,'height':H},device_scale_factor=2,locale='ko-KR',timezone_id='Asia/Seoul')
    ctx.add_init_script(f"localStorage.setItem('chemitalk.v1', {json.dumps(json.dumps(STATE))});")
    page=ctx.new_page(); page.goto(f'http://127.0.0.1:{PORT}/index.html'); page.wait_for_timeout(1500)
    page.evaluate("() => { const f=document.querySelector('.feed'); const t=document.querySelector(\"[data-idx='5']\"); f.scrollTo({top:t.offsetTop}); }")
    page.wait_for_timeout(800)
    print(json.dumps(page.evaluate("""() => {
      const p=document.querySelector(".page[data-idx='5']");
      const box=(e)=>{const r=e.getBoundingClientRect();return {h:+r.height.toFixed(1), t:+r.top.toFixed(1)}};
      const poster=p.querySelector('.vposter');
      const kids=[...poster.children].map(e=>({cls:e.className, ...box(e), scroll:e.scrollHeight}));
      return {visual: box(p.querySelector('.p-visual')), poster: {...box(poster), scroll: poster.scrollHeight}, kids,
        copy: box(p.querySelector('.p-copy')), body: box(p.querySelector('.p-body')), foot: box(p.querySelector('.p-foot'))};
    }"""), ensure_ascii=False, indent=1))
    b.close()
