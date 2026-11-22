# L46: landing definitiva com experiências interativas (inclui L07)

## O que o código mostrava
- A landing da L01 era de pré-lançamento: selo "Em breve · lista de espera aberta", textos "estamos preparando",
  dúvida "Quando a Vivilândia vai abrir?" e chamada "Quero ser avisado(a)".
- O novo ecossistema ainda não tem os apps de pais, escola e crianças. Mostrar essas funções como prontas iria
  contra a regra "só prometa o que a plataforma faz hoje" e contra o CDC (publicidade enganosa).

Decisão do Rafael (22/11): landing definitiva, sem "em breve". As experiências interativas funcionam de verdade na
própria página, as funções da plataforma aparecem com selo de situação vindo dos dados, e a chamada passa a ser
"Garanta seu acesso".

## A solução
1. **Cinco experiências que funcionam na página** (`components/public/experiencias/`):
   - **Da semente ao prato**: ordenar 5 cartas; erro vira dica, sem tempo, pontos ou derrota.
   - **Plante uma semente** (horta virtual): rabanete, alface ou feijão-vagem; regar e avançar até a colheita. O dia
     da colheita vem do calendário, e a planta cresce com transição que para com movimento reduzido.
   - **Salada arco-íris** (receita sem fogo):
     - porções 2, 4 ou 6, com as quantidades recalculadas;
     - cada passo diz quem faz ("A criança faz", "Só o adulto", "Todo mundo");
     - avisos de segurança: tomatinho em 4 pedaços contra engasgo e ralador só do adulto.
   - **Que horta cabe na sua casa?**: quiz para os pais (espaço, sol e tempo) com sugestão de primeira horta. Com pouco
     sol, sugere germinar sementes dentro de casa.
   - **O que plantar agora?**: região e mês, com 14 plantas e a época de cada uma por região, tirada do *Catálogo Brasileiro de
     Hortaliças* (Sebrae e Embrapa Hortaliças, 2010). A tabela completa fica sempre no HTML.
2. **"O que a Vivilândia reúne"** (`lib/plataforma.ts` + `components/public/Funcionalidades.tsx`): 10 funcionalidades,
   cada uma com o selo **"Experimente aqui"** (com link para a amostra) ou **"Em preparação"**, e o destaque "Diferencial
   Vivilândia". As listas de famílias e escolas usam os mesmos selos. Quando algo ficar pronto, basta mudar a situação
   no arquivo de dados.
3. **Textos definitivos**:
   - hero com "Garantir acesso da família", "Quero para minha escola" e "Ou experimente agora";
   - pilares com link para cada amostra;
   - "Como funciona o acesso" em 3 passos (item **L07**);
   - dúvidas novas: acesso, preço sem cobrança no cadastro, quintal e privacidade das experiências.
4. **"Garanta seu acesso"**: o mesmo cadastro seguro da lista de espera (rota, proteções e banco iguais). Os botões
   marcam o perfil pela âncora (`#acesso-familia`, `#acesso-escola`) ou pelo link (`?perfil=escola`). A âncora antiga
   `#lista-de-espera` continua funcionando.
5. **Privacidade**: nova versão (`2026-11-22.2`):
   - finalidade passa a ser o convite de acesso e as novidades;
   - prazo de guarda ajustado;
   - seção explicando que as experiências não guardam nem enviam nada.
6. **Story do MK02 alinhado**: saíram "em breve" e "lista de espera"; a chamada agora é "garantam seu acesso".

### Alternativas descartadas
- **Mostrar todas as funções como prontas**: publicidade enganosa (CDC art. 37 § 1º) e contra as regras do projeto.
- **Biblioteca de animação (motion)**: as transições em CSS bastam e mantêm o JavaScript leve. A página passou de 109
  para 116 kB de JavaScript inicial.
- **Guardar o progresso das experiências no navegador**: não é necessário numa amostra e evitaria qualquer dúvida sobre
  coleta de dados.
- **Carregar as experiências só ao rolar a página**: o ganho seria pequeno, e o LCP já está em ~0,7 s.

