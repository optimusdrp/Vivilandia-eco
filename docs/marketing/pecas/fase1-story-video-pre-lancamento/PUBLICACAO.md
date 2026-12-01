# Story em vídeo · Fase 1: pré-lançamento da Vivilândia

Arquivos desta pasta:
- `vivilandia-story-pre-lancamento.mp4`: vídeo final, 1080 × 1920, 19 s, 30 quadros/s, H.264, com trilha original (música + efeitos), −14 LUFS.
- `trilha.py`: gera a trilha original (marimba, baixo e chocalho em dó maior, 104 bpm) com os efeitos nos mesmos tempos da animação.
- `capa.jpg`: quadro final, para conferir a chamada e o espaço da figurinha.
- `modelo.html`: **fonte editável** (textos, cores e tempos de cada animação, comentados).
- `ilustracoes.json`: as ilustrações da landing (broto, horta, pilares) já com as cores.
- `montar.py` e `filmar.mjs`: geram o vídeo de novo depois de uma edição (passo a passo no fim).

## 1. Briefing
| | |
|---|---|
| Objetivo | Anunciar o pré-lançamento e levar adultos a garantir o acesso |
| Público | Mães, pais e responsáveis de crianças de 3 a 6 anos e escolas de educação infantil |
| Fase | Fase 1: pré-lançamento |
| Canal | Stories do perfil @profevivipretz |
| Chamada | Garantir o acesso (figurinha de link) |

## 2. Roteiro (19 s)
| Tempo | O que aparece |
|---|---|
| 0 a 3 s | Uma semente cai na terra e brota (a marca da Vivilândia). Texto: "Algo está brotando…" |
| 3 a 6 s | "Vivilândia" letra a letra + "Educação ambiental e culinária para a infância" |
| 6,5 a 11 s | "Plantar, colher e cozinhar com as crianças" e os três pilares entrando um a um |
| 11 a 14,8 s | A horta da landing + "Criei a Vivilândia para famílias e escolas com crianças de 3 a 6 anos." · Prof.ª Dra. Vivi Pretz |
| 14,9 a 19 s | Selo "PRÉ-LANÇAMENTO", "A lista de acesso está aberta", "Mães, pais e escolas: garantam seu acesso" e a seta apontando para a figurinha de link |

## 3. Conferência de fatos
| O que a peça diz | Existe hoje? | Fonte |
|---|---|---|
| "Educação ambiental e culinária para a infância" | Sim | Landing |
| Pilares Plantar, Colher e Cozinhar | Sim | Landing e instruções do projeto |
| "a horta começa num copinho", "cores e sabores da feira", "receitas sem fogo" | São temas dos pilares; na landing há horta virtual, quiz da horta e receita sem fogo para experimentar | Landing L46 |
| "crianças de 3 a 6 anos" | Sim | `lib/site.ts` (faixaEtaria) |
| "Prof.ª Dra. Vivi Pretz", "Criei a Vivilândia" | Sim, título confirmado; post próprio da Vivi | Instruções do projeto |
| "A lista de acesso está aberta" | **Pronto no código, mas ainda não publicado no domínio definitivo** | Item **L02** |

> ⚠️ **Não publicar ainda.** A figurinha de link precisa apontar para a landing nova no ar, com o Supabase configurado
> (item L02). Até lá, "a lista de acesso está aberta" não é verdade para quem tocar no link.

## 4. Publicação

### Figurinhas (adicionadas no Instagram)
| Figurinha | Onde | Conteúdo |
|---|---|---|
| **Link** | No espaço livre logo abaixo da seta (entre 1230 e 1500 px de altura), centralizada | Texto: `Garantir acesso`; link: `https://<domínio definitivo>/?origem=stories-f1-video-pre-lancamento#acesso` |
| **Menção** | Não precisa | O próprio @profevivipretz já aparece no vídeo |
| **Contagem regressiva** | **Não usar** | Só quando houver data de lançamento confirmada (L30). Sem data, seria pressa falsa |

### Música e efeitos
O vídeo já vem com **trilha original**, composta e sintetizada para esta peça (`trilha.py`): marimba, baixo e chocalho,
mais efeitos sincronizados com a animação (a semente cai e faz "plop", o broto cresce, um toque por letra do nome,
os cartões deslizando, um acorde no "PRÉ-LANÇAMENTO" e batidinhas no ritmo da seta). Não usa música nem amostra de
terceiros, então não há direito autoral de outra pessoa.
- **Sem voz:** de propósito. Uma voz sintética dizendo "criei a Vivilândia" pareceria ser a Vivi. Se ela quiser narrar,
  grave a voz dela e misturamos com a trilha mais baixa.
- Se preferir uma música da **biblioteca do Instagram**, abaixe o "som da câmera" a zero ao publicar, para não tocar as
  duas juntas. Nunca suba música de fora sem licença registrada.

