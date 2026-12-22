from PIL import Image, ImageDraw, ImageStat, ImageChops
from pathlib import Path
import sys
root=Path(sys.argv[1])
paths=sorted(root.glob('[0-9]*-*.jpg'))
pairs=[];prev=None;by={}
for path in paths:
 key=path.stem[5:];im=Image.open(path).convert('L')
 by.setdefault(key,[]).append(path)
 if prev is not None:pairs.append((round(ImageStat.Stat(ImageChops.difference(im,prev)).mean[0],2),path.stem))
 prev=im
print(sorted(pairs,reverse=True)[:7])
for i,keys in enumerate([['bath','bath-mirror','bath-turn','bath-zoom','bath-pitch'],['bedroom','bed-mirror','bed-turn','bed-zoom','bed-pitch'],['living','kitchen','hall','study','sewing','return','back-bath','back-mirror']]):
 m=Image.new('RGB',(1024,117*len(keys)))
 for j,k in enumerate(keys):
  a=by[k]
  for n in range(6):
   f=a[round((len(a)-1)*n/5)]
   m.paste(Image.open(f).resize((170,106)),(n*170,j*117))
  ImageDraw.Draw(m).text((1,j*117+104),k)
 m.save(root/('tile'+str(i)+'.jpg'),quality=92)
