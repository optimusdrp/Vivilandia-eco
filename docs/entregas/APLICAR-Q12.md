# Q12: plano para incidentes de segurança

## O que o código mostrava
- Não existia `docs/operacao/` nem nenhum roteiro para vazamento ou invasão: a descrição do item bate com o repositório.
- Dados pessoais guardados hoje: só a tabela `lista_espera` (nome, e-mail, perfil, origem e consentimento de **adultos**).
  O limite de envios guarda um resumo (hash) do IP só na memória, por minutos. Nenhum dado de criança ainda.
- Logs: uma única chamada (`console.error` na rota da lista de espera), que já registra só texto fixo ou a
  mensagem de um erro próprio. Não havia teste impedindo que alguém passe a registrar e-mails ou o objeto de erro
  inteiro (o erro do Postgres para e-mail repetido traz o e-mail no campo `details`).
- Regra legal conferida em 23/11/2026 (Resolução CD/ANPD nº 15/2024): comunicar a ANPD e os titulares em
  **3 dias úteis** da ciência quando houver risco ou dano relevante; complemento em 20 dias úteis; declaração do
  aviso aos titulares em 3 dias úteis; aviso público por 3 meses; registro de **todo** incidente por 5 anos.
  Dados de crianças e de autenticação estão entre os fatores de risco relevante (art. 5º).

## A solução
1. **`docs/operacao/INCIDENTES.md`**: checklist em 4 fases (abrir, conter, avaliar, avisar, corrigir), com quem faz
   cada etapa (Vivi coordena e decide; Rafael/Optimus DRP no técnico; jurídico/encarregado envia à ANPD; equipe da
   Vivi envia avisos), tabela de prazos, contatos, mapa dos dados pessoais (hoje e nas próximas versões) e a regra
   da casa: **qualquer dado de criança ou de acesso com chance real de leitura = comunicar**, salvo parecer escrito.
2. **`docs/operacao/INCIDENTES-MODELOS.md`**: registro do incidente, roteiro do comunicado à ANPD (conteúdo mínimo
   do art. 6º), e-mail aos responsáveis, aviso às escolas, aviso público e mensagem interna. Todos falam com adultos.
3. **Exemplo aplicado**: `docs/operacao/simulados/2026-11-23-chave-do-banco.md` · a chave do banco vai num zip
   por engano. Mostra hora a hora quem faz o quê, a avaliação com os dados de hoje (decisão: registrar e não comunicar,
   com motivo) e a variante B depois da v1 (com crianças: comunicar até 26/11).
4. **Calculadora de prazos** (`lib/operacao/prazos-incidente.ts` + `npm run incidente:prazos -- AAAA-MM-DD`):
   conta dias úteis com fins de semana, feriados nacionais (inclui 20/11 e Sexta-feira Santa). Conservadora:
   Carnaval, Corpus Christi e feriados locais contam como úteis, e o prazo em dobro de pequeno porte não é aplicado.
5. **Teste que protege a premissa do plano** (`tests/unit/logs-sem-dados-pessoais.test.ts`): varre `app/`, `lib/`,
   `components/` e `scripts/` e falha se um `console.*` receber variável com nome de dado pessoal (e-mail, nome,
   apelido, IP, senha, token, criança...) ou um objeto de erro inteiro.

### Alternativas descartadas
- **Tela de registro de incidentes no backoffice**: o backoffice ainda não existe; e registro de incidente tem detalhes
  sensíveis que pedem acesso mais restrito que o do backoffice. Fica para depois (Q12.3), se fizer sentido.
- **Ferramenta de terceiros (status page, plataforma de incidentes)**: custo e mais um fornecedor com dados; um roteiro
  em Markdown resolve para uma equipe pequena.
- **Calcular prazos com feriados de todos os estados**: mais dados para manter e risco de errar para o lado de prazo
  mais longo. A conta conservadora nunca entrega uma data depois da real.

