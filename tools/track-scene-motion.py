"""Measure editable sprite transforms from the reference. Pixels are never exported as scene layers."""
import cv2,numpy as np,pathlib,json,math,time,pickle
cv2.setNumThreads(3)
root=pathlib.Path(__file__).resolve().parents[1];sift=cv2.SIFT_create(nfeatures=3000,contrastThreshold=.026);bf=cv2.BFMatcher()
names=['Hajime_Hinata','Chiaki_Nanami','Sonia_Nevermind','Akane_Owari','Hiyoko_Saionji','Gundham_Tanaka','Kazuichi_Soda','Mahiru_Koizumi','Teruteru_Hanamura','Nagito_Komaeda','Nekomaru_Nidai','Ibuki_Mioda','Peko_Pekoyama','Mikan_Tsumiki','Fuyuhiko_Kuzuryuu','The_Ultimate_Imposter','Usami']
# Intervals include transition handles. Character identities come from inspection, not automatic face recognition.
scenes=[(11,28.67,30.28,[13,9,14]),(12,30.28,31.65,[10]),(13,31.5,34.45,[4,11,8,0,7]),(14,34.33,35.30,[2,1]),(15,35.17,37.02,[2,1]),(16,36.72,38.35,[6,5,12]),(17,38.15,39.95,[15,16]),(22,47.77,50.67,[16]),(27,56.75,58.50,[16]),(28,58.45,61.78,[16]),(29,61.62,63.12,[1,13,9,14]),(30,62.85,64.40,[10,11,8,12]),(31,64.22,67.44,list(range(16)))]
cap=cv2.VideoCapture(str(root/'reference/source-60fps.mp4'))
feature_cache=root/'qa/sprite-features.pkl'
features=pickle.loads(feature_cache.read_bytes()) if feature_cache.exists() else {}
for cid in sorted(set(i for _,_,_,ids in scenes for i in ids)):
 if cid in features:continue
 files=list((root/'assets/sprites').glob(names[cid]+'-*.webp')) if cid<16 else [root/'assets/usami.webp']
 entries=[]
 for p in files:
  im=cv2.imread(str(p),cv2.IMREAD_UNCHANGED)
  if im is None:continue
  for flip in [False,True]:
   a=cv2.flip(im,1) if flip else im
   pts,ds=sift.detectAndCompute(cv2.cvtColor(a[:,:,:3],cv2.COLOR_BGR2GRAY),a[:,:,3] if a.shape[2]==4 else None)
   if ds is not None:entries.append(dict(file=str(p.relative_to(root)),flip=flip,size=[a.shape[1],a.shape[0]],points=np.float32([k.pt for k in pts]),des=ds))
 features[cid]=entries
 print('features',cid,len(entries),flush=True)
feature_cache.write_bytes(pickle.dumps(features))
def match(src,pts,ds,min_inliers=7):
 if ds is None or len(ds)<2:return None
 pairs=bf.knnMatch(src['des'],ds,k=2);good=[pair[0] for pair in pairs if len(pair)==2 and pair[0].distance<.72*pair[1].distance]
 if len(good)<min_inliers:return None
 pa=np.float32([src['points'][a.queryIdx] for a in good]);pb=np.float32([pts[a.trainIdx] for a in good]);m,inl=cv2.estimateAffinePartial2D(pa,pb,method=cv2.RANSAC,ransacReprojThreshold=2.4,maxIters=1600)
 if m is None or inl.sum()<min_inliers:return None
 used=inl[:,0].astype(bool);count=int(used.sum());scale=float(np.hypot(m[0,0],m[0,1]));span=np.ptp(pb[used],axis=0)
 if not .035<scale<12 or min(span)<4 or np.prod(span)<60:return None
 err=float(np.mean(np.linalg.norm(pa[used]@m[:,:2].T+m[:,2]-pb[used],axis=1)))
 return {'n':count,'m':m.round(5).tolist(),'error':round(err,3),'span':span.tolist()}
allrows=json.loads((root/'assets/scene-motion.json').read_text())['scenes'] if (root/'assets/scene-motion.json').exists() else []
for key,start,end,ids in scenes:
 if any(r['key']==key for r in allrows):continue
 frames=[]
 for t in np.arange(start+.12,end-.06,.18):
  cap.set(cv2.CAP_PROP_POS_MSEC,t*1000);ok,fr=cap.read()
  if not ok:continue
  kp,ds=sift.detectAndCompute(cv2.cvtColor(fr,cv2.COLOR_BGR2GRAY),None);frames.append((t,np.float32([k.pt for k in kp]),ds))
 chosen={}
 for cid in ids:
  ranked=[]
  # Pose matching at several moments preserves scene-specific expressions while replacements still use the user's global sprite.
  for src in features[cid]:
   scores=[]
   for t,kp,ds in frames[::max(1,len(frames)//5)]:
    hit=match(src,kp,ds)
    if hit:scores.append(hit['n'])
   if scores:ranked.append((sum(sorted(scores,reverse=True)[:3]),src))
  ranked.sort(key=lambda x:x[0],reverse=True)
  if not ranked:print('no pose',key,cid,flush=True);continue
  chosen[cid]=ranked[0][1]
  print('pose',key,cid,chosen[cid]['file'],chosen[cid]['flip'],ranked[0][0],flush=True)
 rows={cid:dict(castId='c'+str(cid),file=src['file'],flip=src['flip'],size=src['size'],samples=[]) for cid,src in chosen.items()}
 cap.set(cv2.CAP_PROP_POS_FRAMES,round(start*60))
 for f in range(round(start*60),round(end*60)):
  ok,fr=cap.read()
  if not ok:break
  if f%4:continue
  kp,ds=sift.detectAndCompute(cv2.cvtColor(fr,cv2.COLOR_BGR2GRAY),None);pts=np.float32([k.pt for k in kp])
  for cid,src in chosen.items():
   hit=match(src,pts,ds)
   if hit:rows[cid]['samples'].append({'t':round(f/60,5),**hit})
 for row in rows.values():
  vals=row['samples']
  # Reject low support jump-outs. Transitions with no reliable observations are authored separately.
  clean=[]
  for i,v in enumerate(vals):
   m=np.array(v['m']);sc=np.hypot(m[0,0],m[0,1]);center=m[:,:2]@np.array(row['size'])/2+m[:,2]
   if not -2500<center[0]<3500 or not -3500<center[1]<5000:continue
   if 0<i<len(vals)-1 and v['n']<12:
    pa=np.array(vals[i-1]['m']);pb=np.array(vals[i+1]['m']);sa=np.hypot(pa[0,0],pa[0,1]);sb=np.hypot(pb[0,0],pb[0,1])
    if sc>max(sa,sb)*2.3 or sc<min(sa,sb)/2.3:continue
   clean.append(v)
  row['samples']=clean
  print('track',key,row['castId'],len(clean),flush=True)
 allrows.append(dict(key=key,start=start,end=end,layers=list(rows.values())))
 (root/'assets/scene-motion.json').write_text(json.dumps({'coordinateSize':[960,540],'sampleRate':15,'method':'SIFT affine estimates; transitions filled separately, confidence retained','scenes':allrows},separators=(',',':')))
print('DONE',len(allrows),flush=True)
