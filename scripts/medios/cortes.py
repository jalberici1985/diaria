# Elige los cortes entre diapositivas: tiempo de habla (sin silencios) proporcional a los caracteres + programación dinámica
import json, re, subprocess
def silencios(f, dmin=0.2):
    o = subprocess.run(["ffmpeg","-hide_banner","-i",f,"-af",f"silencedetect=n=-35dB:d={dmin}","-f","null","-"],capture_output=True,text=True).stderr
    return [(float(e)-float(x), float(e)) for e, x in re.findall(r"silence_end: ([0-9.]+) \| silence_duration: ([0-9.]+)", o)]
def elegir(textos, f, dur):
    sil = silencios(f)
    habla = lambda t: t - sum(max(0, min(b, t) - a) for a, b in sil if a < t)
    total = habla(dur)
    lens = [len(re.sub(r"\W", "", t)) for t in textos]; tot = sum(lens)
    esperados = []; acc = 0
    for L in lens[:-1]: acc += L; esperados.append(total * acc / tot)
    cand = [s for s in sil if s[1] - s[0] >= 0.2 and s[0] > 0.5]
    pos = [habla(s[0]) for s in cand]
    n, m = len(esperados), len(cand); INF = 1e18
    costo = lambda i, j: (pos[j] - esperados[i]) ** 2 - 4 * (cand[j][1] - cand[j][0]) + 40 * max(0, 0.45 - (cand[j][1] - cand[j][0]))
    best = [[INF]*m for _ in range(n)]; prev = [[-1]*m for _ in range(n)]
    for j in range(m): best[0][j] = costo(0, j)
    for i in range(1, n):
        mejor, arg = INF, -1
        for j in range(m):
            if j > 0 and best[i-1][j-1] < mejor: mejor, arg = best[i-1][j-1], j-1
            if arg >= 0: best[i][j] = mejor + costo(i, j); prev[i][j] = arg
    j = min(range(m), key=lambda k: best[n-1][k]); sel = []
    for i in range(n-1, -1, -1): sel.append(j); j = prev[i][j]
    sel.reverse()
    out = []
    for i, j in enumerate(sel):
        a, b = cand[j]; out.append((a+b)/2)
        print(f"corte {i+1}: habla prevista {esperados[i]:6.1f} → {pos[j]:6.1f} · pausa {a:.1f}–{b:.1f} s ({b-a:.2f})")
    return out
