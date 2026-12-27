# Máy chủ tĩnh giả khung trang riêng tư: cấm mọi fetch (connect-src 'none') và nhốt game trong khung cách ly khác nguồn.
import http.server, sys, urllib.parse as u, functools
import os
ROOT=os.path.abspath(os.path.dirname(__file__)+'/../..')
CSP="default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'none'; media-src data: blob:; worker-src blob:"
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
    def do_GET(self):
        p=u.urlparse(self.path)
        if p.path=='/me':
            q=dict(u.parse_qsl(p.query)); sb=q.get('sb','allow-scripts'); st=q.get('st','width:100%;height:100%')
            b=f"""<!doctype html><meta name=viewport content="width=device-width,initial-scale=1"><style>html,body{{margin:0;height:100%}}iframe{{border:0;display:block;{st}}}</style><iframe id=f sandbox="{sb}" src="http://localhost:8791/{q.get('g','')}index.html{q.get('x','')}"></iframe><script>setTimeout(()=>{{{q.get('js','')}}},{q.get('ms','3000')})</script>""".encode()
            self.send_response(200); self.send_header('Content-Type','text/html; charset=utf-8'); self.end_headers(); self.wfile.write(b); return
        super().do_GET()
    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin','*'); self.send_header('Cache-Control','no-store'); self.send_header('X-Content-Type-Options','nosniff')
        if self.path.split('?')[0].endswith('index.html'): self.send_header('Content-Security-Policy',CSP)
        super().end_headers()
http.server.ThreadingHTTPServer(('127.0.0.1',8791),functools.partial(H,directory=ROOT)).serve_forever()