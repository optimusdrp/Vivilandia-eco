# Modelos para incidentes de segurança · Vivilândia

Modelos do [plano de incidentes](./INCIDENTES.md). Copie, preencha o que está entre `[colchetes]`
e **apague o que não se aplica**. Nenhum texto sai sem aprovação da coordenação (Vivi) e do jurídico.

Regras de escrita para todos os textos externos:
- linguagem simples, frases curtas, sem termos técnicos ("chave secreta do banco", não "service role");
- falar com o **adulto** (responsável, escola), nunca com a criança;
- dizer o que se sabe, o que ainda não se sabe e quando haverá novidade;
- nunca incluir dados de outra pessoa, nem a lista de afetados.

---

## 1. Registro do incidente

> Guardar fora do repositório, em pasta privada, por no mínimo 5 anos (art. 10).
> Só categorias e números; nunca nomes, e-mails ou dados de crianças.

```text
REGISTRO DE INCIDENTE Nº [AAAA-NN]
Situação: [aberto | contido | comunicado | encerrado | alarme falso]

1. Ciência
   Data e hora em que a equipe soube: [DD/MM/AAAA HH:MM]
   Quem percebeu e como: [ex.: técnico, alerta do GitHub]
   Prazos (npm run incidente:prazos): ANPD e responsáveis até [ ]; declaração até [ ]; guardar até [ ]

2. O que aconteceu (circunstâncias)
   [fatos com data e hora; o que é confirmado e o que é suspeita]

3. Dados afetados
   Categorias: [ex.: nome e e-mail de responsáveis; apelido e faixa etária de crianças]
   Quantas pessoas: [nº] · das quais crianças: [nº]
   Tipo de violação: [leitura/cópia | alteração | perda | indisponibilidade]
   Há prova de acesso? [sim/não/em apuração]

4. Linha do tempo das ações
   [HH:MM] [quem] [o que fez]

5. Avaliação de risco (art. 5º)
   Afeta significativamente interesses e direitos? [sim/não, por quê]
   Fatores presentes: [ ] sensíveis [ ] crianças/adolescentes/idosos [ ] financeiros
                      [ ] autenticação [ ] sigilo [ ] larga escala
   Decisão: [COMUNICAR | NÃO COMUNICAR]   Decidido por: [ ]   Em: [data]
   Motivo: [ ]

6. Comunicações
   ANPD: [data, protocolo, quem enviou] · Complemento: [data]
   Responsáveis: [data, meio, nº de avisos] · Declaração à ANPD: [data]
   Escolas: [data, meio] · Aviso público: [onde, de quando até quando]

7. Causa e correção
   Causa principal: [ ]
   Correção: [item do backlog, teste que reproduz]
   O que muda no plano: [ ]
```

---

## 2. Roteiro para o comunicado à ANPD

O envio é feito pelo **formulário eletrônico oficial** indicado em gov.br/anpd, pelo encarregado
ou por representante com procuração. Antes de abrir o formulário, junte (art. 6º, § 2º):

- [ ] natureza e categoria dos dados afetados;
- [ ] número de titulares afetados, **separando crianças**, adolescentes e idosos;
- [ ] medidas técnicas e de segurança usadas para proteger os dados (ex.: RLS sem políticas, segredos só no servidor, verificação em duas etapas no backoffice);
- [ ] riscos ligados ao incidente e possíveis impactos para as pessoas;
- [ ] motivos da demora, se passou dos 3 dias úteis;
- [ ] medidas adotadas e a adotar para reverter ou diminuir os efeitos;
- [ ] data da ocorrência (quando souber) e data da ciência;
- [ ] dados do encarregado ou de quem representa a Vivilândia;
- [ ] identificação da Vivilândia (controladora) e, se for o caso, do operador (fornecedor envolvido);
- [ ] descrição do incidente e causa principal, se já conhecida;
- [ ] total de titulares tratados nas atividades afetadas (ex.: total de inscritos na lista).

Faltou algo? Envie o que tem e diga que complementará em até 20 dias úteis.

---

## 3. Aviso individual aos responsáveis (e-mail)

**Assunto:** Aviso importante sobre seus dados na Vivilândia

```text
Olá, [nome do responsável, só se o sistema já tiver o nome].

Estamos escrevendo para avisar sobre um problema de segurança que pode ter atingido dados seus
[e do perfil da criança que você cadastrou] na Vivilândia.

O que aconteceu
Em [data], descobrimos que [descrição simples, ex.: "uma chave de acesso ao nosso banco de dados
ficou exposta por algumas horas"]. [Não há sinal de que alguém tenha usado esse acesso. | Há sinais
de que alguém acessou os dados.]

Quais dados
[ex.: seu nome e seu e-mail.] [Não foram atingidos: senhas, dados de pagamento ou fotos.]

O que já fizemos
[ex.: trocamos a chave no mesmo dia, revisamos os acessos e reforçamos a proteção.]
Também comunicamos o caso à Autoridade Nacional de Proteção de Dados (ANPD). [se aplicável]

O que você pode fazer
- Desconfie de mensagens que peçam senha, Pix ou pagamento em nome da Vivilândia.
  Nós nunca pedimos senha por e-mail ou mensagem.
- [Se senha foi afetada: troque sua senha na Vivilândia e em outros sites onde usa a mesma.]

Dúvidas
Fale com a gente por [canal de privacidade, ver SITE.contatoPrivacidade em lib/site.ts].
Ficamos à disposição e pedimos desculpas pelo transtorno.

Prof.ª Dra. Vivi Pretz e equipe Vivilândia
Data da descoberta do problema: [DD/MM/AAAA]
```

---

## 4. Aviso às escolas

**Assunto:** Incidente de segurança na Vivilândia · informações para a coordenação

```text
Prezada coordenação da [escola],

Informamos que, em [data], identificamos [descrição simples] na Vivilândia, que pode ter atingido
[categorias, ex.: e-mails de professores convidados e nomes de turmas da sua escola].
Turmas na Vivilândia não têm alunos identificados [confirmar no caso concreto].

O que já fizemos: [medidas].
O que recomendamos: [ex.: orientar os professores a desconfiar de mensagens pedindo senha].

Se a escola precisar de informações para os próprios registros, fale com [contato do encarregado].
Enviaremos novidades até [data].

Prof.ª Dra. Vivi Pretz e equipe Vivilândia
```

---

## 5. Aviso público (site e Instagram)

Usar quando não for possível avisar cada pessoa. Manter no ar por **no mínimo 3 meses**, em lugar
visível (topo do site ou destaque fixado). Falar com pais e escolas.

```text
Aviso de segurança · [DD/MM/AAAA]

Em [data], identificamos [descrição simples] na Vivilândia, que pode ter atingido [categorias]
de [famílias/escolas] cadastradas [entre (data) e (data)].

Já fizemos: [medidas]. Comunicamos o caso à ANPD.
Para se proteger: desconfie de mensagens que peçam senha, Pix ou pagamento em nosso nome.
Dúvidas: [canal de privacidade].
```

---

## 6. Mensagem interna de acionamento

```text
INCIDENTE ABERTO · [AAAA-NN]
O que: [resumo sem dados pessoais e sem segredos]
Desde: [hora da ciência]
Coordena: [nome] · Técnico: [nome]
Próximo passo: [conter X]. Próxima atualização às [HH:MM].
Não comentar fora deste grupo até haver texto aprovado.
```
