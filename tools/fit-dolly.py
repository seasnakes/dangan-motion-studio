import json,numpy as np,pathlib,math
root=pathlib.Path(__file__).resolve().parents[1];path=root/'assets/scene-motion.json';d=json.loads(path.read_text());scene=next(x for x in d['scenes'] if x['key']==31)
def line(x,y):
 slopes=[(y[j]-y[i])/(x[j]-x[i]) for i in range(len(x)) for j in range(i+1,len(x)) if abs(x[j]-x[i])>1e-4]
 k=float(np.median(slopes)) if slopes else 0;b=float(np.median(y-k*x));return [b,k]
def u(t):return (np.exp(.75*(t-64.22))-1)/.75
models=[]
for row in scene['layers']:
 vals=[v for v in row['samples'] if 64.43<=v['t']<66.98];arr=[]
 for v in vals:
  m=np.array(v['m']);scale=np.hypot(m[0,0],m[1,0]);h=scale*row['size'][1];c=m[:,:2]@(np.array(row['size'])/2)+m[:,2]
  if 20<h<2500:arr.append([v['t'],h,*c,math.atan2(m[1,0],m[0,0])])
 if not arr:continue
 a=np.array(arr);height=line(u(a[:,0]),1/a[:,1]) if len(a)>2 else [float(1/a[0,1]+.0018*u(a[0,0])),-.0018]
 if height[1]>=0:height=[float(np.median(1/a[:,1]+.0018*u(a[:,0]))),-.0018]
 cx=line(a[:,1],a[:,2]) if len(a)>2 else [480,float((a[0,2]-480)/a[0,1])];cy=line(a[:,1],a[:,3]) if len(a)>2 else [240,float((a[0,3]-240)/a[0,1])]
 # Clamp vanishing point drift caused by a very short observable window.
 if not 350<cx[0]<600:cx=[480,float(np.median((a[:,2]-480)/a[:,1]))]
 if not 140<cy[0]<330:cy=[235,float(np.median((a[:,3]-235)/a[:,1]))]
 predicted=1/(height[0]+height[1]*u(a[:,0]));error=float(np.median(np.abs(predicted-a[:,1])))
 model={k:row[k] for k in ['castId','file','flip','size']};model.update(invHeight=height,cx=cx,cy=cy,angle=float(np.median(a[:,4])),observedSamples=len(a),medianHeightError=round(error,3),method='robust perspective fit to measured sprite motion')
 models.append(model);print(row['castId'],len(a),'height median error',round(error,2),flush=True)
# Tiny background figures have too few stable pixels for a reliable track; use explicit authored depth placements.
import cv2
for cid,file,inv,cx in [('c7','Mahiru_Koizumi-1',.0138,-1.5),('c9','Nagito_Komaeda-1',.019,1.6),('c12','Peko_Pekoyama-18',.021,-2.15)]:
 if any(x['castId']==cid for x in models):continue
 f='assets/sprites/'+file+'.webp';im=cv2.imread(str(root/f),-1);models.append(dict(castId=cid,file=f,flip=False,size=[im.shape[1],im.shape[0]],invHeight=[inv,-.00165],cx=[480,cx],cy=[235,.05],angle=0,observedSamples=0,method='authored distant placement; tracking unavailable'))
scene['dollyModels']=models;path.write_text(json.dumps(d,separators=(',',':')))
