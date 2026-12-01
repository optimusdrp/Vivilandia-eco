"""
Gera o story.html a partir do modelo (insere as ilustrações da landing e o caminho das fontes).
Uso (na raiz do projeto):
  python3 docs/marketing/pecas/fase1-story-video-pre-lancamento/montar.py
Depois: node docs/marketing/pecas/fase1-story-video-pre-lancamento/filmar.mjs <story.html> <pasta-quadros>
e:      ffmpeg -framerate 30 -i <pasta-quadros>/%05d.jpg -c:v libx264 -crf 18 -pix_fmt yuv420p -movflags +faststart story.mp4
"""
import json
from pathlib import Path

AQUI = Path(__file__).parent
RAIZ = AQUI.parents[3]
svgs = json.loads((AQUI / "ilustracoes.json").read_text())
t = (AQUI / "modelo.html").read_text()
for marca, i in [("__MARCA__", 0), ("__CENA__", 1), ("__PLANTAR__", 2), ("__COLHER__", 3), ("__COZINHAR__", 4)]:
    t = t.replace(marca, svgs[i]["html"].replace("<svg", '<svg width="100%" height="100%"', 1))
t = t.replace("__FONTES__", str(RAIZ / "node_modules" / "@fontsource-variable"))
(AQUI / "story.html").write_text(t)
print("gerado:", AQUI / "story.html")
