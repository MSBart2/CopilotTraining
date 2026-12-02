---
status: active
updated: 2026-12-02
---

# Slide Machinery Conversion Plan

Convert live tech-talk, executive, and workshop decks from Slidev to a native
HTML, CSS, JavaScript, and SVG presentation engine inspired by Harald
Kirschner's *The Agent Has Left the Chat*. We work deck by deck, simplifying
and beautifying each one as it moves. `surfaces` is the tech-talk pilot.

This document records findings, proposed decisions, and phases. Items marked
**Proposed** need approval before implementation.

## Resume point

### Status at a glance

| Workstream | State | What remains |
|---|---|---|
| Shared native engine and publishing machinery | **Complete** | Use the existing engine; no new foundation work is required |
| Active practitioner tech talks | **Complete** | Presenter/content review and separately approved refreshes |
| Executive tech talks | **Complete** | `exec-strategy` is native; presenter run-through remains |
| Workshop decks | **Complete** | All seven workshop decks are native, updated for the Copilot harness, and passing validation; Slidev source retirement remains for cutover |
| Slidev companion generation | **Partial** | Native agenda/PDF generation remains Phase 5 |
| Archived Slidev policy | **Complete** | All 21 archived Slidev decks frozen into `slides/archived-snapshots/`; Slidev CLI, Vue components, layouts, and CI build loop removed |

As of 2026-12-02, the practitioner-tech-talk, executive-talk, and workshop
native conversions are all built and passing validation. Native folders exist
for all active practitioner tech talks, `exec-strategy`, and all seven workshop
modules (`00-orientation`, `01-instructions`, `02-agent-plan-mode`,
`03-04-combined`, `05-mcp-servers`, `06-custom-agents`, and
`fanhub-unplugged`). Legacy workshop Slidev `.md` files remain in place until
cutover review.

The 2026-11-06 routing inbox remains a discovery snapshot, not an approved
content-refresh queue. Recipe reconciliation remains separate from deck
machinery.

### Work remaining

All seven workshop modules now have validated native decks matching the
`01-instructions` visual system and layout conventions:

1. `01-instructions` — complete (32 slides, 75 hands-on min)
2. `00-orientation` — complete (25 slides, 40 hands-on min)
3. `02-agent-plan-mode` — complete (24 slides, 45 hands-on min)
4. `03-04-combined` — complete (32 slides, 75 hands-on min)
5. `05-mcp-servers` — complete (22 slides, 57 hands-on min)
6. `06-custom-agents` — complete (28 slides, 77 hands-on min)
7. `fanhub-unplugged` — complete (16 slides, 60-min sprint)

Remaining work is cutover review, deleting the seven superseded workshop Slidev
`.md` sources in their cutover commit(s), and Phase 5 native companions.

Stop after each deck for full validation and visual inspection. Do not batch
workshop migrations into one implementation pass. Each deck is a separate
cutover with its README/exercise sources, native folder, companions, and
Slidev-source deletion.

- `surfaces` and the Phase 0/2 machinery are committed and deployed. The CI
  correction in `6d6a17c` installs Chromium and gates artifact upload on native
  validation/publishing; the public native deck and notes were verified.
- Practitioner talks now have room for 30+ slides with no fixed slide-count
  ceiling. Count spine/template slides separately from teaching slides and
  preserve the speaking-time budget. Workshop and exec budgets are unchanged.
- `vscode-latest`, `agentic-workflows`, `copilot-on-github`, `copilot-primitives`,
  `custom-agents`, `harness-fundamentals`, and `local-agentic-sdlc` now have
  native decks and notes. Their seven superseded Slidev sources were removed.
  Each recipe records its conversion approval under the user's review waiver.
- `agentic-sdlc`, `copilot-azure-mcp`, `copilot-cli`, `copilot-plugins`,
  `copilot-with-foundry`, and `enterprise-patterns` are also converted.
  All 13 superseded active Slidev sources are removed; `surfaces` retains
  its original pilot source as a conversion reference.
- The integrated native publishing gate validates all 14 native decks,
  totaling 473 slides at the publication baseline. Native discovery tests and the strict tech-talk
  handout check pass. The index maps all 14 native decks and their dates.
  The active executive deck `exec-strategy` is also native. Recipe
  reconciliation remains a separate content-review task.
- Completed follow-up: presenter/content review and approved product-content
  refreshes remain separate review work. Speaking budgets remain estimates.
  Archived talks remain frozen.
