# Story em vídeo 2 de 3 · Pré-lançamento: "Já dá para experimentar"

Arquivos desta pasta:
- `vivilandia-story-2-experimente.mp4`: vídeo final, 1080 × 1920, 22 s, 30 quadros/s, H.264, trilha original, −14 LUFS.
- `capa.jpg`: quadro final, para conferir a chamada e o espaço da figurinha.
- `modelo.html`: **fonte editável** (textos, cores e tempos, comentados).
- `gravar-celular.mjs`: grava a landing de verdade num celular de 360 px usando as 5 experiências.
- `filmar.mjs`: junta a gravação do celular com a animação, quadro a quadro.
- `trilha.py`: trilha original (kalimba, baixo e palmas em sol maior, 112 bpm) com um clique em cada toque da gravação.
- `ilustracoes.json`: a marca da Vivilândia, com as cores.

## 1. Briefing
| | |
|---|---|
| Objetivo | Mostrar que já dá para experimentar a Vivilândia no site e levar adultos a garantir o acesso |
| Público | Mães, pais e responsáveis de crianças de 3 a 6 anos e escolas de educação infantil |
| Fase | Pré-lançamento, vídeo 2 de 3 |
| Canal | Stories do perfil @profevivipretz |
| Chamada | Experimentar no site e garantir o acesso (figurinha de link) |

### A série de 3 vídeos
1. **Anúncio** (`fase1-story-video-pre-lancamento`): "Algo está brotando", o nome, os pilares e a chamada.
2. **Experimente agora** (este): as 5 experiências da landing funcionando num celular.
3. **Como funciona o acesso** (`fase1-story-video-3-acesso`): os 3 passos do acesso e os compromissos de cuidado, com a chamada final.

## 2. Roteiro (22 s)
| Tempo | O que aparece |
|---|---|
| 0 a 3 s | "Já dá para experimentar" · "5 experiências no site, para fazer com as crianças" e 5 ícones |
| 3,2 a 17,5 s | Um celular com a landing **gravada de verdade**, uma experiência a cada 2,9 s, com o toque marcado na tela: 1 jogo da semente ao prato, 2 horta virtual, 3 receita sem fogo (2, 4 e 6 porções), 4 quiz "Que horta cabe na sua casa?", 5 o que plantar agora (Sudeste, maio) |
| 17,9 a 22 s | "Tudo isso já está no site, antes do lançamento" · "Mães, pais e escolas: experimentem com as crianças e garantam seu acesso" e a seta para a figurinha |

## 3. Conferência de fatos
| O que a peça diz ou mostra | Existe hoje? | Fonte |
|---|---|---|
| As 5 experiências | Sim: é a landing de verdade, gravada em 01/12/2026 num celular de 360 px | Landing L46 |
| "no site, antes do lançamento" | **Pronto no código, mas o site novo ainda não está no domínio definitivo** | Item **L02** |
| Calendário "Sudeste, maio" e as plantas | Sim, dados do Catálogo Brasileiro de Hortaliças (Embrapa e Sebrae); o crédito aparece na própria página | `lib/calendario-plantio.ts` |
| "crianças de 3 a 6 anos" (no briefing, não na tela) | Sim | `lib/site.ts` |

> ⚠️ **Não publicar ainda.** Quem tocar no link precisa encontrar estas mesmas experiências no site novo no ar (L02).

## 4. Publicação
### Figurinhas
| Figurinha | Onde | Conteúdo |
|---|---|---|
| **Link** | No espaço livre abaixo da seta (entre 1230 e 1500 px), centralizada | Texto: `Experimentar e garantir acesso`; link: `https://<domínio definitivo>/?origem=stories-f1-video-2-experimente#experimente` |
| **Enquete** (opcional, num Story seguinte, fundo liso) | Centro | "Qual vocês querem fazer primeiro?" · `Horta 🌱` / `Receita 🥗` |
| **Contagem regressiva** | Não usar | Sem data de lançamento confirmada (L30) |

