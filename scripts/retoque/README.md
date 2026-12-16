# Retoque de banners

Genera los 9 banners de `public/banners/` a partir de los originales en `assets/banners-originales/`.

    python3 scripts/retoque/build.py

Requiere Python 3 con Pillow y numpy, y las fuentes Inter y Liberation Serif instaladas.

Las pantallas de Gemini Notebook y de Evaluación se pegan con `paste_screen` (`comun.py`): esquinas medidas sobre los bordes reales y recorte con la forma del marco oscuro, para que calcen aunque los bordes de la foto no sean rectos y respeten las esquinas redondeadas.

Qué hace cada uno:
- Portada: imagen completa 21:9 (es el único banner con rostros); se borran las palabras en inglés de la pizarra.
- Claude: recorte sin el rostro, escritorio claro en lugar de la mesa de madera, pantalla nueva en castellano.
- Gemini Notebook (`gemini.py`, original `gemini-v2.jpg` con el logo): pantalla de la tablet en castellano, respetando los soportes; nota adhesiva sin la letra en inglés.
- Evaluación: rúbrica, hoja de criterios, nota adhesiva y tablet en castellano; avatar con iniciales.
- Power BI (`powerbi.py`, original `powerbi-v2.jpg` con el logo): tablero completo en castellano pegado en perspectiva; la mano que señala queda por delante.
- Redacción: página del monitor en castellano con bibliografía real.
- Diseño de Cursos Virtuales (`diseno.py`): recorte sin el rostro de perfil; página del documento de la laptop con una secuencia semanal en castellano.
- Tesis (`tesis.py`): recorte sin rostros, sin la pizarra ni la pantalla con texto ilegible.
- Simulación (`simulacion.py`): recorte sin rostros; quedan el maniquí, las manos y los guardapolvos.

## Banners del campus

    python3 scripts/retoque/campus.py

Recorta a 6:1 y desenfoca las 6 fotos de `assets/banners-campus-originales/` (mismo escritorio a distintas horas) en `public/banners/campus/`. El borde superior de cada recorte está en `RECORTES`. El texto y el velo verde los pone `components/campus/BannerCampus.tsx`.