- `vscode-latest` received an approved Universe/1.144 content and recipe
  refresh on 2026-10-31 and an approved announcement-led expansion on 2026-11-01.
  On 2026-11-03 it was restructured around four verbs, Pick → Place → Steer →
  Keep, with one running login fix as the memory hook: 35 slides, 47:00.
  The login example now runs talk-wide. A later 2026-11-03 revision removed
  the running example and opened with an unsorted feature wall: 32 slides, 45:00. All 34 distinct approved features keep their
  status and limits (24 on hero slides, 10 in roundups). Native validation passes.
  All feature visuals are labelled schematics; actual feature screenshots
  remain capture work. The 1.143 publication date remains unresolved.
  Qualify local-inference
  claims: local model execution alone does not establish an offline workflow
  when tools or MCP can use the network. Label illustrative demo transcripts
  and targets separately from observed results.
- Archive policy remains open. Existing portfolio redirect errors concerning
  `agentic-sdlc` and `agent-readiness`, and the two previously reported script-test
  failures, remain separate from this conversion.

---

## 1. What the reference implementation does

Source: `digitarald/slides` (`gh-pages`), folder `agent-has-left-the-chat/`.
Six files, roughly 125 KB, and no build step, framework, or dependencies.

| File | Role |
|---|---|
| `index.html` | Empty `<main id="slides">` plus three scripts |
| `notes.html` | Speaker-notes page that renders the same frames beside the notes |
| `slides.js` | **Content model.** `window.SLIDES = [S(id, section, seconds, layout, data, notes, sources, cue)]`. Each slide carries display copy, a speaking-time estimate, spoken notes, a `know` list, a demo cue, and sources. |
| `deck.js` | **Scenes and runtime.** An SVG micro-vocabulary, one hand-authored `scenes[id](slide)` render function per slide, and the navigation and motion lifecycle |
| `styles.css` | Semantic theme tokens, layouts, the SVG class vocabulary, and keyframes |
| `hero3d.js` | Optional Canvas 2D title animation with a small 3D projection and a settled still frame |

### Mechanisms worth adopting

1. **Fixed 1600×900 frame, scaled by CSS `zoom`.** A `ResizeObserver` sets `--s`
   to `width / 1600`. Authors place everything in one coordinate space, and it
   renders identically in the deck, the notes page, and print.
2. **Every slide is an authored diagram.** Scenes compose small helpers: `box`,
   `win` (window chrome), `session`, `lock`, `flow` (dashed stream), `pk`
   (a packet riding `offset-path`), `draw` (stroke draw via `pathLength="1"`),
   `A` (staggered arrival), and `M` (move from a prior position). Copy lives in
   `slides.js`, and geometry lives in the scene.
3. **CSS-only motion keyed to visibility.** An `IntersectionObserver` toggles
   `.visible`. Every animation uses `animation-delay: var(--d)`, so motion
   replays on revisit and stops when the slide is offscreen.
4. **Settled final state everywhere.** `prefers-reduced-motion`, print, and the
   notes page collapse every animation to its explanatory end state. Print uses
   `@page 16in 9in`, so a PDF needs no special tooling.
5. **Scroll-snap navigation with stable hash URLs.** Each slide is a full-viewport
   section with `scroll-snap-stop: always`. Arrow, Page, Space, Home, and End keys
   move between slides; clicks advance; the URL becomes `#<slide-id>`.
6. **Semantic color.** Blue marks the host or protocol, mint marks ongoing work,
   amber marks a limit or decision, and red marks a rejection. Each color
   carries meaning.
7. **Accessibility built in.** Every SVG has `role="img"` and a sentence-length
   `aria-label` that states the diagram's claim.
8. **Notes as a first-class page.** The page shows the slide preview, section,
   time, `"spoken lines"`, `→ transitions`, a demo cue, Know facts, and sources.
   It includes a phone-friendly toggle to hide previews.

### Reuse rights

The repository has **no license**. All rights are reserved by default, so we
cannot copy his code into this repository. We can independently implement the
same techniques: visibility-triggered CSS animation, `offset-path` packets,
`pathLength` stroke drawing, zoomed fixed frames, and scroll-snap paging. These
are general web-platform patterns. Requesting permission from Harald remains an
option if we later want direct reuse. **Proposed:** independent implementation,
with an acknowledgement in the engine README.

---

## 2. Where we start