### Som
Trilha original já no vídeo, sem voz e sem música de terceiros. Para usar uma música da biblioteca do Instagram, zere o
som da câmera ao publicar.

### Ordem e horário
Publicar **2 a 3 dias depois** do vídeo 1, de 20h a 21h em dia útil (mesma hipótese do vídeo 1, até haver dados do
perfil).

## 5. Checklist preenchido (docs/marketing/REGRAS.md)
### A. Para quem falamos
- [x] Fala com adultos ("Mães, pais e escolas: experimentem com as crianças…"). Nada se dirige à criança.
- [x] Sem imperativo de consumo voltado à criança; as experiências são mostradas como atividade para fazer junto.
- [x] Sem brinde, sorteio ou competição.
### B. Crianças reais, imagem e voz
- [x] Nenhuma criança real, nenhuma voz. A gravação mostra só a tela, com dados de exemplo.
### C. Verdade
- [x] Mostra só o que existe (a landing gravada de verdade), com a ressalva da L02.
- [x] Nenhum preço. Os números na tela (porções, dias de colheita) vêm dos dados da própria landing.
- [x] Sem garantia de resultado nem afirmação de saúde.
### D. Identificação publicitária
- [x] Post próprio da Vivi sobre o projeto dela. Não é parceria: sem #publi.
### E. Dados, LGPD e ECA Digital
- [x] Não pede dado de criança. O link leva à landing; o cadastro é só do adulto.
- [x] Link com origem, sem pixel. Anúncio pago, se houver: público só de adultos.
### F. Instagram, acessibilidade e marca
- [x] Nada importante nos 250 px de cima (a marca começa em 262 px) nem nos 340 px de baixo (o último texto termina perto de 1570 px).
- [x] Espaço livre para a figurinha de link no fim.
- [x] Texto na tela (funciona sem som). Textos de 42 px ou mais; a tela do celular é ilustração, não precisa ser lida.
- [x] Contraste: verde-escuro e tinta sobre o fundo claro; terra no creme (5,1 : 1).
- [x] Identidade: Fraunces, Nunito e a paleta da marca.
### G. Aprovação
- [ ] Revisado por duas pessoas, sendo uma a Vivi. **Pendente.**
- [x] Checklist salvo nesta pasta.

## 6. Medição
| Quando | O que olhar | Onde |
|---|---|---|
| 24 h depois | Toques no link, avanços e saídas (se muita gente sai antes dos 17 s, encurtar o trecho do celular) | Insights do Story |
| 7 dias depois | Inscrições com `origem=stories-f1-video-2-experimente` | Lista de acesso |

## 7. Como gerar de novo (na raiz do projeto, com o site rodando em http://localhost:3000)
1. Grave o celular: `node docs/marketing/pecas/fase1-story-video-2-experimente/gravar-celular.mjs http://localhost:3000 /tmp/celular 3.2`.
2. Gere a página: troque `__MARCA__` e `__FONTES__` em `modelo.html` como no `montar.py` do vídeo 1 (ou copie aquele script trocando o nome da pasta).
3. Filme: `node docs/marketing/pecas/fase1-story-video-2-experimente/filmar.mjs <story.html absoluto> /tmp/celular/roteiro.json /tmp/quadros2`.
4. Vídeo: `ffmpeg -framerate 30 -i /tmp/quadros2/%05d.jpg -c:v libx264 -crf 18 -pix_fmt yuv420p -movflags +faststart video.mp4`.
5. Trilha: `python3 docs/marketing/pecas/fase1-story-video-2-experimente/trilha.py /tmp/celular/roteiro.json trilha.wav`,
   depois `ffmpeg -i trilha.wav -af loudnorm=I=-14:TP=-1.5 trilha-norm.wav` e
   `ffmpeg -i video.mp4 -i trilha-norm.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart final.mp4`.
