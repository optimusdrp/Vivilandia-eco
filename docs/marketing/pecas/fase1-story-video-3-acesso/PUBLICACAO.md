# Story em vídeo 3 de 3 · Pré-lançamento: "Como funciona o acesso"

Arquivos desta pasta:
- `vivilandia-story-3-acesso.mp4`: vídeo final, 1080 × 1920, 24 s, 30 quadros/s, H.264, trilha original, −14 LUFS.
- `capa.jpg`: quadro final, para conferir a chamada e o espaço da figurinha.
- `modelo.html`: **fonte editável** (textos, cores e tempos, comentados).
- `montar.py`: gera o `story.html` a partir do modelo (marca, horta e fontes).
- `filmar.mjs`: filma o `story.html` quadro a quadro (ou só alguns segundos, para prévia).
- `trilha.py`: trilha original (marimba, baixo e chocalho em fá maior, 96 bpm) com efeitos nos tempos da animação.
- `ilustracoes.json`: a marca e a horta da landing, com as cores.

## 1. Briefing
| | |
|---|---|
| Objetivo | Explicar em 3 passos como garantir o acesso, mostrar os compromissos de cuidado e fazer o convite final |
| Público | Mães, pais e responsáveis de crianças de 3 a 6 anos e escolas de educação infantil |
| Fase | Pré-lançamento, vídeo 3 de 3 (fecha a série) |
| Canal | Stories do perfil @profevivipretz |
| Chamada | Garantir o acesso (figurinha de link) |

### A série de 3 vídeos
1. **Anúncio** (`fase1-story-video-pre-lancamento`): "Algo está brotando", o nome, os pilares e a chamada.
2. **Experimente agora** (`fase1-story-video-2-experimente`): as 5 experiências da landing funcionando num celular.
3. **Como funciona o acesso** (este): os 3 passos, os 4 compromissos e a chamada final.

## 2. Roteiro (24 s)
| Tempo | O que aparece |
|---|---|
| 0 a 3,6 s | "Como funciona o acesso" · "Três passos. Cadastrar-se não gera nenhuma cobrança." |
| 3,7 a 11,6 s | Um ramo cresce e acende os passos: **1** Garanta seu acesso (nome e e-mail, família, escola ou professor(a), menos de um minuto) · **2** Receba o convite (por e-mail, com os planos) · **3** Comece com a mão na terra (plantar, colher e cozinhar, no ritmo de cada família e turma) |
| 11,8 a 18,2 s | "Feita com cuidado, do começo ao fim" e 4 selos: Nada de propaganda para crianças · O mínimo de dados · Conteúdo revisado por pessoas · Sem rastreamento |
| 18,3 a 24 s | A horta da landing, "Vamos plantar juntos?", "Mães, pais e escolas: garantam seu acesso" e a seta para a figurinha |

## 3. Conferência de fatos
Todos os textos foram tirados da landing (`COMO_FUNCIONA`, `COMPROMISSOS` e perguntas frequentes em `app/(public)/page.tsx`).

| O que a peça diz | Existe hoje? | Fonte |
|---|---|---|
| Os 3 passos e "menos de um minuto" | Sim, é o formulário de acesso da landing (nome, e-mail e perfil) | Landing, seção "Como funciona o acesso" |
| "Cadastrar-se não gera nenhuma cobrança" | Sim | Perguntas frequentes da landing |
| "Receba o convite, por e-mail, com os planos" | **É o que a landing promete; o envio dos convites depende da operação no lançamento** | Itens de convite e planos do backlog |
| Os 4 compromissos | Sim, regras do produto (sem anúncios nem compras na área da criança, apelido e faixa etária, revisão humana, sem cookies de rastreio) | Landing, seção "Feita com cuidado" e regras do projeto |
| "crianças de 3 a 6 anos" (no briefing, não na tela) | Sim | `lib/site.ts` |

> ⚠️ **Não publicar ainda.** O site novo precisa estar no domínio definitivo com o banco de dados real (L02), e a
> equipe precisa estar pronta para enviar os convites que o vídeo promete.

