import test from "node:test";
import assert from "node:assert/strict";
import { join } from "node:path";
import {
  CURRENT_SECTIONS,
  LEGACY_SECTIONS,
  collectIndexSlugs,
  collectPortfolio,
  extractTitle,
  inventoryErrors,
  parseFrontmatter,
} from "./portfolio-inventory-lib.mjs";

const root = join(import.meta.dirname, "..");

test("parses scalar frontmatter and titles", () => {
  const content = `---\nstatus: active\nsection: "Choose and Configure"\nduration: 45\naudience:\n  - developer\n  - team-lead\n---\n\n# Example Talk\n`;
  assert.deepEqual(parseFrontmatter(content), {
    status: "active",
    section: "Choose and Configure",
    duration: 45,
    audience: ["developer", "team-lead"],
  });
  assert.equal(extractTitle(content), "Example Talk");
});

test("collects only practitioner catalog slugs", () => {
  const html = '<a href="tech-talks/copilot-cli/"></a><a href="tech-talks/exec-labor/"></a>';
  assert.deepEqual(collectIndexSlugs(html), ["copilot-cli"]);
});

test("archived reference list stays out of the active catalog", () => {
  const html = '<a href="tech-talks/copilot-cli/"></a>'
    + '<!-- ARCHIVED-TALKS:START -->\n<a href="tech-talks/mcp-apps/">MCP Apps</a>\n<!-- ARCHIVED-TALKS:END -->';
  assert.deepEqual(collectIndexSlugs(html), ["copilot-cli"]);
});

test("archived talks need no redirect entry", () => {
  const inventory = collectPortfolio(root);
  const redirected = new Set(inventory.redirects.map(({ source }) => source));
  const unredirected = inventory.talks.filter(({ slug, status }) => status === "archived" && !redirected.has(slug));
  assert.ok(unredirected.length > 0);
  assert.ok(!inventory.redirectErrors.some((error) => error.includes("has no redirect")));
});

test("active talks use runtime sections; legacy sections stay on archived talks", () => {
  const inventory = collectPortfolio(root);
  for (const talk of inventory.talks) {
    if (talk.status === "active") {
      assert.ok(CURRENT_SECTIONS.includes(talk.section), `${talk.slug} uses ${talk.section}`);
    } else {
      assert.ok(
        CURRENT_SECTIONS.includes(talk.section) || LEGACY_SECTIONS.includes(talk.section),
        `${talk.slug} uses ${talk.section}`,
      );
    }
    assert.ok(!talk.errors.some((error) => error.startsWith("README section is invalid")), talk.slug);
  }
});

test("native talks use README metadata and provide their notes page", () => {
  const inventory = collectPortfolio(root);
  const surfaces = inventory.talks.find(({ slug }) => slug === "surfaces");
  assert.equal(surfaces.deckFormat, "native");
  assert.equal(surfaces.deckSection, surfaces.section);
  assert.equal(surfaces.files.deck.path, "tech-talks/surfaces/surfaces.slides.js");
  assert.equal(surfaces.files.notesHtml.exists, true);
  assert.ok(!surfaces.errors.some((error) => /agenda|deckPdf/.test(error)));
});

test("discovers the current consolidated practitioner portfolio", () => {
  const inventory = collectPortfolio(root);
  assert.equal(inventory.counts.totalTalks, 32);
  assert.equal(inventory.counts.practitionerTalks, 14);
  assert.equal(inventory.counts.archivedTalks, 18);
  assert.equal(inventory.counts.deployedTalks, 14);
  assert.equal(inventory.counts.candidateTalks, 0);
  assert.equal(inventory.counts.catalogCards, 14);
  assert.equal(inventory.talks.find(({ slug }) => slug === "copilot-chat-internals").status, "active");
  assert.equal(inventory.counts.validTalks, inventory.counts.totalTalks);
  assert.equal(inventory.redirects.length, 16);
  assert.equal(new Set(inventory.talks.map(({ slug }) => slug)).size, inventory.counts.totalTalks);
  assert.deepEqual(inventoryErrors(inventory), []);
});