"""Produce smooth editable transforms and analytic vector-effect parameters.
Reference contours are used only to estimate parameters, never as rendered paths.
"""
import json,math,pathlib,cv2,numpy as np
from scipy.optimize import linear_sum_assignment
root=pathlib.Path(__file__).resolve().parents[1]
def read(p):return json.loads((root/p).read_text())
def write(p,d):(root/p).write_text(json.dumps(d,separators=(',',':')))
def params(samples):
 arr=[]
 for v in samples:
  m=np.array(v['m']);arr.append([math.log(max(1e-6,np.hypot(m[0,0],m[1,0]))),math.atan2(m[1,0],m[0,0]),m[0,2],m[1,2]])
 a=np.array(arr);a[:,1]=np.unwrap(a[:,1]);return a
def irls(t,y,at,degree=2,weights=None):
 x=t-at;X=np.stack([x**i for i in range(degree+1)],axis=1);w=np.ones(len(t)) if weights is None else weights.copy()
 for _ in range(6):
  b=np.linalg.lstsq(X*w[:,None],y*w,rcond=None)[0];res=y-X@b;mad=max(np.median(np.abs(res-np.median(res)))*1.4826,1e-5);robust=np.minimum(1,1.4*mad/np.maximum(np.abs(res),1e-8));w=robust if weights is None else robust*weights
 return b[0]
def rebuild(row,new):
 for v,p in zip(row['samples'],new):
  sc=math.exp(p[0]);co=sc*math.cos(p[1]);si=sc*math.sin(p[1]);v['m']=[[round(co,6),round(-si,6),round(p[2],5)],[round(si,6),round(co,6),round(p[3],5)]]
 row['stabilization']='Robust fit in decomposed scale/angle/translation; original samples retained in qa/before-motion-v3'
cards=read('qa/before-motion-v3/card-tracks.json');metrics={}
for row in cards['tracks']:
 old=params(row['samples']);ts=np.array([v['t'] for v in row['samples']]);out=old.copy();cid=row['castId'];start=row['start'];end=row['end'];long=end-start>2
 main=start+(1.48 if long else .43);finish=end-.19
 if cid=='c15':main=55.08
 if cid=='c10':main=42.74
 for i,t in enumerate(ts):
  if main<=t<=finish and cid in ['c5','c10','c15']:
   sel=(ts>=main)&(ts<=finish);vals=old[sel];tt=ts[sel]
   # Reject alternate scale solutions, e.g. a shirt seam matched as the entire face.
   median=np.median(vals[:,0]);mad=max(.012,float(np.median(abs(vals[:,0]-median))));keep=abs(vals[:,0]-median)<max(.06,2.8*mad)
   if sum(keep)>=5:tt,vals=tt[keep],vals[keep]
   for j in range(4):out[i,j]=irls(tt,vals[:,j],t,2)
  else:
   bounds=[start,start+.55,start+1.16,start+1.30,main,finish,end] if long else [start,main,finish,end]
   low=max([b for b in bounds if b<=t],default=start)-.0001;high=min([b for b in bounds if b>t],default=end)+.0001
   sel=(abs(ts-t)<.135)&(ts>=low)&(ts<=high)
   if sum(sel)>=4:
    weights=np.exp(-((ts[sel]-t)/.09)**2)
    for j in range(4):out[i,j]=irls(ts[sel],old[sel,j],t,2,weights)
 # Join the main interval to entry/exit without an abrupt model switch.
 inside=np.where((ts>=main)&(ts<=finish))[0]
 if cid in ['c5','c10','c15'] and len(inside):
  for edge,sign in [(inside[0],-1),(inside[-1],1)]:
   delta=out[edge]-old[edge]
   for i,t in enumerate(ts):
    dt=(t-ts[edge])*sign
    if 0<dt<.13:out[i]+=delta*(1-dt/.13)**2
 if cid in ['c5','c10','c15']:
  sel=(ts>main+.02)&(ts<finish-.02)
  def acc(a):return float(np.mean(np.linalg.norm(np.diff(a[sel,2:4],n=2,axis=0),axis=1)))
  metrics[cid]={'mean_translation_second_difference_before':acc(old),'after':acc(out)}
 rebuild(row,out)
write('assets/card-tracks.json',cards)
# Stabilize complex-scene tracks while retaining intended large angular changes.
scene=read('qa/before-motion-v3/scene-motion.json')
for sc in scene['scenes']:
 for row in sc['layers']:
  if len(row['samples'])<5:continue
  old=params(row['samples']);out=old.copy();ts=np.array([v['t'] for v in row['samples']])
  for i,t in enumerate(ts):
   sel=abs(ts-t)<.14
   if sum(sel)>=4:
    for j in range(4):out[i,j]=irls(ts[sel],old[sel,j],t,2,np.exp(-((ts[sel]-t)/.10)**2))
  rebuild(row,out)
for sc in scene['scenes']:
 if sc['key']!=16:continue
 for row in sc['layers']:
  prev=None
  for v in row['samples']:
   angle=math.atan2(v['m'][1][0],v['m'][0][0])
   if row['castId']=='c6' and 37.5<v['t']<37.75:angle+=math.tau
   v['angle']=angle
   if prev is not None and v['t']-prev['t']>.14:v['spinFromPrevious']=True
   prev=v
  row['rotationMethod']='Explicit full camera-turn direction checked against reference transition frames'