## 4. Publicação
### Figurinhas
| Figurinha | Onde | Conteúdo |
|---|---|---|
| **Link** | No espaço livre abaixo da seta (entre 1230 e 1500 px), centralizada | Texto: `Garantir meu acesso`; link: `https://<domínio definitivo>/?origem=stories-f1-video-3-acesso#acesso` |
| **Caixa de perguntas** (opcional, num Story seguinte, fundo liso) | Centro | "Ficou alguma dúvida sobre a Vivilândia?" (respostas só com o que já existe) |
| **Contagem regressiva** | Não usar | Sem data de lançamento confirmada (L30) |

### Som
Trilha original já no vídeo, sem voz e sem música de terceiros. Para usar uma música da biblioteca do Instagram, zere o
som da câmera ao publicar.

### Ordem e horário
Publicar **2 a 3 dias depois** do vídeo 2, de 20h a 21h em dia útil. Depois dos três, salvar os vídeos num destaque
"Vivilândia" no perfil.

## 5. Checklist preenchido (docs/marketing/REGRAS.md)
### A. Para quem falamos
- [x] Fala com adultos ("Mães, pais e escolas: garantam seu acesso"). Nada se dirige à criança.
- [x] Sem imperativo de consumo voltado à criança.
- [x] Sem brinde, sorteio ou competição.
### B. Crianças reais, imagem e voz
- [x] Nenhuma criança real, nenhuma voz. Só ilustrações da landing e ícones.
### C. Verdade
- [x] Mostra só o que a landing já diz, com as ressalvas da L02 e do envio de convites.
- [x] Nenhum preço. "Três passos" e "4 compromissos" são as listas da própria landing.
- [x] Sem garantia de resultado nem afirmação de saúde.
### D. Identificação publicitária
- [x] Post próprio da Vivi sobre o projeto dela. Não é parceria: sem #publi.
### E. Dados, LGPD e ECA Digital
- [x] Não pede dado de criança; o vídeo reforça que da criança só se guarda apelido e faixa etária.
- [x] Link com origem, sem pixel. Anúncio pago, se houver: público só de adultos.
### F. Instagram, acessibilidade e marca
- [x] Nada importante nos 250 px de cima (a marca começa em 262 px) nem nos 340 px de baixo (a assinatura termina perto de 1570 px).
- [x] Espaço livre para a figurinha de link no fim (a seta termina antes de 1240 px).
- [x] Texto na tela (funciona sem som). Textos de 42 px ou mais.
- [x] Contraste: verde-escuro e tinta sobre o fundo claro; terra no creme (5,1 : 1); branco no círculo terra.
- [x] Identidade: Fraunces, Nunito e a paleta da marca.
### G. Aprovação
- [ ] Revisado por duas pessoas, sendo uma a Vivi. **Pendente.**
- [x] Checklist salvo nesta pasta.

## 6. Medição
| Quando | O que olhar | Onde |
|---|---|---|
| 24 h depois | Toques no link, avanços e saídas (se muita gente sai nos selos, encurtar a cena dos compromissos) | Insights do Story |
| 7 dias depois | Inscrições com `origem=stories-f1-video-3-acesso`, comparadas às dos vídeos 1 e 2 | Lista de acesso |

## 7. Como gerar de novo (na raiz do projeto)
1. Página: `python3 docs/marketing/pecas/fase1-story-video-3-acesso/montar.py` (gera `story.html`, que fica fora do git).
2. Prévia de alguns segundos: `node docs/marketing/pecas/fase1-story-video-3-acesso/filmar.mjs "$PWD/docs/marketing/pecas/fase1-story-video-3-acesso/story.html" /tmp/previa 2.2,7.8,16.4,22.2`
   (o caminho do `story.html` precisa ser absoluto; rode a partir da raiz para o Playwright ser encontrado).
3. Filme tudo: o mesmo comando sem a lista de segundos, com a pasta `/tmp/quadros3`.
4. Vídeo: `ffmpeg -framerate 30 -i /tmp/quadros3/%05d.jpg -c:v libx264 -crf 18 -pix_fmt yuv420p -movflags +faststart video.mp4`.
5. Trilha: `python3 docs/marketing/pecas/fase1-story-video-3-acesso/trilha.py trilha.wav`,
   depois `ffmpeg -i trilha.wav -af loudnorm=I=-14:TP=-1.5 trilha-norm.wav` e
   `ffmpeg -i video.mp4 -i trilha-norm.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart final.mp4`.
