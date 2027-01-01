import { loteDetails } from "../../lib/chama-lote-dezembro";
import { newBiblePosts, newStudySummaries } from "../../lib/chama-viva-estudos-16-17";
import { studyCtaCopy, studySummaries } from "../../lib/chama-viva-estudos-dezembro";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getPost, formatDate, posts, type Block } from "../../lib/posts";

// Sincronização do artefato de produção: recompilação solicitada após o commit 596d382 (sem alteração de comportamento).
const siteOrigin = "https://www.bibliavivaglobal.com";
const courseUrl = "https://go.hotmart.com/M107871308V";
const newCourseUrl = "https://go.hotmart.com/U81311998F";
const newCourseSlugs = new Set([
  "como-ler-a-biblia-de-genesis-a-apocalipse",
  "como-entender-contexto-de-um-livro-biblico",
  "como-usar-referencias-cruzadas-na-biblia",
  "como-comparar-traducoes-da-biblia",
  "como-criar-rotina-de-estudo-biblico",
  "como-estudar-poesia-biblica-salmo-121",
  "antigo-e-novo-testamento-aliancas-hebreus-8",
  "como-ler-genealogias-biblicas-mateus-1",
  "como-estudar-cartas-biblicas-filemom",
  "como-interpretar-simbolos-profeticos-daniel-7",
  "pregacao-sobre-oracao-de-ana-1-samuel-1",
  "pregacao-sobre-mulher-samaritana-joao-4",
  "esboco-pregacao-jesus-lava-os-pes-joao-13",
  "sermao-sobre-amor-1-corintios-13",
  "esboco-pregacao-sal-e-luz-mateus-5",
  "estudo-biblico-livro-de-rute-rute-1",
  "estudo-biblico-tiago-1-provacoes-sabedoria",
  "estudo-biblico-joao-15-videira-verdadeira",
  "estudo-biblico-atos-4-oracao-e-ousadia",
  "estudo-biblico-salmo-73-fe-em-meio-a-injustica",
  "genesis-1-criacao-estudo-biblico",
  "exodo-20-dez-mandamentos-explicado",
  "lucas-15-filho-prodigo-explicado",
  "romanos-8-espirito-vida-biblia",
  "apocalipse-21-novos-ceus-nova-terra",
]);

const newStudySlugs = new Set(newBiblePosts.map((post) => post.slug));
const affiliateStudySlugs = new Set([
  ...Object.keys(loteDetails),
  ...newStudySlugs,
  "salmo-23-explicado-senhor-meu-pastor",
  "joao-3-nascer-de-novo-explicado",
  "atos-2-pentecostes-explicado",
  "isaias-53-servo-sofredor-explicado",
  "genesis-22-abraao-isaque-deus-provera",
  "salmo-37-explicado-entrega-teu-caminho",
  "salmo-20-explicado-dia-da-angustia",
  "isaias-41-explicado-nao-temas-eu-te-ajudo",
  "mateus-7-explicado-casa-sobre-a-rocha",
  "lucas-18-explicado-oracao-sem-desanimar",
  "salmo-139-explicado-deus-me-conhece",
  "isaias-43-explicado-eis-que-faco-coisa-nova",
  "joao-10-explicado-bom-pastor",
  "jeremias-29-explicado-planos-de-paz",
  "salmo-19-explicado-ceus-declaram-gloria",
]);
const chamaVivaCtaSlugs = new Set([
  "genesis-1-criacao-estudo-biblico",
  "exodo-20-dez-mandamentos-explicado",
  "lucas-15-filho-prodigo-explicado",
  "romanos-8-espirito-vida-biblia",
  "apocalipse-21-novos-ceus-nova-terra",
]);
const chamaVivaAffiliateDisclosure =
  "Confira preço e condições na página oficial. O Chama Viva pode receber comissão sem custo adicional para você.";
const chamaVivaCta = {
  top: {
    heading: "Conheça a Bíblia inteira",
    body: "Quer parar de ler a Bíblia em pedaços soltos e entender a história inteira, de Gênesis a Apocalipse? Conheça o caminho completo:",
    label: "QUERO CONHECER A BÍBLIA DE CAPA A CAPA",
  },
  middle: {
    heading: "Entenda a história além deste tema",
    body: "Esse tema é só uma parte de uma história muito maior. Quem conhece a Bíblia de capa a capa enxerga o que os outros não veem:",
    label: "VER COMO FUNCIONA",
  },
  end: {
    heading: "Continue sua leitura com direção",
    body: "Não deixe sua leitura parar no meio de novo. Comece hoje a conhecer a Bíblia inteira, livro por livro, sem se perder:",
    label: "COMEÇAR AGORA",
  },
};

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

    [
      "lucas-2-explicado-nascimento-de-jesus",
      "isaias-9-explicado-menino-nos-nasceu",
      "joao-1-explicado-verbo-se-fez-carne",
      "mateus-2-explicado-magos-estrela-belem",
      "salmo-100-explicado-entrai-com-gratidao",
      "salmo-139-explicado-deus-me-conhece",
      "isaias-43-explicado-eis-que-faco-coisa-nova",
      "joao-10-explicado-bom-pastor",
      "jeremias-29-explicado-planos-de-paz",
      "salmo-19-explicado-ceus-declaram-gloria",
    ].forEach((slug) => newCourseSlugs.add(slug));
    [
      "lucas-2-explicado-nascimento-de-jesus",
      "isaias-9-explicado-menino-nos-nasceu",
      "joao-1-explicado-verbo-se-fez-carne",
      "mateus-2-explicado-magos-estrela-belem",
      "salmo-100-explicado-entrai-com-gratidao",
    ].forEach((slug) => affiliateStudySlugs.add(slug));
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
      keywords: loaderData.focusKeyword
        ? [loaderData.focusKeyword, ...(loaderData.secondaryKeywords ?? [])]
        : undefined,
      author: loaderData.author
        ? { "@type": "Person", name: loaderData.author }
        : { "@type": "Organization", name: "Chama Viva" },
      publisher: { "@type": "Organization", name: "Chama Viva" },
    };

    return {
      meta: [
        { title: `${loaderData.seoTitle ?? loaderData.title} — Chama Viva` },
        { name: "description", content: loaderData.description },
        ...(loaderData.focusKeyword
          ? [
              {
                name: "keywords",
                content: [loaderData.focusKeyword, ...(loaderData.secondaryKeywords ?? [])].join(", "),
              },
            ]
          : []),
        { property: "og:title", content: loaderData.seoTitle ?? loaderData.title },
        { property: "og:description", content: loaderData.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: canonical },
        { property: "article:published_time", content: loaderData.date },
        { name: "twitter:card", content: image ? "summary_large_image" : "summary" },
        ...(image
          ? [
              { property: "og:image", content: image },
              { name: "twitter:image", content: image },
            ]
          : []),
      ],
      links: [{ rel: "canonical", href: canonical }],
      scripts: [
        { type: "application/ld+json", children: JSON.stringify(articleData) },
        ...(loaderData.faqItems?.length
          ? [
              {
                type: "application/ld+json",
                children: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: loaderData.faqItems.map(({ question, answer }) => ({
                    "@type": "Question",
                    name: question,
                    acceptedAnswer: { "@type": "Answer", text: answer },
                  })),
                }),
              },
            ]
          : []),
      ],
    };
  },
  component: PostPage,
  notFoundComponent: () => (
    <main className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="font-serif text-3xl">Artigo não encontrado</h1>
      <Link to="/" className="mt-6 inline-block text-primary underline">
        Voltar ao início
      </Link>
    </main>
  ),
  errorComponent: () => (
    <main className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="font-serif text-3xl">Não foi possível abrir este artigo</h1>
      <Link to="/" className="mt-6 inline-block text-primary underline">
        Voltar ao início
      </Link>
    </main>
  ),
});

