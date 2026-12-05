/**
 * Autenticação · tela 2: criar conta da família.
 * LGPD art. 14: o adulto cria a conta e dá o consentimento; da criança só apelido e faixa etária (na etapa seguinte).
 */
import Link from "next/link";
import { MolduraAcesso } from "@/components/prototipo/MolduraAcesso";
import { Botao, Campo } from "@/components/prototipo/ui";

export default function CriarConta() {
  return (
    <MolduraAcesso titulo="Criar conta da família" sub="A conta é sempre de um adulto responsável. As crianças entram depois, só com um apelido.">
      <ol className="mb-6 flex gap-2 text-xs font-bold" aria-label="Etapas">
        {["Seus dados", "Crianças", "Plano"].map((e, i) => (
          <li key={e} className={`flex-1 rounded-full px-3 py-2 text-center ${i === 0 ? "bg-folha text-white" : "bg-areia text-tinta-suave"}`}>
            {i + 1}. {e}
          </li>
        ))}
      </ol>
      <form className="grid gap-4">
        <Campo id="nome" rotulo="Seu nome" valor="Marina" />
        <Campo id="email" rotulo="Seu e-mail" tipo="email" valor="marina@exemplo.com" />
        <Campo id="senha" rotulo="Crie uma senha" tipo="password" valor="senha-de-exemplo" dica="Pelo menos 10 caracteres. Dica: uma frase curta é fácil de lembrar." />
        <fieldset className="grid gap-3 rounded-2xl bg-areia/60 p-4 text-sm">
          <legend className="sr-only">Autorizações</legend>
          <label className="flex gap-3">
            <input type="checkbox" defaultChecked className="mt-0.5 size-5 shrink-0 accent-folha" />
            <span>
              Sou mãe, pai ou responsável legal e autorizo o uso da Vivilândia pelas crianças da minha família, conforme a{" "}
              <Link href="/privacidade" className="font-bold text-terra underline">
                política de privacidade
              </Link>
              .
            </span>
          </label>
          <label className="flex gap-3">
            <input type="checkbox" className="mt-0.5 size-5 shrink-0 accent-folha" />
            <span>Quero receber por e-mail as atividades da semana (opcional).</span>
          </label>
        </fieldset>
        <Botao href="/prototipo/entrar/quem-usa" grande>
          Continuar
        </Botao>
        <p className="text-center text-xs text-tinta-suave">Da criança pedimos só um apelido e a faixa etária. Nada de nome completo, foto ou escola.</p>
      </form>
    </MolduraAcesso>
  );
}
