import { describe, expect, test } from "vite-plus/test";
import { loadRecentPosts } from "@zrr-website/blog-posts/load";
import { projects } from "./projects";

describe("homepage projects", () => {
  test("each question has a unique anchor", () => {
    const anchors = projects.map(project => project.id);
    expect(new Set(anchors).size).toBe(anchors.length);
  });

  test("Spore points to the chunking proof and configured readings are published posts", async () => {
    const posts = await loadRecentPosts({ limit: Infinity });
    const published = new Set(posts.map(post => post.href));
    for (const { id, reading } of projects) {
      if (id === "spore") {
        expect(reading).toBeDefined();
        const url = new URL(reading!.href);
        expect(url.origin).toBe("https://github.com");
        expect(url.pathname).toBe(
          "/spore-lang/spore/blob/main/README.zh-CN.md"
        );
        expect(decodeURIComponent(url.hash)).toBe("#一个孢字分两次读");
      } else if (reading) {
        expect(published).toContain(reading.href);
      }
    }
  });
});
