/**
 * Política de recursos gratuitos (RG39) · parte que dá para conferir por código:
 * as licenças dos pacotes npm instalados (package-lock.json).
 *
 * Cada licença cai num de quatro grupos:
 *  - "livre": uso comercial liberado, só manter o aviso de copyright no pacote (MIT, Apache, BSD...).
 *  - "condicao": liberada para uso comercial, mas com uma condição que precisa estar registrada
 *    em CONDICOES_ACEITAS (ex.: fonte OFL não pode ser vendida sozinha; CC BY exige crédito).
 *  - "proibida": não entra no produto (copyleft forte que pode obrigar a abrir o código da
 *    Vivilândia, licenças "não comercial", "sem derivados" ou "source available").
 *  - "desconhecida": ninguém conferiu ainda. Também bloqueia até alguém ler a licença.
 *
 * Imagens, sons, ilustrações e serviços não passam por aqui: seguem o checklist manual em
 * docs/decisoes/RECURSOS-GRATUITOS.md.
 */

export type Grupo = "livre" | "condicao" | "proibida" | "desconhecida";

/** Licenças permissivas: uso comercial liberado, basta manter o aviso de copyright no pacote. */
const LIVRES = new Set([
  "MIT", "MIT-0", "ISC", "Apache-2.0", "BSD-2-Clause", "BSD-3-Clause", "0BSD",
  "BlueOak-1.0.0", "Python-2.0", "Unlicense", "CC0-1.0", "Zlib",
]);

/**
 * Licenças aceitas com condição. A condição é explicada aqui e o pacote precisa constar em
 * CONDICOES_ACEITAS (assim ninguém adota uma dessas sem querer).
 */
export const CONDICOES: Record<string, string> = {
  "OFL-1.1": "Fonte: não vender a fonte sozinha e manter o aviso de copyright e a licença junto dos arquivos da fonte.",
  "CC-BY-4.0": "Dados ou conteúdo: dar crédito ao autor (vai para a página de créditos, RG40).",
  "MPL-2.0": "Copyleft por arquivo: só usar sem modificar os arquivos do pacote; se modificar, publicar as mudanças desses arquivos.",
  "LGPL-3.0-or-later": "Copyleft de biblioteca: só como biblioteca separada e sem modificação, que possa ser trocada; manter o aviso.",
};

/** Licenças que nunca entram (prefixos SPDX). */
const PROIBIDAS = [
  /^AGPL/i, // obriga a abrir o código de quem oferece o serviço pela rede
  /^GPL/i, // copyleft forte: pode obrigar a abrir o código do produto
  /^SSPL/i, /^BUSL/i, /^Elastic/i, /^Commons-Clause/i, // "source available", restringe uso comercial
  /^CC-BY-NC/i, // não comercial
  /-ND-|-ND$/i, // sem derivados (não dá para adaptar)
  /^CC-BY-SA/i, // compartilha igual: em código ou pacote mistura com o nosso; para conteúdo isolado, ver o guia
  /^UNLICENSED$/i, // pacote sem licença pública: todos os direitos reservados
];

/**
 * Pacotes com licença "condicao" já avaliados, com o motivo da aceitação.
 * Chave: nome do pacote ou prefixo terminado em "*".
 */
export const CONDICOES_ACEITAS: Record<string, string> = {
  "@fontsource-variable/fraunces": "Fonte dos títulos, servida pelo próprio site (sem Google Fonts). Não vendemos a fonte; a licença acompanha o pacote.",
  "@fontsource-variable/nunito": "Fonte do texto, servida pelo próprio site. Mesma condição da Fraunces.",
  "@img/sharp-*": "Biblioteca de imagens opcional do Next.js (sharp/libvips), usada sem modificação como biblioteca separada.",
  "caniuse-lite": "Dados de compatibilidade de navegadores usados só no build pelo Next.js; crédito na página de créditos (RG40).",
  "axe-core": "Só nos testes de acessibilidade (desenvolvimento), sem modificação.",
  "lightningcss*": "Só no build do CSS (desenvolvimento), sem modificação.",
};

