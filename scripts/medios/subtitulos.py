# Uso: python3 subtitulos.py video.json carpeta-con-aNN.mp3 salida.vtt [--unir N]
# Los tiempos replican armar.py (0,5 s antes y 0,9 s después de cada audio de diapositiva).
# Subtítulos WebVTT a partir del json del video y los audios por diapositiva (mismas medidas que armar.py)
import json, re, sys, subprocess, os, tempfile
from cortes import silencios
d = json.load(open(sys.argv[1])); dd = sys.argv[2]; out = sys.argv[3]
PRE, POST, MAX = 0.5, 0.9, 84
def dur(f): return float(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f],capture_output=True,text=True).stdout)
def partir(t):
    frases = [f.strip() for f in re.split(r"(?<=[.?!:])\s+", t.strip()) if f.strip()]
    res = []
    for f in frases:
        while len(f) > MAX:
            mitad = len(f) // 2
            cortes = [m.end() for m in re.finditer(r"[,;] ", f)] or [m.end() for m in re.finditer(r" ", f)]
            c = min(cortes, key=lambda k: abs(k - mitad))
            if len(f) <= MAX * 1.3 or not cortes:
                c = min([m.end() for m in re.finditer(r" ", f)], key=lambda k: abs(k - mitad))
            res.append(f[:c].strip()); f = f[c:].strip()
        res.append(f)
    return res
def ubicar(trozos, sil, D):
    habla = lambda t: t - sum(max(0, min(b, t) - a) for a, b in sil if a < t)
    total = habla(D)
    def real(h):  # tiempo real para un tiempo de habla h
        lo, hi = 0.0, D
        for _ in range(40):
            m = (lo + hi) / 2
            if habla(m) < h: lo = m
            else: hi = m
        return lo
    L = [len(re.sub(r"\W", "", x)) for x in trozos]; acc = 0; out = []
    pausas = [(a + b) / 2 for a, b in sil if a > 0.05 and b < D - 0.05]
    for x in L[:-1]:
        acc += x; h = total * acc / sum(L)
        cerca = [p for p in pausas if abs(habla(p) - h) < 0.8 and (not out or p > out[-1] + 0.6)]
        out.append(min(cerca, key=lambda p: abs(habla(p) - h)) if cerca else real(h))
    return out
def ts(t):
    h, r = divmod(t, 3600); m, s = divmod(r, 60)
    return f"{int(h):02d}:{int(m):02d}:{s:06.3f}"
# --unir 4: la diapositiva 4 y la 5 se subtitulan como un solo tramo (cuando el corte entre ellas es dudoso)
unir = {int(sys.argv[sys.argv.index("--unir") + 1])} if "--unir" in sys.argv else set()
cues = []; t0 = 0; saltar = False
for i, sl in enumerate(d["slides"], 1):
    if saltar: saltar = False; continue
    f = f"{dd}/a{i:02d}.mp3"; D = dur(f)
    texto = sl["voz"]; extra = 0
    if i in unir:
        g = os.path.join(tempfile.gettempdir(), "union-subtitulos.wav")
        subprocess.run(["ffmpeg","-v","error","-y","-i",f,"-i",f"{dd}/a{i+1:02d}.mp3","-filter_complex",
            f"[0:a]aresample=24000,aformat=channel_layouts=mono,apad=pad_dur={POST+PRE}[a];[1:a]aresample=24000,aformat=channel_layouts=mono[b];[a][b]concat=n=2:v=0:a=1",g],check=True)
        extra = D + POST + PRE; f = g; texto += " " + d["slides"][i]["voz"]; D = dur(g); saltar = True
    sil = silencios(f)
    ini = next((b for a, b in sil if a < 0.05), 0.0)
    fin = next((a for a, b in sil if b > D - 0.05), D)
    trozos = partir(texto)
    cortes = ubicar(trozos, sil, D)
    bordes = [ini] + cortes + [fin]
    for k, tx in enumerate(trozos):
        cues.append((t0 + PRE + bordes[k], t0 + PRE + bordes[k+1], tx))
    t0 += PRE + D + POST if not extra else PRE + D + POST
with open(out, "w") as o:
    o.write("WEBVTT\n\n")
    for n, (a, b, tx) in enumerate(cues, 1):
        o.write(f"{n}\n{ts(a)} --> {ts(b)}\n{tx}\n\n")
print(out, len(cues), "subtítulos, último", ts(cues[-1][1]))
