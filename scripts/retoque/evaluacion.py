import sys; import os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from comun import *
from comun import _offset_quad
U=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../assets/banners-originales/')
im=Image.open(U+'f322d0f0-image.jpg').convert('RGB')
G=(49,122,92); GL=(226,240,233); TX=(30,35,33); MU=(110,118,114)

# ---------- pantalla de la tablet ----------
W,H=1080,1500
s=Image.new('RGB',(W,H),(247,248,247)); d=ImageDraw.Draw(s)
d.text((40,22),'9:41',font=font('SemiBold',26),fill=TX); d.text((W-110,22),'100%',font=font('Medium',24),fill=TX)
d.rectangle((0,70,110,H),fill=(255,255,255)); d.line((110,70,110,H),fill=(226,230,228),width=2)
d.rounded_rectangle((28,95,82,149),14,fill=G); d.text((44,101),'D',font=font('Bold',34),fill='white')
for i in range(6): d.rounded_rectangle((38,200+i*90,72,234+i*90),8,outline=(150,160,155),width=3)
d.text((140,95),'DIARIA — Evaluación y Seguimiento',font=font('SemiBold',32),fill=TX)
d.text((140,175),'Seguimiento del estudiante',font=font('Bold',40),fill=TX)
d.text((140,228),'Rúbrica, avance y devoluciones',font=font('Regular',26),fill=MU)
d.rounded_rectangle((790,170,1050,225),14,fill=G); d.text((812,181),'+ Nuevo registro',font=font('SemiBold',24),fill='white')
def card(y0,y1): d.rounded_rectangle((135,y0,1050,y1),18,fill='white',outline=(226,230,228),width=2)
card(280,500)
d.ellipse((165,310,235,380),fill=GL); d.text((178,326),'MG',font=font('Bold',28),fill=G)
d.text((255,312),'Estudiante 14 · Comisión B',font=font('SemiBold',30),fill=TX)
d.text((255,352),'Curso: Evaluación con IA',font=font('Regular',24),fill=MU)
d.text((165,410),'Avance del curso',font=font('SemiBold',27),fill=TX); d.text((940,410),'62%',font=font('Bold',27),fill=G)
d.rounded_rectangle((165,455,1020,475),10,fill=(228,233,230)); d.rounded_rectangle((165,455,695,475),10,fill=G)
card(525,1000)
d.text((165,550),'Rúbrica analítica',font=font('Bold',30),fill=TX)
cols=[165,560,680,800,920,1020]; hdr=['Criterio','1','2','3','4']
y=605; d.line((165,y-8,1020,y-8),fill=(226,230,228),width=2)
for i,t in enumerate(hdr): d.text((cols[i]+(0 if i==0 else 40),y),t,font=font('SemiBold',24),fill=MU)
rows=[('Comprensión de conceptos',3),('Uso de fuentes',2),('Argumentación',3),('Producción escrita',4),('Participación',3)]
for r,(t,lvl) in enumerate(rows):
    y=660+r*66; d.line((165,y-12,1020,y-12),fill=(236,239,237),width=2)
    d.text((165,y),t,font=font('Regular',25),fill=TX)
    for c in range(4):
        x=cols[c+1]; on=(c+1)==lvl
        d.rounded_rectangle((x+10,y-6,x+100,y+38),10,fill=GL if on else (245,246,245))
        if on: d.text((x+43,y-2),'✓',font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',28),fill=G)
card(1050,1300)
d.text((165,1075),'Devolución al estudiante',font=font('Bold',30),fill=TX)
d.multiline_text((165,1130),'Buen uso de las fuentes y argumentación clara.\nPróximo paso: ampliar el análisis del caso 2\ncon dos referencias bibliográficas.',font=font('Regular',25),fill=(60,66,63),spacing=12)
card(1340,H-30)
d.text((165,1365),'Sugerencias del asistente',font=font('Bold',28),fill=TX)
d.text((165,1415),'✓ Revisar criterios del nivel 2',font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',24),fill=G)
s.save(os.path.join(os.path.dirname(os.path.abspath(__file__)),'pantalla_tablet.png'))
s=Image.eval(s,lambda v:int(v*0.97))
# esquinas medidas sobre los bordes reales de la pantalla (ajuste de rectas al cambio marco/pantalla)
paste_screen(im,s,[(1206.3,372.4),(1760.1,448.4),(1656.0,1229.0),(1099.9,1158.7)])

# ---------- relleno (inpainting simple por convolución normalizada) ----------
# nota adhesiva: se borra el texto "Pedagogical..."
inpaint(im,(450,1070,690,1215),205)
inpaint(im,(450,1070,690,1215),205)
# encabezado de la rúbrica (en inglés) y campos
inpaint(im,(205,248,650,292),228)
inpaint(im,(515,295,600,325),228)   # Date:
inpaint(im,(188,320,330,348),228)   # Student nubres:
inpaint(im,(515,320,595,350),228)   # Category:
# columna de criterios de la rúbrica
lines=[366,398,441,485,546,589,633,676,720,760,803,847,902]
crit=['Criterio','Calidad general de la producción','Respuesta a la consigna','Claridad de los objetivos y del alcance del trabajo',
'Análisis de la información','Organización del trabajo','Uso de conceptos centrales','Plan de mejora propuesto',
'Coherencia y precisión','Comunicación escrita y citado','Pertinencia de las fuentes','Reflexión sobre el propio proceso de aprendizaje']
cells=[]
for i in range(len(lines)-1):
    y0,y1=lines[i]+3,lines[i+1]-3; x1=446 if i<10 else 440
    inpaint(im,(197,y0,x1,y1),228); cells.append((y0,y1))
d=ImageDraw.Draw(im)
import textwrap
for i,(y0,y1) in enumerate(cells):
    t=crit[i]
    if i==0:
        f=font('SemiBold',17); w=d.textlength(t,font=f); d.text((321-w/2,y0+5),t,font=f,fill=(38,42,48)); continue
    f=font('Regular',15); ls=textwrap.wrap(t,30)
    hh=len(ls)*18; yy=y0+(y1-y0-hh)/2
    for l in ls: d.text((201,yy),l,font=f,fill=(45,48,54)); yy+=18
d.line((245,342,333,342),fill=(70,72,76),width=1)
ink=(38,42,48)
d.text((300,254),'Rúbrica de evaluación del estudiante',font=font('Bold',23),fill=ink)
d.text((521,302),'Fecha:',font=font('Regular',16),fill=ink)
d.text((193,326),'Curso:',font=font('Regular',16),fill=ink)
d.text((521,326),'Unidad:',font=font('Regular',16),fill=ink)

# ---------- hoja central "Criterios de Evaluación" ----------
import math
OX,OY=820,330
poly=[(OX+45,OY+78),(OX+342,OY+52),(OX+280,OY+650),(OX+100,OY+660)]
xs=[p[0] for p in poly]; ys=[p[1] for p in poly]
bx=(min(xs),min(ys),max(xs),max(ys))
inpaint_poly=im.copy(); inpaint(inpaint_poly,bx,200); inpaint(inpaint_poly,bx,200)
# la tablet (pantalla + marco + canto, unos 30 px) queda fuera: la hoja no puede difuminar su borde
TABLET=_offset_quad([(1206.3,372.4),(1760.1,448.4),(1656.0,1229.0),(1099.9,1158.7)],31)
m=Image.new('L',im.size,0); dm=ImageDraw.Draw(m); dm.polygon(poly,fill=255); dm.polygon(TABLET,fill=0)
m=m.filter(ImageFilter.GaussianBlur(2))
im.paste(inpaint_poly,(0,0),m)
th=math.radians(4.8); px,py=OX+52,OY+58
def to_img(x,y):  # coordenadas "derechas" de la hoja -> imagen
    return (px+x*math.cos(th)+y*math.sin(th), py-x*math.sin(th)+y*math.cos(th))
lay=Image.new('RGBA',im.size,(0,0,0,0)); L=ImageDraw.Draw(lay)
items=[('Claridad de la consigna',None,0),('Uso de fuentes','Cita al menos dos autores.',1),('Argumentación','Justifica cada afirmación.',1),
('Comunicación escrita','Revisar la redacción final.',1),('Normas de citado',None,0),('Análisis del caso','Relaciona teoría y práctica.',0),
('Propuesta de mejora','Plantea próximos pasos.',1),('Diseño de la presentación','Organiza las secciones.',0),('Referencias bibliográficas',None,0)]
fm=font('Regular',21); fi=ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-Italic.otf',20)
y=44
for t,sub,chk in items:
    def txt(x,yy,s,f,fill):
        tl=Image.new('RGBA',(520,40),(0,0,0,0)); ImageDraw.Draw(tl).text((0,4),s,font=f,fill=fill)
        tl=tl.rotate(4.8,resample=Image.BICUBIC,expand=True,center=(0,20))
        X,Y=to_img(x,yy); lay.alpha_composite(tl,(int(X),int(Y-tl.height/2-2)))
    X,Y=to_img(14,y); 
    box=[to_img(10+dx,y-8+dy) for dx,dy in [(0,0),(18,0),(18,18),(0,18)]]
    L.polygon(box,outline=(40,44,50,255),width=2)
    if chk:
        L.line([to_img(12,y),to_img(19,y+8),to_img(32,y-14)],fill=(196,52,70,255),width=3)
    txt(40,y,t,fm,(36,40,46,255))
    if sub:
        X,Y=to_img(48,y+26); L.ellipse((X-3,Y-3,X+3,Y+3),fill=(36,40,46,255))
        txt(60,y+26,sub,fi,(36,40,46,255)); y+=72
    else: y+=48
lay=lay.filter(ImageFilter.GaussianBlur(0.35))
clip=Image.new('L',im.size,0); dc=ImageDraw.Draw(clip); dc.polygon(poly,fill=255); dc.polygon(TABLET,fill=0)
lay.putalpha(Image.fromarray(np.minimum(np.asarray(lay.getchannel('A')),np.asarray(clip))))
im=Image.alpha_composite(im.convert('RGBA'),lay).convert('RGB')
im.save(sys.argv[1],quality=90)
