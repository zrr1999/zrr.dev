import { expect, test } from "vite-plus/test";
import worker from "./worker";

test("the home page permits Cloudflare's beacon and same-origin reports", async () => {
  const response = await worker.fetch(new Request("https://zrr.dev/"), {
    ASSETS: { fetch: async () => new Response("<!doctype html>") },
  });

  const directives = response.headers
    .get("Content-Security-Policy")
    ?.split("; ");
  const sources = (name: string) =>
    directives
      ?.find(rule => rule.startsWith(name + " "))
      ?.split(" ")
      .slice(1);

  expect(sources("script-src")).toContain(
    "https://static.cloudflareinsights.com"
  );
  expect(sources("connect-src")).toEqual([
    "'self'",
    "https://challenges.cloudflare.com",
  ]);
});
