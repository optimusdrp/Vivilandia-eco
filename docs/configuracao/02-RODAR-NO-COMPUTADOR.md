# 2. Rodar no computador (modo rápido, sem banco)

Neste modo a lista de espera fica **na memória** do servidor: funciona igual para quem usa a tela,
mas tudo some quando o servidor reinicia. É o jeito mais rápido de ver o projeto.

## Passo a passo

1. **Descompacte** o zip numa pasta sem espaços no caminho (ex.: `~/projetos/vivilandia`).
2. **Abra o terminal** nessa pasta.
3. **Instale as dependências** (só na primeira vez e quando o `package.json` mudar):
   ```bash
   npm install
   ```
4. **Crie o seu arquivo de ambiente** a partir do modelo:
   ```bash
   cp .env.example .env.local                   # macOS e Linux
   Copy-Item .env.example .env.local            # Windows (PowerShell)
   ```
   Deixe tudo em branco por enquanto: sem Supabase, o projeto usa a memória.
5. **Rode:**
   ```bash
   npm run dev
   ```
6. Abra **http://localhost:3000** no navegador.

## O que conferir

- A página inicial abre, com as experiências (jogo, horta, receita, quiz e calendário).
- Em "Garanta seu acesso", envie com um **e-mail de teste** (ex.: `teste1@exemplo.invalid`).
  Use sempre domínios `.invalid` ou `exemplo.com` em testes, nunca e-mails de pessoas reais.
- Para ver a faixa de ambiente de testes, coloque `AMBIENTE_DE_TESTES=sim` no `.env.local`
  e reinicie o `npm run dev`.

## Para parar

`Ctrl + C` no terminal.

## Próximo passo

Para gravar de verdade num banco no seu computador, siga o [guia 03](./03-BANCO-LOCAL.md).
