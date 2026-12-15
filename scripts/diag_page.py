import functools, http.server, json, os, pathlib, socketserver, sys, threading
_SYSLIBS='/workspace/.local/syslibs/usr/lib/x86_64-linux-gnu'
if os.path.isdir(_SYSLIBS): os.environ['LD_LIBRARY_PATH']=_SYSLIBS
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path('/workspace/work/saju-mbti/mvp')
W=int(sys.argv[1]); H=int(sys.argv[2]); IDX=sys.argv[3]; TAB=sys.argv[4] if len(sys.argv)>4 else 'chemi'
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=socketserver.TCPServer(('127.0.0.1',0),functools.partial(Q,directory=str(ROOT)))
threading.Thread(target=srv.serve_forever,daemon=True).start(); PORT=srv.server_address[1]
STATE={'me':{'name':'종구','birth':'1987-06-17','time':'09:00','gender':'M','cal':'solar'},
 'people':[{'id':'p1','name':'김대리','birth':'1990-03-02','time':'11:30','gender':'M','relation':'동료','cal':'solar'}],
 'lastPair':{'aId':'me','bId':'p1'}}
with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--no-sandbox'])
    ctx=b.new_context(viewport={'width':W,'height':H},device_scale_factor=2,locale='ko-KR',timezone_id='Asia/Seoul')
    ctx.add_init_script(f"localStorage.setItem('chemitalk.v1', {json.dumps(json.dumps(STATE))});")
    page=ctx.new_page(); page.goto(f'http://127.0.0.1:{PORT}/index.html'); page.wait_for_timeout(1500)
    page.evaluate("(a) => { const app=window.__chemi.app; app.tab=a.t; if(a.t==='chemi'){app.ui.pairOpen=true; location.hash='#chemi/p1';} else location.hash='#'+a.t; window.__chemi.render(); }", {'t':TAB})
    page.wait_for_timeout(800)
    print(json.dumps(page.evaluate("""(idx) => {
      const p=document.querySelector(`.page[data-idx='${idx}']`);
      if(!p) return {err:'no page'};
      const box=(e)=>{const r=e.getBoundingClientRect();return {h:+r.height.toFixed(1)}};
      const kids=[...p.children].map(e=>({cls:e.className, ...box(e)}));
      const poster=p.querySelector('.vposter');
      const posterKids=poster?[...poster.children].map(e=>({cls:e.className,...box(e),scroll:e.scrollHeight})):null;
      return {page:{...box(p), scroll:p.scrollHeight, client:p.clientHeight}, kids, poster:poster?{...box(poster),scroll:poster.scrollHeight}:null, posterKids};
    }""", IDX), ensure_ascii=False, indent=1))
    b.close()
