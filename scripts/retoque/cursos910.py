# Banners de los cursos 9 y 10 (Herramientas definitivo del 19/12/2026, Pacientes provisorio).
# Herramientas: se suaviza la pantalla de la notebook, que tiene letras inventadas por Gemini.
import os
from PIL import Image, ImageFilter, ImageDraw
R = os.path.dirname(os.path.abspath(__file__))
U = os.path.join(R, '../../assets/banners-originales/')
D = os.path.join(R, '../../public/banners/')

def a169(im):
    w, h = im.size
    nh = round(w * 9 / 16)
    if nh <= h:
        y = (h - nh) // 2
        return im.crop((0, y, w, y + nh))
    nw = round(h * 16 / 9)
    x = (w - nw) // 2
    return im.crop((x, 0, x + nw, h))

im = Image.open(U + 'herramientas-gemini.jpg').convert('RGB')
caja = (985, 490, 1300, 1030)  # pantalla de la notebook entre los paneles (sobre 2576 px de ancho)
mask = Image.new('L', im.size, 0)
ImageDraw.Draw(mask).rectangle(caja, fill=255)
mask = mask.filter(ImageFilter.GaussianBlur(14))
im = Image.composite(im.filter(ImageFilter.GaussianBlur(2.2)), im, mask)
a169(im).resize((1600, 900), Image.LANCZOS).save(D + 'herramientas-ia-video-audio-interactivos.jpg', quality=86, optimize=True, progressive=True)

im = Image.open(U + 'pacientes-gemini.jpg').convert('RGB')
a169(im).resize((1600, 900), Image.LANCZOS).save(D + 'pacientes-virtuales-gamificacion-salud.jpg', quality=86, optimize=True, progressive=True)