## Risco que sobra
- **Faltam pessoas e contatos**: encarregado de dados, advogado, substituto do técnico e telefones estão "a definir".
  Sem isso o plano trava na fase 3. Isso precisa estar resolvido **antes da v1**.
- O canal de privacidade ainda é a DM do Instagram (já pendente em `lib/site.ts`).
- O teste de logs é por nomes: uma variável com nome neutro (`x`) contendo e-mail passaria. Ele pega os erros comuns,
  não todos; a revisão de código continua necessária.
- A calculadora não sabe de prazos diferentes que a ANPD venha a publicar; conferir a resolução a cada simulado.
- O guia não é parecer jurídico: Vivi e o advogado precisam revisar antes de valer.

## Arquivos
- novos: `docs/operacao/INCIDENTES.md`, `docs/operacao/INCIDENTES-MODELOS.md`,
  `docs/operacao/simulados/2026-11-23-chave-do-banco.md`, `lib/operacao/prazos-incidente.ts`,
  `scripts/prazos-incidente.mts`, `tests/unit/prazos-incidente.test.ts`, `tests/unit/logs-sem-dados-pessoais.test.ts`,
  `docs/entregas/APLICAR-Q12.md`
- alterados: `package.json` (script `incidente:prazos`), `tsconfig.json` (`allowImportingTsExtensions` e `**/*.mts`,
  para a calculadora rodar direto no Node), `CLAUDE.md`, `docs/entregas/LEIA-ME-ENTREGAS.md`

## Testes
- `prazos-incidente.test.ts` (10): Páscoa, feriados (20/11, Sexta-feira Santa, Natal, Ano-Novo), fim de semana,
  datas inválidas, complemento de 20 dias úteis, aviso público de 3 meses, formatação.
- `logs-sem-dados-pessoais.test.ts` (4): o verificador pega os casos perigosos, deixa passar texto fixo e varre o código.
- Conferidos com mutação: colocar `console.error("dup", e)` na rota faz o teste de logs falhar; tirar o 20/11 dos
  feriados faz 3 testes de prazos falharem.
- Suíte inteira em 23/11/2026: `npm test` 55 testes, `npm run test:e2e` 32 (16 × computador e celular 360 px), typecheck, lint e build sem erro.

## Passo a passo para aplicar
1. Descompacte `vivilandia-Q12.zip` sobre o repositório (é acumulado: contém tudo desde L01).
2. `npm install` (nenhuma dependência nova).
3. Sem variáveis de ambiente novas e sem migrações novas.
4. Rode `npm test`, `npx tsc --noEmit`, `npm run lint`, `npm run build` e `npm run test:e2e`.
5. Teste a calculadora: `npm run incidente:prazos -- 2026-11-23` (precisa de Node 22.18 ou mais novo).
6. **Ação humana**: preencher a tabela de contatos e os papéis "a definir" em `docs/operacao/INCIDENTES.md`
   (telefones **não** precisam ir para o Git: podem ficar só numa cópia impressa e na pasta privada).
7. **Ação humana**: Vivi e advogado leem o plano e os modelos e marcam um simulado de 30 minutos com o cenário do
   arquivo `simulados/2026-11-23-chave-do-banco.md`.

## Para depois
- **Q12.1** Definir encarregado de dados, advogado, substituto do técnico e o canal próprio de privacidade; preencher os contatos.
- **Q12.2** Conferência automática do zip de entrega (montar a partir de `git ls-files` e barrar `.env*` e segredos).
- **Q12.3** Alertas de acesso estranho (leituras em massa no Supabase, muitas falhas de login no backoffice) avisando a coordenação.
- **Q12.4** Ensaiar onde ver, no Supabase e na Vercel, quem leu o quê e com qual chave; anotar o caminho no plano.
- **Q12.5** Trecho na política de privacidade dizendo como a Vivilândia avisa em caso de incidente (nova versão da política).
