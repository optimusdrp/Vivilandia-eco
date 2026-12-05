/** Backoffice · tela 4: registro de ações (quem, o quê, em qual item; nunca o conteúdo ou dado pessoal). */
import { AvisoBackoffice } from "@/components/prototipo/AvisoBackoffice";
import { MENU_BACKOFFICE } from "@/components/prototipo/menus";
import { ShellApp } from "@/components/prototipo/ShellApp";
import { Cartao, TituloPagina } from "@/components/prototipo/ui";
import { REGISTRO } from "@/lib/prototipo/dados";

const USUARIO = { nome: "Vivi Pretz", detalhe: "Administradora", inicial: "V" };

export default function RegistroBackoffice() {
  return (
    <ShellApp app="Backoffice" itens={MENU_BACKOFFICE} ativo="/prototipo/backoffice/registro" usuario={USUARIO} aviso={<AvisoBackoffice />}>
      <TituloPagina titulo="Registro de ações" sub="Guarda a ação e o item. O conteúdo e os dados pessoais nunca entram aqui." />
      <Cartao>
        <ol className="relative grid gap-6 border-l-2 border-areia pl-6">
          {REGISTRO.map((r) => (
            <li key={r.quando + r.item} className="relative">
              <span className="absolute top-1 -left-[33px] size-4 rounded-full border-4 border-white bg-folha" aria-hidden="true" />
              <p className="text-xs font-bold text-tinta-suave">{r.quando}</p>
              <p className="mt-1 text-lg">
                <b>{r.quem}</b> · {r.acao} · <span className="rounded-lg bg-areia px-2 py-0.5 font-bold">{r.item}</span>
              </p>
            </li>
          ))}
        </ol>
      </Cartao>
    </ShellApp>
  );
}
