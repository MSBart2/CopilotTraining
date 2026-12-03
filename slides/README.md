# CopilotTraining Slide Decks

Native HTML presentation decks and frozen archive snapshots for workshop modules, tech talks, and executive briefings.

> **🌐 View Online**: [https://msbart2.github.io/CopilotTraining/](https://msbart2.github.io/CopilotTraining/)
>
> All decks are validated and deployed to GitHub Pages via GitHub Actions on every push to `main`.

---

## Authoring and Editing Decks

Decks live co-located with their content as `<slug>.slides.js`, `<slug>.scenes.js`, and optional `<slug>.deck.css` under `tech-talks/<slug>/` and `workshop/<slug>/`. The shared presentation engine lives in [native/](native/).

- **Tech talks & executive talks:** Use the **Tech Talk Generator** agent to research and plan, then **Native Deck Author** to write and validate the deck.
- **Workshop modules:** Follow the module `README.md` and `exercise-*.md` files; see [.github/instructions/native-decks.instructions.md](../.github/instructions/native-decks.instructions.md).

---

## Validating and Building Locally

```powershell
cd slides
npm run validate:native -- tech-talks/<slug>
npm run build:native
npm run sync-index
npm run preview:index
```

`npm run build:native` renders HTML, validates all native decks with Playwright, and outputs the site to `slides/dist/`.

---

## Resources

- [native/README.md](native/README.md) — native presentation engine and workshop layouts
- [DEPLOYMENT.md](DEPLOYMENT.md) — GitHub Pages setup
- [SECTIONS.md](SECTIONS.md) — tech-talk taxonomy sections
- [Main README](../README.md) — repository overview