### Texto alternativo
Os Stories não têm campo próprio de texto alternativo. Todo o texto importante está escrito na tela, com bom contraste
e fonte de 40 px ou mais.

### Melhor horário
Mesma hipótese do Story 1: **de 20h a 21h, em dia útil**, até haver dados em **Painel profissional → Público →
Horários mais ativos**.

### Sequência sugerida
1. Este vídeo (anúncio do pré-lançamento).
2. Story 1 (apresentação, imagem) no mesmo dia, logo depois.
3. Story de enquete no dia seguinte: "Vocês já plantaram algo em casa com as crianças?"

## 5. Checklist preenchido (docs/marketing/REGRAS.md)

### A. Para quem falamos
- [x] Fala com adultos: "Mães, pais e escolas: garantam seu acesso". Nenhuma frase se dirige à criança.
- [x] Sem imperativo de consumo voltado à criança.
- [x] O desenho lúdico ilustra o tema; a chamada é para o adulto.
- [x] Sem brinde, sorteio ou competição.
- [x] Não vai para material de escola entregue às crianças.

### B. Crianças reais, imagem e voz
- [x] Nenhuma criança real: só ilustrações próprias. Sem voz.
- [x] Sem fotos (sem metadados ou localização).
- [x] Sem cena de risco.

### C. Verdade
- [x] Mostra só o que existe, **com a ressalva da L02** acima (publicar só com o site novo no ar).
- [x] O único número (3 a 6 anos) vem de `lib/site.ts`.
- [x] Sem garantia de resultado, sem afirmação de saúde, sem comparação.
- [x] Sem depoimento.
- [x] Credencial da Vivi confirmada (Prof.ª Dra.).

### D. Identificação publicitária
- [x] Post próprio da Vivi sobre o projeto dela ("Criei a Vivilândia"). Não é parceria: sem #publi.

### E. Dados, LGPD e ECA Digital
- [x] Não pede dado de criança. O link leva ao cadastro só do adulto.
- [x] Se virar anúncio pago: público só de adultos.
- [x] Link com origem (`?origem=stories-f1-video-pre-lancamento`), sem pixel.

### F. Instagram, acessibilidade e marca
- [x] Nada importante nos 250 px de cima (a marca começa em 270 px) nem nos 340 px de baixo (o último texto termina perto de 1570 px).
- [x] Espaço livre para a figurinha de link no fim.
- [x] Texto na tela (funciona sem som).
- [x] Trilha original da própria Vivilândia (sem música de terceiros); voz não usada.
- [x] Contraste: texto escuro no creme (13,9 : 1), títulos verde-escuros (9,6 : 1), terra no creme (5,1 : 1). Fontes de 40 px ou mais.
- [x] Identidade: Fraunces e Nunito; terra, folha, broto, milho e creme.

### G. Aprovação
- [ ] Revisado por duas pessoas, sendo uma a Vivi. **Pendente.**
- [x] Checklist salvo nesta pasta.

## 6. Medição
| Quando | O que olhar | Onde |
|---|---|---|
| 24 h depois | Alcance, toques na figurinha de link, saídas e avanços (se muita gente avança antes dos 15 s, encurtar) | Insights do Story |
| 7 dias depois | Inscrições com `origem=stories-f1-video-pre-lancamento` | Lista de acesso (Supabase; depois o backoffice) |

## 7. Como editar e gerar o vídeo de novo
1. Edite textos, cores ou tempos em `modelo.html` (cada bloco está comentado; os tempos ficam em `render(t)`).
2. Na raiz do projeto, gere a página: `python3 docs/marketing/pecas/fase1-story-video-pre-lancamento/montar.py`.
3. Filme os quadros: `node docs/marketing/pecas/fase1-story-video-pre-lancamento/filmar.mjs "$PWD/docs/marketing/pecas/fase1-story-video-pre-lancamento/story.html" /tmp/quadros-story`
   (precisa do Playwright e do Chrome instalados; veja `docs/configuracao/05-TESTES-E-CONFERENCIAS.md`).
4. Junte em vídeo: `ffmpeg -framerate 30 -i /tmp/quadros-story/%05d.jpg -c:v libx264 -crf 18 -pix_fmt yuv420p -movflags +faststart story.mp4`.
5. Gere a trilha (`python3 trilha.py trilha.wav`, precisa de numpy e scipy). Se mudou algum tempo da animação, mude o mesmo tempo
   na seção "efeitos" de `trilha.py`.
6. Ajuste o volume e junte: `ffmpeg -i trilha.wav -af loudnorm=I=-14:TP=-1.5 trilha-norm.wav` e
   `ffmpeg -i story.mp4 -i trilha-norm.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart final.mp4`.
