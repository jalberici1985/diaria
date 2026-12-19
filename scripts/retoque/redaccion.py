import sys; import os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from comun import *
U=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../assets/banners-originales/')
im=Image.open(U+'bcb8d0ff-image.jpg').convert('RGB')
# 1) borrar el texto deformado en inglés de la página
clean=im.copy()
for _ in range(2): inpaint(clean,(1338,0,1968,550),185)
pm=Image.new('L',im.size,0); ImageDraw.Draw(pm).polygon([(1338,0),(1968,0),(1968,540),(1338,462)],fill=255)
im.paste(clean,(0,0),pm.filter(ImageFilter.GaussianBlur(1.5)))
# 2) texto en castellano, en perspectiva
W,H=1120,1000
L=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(L)
SR='/usr/share/fonts/truetype/liberation/LiberationSerif-'
f=ImageFont.truetype(SR+'Regular.ttf',35); fb=ImageFont.truetype(SR+'Bold.ttf',38); fi=ImageFont.truetype(SR+'Italic.ttf',35)
ink=(35,35,38,255)
y=6
for t in ['del material de estudio. La elaboración de apuntes propios permite',
          'ordenar los contenidos de la unidad, vincular los conceptos centrales',
          'con ejemplos del aula y orientar la lectura de los estudiantes. Cada',
          'ficha registra la fuente, las citas textuales y una síntesis breve,',
          'para verificar la información antes de llevarla a la clase.']:
    d.text((10,y),t,font=f,fill=ink); y+=46
y+=26; d.text((10,y),'Bibliografía',font=fb,fill=ink); y+=58
def ref(parts,y):
    x=10
    for i,(s,ff) in enumerate(parts):
        for w in s.split(' '):
            ww=d.textlength(w+' ',font=ff)
            if x+ww>W-20: y+=44; x=60
            d.text((x,y),w,font=ff,fill=ink); x+=ww
    return y+56
y=ref([('Camilloni, A. (1998).',f),('La evaluación de los aprendizajes en el debate didáctico contemporáneo.',fi),('Paidós.',f)],y)
y=ref([('Litwin, E. (2008).',f),('El oficio de enseñar: condiciones y contextos.',fi),('Paidós.',f)],y)
y+=14; d.text((10,y),'Lecturas complementarias',font=fb,fill=ink); y+=58
y=ref([('Sautu, R. (2005).',f),('Todo es teoría: objetivos y métodos de investigación.',fi),('Lumiere.',f)],y)
y=ref([('Anijovich, R. y González, C. (2011).',f),('Evaluar para aprender: conceptos e instrumentos.',fi),('Aique.',f)],y)
quad=[(1352,-14),(1934,-8),(1883,549),(1329,452)]  # esquinas alineadas con la perspectiva de la pantalla (diciembre 2026)
c=coeffs(quad,[(0,0),(W,0),(W,H),(0,H)])
warped=L.transform(im.size,Image.PERSPECTIVE,c,Image.BICUBIC).filter(ImageFilter.GaussianBlur(0.6))
im=Image.alpha_composite(im.convert('RGBA'),warped).convert('RGB')
im=crop_ratio(im,2576,16/9,0,0).resize((1600,900),Image.LANCZOS)
im.save(sys.argv[1],quality=88)
