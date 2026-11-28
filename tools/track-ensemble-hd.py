import cv2,numpy as np,pathlib,json,pickle
cv2.setNumThreads(3);root=pathlib.Path(__file__).resolve().parents[1];sift=cv2.SIFT_create(nfeatures=6000,contrastThreshold=.017);bf=cv2.BFMatcher();features=pickle.loads((root/'qa/sprite-features.pkl').read_bytes());cap=cv2.VideoCapture(str(root/'reference/ensemble-hd.mp4'))
def match(src,kp,ds):
 if ds is None or len(ds)<2:return None
 pairs=bf.knnMatch(src['des'],ds,k=2);good=[x[0] for x in pairs if len(x)==2 and x[0].distance<.76*x[1].distance]
 if len(good)<7:return None
 a=np.float32([src['points'][x.queryIdx] for x in good]);b=np.float32([kp[x.trainIdx].pt for x in good]);m,ins=cv2.estimateAffinePartial2D(a,b,method=cv2.RANSAC,ransacReprojThreshold=4,maxIters=2500)
 if m is None or ins.sum()<7:return None
 used=ins[:,0].astype(bool);span=np.ptp(b[used],axis=0);scale=np.hypot(m[0,0],m[0,1]);source_span=np.ptp(a[used],axis=0)
 if not .025<scale<15 or min(span)<5 or np.prod(span)<160 or min(source_span)<12:return None
 m/=2;return dict(n=int(ins.sum()),m=m.round(5).tolist())
frames=[]
for t in np.arange(.25,3.05,.18):
 cap.set(cv2.CAP_PROP_POS_MSEC,t*1000);ok,fr=cap.read()
 if ok:
  kp,ds=sift.detectAndCompute(cv2.cvtColor(fr,cv2.COLOR_BGR2GRAY),None);frames.append((t,kp,ds))
choices={}
for cid in range(16):
 best=None
 for src in features[cid]:
  hits=[match(src,kp,ds) for t,kp,ds in frames];score=sum(sorted([h['n'] for h in hits if h],reverse=True)[:3])
  if score and (best is None or score>best[0]):best=(score,src)
 if best:choices[cid]=best[1];print(cid,best[0],best[1]['file'],flush=True)
rows={cid:{'castId':'c'+str(cid),'file':v['file'],'flip':v['flip'],'size':v['size'],'samples':[]} for cid,v in choices.items()}
cap.set(cv2.CAP_PROP_POS_FRAMES,0)
for f in range(194):
 ok,fr=cap.read()
 if not ok:break
 if f%3:continue
 kp,ds=sift.detectAndCompute(cv2.cvtColor(fr,cv2.COLOR_BGR2GRAY),None)
 for cid,v in choices.items():
  hit=match(v,kp,ds)
  if hit:rows[cid]['samples'].append({'t':round(64.22+f/60,5),**hit})
p=root/'assets/scene-motion.json';data=json.loads(p.read_text());data['scenes']=[x for x in data['scenes'] if x['key']!=31]+[dict(key=31,start=64.22,end=67.45,layers=list(rows.values()))];p.write_text(json.dumps(data,separators=(',',':')))
print('DONE',[(r['castId'],len(r['samples'])) for r in rows.values()],flush=True)
