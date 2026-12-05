# Plano de resposta a incidentes de segurança · Vivilândia

> Item Q12 do backlog. Use este roteiro **assim que alguém desconfiar** de vazamento, invasão,
> acesso indevido, perda de dados ou sistema fora do ar por ataque. Na dúvida, abra o incidente:
> fechar como "alarme falso" custa 15 minutos; atrasar um aviso obrigatório custa muito mais.

Base legal: LGPD art. 48 e o Regulamento de Comunicação de Incidente de Segurança da ANPD
(Resolução CD/ANPD nº 15/2024). Este guia não substitui o jurídico: ele organiza as primeiras horas
para que a decisão do jurídico saia rápido e com os fatos certos.

---

## 1. Os prazos (o relógio começa quando a equipe **sabe** que dados pessoais foram afetados)

| O quê | Prazo | Regra |
|---|---|---|
| Comunicar a ANPD (se houver risco ou dano relevante) | **3 dias úteis** | art. 6º |
| Avisar os responsáveis afetados (mesma condição) | **3 dias úteis** | art. 9º |
| Complementar o comunicado à ANPD | 20 dias úteis depois do comunicado | art. 6º, § 3º |
| Declarar à ANPD que os responsáveis foram avisados | 3 dias úteis depois do fim do prazo acima | art. 9º, § 4º |
| Aviso público (quando não der para avisar um a um) | no ar por **no mínimo 3 meses** | art. 9º, § 3º |
| Guardar o registro do incidente (mesmo sem comunicação) | **no mínimo 5 anos** | art. 10 |

Calcule as datas exatas no terminal (só datas entram e saem, nenhum dado pessoal):

```bash
npm run incidente:prazos -- 2026-11-23              # dia da ciência
npm run incidente:prazos -- 2026-11-23 2026-11-26   # + dia em que a ANPD foi avisada
```

A calculadora é conservadora: Carnaval, Corpus Christi e feriados locais contam como dias úteis, e
o prazo em dobro de "agente de pequeno porte" **não** é aplicado (tratar dados de crianças costuma
tirar a empresa desse regime; só o jurídico pode dizer o contrário).

---

## 2. Quem faz o quê

| Papel | Quem | Faz |
|---|---|---|
| **Coordenação** (decide e assina) | Prof.ª Dra. Vivi Pretz (controladora dos dados) | Abre o incidente, decide avisar ou não, aprova todo texto que sai |
| **Técnico** | Rafael Goldberg · Optimus DRP (substituto: *a definir*) | Contém, investiga, guarda evidências, corrige e prova a correção |
| **Jurídico e encarregado de dados** | *a definir antes do lançamento* (até lá: Vivi, com apoio de advogado) | Avalia o risco, revisa os textos, envia o comunicado à ANPD |
| **Comunicação** | Equipe da Vivi | Envia os avisos aprovados, responde famílias e escolas com o texto aprovado |
| **Registro** | Quem coordena (pode delegar) | Mantém o registro do incidente atualizado do começo ao fim |

Regra de ouro: **uma pessoa coordena**, as outras executam. Ninguém fala publicamente sobre o
incidente (Instagram, grupos, imprensa) sem o texto aprovado pela coordenação.

### Contatos (preencher e manter atualizado; guardar também fora do computador)

| Quem | Como acionar |
|---|---|
| Vivi Pretz | *telefone e e-mail a preencher* |
| Rafael Goldberg · Optimus DRP | *telefone e e-mail a preencher* |
| Advogado / encarregado | *a definir* |
| Vercel (hospedagem) | suporte pelo painel da Vercel (vercel.com/help) |
| Firebase / Google Cloud (banco de dados) | suporte pelo console do Google Cloud (Suporte) ou console do Firebase |
| Provedor de e-mail, de pagamento, Google (IA) | *preencher quando contratados* |
| ANPD | formulário eletrônico de Comunicação de Incidente de Segurança indicado em gov.br/anpd |
| CERT.br (para notificar ataque vindo de fora) | cert.br, seção de notificação de incidentes |
| Polícia (crime: extorsão, invasão) | delegacia de crimes cibernéticos do estado; decisão da coordenação com o jurídico |

---

## 3. Checklist

### Fase 0 · Primeira hora: abrir o incidente

