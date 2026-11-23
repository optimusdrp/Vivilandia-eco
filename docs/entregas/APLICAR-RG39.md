# RG39: política para adotar recursos gratuitos

## O que o código mostrava
- Não existia `docs/decisoes/` nem regra escrita para adotar biblioteca, serviço, imagem, som ou fonte. O item bate com o repositório.
- O projeto já usa 515 pacotes npm. A maioria tem licença livre (MIT, Apache, ISC, BSD), mas alguns têm condição:
  - as fontes Fraunces e Nunito (OFL-1.1);
  - a biblioteca de imagens opcional do Next.js (LGPL-3.0);
  - `caniuse-lite` (CC-BY-4.0, que exige crédito);
  - `lightningcss` e `axe-core`, só no desenvolvimento (MPL-2.0).

  Nada conferia isso, e um pacote GPL ou "não comercial" poderia entrar sem ninguém notar.
- O navegador já não fala com outros domínios: a CSP em `next.config.ts` só libera `'self'`, e as fontes são servidas pelo próprio site. Faltava um teste para que isso não fosse desfeito sem querer, por exemplo para colocar uma ferramenta de "analytics grátis".
- Serviços: o código está pronto para Vercel e Supabase. Pelos termos conferidos em 23/11/2026:
  - o plano Hobby da Vercel é só para uso pessoal e não comercial;
  - o Supabase Free pausa depois de 1 semana com pouca atividade e não tem backup automático.

## A solução
1. **`docs/decisoes/RECURSOS-GRATUITOS.md`**: as regras inegociáveis e o checklist em 5 blocos:
   - licença;
   - privacidade e terceiros;
   - plano grátis e saída;
   - qualidade;
   - decisão e registro.

   Cada pergunta tem a resposta que libera, a que exige cuidado e a que barra. Inclui quem faz cada etapa e uma ficha-modelo:
   - Rafael propõe e confere a parte técnica;
   - a equipe da Vivi propõe imagens e sons;
   - Vivi aprova o que aparece para o público e os custos;
   - o jurídico entra em dúvidas de licença e em termos que tratam dados.
2. **Exemplo aplicado** (`docs/decisoes/recursos/AVALIACAO-2026-11-23.md`) ao que o projeto já usa:
   - pacotes npm: aprovados, com 6 condições registradas;
   - fontes: aprovadas com condição;
   - **Vercel Hobby: reprovado para produção**;
   - **Supabase Free: só para desenvolvimento**;
   - dados do Catálogo de Hortaliças: aprovados com crédito, que já aparece na página.

   Cada ficha diz o que não foi conferido.
3. **Regra de licenças em código** (`lib/recursos/licencas.ts`). Cada licença cai num de quatro grupos: livre, com condição, proibida ou não conferida. Entende `AND` e `OR` do SPDX. Toda aceitação com condição fica em `CONDICOES_ACEITAS`, com o motivo.
4. **Teste** (`tests/unit/recursos-gratuitos.test.ts`). Lê o `package-lock.json` e falha quando:
   - um pacote tem licença proibida ou não conferida;
   - um pacote tem licença com condição sem avaliação registrada;
   - sobra registro de pacote que não está mais instalado;
   - a CSP passa a liberar algum domínio de fora.

### Alternativas descartadas
- **Ferramenta pronta de licenças (license-checker e similares)**: seria mais uma dependência para avaliar, e o `package-lock.json` já traz a licença de cada pacote. Uma função de 100 linhas resolve.
- **Barrar só as dependências de produção**: as de desenvolvimento também entram no zip e no repositório. GPL ou "não comercial" na esteira pode virar problema, então o teste olha todas.
- **Planilha em vez de Markdown**: o inventário completo é o item RG38. Aqui ficou só a política e a avaliação de hoje.

## Risco que sobra
- O teste confia na licença declarada por cada pacote; ninguém leu o texto das 515 licenças.
- Imagens, sons, músicas, fontes fora do npm e serviços dependem do checklist manual: nenhum teste pega uma imagem "grátis só para uso pessoal".
- **Não conferido:**
  - o plano da conta Vercel onde está publicado o site atual (vivilandia.vercel.app): a equipe ligada a esta sessão não tem esse projeto, e a consulta não mostra o plano;
  - os termos de tratamento de dados (DPA) da Vercel e do Supabase;
  - a região do projeto de produção.
- A política não é parecer jurídico; Vivi precisa aprovar, e o jurídico revisar o que envolve dados.

## Arquivos
- **Novos:**
  - `docs/decisoes/RECURSOS-GRATUITOS.md`
  - `docs/decisoes/recursos/AVALIACAO-2026-11-23.md`
  - `lib/recursos/licencas.ts`
  - `tests/unit/recursos-gratuitos.test.ts`
  - `docs/entregas/APLICAR-RG39.md`
- **Alterados:** `CLAUDE.md` e `docs/entregas/LEIA-ME-ENTREGAS.md`.

## Testes
- `recursos-gratuitos.test.ts` (7 testes):
  - classificação de licenças, inclusive `AND`/`OR`;
  - motivos registrados;
  - barreira para pacote novo com condição, proibido ou sem licença;
  - todos os pacotes instalados;
  - registros sem sobra;
  - CSP só com o próprio site.
- Conferidos com mutação:
  - tirar `caniuse-lite` de `CONDICOES_ACEITAS` faz o teste dos pacotes falhar;
  - liberar `https://fonts.gstatic.com` na CSP faz o teste da CSP falhar.
- Suíte inteira em 23/11/2026: `npm test` 62 testes, `npm run test:e2e` 32 (computador e celular 360 px), typecheck, lint e build sem erro.

## Passo a passo para aplicar
1. Descompacte `vivilandia-RG39.zip` sobre o repositório. O zip é acumulado e contém tudo desde L01.
2. `npm install`. Não há dependência nova.
3. Não há variáveis de ambiente nem migrações novas.
4. Rode `npm test`, `npx tsc --noEmit`, `npm run lint`, `npm run build` e `npm run test:e2e`.
5. **Ao instalar um pacote novo:** se o teste reclamar, leia a licença e siga o checklist. Se aprovar com condição, escreva o motivo em `CONDICOES_ACEITAS`.
6. **Ação humana:**
   - Vivi lê a política e a avaliação e aprova;
   - Rafael confere o plano da conta Vercel do site atual;
   - o novo site só é publicado num plano Pro da Vercel e num Supabase pago.

## Para depois
- **RG39.1** Termos de tratamento de dados (DPA) e região dos serviços que guardam dados pessoais (Vercel, Supabase e, depois, e-mail e pagamento), com entrada no mapa de dados do plano de incidentes.
- **RG39.2** Conferir em que plano está a conta Vercel do site atual e mudar para Pro, ou tirar o site do ar, se for Hobby.
- **RG39.3** Revisão semestral: reler os planos e termos dos serviços e as fichas, com data na avaliação.
- Já no backlog:
  - **RG38**: inventário automático, que pode reaproveitar `pacotesDoLock` e `grupoDaLicenca`;
  - **RG40**: página de créditos, com `caniuse-lite` e, por cortesia, as fontes;
  - **RG01** e **RG02**: contratar os planos pagos.
