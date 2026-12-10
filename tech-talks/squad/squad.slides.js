/*
  Squad: Step Outside the Coding Loop — deck data and speaker notes.
  Co-located native deck in tech-talks/squad/.
  Standard frames come from slides/native/frames.js; reusable layouts from patterns.js;
  bespoke scenes and title/closing visuals live in squad.scenes.js.
*/
(() => {
  const S = (id, part, title, more = {}) => ({ id, part, title, section: part ? `Part ${part}` : 'Frame', ...more });

  const slides = [
    S('title', 0, 'Squad: Step Outside the Coding Loop', {
      chrome: false, visual: 'squad-ring',
      subtitle: 'What happens when an AI engineering team runs the backlog',
      tagline: 'Encode team roles, routing, memory, and review lockouts in .squad/ so specialists drive issues to merge-ready PRs while you keep the merge button.',
      meta: 'CopilotTraining · Practitioner Tech Talk · 60 min',
      members: ['Ripley · Lead', 'Bishop · Data Eng', 'Vasquez · Backend', 'Hicks · Blazor / QA', 'Scribe · Memory', 'Ralph · Monitor']
    }),

    S('core-question', 0, 'What happens when I step outside the coding loop and let an AI engineering team run the backlog?', {
      pill: 'core question',
      subtitle: 'Move from steering every keystroke to designing roles, routing rules, and review gates.',
      highlight: 'Stepping outside the loop earns trust through explicit charters, continuous monitoring, and hard review lockouts.',
      routing: ['cast', 'route', 'loop', 'gate'], routingLabel: 'How Squad runs',
      roles: [
        { icon: '🧑‍💻', title: 'Developers', description: 'Hand off bounded bugs and tests to specialists that remember your repo.' },
        { icon: '🧭', title: 'Tech Leads', description: 'Encode architecture, routing, and review lockouts in git-tracked files.' },
        { icon: '🏗️', title: 'Architects', description: 'Scale across workstreams and mix human owners into critical paths.' }
      ],
      stats: [
        { title: 'One .squad/ folder', description: 'Plain Markdown team state shared across Copilot CLI and VS Code.' },
        { title: 'Continuous Ralph loop', description: 'Triage, dispatch in parallel, and re-scan until the board clears.' },
        { title: 'Hard human merge gate', description: 'Reviewer Lockout catches bad retries; humans own every merge.' }
      ]
    }),

    S('contents', 0, 'Four Stops Outside the Loop', {
      pill: 'agenda · four parts',
      subtitle: 'Morning-After Promise → Live on FanHub → Lights-Out Rails → Scale & Cloud',
      sections: [
        { icon: '🌅', title: 'Morning-After Promise', subtitle: 'See the payoff first', blurb: 'Inspect ready PRs, then unpack .squad/ files and routing.', slide: 4, z: 'local' },
        { icon: '⚡', title: 'Live on FanHub', subtitle: 'Install, ask, #67, then Ralph', blurb: 'Install Squad, meet the crew, run bug #67, inspect memory, then unleash Ralph.', slide: 10, z: 'remote' },
        { icon: '🛡️', title: 'Lights-Out Rails', subtitle: 'Why it stays safe', blurb: 'Reviewer Lockout, auto-ceremonies, governed memory, merge line.', slide: 19, z: 'github' },
        { icon: '🚀', title: 'Scale & Cloud', subtitle: 'Scenarios and boundaries', blurb: 'Human routing, SubSquads, team export, and cloud @copilot.', slide: 25, z: 'purple' }
      ]
    }),

    /* ===================== PART 1 ===================== */
    S('part-1', 1, 'The Morning-After Promise & .squad/', {
      scene: 'opener',
      subtitle: 'Start at 8:30 AM with merge-ready PRs waiting — then rewind to see the plain files that built them.',
      cards: [
        { icon: '🌅', title: 'The Promise', blurb: 'PRs ready for your merge click' },
        { icon: '📁', title: '.squad/ State', blurb: 'Roles, routing, and memory in git' },
        { icon: '🔌', title: 'Any Client', blurb: 'CLI and VS Code share one brain' }
      ],
      terminal: { context: 'Part 1 · Destination first', detail: 'Morning-after PR queue → .squad/ anatomy' }
    }),

    S('morning-after-cold-open', 1, '8:30 AM: Your Morning-After PR Queue', {
      scene: 'morning-after', pill: 'cold open · fanhub node prep',
      subtitle: 'Open GitHub to find triaged issues, green PRs, shared decisions, and one caught rejection',
      prs: [
        { num: '#202', title: 'Fix Episodes Season 2 filter cache', owner: 'Ripley · Frontend', status: 'Checks green · Lead approved', z: 'green' },
        { num: '#211', title: 'Add tests for QuoteDisplay', owner: 'Lambert · Tester', status: 'Checks green · Lead approved', z: 'green' },
        { num: '#212', title: 'Add tests for CharacterCard', owner: 'Lambert · Tester', status: 'Lockout caught miss → Reassigned → Green', z: 'purple' }
      ],
      artifacts: [
        { file: '.squad/decisions.md', note: '3 architectural decisions merged by Scribe' },
        { file: '.squad/orchestration-log/', note: '1 Lead rejection → author locked out → fresh fix' },
        { file: 'Ralph status', note: 'Board is clear · Waiting on human merge' }
      ],
      footnote: 'Live browser preview: FanHub demo/squad-node prep branch — real open PRs waiting for one human review pass.'
    }),

    S('inside-vs-outside-the-loop', 1, 'Inside the Loop vs. Outside the Loop', {
      scene: 'showdown', pill: 'mental model · delegation shift',
      subtitle: 'Stepping outside the loop moves your leverage from approving keystrokes to designing the team',
      leftLabel: 'Human inside the loop', rightLabel: 'Human outside the loop (Squad)',
      pairs: [
        { left: { label: 'Prompt turn by turn', note: 'You steer every file read, edit, and test run' }, right: { label: 'Author charters & routing once', note: 'Specialists know their domain from .squad/ files', z: 'local' } },
        { left: { label: 'One context window', note: 'Frontend, API, and test context collide in one thread' }, right: { label: 'Parallel specialist windows', note: 'Each role reads only its own history + shared decisions', z: 'remote' } },
        { left: { label: 'Manual retry when code breaks', note: 'Same agent patches its own bug in circles' }, right: { label: 'Reviewer Lockout circuit breaker', note: 'Lead or Tester locks out the author and routes fresh eyes', z: 'purple' } },
        { left: { label: 'Context resets next session', note: 'You re-explain repo conventions tomorrow' }, right: { label: 'Scribe compounds team memory', note: 'Session 2 and 3 start knowing your patterns', z: 'green' } }
      ],
      outcomeLeft: { icon: '⏳', label: 'You are the bottleneck on every task' },
      outcomeRight: { icon: '✓', label: 'You design the rails and own the merge button' }
    }),

    S('squad-folder-map', 1, 'Your Whole Team Lives in .squad/', {
      scene: 'squad-folder', pill: 'architecture · plain markdown in git',
      subtitle: 'Every roster entry, routing rule, charter, history, and ceremony is a git-tracked file you can inspect',
      files: [
        { path: '.squad/team.md', role: 'Roster, roles, and capabilities', z: 'local' },
        { path: '.squad/routing.md', role: '3-layer work routing manifest', z: 'remote' },
        { path: '.squad/decisions.md', role: 'Shared team brain merged by Scribe', z: 'purple' },
        { path: '.squad/agents/{name}/', role: 'charter.md + private history.md', z: 'github' },
        { path: '.squad/ceremonies.md', role: 'Auto design reviews and failure retros', z: 'green' },
        { path: '.github/agents/squad.agent.md', role: 'Coordinator projected into Copilot', z: 'local' }
      ],
      builtins: [
        { icon: '📋', name: 'Scribe', role: 'Silent memory & decision merger (always on roster)' },
        { icon: '🔄', name: 'Ralph', role: 'Continuous backlog monitor & triager (always on roster)' }
      ],
      footnote: 'Squad resolves .squad/ from your repository root and parent folders — never a hidden global profile.'
    }),

    S('routing-and-charters', 1, 'Three-Layer Routing Sends Work Home', {
      scene: 'routing-map', pill: 'mechanism · .squad/routing.md',
      subtitle: 'Named overrides, path patterns, and skill checks route each FanHub .NET issue to the right specialist',
      layers: ['1. Named override', '2. Domain / path pattern', '3. Skill-aware capability'],
      routes: [
        { pattern: 'dotnet/Frontend/**', owner: 'Hicks', role: 'Blazor / QA', sample: 'Episodes.razor cache bug', z: 'local' },
        { pattern: 'dotnet/Backend/Data/**', owner: 'Bishop', role: 'Data Eng (EF Core)', sample: 'Quotes N+1 .Include() query', z: 'github' },
        { pattern: 'dotnet/Backend/Controllers/**', owner: 'Vasquez', role: 'ASP.NET Backend', sample: 'CharactersController NRE', z: 'remote' },
        { pattern: 'Cross-layer · PR Review', owner: 'Ripley', role: 'Lead Reviewer', sample: 'Architecture + lockout bar', z: 'purple' },
        { pattern: 'AuthController.cs', owner: 'You (Human)', role: 'Critical Path Gate', sample: 'MD5 & hash leak pause', z: 'orange' }
      ]
    }),

    S('three-planes-same-state', 1, 'One .squad/ Brain Across Seven Clients', {
      scene: 'three-planes', pill: 'squad 2.0 · portable architecture',
      subtitle: 'Switch freely between Copilot CLI and VS Code — both project the exact same team, decisions, and memory',
      planes: [
        { name: 'Client Plane', pkg: '@bradygaster/squad-sdk/client', detail: 'Host projection, capabilities, coordinator dispatch', z: 'local' },
        { name: 'Control / Broker Plane', pkg: '@bradygaster/squad-sdk/backend', detail: 'Durable sequencing, approvals, cursor resume', z: 'purple' },
        { name: 'Execution Plane', pkg: 'HarnessAdapter SPI', detail: 'In-process, host subagent, or custom harness with leases', z: 'remote' }
      ],
      clients: ['Copilot CLI', 'VS Code', 'Claude Code', 'Cursor', 'Kiro', 'OpenCode', 'Codex / Antigravity'],
      footnote: 'Run squad init --client copilot (or --client all) — same .squad/ folder, zero duplicated context.'
    }),

    /* ===================== PART 2 ===================== */
    S('part-2', 2, 'Live on FanHub: Install, Ask, Assign, Then Ralph', {
      scene: 'opener',
      subtitle: 'Switch to clean main on FanHub .NET 10 — install Squad, explore your crew, assign bug #67, inspect memory, then turn Ralph loose.',
      cards: [
        { icon: '🎬', title: 'Install & Explore', blurb: 'squad init + meet the crew' },
        { icon: '💬', title: 'Ask & Assign #67', blurb: 'squad commands, list open bugs' },
        { icon: '🔄', title: 'Review & Ralph', blurb: 'Bishop & Vasquez → memory → Ralph' }
      ],
      terminal: { context: 'Part 2 · Live from zero', detail: 'Install → Explore → Ask → Assign #67 → Watch → Inspect → Ralph' }
    }),

    S('squad-init-and-casting', 2, 'Step 1 — Install & Bootstrap: squad init', {
      scene: 'terminal', termTitle: 'PowerShell · FanHub (clean main)', pill: 'live step 1 · install',
      subtitle: 'Install Squad, initialize .squad/ from scratch, verify 9/9 health checks, and cast a themed .NET 10 crew',
      transcript: [
        { type: 'prompt', text: 'winget install --id bradygaster.Squad --exact  # or npm i -g @bradygaster/squad-cli' },
        { type: 'prompt', text: 'squad init && squad doctor' },
        { type: 'response', lines: ['Created .github/agents/squad.agent.md (coordinator)', 'Created .squad/templates/ (11 template files)', 'squad doctor: 9/9 checks passed'] },
        { type: 'divider' },
        { type: 'prompt', text: 'copilot  # /agent Squad' },
        { type: 'user', text: 'Scope to team:dotnet under dotnet/ (ASP.NET Core, Blazor, EF Core/SQLite). Route AuthController.cs to me.' },
        { type: 'outcome', text: '.squad/team.md, routing.md, and specialist charters written' }
      ],
      footnote: 'Native installers (WinGet, Homebrew, install script) vendor Node.js; npm works on Node 22.5+.'
    }),

    S('explore-squad-team', 2, 'Step 2 — Explore: "Who Is on Our Team?"', {
      scene: 'parallel-fanout', pill: 'live step 2 · explore the crew',
      subtitle: 'Meet your cast specialists before assigning work — each owns a clear domain and seeds its own history.md',
      lanes: [
        { name: 'Ripley · Lead', z: 'purple', reads: 'Solution & PR reviews', writes: 'agents/ripley/history.md', finding: 'Owns architecture, design review & lockout bar' },
        { name: 'Bishop · Data Eng', z: 'local', reads: 'EF Core & SQLite', writes: 'agents/bishop/history.md', finding: 'Owns DbContext, queries, .Include() & schema' },
        { name: 'Vasquez · Backend', z: 'remote', reads: 'ASP.NET Core API', writes: 'agents/vasquez/history.md', finding: 'Owns Controllers, DTOs, endpoints & tests' },
        { name: 'Hicks · Blazor / QA', z: 'github', reads: 'Frontend & xUnit', writes: 'agents/hicks/history.md', finding: 'Owns Blazor pages, build/test baseline & gaps' }
      ],
      footnote: 'Always on every roster: Scribe (silent memory merger) + Ralph (work monitor). Ask "who is on our team?" anytime.'
    }),

    S('ask-squad-commands', 2, 'Step 3 — Ask: Team, Commands & Open Bugs', {
      scene: 'terminal', termTitle: 'Copilot CLI · /agent Squad · team:dotnet', pill: 'live step 3 · ask before assigning',
      subtitle: 'Explore Squad interactively before delegating a single issue — verify roster, commands, and live bugs',
      transcript: [
        { type: 'user', text: 'who is on our team?' },
        { type: 'response', lines: ['Ripley (Lead), Bishop (Data · EF Core/SQLite), Vasquez (Backend · ASP.NET Core), Hicks (Blazor/Tests) + Scribe & Ralph'] },
        { type: 'user', text: 'squad commands' },
        { type: 'response', lines: ['Built-in commands: status, squad doctor, squad nap, design review / retro, Ralph, go, squad watch'] },
        { type: 'user', text: 'list open bugs' },
        { type: 'response', lines: ['#67  [.NET] [BUG] N+1 Query Problem in GetQuotes   [team:dotnet, lang:dotnet, severity:medium]', '#97  Episodes.razor cache ignores Season 2 filter  [team:dotnet]', '#48  CharactersController DeleteCharacter NRE      [team:dotnet]', '#51  AuthController MD5 hashing (Human Gate)       [team:dotnet]'] },
        { type: 'outcome', text: 'Live GitHub backlog surfaced — ready to assign bug #67' }
      ],
      footnote: 'Natural language works too ("what open bugs do we have to work on?") — Squad queries live GitHub issues.'
    }),

    S('assign-bug-67', 2, 'Step 4 — Assign: Hand Bug #67 to Squad', {
      scene: 'bug-assign', pill: 'live step 4 · assign bug #67',
      subtitle: 'Assign a real FanHub .NET issue and let .squad/routing.md dispatch the exact data + API specialists',
      issue: {
        num: '#67',
        title: '[.NET] [BUG] N+1 Query Problem in GetQuotes',
        labels: ['team:dotnet', 'lang:dotnet', 'severity:medium'],
        prompt: 'Assign #67 to Squad — design the fix, implement on a branch, and review.'
      },
      targets: [
        { name: 'Bishop · Data Engineer', role: 'EF Core / SQLite', why: 'Diagnoses N+1 query pattern in Quotes DbContext and designs eager .Include() + AsNoTracking() query', z: 'local' },
        { name: 'Vasquez · Backend Developer', role: 'ASP.NET Core API', why: 'Implements QuotesController.GetQuotes update on squad/67-* branch and adds regression test coverage', z: 'remote' }
      ],
      otherBugs: ['#97 Episodes.razor cache', '#48 CharactersController NRE', '#51 AuthController (Human Gate)'],
      footnote: 'Scoped to team:dotnet so our live crew never touches the open Node Cold Open PRs in the same repo.'
    }),

    S('watch-bishop-vasquez', 2, 'Step 5 — Watch Work: Bishop & Vasquez Design and Review', {
      scene: 'bishop-vasquez', pill: 'live step 5 · design & review in motion',
      subtitle: 'Watch EF Core data design and ASP.NET Core implementation collaborate across isolated context windows',
      steps: [
        { num: '1', actor: 'Bishop', role: 'Data Engineer · EF Core / SQLite', title: 'Diagnose & Design', detail: 'Traces N+1 loop queries in GetQuotes; proposes eager .Include(q => q.Character) + AsNoTracking() query plan', z: 'local' },
        { num: '2', actor: 'Vasquez', role: 'Backend Dev · ASP.NET Core API', title: 'Implement on Branch', detail: 'Updates QuotesController.GetQuotes & projection on squad/67-* and adds automated test verifying single query', z: 'remote' },
        { num: '3', actor: 'Bishop', role: 'Data Engineer · Review', title: 'Cross-Review Plan', detail: 'Reviews diff for single SQLite JOIN, zero N+1 round-trips, and null-safe Character navigation', z: 'purple' },
        { num: '4', actor: 'Vasquez', role: 'Backend Dev · Green PR', title: 'Test & Open PR', detail: 'Runs dotnet build & dotnet test green; opens PR with Closes #67 and drops decision note into Scribe inbox', z: 'green' }
      ],
      footnote: 'Separate context windows keep EF Core and API concerns sharp — while peer review catches query regressions early.'
    }),

    S('inspect-decisions-history', 2, 'Step 6 — Inspect: Review, Decisions & Agent History', {
      scene: 'scribe-merge', pill: 'live step 6 · inspect memory & receipts',
      subtitle: 'Verify the review outcome, inspect Scribe merging .squad/decisions.md, and read each agent history.md',
      inbox: [
        { from: 'Bishop → agents/bishop/history.md', note: 'Eager-load Quote.Character with .Include() + AsNoTracking() to prevent SQLite N+1', z: 'local' },
        { from: 'Vasquez → agents/vasquez/history.md', note: 'QuotesController.GetQuotes uses single query + regression test on squad/67-*', z: 'remote' },
        { from: 'Review → .squad/decisions.md', note: 'EF Core query rule promoted to shared team brain for all future API endpoints', z: 'purple' }
      ],
      merged: '.squad/decisions.md',
      conflict: 'Directive overlap? Scribe asks you: "Replace, merge, or skip?"',
      footnote: 'Inspect .squad/decisions.md and .squad/agents/*/history.md — session 2 starts smarter than session 1.'
    }),

    S('ralph-loop-mechanics', 2, 'Step 7 — Meet Ralph: Now Automate the Entire Loop', {
      scene: 'ralph-loop', pill: 'live step 7 · ralph work monitor',
      subtitle: 'You just ran bug #67 by hand — say "Ralph, go" to run that exact cycle continuously until the board clears',
      steps: [
        { num: '1', title: 'Scan Board', detail: 'Open issues, draft PRs, review feedback, CI' },
        { num: '2', title: 'Triage via routing.md', detail: 'Apply squad:{member} labels & spot blockers' },
        { num: '3', title: 'Dispatch Parallel', detail: 'Coordinator spawns specialists in own windows' },
        { num: '4', title: 'Collect & Merge', detail: 'Scribe updates decisions.md & histories' },
        { num: '5', title: 'Scan Again Immediately', detail: 'No wait for user input while work remains' }
      ],
      stops: ['Board is clear (enters idle-watch)', 'You say "idle" or "stop"', 'Session ends'],
      footnote: 'Ralph is monitor and triage only — it never writes code, approves PRs, merges, or closes issues.'
    }),

    S('ralph-go-and-watch', 2, 'Step Outside the Terminal: "Ralph, go" & squad watch', {
      scene: 'terminal', termTitle: 'Copilot CLI + PowerShell · Ralph Layers 1 & 2', pill: 'ralph in action · session & daemon',
      subtitle: 'Let Ralph drain the remaining team:dotnet issues in-session, or run squad watch --execute while you step away',
      transcript: [
        { type: 'user', text: 'Ralph, go' },
        { type: 'thinking', label: 'Ralph scanning remaining team:dotnet issues:' },
        { type: 'response', lines: ['Dispatching Hicks -> #97 (Episodes.razor cache) & Vasquez -> #48 (CharactersController NRE)', '⏸ AuthController.cs (#51 · MD5) routed to Human Lead — paused for approval'] },
        { type: 'divider' },
        { type: 'prompt', text: 'squad watch --interval 10   # triage-only background polling' },
        { type: 'prompt', text: 'squad watch --execute       # autonomous local watchdog daemon' },
        { type: 'prompt', text: 'squad watch --health        # active lease counters + OTEL export' },
        { type: 'outcome', text: 'Three Ralph layers: in-session -> local daemon (squad watch) -> cloud heartbeat' }
      ],
      footnote: 'Live cue: let Ralph keep draining the remaining team:dotnet issues while we unpack Part 3 safety rails.'
    }),

    /* ===================== PART 3 ===================== */
    S('part-3', 3, 'Why Lights-Out Stays on the Rails', {
      scene: 'opener',
      subtitle: 'Stepping outside the loop works because structural circuit breakers replace keystroke supervision.',
      cards: [
        { icon: '🔒', title: 'Reviewer Lockout', blurb: 'No endless self-fix loops' },
        { icon: '🤝', title: 'Auto-Ceremonies', blurb: 'Design reviews & failure retros' },
        { icon: '⚖️', title: 'Authority Line', blurb: 'Only a human merges PRs' }
      ],
      terminal: { context: 'Part 3 · Trust architecture', detail: 'Lockout → ceremonies → governed memory → human merge' }
    }),

    S('reviewer-lockout-flow', 3, 'Reviewer Lockout Breaks the Self-Fix Loop', {
      scene: 'lockout-flow', pill: 'circuit breaker · reviewer protocol',
      subtitle: 'When Lead or Tester rejects a PR, the author is locked out for that task — forcing fresh eyes or escalation',
      nodes: [
        { step: '1. Author PR', actor: 'Hicks', detail: 'Submits Home.razor fix for #89', z: 'local' },
        { step: '2. Lead Rejects', actor: 'Ripley', detail: 'Missing backend .Include()', z: 'orange' },
        { step: '3. Author Locked Out', actor: 'Hicks 🔒', detail: 'Cannot self-revise this issue', z: 'orange' },
        { step: '4. Fresh Reassign', actor: 'Bishop + Vasquez', detail: 'New context fixes query + API', z: 'purple' },
        { step: '5. Team Exhausted?', actor: 'You (Human)', detail: 'Escalate: fix, unlock, or close', z: 'green' }
      ],
      footnote: 'Only Lead, Tester, and You can lock out an agent — peer specialists cannot lock out each other.'
    }),

    S('lockout-in-action-fanhub', 3, 'Plot Twist: Lockout Catches a Half-Fixed Bug', {
      scene: 'terminal', termTitle: '.squad/orchestration-log/ · FanHub Evidence', pill: 'receipts · persistent lockout log',
      subtitle: 'Lockout state survives session restarts and leaves a clear audit trail for human recovery',
      transcript: [
        { type: 'response', lines: ['PR #214 (Hicks): Added null guard in Home.razor for randomQuote.Character.Name', 'Review (Ripley · Lead): REQUEST CHANGES — QuotesController.cs still omits .Include(q => q.Character)'] },
        { type: 'outcome', mark: '🔒', text: 'LOCKOUT RECORDED: Hicks locked out for cross-layer Quotes issue (.squad/orchestration-log/)' },
        { type: 'divider' },
        { type: 'response', lines: ['Coordinator reassigned to Bishop (Data Eng) + Vasquez (Backend)', 'Bishop designed .Include(q => q.Character); Vasquez updated API + test -> PASS'] },
        { type: 'user', text: 'Unlock Hicks for issue #89  # manual human override if you want to give guidance' },
        { type: 'outcome', text: 'Lead approved · Ready for human merge' }
      ],
      footnote: 'Lockouts are task-specific, session-persistent, and clearable by a human at any time.'
    }),

    S('auto-ceremonies', 3, 'Auto-Ceremonies Align Before and Learn After', {
      scene: 'ceremonies', pill: 'process · .squad/ceremonies.md',
      subtitle: 'Squad triggers design reviews before multi-agent work and retros right after failures or rejections',
      beforeWork: {
        title: 'Design Review', trigger: 'Auto-fires before multi-agent tasks',
        example: 'Issues #67 + #89: Backend and Frontend agree on Quote DTO + .Include() contract before editing.',
        output: 'Decisions: 3 · Action items: 4'
      },
      afterFailure: {
        title: 'Retrospective', trigger: 'Auto-fires on build/test fail or PR rejection',
        example: 'Captures root cause (missing EF Include) and writes prevention rule to .squad/decisions.md.',
        output: 'Decisions: 2 · Action items: 3'
      },
      controls: ['"Run a retro"', '"Run a design meeting"', '"Skip the design review for this task"', '"Disable retros"'],
      footnote: 'Edit .squad/ceremonies.md directly or define scheduled/hooked ceremonies in SDK-First mode.'
    }),

    S('memory-governance-and-nap', 3, 'Governed Memory and squad nap Keep Context Lean', {
      scene: 'scorecard', pill: 'hygiene · memory governance',
      subtitle: 'Typed classes, local-only defaults, metadata audit logs, and deterministic archiving prevent context bloat',
      cards: [
        { icon: '🏷️', title: '6 Typed Memory Classes', description: 'TRANSIENT, LOCAL, DECISION, POLICY, COPILOT_MEMORY, FORBIDDEN — unknown classes are rejected.' },
        { icon: '🔒', title: 'Local-Only by Default', description: '.squad/memory/config.json defaults to local provider with Copilot Memory disabled until you opt in.' },
        { icon: '🧾', title: 'Metadata-Only Audit Log', description: '.squad/memory/audit.jsonl logs governance events without duplicating sensitive memory content.' },
        { icon: '😴', title: 'squad nap Archiving', description: 'Verbatim archives history.md over 15 KB and decisions.md over 20 KB — keeps Core Context + last 5 sections.' }
      ]
    }),

    S('authority-line', 3, 'Every Role Has Clear Verbs — Humans Keep Merge', {
      scene: 'authority-ladder', pill: 'governance · authority boundaries',
      subtitle: 'Autonomy scales safely because write, review, and merge permissions never blur into one agent',
      tiers: [
        { role: 'Ralph (Monitor)', verbs: 'Scan · Triage · Label · Report', never: 'Never codes, approves, merges, or closes issues', z: 'local' },
        { role: 'Specialists (Bishop, Vasquez, Hicks)', verbs: 'Branch · Implement · Test · Propose Decisions', never: 'Cannot revise own PR once locked out', z: 'remote' },
        { role: 'Reviewers (Ripley · Lead, QA)', verbs: 'Inspect Diff · Run Checks · Approve or Lock Out', never: 'Cannot merge PRs to main', z: 'purple' },
        { role: 'You (Human Arbiter)', verbs: 'Approve Critical Paths · Unlock · Merge PRs', never: 'Final accountability stays with people', z: 'green' }
      ],
      footnote: 'Hard rule in Squad: Reviewer Lockout + human-only merges turn fast automation into inspectable delivery.'
    }),

    /* ===================== PART 4 ===================== */
    S('part-4', 4, 'Scenarios, Cloud Handoff & Boundaries', {
      scene: 'opener',
      subtitle: 'Once your local crew clicks, see how Squad scales across humans, machines, repos, and GitHub Actions.',
      cards: [
        { icon: '👥', title: 'Team of Humans', blurb: 'Route critical paths to people' },
        { icon: '🧩', title: 'SubSquads & Export', blurb: 'Scale horizontally, travel repos' },
        { icon: '☁️', title: 'Cloud @copilot', blurb: 'Async reach + honest tradeoffs' }
      ],
      terminal: { context: 'Part 4 · Beyond one terminal', detail: 'Human routing → SubSquads → Keep My Squad → Cloud @copilot' }
    }),

    S('team-of-humans-routing', 4, 'Team of Humans: Route Critical Paths to People', {
      scene: 'human-gate', pill: 'scenario · team-of-humans',
      subtitle: 'Add real teammates to .squad/team.md so security, auth, and payments pause for human judgment',
      fastTrack: [
        { item: 'Issue #97 · Episodes.razor cache', route: 'Hicks (AI)', status: 'Autonomous PR' },
        { item: 'Issues #48 & #54 · CharactersController', route: 'Vasquez (AI)', status: 'Autonomous PR' }
      ],
      humanTrack: {
        item: 'Issues #51 & #84 · AuthController.cs (MD5 + PasswordHash leak)',
        rule: 'routing.md -> Human Security / Lead Owner',
        behavior: 'Coordinator pauses task until you relay the human decision'
      },
      footnote: 'Use routing rules to protect critical paths while letting AI specialists clear the routine backlog.'
    }),

    S('subsquads-and-multi-machine', 4, 'Scale Horizontally: SubSquads & Multi-Machine Watch', {
      scene: 'subsquads', pill: 'scenarios · scaling-workstreams + multi-machine-watch',
      subtitle: 'Partition one repo with team:* labels across Codespaces — and coordinate machines with git-ref leases',
      subsquads: [
        { label: 'team:node', scope: 'node/frontend + node/backend', host: 'Codespace / Machine A', z: 'local' },
        { label: 'team:dotnet', scope: 'dotnet/Backend + dotnet/Frontend', host: 'Codespace / Machine B', z: 'remote' }
      ],
      leaseRules: [
        'Git-ref work claim leases prevent two watchers grabbing one issue',
        'Validated bounds: 30s <= ttlMs <= 24h · skewMarginMs <= 1h · ttl > 2x skew',
        'Inspect with squad watch --health or OTEL counters (squad.watch.claims.*)'
      ],
      footnote: 'folderScope guides each SubSquad; agents call out any edit that crosses into shared packages.'
    }),

    S('keep-my-squad-portability', 4, 'Keep My Squad: Carry Your Seasoned Team Forward', {
      scene: 'relay', pill: 'scenario · keep-my-squad',
      subtitle: 'Export your roster, casting universe, earned skills, and architectural decisions to your next repo',
      columns: [
        { icon: '📦', title: '1. Train in Project A', description: 'Team learns .NET, Blazor, testing rules, and earns reusable skills.', items: ['Roster + Casting', 'Earned Skills', 'Arch Decisions'], z: ['local', 'purple', 'green'] },
        { icon: '🚀', title: '2. Export Snapshot', description: 'squad export creates inspectable JSON with project-specific noise stripped.', items: ['squad export', 'squad-export.json', 'Backup repo option'], z: ['remote', 'purple', 'remote'] },
        { icon: '✨', title: '3. Import in Project B', description: 'Same cast names, same earned skills — zero cold-start amnesia.', items: ['squad import', 'Same Universe', 'Instant Expertise'], z: ['github', 'purple', 'green'] }
      ]
    }),

    S('scenario-gallery', 4, 'Six Everyday Scenarios in the Squad Playbook', {
      scene: 'scenario-gallery', pill: 'scenarios · github.github.com/squad/docs/scenarios',
      subtitle: 'From solo side projects to 8-service monorepos and per-agent model budgets — 32 ready-to-run playbooks',
      scenarios: [
        { icon: '🧑‍🚀', slug: 'solo-dev', title: 'Solo Force Multiplier', desc: 'Trim to 3 agents (Lead, Builder, Tester) for real code review and edge tests.', hook: '1 prompt → 3 parallel eyes', z: 'local' },
        { icon: '🎯', slug: 'issue-driven-dev', title: 'Issue-to-PR Autopilot', desc: 'Say "Work on #12 and #18" — agents branch, code, answer PR feedback, link Closes #N.', hook: 'Parallel PRs, zero force-push', z: 'remote' },
        { icon: '🎛️', slug: 'switching-models', title: 'Per-Agent Model Budgets', desc: 'Put premium reasoning on Lead, balanced on Builders, and fast/cheap on Tester.', hook: '17 models · 3 tiers · auto fallback', z: 'purple' },
        { icon: '🏢', slug: 'monorepo', title: 'Cross-Service Monorepo', desc: 'One squad across 8+ services — specialists own domains; Lead aligns refactors.', hook: 'Swap logging across all services', z: 'green' },
        { icon: '🌍', slug: 'open-source', title: 'OSS Maintainer Triage', desc: 'Ralph auto-triages incoming issues, flags duplicates, and guides first-time PRs.', hook: 'Maintainers keep merge', z: 'github' },
        { icon: '🔌', slug: 'across-clients', title: '7 Clients, One Brain', desc: 'Project the same .squad/ team into Copilot CLI, VS Code, Claude Code, Cursor, more.', hook: 'squad init --client all', z: 'orange' }
      ],
      footnote: 'Browse all 32 scenarios at github.github.com/squad/docs/scenarios/ — including CI/CD, large codebases, and team backups.'
    }),

    S('cloud-heartbeat-and-copilot', 4, 'Local Squad vs. Cloud @copilot: Know the Tradeoff', {
      scene: 'showdown', pill: 'ralph layer 3 · squad-heartbeat.yml + @copilot',
      subtitle: 'Cloud heartbeat dispatches @copilot asynchronously — and hands its draft PR back to your local Squad',
      leftLabel: 'Cloud @copilot (async teammate)', rightLabel: 'Local Squad AI Specialists',
      pairs: [
        { left: { label: 'Always named @copilot', note: 'No cast persona or universe identity' }, right: { label: 'Cast from a universe', note: 'Persistent specialist identity across sessions', z: 'local' } },
        { left: { label: 'Reads copilot-instructions.md', note: 'No per-agent Squad charter.md' }, right: { label: 'Dedicated charter.md + history.md', note: 'Domain-specific memory compounds every session', z: 'remote' } },
        { left: { label: 'Async via squad-issue-assign.yml', note: 'No live ceremonies; requires COPILOT_ASSIGN_TOKEN' }, right: { label: 'In-session parallel + ceremonies', note: 'Auto design reviews and retros in real time', z: 'purple' } },
        { left: { label: 'Opens copilot/* draft PR overnight', note: 'Verify linked session or PR — green job alone is not proof' }, right: { label: 'Local Lead & Tester review its PR', note: 'Reviewer Lockout and Scribe memory still protect main', z: 'green' } }
      ],
      outcomeLeft: { icon: '☁️', label: 'Great for laptop-closed overnight backlog drain' },
      outcomeRight: { icon: '✓', label: 'Full personas, charters, ceremonies + PR review' },
      footnote: 'squad-issue-assign.yml is the sole PAT-backed Copilot assignment authority; heartbeat only triages and dispatches it.'
    }),

    S('when-to-stay-inside-the-loop', 4, 'Choose the Right Level of Autonomy', {
      scene: 'signals', pill: 'boundaries · decision signals',
      subtitle: 'Stepping outside the loop is a power tool — match the pattern to the shape of the work',
      rows: [
        { label: 'Spike / Ambiguity', description: 'Unclear requirements or one-file hotfix where discovery is the work', tag: 'Single Session', z: 'local' },
        { label: 'Bespoke 5-Step Flow', description: 'Tightly scripted local workflow where you own every prompt line', tag: 'Custom Crew', z: 'remote' },
        { label: 'Recurring Backlog', description: 'Multi-layer bugs, tests, and features that benefit from memory & review', tag: 'Local Squad', z: 'purple' },
        { label: 'Overnight Drain', description: 'Well-specified issues you want waiting as draft PRs by morning', tag: 'Squad + @copilot', z: 'github' },
        { label: 'Security / Auth', description: 'Cryptography, payments, or compliance paths needing human sign-off', tag: 'Human Route', z: 'orange' }
      ],
      footnote: 'Reviewer Lockout needs real tests and clear charters — without checks, weak code slips past any reviewer.'
    }),

    /* ===================== CLOSING ===================== */
    S('before-after', 0, 'From Driving Every Turn to Designing the Team', {
      scene: 'before-after', pill: 'the shift',
      before: [
        'Prompt one thread turn by turn for every bug',
        'Re-explain repo conventions every Monday',
        'Watch the same agent retry its own broken fix',
        'Babysit the backlog one issue at a time'
      ],
      after: [
        'Encode roles, routing, and memory in .squad/',
        'Scribe compounds conventions in decisions.md',
        'Reviewer Lockout forces fresh eyes or escalation',
        'Ralph drains labeled issues until the board clears'
      ],
      metrics: [
        { value: '3 layers', detail: 'session · watch · heartbeat' },
        { value: '9 checks', detail: 'squad doctor health gate' },
        { value: '1 rule', detail: 'only humans merge PRs' }
      ]
    }),

    S('today', 0, 'What You Can Do Today', {
      scene: 'today',
      horizons: [
        { icon: '⚡', label: 'Today', z: 'green', items: ['Install @bradygaster/squad-cli', 'Run squad init + squad doctor on one repo', 'Run one parallel codebase discovery session'] },
        { icon: '🗓️', label: 'This Week', z: 'local', items: ['Label 2-3 tested bugs with squad', 'Add one human-only path in routing.md', 'Run "Ralph, go" and inspect orchestration-log'] },
        { icon: '🚀', label: 'This Month', z: 'purple', items: ['Pilot squad watch --execute on one stream', 'Run weekly squad nap hygiene', 'Try squad-heartbeat.yml with @copilot'] }
      ],
      takeaway: 'Start with one well-tested repo, write three routing rules, and inspect your first morning-after PR queue.'
    }),

    S('apply-to-your-work', 0, 'Bring Squad to Your Own Repo', {
      scene: 'transfer-card', pill: 'transfer · your next move',
      subtitle: 'Answer four questions before you run squad init on a team repository',
      boxes: [
        { num: '01', title: 'Candidate Task', detail: 'Pick a recurring backlog of bounded bugs or tests in a repo with a fast, reliable test command.', z: 'local' },
        { num: '02', title: 'Decisive Context', detail: 'Put roles in team.md, ownership paths in routing.md, and clear acceptance criteria on labeled issues.', z: 'remote' },
        { num: '03', title: 'Delegation & Authority', detail: 'Ralph triages, specialists build, Lead and Tester gate with lockout — named humans own critical paths and merges.', z: 'purple' },
        { num: '04', title: 'Observable Evidence', detail: 'Measure first-pass PR acceptance, lockout catches, and local test reruns before expanding scope.', z: 'green' }
      ]
    }),

    S('references', 0, 'References', {
      scene: 'references',
      groups: [
        { icon: '📘', title: 'Squad Core & Features', z: 'local', items: [
          { href: 'https://github.com/github/squad', label: 'github/squad repository', description: 'CLI, SDK, templates, and samples.' },
          { href: 'https://github.github.com/squad/docs/get-started/five-minute-start/', label: 'Five Minute Start & Installation', description: 'Zero to team across 7 AI clients.' },
          { href: 'https://github.github.com/squad/docs/features/ralph/', label: 'Ralph — Work Monitor', description: 'In-session loop, squad watch, and cloud heartbeat.' },
          { href: 'https://github.github.com/squad/docs/features/reviewer-protocol/', label: 'Reviewer Protocol (Lockout)', description: 'Preventing self-revision retry loops.' },
          { href: 'https://github.github.com/squad/docs/features/ceremonies/', label: 'Ceremonies & Memory Governance', description: 'Auto design reviews, retros, and squad nap.' }
        ] },
        { icon: '🗺️', title: 'Scenarios & Copilot Docs', z: 'purple', items: [
          { href: 'https://github.github.com/squad/docs/features/copilot-coding-agent/', label: 'Copilot Coding Agent Integration', description: 'squad-issue-assign.yml and async @copilot handoff.' },
          { href: 'https://github.github.com/squad/docs/scenarios/team-of-humans/', label: 'Team of Humans & SubSquads', description: 'Human critical-path routing and horizontal scaling.' },
          { href: 'https://github.github.com/squad/docs/scenarios/keep-my-squad/', label: 'Keep My Squad (Export / Import)', description: 'Portable teams, casting, and earned skills.' },
          { href: 'https://docs.github.com/en/copilot/reference/custom-agents-configuration', label: 'GitHub Copilot Custom Agents', description: 'The .agent.md primitive Squad projects.' }
        ] }
      ]
    }),

    S('thanks', 0, 'Step Outside the Loop', {
      scene: 'thanks', chrome: false, visual: 'closing-ring',
      subtitle: 'Cast the crew. Set the rails. Keep the merge button.',
      cards: [
        { value: '.squad/', detail: 'One git-tracked team brain' },
        { value: 'Ralph + Lockout', detail: 'Continuous loop with hard brakes' },
        { value: 'You merge', detail: 'Final authority stays human' }
      ],
      prompt: 'Which backlog in your org is ready for a Squad?'
    })
  ];

  const SRC = {
    repo: { label: 'github/squad repository', href: 'https://github.com/github/squad' },
    install: { label: 'Squad Installation', href: 'https://github.github.com/squad/docs/get-started/installation/' },
    start: { label: 'Five Minute Start', href: 'https://github.github.com/squad/docs/get-started/five-minute-start/' },
    first: { label: 'First Session', href: 'https://github.github.com/squad/docs/get-started/first-session/' },
    arch: { label: 'Squad Architecture', href: 'https://github.github.com/squad/docs/concepts/architecture/' },
    arch2: { label: 'Squad 2.0 Architecture', href: 'https://github.github.com/squad/docs/concepts/squad-2-0-architecture/' },
    routing: { label: 'Routing', href: 'https://github.github.com/squad/docs/features/routing/' },
    ralph: { label: 'Ralph — Work Monitor', href: 'https://github.github.com/squad/docs/features/ralph/' },
    ralphRef: { label: 'Ralph Reference Template', href: 'https://github.com/github/squad/blob/dev/templates/ralph-reference.md' },
    lockout: { label: 'Reviewer Protocol', href: 'https://github.github.com/squad/docs/features/reviewer-protocol/' },
    ceremonies: { label: 'Ceremonies', href: 'https://github.github.com/squad/docs/features/ceremonies/' },
    memory: { label: 'Memory Governance', href: 'https://github.github.com/squad/docs/features/memory/' },
    knowledge: { label: 'Memory and Knowledge (squad nap)', href: 'https://github.github.com/squad/docs/concepts/memory-and-knowledge/' },
    copilot: { label: 'Copilot Coding Agent Integration', href: 'https://github.github.com/squad/docs/features/copilot-coding-agent/' },
    existing: { label: 'Existing Repo Scenario', href: 'https://github.github.com/squad/docs/scenarios/existing-repo/' },
    humans: { label: 'Team of Humans Scenario', href: 'https://github.github.com/squad/docs/scenarios/team-of-humans/' },
    scale: { label: 'Scaling Workstreams (SubSquads)', href: 'https://github.github.com/squad/docs/scenarios/scaling-workstreams/' },
    multi: { label: 'Multi-Machine Watch', href: 'https://github.github.com/squad/docs/scenarios/multi-machine-watch/' },
    keep: { label: 'Keep My Squad', href: 'https://github.github.com/squad/docs/scenarios/keep-my-squad/' },
    solo: { label: 'Solo Dev Scenario', href: 'https://github.github.com/squad/docs/scenarios/solo-dev/' },
    oss: { label: 'Open Source Scenario', href: 'https://github.github.com/squad/docs/scenarios/open-source/' },
    issues: { label: 'Issue-Driven Development', href: 'https://github.github.com/squad/docs/scenarios/issue-driven-dev/' },
    models: { label: 'Switching AI Models', href: 'https://github.github.com/squad/docs/scenarios/switching-models/' },
    monorepo: { label: 'Monorepo Scenario', href: 'https://github.github.com/squad/docs/scenarios/monorepo/' },
    exportDoc: { label: 'Export / Import', href: 'https://github.github.com/squad/docs/features/export-import/' },
    migration: { label: 'Migration and squad doctor', href: 'https://github.github.com/squad/docs/get-started/migration/' }
  };

  const NOTES = {
    title: {
      seconds: 30, sources: [SRC.repo],
      notes: [
        `"Most of us started with AI coding inside the loop — one prompt, one diff, one click at a time. Today we step outside the loop and see what happens when a whole AI engineering team lives in your repo."`,
        `Point to the six specialist nodes orbiting the .squad/ core on the right.`,
        `→ Name the core question we are testing together.`
      ],
      know: [`Squad is open source at github/squad and runs on GitHub Copilot (CLI and VS Code) plus six other AI clients.`]
    },

    'core-question': {
      seconds: 60, sources: [SRC.repo, SRC.arch],
      notes: [
        `"What happens when I step outside the coding loop and let an AI engineering team run the backlog?"`,
        `"Three things you leave with today: first, the morning-after payoff before we touch any config; second, a live zero-to-Ralph run on FanHub .NET 10; and third, the hard circuit breakers that keep lights-out delivery safe."`,
        `Note the four pills: cast, route, loop, gate — that is the whole lifecycle.`,
        `→ Preview our four stops.`
      ],
      know: [
        `Agenda outcome 1: Inspect merge-ready FanHub PRs, .squad/decisions.md, and an orchestration log produced without keystroke supervision.`,
        `Agenda outcome 2: Cast a Squad team on FanHub .NET 10 from zero and watch Ralph drain real bugs in parallel.`,
        `Agenda outcome 3: Apply Reviewer Lockout, auto-ceremonies, governed memory, human-only merges, and cloud @copilot boundaries.`
      ]
    },

    contents: {
      seconds: 45,
      notes: [
        `"We start at the finish line — 8:30 AM with PRs already waiting. Then we wipe the counter clean and build a .NET 10 Squad from zero live on FanHub. Part 3 opens the hood on why it stays on the rails, and Part 4 tours scaling scenarios and cloud @copilot."`,
        `→ Jump straight into the morning-after cold open.`
      ]
    },

    'part-1': {
      seconds: 30,
      notes: [
        `"Before we explain a single config file, let's look at the destination — what your repo looks like when you wake up to a team that worked the backlog."`,
        `→ Switch to Browser Window 1 (FanHub demo/squad-node PR queue).`
      ]
    },

    'morning-after-cold-open': {
      seconds: 150, sources: [SRC.repo, SRC.ralph],
      cue: [
        `Window 1 (Browser): Open MSBart2/FanHub/pulls showing the pre-rehearsed Node PRs from demo/squad-node.`,
        `Flash one green diff, then show demo/squad-node/.squad/decisions.md and .squad/orchestration-log/.`,
        `Minimize Window 1 before Part 2.`
      ],
      notes: [
        `"Imagine opening GitHub at 8:30 AM. Three FanHub pull requests are already open, tested, and reviewed by a Lead — and one missed edge case got caught, locked out, and fixed by a second specialist while you were away."`,
        `Walk the three PR cards and the three bottom artifacts: decisions.md, orchestration-log, and Ralph's Board is clear status.`,
        `"Every claim has receipts — these are real PRs on our Node prep branch, and notice who has not clicked Merge yet: you. Humans keep the merge button."`,
        `→ Unpack what changed in our job to make that possible.`
      ],
      know: [
        `The Cold Open uses FanHub's Node app on the demo/squad-node branch (team:node), kept separate from clean main so Part 2 can start from zero on FanHub .NET 10.`,
        `Squad's Responsible AI stance keeps people accountable for priorities, approvals, and final merges.`
      ]
    },

    'inside-vs-outside-the-loop': {
      seconds: 120, sources: [SRC.arch, SRC.lockout],
      notes: [
        `"Stepping outside the loop does not mean loosening control — it means moving control up a level."`,
        `Contrast left vs right: inside the loop you approve keystrokes in one crowded context window; outside the loop you encode charters, routing rules, parallel windows, and Reviewer Lockout.`,
        `"And notice row four: Scribe writes back what the team learned, so Tuesday starts smarter than Monday."`,
        `→ Look at where all of that team state actually lives.`
      ],
      know: [`Each specialist runs in its own context window, reading .squad/decisions.md plus its own history.md.`]
    },

    'squad-folder-map': {
      seconds: 120, sources: [SRC.arch, SRC.first],
      notes: [
        `"There is no proprietary database hiding behind Squad. Your entire team lives in git-tracked Markdown under .squad/."`,
        `Walk the six paths on the left, then highlight the two built-ins on the right: Scribe and Ralph.`,
        `"Every roster automatically includes Scribe for silent memory merging and Ralph for continuous work monitoring — you never have to hire them manually."`,
        `→ Zoom in on how .squad/routing.md dispatches incoming work.`
      ],
      know: [
        `Squad resolves .squad/ only from the repository root and its parent directories; it never falls back to a user-profile directory.`,
        `Commit .squad/ so every teammate who clones the repo inherits the same team and decisions.`
      ]
    },

    'routing-and-charters': {
      seconds: 120, sources: [SRC.routing],
      notes: [
        `"When an issue arrives, the coordinator checks three layers in .squad/routing.md: explicit named overrides first, domain and path patterns second, and skill-aware capabilities third."`,
        `Point to the bottom orange row: AuthController.cs routed to You (Human).`,
        `"Right here in routing.md we can send Blazor and ASP.NET bugs straight to AI specialists while forcing sensitive auth files to pause for a human owner."`,
        `→ Check how this same folder works across Copilot CLI and VS Code.`
      ],
      know: [`Naming an agent directly in your prompt overrides pattern routing on demand.`]
    },

    'three-planes-same-state': {
      seconds: 90, sources: [SRC.arch2, SRC.install],
      notes: [
        `"Under the hood, Squad 2.0 splits into three planes: Client projection, Control/Broker sequencing, and Execution adapters."`,
        `"What that means for your team: open Copilot CLI in the morning, switch to VS Code Copilot Chat in the afternoon — both read and write the exact same .squad/ state."`,
        `→ Time to close the finished cake and build a brand-new team from zero.`
      ],
      know: [
        `Supported clients via squad init --client: GitHub Copilot (CLI and VS Code), Claude Code, Kiro, OpenCode, Cursor, OpenAI Codex, and Google Antigravity.`,
        `The client plane projects workspace files (HostProjection) while the broker owns durable sequencing, cursor resume, and approvals.`
      ]
    },

    'part-2': {
      seconds: 30,
      notes: [
        `"Enough theory — let's switch to a completely clean main branch on FanHub .NET 10, with zero .squad/ folder, and walk through the exact loop live."`,
        `"We will install Squad, explore who is on our team, ask Squad for its commands and open bugs, assign bug #67, watch Bishop and Vasquez design and review the fix, inspect decisions and history — and only then unleash Ralph to automate the rest."`,
        `→ Start with Step 1: Install and bootstrap in Terminal Window 2.`
      ]
    },

    'squad-init-and-casting': {
      seconds: 105, sources: [SRC.install, SRC.start, SRC.migration],
      cue: [
        `Window 2 (Terminal on clean FanHub main): Run Test-Path .squad (expect False), then run squad init and squad doctor (9/9 green).`,
        `Launch copilot, select /agent Squad, and cast the team scoped to team:dotnet under dotnet/.`
      ],
      notes: [
        `"Watch the terminal: no .squad/ directory, no pre-baked files. Install via WinGet, Homebrew, or npm, run squad init, and confirm squad doctor returns 9 out of 9 green checks."`,
        `"Now we open Copilot CLI, pick /agent Squad, scope it to team:dotnet under dotnet/, and route AuthController.cs to me."`,
        `"Squad casts our themed .NET crew and writes .squad/team.md, routing.md, and individual agent charters right into the repo."`,
        `→ Before we assign any work, let's explore who is actually on our team.`
      ],
      know: [
        `Install via winget install --id bradygaster.Squad --exact, brew install --cask squad, verified install script, or npm install -g @bradygaster/squad-cli@latest (Node 22.5+).`,
        `Native installers (WinGet, Homebrew, install script) vendor Node.js so no global Node install is required.`
      ]
    },

    'explore-squad-team': {
      seconds: 120, sources: [SRC.first, SRC.existing],
      notes: [
        `"Step 2: Explore who is on the Squad before you hand it a single issue."`,
        `"Ask 'who is on our team?' and see each cast specialist in its own lane: Ripley as Lead/Architect, Bishop as Data Engineer owning EF Core and SQLite, Vasquez as Backend Developer owning the ASP.NET Core API, and Hicks covering Blazor and tests — plus Scribe and Ralph always on the roster."`,
        `"During initial discovery, each specialist audits only its own domain and seeds its own agents/*/history.md. Session one is always the slowest because history starts blank; by session two they already know your repo."`,
        `→ Now let's run the three interactive prompts I always use before assigning work.`
      ],
      know: [`Agents read .squad/decisions.md and their own agents/{name}/history.md at spawn — keeping each window focused on one domain.`]
    },

    'ask-squad-commands': {
      seconds: 120, sources: [SRC.first, SRC.issues],
      cue: [
        `Window 2 (Copilot CLI /agent Squad): Run "who is on our team?", then "squad commands", then "list open bugs".`
      ],
      notes: [
        `"Before I ever tell Squad to touch code, I ask three quick questions right in the session."`,
        `"First: 'who is on our team?' — confirms our active cast and roles. Second: 'squad commands' — shows every built-in capability from status and squad nap to ceremonies and Ralph. Third: 'list open bugs' — pulls live open GitHub issues scoped to team:dotnet."`,
        `"Look right at the top of that list: Issue #67 — [.NET] [BUG] N+1 Query Problem in GetQuotes, labeled team:dotnet, lang:dotnet, severity:medium."`,
        `→ Let's assign bug #67 to Squad and see who picks it up.`
      ],
      know: [`Natural phrasing like "what open bugs do we have to work on?" works identically to "list open bugs" because Squad queries live GitHub issues.`]
    },

    'assign-bug-67': {
      seconds: 120, sources: [SRC.routing, SRC.issues],
      cue: [
        `Window 2 (Copilot CLI /agent Squad): Assign bug #67 ([.NET] [BUG] N+1 Query Problem in GetQuotes) to Squad.`
      ],
      notes: [
        `"Step 4: Assign bug #67 — [.NET] [BUG] N+1 Query Problem in GetQuotes, tagged team:dotnet, lang:dotnet, severity:medium."`,
        `"Because routing.md maps EF Core and SQLite to Bishop and ASP.NET Core controllers to Vasquez, the coordinator does not dump this into one giant prompt — it dispatches both specialists cleanly while leaving our open Node Cold Open PRs completely untouched."`,
        `→ Now watch the design and review hand-off between Bishop and Vasquez.`
      ],
      know: [`Using a real lang:dotnet bug from FanHub with real dotnet build and dotnet test verification proves the workflow without contrived toy tasks.`]
    },

    'watch-bishop-vasquez': {
      seconds: 180, sources: [SRC.arch, SRC.ceremonies],
      cue: [
        `Window 2 (Copilot CLI /agent Squad): Narrate live as Bishop (Data Engineer — EF Core/SQLite) and Vasquez (Backend Dev — ASP.NET Core API) design, implement on squad/67-*, and review the N+1 fix.`
      ],
      notes: [
        `"Step 5 is where Squad clicks for most engineers: watch Bishop and Vasquez work together across separate context windows."`,
        `Walk the four steps: Bishop diagnoses the N+1 query in GetQuotes and proposes eager loading with .Include(q => q.Character) and AsNoTracking() for SQLite; Vasquez implements the controller and projection on a dedicated squad/67-* branch with a regression test; Bishop reviews the query plan for single-JOIN execution and null safety; Vasquez verifies dotnet build and dotnet test green and opens the PR.`,
        `"Notice nobody had to micromanage file paths or remind them about SQLite — each specialist stayed in its lane and reviewed the other's work."`,
        `→ Before we automate anything, let's inspect the receipts they left behind.`
      ],
      know: [`Separate context windows keep EF Core query analysis and ASP.NET Core controller concerns focused, while Scribe captures the resulting architectural rule.`]
    },

    'inspect-decisions-history': {
      seconds: 120, sources: [SRC.arch, SRC.knowledge],
      cue: [
        `Window 2 (Terminal): Inspect the review outcome, .squad/decisions.md, .squad/agents/bishop/history.md, and .squad/agents/vasquez/history.md.`
      ],
      notes: [
        `"Step 6: Inspect the receipts. Never treat an AI team like a black box — open the files."`,
        `"First, check the review result on #67. Next, open .squad/decisions.md — Scribe silently merged the EF Core N+1 prevention rule from the inbox into the shared team brain. If a new rule contradicts an existing directive, Scribe stops and asks you: Replace, merge, or skip?"`,
        `"Finally, inspect .squad/agents/bishop/history.md and .squad/agents/vasquez/history.md. Every specialist reads decisions.md plus its own history at spawn — so session two starts smarter than session one."`,
        `→ You just watched the full human-triggered loop on one bug. Now imagine automating that exact cycle across the rest of the backlog.`
      ],
      know: [`Decisions are read by every agent at spawn, so Bishop's EF Core .Include() rule immediately informs Vasquez's future endpoints and Hicks's tests.`]
    },

    'ralph-loop-mechanics': {
      seconds: 120, sources: [SRC.ralph, SRC.ralphRef],
      notes: [
        `"Step 7: Meet Ralph — the Work Monitor that turns what we just did by hand into a continuous loop."`,
        `Trace the 5-step ring: Scan Board, Triage via routing.md, Dispatch Parallel, Collect and Merge via Scribe, and Step 5 — Scan Again Immediately without waiting for user input.`,
        `"Only three things stop Ralph's active loop: the board is clear, you say idle or stop, or the session ends. And notice what Ralph never does: Ralph never writes code, approves PRs, merges, or closes issues."`,
        `→ Let's type 'Ralph, go' and see how squad watch extends this outside the chat window.`
      ],
      know: [`When the board clears, Ralph enters idle-watch with a default 10-minute recheck interval and suggests squad watch for persistent polling.`]
    },

    'ralph-go-and-watch': {
      seconds: 180, sources: [SRC.ralph, SRC.multi],
      cue: [
        `Window 2 (Copilot CLI /agent Squad): Type "Ralph, go" to drain the remaining team:dotnet issues (#97, #48) while AuthController.cs (#51) pauses at the Human Lead gate.`,
        `Leave it running as we move into Part 3.`
      ],
      notes: [
        `"Now that we trust the crew and inspected its memory on #67, we say two words: Ralph, go."`,
        `"Ralph scans the remaining team:dotnet issues, dispatches Hicks on #97 and Vasquez on #48 in parallel — and pauses AuthController.cs (#51) right at our Human Lead gate."`,
        `"And when you want to close chat and walk away, Layer 2 is squad watch --interval 10 for triage-only polling or squad watch --execute for an autonomous local daemon, with squad watch --health and OpenTelemetry counters."`,
        `→ At this point every senior engineer in the room asks the same question: how do we stop an autonomous crew from going off the rails?`
      ],
      know: [
        `Set OTEL_EXPORTER_OTLP_ENDPOINT or SQUAD_TELEMETRY=1 to export squad.watch.claims.* counters.`,
        `If live network or model latency slows down, the demo/squad-node branch in Window 1 already holds completed PRs, decisions.md, and orchestration logs as a zero-stress backup.`
      ]
    },

    'part-3': {
      seconds: 30,
      notes: [
        `"Autonomous loops without brakes are just faster chaos. Part 3 is why you can actually step outside the loop and sleep at night."`,
        `→ Start with Squad's sharpest circuit breaker: Reviewer Lockout.`
      ]
    },

    'reviewer-lockout-flow': {
      seconds: 150, sources: [SRC.lockout],
      notes: [
        `"We have all seen a single agent get stuck in a self-fix spiral — patch, fail, patch, break something else, repeat."`,
        `"Squad kills that loop with a hard protocol: Reviewer Lockout. When Ripley (Lead) or QA rejects a PR, the original author is locked out from revising that issue."`,
        `"The coordinator must either hand the task to a different specialist with fresh eyes — or, if all eligible agents get locked out, escalate straight to you with three explicit options: manual fix, unlock with guidance, or close."`,
        `→ Let's look at the receipts in .squad/orchestration-log/.`
      ],
      know: [
        `Only Lead, Tester, and User (human) can lock out an agent; peer specialists cannot lock out each other.`,
        `Lockouts are task-specific (not global), persist across session restarts in .squad/orchestration-log/, and can be cleared manually by a human.`
      ]
    },

    'lockout-in-action-fanhub': {
      seconds: 150, sources: [SRC.lockout],
      cue: [
        `Window 2 (if live run hit a lockout) OR Window 1 (demo/squad-node/.squad/orchestration-log/): Show a real rejection and lockout log entry.`,
        `Flip back to Window 2 to show any newly opened .NET PRs.`
      ],
      notes: [
        `"Plot twist: Hicks adds a null guard in Home.razor so the page stops crashing, and opens a PR. Ripley reviews it and rejects — because QuotesController.cs still omits .Include(q => q.Character), so the author name renders blank."`,
        `"Hicks is locked out for that issue in .squad/orchestration-log/. The coordinator routes it to Bishop and Vasquez, who fix the EF Core query and add an integration test."`,
        `"And if you ever want Hicks back on it with new instructions, one sentence clears it: Unlock Hicks for issue #89."`,
        `→ Beyond lockouts, Squad also automates the meetings that prevent bad PRs in the first place.`
      ],
      know: [`Reviewer Lockout is only as strong as your verification bar — combine it with real automated tests (dotnet test) and clear Lead review criteria.`]
    },

    'auto-ceremonies': {
      seconds: 120, sources: [SRC.ceremonies],
      notes: [
        `"Squad runs two structured ceremonies automatically from .squad/ceremonies.md."`,
        `"Before multi-agent work starts — like our cross-layer Quotes bug — a Design Review fires so Backend and Frontend agree on the contract before anyone edits code."`,
        `"After a build failure, test failure, or reviewer rejection, a Retrospective fires automatically, captures root cause, and writes the prevention rule into decisions.md."`,
        `Point to the bottom pills: you stay in charge — trigger, skip once, or disable any ceremony in plain English.`,
        `→ Now what happens when decisions.md and history.md grow over weeks?`
      ],
      know: [`In SDK-First mode, defineCeremony() also supports cron schedules (such as weekday standups) and custom hook triggers.`]
    },

    'memory-governance-and-nap': {
      seconds: 120, sources: [SRC.memory, SRC.knowledge],
      notes: [
        `"Long-lived memory needs governance and hygiene, so Squad bakes both into .squad/."`,
        `Walk the four cards: six typed memory classes that reject unknown names; local-only default in config.json with Copilot Memory opt-in; metadata-only audit.jsonl; and squad nap.`,
        `"My favorite command name in the whole tool: squad nap. When history.md crosses 15 KB or decisions.md crosses 20 KB, squad nap moves older ## sections verbatim into an archive file — no lossy summarization — keeping Core Context plus the last 5 sections."`,
        `→ Put all of these rails together into one clear authority ladder.`
      ],
      know: [`squad nap --deep keeps Core Context plus the last 3 ## sections instead of 5.`]
    },

    'authority-line': {
      seconds: 120, sources: [SRC.ralphRef, SRC.lockout],
      notes: [
        `"Here is the authority contract you can take straight to your security and engineering leadership."`,
        `Walk bottom to top: Ralph monitors and triages only; Specialists branch, code, and test; Lead and Tester review and can lock out; and You — a human — own critical-path approvals, lockout overrides, and every single PR merge.`,
        `"Autonomy works because no single agent holds both the keyboard and the merge button."`,
        `→ Now let's see how far you can push Squad across teams, machines, repos, and GitHub Actions.`
      ],
      know: [`Even in full Ralph loop mode, the coordinator presents a ready PR to a human and never merges on its own.`]
    },

    'part-4': {
      seconds: 30,
      notes: [
        `"Once one repo and one local crew feel natural, Squad's scenario library shows four ways to scale — plus the honest truth about running in the cloud with @copilot."`,
        `→ Start with mixing real teammates into your AI roster.`
      ]
    },

    'team-of-humans-routing': {
      seconds: 90, sources: [SRC.humans],
      notes: [
        `"You saw us add one line for AuthController.cs during our live demo — that is Squad's team-of-humans scenario."`,
        `"Real teammates sit in .squad/team.md right alongside AI specialists. Routine UI and API bugs flow to AI; security, auth, payments, and architecture pause automatically until the named human relays a decision."`,
        `→ What if one repo has more work than one terminal or Codespace can chew through?`
      ],
      know: [`When a task routes to a human member, the coordinator pauses that workstream until you relay the human's decision.`]
    },

    'subsquads-and-multi-machine': {
      seconds: 90, sources: [SRC.scale, SRC.multi],
      notes: [
        `"We actually used SubSquads today without calling it that yet — scoping our live crew to team:dotnet while leaving team:node alone."`,
        `"At scale, each Codespace or machine runs one SubSquad scoped to its team:* label and folderScope. And when multiple machines run squad watch against the same repo, git-ref work claim leases guarantee two machines never grab the same issue."`,
        `→ Next: what happens when you finish Project A and start Project B?`
      ],
      know: [
        `Multi-machine lease timing is validated at startup: ttlMs between 30s and 24h, skewMarginMs at most 1h, and ttlMs greater than 2x skewMarginMs.`,
        `SubSquad folderScope is guidance rather than a hard lock; agents call out edits outside their scope.`
      ]
    },

    'keep-my-squad-portability': {
      seconds: 90, sources: [SRC.keep, SRC.exportDoc],
      notes: [
        `"This is the scenario that makes people grin: Keep My Squad."`,
        `"After your team learns your .NET conventions, testing habits, and earned skills across Project A, run squad export. It writes an inspectable squad-export.json — stripping project-specific clutter while keeping your cast, universe, skills, and architectural decisions."`,
        `"Run squad import in Project B, and your seasoned crew shows up on day one already knowing how you build."`,
        `→ Zoom out and scan six more scenarios already built into the Squad docs.`
      ],
      know: [`squad export can also push directly to a backup repository and branch via --repo and --branch.`]
    },

    'scenario-gallery': {
      seconds: 90, sources: [SRC.solo, SRC.issues, SRC.models, SRC.monorepo, SRC.oss],
      notes: [
        `"The Squad docs ship 32 real-world scenarios — here are six everyday developer playbooks worth stealing."`,
        `Call out the crowd-pleasers: solo-dev gives one engineer a 3-agent team with real code review; issue-driven-dev turns "Work on #12 and #18" into parallel branches and PRs; switching-models puts a premium reasoning model on your Lead while keeping Tester on a fast/cheap tier across 17 models with automatic fallbacks; monorepo lets one squad coordinate cross-service refactors; and across-clients projects the exact same .squad/ team across 7 AI clients.`,
        `"Same .squad/ files underneath — completely different leverage depending on how your team ships."`,
        `→ Now let's answer the big cloud question: what happens when GitHub-hosted @copilot joins the team?`
      ],
      know: [
        `switching-models supports 17 models across premium, standard, and fast/cheap tiers with automatic fallback chains and per-agent overrides.`,
        `In issue-driven-dev, agents push incremental commits to the same PR branch when addressing review feedback — never force-pushing.`
      ]
    },

    'cloud-heartbeat-and-copilot': {
      seconds: 120, sources: [SRC.copilot],
      notes: [
        `"Can you run Ralph overnight in GitHub Actions with @copilot while your laptop is closed? Yes — and here is the exact tradeoff to know going in."`,
        `Walk the showdown left vs right: @copilot is an asynchronous cloud worker — no cast persona, no Squad charter, no live ceremonies. It reads .github/copilot-instructions.md, is dispatched exclusively by squad-issue-assign.yml with COPILOT_ASSIGN_TOKEN, and opens a copilot/* draft PR.`,
        `"The beauty is the handoff: @copilot can drop decision notes for Scribe, and when you open your laptop in the morning, your local Squad Lead and Tester review its PR with Reviewer Lockout intact."`,
        `→ Close Part 4 with clear decision signals on when to stay inside the loop.`
      ],
      know: [
        `In squad-issue-assign.yml, an HTTP 200/201 response or green Actions job confirms assignment only — verify a linked Copilot session or copilot/* draft PR.`,
        `Heartbeat and triage workflows never assign Copilot directly; they dispatch squad-issue-assign.yml using actions: write permission.`
      ]
    },

    'when-to-stay-inside-the-loop': {
      seconds: 90, sources: [SRC.repo, SRC.humans],
      notes: [
        `"Stepping outside the loop is awesome for recurring backlogs — and there are moments where staying inside the loop wins."`,
        `Walk the five boundary signals: exploratory spikes stay in a single session; bespoke scripted loops fit a custom crew; recurring multi-layer backlogs shine in local Squad; overnight well-specified issues fit Squad + @copilot; and auth or security routes to a human.`,
        `"And remember the prerequisite: give your crew a real test suite. Without checks, Reviewer Lockout has nothing sharp to enforce."`,
        `→ Recap the shift we just saw live.`
      ]
    },

    'before-after': {
      seconds: 90,
      notes: [
        `"Compare where we started to where we landed: from prompting one thread turn by turn to git-tracked roles, compounding Scribe memory, Reviewer Lockout, and Ralph draining labeled issues."`,
        `Point to the three numbers: 3 Ralph layers, 9 squad doctor checks, and 1 non-negotiable rule — only humans merge PRs.`,
        `→ Give everyone a concrete plan for today, this week, and this month.`
      ]
    },

    today: {
      seconds: 120, sources: [SRC.start, SRC.ralph],
      notes: [
        `"Today: install Squad, run squad init and squad doctor on one existing repo, and watch one parallel discovery session."`,
        `"This week: label two or three well-tested bugs with squad, put one critical path on a human route in routing.md, and run Ralph, go."`,
        `"This month: pilot squad watch --execute on one low-risk workstream, run weekly squad nap, and test cloud heartbeat with @copilot."`,
        `→ One quick transfer checklist before we open questions.`
      ]
    },

    'apply-to-your-work': {
      seconds: 75,
      notes: [
        `"Before you run squad init on a team repo, write down four answers: your candidate backlog, the decisive context in .squad/, who holds merge authority, and the evidence you will measure during your pilot."`,
        `"The first win is a morning-after PR queue you can explain from its files."`,
        `→ Leave up references and open the floor.`
      ]
    },

    references: {
      seconds: 30,
      notes: [
        `"Every link here is first-party Squad and GitHub Copilot documentation — all clickable in the speaker notes handout."`,
        `→ Close on the final question for the room.`
      ]
    },

    thanks: {
      seconds: 30,
      notes: [
        `"Cast the crew. Set the rails. Keep the merge button."`,
        `"Which backlog in your org is ready for a Squad? Let's take questions — and let's check if our live FanHub .NET crew finished another PR while we talked!"`
      ]
    }
  };

  slides.forEach((s) => Object.assign(s, NOTES[s.id]));

  window.DECK = {
    meta: {
      slug: 'squad',
      title: 'Squad: Step Outside the Coding Loop',
      short: 'Squad',
      category: 'tech-talks',
      source: 'tech-talks/squad/README.md',
      question: 'What happens when I step outside the coding loop and let an AI engineering team run the backlog?',
      thesis: 'Stepping outside the coding loop works when a repository encodes team roles, routing rules, shared memory, continuous work monitoring, and hard review lockouts in plain files so an AI team can drive issues to merge-ready pull requests while humans keep merge authority.'
    },
    slides
  };
})();
