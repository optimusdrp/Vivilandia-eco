"use client";

/**
 * Formulário "Garanta seu acesso" (o mesmo cadastro seguro da lista de espera).
 * O perfil vem marcado quando o link traz ?perfil=familia|escola|professor.
 *
 * Melhoria progressiva:
 *  - Sem JavaScript: é um <form> comum que posta em /api/lista-de-espera e o servidor
 *    redireciona para "obrigado" ou "erro". Nada fica escondido ou travado.
 *  - Com JavaScript: enviamos por fetch e mostramos a resposta aqui mesmo, sem sair da página.
 *
 * Coleta mínima: nome de quem responde, e-mail e perfil. Nada sobre a criança.
 */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PERFIS, limparOrigem, validarInscricao, type Perfil } from "@/lib/lista-espera";
import { saveWaitlistToFirestore } from "@/lib/firebase/services";

type Erros = Partial<Record<"nome" | "email" | "perfil" | "consentimento", string>>;
type Estado = "parado" | "enviando" | "pronto" | "falha";

const MENSAGENS_FALHA: Record<string, string> = {
  limite: "Recebemos muitas tentativas seguidas. Espere alguns minutos e tente de novo.",
  indisponivel: "Não conseguimos guardar agora. Tente de novo daqui a pouco.",
  origem: "Não foi possível enviar daqui. Recarregue a página e tente de novo.",
  dados: "Confira os campos destacados.",
};

