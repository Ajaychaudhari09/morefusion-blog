from PIL import Image,ImageDraw,ImageFont
from pathlib import Path
import json,math
p=Path('/tmp/mf-fluent')
m=json.loads((p/'mapping.json').read_text())['icons']
size=128; cols=8; rows=math.ceil(len(m)/cols)
atlas=Image.new('RGBA',(cols*size,rows*size))
font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',21)
badge_colors={'%':'#B43F24','JSON':'#B03C20','UUID':'#166447','CV':'#7046A1','64':'#165F76','QR':'#1A2128','SQL':'#6E5217','123':'#166447','GST':'#9C321D','JWT':'#166447','MD':'#2B3A43','BIN':'#6941A5','CSS':'#AE3E23','URL':'#166447','AA':'#232323','PDF':'#B52E27'}
for i,row in enumerate(m):
    im=Image.open(p/'raw'/(row['key']+'.png')).convert('RGBA')
    bbox=im.getbbox();assert bbox,row['key'];im=im.crop(bbox)
    cell=Image.new('RGBA',(size,size))
    im.thumbnail((112,112),Image.Resampling.LANCZOS)
    cell.alpha_composite(im,((size-im.width)//2,(size-im.height)//2))
    badge=row['badge']
    if badge:
        d=ImageDraw.Draw(cell)
        bb=d.textbbox((0,0),badge,font=font);width=bb[2]-bb[0]+15;height=31
        x=size-width-2;y=size-height-3
        d.rounded_rectangle((x,y,x+width,y+height),radius=7,fill=badge_colors.get(badge,'#1d282e'),outline='white',width=2)
        d.text((x+width/2,y+height/2+1),badge,anchor='mm',font=font,fill='white')
    atlas.alpha_composite(cell,((i%cols)*size,(i//cols)*size))
atlas.save('public/art/tool-objects-v2.webp',quality=88,method=4,exact=True)
bg=Image.new('RGBA',atlas.size,'#FFFFFF');bg.alpha_composite(atlas);bg.convert('RGB').save('/tmp/mf-fluent/atlas-preview.jpg',quality=90)
print(Path('public/art/tool-objects-v2.webp').stat().st_size)
