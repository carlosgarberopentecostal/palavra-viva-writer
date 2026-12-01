import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getPost, formatDate, posts, type Block } from "../../lib/posts";

const siteOrigin = "https://palavra-viva-writer.lovable.app";
const courseUrl = "https://go.hotmart.com/M107871308V";

const headingId = (value: string) =>
  value
    .toLocaleLowerCase("pt-BR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Artigo não encontrado — Chama Viva" }, { name: "robots", content: "noindex" }] };
    }

    const canonical = `${siteOrigin}/blog/${loaderData.slug}`;
    const image = loaderData.coverImage ? new URL(loaderData.coverImage, siteOrigin).toString() : undefined;
    const articleData = {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: loaderData.title,
      description: loaderData.description,
      image: image ? [image] : undefined,
      datePublished: loaderData.date,
      dateModified: loaderData.date,
      mainEntityOfPage: canonical,
      inLanguage: "pt-BR",
      author: { "@type": "Organization", name: "Chama Viva" },
      publisher: { "@type": "Organization", name: "Chama Viva" },
    };

    return {
      meta: [
        { title: `${loaderData.seoTitle ?? loaderData.title} — Chama Viva` },
        { name: "description", content: loaderData.description },
        { property: "og:title", content: loaderData.seoTitle ?? loaderData.title },
        { property: "og:description", content: loaderData.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: canonical },
        { property: "article:published_time", content: loaderData.date },
        { name: "twitter:card", content: image ? "summary_large_image" : "summary" },
        ...(image ? [{ property: "og:image", content: image }, { name: "twitter:image", content: image }] : []),
      ],
      links: [{ rel: "canonical", href: canonical }],
      scripts: [{ type: "application/ld+json", children: JSON.stringify(articleData) }],
    };
  },
  component: PostPage,
  notFoundComponent: () => (
    <main className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="font-serif text-3xl">Artigo não encontrado</h1>
      <Link to="/" className="mt-6 inline-block text-primary underline">Voltar ao início</Link>
    </main>
  ),
  errorComponent: () => (
    <main className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="font-serif text-3xl">Não foi possível abrir este artigo</h1>
      <Link to="/" className="mt-6 inline-block text-primary underline">Voltar ao início</Link>
    </main>
  ),
});

