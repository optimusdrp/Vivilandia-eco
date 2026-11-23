# Avaliação de 23/11/2026 · o checklist aplicado ao que o projeto já usa

> Exemplo real da [política de recursos gratuitos](../RECURSOS-GRATUITOS.md) (RG39).
> Conferido por: Rafael (técnico, com apoio do Claude) · Aprovação pendente: Vivi.
> Fontes consultadas em 23/11/2026: package-lock.json do repositório, termos e documentação da Vercel,
> página de preços e documentação do Supabase, licença OFL (openfontlicense.org).

## Resumo

| Recurso | Decisão | Ação |
|---|---|---|
| Bibliotecas npm (515 pacotes) | ✅ aprovado (6 com condição registrada) | Teste automático passa a barrar novos casos |
| Fontes Fraunces e Nunito | ✅ aprovado com condição | Já servidas pelo próprio site |
| Vercel · plano Hobby (grátis) | ⛔ **reprovado para produção** | Publicar o novo site só em plano Pro |
| Supabase · plano Free | ⚠️ só para desenvolvimento e testes | Produção no plano pago (sem pausa, com backup) |
| Calendário de plantio (Catálogo Brasileiro de Hortaliças) | ✅ aprovado com crédito | Crédito já aparece na página |

---

## 1. Bibliotecas npm

```text
RECURSO: dependências do package-lock.json (515 pacotes)   TIPO: bibliotecas
Proposto por: Rafael   Conferido por: Rafael   Aprovado por: [Vivi]   Data: 23/11/2026
A. Licenças: 418 MIT, 36 Apache-2.0, 14 ISC, BSD, 0BSD, BlueOak, Python-2.0, CC0 → livres.
   Com condição (todas registradas em lib/recursos/licencas.ts → CONDICOES_ACEITAS):
   - @fontsource-variable/fraunces e /nunito · OFL-1.1 (ver ficha 2)
   - @img/sharp-* · LGPL-3.0 (biblioteca de imagens opcional do Next.js, usada sem modificar)
   - caniuse-lite · CC-BY-4.0 (dados de navegadores usados no build) → crédito na página de créditos (RG40)
   - lightningcss e axe-core · MPL-2.0 (só no desenvolvimento, sem modificar)
   Proibidas (GPL/AGPL/NC/ND/sem licença): nenhuma.
B. Terceiros: nenhuma biblioteca carrega nada de outro domínio no navegador (CSP só 'self', conferida em teste).
C. Plano grátis: não se aplica.
DECISÃO: aprovado com as condições acima.
Não conferido: a licença declarada no package-lock vem do próprio pacote; não lemos o texto de cada uma.
```

## 2. Fontes Fraunces (títulos) e Nunito (texto)

```text
RECURSO: Fraunces e Nunito (pacotes @fontsource-variable)   TIPO: fonte
Onde: todas as telas   Aparece para crianças? sim (texto)
A. Licença: SIL Open Font License 1.1 · openfontlicense.org · consultada em 23/11/2026
   Comercial: sim (usar em site, app e material impresso)   Crédito: não exigido para usar
   Condições: não vender a fonte sozinha; se distribuir os arquivos da fonte, levar o aviso de
   copyright e a licença; versão modificada não pode usar o nome reservado.
B. Terceiros: as fontes são servidas pelo nosso site (sem Google Fonts) → nenhum pedido a outro domínio.
C. Plano grátis: não se aplica. Como sair: trocar o pacote e uma linha do CSS.
D. Peso: fontes variáveis em woff2; LCP medido ~0,7 s em 4G lento simulado (L46).
DECISÃO: aprovado com condição (não vender os arquivos; manter a licença no pacote).
Crédito: opcional; vamos citar por cortesia na página de créditos (RG40).
```

## 3. Vercel · plano Hobby

