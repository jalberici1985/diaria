import sys; import os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from comun import *
U=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../assets/banners-originales/')
im=Image.open(U+'diseno.jpg').convert('RGB')
# página del documento en la laptop central: se borra el texto ilegible y se escribe una secuencia en castellano
quad=[(1700,798),(1948,846),(1932,1004),(1664,972)]
clean=im.copy()
for _ in range(2): inpaint(clean,(1660,795,1950,1005),175)
m=Image.new('L',im.size,0); ImageDraw.Draw(m).polygon(quad,fill=255)
im.paste(clean,(0,0),m.filter(ImageFilter.GaussianBlur(3)))
W,H=960,640
L=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(L)
ink=(55,58,62,235); f=font('Regular',30); fb=font('SemiBold',40); fs=font('SemiBold',32)
y=10
d.text((20,y),'Unidad 2 · Secuencia semanal',font=fb,fill=ink); y+=70
for t,b in [('Semana 1 · Presentación del problema',True),('Video breve, lectura guiada y foro con consigna.',False),
            ('Semana 2 · Análisis de casos',True),('Trabajo en grupo y cuestionario con devolución.',False),
            ('Semana 3 · Producción final',True),('Entrega con rúbrica publicada desde el inicio.',False)]:
    d.text((20 if b else 44,y),t,font=fs if b else f,fill=ink); y+=48 if b else 62
warped=L.transform(im.size,Image.PERSPECTIVE,coeffs(quad,[(0,0),(W,0),(W,H),(0,H)]),Image.BICUBIC).filter(ImageFilter.GaussianBlur(0.8))
im=Image.alpha_composite(im.convert('RGBA'),warped).convert('RGB')
# recorte sin el rostro de perfil de la izquierda
im.crop((721,406,2576,1449)).resize((1600,900),Image.LANCZOS).save(sys.argv[1],quality=88)
