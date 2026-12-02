---
status: active
updated: 2026-12-02
---

# Module 3: Prompts & Skills

## ⏰ — From Repetition to Reusable Capabilities

> *"I've typed the same prompt five times today — and even when I save it, instructions alone can't teach Copilot specialized workflows with scripts and domain resources."*
> — Elena & David, scaling team craft across FanHub

---

## 📖 Story So Far

In **Module 1**, the team built their foundation: **`docs/ARCHITECTURE.md`**, **`.github/copilot-instructions.md`**, and path-scoped **`.github/instructions/*.instructions.md`** files.

In **Module 2**, they adopted **Plan Mode** (`/plan`) to map multi-file features read-only, combine plans with schema continuity, and execute the Lore card, `/lore` page, and Show Lore form in Agent mode.

Now, in **Module 3**, they tackle two compounding levers together:
1. **Custom Prompt Files (`.github/prompts/*.prompt.md`)** — slash-invoked functions with variables (`${input:*}`, `${selection}`) and relative links to living docs.
2. **Agent Skills (`.github/skills/<name>/SKILL.md`)** — portable bundles of instructions, verification scripts, templates, and domain resources that Copilot loads progressively on demand.

---

## 🧠 Mindful Moments

### Part A — Prompts: From Ad-Hoc Typing to Reusable Functions
- **Traditional thinking:** *"I'll just retype the prompt — it only takes a minute."*
- **AI-native thinking:** *"Save the prompt once with variables and doc links so the whole team gets senior-grade results in two keystrokes."*

### Part B — Skills: From Behavior Rules to Portable Capabilities
- **Traditional thinking:** *"Write longer instructions and hope Copilot figures out the workflow."*
- **AI-native thinking:** *"Package instructions, scripts, templates, and domain resources into one portable skill folder Copilot loads automatically."*

---

## 📋 Exercise Planning

**Time:** ~75 minutes | **Exercises:** 7 (3 prompts + 4 skills)

| # | Exercise | Lead | Support | Time | Problem | Solution | Artifacts |
|---|----------|------|---------|------|---------|----------|-----------|
| [3.1](exercise-3.1.md) | Creating a Docs Refresh Prompt | Sarah ⭐ | David 🤝 | 6 min | Foundational docs drift after code changes | Create `/Refresh-Docs` for surgical doc updates | `.github/prompts/refresh-docs.prompt.md` |
| [3.2](exercise-3.2.md) | Creating a Context-Aware Prompt File | Marcus ⭐ | Sarah 🤝 | 12 min | Feature kickoff briefs are rebuilt inconsistently from memory | Create `/Feature-Kickoff` with `${input:featureName}` and doc links | `.github/prompts/feature-kickoff.prompt.md` |
| [3.3](exercise-3.3.md) | Lore Entry Accuracy Check Prompt | Marcus ⭐ | Sarah 🤝 | 12 min | Copilot-generated lore entries slip canon errors into PRs | Create `/lore-accuracy-check` referencing `docs/[show]-universe.md` | `.github/prompts/lore-accuracy-check.prompt.md` |
| [3.4](exercise-3.4.md) | Install `make-skill-template` | Sarah ⭐ | David 🤝 | 10 min | Starting new skills from a blank folder is slow and inconsistent | Install `make-skill-template` under `.github/skills/` | `.github/skills/make-skill-template/SKILL.md` |
| [3.5](exercise-3.5.md) | Character Change Test Workflow | Elena ⭐ | Marcus 🤝 | 10 min | Test-impact and edge-case reviews are repeated from scratch | Create `character-change-test-workflow` skill with template & examples | `.github/skills/character-change-test-workflow/SKILL.md` |
| [3.6](exercise-3.6.md) | Character Detail Readiness Checker | Marcus ⭐ | Elena 🤝, Sarah 🤝 | 10 min | Pre-PR sweeps across UI, API, tests, and docs are uneven | Create `character-detail-readiness-checker` with a runnable script | `.github/skills/character-detail-readiness-checker/SKILL.md` |
| [3.7](exercise-3.7.md) | Show-Lore Skill | David ⭐ | Rafael 🤝 | 15 min | Copilot hallucinates show facts when drafting bios | Create `.github/skills/[show]-lore/` with human-authored citable resources | `.github/skills/[show]-lore/SKILL.md`, `resources/*.md` |

---

## 📚 Official Documentation

- [Prompt Files in VS Code](https://code.visualstudio.com/docs/copilot/customization/prompt-files)
- [Use Agent Skills in VS Code](https://code.visualstudio.com/docs/copilot/customization/agent-skills)
- [About Agent Skills (GitHub Docs)](https://docs.github.com/en/copilot/concepts/agents/about-agent-skills)
- [Agent Skills Open Standard](https://agentskills.io/)

**Management Command (Copilot Harness):**
- `Chat: Open Customizations` — View, create (`+`), and inspect prompts, skills, instructions, and agents across Workspace and User scopes.

---

## ➡️ Next Module

**[Module 4: MCP Servers](../04-mcp-servers/README.md)** — Connect Copilot to FanHub's live SQLite database and running API over Model Context Protocol.
