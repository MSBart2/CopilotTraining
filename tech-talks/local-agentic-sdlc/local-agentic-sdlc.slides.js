/* FanHub #202 team: 35 slides, 3 parts. Part 1 meets the crew; Part 2 runs it live with rehearsal slides as companion; Part 3 covers trust, scale, and Squad. */
(() => {
  const S = (id, part, title, more = {}) => ({ id, part, title, section: part ? `Part ${part}` : 'Frame', ...more });
  const PIN = '61bf87964b964c2c0c9e098cf6ebb1900501315b';
  const OLD = '54e9c79276cbffde54167078a8b14cbbaf75b686';
  const FH = `https://github.com/MSBart2/FanHub/blob/${PIN}`;
  const FHT = `https://github.com/MSBart2/FanHub/tree/${PIN}`;
  const DOC = 'https://docs.github.com/en/copilot';
  const REPO = 'https://github.com/MSBart2/CopilotTraining';
  const REC = `${REPO}/tree/main/tech-talks/local-agentic-sdlc/evidence/fanhub-202-rehearsal`;
  const RECB = `${REPO}/blob/main/tech-talks/local-agentic-sdlc/evidence/fanhub-202-rehearsal`;
  const SRC = {
    team: { label: 'FanHub agent team · five agent files, pinned', href: `${FHT}/.github/agents` },
    orchestrator: { label: 'FanHub orchestrator.agent.md · pinned', href: `${FH}/.github/agents/orchestrator.agent.md` },
    rules: { label: 'FanHub AGENTS.md · Check, rounds, .team/ ownership', href: `${FH}/AGENTS.md` },
    bug: { label: 'FanHub Episodes.js · the cache bug, pinned', href: `${FH}/node/frontend/src/pages/Episodes.js` },
    record: { label: 'FanHub #202 rehearsal · the .team/ record', href: REC },
    checks: { label: 'Rehearsal evidence · check and lint output', href: `${REC}/team/evidence` },
    fusion: { label: 'FanHub #202 fusion run · Luna, 1.79 credits, the .team/ record', href: `${REPO}/tree/main/tech-talks/local-agentic-sdlc/evidence/fanhub-202-fusion` },
    edges: { label: 'FanHub 74b040b · Found list and edge tests in the agent files', href: 'https://github.com/MSBart2/FanHub/commit/74b040b2c9b075cbe848c377ddf6ee9385a1e998' },
    diff: { label: 'Rehearsal diff · Episodes.js and the new tests', href: `${RECB}/source/Episodes.js.diff` },
    issue202: { label: 'FanHub #202 · season filter shows the wrong episodes', href: 'https://github.com/MSBart2/FanHub/issues/202' },
    agents: { label: 'Custom agents configuration', href: `${DOC}/reference/custom-agents-configuration` },
    cliAgents: { label: 'Create custom agents for Copilot CLI', href: `${DOC}/how-tos/copilot-cli/customize-copilot/create-custom-agents-for-cli` },
    cli: { label: 'Copilot CLI command reference', href: `${DOC}/reference/copilot-cli-reference/cli-command-reference` },
    pricing: { label: 'Copilot models and pricing · 1 AI credit = $0.01', href: `${DOC}/reference/copilot-billing/models-and-pricing` },
    limits: { label: 'Copilot CLI · set an AI credit session limit', href: `${DOC}/how-tos/copilot-cli/use-copilot-cli/set-session-limit` },
    autopilot: { label: 'Copilot CLI autopilot', href: `${DOC}/how-tos/copilot-cli/use-copilot-cli/use-autopilot-mode` },
    sessions: { label: 'Copilot CLI multiple sessions', href: `${DOC}/how-tos/copilot-cli/use-copilot-cli/work-with-multiple-sessions` },
    hooks: { label: 'Hooks reference', href: `${DOC}/reference/hooks-reference` },
    parallel: { label: 'Delegating and parallelizing agent work', href: `${DOC}/concepts/agent-capabilities/choosing-and-delegating-agent-work/delegating-and-parallelizing-work-with-agents` },
    hookCode: { label: 'FanHub Stop hook · earlier pinned source', href: `https://github.com/MSBart2/FanHub/blob/${OLD}/scripts/copilot-hooks/verify-before-stop.mjs` },
    pr: { label: 'FanHub #217 · integrated draft and evidence', href: 'https://github.com/MSBart2/FanHub/pull/217' },
    squad: { label: 'bradygaster/squad · AI agent teams for any project', href: 'https://github.com/bradygaster/squad' },
    squadFirst: { label: 'Squad docs · Your First Session', href: 'https://bradygaster.github.io/squad/docs/get-started/first-session/' },
    squadRalph: { label: 'Squad docs · Ralph, the work monitor', href: 'https://bradygaster.github.io/squad/docs/features/ralph/' }
  };
  const opener = (id, part, title, subtitle, cards, context, detail) =>
    S(id, part, title, { scene: 'opener', subtitle, cards: cards.map(([icon, title, blurb]) => ({ icon, title, blurb })), terminal: { context, detail } });
  const explained = (id, part, title, subtitle, leftLabel, rightLabel, rows, footnote) =>
    S(id, part, title, { scene: 'annotated-lines', subtitle, leftLabel, rightLabel, rows, footnote });
  const slides = [
    S('title', 0, 'Local Agentic SDLC', {
      chrome: false, visual: 'crew-motif', subtitle: 'Build the Crew, Run the Loop',
      tagline: 'Five agent files, one real bug, a trail you can actually read — and a live run right on stage.',
      meta: 'Agents at Your Keyboard · 45 minutes'
    }),
    S('core-question', 0, 'How do I build local agents that can work together on a coding task?', {
      scene: 'workflow-question', pill: 'The question',
      subtitle: 'Five agent files, a shared .team/ folder, and one real FanHub bug — from issue to accepted fix.',
      highlight: 'Every agent leaves a file. Every claim has receipts.'
    }),
    S('contents', 0, 'Meet the crew. Run the loop live. Trust and scale it.', { sections: [
      { icon: '⌘', title: 'The Team, Top Down', subtitle: 'Orchestrator → workers → .team/', blurb: 'Meet the five agent files and the shared folder that ties them together.', slide: 4 },
      { icon: '▷', title: 'Run the Loop Live', subtitle: 'Guess → kick off → verify', blurb: 'Kick off FanHub #202 live and follow each hand-off, file, and check as it happens.', slide: 12 },
      { icon: '⌕', title: 'Trust, Scale, & Go Further', subtitle: 'Proof → guardrails → Squad', blurb: 'See what the CLI enforces, how to resume or scale up, and where Squad takes this next.', slide: 25 }
    ] }),
    opener('part-1', 1, 'The Team, Top Down', 'One real bug, five agent files, and the folder they share.',
      [['!', 'The bug', 'FanHub #202, one sneaky cache'], ['⇄', 'The orchestrator', 'Who it calls, and in what order'], ['▤', '.team/', 'One file per specialist']],
      'FanHub/.github/agents/', 'orchestrator · planner · implementer · test-writer · test-reviewer'),
    S('the-bug', 1, 'Meet our bug: Season 2 shows Season 1', {
      subtitle: 'Pick Season 2 right after FanHub’s Episodes page loads and the old list sticks around — one unkeyed cache answers first.'
    }),
    S('crew-map', 1, 'Every specialist reports back to the orchestrator', {
      pill: 'Team · top down', subtitle: 'The orchestrator calls one worker at a time, reads the file it wrote, and picks the next move.'
    }),
    S('agent-file-anatomy', 1, 'An agent file is just settings plus a job description', {
      subtitle: 'YAML frontmatter between the --- lines sets its tools. Plain Markdown below tells it how to work.'
    }),
    S('whole-orchestrator', 1, 'Inside the orchestrator: tools, crew, steps, guardrails', {
      subtitle: 'Five tools up top, then plain English for who to call, in what order, and where to pause for you.'
    }),
    S('orchestrator-steps', 1, 'Seven steps, each with a tool and a file', {
      subtitle: 'Every move the crew makes comes straight from one of these seven lines in orchestrator.agent.md.'
    }),
    S('team-folder', 1, 'The .team/ folder is the crew’s shared notebook', {
      subtitle: 'Everyone can read what came before, each specialist owns one file, and the orchestrator keeps the log.'
    }),
    S('four-workers', 1, 'Four specialists, one job and one file each', {
      subtitle: 'All four get the exact same three tools — their instructions keep each one focused on its own lane.'
    }),
    opener('part-2', 2, 'Run the Loop Live', 'Same crew, same bug, a fresh branch — let’s kick it off and follow every file as it lands.',
      [['$', 'Guess', 'What will this cost?'], ['▷', 'Run live', 'Kick off, sign off, watch .team/'], ['✓', 'Verify', 'status.md, diff, rerun, /usage']],
      'FanHub · main', 'copilot · /agent · /model · /limits set max-ai-credits 50'),
    S('cost-question', 2, 'Pop quiz: how much do you think this will cost?', {
      subtitle: 'Six jobs, five agents, one real bug — lock in your guess before we flip the slide.'
    }),
    S('cost-reveal', 2, 'Under fifty cents — with a cap we set ourselves', {
      subtitle: 'One AI credit is a penny. The rehearsal cost 39.88 (~40¢). Our budget today is 50.'
    }),
    S('live-kickoff', 2, 'Let’s kick off the live run', {
      scene: 'terminal', subtitle: 'Clean FanHub main, no .team/ folder, both servers up. The orchestrator handles the branch.',
      termTitle: 'PowerShell / FanHub / live',
      transcript: [
        { type: 'prompt', text: 'copilot' },
        { type: 'user', text: '/agent   (choose orchestrator)' },
        { type: 'user', text: '/model   (choose GPT-6.1 Sol)' },
        { type: 'user', text: '/limits set max-ai-credits 50' },
        { type: 'user', text: 'Fix FanHub issue #202. Start at step 1.' },
        { type: 'divider' },
        { type: 'response', lines: ['Switches to branch issue-202 and reads #202 with gh issue view.', 'Drafts .team/task.md and pauses for your approval.'] },
        { type: 'outcome', mark: '→', text: 'Approve gh, git switch, and Check commands; decline installs, commits, and pushes.' }
      ],
      footnote: 'One-liner for scripts: copilot --agent orchestrator --model gpt-6.1-sol --max-ai-credits 50 -i "Fix FanHub issue #202. Start at step 1."'
    }),
    S('approve-task', 2, 'You sign off on what “done” means', {
      subtitle: 'The orchestrator drafted this from issue #202 and the code. Flip one word and the crew starts.'
    }),
    S('agent-contracts', 2, 'Side by side: each specialist’s real job and stop rules', {
      subtitle: 'Verbatim lines from FanHub’s four worker files — same three tools, totally different lanes and stop conditions.'
    }),
    S('step-plan', 2, 'Step 2: planner maps the fix in plan.md', {
      subtitle: 'One quick call to planner — it replies in a single line and puts the real thinking in the file.'
    }),
    S('step-implement', 2, 'Step 3: implementer fixes src/ and explains why', {
      subtitle: 'Armed with plan.md, implementer updates Episodes.js and logs every choice in changes.md.'
    }),
    S('step-tests', 2, 'Step 4: nine tests, and check-1 comes back green', {
      subtitle: 'Test-writer names every test after its A#. The orchestrator runs the suite and saves check-1.txt.'
    }),
    S('route-lint', 2, 'Plot twist: lint fails, and Step 5 routes it home', {
      subtitle: 'Four ESLint errors pop up in the test file. One rule sends them straight to test-writer — and check-2 is spotless.'
    }),
    S('review-accept', 2, 'Step 6: reviewer accepts — and flags its own blind spot', {
      subtitle: 'Every A# has a real regression test. Better yet, the reviewer told us what it couldn’t see so we could upgrade the team.'
    }),
    S('status-trail', 2, 'The whole adventure in ten rows of status.md', {
      subtitle: 'One row after every reply — open this first before you even touch the diff.'
    }),
    explained('live-verify', 2, 'Now let’s verify the live result ourselves',
      'The crew stops at an accept. Four quick checks, then it’s your call.',
      'RUN OR OPEN', 'WHAT IT PROVES', [
        ['.team/status.md', 'Last row: accept, and Next: person reviews the diff.'],
        ['git status --short', 'Episodes.js modified, a new test file, nothing else.'],
        ['npm --prefix node/frontend test -- --watchAll=false --ci', 'Our own rerun: every test passes right now.'],
        ['Browser: Season 2, then All Seasons', 'Season 2 works on the first click; All Seasons brings everything back.']
      ], 'An agent’s “accept” is great evidence — and the commit, push, and PR are still yours to call.'),
    opener('part-3', 3, 'Trust, Scale, & Go Further', 'Know what’s enforced, recover from pauses, scale with isolation — and see how far this goes.',
      [['⚑', 'Guardrails', 'Proof layers & CLI limits'], ['↻', 'Resilience', 'Model lessons & resume'], ['⧉', 'Scale up', 'Worktrees, hooks, & Squad']],
      '.team/evidence/', 'Three proofs · enforced vs. instructed · scale with care'),
    S('three-proofs', 3, 'Three layers of proof, and you hold the keys', {
      scene: 'signals', subtitle: 'Each layer answers a different question — together they make shipping feel calm and obvious.',
      rows: [
        { label: 'Checks', description: 'check-N.txt: tests and lint pass right now', tag: 'Behavior', z: 'local' },
        { label: 'Reviewer', description: 'review.md: every A# has a test that can fail', tag: 'Coverage', z: 'green' },
        { label: 'You', description: 'status.md + diff + rerun → commit or tweak', tag: 'Authority', z: 'orange' }
      ]
    }),
    S('limits', 3, 'What the CLI enforces vs. what the diff confirms', {
      scene: 'signals', subtitle: 'Some guardrails are hard locks in the CLI; others are team agreements you verify in the diff.',
      rows: [
        { label: 'tools: [...]', description: 'strict-tools-list: the agent gets only these tools', tag: 'Enforced', z: 'green' },
        { label: 'Permission prompt', description: 'you approve each edit, git step, and check command', tag: 'You decide', z: 'orange' },
        { label: 'Worker list', description: 'guidance; the CLI ignores an agents: key', tag: 'Instruction', z: 'purple' },
        { label: '“Never a *.test.js file”', description: 'a rule in the file, not a filesystem sandbox', tag: 'Instruction', z: 'purple' }
      ]
    }),
    explained('cheaper-run', 3, 'Same crew, cheaper model: green checks, hidden crash',
      'Fun experiment: we ran the same team on two models — and learned how much task.md shapes the outcome.',
      'THE RUNS, THEN THE UPGRADE', 'WHAT task.md NAMED, AND WHAT FOLLOWED', [
        ['GPT-6.1 Sol · 39.88 credits', 'A1–A3: read past the issue, caught the All Seasons crash, and fixed it.'],
        ['Fusion → Luna · 1.79 credits', 'A1–A2 from the issue text: 2 tests, an accept, and the crash still live.'],
        ['Upgraded: planner + orchestrator', 'plan.md now lists Found defects, and the run pauses so you scope them.'],
        ['Upgraded: test-writer + reviewer', 'E# tests for each control and risk; an untested risk triggers a revise.']
      ], 'Now the agent files ask for that edge coverage upfront, whichever model you pick.'),
    S('resume-from-status', 3, 'Hit a pause? Pick right back up from status.md', {
      subtitle: 'Credit cap, closed laptop, or a denied prompt — open a fresh session and point it at the log.'
    }),
    S('scale-up', 3, 'Ready to scale? Add isolation and a hook', {
      scene: 'signals', subtitle: 'Branches separate diffs, worktrees separate .team/ logs, and you still own the merge.',
      rows: [
        { label: 'Branch per issue', description: 'issue-N keeps each run’s diff on its own branch', tag: 'Already built in', z: 'green' },
        { label: 'Worktree per stream', description: 'parallel issues each get a folder and a .team/', tag: 'Parallel', z: 'local' },
        { label: 'Stop hook', description: 'runs the check before the agent may stop', tag: 'Enforced', z: 'purple' },
        { label: 'Integrated review', description: 'review the combined diff before you merge', tag: 'You decide', z: 'orange' }
      ]
    }),
    S('squad-one-prompt', 0, 'Want to see how far this goes? One prompt, five agents in parallel', {
      scene: 'terminal', subtitle: 'bradygaster/squad: describe the app, say yes, and a whole crew fans out at once.',
      termTitle: 'Squad · first session, from its docs, condensed',
      transcript: [
        { type: 'prompt', text: 'copilot --agent squad' },
        { type: 'user', text: 'I’m building a recipe sharing app with React and Node.js.' },
        { type: 'response', lines: ['Your team: Lead · Frontend · Backend · Tester, plus Scribe for memory and Ralph for the backlog.'] },
        { type: 'user', text: 'Yes. Team, build the recipe listing page.' },
        { type: 'response', lines: [
          'Lead: API contract defined; cursor pagination decided',
          'Frontend: RecipeList component built',
          'Backend: GET /api/recipes, plus a detail endpoint it saw coming',
          'Tester: 8 test cases, written while the code was being built',
          'Scribe: 3 decisions logged to decisions.md'
        ] },
        { type: 'outcome', text: 'Five agents, five context windows, one prompt.' }
      ],
      footnote: 'Every member gets a charter and its own memory in .squad/, and it gets smarter with every task.'
    }),
    S('squad-keeps-going', 0, 'Then say “Ralph, go,” and the backlog works itself down', {
      scene: 'terminal', subtitle: 'Issues in, merged pull requests out — and the crew remembers every decision next time.',
      termTitle: 'Squad · Ralph work monitor, from its docs, condensed',
      transcript: [
        { type: 'user', text: 'Ralph, go.' },
        { type: 'response', lines: [
          'Triage: each issue routed to its owner by routing.md',
          'Changes requested on a PR: routed back to its author',
          'CI failing: the agent that wrote it fixes it',
          'Approved and green: merged, issue closed, next issue'
        ] },
        { type: 'outcome', mark: '↻', text: 'Round 3 complete · 2 issues closed, 1 PR merged · continuing' },
        { type: 'divider' },
        { type: 'prompt', text: 'squad watch --execute --max-duration 8h' },
        { type: 'outcome', text: 'Away from the keyboard: polls every 10 minutes and stops after 8 hours.' }
      ],
      footnote: 'Commit .squad/ and anyone who clones the repo gets the whole crew, with every decision it has made.'
    }),
    S('today', 0, 'Try it on one real bug this week', {
      horizons: [
        { icon: '⧉', label: 'Copy', items: ['.github/agents/ + AGENTS.md', 'Plug in your Check commands'] },
        { icon: '▷', label: 'Run', items: ['Pick one bug with a fast test', 'Approve task.md & answer prompts'] },
        { icon: '⌕', label: 'Read', items: ['Scan status.md, then the diff', 'Rerun the Check yourself'] }
      ], takeaway: 'Your first win is a run you can explain right from its files.'
    }),
    S('references', 0, 'Grab the agents and try it yourself', { groups: [
      { icon: '▷', title: 'Start here', z: 'local', items: [
        { ...SRC.team, description: 'Five agents, ready to copy' },
        { ...SRC.rules, description: 'Check, rounds, ownership' },
        { ...SRC.record, description: 'The run Parts 2 and 3 teach from' },
        { ...SRC.issue202, description: 'The bug this talk fixes' }
      ] },
      { icon: '⌘', title: 'Copilot CLI', z: 'purple', items: [
        { ...SRC.cliAgents, description: 'Agent discovery in Copilot CLI' },
        { ...SRC.agents, description: 'Frontmatter fields and tools' },
        { ...SRC.cli, description: 'Invocation and permission flags' },
        { ...SRC.pricing, description: 'AI credits and their price' }
      ] },
      { icon: '↗', title: 'Go further', z: 'orange', items: [
        { ...SRC.hookCode, description: 'Optional Stop hook implementation' },
        { ...SRC.sessions, description: 'Session and worktree isolation' },
        { ...SRC.squad, description: 'A full agent team, open source' },
        { ...SRC.pr, description: 'Integrated review and open risks' }
      ] }
    ] }),
    S('thanks', 0, 'Build the crew.\nTrust the record.', {
      chrome: false, visual: 'crew-motif', subtitle: 'Which bug are you handing your crew first?',
      cards: [{ value: 'Approve', detail: 'What done means' }, { value: 'Trace', detail: 'One file per reply' }, { value: 'Decide', detail: 'Diff + rerun + ship' }]
    })
  ];

  const NOTES = {
    title: { seconds: 30, sources: [SRC.team, SRC.issue202],
      notes: [
        '"Today we are putting a crew of five local agents to work on a real bug — we will pop the hood on the agent files, then turn the crew loose live right here."',
        'Point to the orchestrator in the middle and the four specialists around it. You stay in the driver’s seat: you sign off on the task upfront and make the call on the commit at the end.',
        '→ Let’s start with the question every developer hits here.'
      ], know: ['The team lives in FanHub at .github/agents/. The bug is FanHub #202, live on main.'] },
    'core-question': { seconds: 60, sources: [SRC.team, SRC.rules],
      notes: [
        '"How do I build local agents that can work together on a coding task?"',
        'Walk the four rows. Plain agent files turn specialists into callable teammates. Hand-offs keep one worker running at a time, always coming back to the orchestrator. A shared .team/ folder with one writer per file gives you a trail you can actually read. And tests plus a review give you real receipts before you merge.',
        '"We are going to watch this work live on one real FanHub bug, start to finish."',
        '→ Here is our three-part game plan.'
      ], know: ['Files and state are Part 1, the live run and hand-offs are Part 2, and trust, scale, and Squad are Part 3.'] },
    contents: { seconds: 30, sources: [SRC.team],
      notes: ['"Three quick acts: meet the crew, run the loop live, and then look at guardrails, scaling up, and where Squad takes this next."', 'Part 2 runs live on stage, with the rehearsal slides right alongside to narrate each step with zero dead air.', '→ Let’s meet the crew.'],
      know: ['Agenda destinations are slides 4, 12, and 25, counted from one.'] },
    'part-1': { seconds: 20, sources: [SRC.team],
      notes: [
        '"First, let’s pop the hood on the whole crew: the bug we are fixing, the orchestrator, the four specialists, and the folder they share."',
        '→ Start with the bug.'
      ], know: ['All five agent files ship in FanHub at .github/agents/. Copilot CLI discovers them when the session starts in the FanHub root.'] },
    'the-bug': { seconds: 70, sources: [SRC.issue202, SRC.bug],
      notes: [
        '"Ever hit a bug where the app only works if you wait thirty seconds? A FanHub user picked Season 2 right after the page loaded and still saw Season 1."',
        'Read the quote, then point to the highlighted block. loadEpisodes hands back one shared cache for every filter for thirty seconds. Walk the timeline: page loads All Seasons and fills the cache; three seconds later, Season 2 hits the cache and gets All Seasons right back.',
        '"This is a real bug sitting live on FanHub main right now — and it is a fun one because there is a quick patch and a genuinely good fix."',
        '→ Let’s meet the crew taking it on.'
      ], know: [
        'The issue text is copied from FanHub #202. The fix was merged once in PR #210 and reverted so the talk can run it live.',
        'The code is from node/frontend/src/pages/Episodes.js on FanHub main; a source comment line is omitted on the slide.'
      ] },
    'crew-map': { seconds: 70, sources: [SRC.team, SRC.rules],
      notes: [
        '"Here is the whole choreography, and notice how refreshingly simple it is: the orchestrator calls one specialist, that specialist drops its file in .team/ and replies, and the orchestrator decides what happens next."',
        'Trace the purple call down to planner and the cyan reply right back up. Every cyan arrow comes home to the orchestrator.',
        '"Specialists never talk sideways to each other — only the orchestrator has the agent tool, so you never end up in a game of telephone."',
        'Point to you on both ends: you bring the issue and sign-off on the left, and you make the merge call on the right.',
        '→ So what does one of these agent files actually look like?'
      ], know: ['Calls are serial: one worker at a time. Only the orchestrator lists the agent and execute tools.'] },
    'agent-file-anatomy': { seconds: 70, sources: [SRC.team, SRC.cliAgents, SRC.agents],
      notes: [
        '"No magic SDK required — an agent file is just YAML settings up top plus a plain Markdown job description."',
        'Point to the two halves. Between the --- lines: name, description, and the exact tools it gets. Below that: what to read, the one file it owns, and how to reply.',
        'Walk through planner’s job. Read task.md and the frontend source, edit only plan.md, write the root cause, one task per acceptance criterion, and risks, then reply with a single line.',
        '"That one-line reply is a neat trick: instead of stuffing chat history with essays, the real output lives in a file every teammate can read."',
        '→ Now let’s look at the orchestrator calling the shots.'
      ], know: [
        'Long lines are shortened with an ellipsis on the slide; the full text is in FanHub planner.agent.md.',
        'strict-tools-list limits the agent to the listed tools. include-custom-instructions loads repository instructions such as AGENTS.md.'
      ] },
    'whole-orchestrator': { seconds: 100, sources: [SRC.orchestrator, SRC.agents],
      notes: [
        '"Here is the entire orchestrator in four quick sections: what tools it gets, who it calls, the steps it follows, and its guardrails."',
        'Settings: five tools. agent calls specialists. execute runs gh, git, and checks. edit writes its own files: the task.md draft, status.md, and evidence.',
        'Workers: a plain bullet list naming each specialist and the one file it owns. The body opens with "You coordinate. Workers do the work."',
        'Steps: seven numbered steps, starting by spinning up a fresh branch named for the issue. Let’s zoom in on those next.',
        '"Guardrails: log every reply in status.md, resume from that log, and leave code and commits to the specialists and to you."',
        '→ Let’s read the seven steps.'
      ], know: [
        'The worker list is guidance. Copilot CLI ignores an agents: frontmatter key, and the agent tool can call any visible agent. The list works because the steps name each worker.',
        'One more rule on the file: round N is the work that leads to check-N, and the orchestrator tells each worker the round number.'
      ] },
    'orchestrator-steps': { seconds: 90, sources: [SRC.orchestrator],
      notes: [
        '"This table is the whole playbook — every single move you are about to see comes from one of these seven lines."',
        'Walk down the rows. Step 1 grabs the issue number, switches to branch issue-N, reads the issue with gh, drafts task.md, and pauses for your sign-off. Steps 2 to 4 call planner, implementer, and test-writer in order. Step 5 runs the Check commands and routes any failure. Step 6 hands the diff to the reviewer. Step 7 wraps up and hands it back to you.',
        '"Notice there is no orchestration framework here — branching, pausing, routing, and resuming are just plain English paired with four tools."',
        'Point to the bottom row: after every reply, a row goes into status.md. That single line gives us the whole flight recorder.',
        '→ Let’s peek inside the .team/ folder.'
      ], know: ['Step 5 routing goes to the owner of the wrong file: a failing test that matches task.md, or a lint error in source, goes to implementer; any other failure in a test file goes to test-writer. Step 7 also stops after check-4 without an accept, which bounds the loop.'] },
    'team-folder': { seconds: 70, sources: [SRC.rules, SRC.record],
      notes: [
        '"Think of .team/ as the crew’s shared notebook. Everyone can read every page, and each file has one clear owner."',
        'Scan left to right: file, writer, what it holds, who reads it. task.md is the one hand-off between the orchestrator and you.',
        '"New rounds append instead of overwriting — so you get a clean story of the whole run, and because .team/ is gitignored, it stays right where it is when you switch branches."',
        '→ Let’s meet the four specialists writing these files.'
      ], know: ['The ownership table comes from FanHub AGENTS.md, which every agent loads through include-custom-instructions. .team/ is gitignored, so it stays put when step 1 switches branches.'] },
    'four-workers': { seconds: 60, sources: [SRC.team],
      notes: [
        '"Four specialists, each with one crisp job and one file to write."',
        'Scan the four cards. Planner maps each acceptance criterion to a change and a test. Implementer edits source, never tests. Test-writer names tests A1, A2, so any failure points straight back to task.md. Test-reviewer makes sure every criterion has a test that actually catches a regression.',
        '"None of them run shell commands, and none of them call each other — the orchestrator handles every check."',
        '→ Ready to watch them run?'
      ], know: ['All four workers have read, search, and edit only. Where each may write is an instruction in its file, reviewed in the diff, not a filesystem sandbox.'] },
    'part-2': { seconds: 20, sources: [SRC.record, SRC.checks],
      notes: [
        '"Time to turn the crew loose live on FanHub #202 — and we have our rehearsal slides right here so we can narrate every hand-off as the files land."',
        'Note once here: the slide artifacts in Part 2 come from one real rehearsal run on GPT-6.1 Sol, while our terminal runs the same crew live.',
        '→ Before we kick off, a quick guessing game.'
      ], know: ['Before the talk: FanHub on main, pulled, no .team/ folder, no issue-202 branch, both servers running, Copilot CLI signed in.'],
      cue: ['From the FanHub root before the talk: <code>git switch main; git pull; Remove-Item -Recurse -Force .team -ErrorAction SilentlyContinue; git branch -D issue-202</code>, then <code>npm --prefix node/backend start</code> and <code>npm --prefix node/frontend start</code> in two more terminals.'] },
    'cost-question': { seconds: 30, sources: [SRC.pricing],
      notes: [
        '"Quick pop quiz: how much do you think this entire run will cost?"',
        'Point across the six jobs: read the issue, plan, change the code, write tests, check and route, review — all running on its own after one sign-off.',
        '"Hands up: under a dollar? One to ten dollars? More than ten?"',
        '→ Let’s see who nailed it.'
      ], know: ['Let the room commit to a guess before advancing. Most rooms guess high.'] },
    'cost-reveal': { seconds: 40, sources: [SRC.pricing, SRC.record],
      notes: [
        '"One AI credit is a penny. The rehearsal used 39.88 credits — about forty cents."',
        'Read the bottom panel: eleven minutes of work, three problems found, nine tests, two checks with a routed lint fix, and an accept with a full paper trail.',
        '"Today we are setting a 50-credit cap — fifty cents max. Let’s kick it off and see what it buys us live."',
        '→ Let’s kick it off.'
      ], know: [
        'The rate comes from GitHub Copilot models and pricing: 1 AI credit = $0.01 USD. Plan allowances can cover usage, so the out-of-pocket cost can be lower.',
        '39.88 credits is measured from one rehearsal on GPT-6.1 Sol. Credits per call vary by model, so select GPT-6.1 Sol with /model before the live kick-off to keep the comparison fair. A live run still uses a different number of credits.',
        'The current agent files also write edge tests and can stop once more for Found defects, so the live run can use more credits than the rehearsal; the 50-credit limit holds either way.'
      ] },
    'live-kickoff': { seconds: 90, sources: [SRC.orchestrator, SRC.limits, SRC.cli],
      notes: [
        '"Four quick knobs right inside the session: the agent, the model, the budget, and the prompt."',
        'Start copilot. Run /agent and choose orchestrator. Run /model and choose GPT-6.1 Sol so we compare like for like. Run /limits set max-ai-credits 50 so everyone sees the cap go on.',
        'Send the prompt and narrate Step 1 live: branch switch, gh issue view, then the draft task.md.',
        'Call out each permission prompt as you approve gh, git switch, and Check commands — and decline any install, commit, or push.',
        '→ Draft’s in — let’s sign off and watch.'
      ], know: [
        'If issue-202 already exists, step 1 switches to it. If .team/task.md names another issue, step 1 stops and asks to move .team/ aside.',
        'The CLI requires a limit of at least 30 credits. When the limit is reached the run stops cleanly; /limits set with a new value continues from where it stopped.',
        'The footnote is the same run in one line, for scripts and repeat runs. Point at it: every interactive choice has a matching switch. Run /usage at the end to read the credits spent.'
      ],
      cue: ['From the FanHub root: <code>copilot</code>, then <code>/agent</code>, <code>/model</code>, <code>/limits set max-ai-credits 50</code>, and <code>Fix FanHub issue #202. Start at step 1.</code>'] },
    'approve-task': { seconds: 90, sources: [SRC.record, SRC.issue202],
      notes: [
        '"Before a single line of code changes, you sign off on what done means."',
        'Open your live .team/task.md on screen (or walk the rehearsal draft here). Read the issue, goal, acceptance criteria, and Check command. Tweak anything vague, flip Status: draft to Status: approved, and reply to continue.',
        '"Here is a fun surprise from the rehearsal: A2 was not even in the GitHub issue. The orchestrator read Episodes.js and spotted the race condition on its own."',
        '→ While the crew spins up, look at the real lines that separate all four specialists.'
      ], know: ['A1 and A2 are shortened with an ellipsis on the slide; the full task.md is in the rehearsal record. The current AGENTS.md also puts ESLint on changed files under Check.'] },
    'agent-contracts': { seconds: 75, sources: [SRC.team, SRC.edges],
      notes: [
        '"Before we watch each hand-off land, look at the actual Markdown inside all four specialist files side by side."',
        'Scan by color. Purple is the write lane: planner only touches plan.md, implementer only touches src/ and never a test file, test-writer only touches *.test.js, and test-reviewer only touches review.md.',
        'Cyan is the assigned job: planner maps A# tasks and Found defects; implementer logs changes and why; test-writer writes A# plus E# edge tests; test-reviewer checks whether each test can actually fail.',
        'Orange is the stop condition: every single one exits with a one-line reply and a hard Never — none of them run commands or call another worker.',
        '→ Now watch planner deliver its file first.'
      ], know: ['These excerpts come from FanHub main (74b040b), shortened with ellipses where lines wrap. Every worker has the same three tools (read, search, edit), so these highlighted sentences are what keep them distinct.'] },
    'step-plan': { seconds: 90, sources: [SRC.record, SRC.team],
      notes: [
        '"Step 2: the orchestrator calls planner. Back comes a one-line reply, and the real plan lands in plan.md."',
        'Show your live plan.md as it lands, or walk the rehearsal plan: the unkeyed cache at line 85, A1 to remove it, A2 to add a request counter so stale responses never win, and A3 to handle All Seasons explicitly.',
        'If your live plan.md lists Found defects outside the issue, the orchestrator pauses again: read them aloud, add each to task.md as a new A# or under Out of scope, and continue.',
        '"I love the Risks line at the bottom: dropping the cache means more requests. No hiding the trade-off."',
        '→ Next, implementer picks up the plan.'
      ], know: ['The plan rows are condensed on the slide; plan.md has the full file, change, and test description for each A#. The All Seasons crash: with a season selected, clicking All Seasons reached season.id on null.'] },
    'step-implement': { seconds: 90, sources: [SRC.record, SRC.diff],
      notes: [
        '"Step 3: implementer updates Episodes.js and writes down what it did in changes.md."',
        'Open live changes.md or walk the diff: cache block gone, request id incremented on each load, stale responses bail out early, and All Seasons handles null safely before reading season.id.',
        '"Notice it dropped the cache instead of keying it — a real engineering trade-off, documented right there in changes.md so you see it immediately."',
        '→ Now test-writer builds the proof.'
      ], know: ['The diff is condensed: the real change is 17 insertions and 22 deletions, and the stale check also guards the catch and finally blocks. The full diff is in the rehearsal record.'] },
    'step-tests': { seconds: 80, sources: [SRC.record, SRC.checks],
      notes: [
        '"Step 4: test-writer writes tests named after our criteria, and the orchestrator saves the run in check-1.txt."',
        'Scan tests.md (live or rehearsal): two for A1, four for A2, three for A3. Look at check-1: nine passed out of nine.',
        '"Ask the room: nine green tests — are we done and ready to ship?"',
        '→ Not so fast — here comes the plot twist.'
      ], know: ['check-1.txt is real react-scripts test output, including one act() deprecation warning. The A1 tests fix the clock and click Season 2 with no time passing, which is what made the original bug reproducible.'] },
    'route-lint': { seconds: 90, sources: [SRC.checks, SRC.orchestrator],
      notes: [
        '"Tests were green, and ESLint caught four errors — all inside the brand-new test file."',
        'Read lint-1: globalThis is not defined, four times, in Episodes.test.js.',
        '"Here is where the loop really shines. Step 5 has one simple rule: send the failure to whoever owns the broken file. Lint error in a test file? Straight back to test-writer."',
        'Trace the bottom flow: test-writer switches to window and imports act from react in round 3. Check-2 is 9 for 9, lint-2 is spotless, and even the act warning disappears.',
        '→ Now the reviewer takes a look.'
      ], know: ['In the rehearsal the orchestrator added the ESLint step on its own initiative. The current AGENTS.md lists ESLint under Check, and step 5 runs only the Check commands, so this routing is now planned rather than improvised.'] },
    'review-accept': { seconds: 70, sources: [SRC.record, SRC.orchestrator],
      notes: [
        '"Step 6: the reviewer accepts — and explains exactly how each test catches a regression."',
        'Scan the left panel: put the cache back and A1 fails; drop a guard and A2 fails; A3 catches the null crash.',
        '"Now look at the right panel — my favorite detail in the whole rehearsal. The reviewer honestly noted it was not given the raw Git diff. Reading that one line showed us how to upgrade Step 6 so the reviewer always sees the diff."',
        '→ And here is the whole trail in ten rows.'
      ], know: ['Agent acceptance is evidence for the person, not merge authority. Since the rehearsal, step 6 pastes git status and git diff into the reviewer call, and the reviewer reads the diff for changed behavior no test exercises.'] },
    'status-trail': { seconds: 60, sources: [SRC.record],
      notes: [
        '"The entire eleven-minute run fits in ten rows of status.md."',
        'Hit the highlights: your sign-off, check-1 passing with four lint errors routed to test-writer, the reviewer accepting, and the final row handing the diff to you.',
        '"Wrote points right to the receipt; Next tells you who is up. Anyone on your team can read this tomorrow without ever opening the chat."',
        '→ Now let’s check our live run and see what /usage says.'
      ], know: ['The rehearsal numbered the kick-off as its own round, so the rounds run one ahead of the checks. The current rule says round N is the work that leads to check-N. The slide condenses status.md into one table; the file has three.'] },
    'live-verify': { seconds: 100, sources: [SRC.orchestrator, SRC.rules],
      notes: [
        '"The crew says accept — now let’s do our four quick checks live."',
        'Open live .team/status.md and read the last row. Run git status --short to confirm only Episodes.js and the new test file changed. Rerun npm test yourself. Then reload Episodes in the browser, click Season 2 right away, and click All Seasons.',
        '"Four fast checks, and the commit stays your call."',
        'Run /usage in the CLI and share the actual credit count — compare it to the room’s guesses and our 39.88 rehearsal.',
        '→ Now let’s zoom out: how do you trust this, scale it, and push it further?'
      ], know: ['The frontend runs on port 3000 with npm start. If the live run is still wrapping up, show status.md for its current step and use the rehearsal record to bridge. After the talk, reset with git switch main, then delete the issue-202 branch and .team/.'] },
    'part-3': { seconds: 20, sources: [SRC.record, SRC.checks],
      notes: ['"We just watched one crew fix one bug. Let’s wrap up with what to trust, what the CLI actually enforces, how to recover or scale up — and a peek at how far this pattern can go."', '→ Start with the three layers of proof.'],
      know: ['Every check and lint file in the rehearsal record is real tool output.'] },
    'three-proofs': { seconds: 50, sources: [SRC.record, SRC.team],
      notes: [
        '"Checks prove behavior, the reviewer proves coverage, and you hold the keys."',
        'Walk the three layers. Check output shows tests and lint pass right now. review.md confirms every criterion has a test that can actually fail. And you read status.md and the diff, rerun the check, and decide whether to commit.',
        '"Each layer answers a different question — together they make reviewing agent work calm and predictable."',
        '→ Now let’s be honest about which guardrails are hard locks.'
      ], know: ['The agents never commit, push, or merge. AGENTS.md and the orchestrator rules say so, and permission prompts keep the person in the loop for every edit and command.'] },
    limits: { seconds: 60, sources: [SRC.agents, SRC.cli, SRC.cliAgents],
      notes: [
        '"It helps to know which lines are enforced by the CLI and which are team agreements we verify in the diff."',
        'Walk the four rows. strict-tools-list is a real lock. Permission prompts put you directly in the loop. The worker list and "never a test file" are plain instructions.',
        '"Instructions keep the crew organized, and a two-second git status confirms they stayed in their lane."',
        '→ Speaking of instructions, we ran a fun experiment with a cheaper model.'
      ], know: ['Copilot CLI ignores an agents: frontmatter key, so the agent tool can call any visible agent. execute can modify files; never treat a Markdown rule as a sandbox. Deny rules take precedence over allows.'] },
    'cheaper-run': { seconds: 70, sources: [SRC.fusion, SRC.record, SRC.edges],
      notes: [
        '"Same crew, same bug, two different models. Both came back green — and only one caught the All Seasons crash."',
        'Compare the first two rows. Sol read past the issue and drafted A3. Luna stayed strictly with A1 and A2 from the issue text. Test-writer wrote one test per criterion and reviewer checked every criterion, so both runs legitimately earned an accept.',
        '"Every agent followed its instructions to the letter — Luna’s plan.md even mentioned the all-seasons risk, and nothing asked for a test on it."',
        'Point to the bottom two rows: we upgraded the agent files on FanHub main so Found defects pause for your scope call, and risks get edge tests no matter which model runs.',
        '→ What if a run stops halfway?'
      ], know: [
        'The Luna run cost 1.79 credits, read from the CLI by the person who ran it; its .team/ record is in the fusion evidence folder. The crash: handleSeasonClick(null) compares selectedSeason with undefined, then reads season.id on null, on every All Seasons click.',
        'Current FanHub main runs these upgraded files, which is why live runs can pause a second time after plan.md lists Found defects.'
      ] },
    'resume-from-status': { seconds: 70, sources: [SRC.orchestrator, SRC.cli],
      notes: [
        '"Hit a credit cap, close your laptop, or deny a prompt? No problem — pick right back up from status.md."',
        'Imagine the session had stopped right after check-1. The last row still says Next: test-writer.',
        'Point to the resume command and the one-line rule: read status.md, ask you to rerun the last check, then continue from Next.',
        '"You rerun and see the same four lint errors. The log and the repo agree, so the crew picks up without missing a beat."',
        'If the rerun disagrees, you pause and investigate before calling anyone.',
        '→ Once one run feels great, here is how you scale it.'
      ], know: ['The pause on this slide is a what-if; the rehearsal did not stop. Agent files load at session start, so resume in a new session rather than mid-session.'],
      cue: ['<code>copilot --agent orchestrator -i "Resume from .team/status.md."</code>'] },
    'scale-up': { seconds: 50, sources: [SRC.hookCode, SRC.hooks, SRC.sessions, SRC.pr],
      notes: [
        '"Branch per issue is already built in — the next three are easy upgrades when you want to run more in parallel."',
        'Walk the rows. One branch per issue keeps diffs clean. Because .team/ lives per checkout, git worktrees let parallel issues run side by side. A Stop hook enforces your check before an agent can finish. And a combined review catches anything two separate green branches miss together.',
        '"More parallelism, stronger guardrails — and you still own the merge."',
        '→ Want to see how far people are taking this pattern? Check this out.'
      ], know: ['FanHub used a Stop hook in an earlier team: node scripts/copilot-hooks/verify-before-stop.mjs. FanHub #217 combined two isolated green runs, and a merged review still found white headings on white panels.'] },
    'squad-one-prompt': { seconds: 60, sources: [SRC.squad, SRC.squadFirst],
      notes: [
        '"We just watched five files fix one bug for about forty cents. Now picture what happens when someone keeps going for months."',
        'Introduce Squad: an open-source project by Brady Gaster. It installs a coordinator agent, and the whole team lives in the repository as files. This transcript is condensed from its First Session guide.',
        'Walk the transcript. One sentence describes the app. Squad proposes a team cast for this project, and every member gets a charter and its own memory. One more sentence, "Team, build the recipe listing page," and five agents start at once, each in its own context window.',
        '"Look at the tester. It wrote eight test cases from the requirements while the code was still being written. Nobody waited for anybody."',
        '"And the backend agent added a detail endpoint before anyone asked. Same planner idea we used, running at team scale."',
        '→ That is one task. Now hand it the backlog.'
      ], know: [
        'Install: npm install -g @bradygaster/squad-cli, WinGet, or Homebrew, then squad init. squad init --preset default sets up a full team without the questions.',
        'Squad names members from a thematic cast, such as Alien characters; the slide shows roles. Saying "team" triggers parallel fan-out; naming one agent sends focused work to it.'
      ] },
    'squad-keeps-going': { seconds: 60, sources: [SRC.squad, SRC.squadRalph],
      notes: [
        '"Ralph is the team member whose only job is making sure the team never sits idle."',
        'Read the loop. Ralph reads GitHub issues, routes each one to its owner using routing.md, spawns the agent, watches the pull request, sends review feedback back to the author, sends CI failures back to whoever wrote the code, and merges approved green work. Then it checks again, every round, without asking.',
        'Point at the second command. squad watch --execute keeps that loop running in a terminal while you are away, with a round or time limit you choose. A GitHub Actions heartbeat can do the triage half even with no terminal open.',
        'Point at the footnote. decisions.md and each agent\u2019s history.md accumulate. Squad\u2019s own docs say that after two or three real tasks, agents are noticeably better than at a cold start. Commit .squad/ and the whole team, memory included, travels with the repo.',
        '"Same building blocks as today: agent files, a coordinator, a shared folder, and a person who approves. Built out, they keep a backlog moving overnight. Choose your own approval gates, because Squad\u2019s quick start uses --yolo to skip prompts."',
        '→ Your first step is smaller. Here it is.'
      ], know: [
        'Ralph needs gh authenticated with repo and project scopes. Watch mode limits: --max-rounds N and --max-duration 8h; the first limit reached ends the run.',
        'The round report is the docs example of Ralph\u2019s check-in format. Squad also projects the team into other hosts with squad init --client, and squad export moves a trained team to another repo.'
      ] },
    today: { seconds: 60, sources: [SRC.team, SRC.rules],
      notes: [
        '"Try this crew on one real bug this week."',
        'Copy the five agents and AGENTS.md, and plug in your own Check commands. Pick one bug with a fast test suite. Kick off, sign off on task.md, and answer each prompt. Then scan status.md before the diff, and rerun the Check yourself.',
        '"Your first win is a run you can explain right from its files."',
        '→ Here is everything you need to grab it.'
      ], know: ['Start with a budget such as --max-ai-credits 50 and adjust from your own runs.'],
      cue: ['<code>copilot --agent orchestrator --max-ai-credits 50 -i "Fix issue #N. Start at step 1."</code>'] },
    references: { seconds: 20, sources: [SRC.team, SRC.rules, SRC.record, SRC.issue202, SRC.cliAgents, SRC.agents, SRC.cli, SRC.pricing, SRC.hookCode, SRC.sessions, SRC.squad, SRC.pr],
      notes: ['"Grab the FanHub agents and the rehearsal record on the left, and use the Copilot CLI docs when you tune your own crew."', '→ One last question for you.'],
      know: ['FanHub links are pinned to a fixed revision.'] },
    thanks: { seconds: 40, sources: [SRC.team],
      notes: ['"Which bug are you handing your crew first?"', '"Sign off on what done means, follow the trail, and ship with confidence."', 'Open the floor for questions on task approval, routing, permissions, cost, and resuming runs.'],
      know: ['Five minutes of the 45-minute slot remain for discussion. Speaker budgets are estimates until a timed run-through.'] }
  };
  slides.forEach((s) => Object.assign(s, NOTES[s.id]));
  window.DECK = {
    meta: {
      slug: 'local-agentic-sdlc', title: 'Local Agentic SDLC: Build the Crew, Run the Loop',
      short: 'Local Agentic SDLC', category: 'Agents at Your Keyboard',
      source: 'tech-talks/local-agentic-sdlc/README.md',
      question: 'How do I build local agents that can work together on a coding task?',
      thesis: 'Agent files define the team; an orchestrator, a shared .team/ folder with one writer per file, and tests plus a reviewer turn them into a run a person can trace, resume, and decide on.'
    }, slides
  };
})();
