import { HtmlBasePlugin } from "@11ty/eleventy";
import { feedPlugin } from "@11ty/eleventy-plugin-rss";
import fs from "node:fs";

const site = JSON.parse(fs.readFileSync("./_data/site.json", "utf8"));

export default function (eleventyConfig) {
  // Fixes links automatically if the site lives in a sub-folder.
  eleventyConfig.addPlugin(HtmlBasePlugin);

  // Copy images and styles straight onto the site.
  eleventyConfig.addPassthroughCopy("images");
  eleventyConfig.addPassthroughCopy("css");
  eleventyConfig.addPassthroughCopy({
    "node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2": "fonts/bricolage.woff2",
    "node_modules/@fontsource/gochi-hand/files/gochi-hand-latin-400-normal.woff2": "fonts/gochi-hand.woff2",
  });

  // A fresh number on every publish, so browsers fetch the newest styles.
  eleventyConfig.addGlobalData("buildTime", Date.now());

  // Don't turn these instruction files into web pages.
  eleventyConfig.ignores.add("README.md");
  eleventyConfig.ignores.add("HOW-TO-WRITE.md");

  // Posts marked "draft: true" are left off the live site.
  eleventyConfig.addPreprocessor("drafts", "*", (data) => {
    if (data.draft && process.env.ELEVENTY_RUN_MODE === "build") return false;
  });

  // Nice human dates, e.g. "15 December 2026".
  eleventyConfig.addFilter("niceDate", (d) =>
    new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
  );
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter("newestFirst", (arr) => [...(arr || [])].reverse());
  eleventyConfig.addFilter("take", (arr, n) => (arr || []).slice(0, n));

  // Media photos grouped into month folders, newest month first.
  // A photo goes in the folder for the date at the start of its file name.
  eleventyConfig.addCollection("mediaMonths", (api) => {
    const months = new Map();
    for (const item of api.getFilteredByTag("media")) {
      const d = new Date(item.date);
      const key = d.toISOString().slice(0, 7); // e.g. "2026-09"
      if (!months.has(key)) {
        const month = d.toLocaleDateString("en-GB", { month: "long", timeZone: "UTC" });
        months.set(key, { slug: key, label: `${month} '${key.slice(2, 4)}`, items: [] });
      }
      months.get(key).items.push(item);
    }
    return [...months.values()]
      .sort((a, b) => b.slug.localeCompare(a.slug))
      .map((m) => ({ ...m, items: m.items.sort((a, b) => b.date - a.date) }));
  });
  eleventyConfig.addFilter("monthSlug", (d) => new Date(d).toISOString().slice(0, 7));

  // A feed so people can follow along in a reader app.
  eleventyConfig.addPlugin(feedPlugin, {
    type: "atom",
    outputPath: "/feed.xml",
    collection: { name: "posts", limit: 20 },
    metadata: {
      language: site.language,
      title: site.title,
      subtitle: site.description,
      base: process.env.SITE_URL || "http://localhost:8080/",
      author: { name: site.author },
    },
  });
}
