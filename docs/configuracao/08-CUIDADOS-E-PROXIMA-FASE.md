# 8. Cuidados e próxima fase

## Nunca, em nenhum ambiente

- Usar dados reais em teste: nada de e-mails de pessoas reais, lista de inscritos real ou **qualquer dado de criança**.
- Colocar segredo em zip, print, mensagem, log ou conversa com IA; nem usar o prefixo `NEXT_PUBLIC_` em segredo.
- Configurar `LEADS_STORE` ou `FIRESTORE_EMULATOR_HOST` na Vercel.
- Ligar o acesso do navegador ao Firestore (configuração web do Firebase, `NEXT_PUBLIC_FIREBASE_...`) ou abrir as regras de `firestore.rules`.
- Divulgar o endereço `.vercel.app` de testes (Instagram, grupos, e-mail para famílias ou escolas).
- Tirar a proteção de login da Vercel enquanto o site for de testes.
- Adicionar script, fonte ou "analytics grátis" de outro site (a política de segurança da página bloqueia e o teste falha).

## Fase de testes (agora)

| Item | Situação |
|---|---|
| Computador | modo memória ou banco local (emulador do Firestore) |
| Vercel | Hobby (grátis), **protegido por login**, `AMBIENTE_DE_TESTES=sim` |
| Banco na nuvem | Firebase `vivilandia-testes` no plano Spark (grátis), só dados inventados |
| Quem acessa | equipe técnica e Vivi |

## Antes de abrir ao público ou coletar inscrições reais

Estes itens do backlog são obrigatórios (versão v1):
- [ ] **RG01**: Vercel no plano **Pro** (uso comercial).
- [ ] **RG02**: Firebase de produção num projeto **novo** (ex.: `vivilandia-producao`), no plano **Blaze**, com o
  Firestore em `southamerica-east1` (São Paulo), backup agendado diário com restauração testada (Q04) e
  **alerta de orçamento** no Google Cloud Billing. Atenção: o alerta avisa, mas **não corta** o gasto sozinho;
  quem recebe o alerta precisa agir. O `vivilandia-testes` nunca vira produção: os dados de teste ficam nele.
- [ ] Conta de serviço própria da produção só com o papel **Usuário do Cloud Datastore** (`roles/datastore.user`),
  em vez da conta padrão do SDK Admin, que tem permissões demais.
- [ ] **RG39.1**: termos de tratamento de dados (DPA) da Vercel e do Google Cloud/Firebase aceitos, e região dos serviços conferida.
- [ ] **RG39.2**: conferido o plano da conta Vercel do site atual (vivilandia.vercel.app).
- [ ] **Q12.1**: pessoas e contatos do plano de incidentes preenchidos.
- [ ] Tirar `AMBIENTE_DE_TESTES` das variáveis de produção, conferir que a faixa sumiu e que o site pode ser indexado.
- [ ] Domínio próprio configurado na Vercel.
- [ ] Política de privacidade revisada pela Vivi e pelo jurídico.
