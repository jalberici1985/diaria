import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
F='/usr/share/fonts/opentype/inter/Inter-'
def font(w, s): return ImageFont.truetype(F+w+'.otf', s)
SERIF='/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf'

def coeffs(dst, src):
    # coeficientes para Image.transform(PERSPECTIVE): mapea puntos de salida (dst) a entrada (src)
    A=[];B=[]
    for (x,y),(u,v) in zip(dst,src):
        A.append([x,y,1,0,0,0,-u*x,-u*y]); B.append(u)
        A.append([0,0,0,x,y,1,-v*x,-v*y]); B.append(v)
    return np.linalg.solve(np.array(A,float),np.array(B,float)).tolist()

def paste_quad(base, flat, quad, soften=0.6):
    """Pega `flat` deformada sobre el cuadrilátero quad=[tl,tr,br,bl] de base."""
    w,h=flat.size
    c=coeffs(quad,[(0,0),(w,0),(w,h),(0,h)])
    warped=flat.transform(base.size, Image.PERSPECTIVE, c, Image.BICUBIC)
    mask=Image.new('L',base.size,0); ImageDraw.Draw(mask).polygon(quad,fill=255)
    mask=mask.filter(ImageFilter.GaussianBlur(soften))
    if soften: warped=warped.filter(ImageFilter.GaussianBlur(soften*0.7))
    base.paste(warped,(0,0),mask)
    return base

def crop_ratio(im, box_w, ratio, x0, y0):
    h=round(box_w/ratio); return im.crop((x0,y0,x0+box_w,y0+h))

def inpaint(img, box, dark_thr):
    x0,y0,x1,y1=box; pad=40
    reg=np.asarray(img.crop((x0-pad,y0-pad,x1+pad,y1+pad))).astype(np.float32)
    lum=reg.mean(-1)
    keep=(lum>dark_thr).astype(np.float32)
    keep[pad:-pad,pad:-pad]*=1  # dentro de la caja solo se conservan los píxeles claros
    k=np.ones_like(keep); 
    inner=np.zeros_like(keep); inner[pad:-pad,pad:-pad]=1
    def box(a,r,ax):
        c=np.cumsum(np.pad(a,[(r+1,r) if i==ax else (0,0) for i in range(2)],mode='edge'),axis=ax)
        return (np.take(c,range(2*r+1,c.shape[ax]),axis=ax)-np.take(c,range(0,c.shape[ax]-2*r-1),axis=ax))/(2*r+1)
    def blur(a,r):
        for _ in range(3): a=box(box(a,r,0),r,1)
        return a
    num=np.stack([blur(reg[...,c]*keep,14) for c in range(3)],-1); den=blur(keep,14)[...,None]
    bg=num/np.maximum(den,1e-3)
    # en la caja: todo se reemplaza por el fondo estimado + un poco de textura original de los píxeles claros
    noise=np.random.default_rng(1).normal(0,1.6,reg.shape)
    out=np.where(inner[...,None]>0, bg+noise, reg)
    img.paste(Image.fromarray(np.clip(out,0,255).astype(np.uint8)),(x0-pad,y0-pad))


def rotated_text(img, xy, text, f, fill, angle):
    """Texto girado `angle` grados (antihorario); xy = inicio de la línea, centro vertical."""
    S=3; fs=ImageFont.truetype(f.path, f.size*S)
    C=int(fs.getlength(text))+40*S
    L=Image.new('RGBA',(2*C,2*C),(0,0,0,0)); ImageDraw.Draw(L).text((C,C),text,font=fs,fill=fill,anchor='lm')
    L=L.rotate(angle,resample=Image.BICUBIC,center=(C,C))
    L=L.resize((2*C//S,2*C//S),Image.LANCZOS)
    base=img.convert('RGBA'); base.alpha_composite(L,(int(round(xy[0]-C/S)),int(round(xy[1]-C/S))))
    return base.convert(img.mode)
