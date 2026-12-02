window.DECK = (() => {
  const S = (id, part, title, more = {}) => ({
    id,
    part,
    title,
    section: part ? `Part ${part}` : 'Frame',
    ...more,
  });

  const slides = [
    S('title', 0, 'Module Sprint: FanHub Unplugged', {
      scene: 'ws-title',
      kind: 'frame',
      subtitle: 'Fix It, Ship It, Vibe It — 60 minutes of agent-directed development',
      quote: {
        text: 'This is the kind of codebase I would spend three days onboarding a new hire to. Let us see if the agent does it in three minutes.',
        who: 'Sarah',
      },
      facts: [['60 min', 'timed sprint'], ['3 phases', 'onramp, sprint, MCP & demo']],
      seconds: 30,
      notes: [
        '"Welcome to FanHub Unplugged — a 60-minute timed sprint where you hold the vision and the AI agent writes the code."',
        'Set the clock: 20 minutes onramp, 28 minutes choose-your-adventure sprint, 12 minutes MCP power move, polish, and show-and-tell.',
        '→ Meet the team stepping into the sprint.',
      ],
    }),
    S('team-before', 0, 'The team, entering the sprint', {
      scene: 'ws-team',
      mode: 'before',
      people: [
        { name: 'Jessica', archetype: 'Eager junior', line: 'I am doing the trivia game. Rafael already called it a delightful engagement mechanic before we started.' },
        { name: 'David', archetype: 'Seasoned architect', line: 'The auth middleware exists but nothing is wired. I want to see if an agent handles real architectural gaps.' },
        { name: 'Sarah', archetype: 'Skeptical senior', line: 'I am heading straight to BUGS.md. Let us see if the agent finds the root cause or just patches symptoms.' },
        { name: 'Elena', archetype: 'Quality champion', line: 'The duplicate Jesse Pinkman in the seed file shipped without tests. I am verifying every single fix.' },
        { name: 'Marcus', archetype: 'DevOps developer', line: 'Four languages, same intentional bugs. Also, I am rebranding this into a Ted Lasso site immediately.' },
        { name: 'Rafael', archetype: 'Product visionary', line: 'I want to do Heisenberg Mode first. I heard the rule about shipping one thing first. I still want it first.' },
      ],
      seconds: 120,
      notes: [
        '"Four paths, six personalities — everyone gets to pick the track and direction that excites them."',
        '→ Introduce the deliberately broken FanHub codebase.',
      ],
    }),
    S('story', 1, 'FanHub: four languages, same intentional bugs', {
      scene: 'ws-story',
      kind: 'concept',
      quote: {
        text: 'The point of FanHub is not to teach you the codebase. It is to give you a realistic mess to point an agent at.',
        who: 'Marcus',
      },
      people: [
        { name: 'Sarah', role: 'Senior developer', line: 'Zero docs, duplicate Jesse Pinkman rows, broken season filters, and unwired auth middleware.', gap: 'Pick Path A: Bug Blitz' },
        { name: 'Marcus', role: 'DevOps developer', line: 'Node.js, .NET, Java, and Go tracks all share the exact same generic UI and bugs.', gap: 'Pick Path B: Full Rebrand' },
        { name: 'Jessica', role: 'Eager junior', line: 'Missing search, detail pages, trivia games, and quote cards are wide open to ship.', gap: 'Pick Path C or D: Build New' },
      ],
      bridge: 'Pick the language you know best, orient the agent with /init, and direct the sprint from high altitude.',
      seconds: 120,
      notes: [
        '"Remind the room: do not overthink the language track. Node, .NET, Java, and Go have identical bugs."',
        '→ Lock in the One Rule before the clock starts.',
      ],
    }),
    S('mindful-director', 1, 'The One Rule: Director, not Implementer', {
      subtitle: 'Hold the vision, describe what done looks like, and steer with words instead of manual edits.',
      scene: 'ws-mindful',
      kind: 'mindful',
      from: {
        label: 'Implementer mode',
        text: 'Read generated files line by line and fix typos or stack traces by hand.',
      },
      to: {
        label: 'Director mode',
        text: 'State the goal and constraints clearly, let the agent run, and paste errors back verbatim.',
      },
      columns: ['Moment', 'Implementer reflex', 'Director move'],
      rows: [
        ['Starting', 'Browse 30 files manually', 'Run /init with your track hint'],
        ['Mid-sprint', 'Edit a file while agent runs', 'Wait 5 min, then steer with words'],
        ['Error hits', 'Pre-analyze stack trace alone', 'Paste raw error straight to Chat'],
      ],
      callout: 'If you are stuck more than 2 minutes, it is a prompt problem — restate the goal and constraints.',
      seconds: 150,
      notes: [
        '"This is the behavioral shift that makes the 60-minute sprint feel completely different from normal coding."',
        'Cite Karpathy’s framing: see stuff, say stuff, run stuff, paste errors back — and save deep code reading for after it ships.',
        '→ Show the 60-minute clock and three phases.',
      ],
    }),
    S('sprint-timeline', 1, 'Sixty minutes, three phases, one live demo', {
      scene: 'sprint-timeline',
      kind: 'concept',
      subtitle: 'Phase 1 gets everyone running; Phase 2 ships your chosen path; Phase 3 verifies live with MCP.',
      callout: 'Phase 1 is non-negotiable — nothing ships until the starter app builds and runs.',
      seconds: 90,
      notes: [
        '"Keep the room on the clock: 0:20 hard cutoff for Onramp, 0:48 cutoff for the Build Sprint, 0:57 for Show and Tell."',
        '→ Choose your surface: VS Code Agent Mode or Copilot CLI.',
      ],
    }),
    S('surfaces', 1, 'Two surfaces, same agent loop', {
      scene: 'surfaces',
      kind: 'concept',
      subtitle: 'Run the sprint in VS Code Copilot Chat (Agent mode) or terminal-native Copilot CLI.',
      callout: 'Both share full file, terminal, and MCP tool access — pick whichever surface feels natural.',
      seconds: 90,
      notes: [
        '"VS Code users: switch Chat mode to Agent (not Ask or Edit). CLI users: run copilot, use Shift+Tab for Plan mode, and --autopilot when direction is clear."',
        '→ Start the clock on Phase 1: Pick, Init, Run.',
      ],
    }),
    S('phase1-init', 2, 'Phase 1 (0:00–0:20): Pick, /init with track, and Run', {
      scene: 'phase1-init',
      kind: 'work',
      subtitle: 'Scope /init to your language folder so the agent maps your real stack instead of all four tracks.',
      callout: 'Hit a setup error? Paste it straight to the agent — fixing startup is your first director rep.',
      seconds: 90,
      notes: [
        '"Release Phase 1 (20 minutes). Track gotchas: Node uses npm run install:all; .NET starts docker-compose up -d db first; Java uses ports 3000 and 5265; Go uses docker-compose up --build."',
        'After /init, ask: What are the three most impactful things I can fix or build in the next 45 minutes?',
        '→ At 0:20, move everyone into Phase 2: Choose Your Adventure.',
      ],
    }),
    S('paths-overview', 3, 'Phase 2 (0:20–0:48): Choose Your Adventure', {
      scene: 'paths-overview',
      kind: 'work',
      subtitle: 'Pick one path in five minutes, write one complete brief, and let the agent run.',
      callout: 'Heisenberg Mode is an earned unlock — ship one working path first, then go wild.',
      seconds: 90,
      notes: [
        '"Walk the four paths quickly: Path A batches BUGS.md clusters; Path B rebrands to your show in one pass; Path C ships search, detail page, or ratings end to end; Path D builds trivia, quote cards, or a D3 graph."',
        '→ Share the ground rules for the 23-minute build sprint.',
      ],
    }),
    S('sprint-rules', 3, 'Directing the 23-minute build sprint', {
      scene: 'sprint-rules',
      kind: 'concept',
      subtitle: 'Batch related requests, resist mid-run edits, and paste raw errors back without preamble.',
      callout: 'If you catch yourself opening a source file to fix a typo — close it and tell the agent.',
      seconds: 90,
      notes: [
        '"Release the 23-minute build sprint! Walk the room and gently remind anyone hand-editing code to step back into director mode."',
        '→ At 0:48, bring everyone together for Phase 3: MCP Power Move.',
      ],
    }),
    S('mcp-power-move', 4, 'Phase 3 (0:48–0:53): Close the loop with MCP', {
      scene: 'mcp-power-move',
      kind: 'work',
      subtitle: 'Connect fanhub-api-server so the agent queries live data, adds records, and verifies its own work.',
      callout: 'Without MCP you copy-paste outputs; with MCP the agent observes and verifies the running system directly.',
      seconds: 90,
      notes: [
        '"Have participants ask the agent to query live character counts, test a newly built search endpoint, or diagnose a live API response via fanhub-api-server."',
        '→ Final seven minutes: Polish and Show-and-Tell.',
      ],
    }),
    S('polish-demo', 4, 'Polish and Show-and-Tell (0:53–1:00)', {
      scene: 'polish-demo',
      kind: 'work',
      subtitle: 'Ask the agent to document what it built, fix its own roughest edge, then demo your best prompt.',
      callout: 'Strongest demos show one crisp prompt that moved dozens of files or an MCP self-verification moment.',
      seconds: 90,
      notes: [
        '"Give 4 minutes for the two polish prompts (README update + fix the most brittle part), then run rapid-fire 30-second demos around the room."',
        '→ Before wrapping, ground the room in the honest tradeoffs of vibe coding.',
      ],
    }),
    S('honest-tradeoffs', 4, 'Honest tradeoffs: where vibe coding fits and where it stops', {
      scene: 'honest-tradeoffs',
      kind: 'concept',
      subtitle: 'Fast sprints and prototypes thrive on velocity; production auth and core systems demand rigorous review.',
      callout: 'Knowing when to go fast and when to slow down and review is the real engineering skill.',
      seconds: 120,
      notes: [
        '"Cite the sourced evidence accurately: METR’s July 2025 study found experienced open-source developers were 19% slower on complex tasks despite feeling faster; CodeRabbit’s 2025 analysis of 470 PRs found 1.7x more major issues."',
        'Echo David’s boundary: accept vibe-coding tradeoffs for a workshop sprint, never for a production auth layer.',
        '→ Check in with the team after the 60-minute sprint.',
      ],
    }),
    S('team-after', 4, 'The team, after the sprint', {
      scene: 'ws-team',
      mode: 'after',
      people: [
        { name: 'Jessica', archetype: 'Eager junior', line: 'I shipped a working /trivia game in 20 minutes by describing the rules instead of wrestling with React state.', note: 'Completed Path D end to end.' },
        { name: 'David', archetype: 'Seasoned architect', line: 'I accept vibe-coding tradeoffs for a sprint. I would not accept them for a production auth layer. Different problems.', note: 'Drew the production quality boundary.' },
        { name: 'Sarah', archetype: 'Skeptical senior', line: 'I pasted a stack trace with zero explanation and it fixed it. Fifteen years of coding — that felt wrong and right at once.', note: 'Verified the error-paste loop.' },
        { name: 'Elena', archetype: 'Quality champion', line: 'I checked every fix against BUGS.md: three of four landed clean and one took a follow-up prompt. Verified, not magic.', note: 'Kept verification non-negotiable.' },
        { name: 'Marcus', archetype: 'DevOps developer', line: 'One complete prompt rebranded the whole app in one pass, and MCP verified the live database right from Chat.', note: 'Mastered batching and live MCP checks.' },
        { name: 'Rafael', archetype: 'Product visionary', line: 'A 20-minute trivia prototype and a complex open-source kernel patch are different tasks — match rigor to risk.', note: 'Calibrated velocity vs production risk.' },
      ],
      seconds: 120,
      notes: [
        '"Ask the room what surprised them most about staying in Director mode for an hour."',
        '→ Close with the four transferable habits.',
      ],
    }),
    S('debrief', 4, 'Direct the vision, verify the output, know the boundary', {
      subtitle: 'Four habits from today’s sprint transfer immediately to real repositories.',
      scene: 'ws-debrief',
      kind: 'debrief',
      before: [
        'Jump into an unfamiliar repo without running /init',
        'Send vague one-line prompts and manually fix generated typos',
        'Copy-paste terminal and API outputs back into Chat by hand',
      ],
      after: [
        'Orient every new session with /init and a track or folder hint',
        'Batch related work into one complete brief with clear done criteria',
        'Connect MCP for live verification and match review rigor to risk',
      ],
      quotes: [
        { text: 'I caught myself opening a file to fix a typo. Closed it. Asked the agent — it fixed the typo and three related issues.', who: 'Elena' },
        { text: 'I accept the tradeoffs for a sprint. I would not accept them for a production auth layer.', who: 'David' },
      ],
      transfer: 'Tomorrow, pick one contained internal tool or prototype — run /init first, write one complete brief, and stay in Director mode until it runs.',
      seconds: 120,
      notes: [
        '"Close with the transfer move: pick one low-risk prototype tomorrow to practice Director mode."',
      ],
    }),
    S('next', 4, 'Want the full six-layer engineering system?', {
      subtitle: 'Unplugged proved raw velocity — Modules 1–6 teach how to make that velocity reliable in production.',
      scene: 'ws-next',
      kind: 'frame',
      carry: [
        ['Director muscle memory', 'Complete briefs, batching, and error-paste steering.'],
        ['Live MCP verification', 'Letting agents inspect real APIs and databases.'],
        ['Production boundary', 'Knowing where instructions, plans, prompts, skills, and custom agents earn their keep.'],
      ],
      next: {
        title: 'Module 1: Repository Instructions',
        blurb: 'Go deeper into production-grade customization: layered instructions, Plan mode, prompts, skills, MCP, and custom agents.',
        file: 'workshop/01-instructions/README.md',
        quote: {
          text: 'Vibe coding proves what is possible. Structured context makes it repeatable for a whole team.',
          who: 'David',
        },
      },
      seconds: 90,
      notes: [
        '"Point participants to the full Modules 1–6 workshop if they want to turn today’s sprint speed into team-wide production reliability."',
      ],
    }),
    S('references', 4, 'References', {
      subtitle: 'Starter repository, CLI docs, and cited studies on AI-assisted velocity and tradeoffs.',
      scene: 'ws-refs',
      kind: 'frame',
      groups: [
        {
          label: 'Repo & Docs',
          mark: 'GH',
          tone: 'accent',
          links: [
            { label: 'FanHub Workshop Starter Repository', href: 'https://github.com/MSBart2/FanHub' },
            { label: 'GitHub Copilot CLI & /init', href: 'https://docs.github.com/en/copilot/how-tos/use-copilot-agents/use-copilot-cli' },
          ],
        },
        {
          label: 'Research & Framing',
          mark: 'RS',
          tone: 'good',
          links: [
            { label: 'Andrej Karpathy — original vibe coding post (Feb 2025)', href: 'https://x.com/karpathy/status/1886192184808149383' },
            { label: 'METR study: AI tools & developer productivity (Jul 2025)', href: 'https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/' },
            { label: 'Simon Willison — 204 vibe-coded tools colophon', href: 'https://tools.simonwillison.net/colophon' },
          ],
        },
      ],
      callout: 'Keep the FanHub Codespace or repo handy — every path in Phase 2 is repeatable on any show.',
      seconds: 60,
      notes: [
        '"Thank everyone for demoing and share the FanHub repo and cited study links."',
      ],
    }),
  ];

  return {
    meta: {
      slug: 'fanhub-unplugged',
      title: 'FanHub Unplugged: Fix It, Ship It, Vibe It',
      short: 'FanHub Unplugged',
      category: 'workshop',
      module: 'Sprint',
      eyebrow: '60-minute build sprint',
      sources: ['workshop/fanhub-unplugged/README.md'],
      repo: 'https://github.com/MSBart2/CopilotTraining/blob/main/',
      journey: [
        { id: 'P1', label: 'Pick, Init, Run', done: false },
        { id: 'P2', label: 'Build Sprint', done: false },
        { id: 'P3', label: 'MCP & Demo', done: false },
      ],
      brief: [
        ['Question', 'How much can you ship in 60 minutes when you direct and an AI agent implements — and where does that approach stop fitting?'],
        ['Outcome', 'Orient FanHub with /init, ship one chosen path in 23 minutes, verify live via MCP, and demo.'],
      ],
      updated: '2026-12-02',
    },
    slides,
  };
})();
