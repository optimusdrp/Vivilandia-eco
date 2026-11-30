/** Faixa do backoffice: lembra que a conta usa verificação em duas etapas e que toda ação fica registrada. */
export function AvisoBackoffice() {
  return (
    <p className="mb-6 flex flex-wrap items-center gap-2 rounded-2xl bg-folha-escura px-4 py-2 text-sm text-white">
      <span aria-hidden="true">🛡️</span> Verificação em duas etapas ativa · toda ação que muda algo entra no registro (sem o conteúdo, só a ação e o item).
    </p>
  );
}

/** Cores da situação de um item do catálogo. */
export const TOM_SITUACAO = {
  Rascunho: "neutro",
  "Em revisão": "amarelo",
  Agendado: "azul",
  Publicado: "verde",
} as const;
