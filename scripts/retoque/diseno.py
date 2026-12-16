import sys; import os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from comun import *
R=os.path.dirname(os.path.abspath(__file__))+'/'
U=R+'../../assets/banners-originales/'
im=Image.open(U+'diseno.jpg').convert('RGB')

# Pantalla de la notebook central: un aula virtual ficticia en castellano (sin marcas reales)
W,H=1600,1000
G=(46,110,86); GL=(226,240,233); TX=(38,42,46); MU=(105,112,118); LN=(222,226,229); AC=(232,140,40)
def pantalla():
    s=Image.new('RGB',(W,H),(246,247,248)); d=ImageDraw.Draw(s); f=font
    d.rectangle((0,0,W,92),fill=G)
    d.rounded_rectangle((30,24,74,68),8,fill=(255,255,255)); d.text((52,46),'A',font=f('Bold',30),fill=G,anchor='mm')
    d.text((96,46),'Aula virtual',font=f('SemiBold',36),fill='white',anchor='lm')
    d.text((W-270,46),'Mis cursos',font=f('Regular',28),fill=(225,240,232),anchor='lm')
    d.ellipse((W-80,22,W-32,70),fill=(206,226,214)); d.text((W-56,46),'MP',font=f('Bold',20),fill=G,anchor='mm')
    # índice
    d.rectangle((0,92,380,H),fill='white'); d.line((380,92,380,H),fill=LN,width=2)
    d.text((32,140),'Unidad 2',font=f('SemiBold',34),fill=TX,anchor='lm')
    for i,(t,on) in enumerate([('Bienvenida',False),('Semana 1',True),('Semana 2',False),('Semana 3',False),('Evaluación',False),('Consultas',False)]):
        y=215+i*78
        if on: d.rounded_rectangle((18,y-30,362,y+30),8,fill=GL); d.rectangle((18,y-30,25,y+30),fill=G)
        d.text((46,y),t,font=f('SemiBold' if on else 'Regular',30),fill=TX,anchor='lm')
    # contenido de la semana
    X=420
    d.text((X,150),'Semana 1 · Presentación del problema',font=f('SemiBold',44),fill=TX,anchor='lm')
    d.text((X,206),'Propósito: identificar el problema y sus causas',font=f('Regular',28),fill=MU,anchor='lm')
    acts=[('Lectura guiada','20 min',(66,133,244)),('Video breve','8 min',(219,68,55)),('Foro con consigna','30 min',G),('Cuestionario con devolución','15 min',AC)]
    for i,(t,m,c) in enumerate(acts):
        y=262+i*150; d.rounded_rectangle((X,y,1150,y+120),12,fill='white',outline=LN,width=2)
        d.rounded_rectangle((X+24,y+30,X+84,y+90),12,fill=c)
        d.text((X+108,y+60),t,font=f('Medium',34),fill=TX,anchor='lm'); d.text((1120,y+60),m,font=f('Regular',26),fill=MU,anchor='rm')
        if i<2: d.ellipse((1170,y+40,1210,y+80),fill=G); d.line((1180,y+60,1188,y+69,1201,y+50),fill='white',width=5)
        else: d.ellipse((1170,y+40,1210,y+80),outline=LN,width=4)
    # panel derecho: avance y entrega
    d.rounded_rectangle((1240,250,1570,470),12,fill='white',outline=LN,width=2)
    d.text((1264,290),'Tu avance',font=f('SemiBold',30),fill=TX,anchor='lm')
    d.rounded_rectangle((1264,340,1546,368),14,fill=LN); d.rounded_rectangle((1264,340,1264+int(282*.5),368),14,fill=G)
    d.text((1264,420),'50 %',font=f('SemiBold',44),fill=TX,anchor='lm')
    d.rounded_rectangle((1240,500,1570,790),12,fill='white',outline=LN,width=2)
    d.text((1264,540),'Próxima entrega',font=f('SemiBold',30),fill=TX,anchor='lm')
    d.text((1264,595),'Análisis del caso',font=f('Regular',28),fill=TX,anchor='lm')
    d.text((1264,640),'Viernes 14 · 23:59',font=f('Regular',26),fill=MU,anchor='lm')
    d.rounded_rectangle((1264,672,1440,716),8,fill=G); d.text((1352,694),'Entregar',font=f('Medium',24),fill='white',anchor='mm')
    d.text((X,900),'Semana 2 · Análisis de casos  ·  se habilita el lunes',font=f('Regular',28),fill=MU,anchor='lm')
    d.text((32,H-60),'Consultas: respuesta en 48 h',font=f('Regular',24),fill=MU,anchor='lm')
    return s
# esquinas del área clara de la pantalla original, detectadas por brillo (scripts: se deja el marco negro completo a la vista)
# la barra de íconos de la foto (con logos de programas) pasa a ser marco negro, como el borde inferior de la notebook
marco=Image.new('L',im.size,0)
ImageDraw.Draw(marco).polygon([(1592,962),(1982,1052),(1971,1095),(1583,1004)],fill=255)
im.paste(Image.new('RGB',im.size,(18,18,20)),(0,0),marco.filter(ImageFilter.GaussianBlur(1.2)))
# borde inferior paralelo al superior: deja un marco negro parejo abajo
paste_quad(im,pantalla(),[(1652,717),(2037,803),(1976,1061),(1593,971)],soften=0.6)

# recorte sin el rostro de perfil de la izquierda
im=im.crop((721,406,2576,1449)).resize((1600,900),Image.LANCZOS)

# logos de Moodle y Google Classroom abajo a la izquierda, con el margen y el tamaño de Power BI
# (ícono de unos 84 px y texto blanco con sombra suave), en dos renglones para no tapar la imagen.
from PIL import ImageFilter
H=84; X=56; FILAS=[('moodle','Moodle',672),('googleclassroom','Google Classroom',776)]
fz=font('SemiBold',66)
sombra=Image.new('L',im.size,0); ds=ImageDraw.Draw(sombra)
for _,texto,y in FILAS:
    ds.rounded_rectangle((X+3,y+5,X+H+3,y+H+5),16,fill=140)
    ds.text((X+H+22,y+H/2+3),texto,font=fz,fill=200,anchor='lm')
im.paste(Image.new('RGB',im.size,(10,14,12)),(0,0),sombra.filter(ImageFilter.GaussianBlur(8)))
d=ImageDraw.Draw(im)
for nombre,texto,y in FILAS:
    ic=Image.open(R+f'logo_{nombre}.png').resize((H,H),Image.LANCZOS)
    im.paste(ic,(X,y),ic)
    d.text((X+H+20,y+H/2),texto,font=fz,fill='white',anchor='lm')
im.save(sys.argv[1],quality=88)
