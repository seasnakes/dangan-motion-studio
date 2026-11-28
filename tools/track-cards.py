import cv2,numpy as np,pathlib,json,time
root=pathlib.Path(__file__).resolve().parents[1]
# Frame intervals refer to the user-supplied local 4K movie. Match matrices are estimated, not exact ground truth.
tracks=[('c0','Hajime_Hinata',16,False,6.78,9.48),('c1','Chiaki_Nanami',7,False,9.48,12.18),('c2','Sonia_Nevermind',8,False,12.18,14.88),('c3','Akane_Owari',14,False,14.88,17.65),('c4','Hiyoko_Saionji',20,False,17.65,20.37),('c5','Gundham_Tanaka',13,False,20.37,21.57),('c6','Kazuichi_Soda',11,False,21.57,23.10),('c7','Mahiru_Koizumi',2,False,23.10,25.90),('c9','Nagito_Komaeda',2,True,39.75,42.48),('c10','Nekomaru_Nidai',1,False,42.48,43.77),('c11','Ibuki_Mioda',18,False,43.77,45.13),('c12','Peko_Pekoyama',1,False,45.13,47.77),('c13','Mikan_Tsumiki',10,False,50.67,53.30),('c14','Fuyuhiko_Kuzuryuu',1,False,53.30,54.62),('c15','The_Ultimate_Imposter',1,False,54.62,56.08)]
cap=cv2.VideoCapture(str(root/'reference/source-60fps.mp4'));sift=cv2.SIFT_create(nfeatures=2500,contrastThreshold=.028);out=[]
for cid,name,pose,flip,start,end in tracks:
 p=root/f'assets/sprites/{name}-{pose}.webp';im=cv2.imread(str(p),cv2.IMREAD_UNCHANGED)
 if im is None:continue
 if flip:im=cv2.flip(im,1)
 ks,ds=sift.detectAndCompute(cv2.cvtColor(im[:,:,:3],cv2.COLOR_BGR2GRAY),im[:,:,3] if im.shape[2]==4 else None)
 vals=[];startframe=round(start*60);endframe=round(end*60);cap.set(cv2.CAP_PROP_POS_FRAMES,startframe)
 for f in range(startframe,endframe):
  ok,frame=cap.read()
  if not ok:break
  if (f-startframe)%2:continue
  kt,dt=sift.detectAndCompute(cv2.cvtColor(frame,cv2.COLOR_BGR2GRAY),None)
  if dt is None:continue
  good=[a for a,b in cv2.BFMatcher().knnMatch(ds,dt,k=2) if a.distance<.72*b.distance]
  if len(good)<7:continue
  a=np.float32([ks[x.queryIdx].pt for x in good]);b=np.float32([kt[x.trainIdx].pt for x in good]);m,ins=cv2.estimateAffinePartial2D(a,b,method=cv2.RANSAC,ransacReprojThreshold=2.3,maxIters=1800)
  if m is None or ins.sum()<7:continue
  scale=np.hypot(m[0,0],m[0,1]);angle=np.arctan2(m[1,0],m[0,0])
  if not .15<scale<8:continue
  vals.append({'t':round(f/60,5),'m':m.round(5).tolist(),'n':int(ins.sum())})
 row=dict(castId=cid,file=str(p.relative_to(root)),flip=flip,start=start,end=end,size=[im.shape[1],im.shape[0]],samples=vals)
 out.append(row);print(cid,name,len(vals),'/',int((endframe-startframe)/2),flush=True)
(root/'assets/card-tracks.json').write_text(json.dumps({'fps':60,'trackingSampleRate':30,'coordinateSize':[960,540],'method':'SIFT + RANSAC affine, unobserved intervals require manual verification','tracks':out},separators=(',',':')))
