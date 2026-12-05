/** Autenticação · tela 1: entrar (família, escola ou professor). */
import Link from "next/link";
import { MolduraAcesso } from "@/components/prototipo/MolduraAcesso";
import { Botao, Campo } from "@/components/prototipo/ui";

export default function Entrar() {
  return (
    <MolduraAcesso titulo="Que bom ter você aqui" sub="Entre com o e-mail e a senha da sua conta.">
      {/* Perfis: a mesma tela serve aos três públicos adultos */}
      <div role="tablist" aria-label="Tipo de conta" className="mb-6 grid grid-cols-3 gap-1 rounded-full bg-areia p-1 text-sm font-bold">
        {["Família", "Escola", "Professor"].map((p, i) => (
          <button key={p} role="tab" aria-selected={i === 0} type="button" className={`min-h-11 rounded-full ${i === 0 ? "bg-white text-folha-escura shadow-sm" : "text-tinta-suave"}`}>
            {p}
          </button>
        ))}
      </div>
      <form className="grid gap-4">
        <Campo id="e-mail" rotulo="E-mail" tipo="email" valor="marina@exemplo.com" />
        <Campo id="senha" rotulo="Senha" tipo="password" valor="senha-de-exemplo" />
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="size-5 accent-folha" /> Manter conectado neste aparelho
          </label>
          <Link href="#" className="font-bold text-terra underline">
            Esqueci a senha
          </Link>
        </div>
        <Botao href="/prototipo/entrar/quem-usa" grande>
          Entrar
        </Botao>
        <div className="flex items-center gap-3 text-sm text-tinta-suave">
          <span className="h-px flex-1 bg-areia" /> ou <span className="h-px flex-1 bg-areia" />
        </div>
        <Botao href="#" claro>
          ✉️ Receber um link de acesso por e-mail
        </Botao>
      </form>
      <p className="mt-8 text-center text-sm text-tinta-suave">
        Ainda não tem conta?{" "}
        <Link href="/prototipo/entrar/criar-conta" className="font-bold text-terra underline">
          Criar conta da família
        </Link>
        <br />
        Escolas e professores entram por convite da coordenação.
      </p>
    </MolduraAcesso>
  );
}
