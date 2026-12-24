// Run after npm run build to check the HTML and images that crawlers receive.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import matter from "gray-matter";
import html from "next/dist/compiled/node-html-parser/index.js";

const pages = new Map([["/projects"], ["/applydesk"], ["/adobe-ai"]]);
for (const file of readdirSync("content/projects").filter(name => name.endsWith(".mdx"))) {
  pages.set("/projects/" + file.slice(0, -4), matter.read("content/projects/" + file).data);
}

const images = new Set();
for (const [path, project] of pages) {
  const head = html.parse(readFileSync(`out${path}.html`, "utf8")).querySelector("head");
  function field(selector, attribute = "content") {
    const matches = head.querySelectorAll(selector);
    assert.equal(matches.length, 1, `${path} must have exactly one ${selector}`);
    const value = matches[0].getAttribute(attribute);
    assert.ok(value, `${path} has an empty ${selector}`);
    return value;
  }
  const og = name => field(`meta[property="og:${name}"]`);
  const canonical = field('link[rel="canonical"]', "href");
  assert.equal(og("url"), canonical);
  assert.equal(new URL(canonical).pathname, path);
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    assert.equal(canonical, new URL(path, process.env.NEXT_PUBLIC_SITE_URL).href);
  }
  assert.equal(og("title"), project?.title ?? head.querySelector("title").text.split(" | ")[0]);
  assert.equal(og("description"), project?.summary ?? field('meta[name="description"]'));
  for (const name of ["title", "description", "image"]) {
    assert.equal(field(`meta[name="twitter:${name}"]`), og(name));
  }

  const image = new URL(og("image"));
  assert.equal(image.origin, new URL(canonical).origin);
  assert.ok(!images.has(image.pathname), `Reused preview on ${path}`);
  images.add(image.pathname);
  const png = readFileSync("out" + image.pathname);
  assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
  assert.equal(og("image:type"), "image/png");
  assert.equal(png.readUInt32BE(16), Number(og("image:width")));
  assert.equal(png.readUInt32BE(20), Number(og("image:height")));
  assert.ok(png.readUInt32BE(16) >= 1600 && png.readUInt32BE(20) >= 400);
}
console.log(`Verified metadata and unique PNG previews for ${pages.size} pages.`);
