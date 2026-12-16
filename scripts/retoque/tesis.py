import sys; import os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from comun import *
U=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../assets/banners-originales/')
im=Image.open(U+'tesis.jpg').convert('RGB')
# recorte sin rostros ni la pizarra y la pantalla con texto ilegible: manos, laptops y apuntes
im.crop((460,799,1616,1449)).resize((1600,900),Image.LANCZOS).save(sys.argv[1],quality=88)
