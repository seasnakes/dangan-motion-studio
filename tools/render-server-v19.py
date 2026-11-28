#!/usr/bin/env python3
import http.server,json,pathlib,threading,urllib.parse
ROOT=pathlib.Path(__file__).resolve().parent.parent
OUT=ROOT/'exports';OUT.mkdir(exist_ok=True)
VIDEO=OUT/'token-island-v19.h264'
STATE={'chunks':0,'bytes':0,'finished':False}
lock=threading.Lock()
class Handler(http.server.SimpleHTTPRequestHandler):
 def __init__(self,*a,**kw):super().__init__(*a,directory=str(ROOT),**kw)
 def do_POST(self):
  route=urllib.parse.urlparse(self.path)
  if self.headers.get('Host')!='127.0.0.1:8819' or self.headers.get('Origin')!='http://127.0.0.1:8819':return self.send_error(403)
  n=int(self.headers.get('Content-Length','0'))
  if n<1 or n>64*1024*1024:return self.send_error(413)
  data=self.rfile.read(n)
  with lock:
   if route.path=='/render/chunk':
    seq=int(urllib.parse.parse_qs(route.query)['seq'][0])
    if seq!=STATE['chunks']:return self.send_error(409)
    with VIDEO.open('wb' if seq==0 else 'ab') as f:f.write(data)
    STATE['chunks']+=1;STATE['bytes']+=len(data)
   elif route.path=='/render/finish':
    meta=json.loads(data);(OUT/'render-v19.json').write_text(json.dumps(meta,ensure_ascii=False,indent=2));STATE['finished']=True
   else:return self.send_error(404)
  self.send_response(200);self.send_header('Content-Length','2');self.end_headers();self.wfile.write(b'OK')
 def do_GET(self):
  if self.path=='/render/status':
   data=json.dumps(STATE).encode();self.send_response(200);self.send_header('Content-Type','application/json');self.send_header('Content-Length',str(len(data)));self.end_headers();self.wfile.write(data)
  else:super().do_GET()
 def log_message(self,*a):pass
if __name__=='__main__':print('Render receiver ready on loopback 8819',flush=True);http.server.ThreadingHTTPServer(('127.0.0.1',8819),Handler).serve_forever()
