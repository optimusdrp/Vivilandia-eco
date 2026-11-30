/**
 * App dos pais · tela 4: assinatura.
 * Valores são de exemplo para o layout (na plataforma virão dos planos publicados).
 * O plano só muda pela confirmação do provedor de pagamento (nunca pelo navegador).
 */
import { MENU_PAIS } from "@/components/prototipo/menus";
import { ShellApp } from "@/components/prototipo/ShellApp";
import { Botao, Cartao, Selo, TituloPagina } from "@/components/prototipo/ui";
import { HISTORICO_PAGAMENTOS, PLANOS_FAMILIA as PLANOS, RESPONSAVEL, brl } from "@/lib/prototipo/dados";


export default function AssinaturaPais() {
  return (
    <ShellApp app="App dos pais" itens={MENU_PAIS} ativo="/prototipo/pais/assinatura" usuario={{ nome: RESPONSAVEL.nome, detalhe: RESPONSAVEL.plano, inicial: "M" }}>
      <TituloPagina titulo="Assinatura" sub="Valores de exemplo para o layout." />
      <div className="grid gap-5 md:grid-cols-2">
        {PLANOS.map((p) => (
          <Cartao key={p.nome} className={p.atual ? "ring-4 ring-folha" : ""}>
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold">{p.nome}</h2>
              {p.atual && <Selo tom="verde">Seu plano</Selo>}
            </div>
            <p className="mt-3">
              <span className="font-[family-name:var(--font-titulo)] text-4xl font-semibold text-folha-escura">{brl(p.preco)}</span>{" "}
              <span className="text-tinta-suave">{p.periodo}</span>
            </p>
            <ul className="mt-4 grid gap-2">
              {p.itens.map((i) => (
                <li key={i}>✓ {i}</li>
              ))}
            </ul>
            <div className="mt-5">{p.atual ? <Botao href="#" claro>Gerenciar</Botao> : <Botao href="#">Mudar para este plano</Botao>}</div>
          </Cartao>
        ))}
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <Cartao>
          <h2 className="text-2xl font-semibold">Forma de pagamento</h2>
          <div className="mt-4 grid gap-3">
            <label className="flex items-center gap-3 rounded-2xl border-2 border-folha p-4">
              <input type="radio" name="pg" defaultChecked className="size-5 accent-folha" />
              <span className="font-bold">💳 Cartão terminado em 4417</span>
              <span className="ml-auto text-sm text-tinta-suave">renova em 12/11/2027</span>
            </label>
            <label className="flex items-center gap-3 rounded-2xl border-2 border-areia p-4">
              <input type="radio" name="pg" className="size-5 accent-folha" />
              <span className="font-bold">⚡ Pix</span>
              <span className="ml-auto text-sm text-tinta-suave">aviso 5 dias antes</span>
            </label>
          </div>
        </Cartao>
        <Cartao>
          <h2 className="text-2xl font-semibold">Histórico</h2>
          <ul className="mt-4 divide-y divide-areia">
            {HISTORICO_PAGAMENTOS.map(([d, p, v]) => (
              <li key={d} className="flex justify-between gap-3 py-3 text-sm">
                <span>{d}</span>
                <span className="text-tinta-suave">{p}</span>
                <span className="font-bold">{v}</span>
              </li>
            ))}
          </ul>
        </Cartao>
      </div>
    </ShellApp>
  );
}
