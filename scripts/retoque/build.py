import sys,subprocess; import os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from comun import *
U=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../assets/banners-originales/')
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../public/banners/')
R=os.path.dirname(os.path.abspath(__file__))+'/'
# portada: imagen completa (es la única con rostros); se borran las palabras en inglés de la pizarra
im=Image.open(U+'326d5bdd-image.jpg').convert('RGB')
for box,thr in [((2040,0,2296,120),182),((1600,32,1682,80),188),((1694,24,1762,54),194)]:
    inpaint(im,box,thr); inpaint(im,box,thr)
im.resize((2400,1029),Image.LANCZOS).save(D+'portada.jpg',quality=86,optimize=True,progressive=True)
for script,name in [('claude.py','claude-docencia-investigacion'),('gemini.py','gemini-notebook-educacion-superior'),('powerbi.py','indicadores-power-bi'),('redaccion.py','redaccion-academica-ia'),('diseno.py','diseno-cursos-virtuales-ia'),('tesis.py','tesis-trabajos-finales-ia'),('simulacion.py','simulacion-clinica-salud')]:
    subprocess.run([sys.executable,'-I',R+script,D+name+'.jpg'],check=True)
# evaluación: 2576x1449 -> 16:9
subprocess.run([sys.executable,'-I',R+'evaluacion.py',R+'_evaluacion_tmp.jpg'],check=True)
im=Image.open(R+'_evaluacion_tmp.jpg')
crop_ratio(im,2576,16/9,0,0).resize((1600,900),Image.LANCZOS).save(D+'evaluacion-seguimiento-ia.jpg',quality=86,optimize=True,progressive=True)
for n in ['portada','claude-docencia-investigacion','gemini-notebook-educacion-superior','evaluacion-seguimiento-ia','indicadores-power-bi','redaccion-academica-ia','diseno-cursos-virtuales-ia','tesis-trabajos-finales-ia','simulacion-clinica-salud']:
    i=Image.open(D+n+'.jpg'); print(n,i.size)