- **Completed tech/exec work:** practitioner tech-talk decks and `exec-strategy`
  already use native folders under `slides/tech-talks/<slug>/`. They do not need
  another bulk conversion pass.
- **Workshop work remaining:** seven Slidev decks remain under
  `slides/workshop/*.md`. No workshop native folder exists yet.
- **Deploy:** `.github/workflows/deploy-slides.yml` runs `slidev build` for every
  `*.md` in `workshop/`, `tech-talks/`, and `exec-talks/` with an incremental
  manifest. It then copies `index-custom.html`, `404.html`, and companions.
- **Index:** `slides/index-custom.html` hard-codes cards, `updated` dates (via
  `sync-index-dates.mjs`), and Agenda/PDF chips.
- **Deep links:** Slidev URLs are `/<category>/<slug>/<n>`. `404.html` handles
  the SPA fallback.
- **Generation machinery:** `tech-talk-slide-generator.agent.md`, 40+ Vue
  components, `deck-recipe-review` and `deck-recipe-refresh`, `build-slidev-decks`,
  `inspect-slide`, `deploy.agent.md`, `slidev-decks.instructions.md`, and the
  companion scripts.

---

## 3. Proposed architecture

### Source layout: one engine per deck, chosen by file shape

```text
slides/
  native/                       # shared engine; copied to dist/native/
    engine.js                   # runtime: render, navigation, live/settled, overview, print, notes page
    kit.js                      # scene vocabulary: scene, rect, chip, text, enter, pop, trace, ride, halo
    theme.css                   # tokens, part accents, SVG classes, keyframes, reduced motion, print
    README.md                   # authoring guide and acknowledgement
  tech-talks/
    surfaces/                   # native deck: the presence of this folder selects the engine
      index.html                # about 20 lines: loads the engine and deck files
      notes.html
      slides.js                 # content, notes, timing, and sources (the source of truth)
      scenes.js                 # per-slide authored scenes
      deck.css                  # optional deck-specific layout
    harness-fundamentals.md     # still Slidev until converted
```

- **Rule:** `slides/tech-talks/<slug>/index.html` means native, and
  `slides/tech-talks/<slug>.md` means Slidev. Converting a deck deletes the `.md`
  in the same commit. CI fails when both exist.
- **Shared engine, per-deck scenes.** Harald's single deck inlines everything.
  With nine or more decks, we share the runtime, vocabulary, and theme and keep
  only the content and scenes per deck. A deck may extend `theme.css` with a
  small `deck.css`.
- **Zero build.** CI copies native folders to `dist/tech-talks/<slug>/` and
  copies the engine once. The URL path stays the same.

### Content model (proposed `slides.js` shape)

```js
S('matrix', 'Map the Surfaces', 60, {
  title: 'Rows are where you steer; columns are where work runs',
  // display data consumed by scenes.matrix
}, notes: ['"Spoken line"', 'Stage direction', '→ transition'],
   know: ['Fact if asked'], sources: [SRC.docs], cue: [])
```

**Decided (notes-first):** for native talks, the per-slide speaker notes in
`slides.js` (`notes`, `know`, `sources`, `seconds`) are the teaching source,
and `notes.html` is the readable and printable reference. The README shrinks to
a landing page: frontmatter (inventory and router inputs), H1, the question
block, a thesis, links to the deck and notes, one `##` per part with a
one-line summary, artifacts, and related talks. The recipe gains an optional
`scene:` intent per slide covering the claim, the motion beat, and the settled
state. `slides.js` becomes the deck source of truth, replacing the
`<!-- SLIDE: -->` Markdown.

### Visual language

**Decided:** keep the current CopilotTraining brand (`slides/copilot-brand.md`)
and Harald's semantic-color discipline. Each part carries the Slidev section
accent (part 1 cyan, part 2 blue, part 3 indigo, part 4 violet). Execution
zones keep their deck colors: cyan local, blue remote, indigo GitHub, and violet
product runtime. Purple marks the hero idea or active route, green a reviewed
outcome, and orange a human decision or limit.

**Motion:** each slide animates once on entry and replays on every visit (`R`
replays in place). The final frame is the settled state, which reduced motion,
print, overview, the notes page, and `?settled` all show.

### Compatibility

- `/<category>/<slug>/<n>` on a native deck uses `404.html` to resolve slide *n*
  to `#<id>` through a numeric fallback in `engine.js`.
- `?print` and `/presenter/` Slidev routes redirect to `index.html` and
  `notes.html`.
