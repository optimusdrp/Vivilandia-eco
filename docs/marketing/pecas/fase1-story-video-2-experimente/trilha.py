"""
Trilha ORIGINAL do Story 2 do pré-lançamento ("Já dá para experimentar", 22 s).
Música em sol maior, 112 bpm (kalimba, baixo, palmas suaves) + efeitos sincronizados:
bolhas da abertura, celular subindo, um clique em cada toque da gravação (roteiro.json),
um sininho a cada experiência nova, a chamada final e as batidinhas da seta.
Tudo sintetizado aqui (sem música ou amostra de terceiros).

Uso: python3 trilha.py <roteiro.json> <saida.wav>
"""
import json
import sys
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter

SR, DUR = 48000, 22.0
N = int(SR * DUR)
mix = np.zeros((N, 2))
roteiro = json.load(open(sys.argv[1]))
INICIO, PASSO = roteiro["inicio"], roteiro["porExperiencia"] / roteiro["fps"]
FIM_CELULAR = INICIO + 5 * PASSO
BAT = 60 / 112


def freq(n):
    return 440.0 * 2 ** ((n - 69) / 12)


def poe(som, t, vol=1.0, pan=0.0):
    i = int(t * SR)
    if i >= N or i < 0:
        return
    s = som[: N - i] * vol
    mix[i : i + len(s), 0] += s * (1 - max(0, pan))
    mix[i : i + len(s), 1] += s * (1 + min(0, pan))


def env(n, ataque=0.004, queda=6.0):
    t = np.arange(n) / SR
    return np.clip(t / ataque, 0, 1) * np.exp(-queda * t)


def kalimba(nota, dur=0.7, vol=1.0):
    """Kalimba: fundamental + parcial inarmônico curto (lâmina de metal)."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = freq(nota)
    s = np.sin(2 * np.pi * f * t) * env(n, 0.002, 4.5) + 0.25 * np.sin(2 * np.pi * f * 5.4 * t) * env(n, 0.001, 30)
    return s * vol


def baixo(nota, dur=0.4):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = freq(nota)
    return (np.sin(2 * np.pi * f * t) + 0.25 * np.sin(4 * np.pi * f * t)) * env(n, 0.008, 5)


def ruido(dur, faixa, queda, semente=3):
    n = int(dur * SR)
    b, a = butter(2, [faixa[0] / (SR / 2), faixa[1] / (SR / 2)], "band")
    return lfilter(b, a, np.random.default_rng(semente).standard_normal(n)) * env(n, 0.001, queda)


def palma():
    return ruido(0.12, (900, 5000), 35)


def clique():
    """Clique de toque na tela: curto e suave."""
    n = int(0.05 * SR)
    t = np.arange(n) / SR
    return (np.sin(2 * np.pi * 1800 * t) * 0.6 + ruido(0.05, (2500, 9000), 90, 7)[:n]) * env(n, 0.0005, 80)


def bolha(nota):
    """'Bloop' das bolhas: afinação subindo rápido."""
    n = int(0.18 * SR)
    t = np.arange(n) / SR
    f = freq(nota) * (0.6 + 0.4 * np.clip(t / 0.05, 0, 1))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 18)


def sopro(dur=0.5, sobe=True):
    n = int(dur * SR)
    r = ruido(dur, (500, 3500), 0.1, 5)[:n]
    forma = np.linspace(0, 1, n) ** 2 if sobe else np.sin(np.pi * np.arange(n) / n) ** 2
    return r * forma * 0.5


# ------------------------------------------------------------------ música (G  Em  C  D)
ACORDES = [(43, [62, 67, 71]), (40, [64, 67, 71]), (48, [64, 67, 72]), (50, [62, 66, 69])]
MELODIA = [79, 81, 83, None, 81, 79, 76, None, 79, None, 83, 86, 83, 81, 79, None,
           76, 79, 81, None, 79, 76, 74, None, 76, 79, 74, None, 79, None, None, None]
t, c = 0.2, 0
while t < DUR - 0.5:
    raiz, acorde = ACORDES[c % 4]
    for b in range(4):
        tb = t + b * BAT
        if tb >= DUR - 0.5:
            break
        poe(baixo(raiz if b != 2 else raiz + 12), tb, 0.40)
        if b in (1, 3):
            poe(palma(), tb, 0.22)
            for k, nota in enumerate(acorde):
                poe(kalimba(nota, 0.3, 0.13), tb + k * 0.01, pan=-0.3 + 0.3 * k)
    # a melodia descansa durante o celular (para os cliques aparecerem) e volta na chamada
    for k in range(8):
        tm = t + k * BAT / 2
        nota = MELODIA[(c * 8 + k) % len(MELODIA)]
        if nota and (tm < 2.8 or tm >= FIM_CELULAR + 0.3) and tm < DUR - 0.6:
            poe(kalimba(nota, 0.55, 0.32), tm, pan=0.15)
        elif nota and INICIO <= tm < FIM_CELULAR and k % 4 == 0:
            poe(kalimba(nota - 12, 0.5, 0.18), tm, pan=0.2)  # só um eco baixo, a cada meio compasso
    t += 4 * BAT
    c += 1

# ------------------------------------------------------------------ efeitos (mesmos tempos do modelo.html)
for i, nota in enumerate([67, 71, 74, 79, 83]):       # bolhas dos 5 ícones
    poe(bolha(nota), 1.2 + i * 0.14 + 0.03, 0.5, pan=-0.6 + 0.3 * i)
poe(sopro(0.6, True), 2.6, 0.9)                        # celular subindo
for k in range(5):                                     # sininho a cada experiência
    tk = INICIO + k * PASSO
    for j, nota in enumerate([83, 88]):
        poe(kalimba(nota + k, 0.6, 0.30), tk + j * 0.07, pan=0.3)
for tt in roteiro["toques"]:                           # cliques de cada toque real
    poe(clique(), tt, 0.55, pan=-0.1)
poe(sopro(0.6, False), FIM_CELULAR - 0.1, 0.8)         # celular saindo
for k, nota in enumerate([67, 71, 74, 79]):            # chamada
    poe(kalimba(nota, 1.3, 0.42), 17.9 + k * 0.02, pan=-0.3 + 0.2 * k)
tq = 19.2
while tq < 21.6:                                       # seta (quica a cada π/4 s)
    poe(kalimba(86, 0.16, 0.14), tq)
    tq += np.pi / 4
for k, nota in enumerate([55, 62, 67, 71, 74]):        # acorde final
    poe(kalimba(nota, 1.6, 0.28), 21.0 + k * 0.03, pan=-0.4 + 0.2 * k)

fade_in = np.clip(np.arange(N) / (0.03 * SR), 0, 1)
fade_out = np.clip((N - np.arange(N)) / (0.5 * SR), 0, 1)
mix *= (fade_in * fade_out)[:, None]
mix /= np.max(np.abs(mix)) + 1e-9
mix *= 0.89
wavfile.write(sys.argv[2], SR, (mix * 32767).astype(np.int16))
print("trilha gerada:", DUR, "s,", len(roteiro["toques"]), "toques")
