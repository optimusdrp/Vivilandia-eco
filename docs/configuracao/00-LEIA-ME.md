# Configuração da Vivilândia · comece por aqui

Esta pasta explica, passo a passo, como pôr o projeto para rodar **no seu computador** (com ou sem
banco de dados local) e como publicar a **versão de testes na Vercel grátis**.

## Os três jeitos de rodar

| Onde | Banco de dados | Para quê | Guia |
|---|---|---|---|
| **A. Computador, modo rápido** | memória (some ao reiniciar) | ver e mexer nas telas em 5 minutos | [02](./02-RODAR-NO-COMPUTADOR.md) |
| **B. Computador com banco local** | emulador do Firestore (precisa de Java) | testar gravação de verdade, sem internet e sem custo | [03](./03-BANCO-LOCAL.md) |
| **C. Testes na Vercel grátis** | Firebase **de testes** (`vivilandia-testes`), na nuvem | mostrar para a Vivi e convidados, protegido por login | [06](./06-DEPLOY-DE-TESTES-VERCEL.md) |

> **Por que o jeito C não usa o banco do seu computador?** A Vercel roda na internet e não
> consegue acessar o banco que está no seu computador. Por isso a fase de testes usa um projeto
> Firebase só para testes, no plano grátis (Spark). Ele é aceito pela política de recursos gratuitos
> (`docs/decisoes/RECURSOS-GRATUITOS.md`) **só enquanto for teste**: site protegido, sem dados reais e sem divulgação.
> A produção usa outro projeto Firebase, no plano Blaze ([decisão](../decisoes/2026-12-05-FIREBASE.md)).

## Ordem dos guias

1. [01-PRE-REQUISITOS.md](./01-PRE-REQUISITOS.md): o que instalar e quais contas criar
2. [02-RODAR-NO-COMPUTADOR.md](./02-RODAR-NO-COMPUTADOR.md): primeiro uso, no modo rápido
3. [03-BANCO-LOCAL.md](./03-BANCO-LOCAL.md): banco local com o emulador do Firestore
4. [04-VARIAVEIS-DE-AMBIENTE.md](./04-VARIAVEIS-DE-AMBIENTE.md): cada variável, onde conseguir e onde configurar
5. [05-TESTES-E-CONFERENCIAS.md](./05-TESTES-E-CONFERENCIAS.md): comandos que precisam passar antes de qualquer entrega
6. [06-DEPLOY-DE-TESTES-VERCEL.md](./06-DEPLOY-DE-TESTES-VERCEL.md): GitHub, Firebase de testes e Vercel grátis
7. [07-PROBLEMAS-COMUNS.md](./07-PROBLEMAS-COMUNS.md): erros conhecidos e como resolver
8. [08-CUIDADOS-E-PROXIMA-FASE.md](./08-CUIDADOS-E-PROXIMA-FASE.md): o que nunca fazer e o que muda antes de abrir ao público
9. [09-CHAVE-DO-FIREBASE.md](./09-CHAVE-DO-FIREBASE.md): como obter no Google Cloud a chave do servidor para o Firestore (e o que fazer com a do Gemini)

## Quem faz o quê

| Tarefa | Quem |
|---|---|
| Instalar, rodar, testar, publicar | Rafael (técnico) |
| Criar as contas da Vercel, do GitHub e do Firebase (Google) em nome da Vivilândia | Rafael, com a Vivi como dona (ou administradora) das contas |
| Receber o acesso de testes e aprovar o que vê | Vivi |

## Onde está cada coisa no projeto

```text
app/            páginas e rotas (grupos (public), (familia), (escola), (backoffice), (loja))
components/     componentes das telas
lib/            regras; lib/server = regras que só rodam no servidor
firestore.rules regras do banco (tudo fechado para o navegador); firebase.json = emulador local
tests/          unit/ (Vitest) e e2e/ (Playwright, computador e celular 360 px)
scripts/        utilitários de terminal (ex.: prazos de incidente)
docs/           configuracao/ (esta pasta), entregas/, decisoes/, operacao/, marketing/
CLAUDE.md       regras do projeto (produto, LGPD, segurança e testes)
.env.example    modelo das variáveis de ambiente, sem nenhum valor real
```

O backlog fica na página "Backlog Vivilândia · Novo ecossistema" (artefato no Claude), não neste zip.
