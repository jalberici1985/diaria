import sys; import os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from comun import *
U=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../assets/banners-originales/')
im=Image.open(U+'tesis.jpg').convert('RGB')
# recorte sin rostros: la mesa, las laptops y las manos de los alumnos al centro
# (diciembre 2026: menos borde de abajo para que no se vean las patas de la mesa; más arriba aparecen caras)
im.crop((770,785,1530,1212)).resize((1600,900),Image.LANCZOS).save(sys.argv[1],quality=88)
