#!/usr/bin/env node
import { existsSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";

export const NATIVE_CATEGORIES = ["tech-talks", "workshop"];

function resolveContentRoot(slidesRoot) {
  // Co-located decks live in <repoRoot>/tech-talks/<slug>/ and <repoRoot>/workshop/<slug>/.
  // Support legacy test fixtures rooted directly under slidesRoot as a fallback.
  const repoRoot = dirname(slidesRoot);
  return { repoRoot, slidesRoot };
}

export function getNativeDeck(slidesRoot, slug, category = "tech-talks") {
  if (!NATIVE_CATEGORIES.includes(category)) return null;
  if (slug === "dist" || slug === "examples") return null;

  const { repoRoot } = resolveContentRoot(slidesRoot);
  const candidates = [
    { dir: join(repoRoot, category, slug), prefixed: true },
    { dir: join(slidesRoot, category, slug), prefixed: false },
  ];

  for (const { dir } of candidates) {
    if (!existsSync(dir) || !statSync(dir).isDirectory()) continue;

    // Slug-prefixed co-located layout: <slug>.slides.js + <slug>.scenes.js
    const pSlides = `${slug}.slides.js`;
    const pScenes = `${slug}.scenes.js`;
    const pCss = `${slug}.deck.css`;
    const hasPrefixed = existsSync(join(dir, pSlides)) || existsSync(join(dir, pScenes));
    if (hasPrefixed) {
      const missing = [pSlides, pScenes].filter((name) => !existsSync(join(dir, name)));
      if (missing.length) {
        throw new Error(`Incomplete native deck ${category}/${slug}; missing ${missing.join(", ")}`);
      }
      return {
        category,
        slug,
        key: `${category}/${slug}`,
        dir,
        slidesFile: pSlides,
        scenesFile: pScenes,
        cssFile: existsSync(join(dir, pCss)) ? pCss : null,
        source: join(dir, pSlides),
        scenes: join(dir, pScenes),
        css: existsSync(join(dir, pCss)) ? join(dir, pCss) : null,
        generatedHtml: true,
      };
    }

    // Legacy slides/<category>/<slug>/ layout (for fixture tests)
    const legacyReq = ["index.html", "slides.js", "scenes.js", "notes.html"];
    if (legacyReq.some((name) => existsSync(join(dir, name)))) {
      const missing = legacyReq.filter((name) => !existsSync(join(dir, name)));
      if (missing.length) {
        throw new Error(`Incomplete native deck ${category}/${slug}; missing ${missing.join(", ")}`);
      }
      return {
        category,
        slug,
        key: `${category}/${slug}`,
        dir,
        slidesFile: "slides.js",
        scenesFile: "scenes.js",
        cssFile: existsSync(join(dir, "deck.css")) ? "deck.css" : null,
        entry: join(dir, "index.html"),
        notes: join(dir, "notes.html"),
        source: join(dir, "slides.js"),
        scenes: join(dir, "scenes.js"),
        css: existsSync(join(dir, "deck.css")) ? join(dir, "deck.css") : null,
        generatedHtml: false,
      };
    }
  }
  return null;
}

export function discoverNativeDecks(slidesRoot, categories = NATIVE_CATEGORIES) {
  const { repoRoot } = resolveContentRoot(slidesRoot);
  const seen = new Set();
  const out = [];

  for (const category of categories) {
    for (const base of [join(repoRoot, category), join(slidesRoot, category)]) {
      if (!existsSync(base)) continue;
      for (const entry of readdirSync(base, { withFileTypes: true })) {
        if (!entry.isDirectory()) continue;
        const key = `${category}/${entry.name}`;
        if (seen.has(key)) continue;
        const deck = getNativeDeck(slidesRoot, entry.name, category);
        if (deck) {
          seen.add(key);
          out.push(deck);
        }
      }
    }
  }

  return out.sort((a, b) => a.category.localeCompare(b.category) || a.slug.localeCompare(b.slug));
}