- Index cards point at the same folder URL, so no index change is needed for
  the link itself.

### Companions

Print CSS makes `deck.pdf` a single Playwright `page.pdf()` call, and an
agenda can come straight from `slides.js`. **Proposed:** during the pilot,
native decks are exempt from `check-companions --strict`, and their existing
companions remain until the native generator lands in Phase 5.

### Validation (replaces `build-slidev-decks` and `inspect-slide`)

A Playwright script serves the deck statically and, for every slide:

- checks for no console errors, verifies that a scene exists, and confirms that
  the SVG has an `aria-label`,
- captures **settled** screenshots with reduced motion enabled,
- detects overflow: no text box extends outside the 1600×900 frame or overlaps
  a sibling label,
- runs a keyboard navigation round trip and resolves the hash deep link,
- prints a PDF and checks that the page count equals the slide count.

---

## 4. Phases

### Phase 0: Foundations (no deck changes ship)

- [x] Build `slides/native/` (engine, vocabulary, theme, README) as an
  independent implementation.
- [x] Add `scripts/validate-native-deck.mjs` with the checks above
  (`npm run validate:native -- tech-talks/surfaces --shots <dir> [--live]`).
- [x] Teach `deploy-slides.yml`, `build-all.sh`, and `build-all.ps1` to select
  the engine by file shape, validate and copy native folders and the engine,
  preserve a same-slug Slidev source as a conversion reference, and reject
  incomplete native decks or duplicate deployment targets.
- [x] Verify numeric 404 routes for native decks through the existing
  `?slide=<number>` route; the engine already resolves that query.
- [x] Teach `sync-index-dates.mjs` and `check-companions.mjs` to read native
  decks. Native homepage cards use the notes page instead of legacy agenda/PDF
  files; those companions remain a Phase 5 item.
- [x] Teach the portfolio inventory (`scripts/portfolio-inventory-lib.mjs`) to
  accept `slides/tech-talks/<slug>/slides.js` as the deck, reading status and
  section from the README. The inventory validates required native files and
  the notes page without requiring Slidev frontmatter or native agenda/PDF
  companions.
- [x] Decide on archived Slidev decks: frozen compiled snapshots of all 21
  archived Slidev decks committed under `slides/archived-snapshots/`; Slidev
  removed from `slides/package.json` and `deploy-slides.yml`.

### Phase 1: Pilot, `surfaces` (iterate until it is the reference)

See §5. Exit when the deck passes validation, a presenter has run it end to
end, and the scenes vocabulary has stabilized.

### Phase 2: Rebuild the authoring machinery from the pilot

- [x] Add a **Native Deck Author** agent (`new`, `convert`, `patch`) that turns
  the research and recipe into `slides.js` (slide data plus notes), then authors
  `scenes.js` one scene at a time and validates each. The Slidev
  `tech-talk-slide-generator.agent.md` stays, marked legacy, for patches to
  unconverted talks; it retires in Phase 4.
- [x] Retarget the `Tech Talk Generator` agent to research brief → `research.md`
  (approved evidence and per-part teaching material, never published) → landing
  README → recipe → handoff. `tech-talks/TEMPLATE.md` is now the landing
  template. The `tech-talk-personas` skill is retired: practitioner talks
  frame the audience by role, without named personas.
- [x] Point `content-refresh` and `ledger-tech-talk-refresh` at `slides.js`
  notes for native talks.
- [x] Extend `deck-recipe-review` (and its template) with a per-slide `slides:`
  plan (claim, scene intent, seconds); `deck-recipe-refresh` prepares
  conversions and routes native post-recipe work to Native Deck Author.
- [x] Add one `validate-native-deck` skill covering both the full gate and
  single-slide inspection (`--only`, `--shots`, `--live`). `build-slidev-decks`
  and `inspect-slide` stay for Slidev decks and point to it.
- [x] Add `native-decks.instructions.md` for `slides/native/**` and
  `slides/tech-talks/*/**`.
- [x] Update `deploy.agent.md` (native validation gate), the AGENTS.md "Slide
  Generation" section and refresh step 5, and the `content-refresh` cheap path
  so text patches edit `slides.js`. Validator fails on "should" or raw HTML in
  notes, warns on missing notes or `seconds`, and reports talk time.
- [x] Extend `scripts/content-generation.test.mjs` to hold Native Deck Author
  to the clarity gate and the judgment contract, and to check the notes-first
  outputs.

