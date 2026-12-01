"""
Trilha ORIGINAL do Story 3 do pré-lançamento ("Como funciona o acesso", 24 s).

Mesmos instrumentos sintetizados do vídeo 1 (marimba, baixo, chocalho, sopros), mas em FÁ maior e
um pouco mais calma (96 bpm), para a série soar como família sem repetir a música.
Tudo é gerado aqui, nota por nota: sem amostras e sem música de terceiros.
Os tempos dos efeitos são os mesmos de render(t) em modelo.html.

Uso: python3 trilha.py <saida.wav>
"""
import sys
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter

SR = 48000
DUR = 24.0
N = int(SR * DUR)
mix = np.zeros((N, 2))  # estéreo

BPM = 96
BAT = 60 / BPM  # duração de um tempo (s)


def freq(nota: int) -> float:
    """Número MIDI -> frequência (60 = dó central)."""
    return 440.0 * 2 ** ((nota - 69) / 12)


def poe(som: np.ndarray, t: float, vol: float = 1.0, pan: float = 0.0):
    """Mistura um som mono no tempo t (s), com volume e posição (-1 esquerda, +1 direita)."""
    i = int(t * SR)
    if i >= N:
        return
    s = som[: N - i] * vol
    mix[i : i + len(s), 0] += s * (1 - max(0, pan))
    mix[i : i + len(s), 1] += s * (1 + min(0, pan))


def env(n: int, ataque=0.005, queda=6.0):
    """Envelope: ataque curto e queda exponencial."""
    t = np.arange(n) / SR
    a = np.clip(t / ataque, 0, 1)
    return a * np.exp(-queda * t)


def marimba(nota: int, dur=0.6, vol=1.0):
    """Som de marimba/kalimba: fundamental + harmônico 4x curto (madeira)."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = freq(nota)
    s = np.sin(2 * np.pi * f * t) * env(n, 0.003, 5.5) + 0.35 * np.sin(2 * np.pi * f * 4 * t) * env(n, 0.002, 28)
    return s * vol


def baixo(nota: int, dur=0.45):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = freq(nota)
    return (np.sin(2 * np.pi * f * t) + 0.2 * np.sin(2 * np.pi * f * 2 * t)) * env(n, 0.01, 4.0)


def chocalho(dur=0.08):
    """Chocalho suave: ruído filtrado nos agudos."""
    n = int(dur * SR)
    b, a = butter(2, 5000 / (SR / 2), "high")
    return lfilter(b, a, np.random.default_rng(1).standard_normal(n)) * env(n, 0.002, 40)


def glissando(f0, f1, dur, vol=1.0, queda=2.0):
    """Assobio que desliza de f0 a f1 (queda da semente, broto subindo)."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = f0 * (f1 / f0) ** (t / dur)
    fase = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(fase) * env(n, 0.02, queda) * vol


def plop():
    """'Plop' da semente na terra: batida grave com afinação caindo."""
    n = int(0.3 * SR)
    t = np.arange(n) / SR
    f = 220 * np.exp(-t * 14) + 70
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.001, 14)


def sopro(dur=0.45, vol=1.0):
    """Sopro (cartões entrando): ruído filtrado que sobe e desce."""
    n = int(dur * SR)
    b, a = butter(2, [600 / (SR / 2), 4000 / (SR / 2)], "band")
    r = lfilter(b, a, np.random.default_rng(2).standard_normal(n))
    forma = np.sin(np.pi * np.arange(n) / n) ** 2
    return r * forma * vol * 0.5


def brilho(t0, notas=(84, 88, 91, 96), passo=0.05, vol=0.35):
    """Brilhinho: arpejo agudo rápido."""
    for k, nota in enumerate(notas):
        poe(marimba(nota, 0.5, vol), t0 + k * passo, pan=(-0.4 + 0.27 * k))



# ------------------------------------------------------------------ música
# Progressão em fá maior: F  C  Dm  Bb (um compasso cada), repetida.
ACORDES = [(41, [65, 69, 72]), (36, [64, 67, 72]), (38, [65, 69, 74]), (34, [65, 70, 74])]
# Melodia pentatônica de fá (fá, sol, lá, dó, ré) em colcheias; None = pausa.
MELODIA = [77, None, 81, None, 84, 81, 79, None, 77, None, 79, 81, 84, None, 86, None,
           84, None, 81, 79, 81, None, 77, None, 79, None, 81, 79, 77, None, None, None]

