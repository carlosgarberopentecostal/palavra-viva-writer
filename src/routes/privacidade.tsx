import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: "Política de Privacidade — Chama Viva" },
      { name: "description", content: "Saiba como o Chama Viva trata informações de navegação, cookies, links externos e anúncios, e como atualizar suas preferências." },
      { property: "og:title", content: "Política de Privacidade — Chama Viva" },
      { property: "og:description", content: "Informações sobre navegação, cookies, links externos e publicidade." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.bibliavivaglobal.com/privacidade" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://www.bibliavivaglobal.com/privacidade" }],
  }),
  component: Privacidade,
});

function Privacidade() {
  return (
    <main id="conteudo" className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-20">
      <header className="mx-auto max-w-3xl text-center">
        <p className="eyebrow">Transparência</p>
        <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight md:text-5xl">Política de Privacidade</h1>
        <p className="mt-5 text-muted-foreground">Última atualização: 1º de dezembro de 2026</p>
      </header>
      <div className="article-prose mx-auto mt-10 max-w-3xl space-y-7 rounded-3xl border bg-card p-6 md:p-10">
        <section>
          <h2 className="font-serif text-2xl font-semibold">1. Sobre esta política</h2>
          <p className="mt-3 leading-relaxed">Esta política explica, em linguagem simples, como o blog Chama Viva lida com informações durante a navegação. O site publica artigos e guias cristãos. Esta página deve ser atualizada sempre que novos formulários, ferramentas de análise, publicidade ou outros serviços que tratem dados forem adicionados.</p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-semibold">2. Informações de navegação</h2>
          <p className="mt-3 leading-relaxed">Ao visitar um site, dados técnicos como endereço IP, tipo de navegador, dispositivo, páginas acessadas e horário podem ser processados pelo serviço de hospedagem e pela infraestrutura necessária para entregar as páginas, proteger o serviço e diagnosticar falhas. O Chama Viva não pede cadastro para a leitura dos artigos e, nesta versão, não oferece formulário de comentários ou newsletter.</p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-semibold">3. Cookies e publicidade</h2>
          <p className="mt-3 leading-relaxed">Cookies são pequenos arquivos usados por sites e serviços para funções como lembrar preferências, medir visitas ou veicular anúncios. Se o Google AdSense ou outro serviço de publicidade for habilitado, seus códigos e parceiros poderão usar cookies, identificadores, endereço IP ou tecnologias semelhantes para exibir, limitar, medir e personalizar anúncios, conforme as configurações disponíveis e as regras aplicáveis.</p>
          <p className="mt-3 leading-relaxed">As opções de anúncios e personalização podem ser gerenciadas nas <a href="https://myadcenter.google.com/" target="_blank" rel="noreferrer" className="font-semibold text-primary underline">Configurações de anúncios do Google</a>. O uso de cookies por serviços do Google é explicado na <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noreferrer" className="font-semibold text-primary underline">documentação de publicidade do Google</a>. A disponibilidade das opções pode variar conforme país, navegador, conta e configurações do serviço.</p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-semibold">4. Links de afiliado e sites externos</h2>
          <p className="mt-3 leading-relaxed">Alguns artigos podem conter links para plataformas ou produtos de terceiros, inclusive links de afiliado. Ao abrir esses links, você passa a usar o site externo, que tem seus próprios termos, cookies e práticas de privacidade. Consulte a política daquele serviço antes de fornecer informações ou concluir uma compra. Se houver comissão por uma compra, isso será informado junto à recomendação.</p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-semibold">5. Finalidades e compartilhamento</h2>
          <p className="mt-3 leading-relaxed">Informações técnicas podem ser tratadas por fornecedores de hospedagem, segurança, análise ou publicidade quando essas ferramentas estiverem ativas, para manter o site, compreender seu funcionamento, prevenir abuso ou entregar anúncios. O Chama Viva não vende dados pessoais fornecidos por leitores. As práticas específicas dependem dos serviços efetivamente instalados e de suas configurações.</p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-semibold">6. Seus controles e direitos</h2>
          <p className="mt-3 leading-relaxed">Você pode gerenciar cookies nas configurações do navegador, sabendo que bloquear alguns deles pode afetar recursos de terceiros. A legislação aplicável, incluindo a LGPD quando pertinente, prevê direitos sobre dados pessoais. Como o blog não possui formulário de cadastro ou canal próprio de coleta nesta versão, pedidos relacionados a dados tratados diretamente por fornecedores devem ser encaminhados também ao fornecedor responsável, conforme os canais e avisos de privacidade dele.</p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-semibold">7. Atualizações desta página</h2>
          <p className="mt-3 leading-relaxed">Podemos revisar esta política quando o funcionamento do blog ou os serviços utilizados mudarem. A data no início indica a revisão mais recente. Recomendamos consultá-la novamente após mudanças relevantes.</p>
        </section>
        <p className="border-t pt-5 text-sm text-muted-foreground">Conheça também <Link to="/sobre" className="font-semibold text-primary underline">o Chama Viva</Link> ou retorne à <Link to="/" className="font-semibold text-primary underline">página inicial</Link>.</p>
      </div>
    </main>
  );
}
