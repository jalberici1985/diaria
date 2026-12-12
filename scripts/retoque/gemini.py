import sys, os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from comun import *
import random
U=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../assets/banners-originales/')
im=Image.open(U+'gemini-v2.jpg').convert('RGB')
TX=(32,33,36); MU=(95,99,104); BL=(26,115,232); CARD=(255,255,255); BG=(246,248,252); LN=(225,228,234)
W,H=1600,1200
s=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(s)
d.text((40,22),'9:41   mié 10 dic',font=font('Medium',24),fill=TX)
d.rounded_rectangle((1300,60,1460,108),24,fill=(232,240,254)); d.text((1330,70),'Compartir',font=font('Medium',24),fill=BL)
d.ellipse((1490,58,1546,114),fill=(206,226,214)); d.text((1500,70),'DA',font=font('Bold',24),fill=(31,58,46))
for i in range(3): d.line((40,80+i*12,72,80+i*12),fill=TX,width=4)
# panel izquierdo
d.rectangle((0,130,420,H),fill=(250,251,253)); d.line((420,130,420,H),fill=LN,width=2)
d.text((40,160),'Cuaderno: Unidad 2',font=font('SemiBold',26),fill=MU)
d.rounded_rectangle((24,205,400,255),14,fill=(232,240,254)); d.text((60,214),'Introducción',font=font('Medium',26),fill=BL)
d.text((60,278),'Notas de lectura',font=font('Regular',26),fill=TX)
d.text((40,360),'Fuentes',font=font('SemiBold',26),fill=MU); d.text((370,354),'+',font=font('Regular',34),fill=MU)
for i,t in enumerate(['Programa de la materia','Bibliografía obligatoria','Reglamento de cursada']):
    d.rounded_rectangle((44,412+i*58,66,438+i*58),4,outline=MU,width=3); d.text((84,406+i*58),t,font=font('Regular',25),fill=TX)
d.text((40,610),'Resúmenes en audio',font=font('SemiBold',26),fill=MU)
for i,t in enumerate(['Unidad 2','Glosario de la unidad']):
    d.ellipse((46,662+i*58,68,684+i*58),outline=MU,width=3); d.text((84,656+i*58),t,font=font('Regular',25),fill=TX)
d.text((44,H-100),'Ayuda · Configuración',font=font('Regular',24),fill=MU)
# columna central
def card(x0,y0,x1,y1): d.rounded_rectangle((x0,y0,x1,y1),22,fill=CARD,outline=LN,width=2)
card(460,170,1130,470)
d.text((495,195),'Documentos fuente',font=font('SemiBold',30),fill=TX)
for i,t in enumerate(['Programa de la materia (PDF)','Capítulo 3: lectura obligatoria','Reglamento de evaluación','Apuntes de la clase 4']):
    y=255+i*50; d.rounded_rectangle((498,y+4,518,y+28),3,outline=MU,width=3); d.text((535,y),t,font=font('Regular',25),fill=TX)
card(460,500,1130,760)
d.text((495,525),'Resumen en audio',font=font('SemiBold',30),fill=TX)
rnd=random.Random(4); x=500
while x<1080:
    h=min(46,int(abs(rnd.gauss(0,1))*22+6)*(1.4 if 640<x<900 else 1)); col=BL if x<760 else (170,190,220)
    d.line((x,630-h,x,630+h),fill=col,width=4); x+=9
d.polygon([(500,690),(500,724),(528,707)],fill=TX); d.text((545,690),'4:32 / 12:40',font=font('Regular',22),fill=MU)
d.rounded_rectangle((700,703,1090,711),4,fill=(220,226,236)); d.rounded_rectangle((700,703,860,711),4,fill=BL); d.ellipse((852,697,872,717),fill=BL)
card(460,790,1130,H-40)
d.text((495,815),'Notas de estudio',font=font('SemiBold',30),fill=TX)
for i,t in enumerate(['Conceptos centrales de la unidad','Preguntas para el debate en clase','Citas verificadas con su fuente','Lecturas para la próxima semana']):
    y=875+i*52; d.ellipse((500,y+11,510,y+21),fill=TX); d.text((528,y),t,font=font('Regular',25),fill=TX)
# columna derecha
card(1160,170,1570,560)
d.text((1190,195),'Síntesis de fuentes',font=font('SemiBold',27),fill=TX)
for i,t in enumerate(['Los cuatro documentos','coinciden en los criterios','de evaluación de la','unidad y en las lecturas','obligatorias.']):
    d.text((1190,250+i*38),t,font=font('Regular',23),fill=MU)
d.rounded_rectangle((1190,470,1430,520),14,outline=LN,width=2,fill=CARD); d.text((1212,481),'Ver documentos',font=font('Medium',22),fill=BL)
card(1160,590,1570,960)
d.text((1190,615),'Guía de estudio',font=font('SemiBold',27),fill=TX)
for i,t in enumerate(['1. Definir los conceptos','2. Comparar dos autores','3. Responder el cuestionario','4. Escuchar el resumen']):
    d.text((1190,672+i*44),t,font=font('Regular',23),fill=MU)
s.save(os.path.join(os.path.dirname(os.path.abspath(__file__)),'pantalla_gemini.png'))
s=Image.eval(s,lambda v:int(v*0.96))
# pegar en la tablet, sin tapar los ganchos del soporte
orig=im.copy()
# esquinas medidas sobre los bordes reales de la pantalla (ajuste de rectas al cambio marco/pantalla)
paste_screen(im,s,[(276.9,318.5),(770.7,255.4),(985.1,696.1),(544.3,866.5)])
keep=Image.new('L',im.size,0); dk=ImageDraw.Draw(keep)
dk.polygon([(700,826),(752,808),(764,830),(764,866),(698,872)],fill=255)
dk.polygon([(818,790),(858,762),(904,752),(910,802),(820,814)],fill=255)
im.paste(orig,(0,0),keep.filter(ImageFilter.GaussianBlur(2)))
# nota adhesiva: borrar la letra manuscrita en inglés
reg=im.crop((560,1040,980,1240))
for _ in range(3): reg=reg.filter(ImageFilter.MedianFilter(13))
m=Image.new('L',reg.size,0)
ImageDraw.Draw(m).polygon([(608-560,1158-1040),(740-560,1078-1040),(934-560,1104-1040),(808-560,1184-1040)],fill=255)
im.paste(reg,(560,1040),m.filter(ImageFilter.GaussianBlur(4)))
im=crop_ratio(im,2576,16/9,0,0).resize((1600,900),Image.LANCZOS)
im.save(sys.argv[1],quality=88)
