#!/usr/bin/env python3
"""Start the editor with its separate character-preparation runtime."""
import os,pathlib,sys
root=pathlib.Path(__file__).resolve().parents[1]
runtime=pathlib.Path.home()/'.local/share/guangcai-character/venv'
python=runtime/('Scripts/python.exe' if os.name=='nt' else 'bin/python')
if not python.exists():
    raise SystemExit('请先按照 README 的人物处理服务安装步骤准备 Python 环境。')
for key in ['NO_PROXY','no_proxy']:
    values=[x for x in os.environ.get(key,'').split(',') if x]
    os.environ[key]=','.join(dict.fromkeys(values+['127.0.0.1','localhost','::1']))
os.execv(str(python),[str(python),str(root/'server.py'),*sys.argv[1:]])
