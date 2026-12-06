import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { sitemapStaticPaths, sitemapXML } from "@/lib/sitemap";

describe("Public sitemap", () => {
  it("includes the homepage and excludes the sitemap endpoint", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(sitemapStaticPaths(router)).toEqual(["/"]);
  });

  it("uses the public domain without inventing content modification dates", () => {
    const xml = sitemapXML("https://vortechdrillage.live", [{ path: "/" }]);
    const document = new DOMParser().parseFromString(xml, "application/xml");
    expect(document.querySelector("parsererror")).toBeNull();
    expect(document.querySelector("loc")?.textContent).toBe("https://vortechdrillage.live/");
    expect(document.querySelector("lastmod")).toBeNull();
  });
});