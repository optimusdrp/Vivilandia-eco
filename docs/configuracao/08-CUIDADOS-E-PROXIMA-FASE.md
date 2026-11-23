# 8. Cuidados e próxima fase

## Nunca, em nenhum ambiente

- Usar dados reais em teste: nada de e-mails de pessoas reais, lista de inscritos real ou **qualquer dado de criança**.
- Colocar segredo em zip, print, mensagem, log ou conversa com IA; nem usar o prefixo `NEXT_PUBLIC_` em segredo.
- Configurar `LEADS_STORE` na Vercel.
- Divulgar o endereço `.vercel.app` de testes (Instagram, grupos, e-mail para famílias ou escolas).
- Tirar a proteção de login da Vercel enquanto o site for de testes.
- Adicionar script, fonte ou "analytics grátis" de outro site (a política de segurança da página bloqueia e o teste falha).

## Fase de testes (agora)

| Item | Situação |
|---|---|
| Computador | modo memória ou banco local (Supabase CLI) |
| Vercel | Hobby (grátis), **protegido por login**, `AMBIENTE_DE_TESTES=sim` |
| Banco na nuvem | Supabase Free `vivilandia-testes`, só dados inventados |
| Quem acessa | equipe técnica e Vivi |

## Antes de abrir ao público ou coletar inscrições reais

Estes itens do backlog são obrigatórios (versão v1):
- [ ] **RG01**: Vercel no plano **Pro** (uso comercial).
- [ ] **RG02**: Supabase em plano **pago**, num projeto **novo** de produção (sem pausa, com backup).
  O `vivilandia-testes` nunca vira produção: os dados de teste ficam nele.
- [ ] **RG39.1**: termos de tratamento de dados (DPA) e região dos serviços conferidos.
- [ ] **RG39.2**: conferido o plano da conta Vercel do site atual (vivilandia.vercel.app).
- [ ] **Q12.1**: pessoas e contatos do plano de incidentes preenchidos.
- [ ] Tirar `AMBIENTE_DE_TESTES` das variáveis de produção, conferir que a faixa sumiu e que o site pode ser indexado.
- [ ] Domínio próprio configurado na Vercel.
- [ ] Política de privacidade revisada pela Vivi e pelo jurídico.
