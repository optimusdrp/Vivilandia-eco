/**
 * Q12 · O plano de incidentes parte de uma premissa: os logs da Vercel NÃO têm dado pessoal
 * (nenhum e-mail, nome, apelido, IP, senha, código, token ou dado de criança).
 * Assim, um vazamento de logs não vira incidente com dados pessoais, e os logs podem ser
 * compartilhados com o suporte da Vercel/Firebase durante uma investigação.
 *
 * Este teste varre app/, lib/ e components/ e falha se alguma chamada console.* receber:
 *  - uma variável com nome de dado pessoal (email, nome, apelido, ip, senha, token...);
 *  - um objeto inteiro (ex.: console.error(e)), que pode carregar dados do pedido ou do banco
 *    (o erro do Postgres para e-mail duplicado traz o e-mail no campo "details").
 * Texto fixo dentro de aspas pode citar essas palavras ("falha ao enviar e-mail" é permitido).
 */
import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const RAIZ = join(__dirname, "..", "..");
const PASTAS = ["app", "lib", "components", "scripts"];

/** Nomes que indicam dado pessoal ou segredo. Comparados como identificadores inteiros. */
const PROIBIDOS = /\b(e?mails?|nomes?|apelidos?|ip|ips|senhas?|password|codigos?|code|tokens?|segredos?|secret|crianc[ae]s?|body|corpo|dados|inscric(ao|oes)|req|request|headers|cookies?|cpf|cnpj|telefones?|usuario|user)\b/i;
/** Objetos de erro passados inteiros. */
const OBJETO_INTEIRO = /^\s*(e|err|erro|error|ex|exc|exception|resultado|resposta|res)\s*$/i;

/** Devolve o texto dos argumentos de cada console.xxx(...) do código, casando os parênteses. */
export function chamadasDeLog(codigo: string): string[] {
  const achadas: string[] = [];
  const re = /console\.(log|info|warn|error|debug|trace|dir|table)\s*\(/g;
  for (let m = re.exec(codigo); m; m = re.exec(codigo)) {
    let nivel = 1;
    let i = re.lastIndex;
    while (i < codigo.length && nivel > 0) {
      const c = codigo[i];
      if (c === "(") nivel++;
      else if (c === ")") nivel--;
      i++;
    }
    achadas.push(codigo.slice(re.lastIndex, i - 1));
  }
  return achadas;
}

/** Tira o texto fixo das aspas, mas mantém o que está dentro de ${...} nos templates. */
function semTextoFixo(args: string): string {
  return args
    .replace(/'(?:\\.|[^'\\])*'/g, "''")
    .replace(/"(?:\\.|[^"\\])*"/g, '""')
    .replace(/`(?:\\.|[^`\\])*`/g, (tpl) => {
      const expressoes = [...tpl.matchAll(/\$\{([^}]*)\}/g)].map((x) => x[1]);
      return "`" + expressoes.join(" ") + "`";
    });
}

/** Problema encontrado numa chamada de log, ou null se ela é segura. */
export function problemaNoLog(args: string): string | null {
  const codigo = semTextoFixo(args);
  const nome = PROIBIDOS.exec(codigo);
  if (nome) return `usa "${nome[0]}"`;
  for (const arg of codigo.split(",")) if (OBJETO_INTEIRO.test(arg)) return `passa o objeto inteiro "${arg.trim()}"`;
  return null;
}

function arquivosDeCodigo(pasta: string): string[] {
  let lista: string[] = [];
  let itens: string[] = [];
  try {
    itens = readdirSync(pasta);
  } catch {
    return lista; // a pasta pode não existir
  }
  for (const nome of itens) {
    const caminho = join(pasta, nome);
    if (statSync(caminho).isDirectory()) lista = lista.concat(arquivosDeCodigo(caminho));
    else if (/\.(ts|tsx|mts)$/.test(nome)) lista.push(caminho);
  }
  return lista;
}

describe("logs sem dados pessoais (premissa do plano de incidentes)", () => {
  it("o verificador pega os casos perigosos", () => {
    expect(problemaNoLog("email")).toMatch(/email/);
    expect(problemaNoLog("`falhou para ${dados.nome}`")).not.toBeNull();
    expect(problemaNoLog('"rota:", req.headers')).not.toBeNull();
    expect(problemaNoLog('"erro", e')).toMatch(/objeto inteiro/);
    expect(problemaNoLog("err")).toMatch(/objeto inteiro/);
    expect(problemaNoLog("`ip ${ip}`")).not.toBeNull();
    expect(problemaNoLog("crianca.apelido")).not.toBeNull();
  });

  it("o verificador deixa passar texto fixo e mensagens próprias", () => {
    expect(problemaNoLog('"lista-de-espera: falha ao gravar"')).toBeNull();
    expect(problemaNoLog('"falha ao enviar e-mail de confirmação"')).toBeNull();
    expect(problemaNoLog("`lista-de-espera: ${e.message}`")).toBeNull();
    expect(problemaNoLog("`Comunicar a ANPD até: ${formatarData(p.comunicarAnpd)}`")).toBeNull();
  });

  it("acha as chamadas mesmo com parênteses dentro e várias linhas", () => {
    const codigo = 'x(); console.error(\n  f(a), "b"\n);\nconsole.log(`ok`)';
    expect(chamadasDeLog(codigo)).toEqual(['\n  f(a), "b"\n', "`ok`"]);
  });

  it("nenhum console.* do código registra dado pessoal ou objeto inteiro", () => {
    const problemas: string[] = [];
    for (const pasta of PASTAS) {
      for (const arquivo of arquivosDeCodigo(join(RAIZ, pasta))) {
        for (const args of chamadasDeLog(readFileSync(arquivo, "utf8"))) {
          const p = problemaNoLog(args);
          if (p) problemas.push(`${relative(RAIZ, arquivo)}: console(...) ${p}`);
        }
      }
    }
    expect(problemas).toEqual([]);
  });
});
