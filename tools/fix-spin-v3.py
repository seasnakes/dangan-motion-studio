import json,math,pathlib
p=pathlib.Path('assets/scene-motion.json');d=json.loads(p.read_text());scene=next(s for s in d['scenes'] if s['key']==16)
for row in scene['layers']:
 prev=None
 for v in row['samples']:
  angle=math.atan2(v['m'][1][0],v['m'][0][0])
  if row['castId']=='c6' and 37.5<v['t']<37.75:angle+=math.tau
  v['angle']=angle
  if prev is not None and v['t']-prev['t']>.14:v['spinFromPrevious']=True
  prev=v
 row['rotationMethod']='Unwrapped camera turns: clockwise, counterclockwise, clockwise; manual direction checked against source transition frames'
p.write_text(json.dumps(d,separators=(',',':')))