export function FormularioListaEspera() {
  const [estado, setEstado] = useState<Estado>("parado");
  const [erros, setErros] = useState<Erros>({});
  const [falha, setFalha] = useState("");
  const [origem, setOrigem] = useState("");
  const [perfil, setPerfil] = useState<Perfil | "">("");
  const avisoRef = useRef<HTMLDivElement>(null);

  // Guarda a origem do link (ex.: ?origem=stories-1) para saber qual divulgação funcionou.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    setOrigem(limparOrigem(p.get("origem") ?? p.get("utm_source")) ?? "");
    // O perfil pode vir no link (?perfil=escola) ou pela âncora dos botões da página
    // (#acesso-familia, #acesso-escola). Escutamos a troca de âncora sem recarregar a página.
    const pedido = p.get("perfil");
    if (pedido && pedido in PERFIS) setPerfil(pedido as Perfil);
    const lerAncora = () => {
      const m = window.location.hash.match(/^#acesso-(familia|escola|professor)$/);
      if (m) setPerfil(m[1] as Perfil);
    };
    lerAncora();
    window.addEventListener("hashchange", lerAncora);
    return () => window.removeEventListener("hashchange", lerAncora);
  }, []);

  // Leva o foco para a mensagem final, para leitores de tela anunciarem o resultado.
  useEffect(() => {
    if (estado === "pronto" || estado === "falha") avisoRef.current?.focus();
  }, [estado]);

  async function enviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const dados = Object.fromEntries(new FormData(evento.currentTarget)) as Record<string, unknown>;

    // Conferência rápida no navegador (o servidor confere de novo de qualquer jeito).
    const previa = validarInscricao(dados);
    if (!previa.ok) {
      setErros(previa.erros);
      setFalha(MENSAGENS_FALHA.dados ?? "");
      setEstado("falha");
      return;
    }

    setErros({});
    setEstado("enviando");
    try {
      const [resp] = await Promise.all([
        fetch("/api/lista-de-espera", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...dados, consentimento: dados.consentimento === "on" }),
        }),
        typeof dados.site === "string" && dados.site.trim() !== ""
          ? Promise.resolve("existente" as const)
          : saveWaitlistToFirestore(previa.dados).catch((err) => {
              console.error("Erro ao persistir lista de espera no Firestore:", err);
              return null;
            }),
      ]);
      const json = (await resp.json().catch(() => ({}))) as { ok?: boolean; motivo?: string; erros?: Erros };
      if (resp.ok && json.ok) {
        setEstado("pronto");
        return;
      }
      setErros(json.erros ?? {});
      setFalha(MENSAGENS_FALHA[json.motivo ?? "indisponivel"] ?? MENSAGENS_FALHA.indisponivel ?? "");
      setEstado("falha");
    } catch {
      setFalha("Sem conexão no momento. Confira a internet e tente de novo.");
      setEstado("falha");
    }
  }

  if (estado === "pronto") {
    return (
      <div
        ref={avisoRef}
        tabIndex={-1}
        role="status"
        className="rounded-[var(--radius-bolha)] bg-white p-6 text-center shadow-sm sm:p-8"
        data-testid="lista-sucesso"
      >
        <p className="font-[family-name:var(--font-titulo)] text-2xl text-folha-escura">Acesso garantido! 🌱</p>
        <p className="mt-3 text-tinta-suave">
          Enviamos o convite de acesso por e-mail, por ordem de cadastro. Se mudar de ideia, é só pedir para sair, como explicamos na{" "}
          <Link href="/privacidade" className="font-semibold text-terra underline underline-offset-4">
            política de privacidade
          </Link>
          .
        </p>
      </div>
    );
  }

  const classeCampo =
    "mt-1.5 block w-full rounded-2xl border-2 border-areia bg-white px-4 py-3 text-base text-tinta placeholder:text-tinta-suave/70 focus:border-folha focus:outline-none";
  const classeErro = "mt-1 text-sm font-semibold text-terra-escura";

  return (
    <form
      action="/api/lista-de-espera"
      method="post"
      onSubmit={enviar}
      noValidate
      className="rounded-[var(--radius-bolha)] bg-white p-5 shadow-sm sm:p-8"
      aria-describedby="aviso-coleta"
    >
      {estado === "falha" && (
        <div ref={avisoRef} tabIndex={-1} role="alert" className="mb-5 rounded-2xl bg-terra/10 p-4 font-semibold text-terra-escura">
          {falha}
        </div>
      )}

      <div className="grid gap-5">
        <div>
          <label htmlFor="le-nome" className="font-bold">
            Seu nome
          </label>
          <input
            id="le-nome"
            name="nome"
            autoComplete="name"
            required
            maxLength={80}
            className={classeCampo}
            aria-invalid={Boolean(erros.nome)}
            aria-describedby={erros.nome ? "le-nome-erro" : undefined}
          />
          {erros.nome && <p id="le-nome-erro" className={classeErro}>{erros.nome}</p>}
        </div>

        <div>
          <label htmlFor="le-email" className="font-bold">
            Seu e-mail
          </label>
          <input
            id="le-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            maxLength={254}
            className={classeCampo}
            aria-invalid={Boolean(erros.email)}
            aria-describedby={erros.email ? "le-email-erro" : undefined}
          />
          {erros.email && <p id="le-email-erro" className={classeErro}>{erros.email}</p>}
        </div>

        <fieldset aria-describedby={erros.perfil ? "le-perfil-erro" : undefined}>
          <legend className="font-bold">Você é</legend>
          <div className="mt-2 grid gap-2">
            {(Object.entries(PERFIS) as [Perfil, string][]).map(([valor, rotulo]) => (
              <label
                key={valor}
                className="flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl border-2 border-areia px-4 py-2 has-[:checked]:border-folha has-[:checked]:bg-ceu/50"
              >
                <input
                  type="radio"
                  name="perfil"
                  value={valor}
                  checked={perfil === valor}
                  onChange={() => setPerfil(valor)}
                  required
                  className="size-5 accent-[var(--color-folha)]"
                />
                <span>{rotulo}</span>
              </label>
            ))}
          </div>
          {erros.perfil && <p id="le-perfil-erro" className={classeErro}>{erros.perfil}</p>}
        </fieldset>

        {/* Campo-isca para robôs: escondido de pessoas e de leitores de tela. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="le-site">Não preencha este campo</label>
          <input id="le-site" name="site" tabIndex={-1} autoComplete="off" />
        </div>
        <input type="hidden" name="origem" value={origem} />

        <div>
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              name="consentimento"
              required
              className="mt-1 size-5 shrink-0 accent-[var(--color-folha)]"
              aria-invalid={Boolean(erros.consentimento)}
              aria-describedby={erros.consentimento ? "le-consent-erro" : undefined}
            />
            <span className="text-sm leading-relaxed text-tinta-suave">
              Autorizo a Vivilândia a guardar meu nome e e-mail para me enviar o convite de acesso e novidades da plataforma, conforme a{" "}
              <Link href="/privacidade" className="font-semibold text-terra underline underline-offset-4">
                política de privacidade
              </Link>
              . Posso pedir para sair quando quiser.
            </span>
          </label>
          {erros.consentimento && <p id="le-consent-erro" className={classeErro}>{erros.consentimento}</p>}
        </div>

        <button
          type="submit"
          disabled={estado === "enviando"}
          className="min-h-14 rounded-full bg-terra px-6 text-lg font-extrabold text-white shadow-sm transition-colors hover:bg-terra-escura disabled:opacity-70"
        >
          {estado === "enviando" ? "Enviando…" : "Garantir meu acesso"}
        </button>
        <p id="aviso-coleta" className="text-center text-sm text-tinta-suave">
          Não pedimos nenhum dado das crianças.
        </p>
      </div>
    </form>
  );
}
