#!/usr/bin/env node
import { cpSync, copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { NATIVE_CATEGORIES, discoverNativeDecks } from "./native-decks.mjs";
import { extractDeckMeta, renderDeckHtml, renderNotesHtml } from "../native/render-html.mjs";

const scriptsDir = fileURLToPath(new URL(".", import.meta.url));
const slidesRoot = join(scriptsDir, "..");
const distRoot = join(slidesRoot, "dist");
const args = process.argv.slice(2);
const deckIndex = args.indexOf("--deck");
const folderIndex = args.indexOf("--folder");
const deckFilter = deckIndex >= 0 ? args[deckIndex + 1] : null;
const folderFilter = folderIndex >= 0 ? args[folderIndex + 1] : null;

if (deckIndex >= 0 && !deckFilter) {
  console.error("--deck requires a slug.");
  process.exit(2);
}
if (folderFilter && !NATIVE_CATEGORIES.includes(folderFilter)) {
  console.error(`Native decks are available only in ${NATIVE_CATEGORIES.join(", ")}.`);
  process.exit(2);
}

const available = discoverNativeDecks(slidesRoot, folderFilter ? [folderFilter] : NATIVE_CATEGORIES);
const decks = available.filter((deck) => !deckFilter || deck.slug === deckFilter);
if (deckFilter && !decks.length) {
  console.log(`No native deck selected for ${deckFilter}.`);
  process.exit(0);
}
if (!decks.length) {
  console.log("No native decks found.");
  process.exit(0);
}

const keys = new Set();
for (const deck of decks) {
  const key = `${deck.category}/${deck.slug}`;
  if (keys.has(key)) throw new Error(`Duplicate native deployment target: ${key}`);
  keys.add(key);
}

for (const deck of decks) {
  console.log(`Validating ${deck.category}/${deck.slug}...`);
  const result = spawnSync(
    process.execPath,
    [join(scriptsDir, "validate-native-deck.mjs"), `${deck.category}/${deck.slug}`],
    { cwd: slidesRoot, stdio: "inherit" },
  );
  if (result.error) throw result.error;
  if (result.status !== 0) {
    console.error(`Native validation failed for ${deck.category}/${deck.slug}.`);
    process.exit(result.status ?? 1);
  }
}

const sharedSource = join(slidesRoot, "native");
const sharedTarget = join(distRoot, "native");
if (!existsSync(sharedSource)) throw new Error(`Native engine directory is missing: ${sharedSource}`);
rmSync(sharedTarget, { recursive: true, force: true });
cpSync(sharedSource, sharedTarget, { recursive: true });

for (const category of new Set(decks.map((deck) => deck.category))) {
  mkdirSync(join(distRoot, category), { recursive: true });
  const logo = join(slidesRoot, category, "sdp-logo.png");
  if (existsSync(logo)) copyFileSync(logo, join(distRoot, category, "sdp-logo.png"));
}
for (const deck of decks) {
  const target = join(distRoot, deck.category, deck.slug);
  rmSync(target, { recursive: true, force: true });
  mkdirSync(target, { recursive: true });

  copyFileSync(deck.source, join(target, deck.slidesFile));
  copyFileSync(deck.scenes, join(target, deck.scenesFile));
  if (deck.css) copyFileSync(deck.css, join(target, deck.cssFile));

  const imagesDir = join(deck.dir, "images");
  if (existsSync(imagesDir)) cpSync(imagesDir, join(target, "images"), { recursive: true });

  if (deck.generatedHtml) {
    const meta = extractDeckMeta(readFileSync(deck.source, "utf8"), deck.slug);
    const opts = {
      category: deck.category,
      slug: deck.slug,
      title: meta.title,
      description: meta.description,
      slidesFile: deck.slidesFile,
      scenesFile: deck.scenesFile,
      cssFile: deck.cssFile,
    };
    writeFileSync(join(target, "index.html"), renderDeckHtml(opts), "utf8");
    writeFileSync(join(target, "notes.html"), renderNotesHtml(opts), "utf8");
  } else {
    copyFileSync(deck.entry, join(target, "index.html"));
    copyFileSync(deck.notes, join(target, "notes.html"));
  }
  console.log(`Published ${deck.category}/${deck.slug}.`);
}
