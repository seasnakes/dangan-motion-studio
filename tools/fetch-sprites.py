import urllib.request,urllib.parse,hashlib,concurrent.futures,pathlib,json,time
root=pathlib.Path(__file__).resolve().parents[1]
names=['Hajime_Hinata','Chiaki_Nanami','Sonia_Nevermind','Akane_Owari','Hiyoko_Saionji','Gundham_Tanaka','Kazuichi_Soda','Mahiru_Koizumi','Teruteru_Hanamura','Nagito_Komaeda','Nekomaru_Nidai','Ibuki_Mioda','Peko_Pekoyama','Mikan_Tsumiki','Fuyuhiko_Kuzuryuu']
def get(task):
 n,k=task;name=f'{n}_Fullbody_Sprite_{k:02}.png' if n=='Hajime_Hinata' else f'{n}_Fullbody_Sprite_({k}).png'
 h=hashlib.md5(name.encode()).hexdigest();url=f'https://static.wikia.nocookie.net/danganronpa/images/{h[0]}/{h[:2]}/'+urllib.parse.quote(name)+'/revision/latest'
 out=root/'assets/sprites'/f'{n}-{k}.webp'
 if out.exists():return {'character':n,'pose':k,'file':str(out.relative_to(root)),'source':url}
 try:
  with urllib.request.urlopen(url,timeout=18) as r:
   typ=r.headers.get('Content-Type','');data=r.read()
   if not typ.startswith('image/'):raise ValueError('Not image')
   out.write_bytes(data)
  return {'character':n,'pose':k,'file':str(out.relative_to(root)),'source':url}
 except Exception as e:return {'character':n,'pose':k,'error':str(e)}
with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
 result=[]
 for i,v in enumerate(ex.map(get,[(n,k) for n in names for k in range(1,21)])):
  result.append(v)
  if (i+1)%20==0:print(v['character'],'downloaded',sum('file' in x for x in result[-20:]),flush=True)
(root/'assets/sprites/manifest.json').write_text(json.dumps(result,indent=2))
print('Complete',sum('file' in v for v in result),len(result))
