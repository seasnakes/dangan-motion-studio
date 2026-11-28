#!/usr/bin/env python3
"""Local-only editor server with bounded FFmpeg MP4 conversion."""
import argparse, http.server, json, os, pathlib, re, shutil, subprocess, tempfile, urllib.parse
ROOT=pathlib.Path(__file__).resolve().parent
class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self,*args,**kwargs):super().__init__(*args,directory=str(ROOT),**kwargs)
    def send_head(self):
        self._range=None
        path=pathlib.Path(self.translate_path(self.path)).resolve()
        if not path.is_relative_to(ROOT):
            self.send_error(403);return None
        header=self.headers.get('Range')
        if not header or not path.is_file():return super().send_head()
        size=path.stat().st_size
        match=re.fullmatch(r'bytes=(\d*)-(\d*)',header)
        if not match or not any(match.groups()):
            self.send_error(400,'Invalid byte range');return None
        lo,hi=match.groups()
        start=int(lo) if lo else max(0,size-int(hi))
        end=min(int(hi),size-1) if lo and hi else size-1
        if start>end or start>=size:
            self.send_response(416);self.send_header('Content-Range',f'bytes */{size}');self.send_header('Content-Length','0');self.end_headers();return None
        f=path.open('rb');f.seek(start);self._range=end-start+1
        self.send_response(206);self.send_header('Content-Type',self.guess_type(str(path)))
        self.send_header('Accept-Ranges','bytes');self.send_header('Content-Range',f'bytes {start}-{end}/{size}')
        self.send_header('Content-Length',str(self._range));self.end_headers();return f
    def copyfile(self,source,outputfile):
        remaining=self._range
        if remaining is None:return super().copyfile(source,outputfile)
        while remaining:
            data=source.read(min(1024*1024,remaining))
            if not data:break
            outputfile.write(data);remaining-=len(data)
    def do_GET(self):
        if self.path=='/api/health':
            b=json.dumps({'ok':True,'ffmpeg':bool(shutil.which('ffmpeg'))}).encode();self.send_response(200);self.send_header('Content-Type','application/json');self.send_header('Content-Length',str(len(b)));self.end_headers();self.wfile.write(b)
        else:super().do_GET()
    def do_POST(self):
        if urllib.parse.urlsplit(self.path).path=='/api/character':return self.prepare_character()
        if self.path!='/api/encode':return self.send_error(404)
        host=self.headers.get('Host','');origin=self.headers.get('Origin')
        if host not in [f'127.0.0.1:{self.server.server_port}',f'localhost:{self.server.server_port}'] or origin and origin not in [f'http://{host}']:return self.send_error(403,'Local editor origin required')
        try:size=int(self.headers.get('Content-Length','0'))
        except ValueError:return self.send_error(400)
        if not 0<size<=512*1024*1024:return self.send_error(413,'Video must be below 512 MB')
        if not shutil.which('ffmpeg'):return self.send_error(503,'FFmpeg is not installed; use WebM export')
        try:
            with tempfile.TemporaryDirectory(prefix='island-motion-') as tmp:
                src=pathlib.Path(tmp)/'input.webm';dst=pathlib.Path(tmp)/'output.mp4'
                remaining=size
                with src.open('wb') as out:
                    while remaining:
                        chunk=self.rfile.read(min(1024*1024,remaining))
                        if not chunk:raise ValueError('Incomplete upload')
                        out.write(chunk);remaining-=len(chunk)
                result=subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',str(src),'-c:v','libx264','-preset','fast','-crf','18','-pix_fmt','yuv420p','-r','60','-c:a','aac','-b:a','192k','-movflags','+faststart',str(dst)],capture_output=True,timeout=300)
                if result.returncode:raise ValueError('Could not decode this recording')
                self.send_response(200);self.send_header('Content-Type','video/mp4');self.send_header('Content-Length',str(dst.stat().st_size));self.end_headers()
                with dst.open('rb') as inp:shutil.copyfileobj(inp,self.wfile)
        except (ValueError,subprocess.TimeoutExpired) as e:self.send_error(422,str(e))
    def prepare_character(self):
        host=self.headers.get('Host','');origin=self.headers.get('Origin')
        if host not in [f'127.0.0.1:{self.server.server_port}',f'localhost:{self.server.server_port}'] or origin and origin!=f'http://{host}':return self.send_error(403,'Local editor origin required')
        def reply(status,value):
            b=json.dumps(value,ensure_ascii=False).encode();self.send_response(status);self.send_header('Content-Type','application/json; charset=utf-8');self.send_header('Content-Length',str(len(b)));self.end_headers();self.wfile.write(b)
        try:
            size=int(self.headers.get('Content-Length','0'))
            if not 0<size<=20*1024*1024:return reply(413,{'error':'人物图片上限为 20 MB'})
            mode=urllib.parse.parse_qs(urllib.parse.urlsplit(self.path).query).get('background',['auto'])[0]
            if mode not in ['auto','remove','keep']:return reply(400,{'error':'背景选项不正确'})
            from character_service import LOCK,process
            if not LOCK.acquire(blocking=False):return reply(429,{'error':'另一个人物正在处理，请稍后重试'})
            try:
                data=self.rfile.read(size)
                if len(data)!=size:raise ValueError('图片上传不完整')
                result=process(data,mode)
            finally:LOCK.release()
            reply(200,result)
        except ImportError:return reply(503,{'error':'人物处理组件未安装，请按 README 启动人物处理服务'})
        except Exception as e:
            print('Character preparation:',type(e).__name__,str(e),flush=True)
            reply(422,{'error':str(e) if isinstance(e,ValueError) else '人物处理失败，请检查服务或使用保留原图重试'})
    def log_message(self,fmt,*args):
        if self.command=='POST':super().log_message(fmt,*args)
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--port',type=int,default=8766);a=p.parse_args()
    print(f'ISLAND / MOTION: http://127.0.0.1:{a.port}',flush=True)
    http.server.ThreadingHTTPServer(('127.0.0.1',a.port),Handler).serve_forever()
