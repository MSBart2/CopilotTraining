# Squad Tech Talk — Single-Repo FanHub Demo Runbook

> **Strategy:** Use **one** FanHub repository (`MSBart2/FanHub`) with two non-colliding tracks:
> 1. **Ahead of time (`demo/squad-node` branch, `team:node`):** Run Squad on FanHub's `node/` app so real, open, merge-ready PRs, `.squad/decisions.md`, and `.squad/orchestration-log/` are waiting on GitHub for the **Part 1 Cold Open**. Never merge this branch into `main`.
> 2. **Live on stage (`main` branch, `team:dotnet`):** Start from **zero** (no `.squad/` directory) on FanHub's `.NET 10` app (`dotnet/Backend` + `dotnet/Frontend`), cast the crew live, and let Ralph run real bugs from `dotnet/bugs.md` scoped to `team:dotnet` so it never touches the open Node PRs.

---

## 1. Prerequisites (Verify Once)

```powershell
# Confirm Squad CLI and Copilot CLI are installed and authenticated
squad --version
copilot --version
gh auth status
dotnet --version          # .NET 10 SDK
node --version            # Node 22.5+ (if using npm-installed squad-cli)
```

If Squad is not installed yet:

```powershell
winget install --id bradygaster.Squad --exact
# or: npm install -g @bradygaster/squad-cli@latest
```

---

## 2. Ahead-of-Time Prep: Build the "Morning-After" Cold Open (`node/`)

Run this **once** (the evening before your first delivery). You never need to reset it between talks.

### Step 2.1 — Create the prep branch & initialize Squad

```powershell
cd C:\Users\rmathis\source\FanHub
git switch main
git pull
git switch -c demo/squad-node

squad init
squad doctor              # confirm 9/9 checks green
```

### Step 2.2 — Label the 3 Node Cold Open issues with `squad` + `team:node`

Label three existing open `lang:node` issues in `MSBart2/FanHub` (`#202` Episodes Season 2 filter bug, `#211` QuoteDisplay tests, `#212` CharacterCard tests — plus optional `#213` Header tests) with both `squad` and `team:node`:

```powershell
gh label create "squad" --color "5319e7" --force
gh label create "team:node" --color "0e8a16" --force
gh label create "team:dotnet" --color "1d76db" --force

# Label the 3 Node Cold Open issues
gh issue edit 202 --add-label "squad,team:node"   # Season filter shows wrong episodes after load
gh issue edit 211 --add-label "squad,team:node"   # [Node] Add tests for QuoteDisplay
gh issue edit 212 --add-label "squad,team:node"   # [Node] Add tests for CharacterCard
# Optional 4th:
# gh issue edit 213 --add-label "squad,team:node" # [Node] Add tests for Header
```

### Step 2.3 — Run Squad & Ralph to produce real open PRs + logs

```powershell
copilot
```

Inside Copilot CLI:

```text
/agent Squad
```

Prompt 1 (connect GitHub Issues Mode, cast a themed crew, and require branch-per-issue PRs):

```text
Connect to MSBart2/FanHub.
Cast the team from the Aliens universe (Lead, Frontend, Backend, Tester).
We are working exclusively on the Node.js app under node/ (React frontend in node/frontend, Express API in node/backend).
Scope this squad to issues labeled team:node.
Record this delivery rule in decisions.md: for every issue, create a dedicated branch off main (squad/{issue-number}-{slug}), run tests, commit, push to origin, and open a GitHub PR with "Closes #<N>" in the body.
Audit node/, record build/test commands, and seed your histories.
```

Prompt 2 (let Ralph drain the `team:node` issues):

```text
Ralph, go
```

### Step 2.4 — Capture a real Reviewer Lockout + Retro artifact (for Part 3)

If the Lead did not naturally reject a PR during the run, trigger one genuine lockout so `.squad/decisions.md` (and `.squad/log/`) has a real artifact to inspect in Part 3:

```text
Have the Lead review the PR for #202 strictly for edge-case coverage (All Seasons/null filter states, filter-switching, cache-TTL, and empty responses) and reject if any edge case is missing.
```

Optional (so `.squad/log/` also has a saved ceremony record):

