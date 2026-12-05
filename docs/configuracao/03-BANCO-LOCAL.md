# 3. Banco de dados local (emulador do Firestore)

O banco da Vivilândia é o **Firestore**, do Firebase (Google). No computador usamos o **emulador
oficial do Firestore**: o mesmo banco, rodando na sua máquina, com as mesmas regras de acesso
(`firestore.rules`). Sem custo, sem conta e sem internet depois da primeira vez.

O projeto local se chama `demo-vivilandia`. Projetos que começam com `demo-` **nunca falam com a
nuvem**: mesmo que alguém tenha feito login no Firebase, nada sai da sua máquina.

## Primeira vez

1. **Confira o Java** (o emulador é um programa Java): `java -version` precisa mostrar 11 ou mais
   novo. Se não tiver, instale o Java 21 (Temurin, em adoptium.net), que é gratuito.
2. **Ligue o banco local** (na raiz do projeto, num terminal só para ele):
   ```bash
   npm run db:iniciar
   ```
   A primeira vez baixa o emulador (uns 60 MB). No fim aparecem os endereços:
   - Firestore: `127.0.0.1:8080`
   - Painel (Emulator UI): http://127.0.0.1:4000
3. **Configure o `.env.local`:**
   ```bash
   FIREBASE_PROJECT_ID=demo-vivilandia
   FIRESTORE_EMULATOR_HOST=127.0.0.1:8080
   ```
   Deixe `FIREBASE_CLIENT_EMAIL` e `FIREBASE_PRIVATE_KEY` em branco (o emulador não usa chave).
   Confira que **não** há `LEADS_STORE=memoria` ativo (se houver, ele força a memória).
4. **Rode o projeto** em outro terminal: `npm run dev` e envie uma inscrição de teste em http://localhost:3000.
5. **Confira no painel** (http://127.0.0.1:4000) → *Firestore* → coleção `lista_espera`: o documento de teste aparece.
   O nome do documento é um código (o "hash" do e-mail), de propósito: o e-mail não aparece no endereço do documento.

## No dia a dia

| Comando | O que faz |
|---|---|
| `npm run db:iniciar` | liga o banco local; os dados da última vez voltam (ficam em `.firebase/dados-locais`, fora do Git) |
| `Ctrl+C` no terminal do banco | desliga e salva os dados de teste |
| `npm run db:resetar` | **apaga os dados locais salvos** (com o banco desligado) |
| `npm run db:regras` | liga um emulador temporário, roda os testes de integração (regras e gravação) e desliga |

## Regras

- O banco local é só para **dados de teste inventados**. Nada de lista real de inscritos,
  nada de dado de criança, nem "só para testar".
- **O navegador nunca acessa o banco.** As regras (`firestore.rules`) negam tudo; só o servidor,
  com o Admin SDK, lê e grava. Coleção nova não muda as regras: continua fechada. O teste
  `tests/unit/firestore-regras.test.ts` confere o arquivo, e `npm run db:regras` confere no emulador.
- Índices novos (para consultas com mais de um filtro) entram em `firestore.indexes.json`.
- Não existem "migrações" como no SQL: o formato de cada documento é definido no código do servidor
  (`lib/server`), e uma mudança de formato precisa funcionar com os documentos antigos.

## Se não ligar

Veja o [guia 07](./07-PROBLEMAS-COMUNS.md#npm-run-dbiniciar-dá-erro).
