import sys,glob
from PIL import Image
d,pre,cols,tw=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4])
fs=sorted(glob.glob(f'{d}/{pre}-*.jpg'))
ims=[Image.open(f) for f in fs]
th=int(ims[0].height*tw/ims[0].width)
rows=(len(ims)+cols-1)//cols
sheet=Image.new('RGB',(cols*tw,rows*th),'white')
for i,im in enumerate(ims): sheet.paste(im.resize((tw,th)),((i%cols)*tw,(i//cols)*th))
out=sys.argv[5] if len(sys.argv)>5 else f'sheet-{pre}.jpg'
sheet.save(out,quality=80); print(out,sheet.size)
