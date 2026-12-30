import bpy, json, math, os
from mathutils import Vector
from pathlib import Path
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene
s.render.engine='BLENDER_WORKBENCH'
s.render.resolution_x=160; s.render.resolution_y=160; s.render.resolution_percentage=100
s.render.film_transparent=True
s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA'
d=s.display.shading;d.light='STUDIO';d.studiolight_rotate_z=.45;d.color_type='MATERIAL'
d.show_shadows=True;d.show_cavity=True;d.cavity_type='BOTH';d.curvature_ridge_factor=1.5;d.curvature_valley_factor=1.2;d.show_specular_highlight=True
s.view_settings.view_transform='Standard'
camera_data=bpy.data.cameras.new('camera');camera=bpy.data.objects.new('camera',camera_data);s.collection.objects.link(camera);s.camera=camera
camera.location=(2.0,-3.0,13);camera.rotation_euler=(-camera.location).to_track_quat('-Z','Y').to_euler()
camera_data.type='ORTHO';camera_data.ortho_scale=5.4
palette=[(0.19,.35,.91,1),(.11,.63,.52,1),(.56,.29,.87,1),(.89,.36,.21,1),(.13,.49,.83,1),(.79,.31,.53,1)]
def getmat(name,col):
 m=bpy.data.materials.new(name);m.diffuse_color=col;return m
data=json.load(open('/tmp/mf3d/paths.json'))
os.makedirs('/tmp/mf3d/render',exist_ok=True)
test=os.environ.get('MF_TEST')=='1'
for idx,row in enumerate(data[:3] if test else data):
 groups=[{'percent','badgePercent','receipt','banknote','graduationCap','timer','cake','heartPulse'}, {'lockKeyhole','fingerprint','shieldCheck','hash','support'}, {'fileJson','code','database','binary','fileCode','link','contrast'}, {'movies','tv','comics','newspaper'}, {'files','imagePlus','fileImage','scissors','fileUser','fileSearch','mailPlus','contact'}, {'ruler','palette','paintbrush','squareStack','stickyNote','textCursor','listOrdered','listChecks','alphabetize','qrCode','clock','tool','search','grid'}]
 colors=[(.16,.43,.85,1),(.12,.56,.40,1),(.43,.27,.81,1),(.88,.31,.22,1),(.24,.43,.86,1),(.12,.51,.65,1)]
 col=next((colors[i] for i,g in enumerate(groups) if row['key'] in g),palette[idx%len(palette)])
 mat=getmat(row['key'],col)
 # Each icon contour becomes an actual round 3D tube, not a flat SVG.
 objects=[]
 for path in row['paths']:
  if len(path)<2:continue
  cr=bpy.data.curves.new(row['key'],'CURVE');cr.dimensions='3D';cr.bevel_depth=.16;cr.bevel_resolution=5;cr.resolution_u=1
  sp=cr.splines.new('POLY');sp.points.add(len(path)-1)
  for co,(x,y) in zip(sp.points,path):co.co=((x-12)/5.7,(12-y)/5.7,0,1)
  # use cyclic when endpoints meet, and remove final duplicate to prevent seam.
  cr.use_fill_caps=True;ob=bpy.data.objects.new(row['key'],cr);s.collection.objects.link(ob);ob.data.materials.append(mat);objects.append(ob)
 s.render.filepath='/tmp/mf3d/render/'+row['key']+'.png';bpy.ops.render.render(write_still=True)
 for ob in objects:bpy.data.objects.remove(ob,do_unlink=True)
 print('ICON',idx,row['key'],flush=True)