```text
Run a retrospective on that rejection and lockout, and save the ceremony log in .squad/log/ and update decisions.md.
```

### Step 2.5 — Commit `.squad/` ONLY on `demo/squad-node` and push the branch

```powershell
git add .squad .github/agents/squad.agent.md
git commit -m "demo: pre-seeded Squad Node state for Morning-After Cold Open"
git push -u origin demo/squad-node
```

**Verify before finishing prep:**
- `FanHub/pulls` has 3 **open**, merge-ready `squad/*` PRs for Node (`#202`, `#211`, `#212`).
- `demo/squad-node` has populated `.squad/decisions.md` (including the Lead lockout entry), `.squad/routing.md`, and `.squad/agents/*/history.md` visible on GitHub.
- `main` has **no** `.squad/` folder and **no** `.github/agents/squad.agent.md`.

---

## 3. Pre-Talk Prep: Label the 4 Existing `.NET 10` Demo Issues (`team:dotnet`)

All 62 `dotnet/bugs.md` bugs are **already filed as open `lang:dotnet` issues** in `MSBart2/FanHub` (`issue # = Bug # + 46`). Do **not** create duplicate issues — just verify and label the 4 existing ones with `squad,team:dotnet`:

1. **Issue `#67` (`dotnet/bugs.md` Bug #21 — Primary Live Target):** `[.NET] [BUG] N+1 Query Problem in GetQuotes` (`team:dotnet`, `lang:dotnet`, `severity:medium`) — designed & reviewed by **Bishop** (Data Engineer — EF Core/SQLite) and **Vasquez** (Backend Developer — ASP.NET Core API)
2. **Issue `#97` (`dotnet/bugs.md` Bug #51 — Frontend / Blazor):** `Episodes.razor` cache ignores season filter *(queued for Ralph)*
3. **Issue `#48` (`dotnet/bugs.md` Bug #2 — Backend / ASP.NET Core):** `DeleteCharacter` null reference exception in `CharactersController.cs` *(optional pair: `#54` for Bug #8 unawaited `SaveChangesAsync`; queued for Ralph)*
4. **Issue `#51` (`dotnet/bugs.md` Bug #5 — Security / Human-Routed Critical Path):** `AuthController.cs` MD5 password hashing *(routes to you via `team-of-humans` in `.squad/routing.md`)*

```powershell
# Confirm the 4 existing issue titles first
foreach ($n in 97, 48, 67, 51) { gh issue view $n -R MSBart2/FanHub --json number,title,state --jq '"#\(.number) [\(.state)] \(.title)"' }

# Apply squad + team:dotnet labels so only your live .NET crew picks them up
foreach ($n in 97, 48, 67, 51) { gh issue edit $n -R MSBart2/FanHub --add-label "squad,team:dotnet" }
```

---

## 4. Five Minutes Before Going on Stage

```powershell
cd C:\Users\rmathis\source\FanHub
git switch main
git pull

# Confirm main is completely clean (no .squad/ folder)
Test-Path .squad                                 # expect: False
Test-Path .github/agents/squad.agent.md          # expect: False

# Pre-warm NuGet packages so live dotnet build/test is instant
dotnet restore dotnet/Backend/Backend.csproj
dotnet restore dotnet/Frontend/Frontend.csproj
```

**Arrange two windows:**
- **Window 1 (Browser):** Open `https://github.com/MSBart2/FanHub/pulls` (showing the open Node PRs) + a second tab on `https://github.com/MSBart2/FanHub/blob/demo/squad-node/.squad/decisions.md` (showing the Lead rejection & lockout record).
- **Window 2 (Terminal):** Open at `C:\Users\rmathis\source\FanHub` on clean `main`, ready to run `squad init`.

---

## 5. Live Stage Playbook

Start the talk on **Slide 1** (`http://127.0.0.1:8080/tech-talks/squad/`, press `N` for synced speaker notes on your second screen). Use this **Slide ↔ Window** cue sheet to know the exact moment to switch:

| Slides | On Screen | Action |
|---|---|---|
| **Slides 1–4** | **Slides** | Title → Core Question → Contents → Part 1 Opener *(~3 min)* |
| **Slide 5** *(Cold Open)* | **Slides → Window 1 (Browser)** | Show Slide 5, then flip to **Window 1** (`FanHub/pulls` + `demo/squad-node/.squad/decisions.md`) to show the 3 open Node PRs and the Lead lockout. Minimize Window 1. |
| **Slides 6–10** | **Slides** | Inside vs Outside the Loop → `.squad/` anatomy → Routing → 3 planes → Part 2 Opener *(~9 min)* |
| **Slide 11** *(1. Install)* | **Window 2 (Terminal)** | Confirm `ls .squad` is empty → run `squad init && squad doctor` → launch `copilot` → `/agent Squad` → paste **Prompt 1**. |
| **Slide 12** *(2. Explore)* | **Slides → Window 2** | Explain who is on the Squad (Ripley, **Bishop**, **Vasquez**, Hicks + Scribe & Ralph) while specialists audit `dotnet/` in parallel. |
| **Slide 13** *(3. Ask)* | **Window 2 (Terminal)** | Run the three interactive prompts live: **`who is on our team?`**, **`squad commands`**, and **`list open bugs`**. |
| **Slide 14** *(4. Assign #67)* | **Window 2 (Terminal)** | Assign **bug `#67`** (`[.NET] [BUG] N+1 Query Problem in GetQuotes`, `team:dotnet`, `lang:dotnet`, `severity:medium`) to Squad. |
| **Slide 15** *(5. Watch work)* | **Window 2 + Slides** | Watch **Bishop** (Data Engineer — EF Core/SQLite) and **Vasquez** (Backend Developer — ASP.NET Core API) design, implement on `squad/67-*`, and cross-review the fix. |
| **Slide 16** *(6. Inspect)* | **Window 2 (Terminal)** | Inspect the review outcome, `.squad/decisions.md`, `.squad/agents/bishop/history.md`, and `.squad/agents/vasquez/history.md`. |
| **Slides 17–18** *(7. Ralph)* | **Slides → Window 2** | Introduce Ralph (Slide 17), then type **`Ralph, go`** (Slide 18) to drain remaining `team:dotnet` issues (`#97`, `#48`, pausing `#51`) and show `squad watch --execute`. Leave it running! |
| **Slides 19–20** | **Slides** | Part 3 Opener → Reviewer Lockout Flow |
| **Slide 21** *(Lockout receipts)* | **Window 2 → Window 1 (backup)** | Inspect live `.squad/decisions.md` in **Window 2** (or flip to **Window 1** `demo/squad-node/.squad/decisions.md` for the guaranteed Lead lockout) and check for newly opened `.NET` PRs. |
| **Slides 22–36** | **Slides** | Ceremonies → Memory & `squad nap` → Authority Line → Part 4 Scenarios & Cloud `@copilot` → Closing *(optional finale on Slide 36: pop back to `FanHub/pulls` to reveal finished `.NET` PRs)*. |

### Part 1 — Cold Open ("The Morning-After Promise") → Window 1
1. Open **Window 1 (`FanHub/pulls`)**: point out the 3 open Node PRs (`#202`, `#211`, `#212`), green checks, and review comments waiting for one human merge click.
2. Flash `demo/squad-node/.squad/decisions.md` (and `.squad/log/` if you ran the retro) showing the Lead rejection and lockout record.
3. Transition: *"Now let's close that tab, switch to a spotless `main` branch, and build a brand-new `.NET 10` team from zero."*

### Part 2 — From Zero, Live on FanHub `.NET 10` → Window 2
Follow the exact 7-step flow: **Install → Explore → Ask → Assign → Watch work → Inspect → Ralph**.

1. **Install** — Confirm zero state, initialize, and launch Squad:
   ```powershell
   git status
   ls .squad    # not found!
   squad init
   squad doctor
   copilot
   ```
   ```text
   /agent Squad
   ```
   **Prompt 1 (Connect GitHub + Cast + Scope to `team:dotnet` + PR Rule):**
   ```text
   Connect to MSBart2/FanHub.
   Cast the team from the Aliens universe (Ripley as Lead/Architect, Bishop as Data Engineer for EF Core/SQLite, Vasquez as Backend Developer for ASP.NET Core API, Hicks as Blazor Frontend / Tester).
   We are working exclusively on the .NET 10 app under dotnet/ (ASP.NET Core Backend + EF Core/SQLite in dotnet/Backend and Blazor Frontend in dotnet/Frontend).
   Scope this squad to issues labeled team:dotnet (ignore any open Node PRs or team:node issues).
   Route dotnet/Backend/Controllers/AuthController.cs to me (human lead) so security/auth changes pause for my approval.
   Record this delivery rule in decisions.md: for every issue, create a dedicated branch off main (squad/{issue-number}-{slug}), run dotnet build/test, commit, push to origin, and open a GitHub PR with "Closes #<N>" in the body.
   Audit dotnet/, map dotnet build and test commands, and seed your histories.
   ```
2. **Explore** — Explain who is on the Squad (Ripley, Bishop, Vasquez, Hicks + always-on Scribe and Ralph) and show how each specialist seeds `.squad/agents/*/history.md`.
3. **Ask** — Run these three interactive prompts *before* assigning work:
   ```text
   who is on our team?
   ```
   ```text
   squad commands
   ```
   ```text
   list open bugs
   ```
4. **Assign** — Assign bug **`#67`** (`[.NET] [BUG] N+1 Query Problem in GetQuotes`, `team:dotnet`, `lang:dotnet`, `severity:medium`):
   ```text
   Work on #67 ([.NET] [BUG] N+1 Query Problem in GetQuotes). Have Bishop and Vasquez design the fix, implement it on a branch, and review it.
   ```
5. **Watch work** — Narrate the live design and review process between **Bishop** (Data Engineer — EF Core/SQLite) and **Vasquez** (Backend Developer — ASP.NET Core API) as they diagnose the N+1 query, add `.Include(q => q.Character)` + `AsNoTracking()`, update `QuotesController.GetQuotes`, run `dotnet build`/`dotnet test`, and cross-review the PR.
6. **Inspect** — Inspect the review outcome, `.squad/decisions.md` (Scribe's merged N+1 prevention rule), and agent histories (`.squad/agents/bishop/history.md`, `.squad/agents/vasquez/history.md`).
7. **Ralph** — Now that the room trusts the interactive loop, activate Ralph on the remaining `team:dotnet` issues:
   ```text
   Ralph, go
   ```
   Watch Ralph scan the remaining `team:dotnet` issues (`#97`, `#48`), dispatch specialists in parallel, and pause `AuthController.cs` (`#51`) at your Human Lead gate — then mention `squad watch --execute` for persistent background polling.

### Part 3 — Lights-Out Rails → Window 2 (live) + Window 1 (`demo/squad-node` backup)
- Inspect live `.squad/decisions.md` and `.squad/memory/config.json` in Window 2.
- If the live run hasn't hit a Reviewer Lockout yet, flip briefly to **Window 1 (`demo/squad-node/.squad/orchestration-log/`)** to show the real lockout log and retro entry, then flip back to Window 2 to show newly opened `.NET` PRs landing live.

### Part 4 — Scale & Cloud
- Point back to the `team:dotnet` filter you just used live: *"You already saw SubSquad scoping in action — that's how we kept our live `.NET` crew completely isolated from the open Node PRs in the same repo."*

---

## 6. Post-Talk Reset (2 Minutes)

Leave `demo/squad-node` and the open Node PRs completely untouched. Reset only the live `.NET` run:

```powershell
cd C:\Users\rmathis\source\FanHub
git switch main

# Remove local Squad files created during the live demo
Remove-Item -Recurse -Force .squad -ErrorAction SilentlyContinue
Remove-Item -Force .github/agents/squad.agent.md -ErrorAction SilentlyContinue

# Delete local squad/* branches created during the live demo
git branch --list "squad/*" | ForEach-Object { git branch -D $_.Trim() }
```

On GitHub (or via `gh`), close any PRs opened for `team:dotnet` during the talk, delete their remote `squad/*` branches, and reopen the 4 `team:dotnet` issues so `main` is ready for the next delivery.
