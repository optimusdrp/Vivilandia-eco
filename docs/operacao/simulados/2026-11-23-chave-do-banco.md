# Simulado 1 · Chave do banco enviada dentro de um zip

> **Exercício simulado** (nada disto aconteceu). Aplica o [plano de incidentes](../INCIDENTES.md)
> ao sistema **como ele está hoje** (landing com lista de espera, entrega L01.6). Sem dados pessoais:
> números são ilustrativos.
> Data do exercício: 23/11/2026 · Participantes previstos: Vivi (coordenação), Rafael (técnico).

## Cenário

Segunda-feira, 23/11/2026, 10h. Ao montar um zip de entrega, o arquivo `.env.local` de produção
foi junto por engano e o zip foi enviado num grupo de mensagens com 6 pessoas às 9h. O arquivo
contém a `SUPABASE_SERVICE_ROLE_KEY`, que dá acesso total ao banco, sem passar pelo RLS.

## Aplicação do checklist

### Fase 0 · Primeira hora

| Hora | Quem | Ação |
|---|---|---|
| 10h00 | Rafael (quem viu) | Liga para a Vivi: "chave do banco foi no zip de hoje". Não reenvia o arquivo nem a chave. |
| 10h05 | Vivi | Abre o registro 2026-01 com ciência em 23/11/2026 10h00. |
| 10h05 | Rafael | `npm run incidente:prazos -- 2026-11-23` → ANPD e responsáveis até **26/11/2026 (quinta)**; declaração até **01/12/2026**; guardar o registro até **23/11/2031**. |
| 10h10 | Rafael | Salva print do envio no grupo (horário) e exporta os logs do Supabase desde 9h. |

### Fase 1 · Conter

| Hora | Quem | Ação |
|---|---|---|
| 10h15 | Rafael | Gera nova chave secreta no Supabase, troca `SUPABASE_SERVICE_ROLE_KEY` na Vercel (Produção e Preview), faz novo deploy e confere que a lista de espera grava. |
| 10h30 | Rafael | Revoga a chave antiga no Supabase. Janela de exposição: **9h00 a 10h30**. |
| 10h35 | Vivi | Pede no grupo para apagarem o zip (ajuda, mas não substitui a troca da chave). |

### Fase 2 · Avaliar

**Rafael** (fatos, sem lista de pessoas):

- Sistema: banco Supabase. Janela: 1h30.
- Dados ao alcance da chave hoje: tabela `lista_espera` · nome, e-mail, perfil, origem do link e
  consentimento de **[N] adultos** (ilustrativo: 312). **Nenhum dado de criança** existe no banco
  hoje. Sem senhas, sem pagamento.
- Prova de acesso: logs do Supabase mostram apenas as gravações normais do site na janela; nenhuma
  leitura em massa da tabela. Conclusão: **possibilidade** de acesso, **sem sinal** de uso.

**Vivi + jurídico** (art. 5º):

| Fator | Presente? |
|---|---|
| Dados sensíveis | não |
| Crianças, adolescentes ou idosos | não (só adultos na lista) |
| Financeiros | não |
| Autenticação | não |
| Sigilo | não |
| Larga escala | não (centenas de inscritos, 1h30, sem sinal de cópia) |

**Decisão:** NÃO COMUNICAR à ANPD nem individualmente, por não haver risco ou dano relevante:
nenhum fator do art. 5º e nenhum sinal de acesso. Motivo registrado no registro 2026-01.
**Aviso voluntário:** não enviar agora; enviar alerta de golpe se surgir qualquer sinal de uso dos
e-mails. Registro guardado até 23/11/2031.

### Fase 3 · Avisar

Nada obrigatório. Anotado no registro: "sem comunicação · motivo: art. 5º não atendido".

### Fase 4 · Corrigir e aprender

- Causa: zip montado à mão a partir da pasta do projeto, incluindo arquivos ignorados pelo Git.
- Correção proposta: montar o zip só a partir de `git ls-files` e conferir automaticamente que
  nenhum `.env*` nem segredo entra (item **Q12.2** no backlog).
- Mudança no plano: incluir "conferir o zip antes de enviar" na lista de verificação de entrega.

## Variante B · o mesmo erro depois do lançamento da v1

Mesmo cenário, mas com as contas da v1 no banco: e-mails dos responsáveis, **apelidos e faixa
etária de crianças**, e sessões.

- Fatores presentes: **crianças** e **autenticação** → pela regra da Vivilândia, **comunicar**.
- Até **26/11/2026**: Jurídico envia o comunicado preliminar à ANPD (roteiro do modelo 2), com o
  número de crianças separado. Comunicação envia o aviso individual (modelo 3) aos responsáveis.
- Rafael troca também o `SESSION_SECRET` (desconecta todo mundo) e força nova senha se houver sinal
  de leitura das credenciais.
- Até **01/12/2026**: declaração à ANPD de que os responsáveis foram avisados.
- Complemento à ANPD até 20 dias úteis depois do comunicado (se enviado em 26/11: **24/12/2026**).

## O que o exercício revelou (pendências)

1. Faltam os contatos reais e um substituto do técnico (seção 2 do plano).
2. Falta definir o encarregado de dados e um canal de privacidade próprio (hoje é DM no Instagram).
3. Falta a conferência automática do zip de entrega (Q12.2).
4. Falta saber, na prática, onde ver no Supabase as leituras feitas com cada chave (ensaiar no próximo simulado).
