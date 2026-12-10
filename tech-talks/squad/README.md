---
status: active
updated: 2026-12-08
section: "Agents at Your Keyboard"
audience: [developer, team-lead, architect]
level: applied
duration: 60
format: core-talk
decision: "What happens when I step outside the coding loop and let an AI engineering team run the backlog?"
prerequisites: [local-agentic-sdlc]
related: [local-agentic-sdlc, custom-agents, copilot-cli, copilot-on-github, agentic-workflows]
references:
  - url: https://github.com/github/squad
    label: "github/squad: AI agent teams for any project"
    verified: 2026-12-08
  - url: https://github.github.com/squad/docs/get-started/five-minute-start/
    label: "Squad Docs: Five Minute Start"
    verified: 2026-12-08
  - url: https://github.github.com/squad/docs/concepts/architecture/
    label: "Squad Docs: Architecture"
    verified: 2026-12-08
  - url: https://github.github.com/squad/docs/features/ralph/
    label: "Squad Docs: Ralph — Work Monitor"
    verified: 2026-12-08
  - url: https://github.github.com/squad/docs/features/reviewer-protocol/
    label: "Squad Docs: Reviewer Protocol (Lockout)"
    verified: 2026-12-08
  - url: https://github.github.com/squad/docs/features/ceremonies/
    label: "Squad Docs: Ceremonies"
    verified: 2026-12-08
  - url: https://github.github.com/squad/docs/features/memory/
    label: "Squad Docs: Memory Governance"
    verified: 2026-12-08
  - url: https://github.github.com/squad/docs/features/copilot-coding-agent/
    label: "Squad Docs: Copilot Coding Agent Integration"
    verified: 2026-12-08
  - url: https://github.github.com/squad/docs/scenarios/existing-repo/
    label: "Squad Docs: Existing Repo Scenario"
    verified: 2026-12-08
  - url: https://github.github.com/squad/docs/scenarios/team-of-humans/
    label: "Squad Docs: Team of Humans Scenario"
    verified: 2026-12-08
  - url: https://github.github.com/squad/docs/scenarios/scaling-workstreams/
    label: "Squad Docs: Scaling Workstreams (SubSquads)"
    verified: 2026-12-08
  - url: https://github.github.com/squad/docs/scenarios/keep-my-squad/
    label: "Squad Docs: Keep My Squad (Export & Import)"
    verified: 2026-12-08
  - url: https://docs.github.com/en/copilot/reference/custom-agents-configuration
    label: "GitHub Docs: Custom agents configuration reference"
    verified: 2026-12-08
  - url: https://code.visualstudio.com/docs/agents/run/subagents
    label: "VS Code Docs: Subagents and orchestration patterns"
    verified: 2026-12-08
---

<!--
Landing page for a native tech talk. The talk itself is the deck plus its speaker notes in
slides/tech-talks/squad/slides.js: talk track, facts to know, demo cues, sources, and time
budget per slide. Keep this page short. The content router reads the H1, the question block,
and the ## headings; the portfolio inventory reads the frontmatter.
-->

# Squad: Step Outside the Coding Loop

> **The Question This Talk Answers:**
> *"What happens when I step outside the coding loop and let an AI engineering team run the backlog?"*

**Duration:** 60 minutes | **Audience:** Developers, tech leads, and architects ready to move from single-agent chat to persistent, multi-specialist agentic delivery

**Thesis:** Stepping outside the coding loop works when a repository encodes team roles, routing rules, shared memory, continuous work monitoring, and hard review lockouts in plain files so an AI team can drive issues to merge-ready pull requests while humans keep merge authority.

## Present and Study

- **[Open the deck](../../slides/tech-talks/squad/index.html)**: native animated slides. Press `N` to open the speaker notes beside it.
- **[Speaker notes](../../slides/tech-talks/squad/notes.html)**: the talk track, facts for questions, first-party sources, and a time budget for every slide. The notes are the reference for this talk; they print as a handout.

The deck and notes live in [`slides/tech-talks/squad/slides.js`](../../slides/tech-talks/squad/slides.js). Edit talk content there; this page stays a short landing page.

## 1. The Morning-After Promise & `.squad/`

Open with the destination — merge-ready PRs, `.squad/decisions.md`, and an orchestration log waiting for human approval — then unpack how `.squad/` turns a repository into a persistent specialist team that works identically across Copilot CLI and VS Code.

## 2. Live on FanHub: Install, Ask, Assign, Then Ralph

