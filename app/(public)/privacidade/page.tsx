/**
 * Política de privacidade do cadastro de acesso, em linguagem simples.
 * Cobre só o que o site faz hoje (lista de espera). Quando os apps de famílias e
 * escolas existirem, este texto cresce e a versão (SITE.privacidadeVersao) muda.
 * PENDENTE: revisão por advogado(a) e e-mail próprio do encarregado de dados.
 */
import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Política de privacidade" };

// Data da versão em formato brasileiro, calculada a partir do dado único.
const versao = new Date(`${SITE.privacidadeVersao}T12:00:00Z`).toLocaleDateString("pt-BR", { timeZone: "UTC" });

export default function PrivacidadePage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 leading-relaxed sm:px-6 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold [&_li]:mt-2 [&_p]:mt-4 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
      <h1 className="text-4xl font-semibold">Política de privacidade</h1>
      <p className="text-tinta-suave">Versão de {versao}. Vale para o cadastro de acesso da {SITE.nome} e para as experiências desta página.</p>

      <h2>O que guardamos</h2>
      <ul>
        <li>Seu nome (como você quer ser chamado ou chamada).</li>
        <li>Seu e-mail.</li>
        <li>Se você é família, escola ou professor(a).</li>
        <li>De qual divulgação você veio, quando o link tiver essa informação (por exemplo, uma postagem do Instagram).</li>
        <li>A data em que você deu a autorização.</li>
      </ul>
      <p>
        <strong>Não pedimos nenhum dado de crianças</strong> no cadastro.
      </p>

      <h2>As experiências desta página</h2>
      <p>
        O jogo, a horta, a receita, o quiz e o calendário funcionam só no seu navegador: as escolhas não são guardadas nem
        enviadas para nós.
      </p>

      <h2>Para que usamos</h2>
      <p>
        Para enviar o convite de acesso da {SITE.nome}, os planos para famílias e escolas e novidades da plataforma. Não
        vendemos nem emprestamos seus dados, e não usamos para anúncios.
      </p>

      <h2>Com base em quê</h2>
      <p>
        Na sua autorização (consentimento), dada ao marcar a caixa do formulário, como prevê a Lei Geral de Proteção de
        Dados (LGPD).
      </p>

      <h2>Por quanto tempo</h2>
      <p>
        Até você começar a usar a plataforma (aí os dados passam para a sua conta) ou até pedir para sair, o que vier
        primeiro. Cadastros que não forem usados são apagados depois do prazo que informarmos no convite.
      </p>

      <h2>Onde ficam</h2>
      <p>
        Em um banco de dados protegido, que só o servidor da {SITE.nome} acessa. O site não usa cookies de rastreamento nem
        ferramentas de anúncio.
      </p>

      <h2>Seus direitos</h2>
      <p>
        Você pode pedir para ver, corrigir ou apagar seus dados, e para sair da lista, a qualquer momento. Basta enviar uma{" "}
        <a href={SITE.contatoPrivacidade.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-terra underline underline-offset-4">
          {SITE.contatoPrivacidade.rotulo}
        </a>
        .
      </p>
    </article>
  );
}
