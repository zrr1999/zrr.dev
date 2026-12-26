import { expect, test } from "vite-plus/test";
import { friends } from "./friends";

test.each(friends)(
  "$name has a site name and an HTTPS link",
  ({ name, url }) => {
    expect(name.trim()).not.toBe("");
    expect(new URL(url).protocol).toBe("https:");
  }
);
