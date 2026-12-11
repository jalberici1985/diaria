import sys, os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from comun import *
R=os.path.dirname(os.path.abspath(__file__))+'/'
U=R+'../../assets/banners-originales/'
BLUE=(17,141,255); NAVY=(18,35,158); ORA=(230,108,55); GRY=(170,170,175); TX=(37,36,35); MU=(96,94,92); LN=(225,223,221)
W,H=1920,1200

def pantalla():
    s=Image.new('RGB',(W,H),(243,242,241)); d=ImageDraw.Draw(s)
    f=lambda w,z: font(w,z)
    # barra superior
    d.rectangle((0,0,W,88),fill=(37,36,35))
    for i in range(3):
        for j in range(3): d.rectangle((34+i*13,30+j*13,42+i*13,38+j*13),fill=(230,230,230))
    for i,(hh,c) in enumerate([(18,(255,233,124)),(28,(245,200,17)),(38,(230,170,10))]): d.rounded_rectangle((100+i*13,62-hh,110+i*13,62),2,fill=c)
    d.text((152,44),'Microsoft Power BI',font=f('SemiBold',30),fill='white',anchor='lm')
    d.rounded_rectangle((640,22,1180,66),8,fill=(255,255,255)); d.text((690,44),'Buscar',font=f('Regular',24),fill=MU,anchor='lm')
    d.ellipse((656,34,674,52),outline=MU,width=3)
    d.text((1380,44),'Ciclo lectivo 2026',font=f('Regular',22),fill=(220,220,220),anchor='lm')
    d.ellipse((1840,18,1892,70),fill=(206,226,214)); d.text((1866,44),'DA',font=f('Bold',22),fill=(31,58,46),anchor='mm')
    # barra de herramientas
    d.rectangle((0,88,W,150),fill='white'); d.line((0,150,W,150),fill=LN,width=2)
    x=120
    for t in ['Archivo','Guardar','Deshacer','Contraer','Comentarios']:
        d.text((x,119),t,font=f('Regular',24),fill=TX,anchor='lm'); x+=f('Regular',24).getlength(t)+56
    d.rounded_rectangle((1720,102,1890,138),6,fill=(17,94,163)); d.text((1805,120),'Compartir',font=f('Medium',22),fill='white',anchor='mm')
    # riel de íconos
    d.rectangle((0,150,96,H),fill=(250,249,248)); d.line((96,150,96,H),fill=LN,width=2)
    for i,t in enumerate(['Inicio','Crear','Explorar','Métricas','Apps']):
        y=200+i*110; d.rounded_rectangle((30,y-22,66,y+14),8,outline=MU,width=3); d.text((48,y+38),t,font=f('Regular',17),fill=MU,anchor='mm')
    # páginas
    d.rectangle((96,150,360,H),fill='white'); d.line((360,150,360,H),fill=LN,width=2)
    d.text((122,190),'Páginas',font=f('SemiBold',24),fill=TX,anchor='lm')
    for i,t in enumerate(['Inicio','Calendario','Alumnos','Aprobación','Rendimiento','Competencias','Asistencia']):
        y=250+i*62
        if i==0: d.rounded_rectangle((108,y-24,348,y+24),6,fill=(235,243,252)); d.rectangle((108,y-24,113,y+24),fill=BLUE)
        d.text((130,y),t,font=f('Medium' if i==0 else 'Regular',24),fill=TX,anchor='lm')
    # panel derecho
    RX=1480
    d.rectangle((RX,150,W,H),fill='white'); d.line((RX,150,RX,H),fill=LN,width=2)
    d.text((RX+30,195),'Tendencias',font=f('SemiBold',28),fill=TX,anchor='lm')
    d.rounded_rectangle((RX+290,176,RX+420,214),6,fill=(16,124,110)); d.text((RX+355,195),'+ Nuevo',font=f('Medium',20),fill='white',anchor='mm')
    d.text((RX+30,255),'Período',font=f('Regular',20),fill=MU,anchor='lm')
    d.rounded_rectangle((RX+30,275,RX+410,318),6,outline=LN,width=2); d.text((RX+46,297),'Primer cuatrimestre',font=f('Regular',21),fill=TX,anchor='lm')
    d.text((RX+30,360),'Indicadores',font=f('SemiBold',24),fill=TX,anchor='lm')
    d.text((RX+300,360),'N',font=f('SemiBold',20),fill=MU,anchor='mm'); d.text((RX+385,360),'%',font=f('SemiBold',20),fill=MU,anchor='mm')
    rows=[('Retención',BLUE,'312','84%'),('Aprobación final',NAVY,'274','92%'),('Historia académica',ORA,'198','71%'),('Asistencia',(16,124,110),'288','89%'),('Promoción',GRY,'163','64%'),('Recursantes',(118,73,170),'41','11%')]
    for i,(t,c,n,p) in enumerate(rows):
        y=410+i*54; d.line((RX+20,y-27,W-20,y-27),fill=LN,width=1)
        d.rectangle((RX+30,y-9,RX+48,y+9),fill=c); d.text((RX+60,y),t,font=f('Regular',21),fill=TX,anchor='lm')
        d.text((RX+300,y),n,font=f('Regular',20),fill=MU,anchor='mm'); d.text((RX+385,y),p,font=f('Regular',20),fill=MU,anchor='mm')
    # lienzo del informe
    X0=390
    d.text((X0,205),'Indicadores académicos',font=f('SemiBold',40),fill=TX,anchor='lm')
    cw=(RX-30-X0-3*24)//4
    def card(x,y,w,h): d.rounded_rectangle((x,y,x+w,y+h),10,fill='white',outline=LN,width=2)
    kp=[('Retención','84%','Ciclo 2026'),('Aprobación','92%','Finales'),('Rendimiento','78%','Promedio general'),('Meta anual',None,'98%')]
    for i,(t,v,sub) in enumerate(kp):
        x=X0+i*(cw+24); card(x,255,cw,190); d.text((x+22,290),t,font=f('SemiBold',22),fill=TX,anchor='lm')
        if v: d.text((x+22,360),v,font=f('SemiBold',54),fill=TX,anchor='lm'); d.text((x+22,418),sub,font=f('Regular',20),fill=MU,anchor='lm')
        else:
            cx,cy=x+cw//2,420; d.arc((cx-80,cy-80,cx+80,cy+80),180,360,fill=(225,225,225),width=26); d.arc((cx-80,cy-80,cx+80,cy+80),180,356,fill=(16,124,110),width=26)
            d.text((cx,cy-22),'98%',font=f('SemiBold',30),fill=TX,anchor='mm')
    def pie(cx,cy,r,parts,hole=0):
        a=-90
        for v,c in parts: d.pieslice((cx-r,cy-r,cx+r,cy+r),a,a+v*3.6,fill=c); a+=v*3.6
        if hole: d.ellipse((cx-hole,cy-hole,cx+hole,cy+hole),fill='white')
    def legend(x,y,items):
        for i,(t,c) in enumerate(items):
            d.ellipse((x,y+i*40-9,x+18,y+i*40+9),fill=c); d.text((x+28,y+i*40),t,font=f('Regular',21),fill=TX,anchor='lm')
    bw=(RX-30-X0-24)//2; bh=(H-90-475-24)//2
    charts=[('Retención por cohorte',[(67,BLUE),(24,ORA),(9,GRY)],0,[('Retención',BLUE),('Abandono',ORA),('Sin datos',GRY)]),
            ('Rendimiento académico',[(52,BLUE),(21,ORA),(15,NAVY),(12,GRY)],70,[('Aprobados',BLUE),('Desaprobados',ORA),('Promocionados',NAVY),('Ausentes',GRY)]),
            ('Aprobación por materia',[(45,ORA),(31,BLUE),(24,GRY)],0,[('Aprobación',BLUE),('Recuperatorio',ORA),('Pendiente',GRY)]),
            ('Asistencia',[(75,BLUE),(15,ORA),(10,GRY)],70,[('Presente',BLUE),('Ausente',ORA),('Justificada',GRY)])]
    for i,(t,parts,hole,leg) in enumerate(charts):
        x=X0+(i%2)*(bw+24); y=475+(i//2)*(bh+24); card(x,y,bw,bh)
        d.text((x+24,y+38),t,font=f('SemiBold',24),fill=TX,anchor='lm')
        r=min(bh//2-48,150); pie(x+60+r,y+bh//2+22,r,parts,hole)
        legend(x+bw-240,y+bh//2-30,leg)
    return s

im=Image.open(U+'powerbi-v2.jpg').convert('RGB')
orig=im.copy()
s=pantalla(); s.save(R+'pantalla_powerbi.png')
s=Image.eval(s,lambda v:int(v*0.95))
paste_quad(im,s,[(395,321),(1519,225),(1673,846),(597,1169)],soften=0.7)
# la mano que señala queda por delante de la pantalla
h,sat,v=[np.asarray(c).astype(float) for c in orig.convert('HSV').split()]
h=h*360/255; sat/=255; v/=255
skin=((h>2)&(h<40)&(sat>0.15)&(sat<0.62)&(v>0.25))
yy,xx=np.mgrid[0:v.shape[0],0:v.shape[1]]
skin|=(v<0.45)&(xx>1440)&(xx<1580)&(yy>680)&(yy<860)  # sombra entre los dedos
poly=Image.new('L',im.size,0); ImageDraw.Draw(poly).polygon([(1280,580),(1720,540),(1720,1010),(1360,920),(1280,700)],fill=255)
m=Image.fromarray((skin*255).astype(np.uint8)); m=Image.fromarray(np.minimum(np.asarray(m),np.asarray(poly)))
m=m.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.MinFilter(9)).filter(ImageFilter.MinFilter(11)).filter(ImageFilter.MaxFilter(11))
im.paste(orig,(0,0),m.filter(ImageFilter.GaussianBlur(1.5)))
im=crop_ratio(im,2576,16/9,0,0).resize((1600,900),Image.LANCZOS)
im.save(sys.argv[1],quality=88)
