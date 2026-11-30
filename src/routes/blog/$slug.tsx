import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getPost, formatDate, type Block } from "../../lib/posts";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) =>
    loaderData
      ? {
          meta: [
            { title: `${loaderData.title} — Chama Viva` },
            { name: "description", content: loaderData.description },
            { property: "og:title", content: loaderData.title },
            { property: "og:description", content: loaderData.description },
            { property: "og:type", content: "article" },
            { name: "twitter:card", content: "summary_large_image" },
          ],
        }
      : { meta: [{ title: "Artigo não encontrado — Chama Viva" }, { name: "robots", content: "noindex" }] },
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
      return <h2 className="mt-12 font-serif text-2xl md:text-3xl">{block.text}</h2>;
    case "quote":
      return (
        <blockquote className="my-8 border-l-4 border-primary bg-secondary px-6 py-5 font-serif text-xl italic">
          “{block.text}”
          <cite className="mt-2 block text-sm not-italic font-sans font-semibold text-primary">{block.ref}</cite>
        </blockquote>
      );
    case "steps":
      return (
        <section className="my-10 rounded-2xl bg-secondary p-6 md:p-8">
          <h2 className="font-serif text-2xl">Para praticar nesta semana</h2>
          <ol className="mt-5 space-y-4">
            {block.items.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground">{i + 1}</span>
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
      return <p className="mt-5 text-lg leading-relaxed">{block.text}</p>;
  }
}

function PostPage() {
  const post = Route.useLoaderData();
  return (
    <main className="mx-auto max-w-2xl px-5 pb-20 pt-10">
      <Link to="/" className="text-sm text-muted-foreground hover:text-primary">← Todos os artigos</Link>
      <p className="mt-8 text-sm font-semibold uppercase tracking-wider text-primary">{post.category} · {post.verse}</p>
      <h1 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">{post.title}</h1>
      <p className="mt-4 text-sm text-muted-foreground">{formatDate(post.date)} · {post.readMinutes} min de leitura</p>
      <article className="mt-6">
        {post.blocks.map((b, i) => <Content key={i} block={b} />)}
      </article>
      <aside className="mt-12 rounded-2xl border-2 border-primary p-6">
        <p className="font-serif text-xl">Para refletir</p>
        <p className="mt-2 text-lg">{post.question}</p>
      </aside>
    </main>
  );
}
