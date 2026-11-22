# Story 1 · Fase 1: apresentação da Vivilândia

Arquivos desta pasta:
- `story.svg`: **fonte editável** (Figma, Canva, Illustrator ou Inkscape), com as fontes Fraunces e Nunito.
- `story.png`: imagem final, 1080 × 1920.

## 1. Briefing
| | |
|---|---|
| Objetivo | Apresentar a Vivilândia e levar adultos a garantir o acesso e experimentar as amostras da landing |
| Público | Mães, pais e responsáveis de crianças de 3 a 6 anos e escolas de educação infantil |
| Fase | Fase 1: apresentação |
| Canal | Stories do perfil @profevivipretz (a mesma arte serve para o feed, recortada em 1080 × 1350) |
| Chamada | Garantir o acesso (figurinha de link) |

## 2. Conferência de fatos
| O que a peça diz | Existe hoje? | Fonte |
|---|---|---|
| "Educação ambiental e culinária" | Sim | Landing |
| "Conheçam a Vivilândia, a plataforma que criei" | Sim: a landing tem experiências que funcionam e mostra o que está em preparação com selo | Landing L46 |
| "Famílias e escolas" | Sim, são os dois públicos da landing | Landing L01 |
| "Crianças de 3 a 6 anos" | Sim | `lib/site.ts` (faixaEtaria) |
| "Prof.ª Dra. Vivi Pretz" | Sim, título confirmado | Instruções do projeto |
| Cadastro "Garanta seu acesso" | **Pronto no código, mas ainda não publicado no domínio definitivo** | Item **L02** |

> ⚠️ **Não publicar ainda.** A figurinha de link precisa apontar para a landing nova no ar, com o Supabase configurado
> (item L02). Hoje, `vivilandia.vercel.app` mostra um modelo genérico que não é a Vivilândia.

## 3. Roteiro
Uma tela só, para ler em 5 segundos:
1. Selo "Educação ambiental e culinária".
2. Título para os adultos: "Plantar, colher e cozinhar com as crianças".
3. Apoio na voz da Vivi: o que ela criou e para quem.
4. Ilustração da horta, a mesma da landing, sem pessoas.
5. Chamada: "Mães, pais e escolas: garantam seu acesso".
6. Figurinha de link no espaço livre, com a assinatura logo abaixo.

Sequência sugerida da fase 1 (próximas peças, a produzir): Story 2 (enquete), Story 3 (caixa de pergunta) e o
carrossel dos três pilares (MK09).

## 4. Publicação

### Figurinhas (adicionadas no Instagram)
| Figurinha | Onde | Conteúdo |
|---|---|---|
| **Link** | No espaço livre logo abaixo da chamada, centralizada | Texto: `Garantir acesso`; link: `https://<domínio definitivo>/?origem=stories-f1-apresentacao#acesso` |
| **Enquete** (no Story 2, com fundo liso) | Centro | "Vocês já plantaram algo em casa com as crianças?" · `Já plantamos 🌱` / `Ainda não` |
| **Caixa de pergunta** (no Story 3) | Centro | "O que você quer saber sobre a Vivilândia?" |
| **Contagem regressiva** | **Não usar agora** | Só quando houver data de lançamento confirmada (L30). Sem data, a contagem seria pressa falsa |

As figurinhas também conversam com adultos ("vocês", "você"), nunca com a criança.

### Legenda (para a versão no feed)
> Conheçam a **Vivilândia**, a plataforma de educação ambiental e culinária que criei para famílias e escolas com
> crianças de 3 a 6 anos. Plantar, colher e cozinhar, com calma e com a mão na terra. 🌱
>
> No site dá para experimentar agora: o jogo da semente ao prato, uma horta virtual, uma receita sem fogo e o
> calendário do que plantar na sua região. Mães, pais e escolas: garantam seu acesso pelo link da bio.
>
> #educacaoinfantil #hortaemcasa #culinariainfantil #educacaoambiental #hortanaescola