### Phase 3: Convert practitioner tech talks and the executive talk

- [x] Convert the active practitioner tech talks deck by deck.
- [x] Convert `exec-strategy` onto the native engine.
- [x] Add native publishing and validation to CI.
- [ ] Complete presenter/content review and separately approved refreshes.

### Phase 4: Retire Slidev for tech talks

- [x] Native folders are the teaching sources for all active practitioner
  tech talks and `exec-strategy`.
- [x] Remove unused tech-talk-only Vue components and legacy scripts after
  freezing archived Slidev snapshots.

### Phase 5: Native companions

- [ ] Add native agenda and PDF generation.
- [ ] Remove the native pilot companion exemption.

### Phase 6: Convert workshop decks

This is the active migration phase.

- [x] Establish `slides/workshop/01-instructions/` as the workshop reference
  deck.
- [x] Convert `00-orientation`.
- [x] Convert `02-agent-plan-mode`.
- [x] Convert `03-04-combined`.
- [x] Convert `05-mcp-servers`.
- [x] Convert `06-custom-agents`.
- [x] Convert `fanhub-unplugged`.
- [x] Retire the converted workshop Slidev sources in their cutover commits.
- [x] Remove workshop-only Slidev machinery after the final converted consumer.

---

## 5. Pilot: `surfaces` scene map

**Decided:** the pilot keeps all 28 slides with identical content and the
Slidev numbering, so `#12` reaches the same slide in both decks. Each slide gets
a native scene in turn; slides without one render as a visible "pending" stub.
Consolidation waits until the new layouts exist, then goes through the recipe
refresh.

**Built (iteration 1):** the engine, `title` (seven surfaces around a task card,
spokes tracing in and packets flowing out), `matrix` (a 5×4 control×execution
grid that builds row by row), and one shared `route` scene for the six role
slides (the same fixed matrix frame; off-route cells dim, a purple route traces
through numbered steps, and a packet rides it; the single-step route gets a
halo).

The table below records the consolidation candidate from planning. It is an
input to that later recipe refresh, not the current slide list.

| # | Slide id | Claim (headline answers the question) | Scene and motion beat | Settled state |
|---|---|---|---|---|
| 1 | `title` | Which Copilot Where? | A task card hovers; seven surfaces arrange around it; the card routes to one surface | The card is docked at one surface, with the others dim |
| 2 | `question` | "Which Copilot surface owns this work next?" | The question resolves into four routing words: context, artifact, reviewer, handoff | Four labeled chips |
| 3 | `matrix` | Rows are where you steer; columns are where work runs | A control×execution grid builds; seven experiences land in cells; off-diagonal arrows stream to show control steering remote work | A full grid with highlighted off-diagonal cells |
| 4 | `routes` | Each role takes a different path through the same map | **Reuses the matrix geometry.** A role picker cycles PM, Docs, Design, Platform, Delivery, and Embedded; for each role, a path draws through numbered cells and a packet rides it | All six routes are overlaid in role colors, with a legend |
| 5 | `router` | Route by outcome, then by context | A task packet falls through four questions; each gate opens left or right; the packet lands on a surface | The tree shows the four branches and their surfaces |
| 6 | `s2-intro` | Start every role with one reviewed first win | First task → artifact → acceptance owner → move signal, drawn as one lane | A single lane |
| 7 | `onboard-shape` | PM and Docs: shape the work in GitHub | Two lanes run in parallel; the artifact card fills; a reviewer stamp lands; an amber "move when" gate opens | Both lanes complete |
| 8 | `onboard-validate` | Test and Design: validate beside the change | Same lane grammar | Same |
| 9 | `onboard-coordinate` | App and SDK: coordinate fleets or embed | Same lane grammar with fan-out (app) and product trigger (SDK) | Same |
| 10 | `maturity` | Four phases, one evidence gate | A four-step road; telemetry places a marker; the gate stays closed until a reviewed-artifact card arrives, then opens | The marker sits at phase 2, with gate 3 closed and annotated |
| 11 | `scorecard` | One scorecard proves the next capability | Baseline, reviewed artifacts, guardrail, and target appear with count-up numbers; a threshold line draws | The full scorecard |
| 12 | `incident` | Diagnose where the runtime lives | A terminal window types the CLI prompt; evidence chips leave the host; a boundary line marks "repository work starts here" | Transcript plus evidence chips |
| 13 | `restore-prevent` | Restore now, prevent the repeat | The fix moves into the VS Code window; incident closure gets an amber human stamp; a dashed optional branch sends the prevention issue to the coding agent | Both paths are visible, with the optional one dashed |
| 14 | `patterns` | Three reusable handoff patterns | Three mini pipelines: Explore → Delegate → Review, Diagnose → Encode → Productize, and Plan → Fan Out → Integrate | Three pipelines |
| 15 | `signals` | Boundary signals tell you when to move | Each signal (context moves, reviewer changes, streams multiply) lights up and the work card hops surfaces | Signal-to-move table |
| 16 | `close` | What you can do today | 15-minute, 1-hour, and 2–4-hour tiers arrive as commands and artifacts | Three tiers |
| A | `references` | Appendix | Sources list | — |