function Content({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return <h2 id={headingId(block.text)} className="mt-12 scroll-mt-24 text-left font-serif text-2xl md:text-3xl">{block.text}</h2>;
    case "quote":
      return (
        <blockquote className="my-8 border-l-4 border-primary bg-secondary px-6 py-5 text-left font-serif text-xl italic">
          “{block.text}”
          <cite className="mt-2 block text-sm not-italic font-sans font-semibold text-primary">{block.ref}</cite>
        </blockquote>
      );
    case "steps":
      return (
        <section className="my-10 rounded-2xl bg-secondary p-6 text-left md:p-8" aria-label="Guia prático">
          <h2 className="text-center font-serif text-2xl">Guia prático</h2>
          <ol className="mt-5 space-y-4">
            {block.items.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground">{i + 1}</span>
                <div className="min-w-0">
                  <p className="font-semibold">{s.title}</p>
                  <p className="text-muted-foreground">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      );
    default:
      return <p className="mt-5 text-left text-lg leading-relaxed">{block.text}</p>;
  }
}

function CourseCta({ location }: { location: "top" | "middle" | "end" }) {
  const label = location === "top"
    ? "Ver o conteúdo do curso"
    : location === "middle"
      ? "Conhecer o Curso Manual Completo Pregador Vocacionado"
      : "Conferir conteúdo e condições na Hotmart";

  return (
    <aside className={`my-10 rounded-2xl border border-primary/30 bg-secondary p-6 text-center ${location === "top" ? "mt-8" : ""}`} aria-label="Curso recomendado">
      <p className="font-serif text-xl">{location === "top" ? "Uma formação complementar para continuar aprendendo" : location === "middle" ? "Organize seu próximo passo como pregador" : "Conheça os detalhes antes de decidir"}</p>
      <p className="mx-auto mt-2 max-w-xl text-base leading-relaxed">Conheça o Curso Manual Completo Pregador Vocacionado e avalie se o conteúdo atende ao seu momento de estudo.</p>
      <a href={courseUrl} target="_blank" rel="sponsored nofollow noopener" className="mt-5 inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-6 py-3 text-center font-semibold text-primary-foreground underline-offset-4 hover:underline" aria-label={`${label} (abre em nova aba)`}>
        {label}
      </a>
      {location === "top" && <p className="mt-3 text-sm text-muted-foreground">Este artigo contém link de afiliado. Podemos receber comissão se você comprar por ele, sem custo adicional indicado ao comprador. Confira as informações atualizadas na página oficial.</p>}
    </aside>
  );
}

function PostPage() {
  const post = Route.useLoaderData();
  const headings = post.blocks.filter((block): block is Extract<Block, { type: "h2" }> => block.type === "h2");
  const relatedPosts = posts.filter((candidate) => candidate.slug !== post.slug && candidate.category === post.category).slice(0, 3);
  const pageUrl = `${siteOrigin}/blog/${post.slug}`;

  return (
    <main className="mx-auto max-w-3xl px-5 pb-20 pt-10">
      <Link to="/" className="text-sm text-muted-foreground underline-offset-4 hover:text-primary hover:underline">← Todos os artigos</Link>
      <header className="mt-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">{post.category} · {post.verse}</p>
        <h1 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">{post.title}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{post.description}</p>
        <p className="mt-4 text-sm text-muted-foreground">{formatDate(post.date)} · {post.readMinutes} min de leitura</p>
        {post.coverImage && (
          <figure className="mx-auto mt-8 max-w-3xl">
            <img src={post.coverImage} alt={post.coverAlt ?? ""} width="1200" height="675" fetchPriority="high" className="aspect-video w-full rounded-2xl object-cover" />
            <figcaption className="mt-2 text-sm text-muted-foreground">{post.coverAlt}</figcaption>
          </figure>
        )}
      </header>

      {post.quickAnswer && (
        <section className="my-8 rounded-2xl bg-secondary p-6 text-center" aria-labelledby="resposta-direta">
          <h2 id="resposta-direta" className="font-serif text-xl">Resposta direta</h2>
          <p className="mt-2 text-lg leading-relaxed">{post.quickAnswer}</p>
        </section>
      )}

      <CourseCta location="top" />

      {headings.length > 0 && (
        <nav className="my-10 rounded-2xl border p-6" aria-label="Neste artigo">
          <h2 className="text-center font-serif text-xl">Neste artigo</h2>
          <ol className="mt-4 list-inside list-decimal space-y-2">
            {headings.map((heading) => (
              <li key={heading.text}>
                <a className="text-primary underline underline-offset-4" href={`#${headingId(heading.text)}`}>{heading.text}</a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      <article className="mt-8">
        {post.blocks.map((block, index) => (
          <div key={index}>
            <Content block={block} />
            {index === Math.floor(post.blocks.length / 2) && <CourseCta location="middle" />}
          </div>
        ))}
      </article>

      <nav className="my-10 rounded-2xl border p-6 text-center" aria-label="Compartilhar este artigo">
        <h2 className="font-serif text-xl">Este guia pode ajudar alguém?</h2>
        <p className="mt-2 text-muted-foreground">Compartilhe com uma pessoa que esteja aprendendo a pregar.</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <a href={"https://wa.me/?text=" + encodeURIComponent(post.title + " — " + pageUrl)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-lg border px-4 py-2 font-semibold text-primary underline underline-offset-4">WhatsApp</a>
          <a href={"https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(pageUrl)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-lg border px-4 py-2 font-semibold text-primary underline underline-offset-4">Facebook</a>
          <a href={"https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(pageUrl)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-lg border px-4 py-2 font-semibold text-primary underline underline-offset-4">LinkedIn</a>
        </div>
      </nav>

      {relatedPosts.length > 0 && (
        <nav className="my-12 rounded-2xl bg-secondary p-6" aria-label="Artigos relacionados sobre pregação">
          <h2 className="text-center font-serif text-2xl">Continue estudando</h2>
          <ul className="mt-4 space-y-3">
            {relatedPosts.map((related) => (
              <li key={related.slug}>
                <a href={`/blog/${related.slug}`} className="font-semibold text-primary underline underline-offset-4">{related.title}</a>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{related.description}</p>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <CourseCta location="end" />

      <aside className="mt-12 rounded-2xl border-2 border-primary p-6 text-center">
        <p className="font-serif text-xl">Para refletir</p>
        <p className="mt-2 text-lg leading-relaxed">{post.question}</p>
      </aside>
    </main>
  );
}
