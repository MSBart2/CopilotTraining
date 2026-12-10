# Squad: Step Outside the Coding Loop — Research

## Approved brief

**Slug:** `squad`
**Section:** `Agents at Your Keyboard` (natural progression from `local-agentic-sdlc`)
**Duration:** 60 minutes
**Core question:** *"What happens when I step outside the coding loop and let an AI engineering team run the backlog?"*
**Thesis:** Stepping outside the coding loop works when a repository encodes team roles, routing rules, shared memory, continuous work monitoring, and hard review lockouts in plain files so an AI team can drive issues to merge-ready pull requests while humans keep merge authority.
**Judgment lenses:** Delegation + Authority (with Verification as the safety net).
**Demo target:** Single-repo FanHub (`MSBart2/FanHub`) — see [`demo-runbook.md`](demo-runbook.md) for the complete prep, stage choreography, and reset commands:
- **Cold Open (Part 1 — Ahead of time on `demo/squad-node`, `team:node`):** Real, open, merge-ready Node PRs + `.squad/decisions.md` + `.squad/orchestration-log/` (never merged into `main`).
- **Live from Zero (Part 2 — Clean `main`, `team:dotnet`):** FanHub `.NET 10` (`dotnet/Backend` ASP.NET Core + `dotnet/Frontend` Blazor), scoped to `team:dotnet` so Ralph ignores the open Node PRs, using real documented bugs from `dotnet/bugs.md`:
- **Bug #51 (Frontend — Blazor):** `Episodes.razor` cache ignores the season filter (instant visual browser repro).
- **Bugs #2 & #8 (Backend — ASP.NET Core / EF Core):** `CharactersController.cs` missing null check in `DeleteCharacter` (500 on missing ID) and unawaited fire-and-forget `SaveChangesAsync()` in `UpdateCharacter` (parallel backend track).
- **Bugs #21 + #43 (Cross-Layer — Backend + Frontend):** `QuotesController.cs` missing `.Include(q => q.Character)` paired with `Home.razor` crashing on `@randomQuote.Character.Name` (proves auto-Design Review ceremonies, `.squad/decisions.md` contracts, and Reviewer Lockout when one side misses the contract).
- **Bugs #5 & #38 (Security — Human-Routed Critical Path):** `AuthController.cs` MD5 password hashing + returning `PasswordHash` to the client (proves `team-of-humans` routing for sensitive auth code).
**Resolved arc (Structure A + Structure B Cold Open):**
1. **Cold Open & The Shift Outside the Loop** — Open with the "morning-after" promise (merge-ready FanHub `.NET` PRs, `.squad/decisions.md`, and orchestration logs waiting for human review), then show how `.squad/` turns a repository into a persistent specialist team.
2. **Live on FanHub: Cast the Crew, Let Ralph Run** — Start **from zero, live** in `FanHub/dotnet`: run `squad init`, cast a themed .NET team, run parallel codebase discovery, and activate Ralph (`"Ralph, go"` / `squad watch`) against real `dotnet/bugs.md` issues.
3. **Why Lights-Out Stays on the Rails** — Unpack the circuit breakers: Reviewer Lockout, auto-triggered Ceremonies (Design Review on Bugs #21+#43 & failure Retro), governed Memory + `squad nap`, and the human-only merge gate.
4. **How Far Can We Push It? Scenarios, Cloud Handoff & Boundaries** — Tour `team-of-humans` (routing `AuthController.cs` Bugs #5/#38 to a human owner), SubSquads (`scaling-workstreams`), multi-machine `squad watch` with git-ref leases, `keep-my-squad` (`squad export`/`import`), and asynchronous `@copilot` cloud heartbeat (including the exact boundary: `@copilot` reads `copilot-instructions.md` and runs asynchronously without a Squad charter or live ceremonies, then hands its PR back to local Squad reviewers).

### Evidence map

| Claim or mechanism | First-party source | Confidence | Boundary or unknown |
|---|---|---|---|
| `squad init` scaffolds `.github/agents/squad.agent.md` and `.squad/` across 7 AI clients; VS Code and Copilot CLI share `.squad/` | [Installation](https://github.github.com/squad/docs/get-started/installation/), [Five Minute Start](https://github.github.com/squad/docs/get-started/five-minute-start/), [Squad 2.0 Architecture](https://github.github.com/squad/docs/concepts/squad-2-0-architecture/) | Verified | Resolves `.squad/` only from repo root and parents; npm install needs Node 22.5+ (Homebrew/WinGet/install script vendor Node) |
| Parallel specialists run in separate context windows, read `.squad/decisions.md` + personal `history.md`, and Scribe merges proposed decisions | [Architecture](https://github.github.com/squad/docs/concepts/architecture/), [First Session](https://github.github.com/squad/docs/get-started/first-session/), [Memory and Knowledge](https://github.github.com/squad/docs/concepts/memory-and-knowledge/) | Verified | First session is slowest (no accumulated history yet); `squad nap` archives `history.md` >15 KB and `decisions.md` >20 KB |
| Coordinator routes work via 3-layer `.squad/routing.md` (named, domain pattern, skill-aware) | [Routing](https://github.github.com/squad/docs/features/routing/), [Team Setup](https://github.github.com/squad/docs/features/team-setup/) | Verified | Explicit agent naming overrides routing rules |
| Ralph runs across 3 layers: in-session continuous loop (`"Ralph, go"`), local `squad watch` (with multi-machine git-ref leases), and Actions `squad-heartbeat.yml` | [Ralph](https://github.github.com/squad/docs/features/ralph/), [Ralph Reference](https://github.com/github/squad/blob/dev/templates/ralph-reference.md), [CI/CD Integration](https://github.github.com/squad/docs/scenarios/ci-cd-integration/), [Multi-Machine Watch](https://github.github.com/squad/docs/scenarios/multi-machine-watch/) | Verified | Ralph is monitor/triage-only: never implements, approves, merges PRs, or closes issues; lease timing requires `30s <= ttlMs <= 24h`, `skewMarginMs <= 1h`, `ttlMs > 2 * skewMarginMs` |
| Reviewer Lockout prevents an author agent from revising its own rejected PR; coordinator reassigns or escalates to a human | [Reviewer Protocol](https://github.github.com/squad/docs/features/reviewer-protocol/) | Verified | Only Lead, Tester, and User can lock out; lockout is task-specific, persists in `.squad/orchestration-log/`, and is manually clearable by a human |
| Ceremonies auto-trigger design reviews before multi-agent work and retros after build/test failures or rejections | [Ceremonies](https://github.github.com/squad/docs/features/ceremonies/), [SDK-First Mode](https://github.github.com/squad/docs/sdk-first-mode/) | Verified | Configurable in `.squad/ceremonies.md`; teams can disable or skip once per task |
| Memory governance uses typed classes (`TRANSIENT`, `LOCAL`, `DECISION`, `POLICY`, `COPILOT_MEMORY`, `FORBIDDEN`) and writes metadata-only audit logs | [Memory](https://github.github.com/squad/docs/features/memory/) | Verified | Default provider is local-only; Copilot Memory is disabled by default in `.squad/memory/config.json` |
| `@copilot` coding agent joins the roster via `squad:copilot` + `squad-issue-assign.yml` (sole PAT-backed assignment authority), runs asynchronously using `copilot-instructions.md` without a Squad charter or in-session ceremonies | [Copilot Coding Agent](https://github.github.com/squad/docs/features/copilot-coding-agent/) | Verified | Requires `COPILOT_ASSIGN_TOKEN`; API 200/201 confirms assignment only — verify a linked session or `copilot/*` draft PR |
| Scaling & portability scenarios: `existing-repo`, `solo-dev`, `team-of-humans`, `open-source`, `scaling-workstreams` (SubSquads), `keep-my-squad` (`squad export`/`import`) | [Existing Repo](https://github.github.com/squad/docs/scenarios/existing-repo/), [Team of Humans](https://github.github.com/squad/docs/scenarios/team-of-humans/), [Scaling Workstreams](https://github.github.com/squad/docs/scenarios/scaling-workstreams/), [Keep My Squad](https://github.github.com/squad/docs/scenarios/keep-my-squad/), [Export/Import](https://github.github.com/squad/docs/features/export-import/) | Verified | SubSquad `folderScope` is guidance rather than a hard lock; agents call out edits outside scope |

---

## Part 1: Cold Open & The Shift Outside the Loop

**Claim:** Moving from human-in-the-loop prompting to human-outside-the-loop delivery changes the engineer's job from driving each turn to authoring team structure, routing rules, and review gates in `.squad/`.

**Mechanism:**
- **Cold open ("The Morning-After PR Queue"):** Show what a finished Squad run looks like before explaining a single config file — a repo with 2–3 merge-ready PRs, `.squad/decisions.md` capturing architectural choices made during the run, `.squad/orchestration-log/` showing one rejected PR caught and reassigned, and Ralph reporting `"Board is clear."` waiting for a human to review and merge.
- **The `.squad/` operating system:** All team state lives in git-tracked Markdown files inside `.squad/`:
  - `.squad/team.md` — roster, roles, and capabilities (cast from a theme/universe, plus built-in **Scribe** and **Ralph**)
  - `.squad/routing.md` — 3-layer routing manifest (named override, domain/path pattern matching, skill-aware capability check)
  - `.squad/decisions.md` — shared team brain merged by Scribe after every round
  - `.squad/agents/{name}/charter.md` & `history.md` — per-specialist instructions and private domain memory
  - `.squad/ceremonies.md` — auto-triggered design reviews and failure retros
  - `.github/agents/squad.agent.md` — the coordinator agent projected into VS Code and Copilot CLI (or any of 7 supported clients via `squad init --client`)
- **Three-plane architecture (Squad 2.0):** Client plane (host projection & coordinator dispatch), Control/Broker plane (durable sequencing, approvals, resume), Execution plane (`HarnessAdapter` SPI). Same `.squad/` state works identically in VS Code Copilot Chat and Copilot CLI.

**Artifact:** `.squad/team.md` + `.squad/routing.md` (illustrative FanHub team layout matching Squad's Markdown schema):

```markdown
# .squad/team.md (excerpt — FanHub .NET 10)
| Member | Role | Domain |
|---|---|---|
| Hicks | Lead | Architecture, scope, code review, PR approval |
| Ripley | Frontend Dev | Blazor components, Razor pages, UI state |
| Dallas | Backend Dev | ASP.NET Core controllers, EF Core, SQLite |
| Lambert | Tester | xUnit/bUnit regression & edge-case coverage |
| Scribe | (built-in, silent) | Memory, decisions.md, session logs |
| Ralph | (built-in, monitor) | Backlog triage, work-check loop, status |
```

```markdown
# .squad/routing.md (excerpt — FanHub .NET 10)
| Pattern / Domain | Owner | Notes |
|---|---|---|
| `dotnet/Frontend/**` | Ripley | Blazor pages, caches, UI error states |
| `dotnet/Backend/Controllers/**`, `Data/**` | Dallas | ASP.NET Core APIs, EF Core queries |
| `dotnet/Backend/Controllers/AuthController.cs` | Human Lead | Security/auth critical path (team-of-humans pause) |
| `**/*.Tests/**` | Lambert | Regression & edge-case verification |
| Architecture, cross-layer contracts, PR review | Hicks | Final technical review before human merge |
```

**Evidence:** Running `squad init` in a repo root creates `.github/agents/squad.agent.md` and `.squad/templates/`; selecting `Squad` in Copilot CLI (`/agent Squad`) or VS Code (`/agents`) immediately shares the exact same `.squad/` state.

**Boundary:** Squad resolves `.squad/` only from the current repository root and its parent directories (never from a user-profile fallback). For a one-file hotfix or exploratory spike, a single Copilot session is faster than spinning up a full roster.

**Facts to know:**
- Install via `npm install -g @bradygaster/squad-cli@latest` (requires Node.js 22.5+), `brew install --cask squad`, `winget install --id bradygaster.Squad --exact`, or verified install script (the native installers vendor Node.js). [Installation](https://github.github.com/squad/docs/get-started/installation/)
- Supported clients via `--client`: GitHub Copilot (CLI & VS Code), Claude Code, Kiro, OpenCode, Cursor, OpenAI Codex, Google Antigravity. [README](https://github.com/github/squad/blob/dev/README.md)
- `squad doctor` runs a 9-check validation of `.squad/` health. [Migration](https://github.github.com/squad/docs/get-started/migration/)

---

## Part 2: Live on FanHub — Cast the Crew, Let Ralph Run

**Claim:** Dropping Squad into an existing codebase (`FanHub`) turns a backlog of real bugs into parallel specialist execution with persistent memory and continuous loop momentum — without hand-holding each step.

**Mechanism:**
- **Existing Repo onboarding from zero, live:** In a fresh `FanHub` clone targeting `dotnet/`, run `squad init`, select Squad in Copilot CLI, and describe the stack (`.NET 10` ASP.NET Core Web API in `dotnet/Backend` + Blazor Server/WebApp in `dotnet/Frontend`). Squad casts the team (e.g., *Aliens* or *Matrix* universe), writes charters, and spawns all specialists in parallel in separate context windows to audit `dotnet/` and seed their initial `history.md` files.
- **Activating Ralph (Layer 1 — In-session loop):** Point the crew at real reproducible bugs from `dotnet/bugs.md`:
  - **Bug #51 (`Episodes.razor`):** `cachedEpisodes` ignores the season filter — routes to Frontend (Blazor).
  - **Bugs #2 & #8 (`CharactersController.cs`):** `DeleteCharacter` missing null check + `UpdateCharacter` unawaited `SaveChangesAsync()` — routes to Backend (ASP.NET Core) in parallel.
  - **Bugs #21 + #43 (`QuotesController.cs` + `Home.razor`):** Missing `.Include(q => q.Character)` causing `NullReferenceException` on `@randomQuote.Character.Name` — cross-layer contract between Backend and Frontend.
  Say `"Ralph, go"`:
  1. Ralph scans the GitHub board for untriaged/ready issues, draft PRs, review feedback, and CI status.
  2. Ralph reports findings to the coordinator (Ralph is monitor/triage-only — it never implements or merges).
  3. Coordinator checks `.squad/routing.md` and dispatches specialists in parallel (Ripley on `Episodes.razor`, Dallas on `CharactersController.cs`, Lambert writing xUnit/bUnit regression tests).
  4. Agents write learnings to `history.md` and propose entries to the decisions inbox; Scribe merges them into `.squad/decisions.md`.
  5. **Critical Ralph loop rule:** After collecting results, the coordinator does *not* pause for user input — Ralph immediately scans the board again and continues cycling until the board is empty or a human says `"idle"` or `"stop"`.
- **Stepping away from the terminal (Layer 2 — Local Watch):** `squad watch --interval 10` (triage) or `squad watch --execute` (full local polling monitor) keeps the loop running persistently while the developer works on something else.

**Artifact:** FanHub `.NET 10` live-from-zero demo command sequence + Ralph loop flow:

```powershell
# In a clean FanHub clone (starting from zero, live on stage)
squad init
squad doctor                  # 9-check .squad/ verification

# Start Copilot CLI and select the Squad coordinator
copilot
# /agent Squad
# Prompt 1 (Zero-to-team onboarding on FanHub .NET):
#   "We are working on the .NET 10 app under dotnet/ (ASP.NET Core Backend + Blazor Frontend).
#    Audit the solution, map dotnet build/test commands, and seed your histories."
# Prompt 2 (Activate continuous backlog delivery):
#   "Ralph, go"
```

```powershell
# Persistent local watchdog outside the chat session
squad watch --interval 10     # triage-only polling
squad watch --execute         # full autonomous execution monitor
squad watch --health          # inspect lease/claim counters
```

**Evidence:** Observable live on stage in FanHub `.NET`: zero-to-team `squad init` casting, parallel specialist discovery across `dotnet/Backend` and `dotnet/Frontend`, newly populated `.squad/decisions.md` and `.squad/agents/*/history.md`, branches `squad/{issue-number}-{slug}`, and merge-ready PRs waiting for human review.

**Boundary:** The first session is the slowest because agents start with empty `history.md` files; narrating the live parallel discovery while it runs turns that cold-start beat into a teaching moment about why sessions 2–3 compound so much faster.

**Facts to know:**
- Scribe and Ralph are always present on every Squad roster automatically. [First Session](https://github.github.com/squad/docs/get-started/first-session/)
- When the board clears, Ralph enters idle-watch (default recheck every 10 minutes) or recommends `squad watch` for persistent polling. [Ralph Reference](https://github.com/github/squad/blob/dev/templates/ralph-reference.md)
- Only three things stop Ralph's active loop: an empty board, `"idle"` / `"stop"`, or ending the session. [Ralph](https://github.github.com/squad/docs/features/ralph/)

---

## Part 3: Why Lights-Out Stays on the Rails

**Claim:** Humans can safely step outside the coding loop because Squad replaces keystroke-by-keystroke supervision with structural circuit breakers: Reviewer Lockout, auto-triggered Ceremonies, governed Memory, and a non-negotiable human merge gate.

**Mechanism:**
- **Reviewer Lockout (breaking the self-fix retry loop):** When a designated reviewer (**Lead** or **Tester**) rejects a PR, the original author agent is **locked out** from revising that issue/PR. The coordinator must either reassign to a different specialist with a fresh perspective or escalate to a human if all eligible agents are exhausted. Lockout state persists across sessions in `.squad/orchestration-log/` and can be manually cleared by a human (`"Unlock Ripley for issue #202"`).
- **Auto-triggered Ceremonies (`.squad/ceremonies.md`):**
  - *Design review* fires automatically before multi-agent work begins so specialists agree on contracts before editing.
  - *Retrospective* fires automatically after build failures, test failures, or reviewer rejections — capturing root cause and action items into decisions.
  - Humans can trigger (`"Run a retro"`), customize, skip once, or disable any ceremony.
- **Governed Memory & Hygiene (`.squad/memory/config.json` + `squad nap`):**
  - Typed memory classes (`TRANSIENT`, `LOCAL`, `DECISION`, `POLICY`, `COPILOT_MEMORY`, `FORBIDDEN`) reject unknown classes; metadata-only audit records log to `.squad/memory/audit.jsonl`.
  - Default provider is local-only (Copilot Memory disabled by default).
  - When `history.md` exceeds 15 KB or `decisions.md` exceeds 20 KB, `squad nap` deterministically moves older `##` sections verbatim into `history-archive.md` / `decisions-archive.md` (preserving `## Core Context` and the last 5 sections) so context windows stay lean.
- **The Authority Line:** Ralph monitors and triages; specialists implement; Lead/Tester review and can lock out; **only a human merges PRs** and resolves escalations.

**Artifact:** Reviewer Lockout escalation flow + `.squad/ceremonies.md` / `squad nap` controls:

```text
# Reviewer Lockout flow (persisted in .squad/orchestration-log/)
Ripley implements PR for FanHub .NET Bugs #21/#43 (Home.razor quote crash)
  -> Hicks (Lead) reviews -> REJECTED (null-guards Home.razor, but QuotesController.cs still omits .Include(q => q.Character))
  -> Ripley LOCKED OUT for this issue (cannot self-revise)
  -> Coordinator reassigns to Dallas (Backend) + Lambert (Tester) for fresh cross-layer fix
  -> If second reviewer rejection exhausts team:
     Coordinator escalates to human:
     "All agents locked out for this issue. Options: 1) Manual fix, 2) Unlock + guidance, 3) Close."
```

```powershell
# Context hygiene & governance checks
squad nap                     # archive old ## sections (>15 KB history / >20 KB decisions)
squad nap --deep              # keep only Core Context + last 3 sections
# Inspect governance policy and audit trail:
# .squad/memory/config.json   (default provider: local, Copilot Memory: disabled)
# .squad/memory/audit.jsonl   (metadata-only audit log)
```

**Evidence:** An actual Reviewer Lockout event recorded in `.squad/orchestration-log/` (or triggered during the FanHub rehearsal) showing the author locked out, a second agent resolving the edge case, and a failure-triggered retro appending the lesson to `.squad/decisions.md`.

**Boundary:** Reviewer Lockout relies on designated reviewers (Lead, Tester) actually having meaningful verification criteria (tests, lint, architecture rules). If the repo has no tests and vague charters, reviewers approve weak code and the circuit breaker never trips.

**Facts to know:**
- Only **Lead**, **Tester**, and **User (human)** can lock out agents; peer specialists (e.g., Frontend/Backend) cannot lock out each other. [Reviewer Protocol](https://github.github.com/squad/docs/features/reviewer-protocol/)
- Scribe detects conflicting directives and prompts the human: `"Replace, merge, or skip?"`. [Memory and Knowledge](https://github.github.com/squad/docs/concepts/memory-and-knowledge/)
- `squad nap` does *not* summarize — it moves older `##` sections word-for-word to `*-archive.md`, keeping `## Core Context` + the last 5 `##` sections (3 with `--deep`). [Memory and Knowledge](https://github.github.com/squad/docs/concepts/memory-and-knowledge/)

---

## Part 4: How Far Can We Push It? Scenarios, Cloud Handoff & Boundaries

**Claim:** Once a team trusts the local `.squad/` loop, Squad's scenario ecosystem lets us scale horizontally, mix human teammates into routing, carry trained teams across repos, and extend to asynchronous cloud execution with `@copilot` — while staying clear-eyed about what changes in the cloud.

**Mechanism:**
- **Cloud Heartbeat + `@copilot` (the honest local vs. cloud comparison):**
  - `.github/workflows/squad-heartbeat.yml` runs on issue close, PR merge, or manual dispatch, triaging issues via `.squad/routing.md`.
  - When auto-assign is enabled, heartbeat dispatches `.github/workflows/squad-issue-assign.yml` (the **sole** PAT-backed assignment authority using `COPILOT_ASSIGN_TOKEN`) to assign `copilot-swe-agent [bot]`.
  - **Crucial nuance for practitioners:** `@copilot` joins the roster as an asynchronous cloud worker — it does **not** get a cast persona, a Squad charter, or live in-session ceremonies. It reads `.github/copilot-instructions.md`, can write decisions to the inbox for Scribe, and opens a `copilot/*` draft PR. Your local Squad specialists (Lead, Tester) then review its PR, keeping Reviewer Lockout and Scribe memory intact.
- **Four high-leverage scenarios from `github/squad`:**
  1. **`team-of-humans` (Mixed Human + AI Routing):** Add real teammates to `.squad/team.md` and route critical paths (auth, payments, security, architecture) directly to humans. When a task routes to a human, the coordinator pauses until the human's decision is relayed.
  2. **`scaling-workstreams` (SubSquads):** Partition a monorepo or busy backlog with `team:*` labels (e.g., `team:frontend`, `team:api`). Each Codespace or machine runs one SubSquad scoped to its label slice and `folderScope`.
  3. **`multi-machine-watch` (Distributed Ralph):** Multiple machines run `squad watch` concurrently using git-ref work claim leases (`30s <= ttlMs <= 24h`, `skewMarginMs <= 1h`, `ttlMs > 2 * skewMarginMs`) with `squad watch --health` and OpenTelemetry counters (`squad.watch.claims.*`).
  4. **`keep-my-squad` (`squad export` / `squad import`):** Export your team's roster, casting universe, earned skills, and architectural decisions to `squad-export.json` (or a backup repo branch) and import that seasoned crew straight into your next project.

**Artifact:** Local Squad vs. Cloud `@copilot` capability comparison + scenario selector:

```yaml
# .github/workflows/squad-heartbeat.yml + squad-issue-assign.yml contract
# 1. Event (issue closed / PR merged / workflow_dispatch) wakes Ralph heartbeat
# 2. Heartbeat reads .squad/routing.md -> applies squad:copilot label
# 3. Dispatches squad-issue-assign.yml (uses COPILOT_ASSIGN_TOKEN)
# 4. Verifies HTTP 200/201 with copilot-swe-agent[bot] assignee
# 5. Human/Squad verifies linked session or copilot/* draft PR
# 6. Local Squad Lead/Tester reviews PR; human merges
```

```powershell
# Carry a trained team to your next repository
squad export --out ./backups/fanhub-squad.json
# In a new repo:
squad import ./backups/fanhub-squad.json
```

**Evidence:** First-party Squad scenario docs and workflow templates (`squad-issue-assign.yml` strict preflight + assignment verification, `squad export` JSON manifest preserving universe names and earned skills).

**Boundary:** Cloud `@copilot` trades away cast personas, charters, and live ceremonies in exchange for asynchronous, laptop-closed execution. SubSquad `folderScope` is guidance rather than a hard filesystem lock. And when a problem requires deep product ambiguity or novel architecture exploration, stay inside the loop with a human-led session.

**Facts to know:**
- In `squad-issue-assign.yml`, API acceptance or a green Actions job alone does not prove a coding session started — verify a linked Copilot session or `copilot/*` draft PR. [Copilot Coding Agent](https://github.github.com/squad/docs/features/copilot-coding-agent/)
- `squad watch` exports OpenTelemetry metrics (`squad.watch.claims.*`) when `OTEL_EXPORTER_OTLP_ENDPOINT` or `SQUAD_TELEMETRY=1` is set. [Multi-Machine Watch](https://github.github.com/squad/docs/scenarios/multi-machine-watch/)
- `squad export` strips project-specific histories while preserving roster, casting universe, earned skills, and architectural decisions. [Keep My Squad](https://github.github.com/squad/docs/scenarios/keep-my-squad/), [Export/Import](https://github.github.com/squad/docs/features/export-import/)

---

## Decision criteria

| Situation | Recommended approach | Why |
|---|---|---|
| Single quick bug fix, exploratory spike, or unfamiliar problem | Single Copilot CLI / VS Code session | Lower overhead; human stays inside the loop to discover requirements |
| Hand-crafted, tightly controlled 5-step local workflow on one bug | Custom local orchestrator (see `local-agentic-sdlc`) | Full transparency into every prompt line and `.team/` file |
| Recurring multi-issue backlog where specialists benefit from persistent memory, parallel work, and automatic review/triage | **Squad (local + Ralph / `squad watch`)** | Full personas, charters, ceremonies, Scribe memory, Reviewer Lockout, continuous queue execution |
| Overnight or unattended backlog drain on well-specified issues | **Squad + Cloud Heartbeat (`@copilot`)** | Runs without a local session; `@copilot` uses `copilot-instructions.md` and hands PRs back for Squad/human review |
| High-risk paths (auth, payments, compliance) inside an automated backlog | **Squad `team-of-humans` routing** | Coordinator automatically pauses and routes sensitive paths to named human owners |

---

## Use cases

- **Existing Repo Maintenance (FanHub demo):** Drop Squad into an existing React + Express repo, run parallel onboarding, and let Ralph drain labeled bugs into merge-ready PRs with regression tests and Lead review. *(Target outcome: observable in live rehearsal; measure PR readiness and lockout catch rate rather than assuming time savings.)*
- **Solo Developer Force Multiplier (`solo-dev`):** Trim the roster to 3 specialists (Lead, Builder, Tester) so a solo engineer gets real architectural second opinions, edge-case tests, and Reviewer Lockout without a 5-person team.
- **Open-Source Maintainer (`open-source`):** Use Ralph triage + routing rules to label incoming issues, flag duplicates, and route `good-first-issue` items while maintainers keep final merge authority.
- **Multi-Repo Team Portability (`keep-my-squad`):** Build conventions and skills across Project A, export `squad-export.json`, and start Project B with an already-trained team.

---

## Actions

### Today
- **Try:** Install Squad (`npm install -g @bradygaster/squad-cli@latest` or `winget`/`brew`), run `squad init` and `squad doctor` in one existing repo, and run a single parallel codebase discovery session in Copilot CLI or VS Code.
- **Expected signal:** `.squad/team.md`, `.squad/routing.md`, `.squad/decisions.md`, and per-agent `history.md` files populate with real conventions from your repo.
- **Validate:** Run `squad doctor` (9/9 checks green) and inspect `.squad/decisions.md` for accuracy against your repo.

### This Week
- **Build:** Label 2–3 bounded, well-tested backlog bugs with `squad`, tune `.squad/routing.md` (including any human-only paths), and run `"Ralph, go"` inside a session — intentionally letting the Lead review each PR before you look at it.
- **Expected signal:** Specialists open separate branches/PRs, Scribe logs decisions, and any weak attempt triggers Reviewer Lockout to route work to a fresh specialist.
- **Validate:** Inspect `.squad/orchestration-log/`, rerun the test suite locally on each branch, and verify every PR meets your merge bar before merging.

### This Month
- **Pilot:** Choose one low-risk workstream and graduate to `squad watch --execute` (or add `.github/workflows/squad-heartbeat.yml` + `squad-issue-assign.yml` for `@copilot` issues) with explicit escalation rules and weekly `squad nap` hygiene.
- **Success measure:** Track PR acceptance rate on first human review, Reviewer Lockout catch count, and human intervention frequency (targets to measure during the pilot).
- **Boundary:** Pause automated dispatch and revert to interactive sessions if PR rework exceeds your threshold, if `decisions.md` drifts from team standards, or if an area lacks reliable automated tests.

---

## Sources

### Squad Documentation (First-Party)
- [github/squad README](https://github.com/github/squad/blob/dev/README.md)
- [Installation](https://github.github.com/squad/docs/get-started/installation/)
- [Five Minute Start](https://github.github.com/squad/docs/get-started/five-minute-start/)
- [First Session](https://github.github.com/squad/docs/get-started/first-session/)
- [Migration & `squad doctor`](https://github.github.com/squad/docs/get-started/migration/)
- [Architecture](https://github.github.com/squad/docs/concepts/architecture/)
- [Squad 2.0 Architecture](https://github.github.com/squad/docs/concepts/squad-2-0-architecture/)
- [Memory and Knowledge (`squad nap`)](https://github.github.com/squad/docs/concepts/memory-and-knowledge/)
- [GitHub Workflow](https://github.github.com/squad/docs/concepts/github-workflow/)
- [Ralph — Work Monitor](https://github.github.com/squad/docs/features/ralph/)
- [Ralph Reference Template](https://github.com/github/squad/blob/dev/templates/ralph-reference.md)
- [Reviewer Protocol (Lockout)](https://github.github.com/squad/docs/features/reviewer-protocol/)
- [Ceremonies](https://github.github.com/squad/docs/features/ceremonies/)
- [Memory Governance](https://github.github.com/squad/docs/features/memory/)
- [Routing](https://github.github.com/squad/docs/features/routing/)
- [Team Setup](https://github.github.com/squad/docs/features/team-setup/)
- [Copilot Coding Agent Integration](https://github.github.com/squad/docs/features/copilot-coding-agent/)
- [Export / Import](https://github.github.com/squad/docs/features/export-import/)
- [SDK-First Mode](https://github.github.com/squad/docs/sdk-first-mode/)
- [Extensibility](https://github.github.com/squad/docs/guide/extensibility/)

### Squad Scenarios
- [Existing Repo](https://github.github.com/squad/docs/scenarios/existing-repo/)
- [CI/CD Integration](https://github.github.com/squad/docs/scenarios/ci-cd-integration/)
- [Team of Humans](https://github.github.com/squad/docs/scenarios/team-of-humans/)
- [Solo Dev](https://github.github.com/squad/docs/scenarios/solo-dev/)
- [Open Source](https://github.github.com/squad/docs/scenarios/open-source/)
- [Scaling Workstreams (SubSquads)](https://github.github.com/squad/docs/scenarios/scaling-workstreams/)
- [Multi-Machine Watch with Work Claims](https://github.github.com/squad/docs/scenarios/multi-machine-watch/)
- [Keep My Squad](https://github.github.com/squad/docs/scenarios/keep-my-squad/)

### FanHub & Companion Copilot Docs
- [FanHub Repository (`MSBart2/FanHub`)](https://github.com/MSBart2/FanHub)
- [FanHub Issue #202 (Episodes Season 2 filter bug)](https://github.com/MSBart2/FanHub/issues/202)
- [GitHub Copilot Custom Agents Configuration](https://docs.github.com/en/copilot/reference/custom-agents-configuration)
- [VS Code Subagents and Orchestration](https://code.visualstudio.com/docs/agents/run/subagents)