write('assets/scene-motion.json',scene)
# Regular five-point geometry from the convex pentagon of a visible star.
templates=[]
for angle in np.arange(0,math.tau/5,math.tau/120):
 pts=[]
 for i in range(10):
  rr=20*(.49 if i%2 else 1);a=angle+i*math.pi/5
  pts.append([24+rr*math.cos(a),24+rr*math.sin(a)])
 mask=np.zeros((48,48),np.uint8);cv2.fillPoly(mask,[np.int32(pts)],1);templates.append((float(angle),mask,mask.sum()))
def starfit(poly):
 pts=np.float32(poly);(x,y),r=cv2.minEnclosingCircle(pts)
 if r<7 or r>270:return None
 bx,by,w,h=cv2.boundingRect(pts)
 if not .63<w/h<1.58:return None
 mask=np.zeros((48,48),np.uint8);q=(pts-np.array([x,y]))*(20/r)+24;cv2.fillPoly(mask,[q.astype(np.int32)],1);area=mask.sum()
 if area<180 or area>920:return None
 best=max(((np.bitwise_and(mask,m).sum()/(area+ma-np.bitwise_and(mask,m).sum()),ang) for ang,m,ma in templates),key=lambda z:z[0])
 if best[0]<.61:return None
 return [float(x),float(y),float(r),best[1]+math.pi/2]
fx=read('assets/card-effects.json');vectors=[]
for row in fx['tracks']:
 tracks=[];active=[]
 for v in row['samples']:
  t=v['t'];candidates=[x for poly in v['stars'] if (x:=starfit(poly)) is not None]
  available=[i for i in active if t-tracks[i][-1]['t']<.12];used=set();matched=set()
  if available and candidates:
   cost=np.full((len(available),len(candidates)),1e6)
   for ai,tid in enumerate(available):
    prev=tracks[tid][-1];pred=np.array(prev['p'][:2]);dt=t-prev['t']
    if len(tracks[tid])>1:
     before=tracks[tid][-2];vel=(pred-np.array(before['p'][:2]))/max(.001,prev['t']-before['t']);pred=pred+np.clip(vel,-900,900)*dt
    for j,c in enumerate(candidates):
     dist=np.linalg.norm(np.array(c[:2])-pred);ratio=c[2]/prev['p'][2]
     if dist<max(25,prev['p'][2]*.85) and .6<ratio<1.7:cost[ai,j]=dist+abs(math.log(ratio))*25
   ii,jj=linear_sum_assignment(cost)
   for ai,j in zip(ii,jj):
    if cost[ai,j]>=1e5:continue
    tid=available[ai];p=candidates[j];old=tracks[tid][-1]['p'][3];period=math.tau/5;p[3]=old+(p[3]-old+period/2)%period-period/2;tracks[tid].append({'t':t,'p':p});matched.add(tid);used.add(j)
  for j,c in enumerate(candidates):
   if j not in used:tracks.append([{'t':t,'p':c}]);matched.add(len(tracks)-1)
  active=list(set(available)|matched)
 particles=[]
 for tr in tracks:
  if len(tr)<4 or tr[-1]['t']-tr[0]['t']<.055:continue
  ts=np.array([v['t'] for v in tr]);vals=np.array([v['p'] for v in tr]);out=vals.copy()
  for i,t in enumerate(ts):
   mask=abs(ts-t)<.08
   if sum(mask)>=4:
    for j in range(4):out[i,j]=irls(ts[mask],vals[mask,j],t,1)
  particles.append({'samples':[{'t':round(float(t),5),'p':[round(float(x),4) for x in p]} for t,p in zip(ts,out)]})
 vectors.append({'castId':row['castId'],'start':row['start'],'end':row['end'],'particles':particles,'coverage':[{'t':v['t'],'yellowCoverage':v['yellowCoverage']} for v in row['samples']]})
 print(row['castId'],len(particles),'regular star tracks',flush=True)
# Rings become smooth analytic ellipses instead of pixel-contour polygons.
rings=[]
for row in read('assets/ring-motion.json')['tracks']:
 samples=[]
 for v in row['samples']:
  shapes=[]
  for shape in v['shapes']:
   pts=np.float32(shape['outer']);holes=shape['holes']
   if len(pts)<5 or not holes:continue
   outer=cv2.contourArea(pts);hole=max(holes,key=lambda h:cv2.contourArea(np.float32(h)));inner=cv2.contourArea(np.float32(hole))
   if outer<1200 or inner<400 or inner/outer<.10:continue
   (x,y),(w,h),ang=cv2.fitEllipse(pts)
   if min(w,h)<20 or max(w,h)>4000:continue
   ellipse=math.pi*w*h/4
   if not .65<outer/ellipse<1.20:continue
   shapes.append({'x':round(x,3),'y':round(y,3),'rx':round(w/2,3),'ry':round(h/2,3),'angle':round(math.radians(ang),5),'innerRatio':round(math.sqrt(inner/outer),4)})
  samples.append({'t':v['t'],'rings':shapes})
 rings.append({'castId':row['castId'],'samples':samples})
write('assets/vector-effects.json',{'method':'Analytic regular stars and ellipses; measurements are motion parameters only','stars':vectors,'rings':rings})
write('qa/motion-v3-stabilization.json',metrics);print(metrics)