Notes for every slide are written into `slides.js` from the former README
sections, as `"spoken"`, direction, and `→ transition` lines under the
Universal Voice contract. **Built:** all 28 slides carry notes, facts, sources,
and a time budget totaling 42:00 (estimates), and the README is a landing page.

---

## 6. Decisions and open questions

| Area | Question | Status |
|---|---|---|
| Reuse rights | Independent implementation or permission request? | **Decided:** independent implementation |
| Source model | Use `slides.js` (JS, comments, helpers) or `deck.json` (validatable)? | **Decided:** `slides.js` |
| Engine location | Use `slides/native/` shared, or a fully self-contained folder per deck? | **Decided:** shared |
| Visual language | Use Harald's dark semantic palette or the current brand? | **Decided:** current brand plus part accents |
| Navigation | Keep scroll-snap paging, or add a presenter mode with a timer or next-slide view? | **Built:** one slide at a time, keys, click, swipe, overview (`O`), notes sync (`N`); presenter timer open |
| Per-slide builds | Animate once on entry (Harald), or add click-stepped builds? | **Decided:** animate once on entry |
| Exec talks | Include `exec-strategy` (an exec talk) in this conversion? | **Decided 2026-11-10:** included; exec decks move to the native engine with the Executive talk voice |
| Archives | Commit snapshots or keep Slidev builds in CI? | **Proposed:** snapshots |
| Companions during pilot | Exempt native decks from agenda/PDF companion checks? | **Built:** native notes are required; native agenda/PDF generation remains Phase 5 |
| Pilot slide count | Consolidate from 28 to about 16? | **Decided:** keep 28 for now; revisit after the layouts exist |
| README role | Keep the long README as the reference, or make the notes the reference? | **Decided:** notes-first; the README becomes a landing page (pilot: `surfaces`) |

## 7. Conversion tracker

All 14 active practitioner talks are published on `main` at the resume-point
baseline. Slide counts below reflect that baseline; the evidence column retains
historical conversion checks, whose counts and estimated budgets can differ.
`tech-talks/review-status.json` records publication separately from slide review.

