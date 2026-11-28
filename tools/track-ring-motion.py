import cv2,numpy as np,json,pathlib
root=pathlib.Path(__file__).resolve().parents[1];cap=cv2.VideoCapture(str(root/'reference/source-60fps.mp4'));cv2.setNumThreads(2)
ranges=[(0,6.78),(1,9.48),(2,12.18),(3,14.88),(4,17.65),(7,23.10),(9,39.75),(12,45.13),(13,50.67)];rows=[]
for cid,start in ranges:
 vals=[]
 for f in range(round((start+.12)*60),round((start+1.32)*60),2):
  cap.set(cv2.CAP_PROP_POS_FRAMES,f);ok,fr=cap.read()
  if not ok:continue
  hsv=cv2.cvtColor(fr,cv2.COLOR_BGR2HSV)
  if cid in [0,7]:mask=cv2.inRange(hsv,np.array([24,150,140]),np.array([38,255,255]))
  elif cid==12:mask=cv2.inRange(hsv,np.array([0,160,100]),np.array([8,255,255]))|cv2.inRange(hsv,np.array([173,160,100]),np.array([179,255,255]))
  elif cid==13:mask=cv2.inRange(hsv,np.array([99,130,120]),np.array([119,255,255]))
  elif cid==3:mask=cv2.inRange(hsv,np.array([3,70,100]),np.array([20,245,255]))
  else:mask=cv2.inRange(hsv,np.array([135,70,100]),np.array([175,255,255]))
  cir=cv2.HoughCircles(cv2.GaussianBlur(mask,(7,7),1.3),cv2.HOUGH_GRADIENT,dp=1.3,minDist=40,param1=100,param2=42,minRadius=25,maxRadius=300)
  rings=[]
  if cir is not None:
   for x,y,r in sorted(cir[0],key=lambda v:v[2],reverse=True):
    x,y,r=float(x),float(y),float(r)
    if any(np.hypot(x-a[0],y-a[1])<40 for a in rings):continue
    # Outer boundary: the ring color must occupy the inner side of most of the circumference.
    ang=np.linspace(0,2*np.pi,100);px=np.rint(x+np.cos(ang)*(r-5)).astype(int);py=np.rint(y+np.sin(ang)*(r-5)).astype(int);valid=(px>=0)&(px<960)&(py>=0)&(py<540)
    hit=np.mean(mask[py[valid],px[valid]]>0) if valid.sum()>20 else 0
    if hit<.55:continue
    rings.append([round(x,2),round(y,2),round(r,2)])
   rings=rings[:5]
  contours,hier=cv2.findContours(mask,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_SIMPLE);shapes=[]
  if hier is not None:
   for i,cont in enumerate(contours):
    if hier[0][i][3]>=0:continue
    area=cv2.contourArea(cont);xx,yy,ww,hh=cv2.boundingRect(cont)
    if area<550 or min(ww,hh)<30 or max(ww,hh)/min(ww,hh)>7:continue
    poly=cv2.approxPolyDP(cont,1.2,True).reshape(-1,2).tolist();holes=[];child=hier[0][i][2]
    while child>=0:
     if cv2.contourArea(contours[child])>50:holes.append(cv2.approxPolyDP(contours[child],1,True).reshape(-1,2).tolist())
     child=hier[0][child][0]
    shapes.append({'outer':poly,'holes':holes})
  vals.append({'t':round(f/60,5),'rings':rings,'shapes':shapes})
 rows.append({'castId':'c'+str(cid),'start':start,'samples':vals});print(cid,len(vals),sum(bool(x['rings']) for x in vals),flush=True)
(root/'assets/ring-motion.json').write_text(json.dumps({'method':'HSV + outer-circle fit, partial/occluded circles may be absent','tracks':rows},separators=(',',':')))
