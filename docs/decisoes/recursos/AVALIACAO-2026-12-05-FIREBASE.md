# Avaliação de recurso · Firebase (Firestore), 05/12/2026

Checklist de `docs/decisoes/RECURSOS-GRATUITOS.md` aplicado ao novo banco de dados.
Fontes: páginas de preços, cotas e planos do Firebase e do Google Cloud (consultadas em 05/12/2026).

```text
RECURSO: Firebase · Cloud Firestore (Google)   TIPO: serviço (banco de dados)
PLANO: Spark (grátis) só no projeto de testes; Blaze (pago pelo uso) na produção
A. Licença e uso comercial: serviço comercial; o SDK do servidor (firebase-admin) é Apache-2.0.
   Pacote limiter (dependência) sem campo de licença no package.json: MIT lida no arquivo LICENSE
   (registrada em LICENCAS_LIDAS_NO_ARQUIVO, lib/recursos/licencas.ts).
B. Terceiros e dados: dados de adultos da lista de espera (nome, e-mail, perfil, origem, consentimento).
   Dados de crianças só quando P04 estiver pronto, e só apelido e faixa etária.
   Região: southamerica-east1 (São Paulo), escolhida ao criar o banco (não muda depois).
   Termos: Firebase Data Processing and Security Terms / Cloud Data Processing Addendum (aceitar no console: RG39.1).
C. Plano grátis e saída: Spark tem cota diária (1 GiB, 50 mil leituras, 20 mil gravações) e sem backup agendado;
   backup, restauração e PITR exigem o Blaze. Saída: exportação gerenciada do Firestore para o Cloud Storage
   (gcloud firestore export) e leitura dos documentos pelo Admin SDK.
D. Qualidade: emulador oficial para testes locais; regras de segurança testáveis (@firebase/rules-unit-testing).
E. Registro: decisão em docs/decisoes/2026-12-05-FIREBASE.md.
RESULTADO: ✅ aprovado. Spark só para testes (site protegido, dados inventados); produção no Blaze, com
backup agendado, alerta de orçamento e conta de serviço com o mínimo de permissão.
```

Pacotes novos e licenças (conferidos pelo teste `tests/unit/recursos-gratuitos.test.ts`):
`firebase-admin` (Apache-2.0, produção) e, só nos testes, `firebase` e `@firebase/rules-unit-testing` (Apache-2.0).
O pacote `@supabase/supabase-js` saiu do projeto.