(Post próprio da Vivi sobre o projeto dela: não é parceria, então não leva #publi. Em parceria, o #publi vai no início.)

Link da bio: `https://<domínio definitivo>/?origem=instagram-bio`.

### Texto alternativo (versão do feed)
> Ilustração de uma horta com três brotos num canteiro de terra, uma cenoura colhida e uma panela soltando vapor, sob
> um sol amarelo. Texto: "Educação ambiental e culinária. Plantar, colher e cozinhar com as crianças. Conheçam a
> Vivilândia, a plataforma que criei para famílias e escolas com crianças de 3 a 6 anos. Mães, pais e escolas:
> garantam seu acesso. Prof.ª Dra. Vivi Pretz."

Os Stories não têm campo próprio de texto alternativo. Por isso, todo o texto importante está escrito na arte, com bom contraste.

### Melhor horário
Ainda não há dado do perfil. Veja em **Painel profissional → Público → Horários mais ativos** e publique uma
hora antes do pico. Sem esse dado, a hipótese para testar é **de 20h a 21h, em dia útil**, quando as crianças já
dormiram. Compare com outro horário na semana seguinte.

## 5. Medição
| Quando | O que olhar | Onde |
|---|---|---|
| **48 h** | Alcance, toques na figurinha de link, saídas e respostas | Insights do Story |
| **48 h** | Inscrições com origem `stories-f1-apresentacao` | Tabela `lista_espera` no Supabase (até o L01.4) |
| **7 dias** | Inscrições por origem (Stories × bio), por perfil (família × escola × professor) e taxa de toque no link ÷ alcance | Planilha semanal (MK07) |
| **7 dias** | Perguntas recebidas na caixa de pergunta, para virar as próximas peças e as dúvidas da landing (L11) | Instagram |

## 6. Checklist de conferência (MK02) preenchido
**A. Para quem falamos**
- [x] Fala com adultos ("Mães, pais e escolas"); nenhuma frase para a criança.
- [x] Nenhum imperativo de consumo dirigido à criança ("entrem" é dirigido a adultos).
- [x] Ilustração ilustra o tema; a chamada é para o adulto.
- [x] Sem brinde, sorteio ou competição.
- [x] Não é material para escola.

**B. Crianças reais**
- [x] Nenhuma criança, rosto, nome ou voz: só ilustração.
- [x] Sem foto, então sem metadados.
- [x] Sem cena de risco (a panela aparece sozinha, sem criança por perto).

**C. Verdade**
- [x] Só fala do que existe (a landing com experiências e o cadastro de acesso); a faixa etária vem de `lib/site.ts`. O que ainda não existe não aparece na peça.
- [x] Sem preço, data ou número inventado.
- [x] Sem promessa de resultado nem afirmação de saúde.
- [x] Sem depoimento.
- [x] Credencial confirmada (Prof.ª Dra.).

**D. Identificação**
- [x] Post próprio, deixa claro que é o projeto dela ("a plataforma que criei"). Sem parceria, então sem #publi.

**E. Dados**
- [x] O cadastro de acesso pede só dados do adulto.
- [x] Sem anúncio pago nesta peça.
- [x] Link com origem, sem pixel.
- [x] Sem sorteio.

**F. Instagram, acessibilidade e marca**
- [x] Nada nos 250 px de cima nem nos 340 px de baixo (conferido na prévia com as faixas marcadas).
- [x] Espaço livre para a figurinha de link.
- [x] Sem vídeo, então sem legenda de vídeo.
- [x] Texto alternativo pronto para o feed.
- [x] Sem música.
- [x] Textos com 30 a 92 px; contraste escuro sobre o creme.
- [x] Fontes e cores da proposta da landing (o kit MK03 ainda não existe).

**G. Aprovação**
- [ ] Revisão da Vivi (texto na voz dela).
- [ ] Segunda pessoa conferiu.
- [ ] **Landing no domínio definitivo (L02).** Bloqueia a publicação.
