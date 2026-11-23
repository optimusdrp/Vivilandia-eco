# Política para adotar recursos gratuitos · Vivilândia

> Item RG39 do backlog. Vale para **qualquer coisa de fora** que entre na Vivilândia, paga ou gratuita:
> biblioteca (npm), serviço (hospedagem, banco, e-mail, IA, pagamento), imagem, ilustração, ícone,
> som, música, voz, vídeo, fonte, conjunto de dados ou modelo de IA.
>
> **Gratuito não quer dizer livre para uso comercial, nem seguro para dados de crianças.**
> A Vivilândia é um produto comercial (assinaturas, loja e escolas). Isso vale também para a parte
> gratuita da plataforma e para a landing.

## Regras que não se discutem

1. **Nenhum dado de criança vai para terceiros.** Nem apelido, nem faixa etária, nem voz, nem desenho,
   nem uso. Se um recurso precisa disso para funcionar, ele não entra.
2. **O navegador não fala com outros domínios.** Nada de script, fonte, pixel, vídeo incorporado ou
   imagem carregados de fora (a CSP só libera o próprio site, e um teste confere). Fontes e imagens
   são servidas pelo nosso site.
3. **Licença "não comercial" (NC), "sem derivados" (ND), "só uso pessoal" ou GPL/AGPL no código: não entra.**
4. **Plano gratuito que proíbe uso comercial não vai para produção.** Pode servir para testes.
5. **IA gratuita que usa o que enviamos para treinar ou melhorar o produto dela: nunca com dado pessoal.**
6. **Ninguém adota nada "por enquanto" sem registrar.** Tudo que entra fica no inventário (RG38),
   e o que exige crédito vai para a página de créditos (RG40).

## Quem faz cada etapa

| Etapa | Quem |
|---|---|
| **Propor** o recurso e preencher a ficha | Quem precisa dele: Rafael (código e serviços), equipe da Vivi (imagens, sons, músicas, vídeos) |
| **Conferir** licença, privacidade e limites | Rafael (técnico) |
| **Aprovar** | Vivi: tudo que aparece para famílias, escolas ou crianças, e todo custo. Jurídico: licença com dúvida, termos de serviço que tratam dados pessoais |
| **Registrar** no inventário e nos créditos | Quem propôs, antes do primeiro uso |
| **Revisar** a cada 6 meses (planos e licenças mudam) | Rafael, com o inventário |

## Checklist (preencha uma ficha por recurso)

Copie o modelo da seção "Ficha" abaixo. Cada pergunta tem a resposta que **libera** (✅), que
**exige cuidado** (⚠️) e que **barra** (⛔).

### A. Licença

- [ ] **De onde veio?** Página oficial do autor ou do pacote (não um site que "republica"). Guardar o link e a data da consulta.
- [ ] **Permite uso comercial?** ✅ sim · ⛔ não, "pessoal", "educacional não comercial", NC
- [ ] **Exige crédito (atribuição)?** ✅ não · ⚠️ sim → texto do crédito vai para a página de créditos (RG40)
- [ ] **Exige compartilhar igual (SA, GPL, LGPL, MPL)?** ✅ não · ⚠️ LGPL/MPL só sem modificar e como biblioteca separada · ⚠️ CC BY-SA só em conteúdo isolado (ex.: um conjunto de pictogramas), sem misturar com a nossa arte, e com aprovação da Vivi · ⛔ GPL/AGPL no código
- [ ] **Permite adaptar (cortar, colorir, traduzir, narrar)?** ✅ sim · ⛔ ND / "sem derivados" quando vamos adaptar
- [ ] **Tem restrição de uso com crianças, em educação ou em produto pago?** ⛔ se tiver
- [ ] **Pessoas reais aparecem (rosto, voz)?** ⚠️ exige autorização de imagem/voz, e de criança só com autorização escrita dos responsáveis (regra do projeto)
- [ ] **Foi gerado por IA?** ⚠️ conferir os termos da ferramenta para uso comercial e marcar na ficha

### B. Privacidade e terceiros