- [ ] **Quem viu** avisa a coordenação e o técnico por telefone ou mensagem **sem colar dados pessoais, senhas ou chaves** na mensagem (escreva "chave do banco exposta", não a chave).
- [ ] **Coordenação** abre o registro a partir do modelo em [INCIDENTES-MODELOS.md](./INCIDENTES-MODELOS.md#1-registro-do-incidente), com data e hora da ciência.
- [ ] **Coordenação** roda `npm run incidente:prazos -- <data da ciência>` (ou pede ao técnico) e anota as datas no registro.
- [ ] **Técnico** salva evidências **antes** de mudar qualquer coisa: prints com data e hora, logs da Vercel e do Google Cloud (Firestore) do período, link do que vazou. Nada de apagar repositório, conta ou mensagem "para esconder".
- [ ] Ninguém envia dados do incidente para ferramentas de IA, nem coloca dados pessoais em chats abertos.

### Fase 1 · Conter (horas): parar o estrago

Faça o que se aplica; anote no registro **o que foi feito, por quem e a que horas**.

- [ ] **Chave ou segredo vazado** (FIREBASE_PRIVATE_KEY da conta de serviço, SESSION_SECRET, BACKOFFICE_ADMIN_TOKEN, chaves de IA, e-mail ou pagamento) · **técnico**:
  1. gerar uma chave nova no painel do serviço;
  2. trocar a variável na Vercel (Produção **e** Preview) e fazer novo deploy (a Vercel só lê a variável nova num deploy novo);
  3. revogar a chave antiga no serviço;
  4. se o vazamento foi no Git: tratar a chave como pública para sempre (apagar o commit não basta).
  Trocar o SESSION_SECRET desconecta todo mundo: é esperado.
- [ ] **Conta de administradora comprometida** · técnico + coordenação: trocar a senha, zerar a verificação em duas etapas, derrubar as sessões, conferir o registro de ações do backoffice para ver o que a conta fez.
- [ ] **Versão do site com defeito de segurança** · técnico: voltar para a versão anterior pela Vercel (rollback), depois corrigir com calma.
- [ ] **Banco exposto ou acesso estranho** · técnico: conferir no console do Firebase que as regras publicadas do Firestore são as de `firestore.rules` (tudo fechado; o teste `tests/unit/firestore-regras.test.ts` descreve o esperado) e quais contas de serviço têm chaves ativas (Google Cloud → IAM → Contas de serviço), bloquear o acesso suspeito, considerar pausar a função afetada.
- [ ] **Problema num fornecedor** (Vercel, Firebase/Google Cloud, e-mail, pagamento) · técnico: abrir chamado com o fornecedor e pedir, por escrito, o que foi afetado e desde quando.
- [ ] **Extorsão ("pague ou publicamos")** · coordenação + jurídico: não responder nem pagar sem o jurídico; guardar a mensagem como evidência.

### Fase 2 · Avaliar (até o fim do dia seguinte): o que foi afetado e qual o risco

**Técnico** responde no registro, só com números e categorias (nunca a lista de pessoas):

- [ ] Que sistema, desde quando, até quando?
- [ ] Que **categorias** de dados (ver o mapa abaixo) e de quantas pessoas? Quantas são **crianças**?
- [ ] Foi lido, copiado, alterado, apagado ou só ficou indisponível? Há prova de acesso ou só a possibilidade?
- [ ] A causa principal já é conhecida?

**Coordenação + jurídico** decidem se há **risco ou dano relevante** (art. 5º do Regulamento): o
incidente pode afetar significativamente interesses e direitos das pessoas **e** envolve pelo menos um
destes: dados sensíveis; **dados de crianças**, adolescentes ou idosos; dados financeiros; dados de
autenticação (senhas, códigos); dados protegidos por sigilo; ou dados em larga escala.

- [ ] **Regra da Vivilândia:** se houver **qualquer dado de criança** ou **dado de acesso** (senha, código, sessão) com chance real de ter sido lido, **trate como relevante** e comunique, salvo parecer escrito do jurídico em contrário.
- [ ] Decisão escrita no registro: **comunicar** ou **não comunicar**, com o motivo (o motivo de não comunicar também precisa ficar registrado — art. 10).

#### Mapa dos dados pessoais (atualizar a cada nova função)

| Onde | Dados | Quem | Hoje? |
|---|---|---|---|
| Firestore · coleção `lista_espera` | nome, e-mail, perfil (família/escola/professor), origem do link, data e versão do consentimento | adultos | **sim** |
| Memória do servidor (limite de envios) | resumo (hash) do IP, apagado em minutos | visitantes | sim, sem guardar |
| Logs da Vercel | nenhum dado pessoal (garantido por `tests/unit/logs-sem-dados-pessoais.test.ts`) | — | sim |
| Contas das famílias e das crianças | e-mail e senha do responsável; **apelido e faixa etária da criança** | adultos e **crianças** | v1 |
| Escolas e professores | CNPJ, nome da escola, e-mail de quem convida e é convidado | adultos | v2 |
| Backoffice | e-mail das administradoras, segredo da verificação em duas etapas, registro de ações | equipe | v1 |
| Pagamentos | ficam no provedor; aqui só a situação da assinatura | adultos | v1 |

### Fase 3 · Avisar (até o prazo de 3 dias úteis)

Se a decisão foi **comunicar**:

- [ ] **Jurídico/encarregado** envia o comunicado à ANPD pelo formulário oficial, com o que estiver confirmado (use o roteiro em [INCIDENTES-MODELOS.md](./INCIDENTES-MODELOS.md#2-roteiro-para-o-comunicado-à-anpd)). Faltou informação? Envie assim mesmo, diga o que falta e complemente em até 20 dias úteis.
- [ ] **Comunicação** envia aos **responsáveis afetados** o aviso individual por e-mail (modelo 3), em linguagem simples, aprovado pela coordenação. **O aviso fala com o adulto, nunca com a criança.**
- [ ] **Comunicação** avisa as **escolas** afetadas (modelo 4), se houver turmas ou professores envolvidos.
- [ ] Não deu para avisar um a um? **Comunicação** publica o aviso público (modelo 5) no site e no Instagram e mantém no ar por pelo menos 3 meses.
- [ ] **Jurídico/encarregado** junta à ANPD a declaração de que os responsáveis foram avisados, com os meios usados, no prazo.
- [ ] **Coordenação** anota no registro a data, o meio e o texto de cada comunicação.

Se a decisão foi **não comunicar**: o registro com o motivo é obrigatório e fica guardado 5 anos.
Mesmo assim, avalie um aviso voluntário quando ajudar as pessoas a se proteger (ex.: alerta de golpe).

### Fase 4 · Corrigir e aprender (até 10 dias úteis depois de contido)

- [ ] **Técnico** corrige a **causa** (não só o sintoma) e escreve um teste que falha com o defeito e passa com a correção.
- [ ] **Técnico** cria o item no backlog com a correção e o teste, ligado ao incidente.
- [ ] **Coordenação + técnico** fazem uma conversa sem culpados: o que aconteceu, o que funcionou, o que mudar neste guia.
- [ ] **Coordenação** fecha o registro e guarda (ver seção 4).

---

## 4. Onde fica o registro

- O **registro real** de cada incidente fica **fora do repositório**, numa pasta privada da Vivilândia
  com acesso só da coordenação, do técnico e do jurídico, por **no mínimo 5 anos**.
- O repositório guarda **só** este roteiro, os modelos e **simulados** (sem dados pessoais).
- No registro vão categorias e números ("312 e-mails de responsáveis"), nunca a lista de pessoas.

## 5. Regras que valem o tempo todo

1. Nunca colar senha, chave, e-mail, nome ou dado de criança em mensagem, chamado, log ou ferramenta de IA.
2. Logs da aplicação não guardam dado pessoal (o teste `logs-sem-dados-pessoais` barra quem tentar).
3. Os textos para fora dizem o que aconteceu, o que já foi feito e o que a pessoa pode fazer. Sem minimizar e sem prometer o que não se sabe.
4. Não apagar evidências, mesmo depois de corrigir.

## 6. Treino

- Um **simulado** a cada 6 meses e antes de lançar cada versão (v1, v2...). O primeiro está em
  [simulados/2026-11-23-chave-do-banco.md](./simulados/2026-11-23-chave-do-banco.md).
- Depois de cada simulado ou incidente real, atualizar contatos, mapa de dados e este checklist.