/** Classifica uma licença simples (sem AND/OR). */
function grupoSimples(spdx: string): Grupo {
  const s = spdx.trim().replace(/^\(|\)$/g, "");
  if (LIVRES.has(s)) return "livre";
  if (PROIBIDAS.some((re) => re.test(s))) return "proibida";
  if (s in CONDICOES) return "condicao";
  return "desconhecida";
}

const PESO: Record<Grupo, number> = { livre: 0, condicao: 1, desconhecida: 2, proibida: 3 };

/**
 * Classifica uma expressão SPDX.
 *  - "A AND B": valem as duas, então conta a pior.
 *  - "A OR B": dá para escolher, então conta a melhor.
 * Parênteses aninhados são raros no npm e são tratados como texto simples (caem em "desconhecida").
 */
export function grupoDaLicenca(spdx: string | undefined): Grupo {
  if (!spdx) return "desconhecida";
  const ou = spdx.split(/\s+OR\s+/i);
  if (ou.length > 1) {
    return ou.map(grupoDaLicenca).reduce((a, b) => (PESO[a] <= PESO[b] ? a : b));
  }
  return spdx
    .split(/\s+AND\s+/i)
    .map(grupoSimples)
    .reduce((a, b) => (PESO[a] >= PESO[b] ? a : b));
}

/** true se o pacote tem uma aceitação registrada em CONDICOES_ACEITAS. */
export function condicaoRegistrada(pacote: string): boolean {
  return Object.keys(CONDICOES_ACEITAS).some((chave) =>
    chave.endsWith("*") ? pacote.startsWith(chave.slice(0, -1)) : pacote === chave,
  );
}

/**
 * Pacotes que não declaram a licença no package.json (o lock fica sem o campo) e cuja licença
 * foi lida à mão no arquivo LICENSE do próprio pacote. Só vale para o pacote exato listado aqui.
 */
export const LICENCAS_LIDAS_NO_ARQUIVO: Record<string, string> = {
  // limiter 1.1.5 (usado pelo firebase-admin): LICENSE com o texto da MIT, "Copyright (C) 2011 by John Hurliman". Lido em 05/12/2026.
  limiter: "MIT",
};

/** Um pacote do package-lock.json, só com o que importa aqui. */
export interface PacoteInstalado {
  nome: string;
  licenca?: string;
  dev: boolean;
}

/** Lê os pacotes de um package-lock.json (versão 2 ou 3). */
export function pacotesDoLock(lock: { packages?: Record<string, { license?: string; dev?: boolean }> }): PacoteInstalado[] {
  return Object.entries(lock.packages ?? {})
    .filter(([caminho]) => caminho !== "") // "" é o próprio projeto
    .map(([caminho, p]) => ({
      nome: caminho.replace(/^.*node_modules\//, ""),
      licenca: p.license ?? LICENCAS_LIDAS_NO_ARQUIVO[caminho.replace(/^.*node_modules\//, "")],
      dev: Boolean(p.dev),
    }));
}

/** Problemas de licença de uma lista de pacotes (lista vazia = tudo certo). */
export function problemasDeLicenca(pacotes: PacoteInstalado[]): string[] {
  const problemas: string[] = [];
  for (const p of pacotes) {
    const g = grupoDaLicenca(p.licenca);
    if (g === "proibida") problemas.push(`${p.nome}: licença proibida (${p.licenca})`);
    else if (g === "desconhecida") problemas.push(`${p.nome}: licença não conferida (${p.licenca ?? "sem licença no lock"})`);
    else if (g === "condicao" && !condicaoRegistrada(p.nome)) {
      problemas.push(`${p.nome}: licença com condição (${p.licenca}) sem avaliação registrada em CONDICOES_ACEITAS`);
    }
  }
  return problemas;
}
