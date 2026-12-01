import { createFileRoute, Link } from "@tanstack/react-router";
import { posts, formatDate } from "../lib/posts";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Chama Viva — Blog cristão pentecostal" },
      { name: "description", content: "Artigos bíblicos e guias práticos sobre pregação, estudo da Bíblia, oração e vida cristã pentecostal." },
      { property: "og:title", content: "Chama Viva — Blog cristão pentecostal" },
      { property: "og:description", content: "Guias de pregação, formação bíblica e reflexões pastorais para a igreja local." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const featured = posts.find((post) => post.coverImage) ?? posts[0];
  const rest = posts.filter((post) => post.slug !== featured?.slug);
  return (
    <main className="mx-auto max-w-5xl px-5 pb-20">
      <section className="py-14 text-center md:py-20">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Palavra · Espírito · Esperança</p>
        <h1 className="mx-auto mt-4 max-w-3xl font-serif text-4xl leading-tight md:text-6xl">
          Uma chama acesa pela Palavra, para a vida de todo dia
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
          Artigos bíblicos, pastorais e práticos para membros, jovens, obreiros e líderes.
        </p>
      </section>

      {featured && (
        <Link
          to="/blog/$slug"
          params={{ slug: featured.slug }}
          className="block rounded-2xl bg-primary p-8 text-primary-foreground transition-transform hover:-translate-y-1 md:p-12"
        >
          {featured.coverImage && <img src={featured.coverImage} alt={featured.coverAlt ?? ""} width="1200" height="675" loading="eager" className="mb-6 aspect-video w-full rounded-xl object-cover" />}
          <span className="text-sm font-semibold uppercase tracking-wider opacity-80">Destaque · {featured.category}</span>
          <h2 className="mt-3 font-serif text-3xl md:text-5xl">{featured.title}</h2>
          <p className="mt-4 max-w-2xl text-lg opacity-90">{featured.description}</p>
          <p className="mt-6 text-sm opacity-75">{featured.verse} · {featured.readMinutes} min de leitura</p>
        </Link>
      )}

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {rest.map((p) => (
          <Link
            key={p.slug}
            to="/blog/$slug"
            params={{ slug: p.slug }}
            className="rounded-2xl border bg-card p-7 transition-colors hover:border-primary"
          >
            {p.coverImage && <img src={p.coverImage} alt={p.coverAlt ?? ""} width="1200" height="675" loading="lazy" className="mb-5 aspect-video w-full rounded-xl object-cover" />}
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">{p.category}</span>
            <h3 className="mt-2 font-serif text-2xl">{p.title}</h3>
            <p className="mt-3 text-muted-foreground">{p.description}</p>
            <p className="mt-5 text-sm text-muted-foreground">{formatDate(p.date)} · {p.readMinutes} min</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
