# Retoque de banners

Genera los 6 banners de `public/banners/` a partir de los originales en `assets/banners-originales/`.

    python3 scripts/retoque/build.py

Requiere Python 3 con Pillow y numpy, y las fuentes Inter y Liberation Serif instaladas.

Qué hace cada uno:
- Portada: imagen completa 21:9 (es el único banner con rostros); se borran las palabras en inglés de la pizarra.
- Claude: recorte sin el rostro, escritorio claro en lugar de la mesa de madera, pantalla nueva en castellano.
- Gemini Notebook (`gemini.py`, original `gemini-v2.jpg` con el logo): pantalla de la tablet en castellano, respetando los soportes; nota adhesiva sin la letra en inglés.
- Evaluación: rúbrica, hoja de criterios, nota adhesiva y tablet en castellano; avatar con iniciales.
- Power BI (`powerbi.py`, original `powerbi-v2.jpg` con el logo): tablero completo en castellano pegado en perspectiva; la mano que señala queda por delante.
- Redacción: página del monitor en castellano con bibliografía real.
