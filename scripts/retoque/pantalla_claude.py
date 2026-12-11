import sys; import os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from comun import *
W,H=1500,960
im=Image.new('RGB',(W,H),(250,249,246)); d=ImageDraw.Draw(im)
# barra del navegador
d.rectangle((0,0,W,92),fill=(232,233,236)); d.rounded_rectangle((150,10,470,50),10,fill=(250,249,246))
d.text((175,18),'Claude',font=font('Medium',22),fill=(60,60,60))
for i,c in enumerate([(237,106,94),(245,191,79),(98,197,84)]): d.ellipse((20+i*34,20,42+i*34,42),fill=c)
d.rounded_rectangle((150,56,1150,86),12,fill=(250,249,246)); d.text((172,59),'claude.ai/project/asistente-de-docencia',font=font('Regular',19),fill=(95,95,95))
# barra lateral
d.rectangle((0,92,300,H),fill=(241,239,233)); d.line((300,92,300,H),fill=(222,220,214),width=2)
cx,cy=42,140
for a in range(0,180,30):
    import math; r=17; t=math.radians(a)
    d.line((cx-r*math.cos(t),cy-r*math.sin(t),cx+r*math.cos(t),cy+r*math.sin(t)),fill=(217,119,87),width=5)
d.text((70,118),'Claude',font=ImageFont.truetype(SERIF,40),fill=(30,30,30))
y=205
d.text((26,y),'Proyectos',font=font('SemiBold',20),fill=(120,118,110)); y+=42
for t,sel in [('Asistente de Docencia',True),('Secuencias didácticas',False),('Rúbricas de evaluación',False),('Tutoría de la materia',False)]:
    if sel: d.rounded_rectangle((14,y-8,286,y+34),10,fill=(228,225,216))
    d.text((30,y),t,font=font('Medium' if sel else 'Regular',21),fill=(40,40,40)); y+=52
# área principal
d.text((340,112),'Asistente de Docencia',font=font('SemiBold',25),fill=(40,40,40))
d.rounded_rectangle((760,170,1450,262),18,fill=(236,233,224))
d.multiline_text((785,184),'Armá una secuencia de 4 clases para la\nUnidad 2, con una rúbrica analítica.',font=font('Regular',23),fill=(35,35,35),spacing=8)
x=360;y=300
d.text((x,y),'Secuencia didáctica · Unidad 2',font=font('Bold',27),fill=(25,25,25)); y+=50
for t in ['Clase 1: diagnóstico y objetivos de la unidad','Clase 2: lectura guiada y análisis de casos','Clase 3: producción en pequeños grupos','Clase 4: presentación y devolución']:
    d.ellipse((x+4,y+12,x+12,y+20),fill=(40,40,40)); d.text((x+28,y),t,font=font('Regular',23),fill=(40,40,40)); y+=40
y+=22; d.text((x,y),'Rúbrica analítica',font=font('Bold',27),fill=(25,25,25)); y+=50
for t in ['Comprensión de los conceptos centrales','Uso y citado de fuentes','Claridad de la producción escrita','Niveles: inicial, en proceso, logrado, destacado']:
    d.ellipse((x+4,y+12,x+12,y+20),fill=(40,40,40)); d.text((x+28,y),t,font=font('Regular',23),fill=(40,40,40)); y+=40
d.rounded_rectangle((340,H-95,1460,H-30),20,fill=(255,255,255),outline=(222,220,214),width=2)
d.text((372,H-77),'Responder…',font=font('Regular',22),fill=(150,150,150))
d.rounded_rectangle((1398,H-85,1446,H-40),10,fill=(217,119,87))
im.save(os.path.join(os.path.dirname(os.path.abspath(__file__)),'pantalla_claude.png'))
