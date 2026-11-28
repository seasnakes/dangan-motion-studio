import urllib.request,urllib.parse,hashlib,concurrent.futures,pathlib,json
root=pathlib.Path(__file__).resolve().parents[1]
def get(task):
 n,k=task;name=f'{n}_Fullbody_Sprite_({k}).png';h=hashlib.md5(name.encode()).hexdigest();url=f'https://static.wikia.nocookie.net/danganronpa/images/{h[0]}/{h[:2]}/'+urllib.parse.quote(name)+'/revision/latest';out=root/'assets/sprites'/f'{n}-{k}.webp'
 try:
  with urllib.request.urlopen(url,timeout=12) as r:
   if not r.headers.get('Content-Type','').startswith('image/'):return None
   out.write_bytes(r.read())
  return {'character':n,'pose':k,'file':str(out.relative_to(root)),'source':url}
 except Exception:return None
with concurrent.futures.ThreadPoolExecutor(max_workers=5) as ex: rows=[x for x in ex.map(get,[('Sonia_Nevermind',k) for k in range(21,47)]+[('Teruteru_Hanamura',k) for k in range(21,37)]) if x]
p=root/'assets/sprites/manifest.json';old=json.loads(p.read_text());p.write_text(json.dumps(old+rows,indent=2));print('additional poses',len(rows))
