/**
 * Dados institucionais da Vivilândia usados nas telas públicas.
 * Tudo que aparece na landing e se repete em mais de um lugar mora aqui,
 * para não haver textos ou números escritos à mão em vários arquivos.
 */
export const SITE = {
  nome: "Vivilândia",
  pilares: ["Plantar", "Colher", "Cozinhar"] as const,
  criadora: {
    nome: "Vivi Pretz",
    titulo: "Prof.ª Dra.",
    instagram: "profevivipretz",
  },
  /** Faixa etária das crianças atendidas (aparece em vários textos). */
  faixaEtaria: { de: 3, ate: 6 },
  /**
   * Canal para pedidos sobre dados pessoais (sair da lista, corrigir, apagar).
   * PENDENTE: trocar por um e-mail próprio do encarregado de dados antes do lançamento.
   */
  contatoPrivacidade: {
    rotulo: "mensagem direta no Instagram @profevivipretz",
    href: "https://www.instagram.com/profevivipretz/",
  },
  /** Versão do texto de privacidade aceito no cadastro de acesso (gravada junto com cada inscrição). */
  privacidadeVersao: "2026-11-22.2",
} as const;

export const instagramUrl = `https://www.instagram.com/${SITE.criadora.instagram}/`;
export const faixaEtariaTexto = `${SITE.faixaEtaria.de} a ${SITE.faixaEtaria.ate} anos`;
