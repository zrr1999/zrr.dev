import { describe, expect, test } from "vite-plus/test";
import { BLOG_ORIGIN, postPath } from "@zrr-website/blog-posts";
import { loadRecentPosts } from "@zrr-website/blog-posts/load";
import { projects } from "./projects";

describe("homepage projects", () => {
  test("each question has a unique anchor and links to a published article", async () => {
    const posts = await loadRecentPosts({ limit: Infinity });
    const published = new Set(posts.map(post => post.href));
    const anchors = projects.map(project => project.id);
    expect(new Set(anchors).size).toBe(anchors.length);
    for (const { reading } of projects) {
      expect(published).toContain(
        BLOG_ORIGIN + postPath(reading.slug, undefined)
      );
    }
  });
});