function Content({ block }: { block: Block }) {
  if (block.type === "p" && block.text.includes("Resumo em cinco linhas:")) {
    const [intro = "", summaryWithLabel = ""] = block.text.split("Resumo em cinco linhas:");
    const lines = summaryWithLabel.trim().split(/(?<=\.)\s+(?=[A-ZÁÉÍÓÚÂÊÔÃÕÇ])/u);
    return (
      <>
        {intro.trim() && <p className="mt-5 text-left text-lg leading-relaxed whitespace-pre-line">{intro.trim()}</p>}
        <section className="my-8 rounded-xl bg-secondary p-6" aria-label="Resumo final em cinco linhas">
          <h2 className="font-serif text-xl">Resumo em cinco linhas</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5">
            {lines.map((line, index) => (
              <li key={index} className="leading-relaxed">
                {line}
              </li>
            ))}
          </ol>
        </section>
      </>
    );
  }
  if (block.type === "p") {
    const parts = block.text.split(/(\[[^\]]+\]\([^)]+\))/g);
    return (
      <p className="mt-5 text-left text-lg leading-relaxed">
        {parts.map((part, index) => {
          const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
          return match ? (
            <a key={index} href={match[2]} className="font-semibold text-primary underline underline-offset-4">
              {match[1]}
            </a>
          ) : (
            part
          );
        })}
      </p>
    );
  }
  switch (block.type) {
    case "h2":
      return (
        <h2 id={headingId(block.text)} className="mt-12 scroll-mt-24 text-left font-serif text-2xl md:text-3xl">
          {block.text}
        </h2>
      );
    case "link":
      return (
        <p className="mt-5 text-left text-lg leading-relaxed">
          <a href={block.url} className="font-semibold text-primary underline underline-offset-4">
            {block.text}
          </a>
        </p>
      );
    case "image":
      return (
        <figure className="my-8">
          <img src={block.src} alt={block.alt} loading="lazy" className="h-auto w-full rounded-xl" />
          <figcaption className="mt-2 text-center text-sm text-muted-foreground">{block.caption}</figcaption>
        </figure>
      );
    case "quote":
      return (
        <blockquote className="my-8 border-l-4 border-primary bg-secondary px-6 py-5 text-left font-serif text-xl italic">
          “{block.text}”
          <cite className="mt-2 block text-sm not-italic font-sans font-semibold text-primary">{block.ref}</cite>
        </blockquote>
      );
    case "center":
      return (
        <div className="my-8 rounded-xl bg-secondary px-6 py-5 text-center">
          <p className="font-serif text-lg leading-relaxed">{block.text}</p>
        </div>
      );
    case "table":
      return (
        <div className="my-8 overflow-x-auto rounded-xl border" role="region" aria-label={block.caption} tabIndex={0}>
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <caption className="px-4 py-3 text-center font-semibold">{block.caption}</caption>
            <thead className="bg-secondary">
              <tr>
                {block.headers.map((header) => (
                  <th key={header} scope="col" className="border px-4 py-3 font-semibold">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex} className="odd:bg-background even:bg-secondary/40">
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex} className="border px-4 py-3 align-top leading-relaxed">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "steps":
      return (
        <section className="my-10 rounded-2xl bg-secondary p-6 text-left md:p-8" aria-label="Guia prático">
          <h2 className="text-center font-serif text-2xl">Guia prático</h2>
          <ol className="mt-5 space-y-4">
            {block.items.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground"
                >
                  {i + 1}
                </span>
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
      return null;
  }
}

const courseCtaCopy: Record<
  string,
  {
    top: { heading: string; body: string; label: string; disclosure: string };
    middle: { heading: string; body: string; label: string };
    end: { heading: string; body: string; label: string };
  }
> = {
  "como-estudar-poesia-biblica-salmo-121": {
    top: {
      heading: "Quer estudar a Bíblia com mais direção?",
      body: "Conheça o curso online Conheça Sua Bíblia de Capa a Capa e avalie se uma trilha de aulas em vídeo, organizada de Gênesis a Apocalipse, combina com seu jeito de aprender.",
      label: "Conhecer o curso bíblico",
      disclosure:
        "Este é um link de afiliado. Se você comprar por ele, o responsável por este conteúdo pode receber comissão. Confira as informações e condições atuais na Hotmart.",
    },
    middle: {
      heading: "Transforme curiosidade em estudo organizado",
      body: "Se deseja continuar além deste guia sobre poesia, veja a proposta do curso e compare-a com seus objetivos. A leitura pessoal e o contexto de cada passagem continuam essenciais.",
      label: "Ver a proposta do curso",
    },
    end: {
      heading: "Escolha seu próximo passo de leitura",
      body: "Consulte os detalhes atualizados na página oficial e decida com calma se o curso atende ao que você quer estudar.",
      label: "Consultar na Hotmart",
    },
  },
  "antigo-e-novo-testamento-aliancas-hebreus-8": {
    top: {
      heading: "Aprofunde sua leitura da história bíblica",
      body: "Conheça o curso online Conheça Sua Bíblia de Capa a Capa e avalie se uma trilha em vídeo, organizada de Gênesis a Apocalipse, corresponde ao seu plano de estudo.",
      label: "Conhecer o curso bíblico",
      disclosure:
        "Este CTA usa link de afiliado. Uma compra por ele pode gerar comissão ao responsável pelo conteúdo. Verifique a oferta e as condições vigentes na Hotmart.",
    },
    middle: {
      heading: "Continue conectando os livros bíblicos",
      body: "Uma trilha organizada pode ser um recurso complementar. Confira o conteúdo e decida se ele combina com a forma como você deseja estudar as Escrituras.",
      label: "Examinar a oferta atual",
    },
    end: {
      heading: "Compare a proposta com seus objetivos",
      body: "Leia as informações atuais na página oficial antes de decidir. O curso é uma opção comercial, não uma exigência para compreender a Bíblia.",
      label: "Avaliar o curso na Hotmart",
    },
  },
  "como-ler-genealogias-biblicas-mateus-1": {
    top: {
      heading: "Uma trilha para acompanhar a Bíblia inteira",
      body: "Se quer compreender como as passagens se conectam ao longo dos livros, conheça a apresentação do curso online Conheça Sua Bíblia de Capa a Capa.",
      label: "Ver o curso bíblico",
      disclosure:
        "Transparência: este artigo contém link de afiliado. Uma compra pelo link pode gerar comissão ao responsável pelo conteúdo. Confira detalhes atuais na Hotmart.",
    },
    middle: {
      heading: "Siga estudando para além de Mateus 1",
      body: "Considere se a trilha em vídeo do curso corresponde aos livros e às perguntas que você deseja estudar. Confira o conteúdo na página oficial.",
      label: "Conhecer a proposta",
    },
    end: {
      heading: "Seu próximo recurso depende do seu objetivo",
      body: "Consulte o formato e as condições atualizadas e avalie com calma se o curso é adequado para você.",
      label: "Consultar a oferta",
    },
  },
  "como-estudar-cartas-biblicas-filemom": {
    top: {
      heading: "Quer uma trilha mais ampla de estudo bíblico?",
      body: "Conheça o curso online Conheça Sua Bíblia de Capa a Capa e examine se o formato em vídeo e a proposta de estudo bíblico dialogam com sua rotina.",
      label: "Conhecer o curso",
      disclosure:
        "Este link é de afiliado: uma compra pode gerar comissão ao responsável por este artigo. Os detalhes comerciais devem ser conferidos na página atual da Hotmart.",
    },
    middle: {
      heading: "Continue lendo os livros em contexto",
      body: "O curso pode ser avaliado como recurso complementar para organizar o estudo; ele não substitui a leitura direta, a reflexão e o diálogo comunitário.",
      label: "Ver detalhes atuais",
    },
    end: {
      heading: "Avalie antes de se inscrever",
      body: "Confira conteúdo, formato e condições na página oficial. Decida apenas depois de comparar a oferta com seus objetivos.",
      label: "Consultar na Hotmart",
    },
  },
  "como-interpretar-simbolos-profeticos-daniel-7": {
    top: {
      heading: "Estude a Bíblia com uma sequência organizada",
      body: "Conheça o curso online Conheça Sua Bíblia de Capa a Capa e veja se a proposta de aulas em vídeo, de Gênesis a Apocalipse, combina com o aprofundamento que procura.",
      label: "Conhecer o curso bíblico",
      disclosure:
        "Aviso de transparência: o link é afiliado e pode gerar comissão ao responsável por este conteúdo. Consulte informações e condições atuais na Hotmart.",
    },
    middle: {
      heading: "Continue pesquisando com atenção ao contexto",
      body: "Confira se o curso oferece a abordagem de estudo que você busca. Avalie a proposta como uma opção comercial complementar, sem promessa de resultado automático.",
      label: "Examinar a proposta",
    },
    end: {
      heading: "Decida com informação atualizada",
      body: "Acesse a página oficial para verificar o conteúdo e as condições vigentes e decida se o curso atende aos seus planos.",
      label: "Ver oferta na Hotmart",
    },
  },
  "como-preparar-sermao-biblico-passo-a-passo": {
    top: {
      heading: "Formação para aprofundar a preparação bíblica",
      body: "Consulte o programa do Curso Manual Completo Pregador Vocacionado e veja se os módulos dialogam com seu plano de estudo.",
      label: "Consultar programa e conteúdo",
      disclosure:
        "Aviso: este artigo contém link de afiliado. Uma compra pode gerar comissão ao responsável pelo conteúdo. Confira as condições vigentes na Hotmart.",
    },
    middle: {
      heading: "Leve o estudo para uma trilha organizada",
      body: "Compare o conteúdo do manual com as perguntas que surgiram durante sua leitura bíblica.",
      label: "Examinar a formação",
    },
    end: {
      heading: "Escolha seu próximo recurso com critério",
      body: "Veja currículo, acesso e preço antes de decidir se essa formação complementa sua preparação.",
      label: "Ver detalhes atualizados",
    },
  },
  "como-montar-esboco-de-pregacao-pentecostal": {
    top: {
      heading: "Uma referência para estudar a construção do sermão",
      body: "Avalie se o Curso Manual Completo Pregador Vocacionado oferece os tópicos de estrutura que você procura.",
      label: "Ver os tópicos do curso",
      disclosure:
        "Transparência: o link é afiliado e pode gerar comissão, sem custo adicional indicado ao comprador. Consulte a página oficial para as condições atuais.",
    },
    middle: {
      heading: "Compare o manual com suas necessidades de estrutura",
      body: "Confira se a grade aborda organização de mensagens e comunicação bíblica de modo adequado ao seu objetivo.",
      label: "Conferir a grade",
    },
    end: {
      heading: "Decida depois de examinar a proposta",
      body: "Considere o conteúdo e as condições oficiais para saber se esse material faz sentido para você.",
      label: "Avaliar na Hotmart",
    },
  },
  "como-pregar-pela-primeira-vez-sem-medo": {
    top: {
      heading: "Apoio de estudo para quem está começando",
      body: "Conheça o programa do Curso Manual Completo Pregador Vocacionado e avalie se acompanha sua etapa atual.",
      label: "Conhecer a proposta",
      disclosure:
        "Este conteúdo inclui recomendação afiliada. Se houver compra pelo link, o responsável poderá receber comissão. A decisão e a consulta das condições ficam com você.",
    },
    middle: {
      heading: "Sua experiência também pode incluir formação",
      body: "Veja os módulos e decida se o formato combina com seu tempo, seu orçamento e sua caminhada na igreja.",
      label: "Ver módulos e formato",
    },
    end: {
      heading: "Sem pressa: confira antes de comprar",
      body: "A página oficial traz os detalhes atuais do curso para você comparar com outras opções.",
      label: "Consultar a página oficial",
    },
  },
  "pregacao-com-uncao-e-estudo-biblico": {
    top: {
      heading: "Examine a formação à luz das suas convicções",
      body: "Leia o conteúdo do Curso Manual Completo Pregador Vocacionado e verifique se corresponde à sua perspectiva e às suas necessidades.",
      label: "Examinar o conteúdo",
      disclosure:
        "Nota de afiliado: este link pode gerar comissão para o responsável pelo artigo. A recomendação não substitui seu discernimento; confira os dados atuais na página oficial.",
    },
    middle: {
      heading: "Formação é recurso, não medida de unção",
      body: "Analise a grade como uma ferramenta possível de estudo, sem tratá-la como promessa de resultado espiritual.",
      label: "Revisar a grade",
    },
    end: {
      heading: "Veja se o material serve à sua jornada",
      body: "Consulte condições, currículo e formato diretamente na Hotmart e decida com liberdade.",
      label: "Abrir informações atuais",
    },
  },
  "curso-de-pregacao-como-escolher-formacao": {
    top: {
      heading: "Inclua esta opção na sua comparação",
      body: "Consulte currículo, formato, suporte e preço do Curso Manual Completo Pregador Vocacionado antes de avaliar a compra.",
      label: "Adicionar à comparação",
      disclosure:
        "Este é um link de afiliado: uma compra feita por ele pode gerar comissão ao autor do artigo. Confira preço e regras atualizados na página da Hotmart.",
    },
    middle: {
      heading: "Compare o que será entregue",
      body: "Use os critérios deste guia para examinar o curso, inclusive acesso, suporte e adequação ao seu objetivo.",
      label: "Checar dados oficiais",
    },
    end: {
      heading: "A decisão final é sua",
      body: "Considere o investimento com calma e confirme todos os termos diretamente com a plataforma.",
      label: "Conferir preço e condições",
    },
  },
  "como-preparar-pregacao-evangelistica-apelo-biblico": {
    top: {
      heading: "Estude também a preparação do pregador",
      body: "Veja se o Curso Manual Completo Pregador Vocacionado corresponde ao tipo de formação bíblica que você procura.",
      label: "Analisar conteúdo e proposta",
      disclosure:
        "Este artigo contém link de afiliado e pode gerar comissão ao responsável pelo conteúdo. Confira currículo, preço e condições atuais na Hotmart.",
    },
    middle: {
      heading: "Um recurso possível para sua jornada de estudo",
      body: "Compare os módulos com as necessidades práticas de comunicação e preparo que você identificou.",
      label: "Conferir a proposta do curso",
    },
    end: {
      heading: "Decida com informação e liberdade",
      body: "Leia os detalhes oficiais e escolha no seu tempo se essa opção serve ao seu objetivo.",
      label: "Ver informações atualizadas",
    },
  },
  "como-pregar-culto-de-jovens-mensagem-biblica": {
    top: {
      heading: "Continue desenvolvendo sua preparação bíblica",
      body: "Consulte o programa do Curso Manual Completo Pregador Vocacionado e avalie se atende à sua etapa de aprendizado.",
      label: "Examinar o programa",
      disclosure:
        "Transparência: este link é de afiliado e uma compra pode gerar comissão ao autor. Consulte os termos atuais na página oficial da Hotmart.",
    },
    middle: {
      heading: "Compare a formação com seu contexto",
      body: "Veja se a estrutura do material oferece temas que dialogam com sua prática de estudo e comunicação.",
      label: "Ver módulos e formato",
    },
    end: {
      heading: "Escolha sem pressa",
      body: "Confira preço, acesso e condições na página oficial antes de tomar sua decisão.",
      label: "Consultar detalhes oficiais",
    },
  },
  "como-pregar-em-velorio-cristao-consolo-biblico": {
    top: {
      heading: "Aprofunde seu preparo para comunicar com cuidado",
      body: "Se busca uma formação em pregação, avalie o conteúdo do Curso Manual Completo Pregador Vocacionado com atenção às suas necessidades.",
      label: "Conhecer a proposta",
      disclosure:
        "Este artigo inclui link de afiliado. Uma compra pelo link pode gerar comissão ao responsável; verifique preço e condições na Hotmart.",
    },
    middle: {
      heading: "Formação pode apoiar o estudo, não substituir presença",
      body: "Examine o programa como uma ferramenta complementar de preparo e compare com outras opções.",
      label: "Revisar conteúdo e acesso",
    },
    end: {
      heading: "Avalie o investimento com calma",
      body: "Confirme o que está incluído e escolha apenas se fizer sentido para seu momento.",
      label: "Ver condições vigentes",
    },
  },
  "pregacao-culto-de-oracao-perseveranca-biblica": {
    top: {
      heading: "Organize sua caminhada de estudo ministerial",
      body: "Veja se o Curso Manual Completo Pregador Vocacionado oferece conteúdos úteis para o que você deseja aprofundar.",
      label: "Conferir os temas",
      disclosure:
        "Aviso de afiliado: o link pode gerar comissão para o responsável pelo artigo. Confira as informações e condições atuais na página da Hotmart.",
    },
    middle: {
      heading: "Examine a formação como recurso complementar",
      body: "Compare a proposta com seus objetivos de estudo, tempo disponível e orçamento.",
      label: "Avaliar a proposta",
    },
    end: {
      heading: "Decida depois de consultar os detalhes",
      body: "A página oficial informa os termos atuais; leia-os antes de comprar.",
      label: "Ver currículo e condições",
    },
  },
  "como-planejar-serie-de-pregacoes-sem-repetir-temas": {
    top: {
      heading: "Uma opção para aprofundar sua formação em pregação",
      body: "Consulte a proposta do Curso Manual Completo Pregador Vocacionado e compare-a com seu plano de desenvolvimento ministerial.",
      label: "Comparar com meu objetivo",
      disclosure:
        "Este conteúdo contém link de afiliado e pode gerar comissão ao autor. Verifique o currículo, preço e termos vigentes diretamente na Hotmart.",
    },
    middle: {
      heading: "Veja se a sequência de estudos combina com você",
      body: "Analise os tópicos, o formato e os recursos disponíveis antes de decidir.",
      label: "Consultar módulos e acesso",
    },
    end: {
      heading: "Sua decisão pode esperar até ficar clara",
      body: "Confira os dados oficiais e avalie o investimento com tranquilidade.",
      label: "Examinar condições atuais",
    },
  },
  "como-pregar-parabolas-de-jesus-sem-forcar-alegorias": {
    top: {
      heading: "Aprofunde seu método de estudo bíblico",
      body: "Veja se o Curso Manual Completo Pregador Vocacionado inclui conteúdos de interpretação e preparo que combinam com seu plano de aprendizado.",
      label: "Consultar conteúdo do curso",
      disclosure:
        "Este artigo contém link de afiliado. Uma compra pelo link pode gerar comissão ao responsável pelo conteúdo; confira as condições atuais na Hotmart.",
    },
    middle: {
      heading: "Uma ferramenta possível para complementar o estudo",
      body: "Compare os módulos com os critérios de interpretação apresentados neste guia.",
      label: "Comparar os módulos",
    },
    end: {
      heading: "Escolha com contexto e tranquilidade",
      body: "Consulte a grade e as condições atuais para decidir se a formação se encaixa no seu momento.",
      label: "Ver detalhes na Hotmart",
    },
  },
  "pregacao-para-culto-de-santa-ceia-mensagem-biblica": {
    top: {
      heading: "Prepare-se com estudo e responsabilidade pastoral",
      body: "Conheça o programa do Curso Manual Completo Pregador Vocacionado e avalie se ele apoia seus objetivos de formação bíblica.",
      label: "Examinar o programa",
      disclosure:
        "Este artigo contém link de afiliado e pode gerar comissão ao responsável. Preço e condições devem ser conferidos na página oficial.",
    },
    middle: {
      heading: "Formação complementar para servir melhor",
      body: "Use os critérios deste artigo para avaliar se o curso dialoga com sua realidade ministerial.",
      label: "Ver temas e formato",
    },
    end: {
      heading: "Compare antes de tomar sua decisão",
      body: "Consulte currículo, acesso e condições atuais sem associar a compra a resultados espirituais.",
      label: "Consultar página oficial",
    },
  },
  "como-pregar-sobre-dons-espirituais-1-corintios-12-14": {
    top: {
      heading: "Estude pregação com base bíblica e clareza",
      body: "Confira se o Curso Manual Completo Pregador Vocacionado oferece recursos que apoiem sua jornada de estudo e comunicação.",
      label: "Conhecer a proposta",
      disclosure:
        "Aviso de afiliado: uma compra por este link pode gerar comissão ao autor. Consulte os dados atualizados diretamente na Hotmart.",
    },
    middle: {
      heading: "Avalie o curso como recurso de aprendizado",
      body: "Compare o programa com as necessidades de estudo, contexto e aplicação que você identificou.",
      label: "Revisar o programa",
    },
    end: {
      heading: "Decida com liberdade e informação",
      body: "Veja o que está incluído, o formato e o investimento antes de escolher.",
      label: "Conferir condições",
    },
  },
  "pregacao-para-culto-de-batismo-nas-aguas": {
    top: {
      heading: "Continue desenvolvendo sua preparação para pregar",
      body: "Consulte os módulos do Curso Manual Completo Pregador Vocacionado e verifique se correspondem às suas necessidades.",
      label: "Ver módulos do curso",
      disclosure:
        "Este conteúdo tem link de afiliado; a compra pode gerar comissão ao responsável. Confira preço e regras vigentes na página oficial.",
    },
    middle: {
      heading: "Uma opção de estudo para comparar",
      body: "Avalie a proposta junto dos critérios bíblicos e pastorais deste guia.",
      label: "Analisar a proposta",
    },
    end: {
      heading: "Confira os detalhes antes de decidir",
      body: "A página oficial apresenta as condições atuais. Leia com calma e escolha sem pressão.",
      label: "Consultar a Hotmart",
    },
  },
  "como-discernir-chamado-para-pregar-guia-biblico": {
    top: {
      heading: "Conheça uma ferramenta de estudo para pregadores",
      body: "Avalie o Curso Manual Completo Pregador Vocacionado como possível apoio de aprendizado, sem tratá-lo como confirmação de chamado.",
      label: "Examinar a formação",
      disclosure:
        "Este artigo contém link de afiliado e pode gerar comissão ao responsável. A formação é um recurso de estudo, não garantia de vocação, ministério ou resultado.",
    },
    middle: {
      heading: "Formação ajuda a aprender, mas não decide sua vocação",
      body: "Compare o conteúdo do curso com seus objetivos, orçamento e orientação pastoral.",
      label: "Conferir o conteúdo",
    },
    end: {
      heading: "Faça sua escolha no seu tempo",
      body: "Confira formato, acesso, suporte e condições atuais antes de comprar.",
      label: "Ver informações oficiais",
    },
  },
  "como-pregar-2-timoteo-4-pregacao-fiel": {
    top: {
      heading: "Aprofunde sua preparação para ensinar com paciência",
      body: "Consulte o Curso Manual Completo Pregador Vocacionado e avalie se seus conteúdos apoiam o estudo e a comunicação da Palavra.",
      label: "Examinar o conteúdo do curso",
      disclosure:
        "Transparência: este é um link de afiliado e uma compra pode gerar comissão ao responsável pelo conteúdo. O curso é um recurso de estudo, não garantia de unção, crescimento espiritual ou resultado ministerial.",
    },
    middle: {
      heading: "Formação para revisar método e tom pastoral",
      body: "Compare os módulos com sua necessidade de explicar o texto, corrigir com mansidão e perseverar no ensino.",
      label: "Consultar módulos e formato",
    },
    end: {
      heading: "Escolha seu próximo recurso com liberdade",
      body: "Confira currículo, preço, acesso e condições atuais na Hotmart antes de decidir; nenhuma formação substitui a Bíblia ou a igreja local.",
      label: "Ver informações oficiais",
    },
  },
  "como-pregar-jonas-4-compaixao-de-deus": {
    top: {
      heading: "Continue estudando com contexto e sensibilidade pastoral",
      body: "Veja se o Curso Manual Completo Pregador Vocacionado oferece uma trilha útil para organizar sua preparação bíblica.",
      label: "Conhecer a proposta de estudo",
      disclosure:
        "Aviso de afiliado: uma compra por este link pode gerar comissão ao autor. A formação não garante transformação espiritual, chamado ou resultado no ministério; confira as condições na Hotmart.",
    },
    middle: {
      heading: "Compare o curso com seu plano de aprendizado",
      body: "Analise conteúdo, formato e acessibilidade como recursos possíveis para estudar narrativas e aplicações pastorais.",
      label: "Avaliar a formação",
    },
    end: {
      heading: "Decida sem associar estudo a promessas espirituais",
      body: "Consulte os detalhes oficiais e escolha com calma se o material complementa sua leitura bíblica e orientação pastoral.",
      label: "Conferir detalhes atuais",
    },
  },
  "pregacao-salmo-126-esperanca-apos-perdas": {
    top: {
      heading: "Um recurso para organizar sua preparação bíblica",
      body: "Consulte o Curso Manual Completo Pregador Vocacionado e veja se a proposta ajuda no estudo e na estrutura de mensagens pastorais.",
      label: "Ver conteúdo e formato",
      disclosure:
        "Este artigo contém link de afiliado e pode gerar comissão ao responsável. O curso não garante cura, restauração ou qualquer resultado espiritual; verifique preço e condições na Hotmart.",
    },
    middle: {
      heading: "Formação complementar, sem atalhos",
      body: "Compare os temas do curso com seu objetivo de estudar contexto, salmos e aplicações responsáveis.",
      label: "Examinar os módulos",
    },
    end: {
      heading: "Avalie com calma e informação",
      body: "Leia currículo, acesso e condições oficiais antes de decidir se essa opção combina com seu momento.",
      label: "Consultar a Hotmart",
    },
  },
  "como-pregar-atos-27-esperanca-na-crise": {
    top: {
      heading: "Desenvolva seu estudo de narrativas bíblicas",
      body: "Conheça o Curso Manual Completo Pregador Vocacionado e avalie se seus conteúdos apoiam sua preparação para ensinar com clareza.",
      label: "Analisar a proposta",
      disclosure:
        "Nota de transparência: o link é afiliado e pode gerar comissão ao autor. A compra não garante liderança, unção ou resultado espiritual; consulte os termos atuais na Hotmart.",
    },
    middle: {
      heading: "Compare recursos para sua rotina de estudo",
      body: "Veja módulos, formato e suporte como possíveis auxílios para estudar contexto, estrutura e aplicação.",
      label: "Conferir o programa",
    },
    end: {
      heading: "Faça uma escolha informada",
      body: "Confira preço, acesso e condições na página oficial antes de comprar, sem pressão ou promessa de desfecho espiritual.",
      label: "Ver condições oficiais",
    },
  },
  "sermao-sobre-mefibosete-2-samuel-9": {
    top: {
      heading: "Aprofunde sua formação para servir com cuidado",
      body: "Avalie se o Curso Manual Completo Pregador Vocacionado oferece conteúdos úteis para sua preparação bíblica e comunicação.",
      label: "Examinar o curso",
      disclosure:
        "Este é um link de afiliado; uma compra pode gerar comissão ao responsável. O curso não garante chamado, inclusão ou resultado espiritual. Confira currículo e condições na Hotmart.",
    },
    middle: {
      heading: "Uma opção de estudo para comparar",
      body: "Analise o programa à luz das suas necessidades e dos critérios de contexto, dignidade e aplicação apresentados aqui.",
      label: "Revisar conteúdo e acesso",
    },
    end: {
      heading: "Decida no seu tempo",
      body: "Consulte os dados atualizados na página oficial e escolha livremente se a formação serve ao seu objetivo.",
      label: "Ver detalhes na Hotmart",
    },
  },
  "como-ler-a-biblia-de-genesis-a-apocalipse": {
    top: {
      heading: "Conheça uma trilha de estudo bíblico",
      body: "Veja a proposta atual do curso Conheça a Bíblia de Capa a Capa e avalie se ela combina com seu objetivo de percorrer as Escrituras.",
      label: "Consultar a oferta atual",
      disclosure:
        "Este artigo contém link de afiliado; uma compra pode gerar comissão ao responsável. Confira conteúdo e condições diretamente na página oficial.",
    },
    middle: {
      heading: "Um recurso possível para organizar sua leitura",
      body: "Compare a estrutura do curso com o ritmo e o plano de leitura apresentados neste guia.",
      label: "Ver detalhes do curso",
    },
    end: {
      heading: "Decida com informação e liberdade",
      body: "Consulte a oferta vigente e confira preço, formato e termos antes de decidir. O curso não substitui a leitura pessoal da Bíblia.",
      label: "Avaliar na Hotmart",
    },
  },
  "como-entender-contexto-de-um-livro-biblico": {
    top: {
      heading: "Explore uma trilha para conhecer a Bíblia",
      body: "Consulte a proposta do curso Conheça a Bíblia de Capa a Capa e veja se ela atende suas metas de estudo.",
      label: "Conhecer a proposta",
      disclosure:
        "Transparência: o link é afiliado e pode gerar comissão. Confirme todos os dados comerciais na página atual.",
    },
    middle: {
      heading: "Compare a oferta com seu método de estudo",
      body: "Avalie se a sequência oferecida corresponde às perguntas que você quer investigar ao estudar os livros bíblicos.",
      label: "Conferir a oferta",
    },
    end: {
      heading: "Confira as informações vigentes",
      body: "Leia a descrição e os termos oficiais antes de comprar. A indicação é comercial e não promete resultados espirituais.",
      label: "Ver a página oficial",
    },
  },
  "como-usar-referencias-cruzadas-na-biblia": {
    top: {
      heading: "Uma opção para ampliar seu panorama bíblico",
      body: "Veja a oferta atual do curso Conheça a Bíblia de Capa a Capa e avalie se faz sentido para seu plano de aprendizado.",
      label: "Examinar o curso",
      disclosure:
        "Este é um link de afiliado e pode gerar comissão ao blog se houver compra. Confira a oferta e as condições atuais.",
    },
    middle: {
      heading: "Organize seus próximos passos de estudo",
      body: "Compare a trilha comercial com os recursos e perguntas que este guia apresenta.",
      label: "Consultar conteúdo e condições",
    },
    end: {
      heading: "Decida após consultar os termos",
      body: "Verifique preço, formato e demais detalhes na página atual. O curso é um recurso possível, não uma garantia de compreensão automática.",
      label: "Avaliar a oferta",
    },
  },
  "como-comparar-traducoes-da-biblia": {
    top: {
      heading: "Continue seu percurso de estudo bíblico",
      body: "Conheça a proposta atual do curso e confira se ela se encaixa no seu objetivo de compreender os livros da Bíblia.",
      label: "Ver a proposta atual",
      disclosure:
        "Aviso de afiliado: a compra por este link pode gerar comissão ao responsável. Consulte os detalhes diretamente na página oficial.",
    },
    middle: {
      heading: "Avalie a trilha junto com seus recursos",
      body: "Considere se uma sequência organizada complementa a leitura e a comparação de traduções que você já faz.",
      label: "Conferir a oferta",
    },
    end: {
      heading: "Escolha com calma",
      body: "Confira preço, conteúdo e termos vigentes antes de decidir. A oferta não substitui sua leitura bíblica pessoal.",
      label: "Consultar a Hotmart",
    },
  },
  "como-criar-rotina-de-estudo-biblico": {
    top: {
      heading: "Conheça uma opção de estudo estruturado",
      body: "Consulte o curso Conheça a Bíblia de Capa a Capa e avalie se a proposta combina com seu ritmo e suas metas.",
      label: "Consultar a oferta",
      disclosure:
        "Este artigo tem link de afiliado e pode gerar comissão ao blog. Os dados comerciais devem ser conferidos na página vigente.",
    },
    middle: {
      heading: "Um curso pode complementar sua rotina",
      body: "Compare a proposta atual com o roteiro simples deste artigo; escolha apenas se o formato e as condições fizerem sentido.",
      label: "Ver detalhes atuais",
    },
    end: {
      heading: "Confira tudo antes de se inscrever",
      body: "Leia a oferta oficial, confirme preço e regras e decida sem pressão. Nenhum curso garante resultado espiritual automático.",
      label: "Avaliar na página oficial",
    },
  },
  "pregacao-sobre-oracao-de-ana-1-samuel-1": {
    top: {
      heading: "Conheça uma trilha para estudar a Bíblia inteira",
      body: "Se você deseja continuar seu estudo depois de 1 Samuel 1, conheça a proposta do curso Bíblia de Capa a Capa e avalie se ela combina com seu plano de leitura.",
      label: "Conhecer o curso bíblico",
      disclosure:
        "Este artigo contém link de afiliado; uma compra pode gerar comissão ao responsável. Confira conteúdo e condições atuais na página oficial.",
    },
    middle: {
      heading: "Continue explorando as Escrituras",
      body: "Uma visão panorâmica dos livros bíblicos pode complementar este estudo sobre Ana. Compare a proposta do curso com a forma como você gosta de aprender.",
      label: "Ver a proposta do curso",
    },
    end: {
      heading: "Avalie seu próximo recurso de estudo",
      body: "Confira formato, conteúdo e condições atuais do curso Bíblia de Capa a Capa e decida com calma.",
      label: "Consultar o curso bíblico",
    },
  },
  "pregacao-sobre-mulher-samaritana-joao-4": {
    top: {
      heading: "Amplie seu percurso de estudo bíblico",
      body: "Depois de estudar João 4, conheça a proposta do curso Bíblia de Capa a Capa e avalie se uma trilha pelos livros bíblicos atende ao que você procura.",
      label: "Conhecer o curso bíblico",
      disclosure:
        "Este artigo contém link de afiliado; uma compra pode gerar comissão ao responsável. Confira conteúdo e condições atuais na página oficial.",
    },
    middle: {
      heading: "Uma opção complementar para conhecer as Escrituras",
      body: "Veja se o formato do curso combina com seus objetivos de estudo. Ele é um recurso comercial complementar e não substitui a leitura direta da Bíblia.",
      label: "Examinar a proposta",
    },
    end: {
      heading: "Confira os detalhes antes de decidir",
      body: "Consulte conteúdo, formato e condições atuais do curso Bíblia de Capa a Capa na página oficial.",
      label: "Ver detalhes do curso",
    },
  },
  "esboco-pregacao-jesus-lava-os-pes-joao-13": {
    top: {
      heading: "Uma trilha para continuar estudando a Bíblia",
      body: "Para seguir aprendendo depois de João 13, conheça o curso Bíblia de Capa a Capa e veja se a proposta corresponde ao seu modo de estudar.",
      label: "Conhecer o curso bíblico",
      disclosure:
        "Este artigo contém link de afiliado; uma compra pode gerar comissão ao responsável. Confira conteúdo e condições atuais na página oficial.",
    },
    middle: {
      heading: "Estude outros livros e passagens",
      body: "Compare a proposta do curso com seus objetivos de leitura e considere-o como complemento ao estudo contextual das Escrituras.",
      label: "Ver a proposta atual",
    },
    end: {
      heading: "Escolha com informação atualizada",
      body: "Confira as informações e condições atuais do curso Bíblia de Capa a Capa antes de decidir.",
      label: "Consultar o curso bíblico",
    },
  },
  "sermao-sobre-amor-1-corintios-13": {
    top: {
      heading: "Conheça uma opção para percorrer a Bíblia",
      body: "Se deseja ampliar seu estudo depois de 1 Coríntios 13, consulte a proposta do curso Bíblia de Capa a Capa e avalie se ela se encaixa nos seus objetivos.",
      label: "Conhecer o curso bíblico",
      disclosure:
        "Este artigo contém link de afiliado; uma compra pode gerar comissão ao responsável. Confira conteúdo e condições atuais na página oficial.",
    },
    middle: {
      heading: "Continue seu estudo com uma visão ampla",
      body: "Uma trilha organizada pode servir como recurso complementar. Veja o conteúdo oferecido e compare-o com seu plano pessoal de leitura bíblica.",
      label: "Examinar o curso",
    },
    end: {
      heading: "Confira a oferta vigente",
      body: "Verifique formato, conteúdo e condições atuais do curso Bíblia de Capa a Capa antes de escolher.",
      label: "Ver detalhes do curso",
    },
  },
  "esboco-pregacao-sal-e-luz-mateus-5": {
    top: {
      heading: "Continue seu percurso de estudo bíblico",
      body: "Depois de estudar Mateus 5:13–16, conheça a proposta do curso Bíblia de Capa a Capa e avalie se uma trilha por toda a Bíblia combina com seus objetivos.",
      label: "Conhecer o curso bíblico",
      disclosure:
        "Este artigo contém link de afiliado; uma compra pode gerar comissão ao responsável. Confira conteúdo e condições atuais na página oficial.",
    },
    middle: {
      heading: "Um recurso complementar para sua leitura",
      body: "Confira se a estrutura do curso ajuda no percurso de estudo que você deseja fazer. Compare a oferta com seus interesses e sua rotina.",
      label: "Ver a proposta do curso",
    },
    end: {
      heading: "Decida com calma e informação",
      body: "Consulte conteúdo, formato e condições atuais do curso Bíblia de Capa a Capa na página oficial.",
      label: "Consultar o curso bíblico",
    },
  },
  "estudo-biblico-livro-de-rute-rute-1": {
    top: {
      heading: "Continue seu estudo das Escrituras",
      body: "Conheça a proposta do curso Bíblia de Capa a Capa e avalie se ela combina com seus objetivos de leitura.",
      label: "Conhecer o curso bíblico",
      disclosure:
        "Este artigo contém link de afiliado; uma compra pode gerar comissão ao responsável. Confira conteúdo e condições atuais na página oficial.",
    },
    middle: {
      heading: "Um recurso complementar para estudar a Bíblia",
      body: "Compare a proposta atual com seu plano de leitura e consulte os detalhes oficiais antes de decidir.",
      label: "Ver a proposta",
    },
    end: {
      heading: "Confira as informações atuais",
      body: "Consulte formato e condições vigentes na página oficial e decida com calma.",
      label: "Consultar o curso",
    },
  },
  "estudo-biblico-tiago-1-provacoes-sabedoria": {
    top: {
      heading: "Continue seu estudo das Escrituras",
      body: "Conheça a proposta do curso Bíblia de Capa a Capa e avalie se ela combina com seus objetivos de leitura.",
      label: "Conhecer o curso bíblico",
      disclosure:
        "Este artigo contém link de afiliado; uma compra pode gerar comissão ao responsável. Confira conteúdo e condições atuais na página oficial.",
    },
    middle: {
      heading: "Um recurso complementar para estudar a Bíblia",
      body: "Compare a proposta atual com seu plano de leitura e consulte os detalhes oficiais antes de decidir.",
      label: "Ver a proposta",
    },
    end: {
      heading: "Confira as informações atuais",
      body: "Consulte formato e condições vigentes na página oficial e decida com calma.",
      label: "Consultar o curso",
    },
  },
  "estudo-biblico-joao-15-videira-verdadeira": {
    top: {
      heading: "Continue seu estudo das Escrituras",
      body: "Conheça a proposta do curso Bíblia de Capa a Capa e avalie se ela combina com seus objetivos de leitura.",
      label: "Conhecer o curso bíblico",
      disclosure:
        "Este artigo contém link de afiliado; uma compra pode gerar comissão ao responsável. Confira conteúdo e condições atuais na página oficial.",
    },
    middle: {
      heading: "Um recurso complementar para estudar a Bíblia",
      body: "Compare a proposta atual com seu plano de leitura e consulte os detalhes oficiais antes de decidir.",
      label: "Ver a proposta",
    },
    end: {
      heading: "Confira as informações atuais",
      body: "Consulte formato e condições vigentes na página oficial e decida com calma.",
      label: "Consultar o curso",
    },
  },
  "estudo-biblico-atos-4-oracao-e-ousadia": {
    top: {
      heading: "Continue seu estudo das Escrituras",
      body: "Conheça a proposta do curso Bíblia de Capa a Capa e avalie se ela combina com seus objetivos de leitura.",
      label: "Conhecer o curso bíblico",
      disclosure:
        "Este artigo contém link de afiliado; uma compra pode gerar comissão ao responsável. Confira conteúdo e condições atuais na página oficial.",
    },
    middle: {
      heading: "Um recurso complementar para estudar a Bíblia",
      body: "Compare a proposta atual com seu plano de leitura e consulte os detalhes oficiais antes de decidir.",
      label: "Ver a proposta",
    },
    end: {
      heading: "Confira as informações atuais",
      body: "Consulte formato e condições vigentes na página oficial e decida com calma.",
      label: "Consultar o curso",
    },
  },
  "estudo-biblico-salmo-73-fe-em-meio-a-injustica": {
    top: {
      heading: "Continue seu estudo das Escrituras",
      body: "Conheça a proposta do curso Bíblia de Capa a Capa e avalie se ela combina com seus objetivos de leitura.",
      label: "Conhecer o curso bíblico",
      disclosure:
        "Este artigo contém link de afiliado; uma compra pode gerar comissão ao responsável. Confira conteúdo e condições atuais na página oficial.",
    },
    middle: {
      heading: "Um recurso complementar para estudar a Bíblia",
      body: "Compare a proposta atual com seu plano de leitura e consulte os detalhes oficiais antes de decidir.",
      label: "Ver a proposta",
    },
    end: {
      heading: "Confira as informações atuais",
      body: "Consulte formato e condições vigentes na página oficial e decida com calma.",
      label: "Consultar o curso",
    },
  },
};

const defaultCta = {
  top: {
    heading: "Formação complementar para continuar aprendendo",
    body: "Consulte o programa e avalie se a formação atende ao seu momento de estudo.",
    label: "Ver detalhes",
    disclosure: "Este artigo contém link de afiliado e pode gerar comissão ao autor.",
  },
  middle: {
    heading: "Continue desenvolvendo seu aprendizado",
    body: "Confira os detalhes atualizados na página oficial antes de decidir.",
    label: "Conhecer a formação",
  },
  end: {
    heading: "Avalie esta opção com calma",
    body: "Consulte currículo e condições diretamente na Hotmart.",
    label: "Ver informações oficiais",
  },
};
function CourseCta({ location, slug }: { location: "top" | "middle" | "end"; slug: string }) {
  const isEsbocando = affiliateStudySlugs.has(slug);
  const topic = posts.find((post) => post.slug === slug)?.title.split(":")[0] ?? "este estudo";
  const esbocandoCopy = {
    top: {
      heading: "Quer organizar suas ideias para ensinar?",
      body: `Se o estudo de ${topic} deixa você com muitas anotações e dificuldade para começar, conheça a proposta do Esboçando Ideias e avalie se ela ajuda na sua preparação.`,
      label: "Conhecer Esboçando Ideias",
    },
    middle: {
      heading: "Escolha seu próximo passo no estudo",
      body: "Depois de observar o contexto e as divisões do texto, considere estudar com um método. Veja a proposta do Esboçando Ideias e compare com sua forma de preparar mensagens.",
      label: "Ver a proposta do curso",
    },
    end: {
      heading: "Confira os detalhes antes de decidir",
      body: "Clique para consultar o conteúdo e as condições atuais do Esboçando Ideias na Hotmart. Avalie com calma se a proposta corresponde aos seus objetivos.",
      label: "Conferir na Hotmart",
    },
  };
  const position = location === "top" ? 0 : location === "middle" ? 1 : 2;
  const loteCopy = loteDetails[slug]
    ? {
        heading: [
          "Prepare-se para ensinar a passagem",
          "Organize sua exposição bíblica",
          "Continue preparando mensagens",
        ][position],
        body: loteDetails[slug].ctas[position],
        label: ["Conhecer os esboços", "Explorar Esboçando Ideias", "Consultar o material na Hotmart"][position],
      }
    : undefined;
  const copy =
    loteCopy ??
    (isEsbocando
      ? esbocandoCopy[location]
      : (studyCtaCopy[slug]?.[location] ??
        (chamaVivaCtaSlugs.has(slug) ? chamaVivaCta[location] : (courseCtaCopy[slug] ?? defaultCta)[location])));
  const affiliateUrl = isEsbocando || studyCtaCopy[slug] || newCourseSlugs.has(slug) ? newCourseUrl : courseUrl;
  return (
    <aside
      className={`my-10 rounded-2xl border border-primary/30 bg-secondary p-6 text-center ${location === "top" ? "mt-8" : ""}`}
      aria-label="Formação recomendada"
    >
      <p className="font-serif text-xl">{copy.heading}</p>
      <p className="mx-auto mt-2 max-w-xl text-base leading-relaxed">{copy.body}</p>
      <a
        href={affiliateUrl}
        target="_blank"
        rel="sponsored nofollow noopener"
        className="mt-5 inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-6 py-3 text-center font-semibold text-primary-foreground underline-offset-4 hover:underline"
        aria-label={`${copy.label} (abre em nova aba)`}
      >
        {copy.label}
      </a>
      {affiliateStudySlugs.has(slug) ? (
        location === "top" && (
          <p className="mt-3 text-sm text-muted-foreground">
            Este é um link de afiliado. O Chama Viva pode receber comissão, sem custo adicional para você.
          </p>
        )
      ) : studyCtaCopy[slug] || chamaVivaCtaSlugs.has(slug) ? (
        <p className="mt-3 text-sm text-muted-foreground">{chamaVivaAffiliateDisclosure}</p>
      ) : (
        location === "top" && (
          <p className="mt-3 text-sm text-muted-foreground">{(courseCtaCopy[slug] ?? defaultCta).top.disclosure}</p>
        )
      )}
    </aside>
  );
}

const shareCopyBySlug: Record<string, { heading: string; description: string; relatedHeading: string }> = {
  "como-preparar-sermao-biblico-passo-a-passo": {
    heading: "Compartilhe este roteiro de estudo",
    description: "Envie para alguém que esteja aprofundando a leitura bíblica antes de pregar.",
    relatedHeading: "Explore outros ângulos da pregação",
  },
  "como-montar-esboco-de-pregacao-pentecostal": {
    heading: "Passe este modelo adiante",
    description: "Compartilhe com quem está organizando uma mensagem para a igreja.",
    relatedHeading: "Continue pela estrutura e pela prática",
  },
  "como-pregar-pela-primeira-vez-sem-medo": {
    heading: "Você conhece alguém prestes a pregar?",
    description: "Este guia pode servir de apoio antes da primeira experiência no púlpito.",
    relatedHeading: "Outras leituras para sua caminhada",
  },
  "pregacao-com-uncao-e-estudo-biblico": {
    heading: "Abra esta conversa com a sua igreja",
    description: "Compartilhe a reflexão sobre dons, discernimento e cuidado comunitário.",
    relatedHeading: "Leia também sobre comunicação e estudo",
  },
  "curso-de-pregacao-como-escolher-formacao": {
    heading: "Ajude alguém a comparar cursos",
    description: "Envie os critérios deste guia para uma pessoa que esteja avaliando uma formação.",
    relatedHeading: "Veja outros conteúdos de formação",
  },
  "como-preparar-pregacao-evangelistica-apelo-biblico": {
    heading: "Compartilhe um roteiro de apelo respeitoso",
    description: "Envie a alguém que esteja preparando uma mensagem evangelística com base bíblica.",
    relatedHeading: "Outras perspectivas sobre pregação",
  },
  "como-pregar-culto-de-jovens-mensagem-biblica": {
    heading: "Leve este guia à equipe de jovens",
    description: "Compartilhe com quem planeja mensagens e encontros para a juventude da igreja.",
    relatedHeading: "Continue estudando a comunicação bíblica",
  },
  "como-pregar-em-velorio-cristao-consolo-biblico": {
    heading: "Guarde este apoio pastoral",
    description: "Compartilhe com líderes que desejam acompanhar famílias enlutadas com sensibilidade.",
    relatedHeading: "Leia outros guias para pregadores",
  },
  "pregacao-culto-de-oracao-perseveranca-biblica": {
    heading: "Compartilhe uma reflexão para a reunião de oração",
    description: "Envie este material à equipe que prepara cultos de oração e intercessão.",
    relatedHeading: "Mais caminhos de estudo e preparação",
  },
  "como-planejar-serie-de-pregacoes-sem-repetir-temas": {
    heading: "Compartilhe este método de planejamento",
    description: "Envie a quem organiza calendários de mensagens e quer dar continuidade ao estudo bíblico.",
    relatedHeading: "Explore outros ângulos da pregação",
  },
  "como-pregar-2-timoteo-4-pregacao-fiel": {
    heading: "Compartilhe um chamado à fidelidade com mansidão",
    description: "Envie este estudo a quem deseja ensinar a Palavra sem buscar aplauso nem ferir os ouvintes.",
    relatedHeading: "Continue estudando a fidelidade no ministério",
  },
  "como-pregar-jonas-4-compaixao-de-deus": {
    heading: "Abra uma conversa sobre graça e ressentimento",
    description: "Compartilhe com alguém que queira estudar a compaixão divina sem negar justiça ou dor.",
    relatedHeading: "Outras mensagens sobre o coração de quem serve",
  },
  "pregacao-salmo-126-esperanca-apos-perdas": {
    heading: "Ofereça esperança sem apressar o luto",
    description: "Envie este guia a quem prepara uma mensagem para pessoas que celebram e ainda choram.",
    relatedHeading: "Continue pela esperança e pelo cuidado pastoral",
  },
  "como-pregar-atos-27-esperanca-na-crise": {
    heading: "Compartilhe esperança que também age",
    description: "Envie este estudo a líderes que desejam unir oração, cuidado prático e cooperação em crises.",
    relatedHeading: "Explore outras narrativas de testemunho cristão",
  },
  "sermao-sobre-mefibosete-2-samuel-9": {
    heading: "Leve esta conversa à sua comunidade",
    description: "Compartilhe o estudo com quem trabalha por hospitalidade, acessibilidade e pertencimento na igreja.",
    relatedHeading: "Continue refletindo sobre aliança e cuidado",
  },
};
function PostPage() {
  const post = Route.useLoaderData();
  const headings = post.blocks.filter((block): block is Extract<Block, { type: "h2" }> => block.type === "h2");
  const relatedPosts = posts
    .filter((candidate) => candidate.slug !== post.slug && candidate.category === post.category)
    .slice(0, 3);
  const pageUrl = `${siteOrigin}/blog/${post.slug}`;
  const socialCopy = shareCopyBySlug[post.slug] ?? {
    heading: "Compartilhe este artigo",
    description: "Envie este conteúdo a alguém que possa aproveitá-lo.",
    relatedHeading: "Continue lendo",
  };
  const studySummary = loteDetails[post.slug]?.summary ?? newStudySummaries[post.slug] ?? studySummaries[post.slug];
  const isAffiliateStudy = affiliateStudySlugs.has(post.slug);
  const introEndIndex = isAffiliateStudy
    ? post.blocks.findIndex(
        (block, index) =>
          block.type === "p" && post.blocks.slice(0, index).filter((previous) => previous.type === "p").length === 1,
      )
    : -1;

  return (
    <main id="conteudo" className="mx-auto max-w-3xl px-5 pb-20 pt-10">
      <Link to="/" className="text-sm text-muted-foreground underline-offset-4 hover:text-primary hover:underline">
        ← Todos os artigos
      </Link>
      <header className="mt-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          {post.category} · {post.verse}
        </p>
        <h1 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">{post.title}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{post.description}</p>
        <p className="mt-4 text-sm text-muted-foreground">
          {post.author ? `Por ${post.author} · ` : ""}
          {formatDate(post.date)} · {post.readMinutes} min de leitura
        </p>
        {post.coverImage && (
          <figure className="mx-auto mt-8 max-w-3xl">
            <img
              src={post.coverImage}
              alt={post.coverAlt ?? ""}
              width="1200"
              height="675"
              fetchPriority="high"
              className="aspect-video w-full rounded-2xl object-cover"
            />
            <figcaption className={`mt-2 text-sm text-muted-foreground ${post.coverPrompt ? "text-center" : ""}`}>
              {post.coverCaption ?? post.coverAlt}
            </figcaption>
          </figure>
        )}
      </header>

      {post.quickAnswer && (
        <section className="my-8 rounded-2xl bg-secondary p-6 text-center" aria-labelledby="resposta-direta">
          <h2 id="resposta-direta" className="font-serif text-xl">
            Resposta direta
          </h2>
          <p className="mt-2 text-lg leading-relaxed">{post.quickAnswer}</p>
        </section>
      )}

      {!isAffiliateStudy && <CourseCta location="top" slug={post.slug} />}

      {headings.length > 0 && (
        <nav className="my-10 rounded-2xl border p-6" aria-label="Neste artigo">
          <h2 className="text-center font-serif text-xl">Neste artigo</h2>
          <ol className="mt-4 list-inside list-decimal space-y-2">
            {headings.map((heading) => (
              <li key={heading.text}>
                <a className="text-primary underline underline-offset-4" href={`#${headingId(heading.text)}`}>
                  {heading.text}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      <article className="mt-8">
        {post.blocks.map((block, index) => (
          <div key={index}>
            <Content block={block} />
            {isAffiliateStudy && index === introEndIndex && <CourseCta location="top" slug={post.slug} />}
            {index === Math.floor(post.blocks.length / 2) && <CourseCta location="middle" slug={post.slug} />}
          </div>
        ))}
      </article>

      {isAffiliateStudy && studySummary && (
        <section className="my-10 rounded-xl border p-6" aria-labelledby="checklist-titulo">
          <h2 id="checklist-titulo" className="font-serif text-2xl">
            Checklist de estudo
          </h2>
          <p className="mt-2 text-muted-foreground">
            Depois de ler a passagem, confira se consegue explicar cada ponto.
          </p>
          <ul className="mt-4 space-y-3">
            {(loteDetails[post.slug]?.checklist ?? studySummary).map((line) => (
              <li key={line}>
                <label className="flex items-start gap-3 leading-relaxed">
                  <input
                    type="checkbox"
                    defaultChecked={post.slug === "salmo-121-explicado-socorro-vem-do-senhor"}
                    className="mt-1.5 accent-primary"
                  />
                  <span>{line}</span>
                </label>
              </li>
            ))}
          </ul>
        </section>
      )}

      {post.faqItems?.length ? (
        <section className="my-12" aria-labelledby="faq-titulo">
          <h2 id="faq-titulo" className="font-serif text-2xl md:text-3xl">
            Perguntas frequentes
          </h2>
          <div className="mt-5 space-y-4">
            {post.faqItems.map((item) => (
              <details key={item.question} className="rounded-xl border p-5">
                <summary className="cursor-pointer font-semibold">{item.question}</summary>
                <p className="mt-3 leading-relaxed text-muted-foreground">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      ) : null}

      {studySummary && (
        <section
          className="my-8 rounded-xl bg-secondary p-6"
          aria-label={
            loteDetails[post.slug]
              ? "Resumo final em 5 linhas"
              : isAffiliateStudy
                ? "Resumo final"
                : "Resumo final em 5 linhas"
          }
        >
          <h2 className="font-serif text-xl">
            {loteDetails[post.slug]
              ? "Resumo final em 5 linhas"
              : isAffiliateStudy
                ? "Resumo final"
                : "Resumo final em 5 linhas"}
          </h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5">
            {studySummary.map((line) => (
              <li key={line} className="leading-relaxed">
                {line}
              </li>
            ))}
          </ol>
        </section>
      )}

      <nav className="my-10 rounded-2xl border p-6 text-center" aria-label="Compartilhar este artigo">
        <h2 className="font-serif text-xl">{socialCopy.heading}</h2>
        <p className="mt-2 text-muted-foreground">{socialCopy.description}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <a
            href={`https://wa.me/?text=${encodeURIComponent(post.title + " — " + pageUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-lg border px-4 py-2 font-semibold text-primary underline underline-offset-4"
          >
            WhatsApp
          </a>
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-lg border px-4 py-2 font-semibold text-primary underline underline-offset-4"
          >
            Facebook
          </a>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-lg border px-4 py-2 font-semibold text-primary underline underline-offset-4"
          >
            LinkedIn
          </a>
        </div>
      </nav>

      {relatedPosts.length > 0 && (
        <nav className="my-12 rounded-2xl bg-secondary p-6" aria-label="Artigos relacionados">
          <h2 className="text-center font-serif text-2xl">{socialCopy.relatedHeading}</h2>
          <ul className="mt-4 space-y-3">
            {relatedPosts.map((related) => (
              <li key={related.slug}>
                <a href={`/blog/${related.slug}`} className="font-semibold text-primary underline underline-offset-4">
                  {related.title}
                </a>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{related.description}</p>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <CourseCta location="end" slug={post.slug} />

      <aside className="mt-12 rounded-2xl border-2 border-primary p-6 text-center">
        <p className="font-serif text-xl">Para refletir</p>
        <p className="mt-2 text-lg leading-relaxed">{post.question}</p>
      </aside>
    </main>
  );
}

[
  "lucas-2-explicado-nascimento-de-jesus",
  "isaias-9-explicado-menino-nos-nasceu",
  "joao-1-explicado-verbo-se-fez-carne",
  "mateus-2-explicado-magos-estrela-belem",
  "salmo-100-explicado-entrai-com-gratidao",
  "salmo-139-explicado-deus-me-conhece",
  "isaias-43-explicado-eis-que-faco-coisa-nova",
  "joao-10-explicado-bom-pastor",
  "jeremias-29-explicado-planos-de-paz",
  "salmo-19-explicado-ceus-declaram-gloria",
].forEach((slug) => newCourseSlugs.add(slug));
[
  "lucas-2-explicado-nascimento-de-jesus",
  "isaias-9-explicado-menino-nos-nasceu",
  "joao-1-explicado-verbo-se-fez-carne",
  "mateus-2-explicado-magos-estrela-belem",
  "salmo-100-explicado-entrai-com-gratidao",
].forEach((slug) => affiliateStudySlugs.add(slug));

[
  "salmo-1-explicado-arvore-plantada-junto-as-aguas",
  "salmo-63-explicado-minha-alma-tem-sede-de-deus",
  "isaias-54-explicado-nenhuma-arma-prosperara",
  "romanos-12-explicado-mente-renovada-sacrificio-vivo",
  "salmo-90-explicado-ensina-nos-a-contar-os-dias",
].forEach((slug) => newCourseSlugs.add(slug));
[
  "salmo-1-explicado-arvore-plantada-junto-as-aguas",
  "salmo-63-explicado-minha-alma-tem-sede-de-deus",
  "isaias-54-explicado-nenhuma-arma-prosperara",
  "romanos-12-explicado-mente-renovada-sacrificio-vivo",
  "salmo-90-explicado-ensina-nos-a-contar-os-dias",
].forEach((slug) => affiliateStudySlugs.add(slug));
[
  "salmo-8-explicado-quem-e-o-homem",
  "salmo-24-explicado-rei-da-gloria",
  "salmo-84-explicado-anelo-pelos-atrios",
  "isaias-61-explicado-ungido-para-curar-coracoes",
  "lucas-7-explicado-muito-foi-perdoado",
].forEach((slug) => newCourseSlugs.add(slug));
[
  "salmo-8-explicado-quem-e-o-homem",
  "salmo-24-explicado-rei-da-gloria",
  "salmo-84-explicado-anelo-pelos-atrios",
  "isaias-61-explicado-ungido-para-curar-coracoes",
  "lucas-7-explicado-muito-foi-perdoado",
].forEach((slug) => affiliateStudySlugs.add(slug));

// Lote 22 (29/12/2026): novos estudos com o novo curso e link de afiliado confirmado.
[
  "salmo-40-explicado-esperei-pacientemente-no-senhor",
  "salmo-103-explicado-bendize-alma-minha-ao-senhor",
  "salmo-130-explicado-das-profundezas-clamo",
  "isaias-26-explicado-mente-firme-em-paz",
  "mateus-28-explicado-ressurreicao-ide-fazei-discipulos",
].forEach((slug) => {
  newCourseSlugs.add(slug);
  affiliateStudySlugs.add(slug);
});

[
  "salmo-125-explicado-como-monte-siao-nao-se-abala",
  "salmo-112-explicado-nao-temera-mas-noticias",
  "salmo-16-explicado-nao-serei-abalado-alegria",
  "romanos-15-explicado-deus-da-esperanca",
  "lamentacoes-3-explicado-misericordias-se-renovam",
].forEach((slug) => {
  newCourseSlugs.add(slug);
  affiliateStudySlugs.add(slug);
});

// Lote 24 (31/12/2026): estudos novos com curso U81311998F.
[
  "salmo-62-explicado-so-em-deus-descansa-minha-alma",
  "salmo-118-explicado-este-e-o-dia-que-o-senhor-fez",
  "salmo-147-explicado-sara-os-quebrantados-de-coracao",
  "isaias-55-explicado-vinde-as-aguas-palavra-nao-volta-vazia",
  "joao-16-explicado-no-mundo-tereis-aflicoes-tende-bom-animo",
].forEach((s) => {
  newCourseSlugs.add(s);
  affiliateStudySlugs.add(s);
});


// Lote 25 (01/01/2027): estudos novos com curso U81311998F.
[
  "salmo-65-explicado-coroas-o-ano-com-a-tua-bondade",
  "filipenses-3-explicado-esquecendo-o-passado-prossigo-para-o-alvo",
  "salmo-4-explicado-em-paz-me-deito-e-durmo",
  "2-corintios-5-explicado-nova-criatura-coisas-velhas-passaram",
  "habacuque-3-explicado-ainda-que-a-figueira-nao-floresca",
].forEach((s) => {
  newCourseSlugs.add(s);
  affiliateStudySlugs.add(s);
});