| Deck | Slides now | Target engine | State | Evidence |
|---|---|---|---|---|
| surfaces | 28 | native | Pilot complete: 28 of 28; standard slides and patterns extracted to `native/frames.js` and `native/patterns.js` (deck keeps 6 deck-only scenes); notes-first: 28 slides of notes, README slimmed to a landing page | `validate:native` passes (28 slides, 28 PDF pages); pixel-identical to pre-extraction baseline |
| agentic-workflows | 38 | native | Conversion complete; awaiting presenter/content review | Native validation: 36 slides, 36 PDF pages, estimated 51:50; local publishing passes |
| copilot-on-github | 32 | native | Conversion complete; awaiting presenter/content review | Native validation: 39 slides, 39 PDF pages, estimated 55:50; local publishing passes |
| copilot-primitives | 34 | native | Conversion complete; awaiting presenter/content review | 2026-11-02: slide 2 convention / implementation / specialization redesign; native validation: 33 slides, 33 PDF pages, estimated 45:50; opening slides and slide 2 motion visually reviewed |
| custom-agents | 30 | native | Rebuilt 2026-11-04 from the approved one-file-every-surface recipe; awaiting presenter run-through | Native validation: 30 slides, 30 PDF pages, estimated 40:15; app field cells marked "check in the app" (recipe OPEN DECISION) |
| harness-fundamentals | 39 | native | Conversion complete; awaiting presenter/content review | Native validation: 31 slides, 31 PDF pages, estimated 55:00; local publishing passes |
| local-agentic-sdlc | 39 | native | Conversion complete; awaiting presenter/content review | Native validation: 31 slides, 31 PDF pages, estimated 40:10; local publishing passes |
| vscode-latest | 32 | native | 2026-11-03 restructure: Pick · Place · Steer · Keep; revision removed the running example and added an opening feature wall; presenter review and feature captures pending | Native validation: 32 slides, 32 PDF pages, estimated 45:00 |
| agentic-sdlc | 33 | native | Conversion complete; awaiting presenter/content review | Native validation: 33 slides, 33 PDF pages, estimated 86:00; local publishing passes |
| copilot-azure-mcp | 30 | native | Conversion complete; awaiting presenter/content review | Native validation: 32 slides, 32 PDF pages, estimated 40:15; local publishing passes |
| copilot-cli | 36 | native | Conversion complete; awaiting presenter/content review | Native validation: 39 slides, 39 PDF pages, estimated 40:00; local publishing passes |
| copilot-plugins | 36 | native | Archived 2026-11-05: merged into enterprise-patterns (redirect `universe26-layered-baseline`) | Frozen; no further conversion work |
| copilot-with-foundry | 27 | native | Conversion complete; awaiting presenter/content review | Native validation: 35 slides, 35 PDF pages, estimated 41:40; local publishing passes |
| enterprise-patterns | 37 | native | 2026-11-05 rebuilt from the approved recipe: absorbs copilot-plugins; Universe 2026 layered baseline (package, place, ride the same rails, prove); patched for two planes, .github-private governance repo, org controls, MCP allowlist; checklist slides removed (13-row checklist lives in the README) | Native validation passes: 37 slides, estimated 53:00; presenter run-through pending |
| copilot-chat-internals | 30 | native | 2026-12-01 demo-first restructure: live `/interrogate` review, evidence scenes for the handoff and timing, and separate checks for `/troubleshoot` claims and source findings; presenter run-through pending | Estimated 51:00; 4 minutes for questions |
| exec-strategy | 20 | native | 2026-11-10 converted from the approved `nativePlan` (23 slides); README slimmed to a landing page; presenter run-through pending | Native validation: 23 slides, 23 PDF pages, estimated 34:30 |

### Workshop conversion tracker

`slides/workshop/01-instructions/` is complete as the reference workshop deck.
The existing `slides/workshop/00-orientation/` directory contains only images
and `slides/workshop/setup/` contains tooling.

| Deck | Slidev slides | Native target | State | Next action |
|---|---:|---|---|---|
| `01-instructions` | 38 | `slides/workshop/01-instructions/` | **Complete** | Reference workshop deck (32 slides, 75 hands-on min, Copilot harness context updated); Slidev source cutover handled at publish |
| `00-orientation` | 27 | `slides/workshop/00-orientation/` | **Complete** | Native validation passes (25 slides, 25 PDF pages, 40 hands-on min, 8 bespoke SVG scenes + `ws-eras`, 5 meta-habits + Copilot harness context); Slidev source cutover handled at publish |
| `02-agent-plan-mode` | 23 | `slides/workshop/02-agent-plan-mode/` | **Complete** | Native validation passes (24 slides, 24 PDF pages, 45 hands-on min, 8 bespoke SVG scenes, Copilot harness context); README synced with `exercise-2.1.md`–`exercise-2.4.md`; Slidev source cutover handled at publish |
| `03-04-combined` | 44 | `slides/workshop/03-04-combined/` | **Complete** | Native validation passes (32 slides, 32 PDF pages, 75 hands-on min, 9 bespoke SVG scenes, `Chat: Open Customizations` updated); covers Modules 3 and 4 at the combined URL; Slidev source cutover handled at publish |
| `05-mcp-servers` | 26 | `slides/workshop/05-mcp-servers/` | **Complete** | Native validation passes (22 slides, 22 PDF pages, 57 hands-on min, 6 bespoke SVG scenes, Copilot harness MCP references); Slidev source cutover handled at publish |
| `06-custom-agents` | 29 | `slides/workshop/06-custom-agents/` | **Complete** | Native validation passes (28 slides, 28 PDF pages, 77 hands-on min, 8 bespoke SVG scenes, Copilot harness context); Slidev source cutover handled at publish |
| `fanhub-unplugged` | 17 | `slides/workshop/fanhub-unplugged/` | **Complete** | Native validation passes (16 slides, 16 PDF pages, 60-min timed sprint, 8 bespoke SVG scenes); Slidev source cutover handled at publish |

