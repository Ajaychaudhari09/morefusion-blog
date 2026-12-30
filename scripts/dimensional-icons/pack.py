from PIL import Image
import json,math
names=json.load(open('/tmp/mf3d/icons.json'))
cols=8
rows=math.ceil(len(names)/cols)
size=128
atlas=Image.new('RGBA',(cols*size,rows*size))
for i,v in enumerate(names):
    im=Image.open('/tmp/mf3d/render/'+v['key']+'.png').convert('RGBA')
    assert im.getbbox(),v['key']
    atlas.paste(im.resize((size,size),Image.Resampling.LANCZOS),((i%cols)*size,(i//cols)*size))
atlas.save('public/art/dimensional-icons.webp',quality=90,method=6,exact=True)
