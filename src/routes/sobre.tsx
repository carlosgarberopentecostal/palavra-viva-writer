import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre o Chama Viva — propósito e critérios editoriais" },
      { name: "description", content: "Conheça a proposta, o público e os critérios editoriais do Chama Viva, um blog cristão pentecostal dedicado ao estudo bíblico e à pregação." },
      { property: "og:title", content: "Sobre o Chama Viva" },
      { property: "og:description", content: "Nossa proposta e nossos critérios editoriais." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.bibliavivaglobal.com/sobre" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://www.bibliavivaglobal.com/sobre" }],
  }),
  component: Sobre,
});

function Sobre() {
  return (
    <main id="conteudo" className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-20">
      <header className="mx-auto max-w-3xl text-center">
        <p className="eyebrow">Conheça o projeto</p>
        <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight md:text-5xl">Sobre o Chama Viva</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">Um espaço de estudo bíblico, formação cristã e apoio prático a quem deseja servir melhor.</p>
      </header>
      <div className="article-prose mx-auto mt-10 max-w-3xl space-y-7 rounded-3xl border bg-card p-6 md:p-10">
        <section>
          <h2 className="font-serif text-2xl font-semibold">Nossa proposta</h2>
          <p className="mt-3 leading-relaxed">O Chama Viva é um blog cristão de perspectiva pentecostal. Publicamos estudos e guias sobre pregação, leitura das Escrituras e vida cristã, buscando unir reverência bíblica, linguagem clara e aplicação responsável.</p>
          <p className="mt-3 leading-relaxed">O conteúdo é pensado para leitores em diferentes etapas: quem está começando a estudar a Bíblia, quem prepara sua primeira mensagem e quem já serve na igreja e deseja organizar melhor o próprio estudo.</p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-semibold">Como produzimos os materiais</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed">
            <li>Partimos do tema e do contexto bíblico, procurando apresentar referências para que o leitor confira o texto por si mesmo.</li>
            <li>Organizamos os assuntos em etapas, exemplos e perguntas práticas, evitando exigir formação teológica prévia.</li>
            <li>Tratamos a experiência pentecostal com respeito e procuramos distinguir interpretação, aplicação e citação bíblica.</li>
            <li>Revisamos os materiais para melhorar clareza, precisão, acessibilidade e utilidade; correções editoriais podem ser incorporadas quando identificadas.</li>
          </ul>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-semibold">Para quem é</h2>
          <p className="mt-3 leading-relaxed">Para cristãos, estudantes da Bíblia, pregadores iniciantes, obreiros e líderes que procuram recursos de estudo e preparação. Os textos servem como material educativo e não substituem o acompanhamento pastoral da comunidade local nem o estudo direto das Escrituras.</p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-semibold">Transparência sobre recomendações</h2>
          <p className="mt-3 leading-relaxed">Alguns artigos podem recomendar cursos ou outros recursos por meio de links de afiliado. Se uma compra for concluída por esses links, o Chama Viva poderá receber comissão, sem custo adicional ao comprador. A existência de uma parceria deve ser informada junto à recomendação. As referências bíblicas e o conteúdo editorial não dependem da compra de um produto.</p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-semibold">Sugestões e correções</h2>
          <p className="mt-3 leading-relaxed">Se encontrar uma referência incorreta, um trecho pouco claro ou uma barreira de acessibilidade, use o canal de contato apresentado na plataforma onde encontrou este blog para encaminhar a sugestão. Revisaremos o apontamento e atualizaremos o material quando necessário.</p>
        </section>
        <div className="border-t pt-5 text-sm text-muted-foreground">
          <p>Leia também nossa <Link to="/privacidade" className="font-semibold text-primary underline">Política de Privacidade</Link> ou volte à <Link to="/" className="font-semibold text-primary underline">biblioteca de artigos</Link>.</p>
        </div>
      </div>
    </main>
  );
}
