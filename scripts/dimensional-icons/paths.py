import json,math
from svgpathtools import parse_path
from xml.etree import ElementTree as ET
def flatten(svg):
 result=[]
 for e in ET.fromstring(svg):
  tag=e.tag.rsplit('}',1)[-1]; a=e.attrib
  f=lambda k,d=0:float(a.get(k,d))
  if tag=='path': paths=parse_path(a['d']).continuous_subpaths()
  elif tag in ('polyline','polygon'):
   pts=a['points'].replace(',',' ').split(); d='M'+' '.join(pts[:2])+' L'+' '.join(pts[2:])+('Z' if tag=='polygon' else '')
   paths=parse_path(d).continuous_subpaths()
  elif tag=='line': paths=parse_path(f'M{f("x1")} {f("y1")} L{f("x2")} {f("y2")}').continuous_subpaths()
  elif tag in ('circle','ellipse'):
   x,y=f('cx'),f('cy');rx=f('r') if tag=='circle' else f('rx');ry=f('r') if tag=='circle' else f('ry')
   result.append([[x+rx*math.cos(i*math.tau/48),y+ry*math.sin(i*math.tau/48)] for i in range(49)]);continue
  elif tag=='rect':
   x,y,w,h=f('x'),f('y'),f('width'),f('height');r=min(f('rx'),w/2,h/2)
   d=f'M{x+r} {y} H{x+w-r} Q{x+w} {y} {x+w} {y+r} V{y+h-r} Q{x+w} {y+h} {x+w-r} {y+h} H{x+r} Q{x} {y+h} {x} {y+h-r} V{y+r} Q{x} {y} {x+r} {y} Z'
   paths=parse_path(d).continuous_subpaths()
  else: raise ValueError(tag)
  for p in paths:
   pts=[]
   for seg in p:
    n=max(3,min(80,math.ceil(seg.length()/0.25)))
    for i in range(n):
     z=seg.point(i/n);pts.append([z.real,z.imag])
   z=p.end;pts.append([z.real,z.imag]);result.append(pts)
 return result
data=json.load(open('/tmp/mf3d/icons.json'))
for v in data: v['paths']=flatten(v['svg'])
json.dump(data,open('/tmp/mf3d/paths.json','w'))
