import os,sys
from PIL import Image,ImageDraw
src,dest=sys.argv[1:3]
os.makedirs(dest,exist_ok=True)
for i in range(7):
 m=Image.new('RGB',(704,880))
 for j in range(8):
  n=i*8+j+1
  im=Image.open(src+'/'+str(n)+'.jpg').resize((352,220))
  d=ImageDraw.Draw(im);d.rectangle((0,0,24,18),fill='#102120');d.text((4,2),str(n),fill='#ffffff')
  m.paste(im,(j%2*352,j//2*220))
 m.save(dest+'/'+str(i)+'.jpg',quality=94)