Start from zero, live on FanHub `.NET 10` (`dotnet/Backend` ASP.NET Core + EF Core/SQLite + `dotnet/Frontend` Blazor): **install** Squad (`squad init` + `squad doctor`), **explore** who is on the team (`"who is on our team?"`), **ask** interactive commands (`"squad commands"`, `"list open bugs"`), **assign** bug `#67` (`[.NET] [BUG] N+1 Query Problem in GetQuotes`, `team:dotnet`, `lang:dotnet`, `severity:medium`), **watch** Bishop (Data Engineer — EF Core/SQLite) and Vasquez (Backend Developer — ASP.NET Core API) design and review the fix, **inspect** the review, `.squad/decisions.md`, and `.squad/agents/*/history.md`, and **then unleash Ralph** (`"Ralph, go"` and `squad watch`) on the remaining `team:dotnet` issues (`#97`, `#48`, `#51` human-routed gate).

## 3. Why Lights-Out Stays on the Rails

See the structural circuit breakers that make human-outside-the-loop delivery trustworthy: Reviewer Lockout (forbidding self-revision on rejected PRs), auto-triggered design reviews and failure retros, governed memory with `squad nap`, and the non-negotiable human merge gate.

## 4. Scenarios, Cloud Handoff & Boundaries

Explore how far Squad scales — `team-of-humans` routing for critical paths, SubSquads across Codespaces, multi-machine `squad watch` with git-ref leases, `keep-my-squad` team portability, and asynchronous `@copilot` cloud heartbeat (including what changes when work leaves your local Squad session).

## What You Can Do Today

### Today

- **Try:** Install `@bradygaster/squad-cli`, run `squad init` and `squad doctor` on one existing repository, and run one parallel codebase discovery session.
- **Expected signal:** `.squad/team.md`, `.squad/routing.md`, `.squad/decisions.md`, and per-agent `history.md` files capture real conventions from your repo.
- **Validate:** Confirm `squad doctor` passes all 9 checks and review `.squad/decisions.md` for accuracy.

### This Week

- **Build:** Label 2–3 bounded, well-tested backlog bugs with `squad`, tune `.squad/routing.md` (including any human-only paths), and run `"Ralph, go"` inside a session.
- **Expected signal:** Specialists open separate branches and PRs, Scribe merges decisions, and any rejected PR triggers Reviewer Lockout to route work to a fresh specialist.
- **Validate:** Inspect `.squad/orchestration-log/`, rerun tests locally on each branch, and confirm each PR meets your merge bar.

### This Month

- **Pilot:** Move one low-risk workstream to `squad watch --execute` (or enable `.github/workflows/squad-heartbeat.yml` + `squad-issue-assign.yml` for `@copilot` issues) with weekly `squad nap` maintenance.
- **Success measure:** Track first-pass human review acceptance, Reviewer Lockout catches, and escalation frequency (targets to measure during the pilot).
- **Boundary:** Pause unattended dispatch and return to interactive sessions when PR rework rises, `decisions.md` drifts from team standards, or a module lacks automated test coverage.

### Apply It to Your Work

- **Candidate task:** A recurring backlog of bounded bugs, tests, or small features in a repository with a fast, reliable test suite.
- **Decisive context:** `.squad/team.md`, `.squad/routing.md`, agent charters, `.squad/decisions.md`, and clear acceptance criteria on labeled issues.
- **Delegation and authority:** Ralph triages and monitors, specialists implement, Lead and Tester review (with lockout authority), and named humans own critical-path decisions and every PR merge.
- **Evidence:** Clean `.squad/orchestration-log/` entries, green CI and local test reruns, and merge-ready diffs that require minimal human rework.

## Key Artifacts

- **[`research.md`](research.md)**: Approved research brief, evidence map, FanHub demo plan, inline `.squad/` artifacts, and decision criteria.
- **[`deck.recipe.yml`](deck.recipe.yml)**: Section weighting, three agenda outcomes, and slide-by-slide storyboard plan.
- **[`demo-runbook.md`](demo-runbook.md)**: Single-repo FanHub prep, live-from-zero `.NET 10` stage playbook (`team:dotnet` SubSquad scoping), and 2-minute reset steps.

## Related Patterns

- **[Local Agentic SDLC](../local-agentic-sdlc/README.md)**: Hand-build a 5-agent local crew from scratch before scaling up to Squad.
- **[Custom Agents](../custom-agents/README.md)**: Understand the `.agent.md` primitive that Squad projects into Copilot CLI and VS Code.
- **[Copilot on GitHub](../copilot-on-github/README.md)**: Deep dive on the asynchronous `@copilot` coding agent that Squad's cloud heartbeat dispatches.
- **[GitHub Agentic Workflows](../agentic-workflows/README.md)**: Event-driven repository automation on GitHub Actions.

## References

First-party sources for every claim are listed per slide in the [speaker notes](../../slides/tech-talks/squad/notes.html) and in the `references` frontmatter above.