The sequence above is the status record. Update each row's State and Next action
when a deck starts or passes cutover; do not infer completion from the presence
of an old `slides/workshop/*.md` source alone.

### Workshop-specific migration contract

Workshop conversion is different from tech-talk conversion:

- Use `.github/instructions/native-decks.instructions.md`; do not use a talk
  recipe or the tech-talk notes-first workflow.
- The module README and linked `exercise-*.md` files remain the curriculum.
  Native slides follow their order, while `slides.js` feeds the facilitator
  notes and handout.
- Start with "The team, before" and close with "The team, after". Use the
  `ws-team` before/after layouts with the established persona colors.
- Convert every Mindful Moment to `ws-mindful`.
- Every exercise needs explain, do, and check slides. Put copy/paste prompts in
  the `ws-exercise` workboard and expected validation in `ws-check`.
- Record README and exercise coverage in `deck.plan.yml`.
- Match the running order and layout conventions established by the Module 1
  reference deck. Shared improvements go in `slides/native/workshop.js` and
  `workshop.css`; one-slide exceptions stay in `deck.css`.
- Validate each slide with `--only <n> --shots`, visually inspect every exercise
  screenshot, then run the full workshop validation.
- Keep the Slidev source until the native deck passes validation and is ready
  for cutover. Delete that source in the commit that publishes the native deck.

## 8. Decision log

| Date | Question | Answer and rationale | Consequences |
|---|---|---|---|
| 2026-10-30 | Can we reuse the reference code directly? | No license is published, so all rights are reserved. | Independent implementation of the general techniques |
| 2026-10-30 | Engine, palette, motion, pilot scope | Shared `slides/native/` engine; current brand palette; animate once on entry; keep 28 slides with identical content; pilot starts with the engine plus title, matrix, and routes. | Consolidation and new layouts follow once the scenes exist; numeric links stay compatible |
| 2026-10-30 | Where does the teaching content live? | Notes-first: `slides.js` notes carry the spoken argument, facts, and sources; the README is a landing page. `research.md` holds approved evidence and is never published. | Refreshes patch notes, not a long README; the notes page is the handout |
| 2026-10-30 | Initial scope of the refactor | Practitioner tech talks only (the one-hour show and tell). Workshop and exec decks stay on Slidev. | Historical decision; superseded for `exec-strategy` on 2026-11-10 and for the workshop migration planned 2026-12-02 |
| 2026-10-30 | Template action horizons and agenda | Today / This Week / This Month, mirroring the `today` slide; native decks carry the agenda in the core-question notes. | Converted talks drop the agenda slide |
| 2026-10-30 | Conversion and content-review sequence | The user authorized building the tracked active decks autonomously and reviewing them after conversion. Convert first; refresh product content separately. | Recipe approval pauses waived for this batch; mechanical validation remains required; presenter/content review is pending |
| 2026-10-31 | Reconcile the tracker with the active portfolio | Convert the six omitted active practitioner talks: agentic-sdlc, copilot-azure-mcp, copilot-cli, copilot-plugins, copilot-with-foundry, enterprise-patterns. | All 14 active practitioner talks are in scope; executive and workshop conversions remain later decisions |
| 2026-11-05 | Merge copilot-plugins into enterprise-patterns? | Yes. Universe 2026 made enterprise managed settings, team files, repository defaults, and personal choice one layered path for plugins, models, and policy; the two talks taught halves of it and duplicated managed settings. Keep the enterprise-patterns slug; APM becomes a boundary section. | copilot-plugins archived with a redirect; 13 active practitioner talks; enterprise-patterns goes through the full brief → research → recipe → deck path |
| 2026-11-10 | Move executive talks onto the native engine? | Yes. The user approved native exec decks; the executive voice, evidence-class labels, and recipe slide budget apply. | exec-strategy converted first; other exec talks follow when their recipes carry a per-slide plan |

## References

- [Reference experience](https://digitarald.github.io/slides/agent-has-left-the-chat/#s2-intro)
- [Reference source](https://github.com/digitarald/slides/tree/gh-pages/agent-has-left-the-chat)
- [Speaker notes reference](https://digitarald.github.io/slides/agent-has-left-the-chat/notes.html)
- Repository policy: `AGENTS.md`
- Current deployment: `.github/workflows/deploy-slides.yml`
- Current local bulk build: `slides/scripts/build-all.sh`
- Current slide-link fallback: `slides/404.html`
