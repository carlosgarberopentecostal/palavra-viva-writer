import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("loads the Bible-study article route and its existing data", async () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes("/blog/estudo-biblico-livro-de-rute-rute-1");
    expect(matches.at(-1)?.routeId).toBe("/blog/$slug");
    const { getPost } = await import("@/lib/posts");
    const post = getPost("estudo-biblico-livro-de-rute-rute-1");
    expect(post?.slug).toBe("estudo-biblico-livro-de-rute-rute-1");
    expect(post?.blocks.length).toBeGreaterThan(0);
  });

  it("keeps Psalm 23 and Psalm 91 registered once with their study content", async () => {
    const { posts } = await import("@/lib/posts");
    const { studyCtaCopy, studySummaries } = await import("@/lib/chama-viva-estudos-dezembro");
    const psalm23 = posts.filter((post) => post.slug === "salmo-23-explicado-senhor-meu-pastor");
    const psalm91 = posts.filter((post) => post.slug === "salmo-91-explicado-abrigo-e-confianca");

    expect(psalm23).toHaveLength(1);
    expect(psalm91).toHaveLength(1);
    expect(psalm23[0]?.faqItems).toHaveLength(10);
    expect(studySummaries["salmo-23-explicado-senhor-meu-pastor"]).toHaveLength(5);
    expect(Object.keys(studyCtaCopy["salmo-23-explicado-senhor-meu-pastor"] ?? {})).toEqual(["top", "middle", "end"]);
  });
});
