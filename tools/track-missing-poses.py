import cv2,numpy as np,pathlib,json
cv2.setNumThreads(2);root=pathlib.Path(__file__).resolve().parents[1];sift=cv2.SIFT_create(nfeatures=4500,contrastThreshold=.02);bf=cv2.BFMatcher();cap=cv2.VideoCapture(str(root/'reference/source-60fps.mp4'))
candidates={}
for cid,name in [(2,'Sonia_Nevermind'),(8,'Teruteru_Hanamura')]:
 rows=[]
 for f in (root/'assets/sprites').glob(name+'-*.webp'):
  im=cv2.imread(str(f),cv2.IMREAD_UNCHANGED)
  for flip in [False,True]:
   a=cv2.flip(im,1) if flip else im;ks,ds=sift.detectAndCompute(cv2.cvtColor(a[:,:,:3],cv2.COLOR_BGR2GRAY),a[:,:,3]);rows.append(dict(file=str(f.relative_to(root)),flip=flip,size=[im.shape[1],im.shape[0]],points=np.float32([x.pt for x in ks]),des=ds))
 candidates[cid]=rows
def match(src,pts,ds):
 if ds is None or len(ds)<2:return None
 pairs=bf.knnMatch(src['des'],ds,k=2);good=[x[0] for x in pairs if len(x)==2 and x[0].distance<.76*x[1].distance]
 if len(good)<6:return None
 pa=np.float32([src['points'][x.queryIdx] for x in good]);pb=np.float32([pts[x.trainIdx] for x in good]);m,ins=cv2.estimateAffinePartial2D(pa,pb,method=cv2.RANSAC,ransacReprojThreshold=2.8,maxIters=2500)
 if m is None or ins.sum()<6:return None
 scale=np.hypot(m[0,0],m[1,0]);span=np.ptp(pb[ins.ravel().astype(bool)],axis=0)
 if not .025<scale<18 or min(span)<14:return None
 return dict(n=int(ins.sum()),m=m.round(5).tolist())
path=root/'assets/scene-motion.json';add=[]
for key,cid,start,end,t in [(14,2,34.33,35.30,34.8),(15,2,35.17,37.02,36.0),(13,8,32.32,32.95,32.58)]:
 cap.set(cv2.CAP_PROP_POS_MSEC,t*1000);_,frame=cap.read();k,ds=sift.detectAndCompute(cv2.cvtColor(frame,cv2.COLOR_BGR2GRAY),None);pts=np.float32([x.pt for x in k]);rank=[]
 for src in candidates[cid]:
  h=match(src,pts,ds)
  if h:rank.append((h['n'],src))
 if not rank:print('MISSING',key,cid,flush=True);continue
 rank.sort(key=lambda x:x[0],reverse=True);src=rank[0][1];print('pose',key,src['file'],rank[0][0],flush=True);samples=[];cap.set(cv2.CAP_PROP_POS_FRAMES,round(start*60))
 for f in range(round(start*60),round(end*60)):
  ok,frame=cap.read()
  if not ok:break
  if f%3:continue
  k,ds=sift.detectAndCompute(cv2.cvtColor(frame,cv2.COLOR_BGR2GRAY),None);pts=np.float32([x.pt for x in k]);h=match(src,pts,ds)
  if h:samples.append({'t':round(f/60,5),**h})
 add.append((key,dict(castId='c'+str(cid),file=src['file'],flip=src['flip'],size=src['size'],samples=samples)))
(root/'qa/missing-pose-tracks.json').write_text(json.dumps(add,separators=(',',':')))
