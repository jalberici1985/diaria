import sys; import os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from comun import *
U=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../assets/banners-originales/')
im=Image.open(U+'tesis.jpg').convert('RGB')
# recorte sin rostros: la mesa, las laptops y las manos de los alumnos al centro
im.crop((720,785,1600,1280)).resize((1600,900),Image.LANCZOS).save(sys.argv[1],quality=88)
