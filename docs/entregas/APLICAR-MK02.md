# MK02: regras legais da divulgação para famílias

## O que havia
- Nenhum guia de divulgação no repositório. As regras estavam só nas instruções do projeto, em uma linha:
  falar com adultos, sem criança real e só prometer o que existe.
- Duas normas novas mudaram o cenário em 2026: o **ECA Digital** (Lei 15.211/2025), em vigor desde 17/03/2026, e a
  **nova edição do guia do Conar para influenciadores** (13/05/2026).

## A solução
1. **`docs/marketing/REGRAS.md`**: guia curto com 7 regras de ouro e um checklist por peça, dividido em sete blocos:
   - A. para quem falamos;
   - B. crianças reais, imagem e voz;
   - C. verdade;
   - D. identificação publicitária;
   - E. dados e ECA Digital;
   - F. Instagram, acessibilidade e marca;
   - G. aprovação.

   O guia traz ainda uma tabela "não use → use", a base legal resumida e as fontes.
2. **Ponto novo para a Vivilândia**: a Resolução Conanda 163/2014 também considera abusiva a comunicação
   mercadológica **dentro de escolas de educação infantil e em materiais didáticos**. Por isso, o material que chega às
   crianças na escola não pode ter propaganda nem chamada de compra. A venda é só para a coordenação.
3. **Exemplo aplicado**, em `docs/marketing/pecas/fase1-story-apresentacao/`:
   - Story 1 da fase 1 (`story.svg` editável e `story.png` final, 1080 × 1920);
   - `PUBLICACAO.md` com briefing, conferência de fatos, roteiro, figurinhas, legenda, texto alternativo, horário,
     medição e o checklist preenchido.

### Alternativas descartadas
- **Guia longo com a lei comentada**: ninguém consulta 20 páginas antes de postar um Story. A base legal ficou
  resumida no fim, com as fontes.
- **Contagem regressiva no Story**: sem data de lançamento confirmada, seria pressa falsa. Fica para quando houver
  data (L30).
- **Peça com foto da Vivi**: ainda não há foto autorizada (L01.5). A ilustração da horta cumpre o papel sem risco.

## Risco que sobra
- **Não é parecer jurídico.** Os pontos marcados com ⚖️ (uso comercial de imagem de criança e sorteios) e o guia como
  um todo precisam de revisão de advogado(a), junto com a política de privacidade (L01.2).
- **A peça não pode ser publicada ainda**: a figurinha de link depende da landing nova no domínio definitivo (L02).
- O texto da legenda ("sonho há muito tempo") precisa ser confirmado pela Vivi.
- A regulamentação do ECA Digital ainda está sendo detalhada pela ANPD. O guia precisa de revisão a cada 6 meses ou
  quando sair norma nova.

## Arquivos
- `docs/marketing/REGRAS.md` (novo)
- `docs/marketing/pecas/fase1-story-apresentacao/story.svg` (novo)
- `docs/marketing/pecas/fase1-story-apresentacao/story.png` (novo)
- `docs/marketing/pecas/fase1-story-apresentacao/PUBLICACAO.md` (novo)
- `docs/entregas/APLICAR-MK02.md` (novo) e `docs/entregas/LEIA-ME-ENTREGAS.md` (atualizado)

## Testes
Item de processo, sem código. O que foi conferido:
- As margens de cada texto do Story foram medidas na renderização: nada fica acima de y = 250 nem abaixo de y = 1580,
  e a margem lateral é de pelo menos 90 px.
- O espaço da figurinha de link (y de 1410 a 1510) ficou livre.
- Cada frase da peça foi conferida contra o código e os dados (tabela "Conferência de fatos").
- A suíte do repositório não muda (nenhum código alterado).

## Passo a passo de aplicação
1. Descompacte `vivilandia-MK02.zip` sobre o repositório (ele é acumulado e contém também a L01).
2. Faça o commit: `git add docs && git commit -m "MK02: regras legais da divulgação"`.
3. Mande `docs/marketing/REGRAS.md` para a revisão jurídica, junto com a política de privacidade (L01.2).
4. Mostre o Story e a legenda para a Vivi aprovar o texto.
5. Só publique o Story depois da L02 (landing no ar), trocando `<domínio definitivo>` nos links.
6. Daqui em diante, toda peça ganha uma pasta em `docs/marketing/pecas/<peça>/` com o seu `PUBLICACAO.md`, copiando
   o checklist do guia.

Sem dependências, variáveis de ambiente ou migrações.

## Para depois
- **MK02.1**: revisão jurídica do guia (junto com a L01.2).
- **MK02.2**: modelo de autorização de uso de imagem e voz para adultos e crianças, com a revisão jurídica.
- **MK02.3**: checklist do MK02 como modelo de pedido no GitHub (issue template) para cada peça.
- **Próxima peça da série**: Stories 2 e 3 da fase 1 (enquete e caixa de pergunta), depois o carrossel dos três
  pilares (MK09).
