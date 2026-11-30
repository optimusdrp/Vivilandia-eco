/**
 * Autenticação · tela 4: verificação em duas etapas (obrigatória no backoffice; opcional para famílias e escolas).
 * Código de 6 dígitos do aplicativo autenticador; saída por código de recuperação.
 */
import Link from "next/link";
import { MolduraAcesso } from "@/components/prototipo/MolduraAcesso";
import { Botao } from "@/components/prototipo/ui";

export default function Verificacao() {
  const digitos = ["4", "8", "1", "9", "", ""];
  return (
    <MolduraAcesso titulo="Verificação em duas etapas" sub="Abra o aplicativo autenticador no seu celular e digite o código de 6 números.">
      <form className="grid gap-6">
        <fieldset>
          <legend className="sr-only">Código de verificação</legend>
          <div className="grid grid-cols-6 gap-2">
            {digitos.map((d, i) => (
              <input
                key={i}
                aria-label={`Número ${i + 1}`}
                inputMode="numeric"
                maxLength={1}
                defaultValue={d}
                className={`aspect-square w-full rounded-2xl border-2 text-center font-[family-name:var(--font-titulo)] text-3xl ${
                  i === 4 ? "border-folha ring-4 ring-milho/50" : "border-areia"
                } bg-white`}
              />
            ))}
          </div>
        </fieldset>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" className="size-5 accent-folha" /> Confiar neste computador por 30 dias
        </label>
        <Botao href="/prototipo/backoffice" grande>
          Confirmar
        </Botao>
        <div className="rounded-2xl bg-areia/60 p-4 text-sm text-tinta-suave">
          <p className="font-bold text-tinta">Perdeu o celular?</p>
          <p>
            Use um{" "}
            <Link href="#" className="font-bold text-terra underline">
              código de recuperação
            </Link>{" "}
            ou peça a outra administradora para zerar sua verificação. Isso fica registrado.
          </p>
        </div>
      </form>
    </MolduraAcesso>
  );
}
