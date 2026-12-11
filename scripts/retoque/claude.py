import sys; import os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from comun import *
U=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../assets/banners-originales/')
im=Image.open(U+'a884ea45-image.jpg').convert('RGB')
a=np.asarray(im).astype(np.float32)/255
hsv=np.asarray(im.convert('HSV')).astype(np.float32)
hh,ss=hsv[...,0]*360/255,hsv[...,1]/255
lum=0.3*a[...,0]+0.59*a[...,1]+0.11*a[...,2]

def desk_of(l):  # madera -> escritorio claro, conservando sombras y veta suave
    return np.where(l<0.5, l*1.6, 0.8+(l-0.5)*0.4)

# zona de la mesa, sin brazos ni manos (bordes suaves)
reg=Image.new('L',im.size,0); dr=ImageDraw.Draw(reg)
dr.polygon([(0,800),(1560,575),(2270,545),(2270,1438),(0,1438)],fill=255)
dr.polygon([(1050,955),(1210,925),(1330,975),(1430,1100),(1700,1320),(1700,1438),(1370,1438),(1190,1255),(1070,1200)],fill=0)
dr.polygon([(1630,925),(1810,880),(2010,950),(2110,1150),(1910,1240),(1690,1160)],fill=0)
reg=np.asarray(reg.filter(ImageFilter.GaussianBlur(6))).astype(np.float32)/255
hue_w=np.clip(1.6-np.abs(hh-31)/14,0,1)
sat_w=np.clip((ss-0.05)/0.08,0,1)
m=(reg*hue_w*sat_w)
m=np.asarray(Image.fromarray((m*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.5))).astype(np.float32)[...,None]/255
lb=np.asarray(Image.fromarray((lum*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(4))).astype(np.float32)/255
desk=desk_of(0.35*lum+0.65*lb)[...,None]*np.array([0.985,0.99,1.0])
out=a*(1-m)+np.clip(desk,0,1)*m

# logo de Claude: separar tinta (negro y coral) del fondo de madera y reponerlo sobre el escritorio
x0,y0,x1,y1=60,1170,800,1390
P=a[y0:y1,x0:x1]
wood=np.median(a[1120:1160,x0:x1].reshape(-1,3),axis=0)
coral=np.array([209,120,86])/255; black=np.array([0.09,0.08,0.08])
def alpha(c):
    d=wood-c; t=((wood-P)@d)/(d@d); return np.clip(t,0,1)
ab,ac=alpha(black),alpha(coral)
res_b=np.linalg.norm(P-(ab[...,None]*black+(1-ab[...,None])*wood),axis=-1)
res_c=np.linalg.norm(P-(ac[...,None]*coral+(1-ac[...,None])*wood),axis=-1)
use_c=(res_c<res_b)&(np.arange(x1-x0)[None,:]<220)
al=np.where(use_c,ac,ab)[...,None]; ink=np.where(use_c[...,None],coral,black)
al=np.clip((al-0.3)/0.6,0,1)
fy=np.clip(np.minimum(np.arange(y1-y0)-0,(y1-y0-1)-np.arange(y1-y0))/25,0,1)[:,None]
fx=np.clip(np.minimum(np.arange(x1-x0),(x1-x0-1)-np.arange(x1-x0))/25,0,1)[None,:]
al=al*(fy*fx)[...,None]
bg=out[y0:y1,x0:x1]
out[y0:y1,x0:x1]=al*ink+(1-al)*bg
im=Image.fromarray((np.clip(out,0,1)*255).astype(np.uint8))

import subprocess; subprocess.run([sys.executable,'-I',os.path.join(os.path.dirname(os.path.abspath(__file__)),'pantalla_claude.py')],check=True)
flat=Image.open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'pantalla_claude.png'))
flat=Image.eval(flat,lambda v:int(v*0.95))
paste_quad(im,flat,[(692,373),(1415,292),(1494,786),(797,960)])
im=im.crop((10,300,1960,300+round(1950*9/16))).resize((1600,900),Image.LANCZOS)
im.save(sys.argv[1],quality=86,optimize=True,progressive=True)
