import sys; import os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from comun import *
U=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../assets/banners-originales/')
im=Image.open(U+'simulacion.jpg').convert('RGB')
# recorte sin rostros: el maniquí (paciente simulado) al centro, con el monitor y los guardapolvos
im.crop((646,490,2046,1278)).resize((1600,900),Image.LANCZOS).save(sys.argv[1],quality=88)
