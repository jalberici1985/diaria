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

def _offset_quad(quad, d):
    """Desplaza cada esquina d píxeles hacia afuera (d<0: hacia adentro), en la dirección de la diagonal."""
    cx=sum(p[0] for p in quad)/4; cy=sum(p[1] for p in quad)/4
    out=[]
    for x,y in quad:
        vx,vy=x-cx,y-cy; n=(vx*vx+vy*vy)**0.5
        out.append((x+vx/n*d*1.41, y+vy/n*d*1.41))
    return out

def paste_screen(base, flat, quad, over=20, band=12, thr=45, soften=0.7):
    """Pega `flat` como pantalla de un equipo, recortada con la forma real del marco oscuro.
    quad: esquinas de la pantalla (intersección de los bordes medidos); ahí queda el contenido.
    Alrededor se agrega una franja de `over` píxeles que repite el borde de la pantalla, y todo se recorta donde
    empieza el marco: así calza aunque los bordes de la foto no sean rectos y respeta las esquinas redondeadas.
    El marco solo se busca en una franja de `band` píxeles hacia adentro, para no confundirlo con texto oscuro."""
    ref=base.copy()
    w,h=flat.size
    fw=coeffs([(0,0),(w,0),(w,h),(0,h)],quad)   # pantalla plana -> foto
    def fwd(x,y):
        a,b,c,d,e,f,g,hh=fw; z=g*x+hh*y+1; return ((a*x+b*y+c)/z,(d*x+e*y+f)/z)
    sx=w/max(abs(quad[1][0]-quad[0][0]),1)       # píxeles de la pantalla por píxel de la foto (aprox.)
    P=int(over*sx*1.6)+4
    padded=Image.fromarray(np.pad(np.asarray(flat),((P,P),(P,P),(0,0)),mode='edge'))
    big=[fwd(-P,-P),fwd(w+P,-P),fwd(w+P,h+P),fwd(-P,h+P)]
    W2,H2=padded.size
    warped=padded.transform(base.size, Image.PERSPECTIVE, coeffs(big,[(0,0),(W2,0),(W2,H2),(0,H2)]), Image.BICUBIC)
    if soften: warped=warped.filter(ImageFilter.GaussianBlur(soften*0.7))
    lim_q=_offset_quad(quad, over)
    xs=[p[0] for p in lim_q]; ys=[p[1] for p in lim_q]
    x0,y0,x1,y1=int(min(xs))-6,int(min(ys))-6,int(max(xs))+7,int(max(ys))+7
    lum=ref.crop((x0,y0,x1,y1)).convert('L')
    dark=lum.point(lambda v:255 if v<thr else 0)
    sh=lambda q:[(x-x0,y-y0) for x,y in q]
    lim=Image.new('L',dark.size,0); ImageDraw.Draw(lim).polygon(sh(lim_q),fill=255)
    dark=Image.composite(dark,Image.new('L',dark.size,255),lim)          # afuera del área ampliada: marco
    ImageDraw.Draw(dark).polygon(sh(_offset_quad(quad,-band)),fill=0)    # adentro de la franja: pantalla
    # apertura: borra trazos finos (letras de la pantalla vieja que tocan el marco) y conserva el marco, que es ancho
    dark=dark.filter(ImageFilter.MinFilter(7)).filter(ImageFilter.MaxFilter(7))
    ImageDraw.floodfill(dark,(0,0),128,thresh=0)
    # cierre: rellena las muescas que dejan las letras viejas junto al borde (la pantalla es convexa y no cambia)
    m=dark.point(lambda v:0 if v==128 else 255).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.MinFilter(9)).filter(ImageFilter.GaussianBlur(soften))
    mask=Image.new('L',base.size,0); mask.paste(m,(x0,y0))
    base.paste(warped,(0,0),mask)
    return base