- [ ] **Carrega algo de outro domínio no navegador** (script, fonte, imagem, iframe)? ✅ não · ⛔ sim (hospedar o arquivo no nosso site ou não usar)
- [ ] **Envia dados para fora?** Quais, para quem, de que país? ✅ nada · ⚠️ dados de adultos, com termo de tratamento (DPA) e entrada no mapa de dados do [plano de incidentes](../operacao/INCIDENTES.md) · ⛔ qualquer dado de criança
- [ ] **Usa cookies ou rastreia visitantes** (inclusive "analytics grátis")? ⛔ sim
- [ ] **Usa o que enviamos para treinar ou melhorar o serviço dele?** ⛔ sim, se houver qualquer dado pessoal
- [ ] **Aparece na área da criança?** ⚠️ então também não pode ter anúncio, compra, link externo nem mecânica que vicia

### C. Plano gratuito e saída

- [ ] **O plano grátis permite uso comercial?** ✅ sim · ⛔ não (só para testes)
- [ ] **Quais os limites** (uso, armazenamento, envios por dia, usuários)? O que acontece ao passar: cobra, bloqueia, pausa ou apaga?
- [ ] **Tem cópia de segurança e garantia de disponibilidade?** Se não, o que fazemos?
- [ ] **Quanto custa o primeiro plano pago** e quando vamos precisar dele? (anotar com a data da consulta)
- [ ] **Como sair:** dá para exportar os dados? Existe alternativa? Quanto trabalho para trocar?

### D. Qualidade

- [ ] Está sendo mantido (atualização recente, sem alertas de segurança abertos)?
- [ ] Peso: não estoura a meta de carregamento da landing (LCP abaixo de 2,5 s em 4G)?
- [ ] Acessível (teclado, leitor de tela, contraste) e em português, quando aparece para o público?

### E. Decisão e registro

- [ ] Decisão: **aprovado**, **aprovado com condição** (escrever a condição) ou **reprovado**, com nome de quem aprovou e data.
- [ ] Inventário atualizado (RG38) e crédito escrito, se exigido (RG40).
- [ ] Pacote npm com licença de condição: registrar o motivo em `CONDICOES_ACEITAS` (`lib/recursos/licencas.ts`); sem isso o teste falha.
- [ ] Se algo **não foi conferido**, escrever na ficha o que falta e não marcar como aprovado.

## O que o código confere sozinho

`tests/unit/recursos-gratuitos.test.ts` roda com `npm test` e falha quando:
- um pacote instalado tem licença proibida (GPL, AGPL, NC, ND, "source available", sem licença) ou que ninguém conferiu;
- um pacote tem licença com condição (fonte OFL, CC BY, MPL, LGPL) e não há motivo registrado em `CONDICOES_ACEITAS`;
- a CSP passa a liberar qualquer domínio de fora (script, fonte, imagem, conexão).

O resto (imagens, sons, serviços, termos de uso, limites de planos) depende do checklist acima.

## Ficha (modelo)

```text
RECURSO: [nome]                         TIPO: [biblioteca | serviço | imagem | som | fonte | dados | IA]
Onde vamos usar: [tela/função]          Aparece para crianças? [sim/não]
Proposto por: [ ]   Conferido por: [ ]   Aprovado por: [ ]   Data: [ ]

A. Licença: [nome e link]  · consultada em [data]
   Comercial: [ ]  Crédito: [ ]  Compartilhar igual: [ ]  Adaptar: [ ]
B. Terceiros: carrega de fora? [ ]  envia dados? [quais/para onde]  cookies/treino? [ ]
C. Plano grátis: comercial? [ ]  limites: [ ]  ao passar: [ ]  backup: [ ]  custo pago: [ ]
   Como sair: [ ]
D. Qualidade: [ ]
DECISÃO: [aprovado | aprovado com condição: ... | reprovado]
Não conferido: [o que falta]
Crédito (se exigido): "[texto]"
```

Exemplo aplicado ao que o projeto usa hoje: [recursos/AVALIACAO-2026-11-23.md](./recursos/AVALIACAO-2026-11-23.md).
