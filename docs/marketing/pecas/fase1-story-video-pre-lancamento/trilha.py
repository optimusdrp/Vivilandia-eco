"""
Trilha ORIGINAL do Story do pré-lançamento (19 s): música + efeitos sincronizados com a animação.

Tudo é sintetizado aqui, nota por nota (sem amostras, sem música de terceiros), então não há direito
autoral de outra pessoa envolvido. Os tempos dos efeitos são os mesmos de render(t) em modelo.html.

Uso: python3 trilha.py <saida.wav>
Depois: ffmpeg -i video.mp4 -i trilha.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest final.mp4
"""
import sys
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter

SR = 48000
DUR = 19.0
N = int(SR * DUR)
mix = np.zeros((N, 2))  # estéreo

BPM = 104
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
# Progressão alegre em dó maior: C  G  Am  F (um compasso de 4 tempos cada), repetida.
ACORDES = [(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [60, 64, 69]), (41, [60, 65, 69])]
# Melodia pentatônica (dó, ré, mi, sol, lá) em colcheias; None = pausa.
MELODIA = [72, None, 76, 79, 76, None, 74, 72, 74, None, 79, 76, 74, None, 72, None,
           76, None, 79, 81, 79, None, 76, 74, 72, None, 74, 76, 72, None, None, None]

inicio_musica = 0.95  # a música entra junto com o broto
t = inicio_musica
compasso = 0
while t < DUR - 0.4:
    raiz, acorde = ACORDES[compasso % 4]
    for b in range(4):  # 4 tempos
        tb = t + b * BAT
        if tb >= DUR - 0.4:
            break
        poe(baixo(raiz if b % 2 == 0 else raiz + 7), tb, 0.42)
        # acorde suave nos tempos 2 e 4 (contratempo)
        if b % 2 == 1:
            for k, nota in enumerate(acorde):
                poe(marimba(nota, 0.35, 0.16), tb + k * 0.012, pan=-0.3 + 0.3 * k)
        # chocalho em colcheias, mais forte no contratempo
        poe(chocalho(), tb, 0.10)
        poe(chocalho(), tb + BAT / 2, 0.16)
    # melodia só a partir da cena do nome (3,3 s), para não competir com os efeitos do começo
    for k in range(8):
        tm = t + k * BAT / 2
        nota = MELODIA[(compasso * 8 + k) % len(MELODIA)]
        if nota and 3.3 <= tm < DUR - 0.5:
            poe(marimba(nota, 0.5, 0.34), tm, pan=0.15)
    t += 4 * BAT
    compasso += 1

# ------------------------------------------------------------------ efeitos (mesmos tempos de modelo.html)
poe(glissando(1400, 500, 0.85, 0.22, 1.2), 0.05)          # semente caindo
poe(plop(), 0.92, 0.9)                                    # plop na terra
poe(glissando(300, 1200, 0.8, 0.18, 1.5), 1.0)            # broto crescendo
brilho(1.75, vol=0.30)                                     # broto pronto
for i, nota in enumerate([72, 74, 76, 79, 81, 84, 86, 88, 91, 93]):  # "Vivilândia" letra a letra
    poe(marimba(nota, 0.35, 0.30), 3.3 + i * 0.08 + 0.05, pan=-0.6 + i * 0.13)
poe(sopro(0.5, 0.6), 4.25)                                # subtítulo
poe(sopro(0.6, 0.7), 6.3)                                 # troca para os pilares
for k, (ta, lado) in enumerate([(7.4, -0.6), (8.1, 0.6), (8.8, -0.6)]):  # cartões
    poe(sopro(0.4, 0.8), ta, pan=lado)
    poe(marimba(79 + k * 2, 0.4, 0.38), ta + 0.42, pan=lado * 0.5)
poe(sopro(0.6, 0.6), 10.7)                                # saída dos pilares
brilho(11.15, notas=(72, 76, 79, 84, 88), passo=0.09, vol=0.30)  # a horta aparece
poe(sopro(0.6, 0.6), 14.5)                                # troca para a chamada
for k, nota in enumerate([72, 76, 79, 84]):               # "ta-dá" do PRÉ-LANÇAMENTO
    poe(marimba(nota, 1.2, 0.45), 14.9 + k * 0.015, pan=-0.3 + 0.2 * k)
brilho(15.05, notas=(88, 91, 96, 100), passo=0.06, vol=0.28)
periodo = np.pi / 4                                        # a seta quica a cada π/4 s
tq = 16.6
while tq < 18.6:
    poe(marimba(84, 0.18, 0.16), tq)                       # batidinha suave no quique
    tq += periodo
for k, nota in enumerate([60, 64, 67, 72]):               # acorde final
    poe(marimba(nota, 1.6, 0.30), 18.0 + k * 0.03, pan=-0.3 + 0.2 * k)

# ------------------------------------------------------------------ acabamento
# Entrada e saída suaves, e normalização de pico (o volume final é ajustado no ffmpeg com loudnorm).
fade_in = np.clip(np.arange(N) / (0.03 * SR), 0, 1)
fade_out = np.clip((N - np.arange(N)) / (0.5 * SR), 0, 1)
mix *= (fade_in * fade_out)[:, None]
mix /= np.max(np.abs(mix)) + 1e-9
mix *= 0.89
wavfile.write(sys.argv[1] if len(sys.argv) > 1 else "trilha.wav", SR, (mix * 32767).astype(np.int16))
print("trilha gerada:", DUR, "s")
