"""Banners del campus: recorte 6:1 y desenfoque suave.

Originales en assets/banners-campus-originales/ (2576x1449, generados con Gemini).
Salida en public/banners/campus/ (2400x400). El velo verde y el texto los pone
la página (components/campus/BannerCampus.tsx), no la imagen.

    python3 scripts/retoque/campus.py
"""
import os
from PIL import Image, ImageFilter

AQUI = os.path.dirname(os.path.abspath(__file__))
ORIG = os.path.join(AQUI, '../../assets/banners-campus-originales/')
DEST = os.path.join(AQUI, '../../public/banners/campus/')
ANCHO, ALTO = 2400, 400  # 6:1
DESENFOQUE = 7  # radio gaussiano sobre la imagen final

# Borde superior del recorte (en píxeles del original), elegido para que entren los objetos.
RECORTES = {
    'modulo-1': 770,
    'modulo-2': 640,
    'modulo-3': 720,
    'modulo-4': 470,
    'entrega-final': 720,
    'evaluacion': 560,
}

os.makedirs(DEST, exist_ok=True)
for nombre, arriba in RECORTES.items():
    im = Image.open(ORIG + nombre + '.jpg').convert('RGB')
    w, h = im.size
    alto = round(w * ALTO / ANCHO)
    arriba = max(0, min(arriba, h - alto))
    im = im.crop((0, arriba, w, arriba + alto)).resize((ANCHO, ALTO), Image.LANCZOS)
    im = im.filter(ImageFilter.GaussianBlur(DESENFOQUE))
    im.save(DEST + nombre + '.jpg', quality=80, optimize=True, progressive=True)
    print(nombre, im.size, os.path.getsize(DEST + nombre + '.jpg') // 1024, 'KB')
