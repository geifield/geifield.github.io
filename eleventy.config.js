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
