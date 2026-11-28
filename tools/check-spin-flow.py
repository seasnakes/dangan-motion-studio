import cv2,numpy as np,math,json
cv2.setNumThreads(2);cap=cv2.VideoCapture('reference/source-60fps.mp4');start=36.8;cap.set(cv2.CAP_PROP_POS_FRAMES,round(start*60));ok,fr=cap.read();prev=cv2.cvtColor(fr,cv2.COLOR_BGR2GRAY);out=[]
for n in range(1,100):
 ok,fr=cap.read()
 if not ok:break
 gray=cv2.cvtColor(fr,cv2.COLOR_BGR2GRAY);p=cv2.goodFeaturesToTrack(prev,1000,.01,6);q,st,err=cv2.calcOpticalFlowPyrLK(prev,gray,p,None,winSize=(31,31),maxLevel=4);back,st2,err2=cv2.calcOpticalFlowPyrLK(gray,prev,q,None,winSize=(31,31),maxLevel=4);valid=(st.ravel()>0)&(st2.ravel()>0)&(np.linalg.norm(p-back,axis=2).ravel()<2.5);
 if valid.sum()<8:prev=gray;continue
 m,ins=cv2.estimateAffinePartial2D(np.ascontiguousarray(p[valid].reshape(-1,2)),np.ascontiguousarray(q[valid].reshape(-1,2)),method=cv2.RANSAC,ransacReprojThreshold=3,maxIters=2000)
 if m is not None:out.append(dict(t=round(start+n/60,5),angle=math.degrees(math.atan2(m[1,0],m[0,0])),scale=float(np.hypot(m[0,0],m[1,0])),n=int(ins.sum())))
 prev=gray
json.dump(out,open('qa/spin-flow-v3.json','w'),indent=2)
for a,b in [(37.3333,37.5334),(37.6666,37.8667),(38,38.2001)]:
 vals=[v for v in out if a<v['t']<=b];print(a,b,'sum',sum(v['angle'] for v in vals),[(v['t'],round(v['angle'],1),v['n']) for v in vals])