```text
RECURSO: Vercel (hospedagem)   TIPO: serviço
Onde: todo o site   Aparece para crianças? hospeda a área da criança
A/C. Termos: o plano Hobby é só para uso pessoal e não comercial; todo uso comercial exige Pro ou
   Enterprise (Fair Use Guidelines e Termos de Serviço, consultados em 23/11/2026). A Vercel também
   pode encerrar projetos Hobby sem aviso.
   A Vivilândia é comercial (landing de um produto pago, lista de acesso, loja) → Hobby não serve.
B. Dados: recebe os pedidos ao site (IP e endereço da página nos logs da Vercel); nossos logs não
   têm dado pessoal (teste do Q12). Termo de tratamento de dados (DPA) da Vercel: não conferido.
C. Como sair: o código é Next.js padrão; dá para hospedar em outro provedor com trabalho moderado.
DECISÃO: REPROVADO para produção no Hobby. Aprovado no plano Pro, quando contratado.
Não conferido: em que plano está a conta onde o site atual (vivilandia.vercel.app) foi publicado.
   A equipe "Optimus DRP's projects" ligada a esta sessão não tem nenhum projeto chamado vivilandia,
   e a consulta não mostra o plano. Preço do Pro: conferir na página de preços ao contratar.
```

**Fase de testes (decisão de 23/11/2026, à tarde):** Vercel Hobby **aprovada só para testes fechados**, com as
condições: proteção Vercel Authentication em **All Deployments** (endereço principal também fechado),
`AMBIENTE_DE_TESTES=sim` (faixa visível e "não indexar"), nenhum dado real, nenhuma divulgação, banco
Supabase Free separado (`vivilandia-testes`). Passos em `docs/configuracao/06-DEPLOY-DE-TESTES-VERCEL.md`.

**Quem faz:** Rafael confere o plano da conta do site atual; Vivi aprova o custo do Pro; o novo
repositório só é ligado à Vercel numa equipe Pro.

## 4. Supabase · plano Free

```text
RECURSO: Supabase (banco de dados)   TIPO: serviço
Onde: lista de acesso hoje; contas, crianças, escolas e backoffice nas próximas versões
A/C. Plano Free (página de preços e documentação, 23/11/2026): projeto pausa depois de 1 semana com
   pouca atividade; limite de 2 projetos ativos; 500 MB de banco por projeto; sem backup automático.
   O primeiro plano pago (Pro, US$ 25/mês na página de preços) não pausa e tem backup diário com
   7 dias de retenção.
B. Dados: guarda dados pessoais de adultos hoje e de crianças na v1 (só apelido e faixa etária).
   É operador desses dados → precisa de termo de tratamento (DPA) e região do servidor anotada.
   Nenhum dado de criança vai para outro serviço por causa do Supabase.
C. Como sair: Postgres padrão; exportar com pg_dump ou a CLI do Supabase.
DECISÃO: aprovado com condição. Free só para desenvolvimento e testes; produção em plano pago
   antes de abrir para famílias (uma pausa derruba o cadastro, e sem backup um erro apaga dados).
Não conferido: DPA do Supabase e região do projeto de produção (o projeto ainda não existe).
```

## 5. Dados do calendário de plantio

```text
RECURSO: Catálogo Brasileiro de Hortaliças (Sebrae e Embrapa Hortaliças, 2010)   TIPO: dados
Onde: experiências "O que plantar agora?" e horta virtual da landing
A. Usamos só fatos (épocas de plantio por região e ciclo), reescritos por nós em lib/calendario-plantio.ts;
   não copiamos texto, tabela diagramada nem imagens do catálogo.
   Crédito: já aparece na página ("com base no Catálogo Brasileiro de Hortaliças (Embrapa e Sebrae)").
B/C. Nada é carregado de fora; não há plano.
DECISÃO: aprovado com crédito.
Não conferido: termos de uso da publicação (não há licença aberta declarada). Por isso a regra é
   seguir só com fatos e crédito, sem reproduzir trechos.
```

## O que esta avaliação mudou

1. Criada a regra de licenças em código (`lib/recursos/licencas.ts`) e o teste que confere todos os
   pacotes e a CSP (`tests/unit/recursos-gratuitos.test.ts`).
2. Decisão registrada: **nada de Vercel Hobby nem Supabase Free em produção.**
3. Pendências levadas para o backlog: inventário (RG38), página de créditos com caniuse-lite e fontes
   (RG40), DPAs e região dos serviços, plano da conta da Vercel do site atual.
