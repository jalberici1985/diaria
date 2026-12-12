"""Genera public/recursos/planilla-ejemplo-power-bi.xlsx (datos 100 % ficticios).
Uso: python3 scripts/recursos/planilla_power_bi.py"""
import random
from datetime import date, timedelta
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment

random.seed(2026)
VERDE = PatternFill("solid", fgColor="315242")
BLANCO = Font(bold=True, color="FFFFFF")
NEGRITA = Font(bold=True)

materias = [("MAT1", "Matemática I", 1), ("INT1", "Introducción a la Educación", 1), ("COM1", "Comunicación Escrita", 1)]
# Nombres como suelen venir escritos a mano en la planilla de asistencia (a normalizar en Power Query)
variantes = {"MAT1": ["Matemática I", "Matematica 1", "Matemática I "], "INT1": ["Introducción a la Educación", "Intro. a la Educación"], "COM1": ["Comunicación Escrita", "comunicación escrita"]}
carreras = ["Profesorado de Matemática", "Profesorado de Lengua"]
estudiantes = [(f"E{n:03d}", 2025 if n <= 12 else 2026, carreras[n % 2]) for n in range(1, 31)]
fechas = [date(2026, 3, 4) + timedelta(weeks=i) for i in range(10)]

wb = Workbook()
ley = wb.active
ley.title = "Léame"
lineas = [
    ("Planilla de ejemplo para el curso de Power BI — DIARIA", True),
    ("Todos los datos son ficticios: no corresponden a personas reales.", False),
    ("", False),
    ("Hojas", True),
    ("Asistencia: planilla «desordenada», como suele llegar. Título arriba, una fila vacía, una columna por clase con P (presente) o A (ausente), nombres de materias escritos de distintas maneras y una fila de total al final.", False),
    ("Hechos: una fila por estudiante y materia con su condición (Aprobado, Desaprobado, Ausente, Libre). Ya está ordenada.", False),
    ("Estudiantes y Materias: tablas de dimensiones para armar el modelo en estrella.", False),
    ("", False),
    ("Qué practicar", True),
    ("1. Asistencia: quitar las filas superiores, usar la primera fila como encabezado, quitar la fila de total, normalizar los nombres de materias y anular la dinamización de las fechas.", False),
    ("2. Relacionar Hechos con Estudiantes (CodigoEstudiante) y con Materias (CodigoMateria).", False),
    ("3. Calcular Inscriptos, Aprobados, Tasa de aprobación y Asistencia media con las fórmulas del módulo 3.", False),
    ("", False),
    ("Cuando tengas datos reales de tu institución, usá la misma estructura y reemplazá nombres y documentos por un código (Ley 25.326).", False),
]
for i, (t, b) in enumerate(lineas, 1):
    c = ley.cell(row=i, column=1, value=t)
    c.alignment = Alignment(wrap_text=True, vertical="top")
    if b: c.font = Font(bold=True, size=13 if i == 1 else 11)
ley.column_dimensions["A"].width = 110

# Perfil de asistencia por estudiante y materia: define también la condición
perfil = {}
for cod, coh, _ in estudiantes:
    base = random.choice([0.95, 0.9, 0.85, 0.8, 0.7, 0.55, 0.35])
    for m, _, _ in materias:
        perfil[(cod, m)] = max(0.1, min(1.0, base + random.uniform(-0.12, 0.12)))

asis = wb.create_sheet("Asistencia")
asis["A1"] = "Asistencia 1er cuatrimestre 2026"
asis["A1"].font = Font(bold=True, size=13)
enc = ["Código", "Materia"] + [f.strftime("%d/%m/%Y") for f in fechas]
for j, t in enumerate(enc, 1):
    c = asis.cell(row=3, column=j, value=t); c.font = BLANCO; c.fill = VERDE
fila = 4
presentes = {}
for m, _, _ in materias:
    for cod, _, _ in estudiantes:
        p = perfil[(cod, m)]
        marcas = ["P" if random.random() < p else "A" for _ in fechas]
        presentes[(cod, m)] = marcas.count("P") / len(marcas)
        asis.cell(row=fila, column=1, value=cod)
        asis.cell(row=fila, column=2, value=random.choice(variantes[m]))
        for j, v in enumerate(marcas, 3):
            asis.cell(row=fila, column=j, value=v)
        fila += 1
asis.cell(row=fila, column=1, value="TOTAL PRESENTES").font = NEGRITA
for j in range(3, 3 + len(fechas)):
    col = asis.cell(row=3, column=j).column_letter
    asis.cell(row=fila, column=j, value=f'=COUNTIF({col}4:{col}{fila-1},"P")').font = NEGRITA
asis.column_dimensions["B"].width = 30
for j in range(3, 3 + len(fechas)):
    asis.column_dimensions[asis.cell(row=3, column=j).column_letter].width = 11

def condicion(a):
    if a < 0.5: return "Libre"
    r = random.random()
    if a >= 0.8: return "Aprobado" if r < 0.8 else ("Desaprobado" if r < 0.95 else "Ausente")
    return "Aprobado" if r < 0.45 else ("Desaprobado" if r < 0.8 else "Ausente")

def tabla(nombre, encabezados, filas, anchos):
    h = wb.create_sheet(nombre)
    for j, t in enumerate(encabezados, 1):
        c = h.cell(row=1, column=j, value=t); c.font = BLANCO; c.fill = VERDE
    for i, f in enumerate(filas, 2):
        for j, v in enumerate(f, 1): h.cell(row=i, column=j, value=v)
    for j, w in enumerate(anchos, 1): h.column_dimensions[h.cell(row=1, column=j).column_letter].width = w
    h.freeze_panes = "A2"

hechos = [(cod, m, coh, condicion(presentes[(cod, m)])) for m, _, _ in materias for cod, coh, _ in estudiantes]
tabla("Hechos", ["CodigoEstudiante", "CodigoMateria", "Cohorte", "Condicion"], hechos, [18, 15, 10, 14])
tabla("Estudiantes", ["CodigoEstudiante", "Cohorte", "Carrera"], estudiantes, [18, 10, 30])
tabla("Materias", ["CodigoMateria", "Materia", "AnioPlan"], materias, [15, 32, 10])

wb.save("public/recursos/planilla-ejemplo-power-bi.xlsx")
from collections import Counter
print(Counter(h[3] for h in hechos))
