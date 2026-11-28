import cv2,numpy as np,json,pathlib
root=pathlib.Path(__file__).resolve().parents[1];cap=cv2.VideoCapture(str(root/'reference/source-60fps.mp4'))
ranges=[(0,6.78,9.48),(1,9.48,12.18),(2,12.18,14.88),(3,14.88,17.65),(4,17.65,20.37),(5,20.37,21.57),(6,21.57,23.10),(7,23.10,25.90),(9,39.75,42.48),(10,42.48,43.77),(11,43.77,45.13),(12,45.13,47.77),(13,50.67,53.30),(14,53.30,54.62),(15,54.62,56.08)]
rows=[]
for cid,start,end in ranges:
 cap.set(cv2.CAP_PROP_POS_FRAMES,round(start*60));samples=[]
 for f in range(round(start*60),round(end*60)):
  ok,fr=cap.read()
  if not ok:break
  hsv=cv2.cvtColor(fr,cv2.COLOR_BGR2HSV)
  # Original star colors vary on the first cards; later all are yellow.
  hues=[(24,38),(142,173),(30,48),(2,23)][cid] if cid<4 else (24,38)
  mask=cv2.inRange(hsv,np.array([hues[0],100,140]),np.array([hues[1],255,255]))
  cs,hierarchy=cv2.findContours(mask,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_SIMPLE);stars=[]
  for idx,c in enumerate(cs):
   if hierarchy is not None and hierarchy[0][idx][3]>=0:continue
   child=hierarchy[0][idx][2] if hierarchy is not None else -1
   hole_area=0
   while child>=0:
    hole_area+=cv2.contourArea(cs[child]);child=hierarchy[0][child][0]
   area=cv2.contourArea(c)
   if not 65<area<60000 or hole_area>area*.045:continue
   hull=cv2.convexHull(c);ha=cv2.contourArea(hull)
   if ha<1:continue
   solidity=area/ha;x,y,w,h=cv2.boundingRect(c)
   if not .37<solidity<.84 or not .35<w/h<2.6 or not 12<w<550:continue
   poly=cv2.approxPolyDP(c,.011*cv2.arcLength(c,True),True).reshape(-1,2)
   if not 7<=len(poly)<=22:continue
   # Preserve measured silhouettes (including clipped stars) as vectors, not baked reference pixels.
   stars.append(poly.tolist())
  yellow=cv2.inRange(hsv,np.array([24,180,170]),np.array([38,255,255]));coverage=float(np.mean(yellow>0))
  samples.append({'t':round(f/60,5),'stars':stars,'yellowCoverage':round(coverage,4)})
 rows.append({'castId':'c'+str(cid),'start':start,'end':end,'samples':samples})
 print(cid,len(samples),sum(len(x['stars']) for x in samples),flush=True)
(root/'assets/card-effects.json').write_text(json.dumps({'fps':60,'coordinateSize':[960,540],'method':'HSV silhouette geometry from reference, color and shadow rendered independently','tracks':rows},separators=(',',':')))