t = 0.0
compasso = 0
while t < DUR - 0.4:
    raiz, acorde = ACORDES[compasso % 4]
    for b in range(4):
        tb = t + b * BAT
        if tb >= DUR - 0.4:
            break
        poe(baixo(raiz if b % 2 == 0 else raiz + 7), tb, 0.40)
        if b % 2 == 1:  # acorde suave no contratempo
            for k, nota in enumerate(acorde):
                poe(marimba(nota, 0.35, 0.15), tb + k * 0.012, pan=-0.3 + 0.3 * k)
        poe(chocalho(), tb + BAT / 2, 0.13)
    # melodia só nas cenas sem muitos efeitos: depois do título e na chamada final
    for k in range(8):
        tm = t + k * BAT / 2
        nota = MELODIA[(compasso * 8 + k) % len(MELODIA)]
        if nota and (1.2 <= tm < 3.5 or 18.3 <= tm < DUR - 0.6):
            poe(marimba(nota, 0.5, 0.30), tm, pan=0.15)
    t += 4 * BAT
    compasso += 1

# ------------------------------------------------------------------ efeitos (mesmos tempos de modelo.html)
poe(sopro(0.5, 0.6), 0.3)                                  # título entra
brilho(1.1, notas=(77, 81, 84, 89), passo=0.06, vol=0.25)  # "nenhuma cobrança"
poe(sopro(0.6, 0.6), 3.6)                                  # troca para os passos
poe(glissando(250, 900, 1.6, 0.14, 0.8), 4.2)              # o ramo crescendo
for k, ta in enumerate([4.3, 6.6, 8.9]):                   # números 1, 2 e 3 (sobem a escala)
    poe(plop(), ta, 0.6)
    poe(marimba(77 + [0, 4, 7][k], 0.5, 0.40), ta + 0.12, pan=-0.3 + 0.3 * k)
    poe(sopro(0.35, 0.45), ta + 0.25, pan=0.4)
poe(marimba(89, 0.25, 0.22), 6.3, pan=0.5)                 # folhinhas brotando
poe(marimba(91, 0.25, 0.22), 8.3, pan=-0.5)
poe(sopro(0.6, 0.6), 11.2)                                 # troca para os compromissos
for k, ta in enumerate([12.6, 13.5, 14.4, 15.3]):          # selos "carimbados"
    poe(plop(), ta + 0.05, 0.9, pan=-0.4 if k % 2 == 0 else 0.4)
    poe(marimba(72 + [0, 2, 4, 7][k], 0.45, 0.30), ta + 0.15, pan=-0.4 if k % 2 == 0 else 0.4)
poe(sopro(0.6, 0.6), 17.8)                                 # troca para o convite
poe(glissando(300, 1100, 0.8, 0.16, 1.5), 18.3)            # horta subindo
for k, nota in enumerate([65, 69, 72, 77]):                # "ta-dá" do convite
    poe(marimba(nota, 1.2, 0.42), 19.0 + k * 0.015, pan=-0.3 + 0.2 * k)
brilho(19.15, notas=(84, 89, 93, 96), passo=0.06, vol=0.25)
periodo = np.pi / 4                                        # a seta quica a cada π/4 s
tq = 20.4
while tq < 23.0:
    poe(marimba(89, 0.18, 0.14), tq)
    tq += periodo
for k, nota in enumerate([53, 65, 69, 72, 77]):           # acorde final
    poe(marimba(nota, 1.6, 0.28), 22.6 + k * 0.03, pan=-0.3 + 0.15 * k)

# ------------------------------------------------------------------ acabamento
fade_in = np.clip(np.arange(N) / (0.03 * SR), 0, 1)
fade_out = np.clip((N - np.arange(N)) / (0.6 * SR), 0, 1)
mix *= (fade_in * fade_out)[:, None]
mix /= np.max(np.abs(mix)) + 1e-9
mix *= 0.89
wavfile.write(sys.argv[1] if len(sys.argv) > 1 else "trilha.wav", SR, (mix * 32767).astype(np.int16))
print("trilha gerada:", DUR, "s")
