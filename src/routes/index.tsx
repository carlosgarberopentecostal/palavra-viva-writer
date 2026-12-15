import { createFileRoute, Link } from "@tanstack/react-router";
import { posts, formatDate } from "../lib/posts";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Chama Viva — Bíblia, pregação e vida cristã" },
      { name: "description", content: "Guias bíblicos de pregação, estudo das Escrituras e vida cristã pentecostal, com orientação prática e linguagem acessível." },
      { property: "og:title", content: "Chama Viva — Bíblia, pregação e vida cristã" },
      { property: "og:description", content: "Guias bíblicos de pregação, estudo das Escrituras e vida cristã pentecostal." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.bibliavivaglobal.com/" },
      { name: "google-site-verification", content: "cWwrR9YrMUigR1LwffzgKqG7bLY9gt5MqKTWJQ6Rqq8" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.bibliavivaglobal.com/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Chama Viva",
      url: "https://www.bibliavivaglobal.com/",
      inLanguage: "pt-BR",
    }) }],
  }),
  component: Index,
});

function Index() {
  const featured = posts.find((post) => post.coverImage) ?? posts[0];
  const rest = posts.filter((post) => post.slug !== featured?.slug);
  return (
    <main id="conteudo" className="mx-auto max-w-6xl px-5 pb-20 md:px-8">
      <section className="hero-section text-center">
        <p className="eyebrow">Palavra · Espírito · Esperança</p>
        <h1 className="mx-auto mt-5 max-w-4xl font-serif text-4xl font-semibold leading-tight md:text-6xl">
          Cresça na Palavra. Sirva com propósito.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
          Estudos bíblicos e guias de pregação para quem deseja aprender, preparar mensagens e edificar a igreja com fidelidade às Escrituras.
        </p>
        <a href="#artigos" className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-7 py-3 font-semibold text-primary-foreground shadow-lg shadow-primary/15 transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
          Explorar os guias
        </a>
      </section>

      {featured && (
        <section aria-labelledby="destaque-titulo" className="featured-wrap">
          <p className="eyebrow mb-4 text-center">Para começar</p>
          <Link
            to="/blog/$slug"
            params={{ slug: featured.slug }}
            className="featured-card group block overflow-hidden rounded-3xl bg-primary text-primary-foreground shadow-xl shadow-primary/10 transition hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            {featured.coverImage && <img src={featured.coverImage} alt={featured.coverAlt ?? ""} width="1200" height="675" loading="eager" className="aspect-[16/8] w-full object-cover transition duration-500 group-hover:scale-[1.02]" />}
            <div className="p-6 text-center md:p-10">
              <span className="text-sm font-semibold uppercase tracking-[0.16em] opacity-85">Destaque · {featured.category}</span>
              <h2 id="destaque-titulo" className="mx-auto mt-3 max-w-3xl font-serif text-3xl font-semibold leading-tight md:text-4xl">{featured.title}</h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed opacity-90 md:text-lg">{featured.description}</p>
              <p className="mt-5 text-sm opacity-80">{featured.verse} · {featured.readMinutes} min de leitura</p>
              <span className="mt-6 inline-flex min-h-11 items-center rounded-full bg-background px-5 py-2 font-semibold text-foreground">Ler o guia <span aria-hidden="true" className="ml-2">→</span></span>
            </div>
          </Link>
        </section>
      )}

      <section id="artigos" aria-labelledby="artigos-titulo" className="mt-16 scroll-mt-8 md:mt-24">
        <div className="mb-8 text-center">
          <p className="eyebrow">Biblioteca de estudos</p>
          <h2 id="artigos-titulo" className="mt-3 font-serif text-3xl font-semibold md:text-4xl">Encontre seu próximo passo</h2>
          <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-muted-foreground">Escolha um tema e avance no seu ritmo. Cada guia reúne explicações, referências bíblicas e aplicações para a prática.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-2">
          {rest.map((p) => (
            <Link
              key={p.slug}
              to="/blog/$slug"
              params={{ slug: p.slug }}
              className="article-card group block overflow-hidden rounded-2xl border bg-card transition duration-200 hover:-translate-y-1 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {p.coverImage && <img src={p.coverImage} alt={p.coverAlt ?? ""} width="1200" height="675" loading="lazy" className="aspect-video w-full object-cover" />}
              <div className="p-6 text-center md:p-7">
                <span className="text-xs font-bold uppercase tracking-[0.15em] text-primary">{p.category}</span>
                <h3 className="mt-3 font-serif text-2xl font-semibold leading-snug group-hover:text-primary">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{p.description}</p>
                <p className="mt-5 text-sm text-muted-foreground">{formatDate(p.date)} <span aria-hidden="true">·</span> {p.readMinutes} min de leitura</p>
                <span className="mt-5 inline-flex min-h-10 items-center justify-center rounded-full border border-primary/30 px-5 py-2 font-semibold text-primary group-hover:bg-primary group-hover:text-primary-foreground">Abrir artigo <span aria-hidden="true" className="ml-2">→</span></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-16 rounded-3xl border bg-card px-6 py-10 text-center md:mt-24 md:px-12 md:py-14">
        <p className="eyebrow">Nosso compromisso</p>
        <h2 className="mx-auto mt-3 max-w-2xl font-serif text-2xl font-semibold md:text-3xl">Bíblia aberta, linguagem clara e aplicação para a vida</h2>
        <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-muted-foreground">O Chama Viva publica materiais cristãos pentecostais para estudo e edificação. Conheça nossa proposta editorial e os critérios que orientam os guias.</p>
        <Link to="/sobre" className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full border border-primary/40 px-6 py-3 font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground">Conheça o Chama Viva</Link>
      </section>
    </main>
  );
}
