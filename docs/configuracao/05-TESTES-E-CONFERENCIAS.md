# 5. Testes e conferências

Todos precisam passar antes de entregar, publicar ou aplicar um zip.

```bash
npm test                 # regras e rotas (Vitest) — rápido, não precisa de banco
npx tsc --noEmit         # tipos do TypeScript
npm run lint             # padrões de código
npm run build            # build de produção
npm run test:e2e         # telas no computador e no celular 360 px (Playwright)
```

## Testes de tela (Playwright)

- Eles fazem o build e sobem o site sozinhos na porta 3100, com a lista de espera **na memória**
  (não usam o seu banco local nem o de testes).
- Na primeira vez, baixe o navegador do Playwright:
  ```bash
  npx playwright install chromium
  ```
  Se o download falhar (rede da empresa, por exemplo), use o Chrome instalado:
  ```bash
  PW_CHROME_CHANNEL=chrome npm run test:e2e                 # macOS e Linux
  $env:PW_CHROME_CHANNEL="chrome"; npm run test:e2e         # Windows (PowerShell)
  ```
- Se a porta 3100 estiver ocupada: `PORT_E2E=3200 npm run test:e2e`.

## O que os testes protegem (resumo)

| Teste | Protege |
|---|---|
| `lista-espera`, `rota-lista-espera` | validação, limite de envios, honeypot, e-mail repetido, funcionamento sem JavaScript |
| `migracoes` | RLS ligado, GRANT só para o servidor, nada para o navegador |
| `logs-sem-dados-pessoais` | nenhum e-mail, nome, IP ou objeto de erro inteiro nos logs |
| `recursos-gratuitos` | licenças de todos os pacotes; a página não carrega nada de outros domínios |
| `ambiente-de-testes` | faixa e "não indexar" com `AMBIENTE_DE_TESTES=sim`; produção sempre exige o banco |
| `prazos-incidente` | prazos da ANPD em caso de incidente |
| `tests/e2e/landing.spec.ts` | landing, experiências, formulário com e sem JavaScript, 360 px sem rolagem lateral |

## Conferência manual com o banco local

Com o banco local rodando (guia 03): envie uma inscrição pelo site e confira a linha no Studio.
Envie de novo com o mesmo e-mail: a tela deve dizer que deu certo e o banco **não** deve duplicar.