## Risco que sobra
- **Revisões de conteúdo**:
  - a receita e os avisos precisam da revisão da Vivi e da revisão nutricional (D16);
  - o calendário usa indicações gerais de 2010, que a Vivi deve confirmar para a região de Porto Alegre e das escolas
    parceiras.
- **O convite e os planos ainda não existem**: a landing promete enviar o convite por e-mail. Esse envio depende de
  e-mail transacional (P06) e dos planos (B05). Até lá, o cadastro só guarda o contato.
- **Horta virtual é amostra**: a ligação com a horta de verdade (selo "Diferencial") só existe no app (K03). Na landing,
  a amostra mostra as etapas.
- **Sem áudio nas experiências**: elas são para fazer junto com o adulto. O áudio para pré-leitores fica para o espaço da
  criança (K09, K10).

## Arquivos
- Novos:
  - `lib/calendario-plantio.ts`, `lib/experiencias.ts`, `lib/plataforma.ts`;
  - `components/public/Funcionalidades.tsx`;
  - `components/public/experiencias/` (Moldura, JogoSementePrato, HortaVirtual, ReceitaInterativa, QuizHorta,
    CalendarioPlantio);
  - `tests/unit/experiencias.test.ts`.
- Alterados:
  - `app/(public)/page.tsx`, `app/(public)/privacidade/page.tsx`, `app/(public)/lista-de-espera/obrigado/page.tsx`,
    `app/(public)/lista-de-espera/erro/page.tsx`, `app/layout.tsx`;
  - `components/public/Cabecalho.tsx`, `components/public/FormularioListaEspera.tsx`;
  - `lib/site.ts`;
  - `tests/e2e/landing.spec.ts`;
  - `docs/marketing/pecas/fase1-story-apresentacao/*`;
  - `docs/entregas/LEIA-ME-ENTREGAS.md`, `CLAUDE.md`.

## Testes
- **Vitest: 38 testes** (14 novos):
  - calendário conferido contra o catálogo em casos conhecidos (rúcula não indicada no Norte, cenoura fora em
    set./out. no Sul, ervilha só em abr./mai.), meses que viram o ano e ordem por rapidez;
  - jogo: erro não tira nada e a ordem certa termina;
  - receita: porções 2, 4 e 6 com frações, e todo passo com faca ou ralador é do adulto e tem aviso;
  - quiz: todas as 27 combinações sugerem plantas que existem no calendário;
  - selos: ids únicos e toda função "Experimente aqui" tem âncora.
- **Playwright: 32 testes** (16 por projeto, computador e celular 360 px):
  - a página não diz "em breve";
  - toda âncora de "Experimente aqui" existe;
  - o botão da escola marca o perfil;
  - jogo, horta, receita, quiz e calendário funcionam de ponta a ponta;
  - sem JavaScript, receita, jogo e a tabela do calendário aparecem;
  - nenhum cookie é gravado, nada anima com movimento reduzido e não há rolagem lateral.
- **Mutação**: trocar o selo "Em preparação" por "Disponível" faz o teste falhar.
- `tsc`, `lint` e `build` sem erros.
- **LCP** ~0,7 s (título principal) com "4G lento" simulado e o servidor na mesma máquina.

## Passo a passo de aplicação
1. Descompacte `vivilandia-L46.zip` sobre o repositório (é acumulado: L01 + MK02 + L46).
2. `npm install` (nenhuma dependência nova) e `npm test`.
3. `npx playwright install chromium && npm run test:e2e`.
4. Faça o commit e publique (L02). Variáveis de ambiente e migração são as mesmas da L01.
5. Para mudar a situação de uma funcionalidade quando ela ficar pronta: edite `situacao` em `lib/plataforma.ts`.

## Para depois
- **L46.1**: revisão da Vivi e revisão nutricional da receita de amostra.
- **L46.2**: Vivi confere o calendário de plantio e as dicas.
- **L46.3**: mais receitas e jogos de amostra, publicados pelo backoffice (dependem de P07 e B02).
- **L46.4**: experiências com versão para imprimir (calendário e receita), ligadas ao D02.
- **L46.5**: e-mail de convite com os planos para quem garantiu o acesso (depende de P06 e B05).
