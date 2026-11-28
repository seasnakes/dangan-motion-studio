import cv2,numpy as np,pathlib,json
root=pathlib.Path(__file__).resolve().parents[1]
cap=cv2.VideoCapture(str(root/'reference/source-60fps.mp4'))
sift=cv2.SIFT_create(nfeatures=4500,contrastThreshold=.025)
# Stable character-card points measured from contact sheets; transforms estimated from pixels.
targets=[('Hajime_Hinata',8.8),('Chiaki_Nanami',11.8),('Sonia_Nevermind',14.4),('Akane_Owari',16.8),('Hiyoko_Saionji',19.8),('Gundham_Tanaka',21.1),('Kazuichi_Soda',22.25),('Mahiru_Koizumi',25),('Nagito_Komaeda',41.5),('Nekomaru_Nidai',43.2),('Ibuki_Mioda',44.8),('Peko_Pekoyama',47.3),('Mikan_Tsumiki',52.7),('Fuyuhiko_Kuzuryuu',54)]
results=[]
for name,t in targets:
 cap.set(cv2.CAP_PROP_POS_MSEC,t*1000);ok,frame=cap.read()
 if not ok:continue
 kt,dt=sift.detectAndCompute(cv2.cvtColor(frame,cv2.COLOR_BGR2GRAY),None)
 rows=[]
 for p,flip in [(p,f) for p in sorted((root/'assets/sprites').glob(name+'-*.webp')) for f in [False,True]]:
  im=cv2.imread(str(p),cv2.IMREAD_UNCHANGED)
  if im is None:continue
  if flip:im=cv2.flip(im,1)
  gray=cv2.cvtColor(im[:,:,:3],cv2.COLOR_BGR2GRAY);mask=im[:,:,3] if im.shape[2]==4 else None
  ks,ds=sift.detectAndCompute(gray,mask)
  if ds is None:continue
  pairs=cv2.BFMatcher().knnMatch(ds,dt,k=2)
  good=[a for a,b in pairs if a.distance<.72*b.distance]
  if len(good)<4:continue
  a=np.float32([ks[x.queryIdx].pt for x in good]);b=np.float32([kt[x.trainIdx].pt for x in good]);m,ins=cv2.estimateAffinePartial2D(a,b,method=cv2.RANSAC,ransacReprojThreshold=3,maxIters=3000)
  if m is None:continue
  count=int(ins.sum());rows.append(dict(file=str(p.relative_to(root)),flip=flip,matches=count,total=len(good),matrix=m.tolist(),size=[im.shape[1],im.shape[0]]))
 rows.sort(key=lambda r:r['matches'],reverse=True)
 print(name,t,[(x['file'].split('/')[-1],x['matches'],x['flip']) for x in rows[:3]],flush=True)
 results.append(dict(character=name,time=t,best=rows[:3]))
(root/'qa/pose-matches.json').write_text(json.dumps(results,indent=2))
