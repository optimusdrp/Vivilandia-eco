/**
 * App da escola · tela 4: licença.
 * O CNPJ aparece só como "conferido" (sem número em exemplos). Valores de exemplo para o layout.
 */
import { MENU_ESCOLA } from "@/components/prototipo/menus";
import { ShellApp } from "@/components/prototipo/ShellApp";
import { Botao, Cartao, Progresso, Selo, TituloPagina } from "@/components/prototipo/ui";
import { ESCOLA, TURMAS } from "@/lib/prototipo/dados";

const USUARIO = { nome: "Rita Campos", detalhe: "Coordenação", inicial: "R" };

export default function LicencaEscola() {
  return (
    <ShellApp app="App da escola" itens={MENU_ESCOLA} ativo="/prototipo/escola/licenca" usuario={USUARIO}>
      <TituloPagina titulo="Licença" sub={ESCOLA.nome} />
      <div className="grid gap-5 lg:grid-cols-2">
        <Cartao>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-2xl font-semibold">{ESCOLA.plano}</h2>
            <Selo tom="verde">Ativa</Selo>
          </div>
          <p className="mt-2 text-tinta-suave">Vigência {ESCOLA.vigencia}</p>
          <div className="mt-5 grid gap-4">
            <Progresso valor={Math.round((TURMAS.length / 6) * 100)} rotulo={`${TURMAS.length} de 6 turmas em uso`} />
            <Progresso valor={60} rotulo="Professores: 3 de 5 vagas" />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Botao href="#">Ampliar a licença</Botao>
            <Botao href="#" claro>
              Baixar contrato
            </Botao>
          </div>
        </Cartao>
        <Cartao>
          <h2 className="text-2xl font-semibold">Dados da escola</h2>
          <ul className="mt-4 grid gap-3">
            <li className="flex items-center justify-between gap-3 rounded-2xl bg-areia/50 p-4">
              <span className="font-bold">CNPJ</span>
              <Selo tom="verde">✓ Conferido na Receita</Selo>
            </li>
            <li className="flex items-center justify-between gap-3 rounded-2xl bg-areia/50 p-4">
              <span className="font-bold">Pagamento</span>
              <span className="text-sm">Boleto ou Pix · anual</span>
            </li>
            <li className="flex items-center justify-between gap-3 rounded-2xl bg-areia/50 p-4">
              <span className="font-bold">Acordo de dados (LGPD)</span>
              <Selo tom="verde">Assinado</Selo>
            </li>
          </ul>
        </Cartao>
      </div>
    </ShellApp>
  );
}
