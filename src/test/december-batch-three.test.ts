import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { batchThreePosts } from "@/lib/december-batch-three";
import { posts } from "@/lib/posts";

const newSlugs = [
  "como-pregar-2-timoteo-4-pregacao-fiel",
  "como-pregar-jonas-4-compaixao-de-deus",
  "pregacao-salmo-126-esperanca-apos-perdas",
  "como-pregar-atos-27-esperanca-na-crise",
  "sermao-sobre-mefibosete-2-samuel-9",
] as const;

const originalSlugs = [
  "como-preparar-sermao-biblico-passo-a-passo",
  "como-montar-esboco-de-pregacao-pentecostal",
  "como-pregar-pela-primeira-vez-sem-medo",
  "pregacao-com-uncao-e-estudo-biblico",
  "curso-de-pregacao-como-escolher-formacao",
  "como-preparar-pregacao-evangelistica-apelo-biblico",
  "como-pregar-culto-de-jovens-mensagem-biblica",
  "como-pregar-em-velorio-cristao-consolo-biblico",
  "pregacao-culto-de-oracao-perseveranca-biblica",
  "como-planejar-serie-de-pregacoes-sem-repetir-temas",
  "como-pregar-parabolas-de-jesus-sem-forcar-alegorias",
  "pregacao-para-culto-de-santa-ceia-mensagem-biblica",
  "como-pregar-sobre-dons-espirituais-1-corintios-12-14",
  "pregacao-para-culto-de-batismo-nas-aguas",
  "como-discernir-chamado-para-pregar-guia-biblico",
  "como-pregar-salmo-13-lamento-biblico",
  "pregacao-fruto-do-espirito-galatas-5",
  "como-corrigir-com-mansidao-atos-18",
  "pregacao-miqueias-6-8-justica-misericordia-humildade",
  "pregacao-1-reis-19-elias-cansado-cuidado-pastoral",
  "como-pregar-neemias-8-exposicao-da-palavra",
  "como-pregar-atos-8-eunuco-etiope-explicacao-biblica",
  "como-pregar-2-corintios-12-espinho-graca",
  "sermao-sobre-jose-e-perdao-genesis-50",
  "como-pregar-davi-e-golias-1-samuel-17-contexto",
  "como-pregar-bom-samaritano-lucas-10",
  "pregar-habacuque-2-espera-fe",
  "como-pregar-marcos-4-tempestade",
  "pregar-atos-16-lidia-carcereiro",
  "como-pregar-tiago-3-poder-da-lingua",
] as const;

const wordCount = (value: string) => value.trim().split(/\s+/u).filter(Boolean).length;

const bodyText = (post: (typeof batchThreePosts)[number]) =>
  post.blocks
    .flatMap((block) => {
      if ("text" in block) return [block.text];
      if (block.type === "steps") return block.items.flatMap((item) => [item.title, item.text]);
      return [];
    })
    .join(" ");

describe("Third December article batch", () => {
  it("adds exactly five new posts after all thirty existing posts", () => {
    expect(batchThreePosts.map((post) => post.slug)).toEqual(newSlugs);
    expect(posts).toHaveLength(35);
    expect(posts.slice(0, 30).map((post) => post.slug)).toEqual(originalSlugs);
    expect(new Set(posts.map((post) => post.slug)).size).toBe(35);
  });

  it.each(batchThreePosts)("writes more than 2,000 words for $slug", (post) => {
    expect(wordCount(bodyText(post))).toBeGreaterThan(2000);
  });

  it.each(batchThreePosts)("keeps search metadata within limits for $slug", (post) => {
    expect(post.seoTitle?.length).toBeLessThanOrEqual(60);
    expect(post.description.length).toBeLessThanOrEqual(155);
    expect(post.description).toMatch(/^(Aprenda|Estude|Prepare|Veja)/);
    expect(post.focusKeyword).toBeTruthy();
    expect(post.secondaryKeywords).toHaveLength(5);
  });

  it.each(batchThreePosts)("provides a direct answer and structured FAQs for $slug", (post) => {
    expect(wordCount(post.quickAnswer ?? "")).toBeGreaterThanOrEqual(40);
    expect(wordCount(post.quickAnswer ?? "")).toBeLessThanOrEqual(60);
    expect(post.faqItems?.length).toBeGreaterThanOrEqual(3);
    for (const item of post.faqItems ?? []) {
      expect(item.question.length).toBeGreaterThan(15);
      expect(item.answer.length).toBeGreaterThan(80);
    }
  });

  it.each(batchThreePosts)("provides four unique, accessible image briefs for $slug", (post) => {
    const internalImages = post.blocks.filter((block) => block.type === "image");
    expect(internalImages).toHaveLength(3);
    expect(post.coverPrompt?.length).toBeGreaterThan(150);
    expect(post.coverAlt?.length).toBeGreaterThan(60);
    for (const image of internalImages) {
      expect(image.prompt.length).toBeGreaterThan(150);
      expect(image.alt.length).toBeGreaterThan(60);
      expect(image.caption.length).toBeGreaterThan(40);
    }
  });

  it("uses unique image paths throughout the new batch", () => {
    const imagePaths = batchThreePosts.flatMap((post) => [
      post.coverImage ?? "",
      ...post.blocks.flatMap((block) => (block.type === "image" ? [block.src] : [])),
    ]);
    expect(imagePaths).toHaveLength(20);
    expect(new Set(imagePaths).size).toBe(20);
  });

  it.each(newSlugs)("registers %s in the sitemap with its publication date", (slug) => {
    const sitemap = readFileSync(resolve(process.cwd(), "public/sitemap.xml"), "utf8");
    expect(sitemap).toContain(
      `https://palavra-viva-writer.lovable.app/blog/${slug}</loc><lastmod>2026-12-05</lastmod>`,
    );
  });
});
