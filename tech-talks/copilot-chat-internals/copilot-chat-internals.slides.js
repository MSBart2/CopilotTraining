/* Four-part, session-driven structure approved 2026-12-01; see deck.recipe.yml and walkthrough.md.
   Session A (snarky commit) and Session B (interrogate + troubleshoot) are recorded Copilot-harness sessions from 2026-11-30. */
(() => {
  const S = (id, part, title, more = {}) => ({ id, part, title, section: part ? `Part ${part}` : 'Frame', ...more });
  const SRC = {
    debug: { label: 'Debug chat interactions', href: 'https://code.visualstudio.com/docs/agents/agent-troubleshooting/chat-debug-view' },
    trouble: { label: 'Troubleshoot agents', href: 'https://code.visualstudio.com/docs/agents/agent-troubleshooting/troubleshooting' },
    custom: { label: 'Custom agents', href: 'https://code.visualstudio.com/docs/agent-customization/overview' },
    context: { label: 'Context in agent sessions', href: 'https://code.visualstudio.com/docs/agents/concepts/context' },
    cache: { label: 'Cache Explorer', href: 'https://code.visualstudio.com/docs/agents/agent-troubleshooting/cache-explorer' },
    sub: { label: 'Use subagents', href: 'https://code.visualstudio.com/docs/agents/run/subagents' },
    monitor: { label: 'Monitor agents with OpenTelemetry', href: 'https://code.visualstudio.com/docs/agents/guides/monitoring-agents' },
    mcp: { label: 'Manage MCP servers', href: 'https://code.visualstudio.com/docs/agents/run/manage-mcp-servers' },
    pstack: { label: 'pstack-ghcp', href: 'https://github.com/TsuyoshiUshio/pstack-ghcp' },
    harness: { label: 'VS Code retires the Local harness in February 2027', href: 'https://github.blog/changelog/2026-11-16-vs-code-retires-the-local-harness-in-february-2027/' },
    harnessBlog: { label: 'The Copilot harness: building on a shared foundation', href: 'https://code.visualstudio.com/blogs/2026/11/18/copilot-harness' }
  };
  const REGIONS = {
    sessions: { title: 'Sessions', q: 'Which run am I reading?', z: 'remote', tag: 'Parts 2–3' },
    summary: { title: 'Summary', q: 'How big was the run?', z: 'accent', tag: 'Part 3' },
    logs: { title: 'Logs + filters', q: 'What happened, in order?', z: 'local', tag: 'Parts 2–4' },
    flow: { title: 'Agent Flow Chart', q: 'Who did each step?', z: 'purple', tag: 'Parts 2–3' },
    cache: { title: 'Cache Explorer', q: 'What changed between requests?', z: 'orange', tag: 'Part 3' },
    share: { title: '✨ Share', q: 'Who else needs to see it?', z: 'green', tag: 'Part 4' }
  };
  const SESSIONS = ['Live: /interrogate', 'A: snarky commit', 'B: interrogate'];
  const slides = [
    S('title', 0, 'Copilot Chat Internals', {
      chrome: false, visual: 'run-inspector', subtitle: 'Check a multi-agent workflow before you trust it',
      tagline: 'Two recorded runs and one live one, read in Agent Debug Logs.',
      meta: 'CopilotTraining · Practitioner Tech Talk'
    }),
    S('core-question', 0, 'Before I trust a multi-agent workflow, how do I check its work?', {
      pill: 'the question', subtitle: 'One command can start several agents on several models. Each one makes decisions you never see in the chat.',
      highlight: 'Agent Debug Logs keeps the decisions, the handoffs, and the reports. We’ll read all three.',
      routing: ['pstack', 'decisions', 'handoffs', '/troubleshoot'], routingLabel: 'Check',
      roles: [
        { icon: '🧑‍💻', title: 'Developer', description: 'Know why an agent did what it did before acting on it.' },
        { icon: '🧭', title: 'Team lead', description: 'Review a teammate’s agent run from its record.' },
        { icon: '🏗️', title: 'Platform engineer', description: 'Decide which agents may act, and how runs are shared.' }
      ],
      stats: [
        { title: 'One live run', description: '/interrogate on this talk, started in the first ten minutes.' },
        { title: 'Two recorded runs', description: 'A snarky commit and an adversarial review.' },
        { title: 'One habit', description: 'Read the decision, the handoff, and the report.' }
      ]
    }),
    S('contents', 0, 'Four questions, one panel', {
      pill: 'today in VS Code', sections: [
        { icon: '🧰', title: 'Meet pstack', subtitle: 'Skills and agents · live /interrogate', blurb: 'What does one command set in motion?', slide: 4 },
        { icon: '🧭', title: 'Follow the decisions', subtitle: 'Session A · snarky commit', blurb: 'Why did the agent do that?', slide: 10 },
        { icon: '📨', title: 'Read the handoffs', subtitle: 'Session B · interrogate', blurb: 'What did the agents say to each other?', slide: 20 },
        { icon: '🩺', title: 'Ask /troubleshoot', subtitle: 'Reconstruct, then check', blurb: 'Which parts of the story hold up?', slide: 29 }
      ]
    }),

    S('part-1', 1, 'What does one command set in motion?', { scene: 'opener',
      subtitle: 'pstack turns a single slash command into a plan, several agents, and a verified result.',
      cards: [{ icon: '🧰', title: 'pstack', blurb: 'Skills and agents' }, { icon: '🎯', title: '/interrogate', blurb: 'Adversaries that prove it' }, { icon: '🔍', title: 'Agent Debug Logs', blurb: 'Where the record lands' }],
      terminal: { context: 'Chat · Copilot harness', detail: '/pstack-ghcp:interrogate' } }),
    S('pstack', 1, 'pstack: go deep first, then go fast', {
      scene: 'pstack-intro', pill: 'the plugin we’re using today',
      subtitle: 'A community plugin for GitHub Copilot. Give it a goal; it picks a rigorous workflow and proves the result.',
      lineage: [
        { name: 'pstack', by: 'Lauren Tan (poteto) · the original method' },
        { name: 'pstack-claude', by: 'Michael Denyer · ported to more tools' },
        { name: 'pstack-ghcp', by: 'Tsuyoshi Ushio · built for Copilot' }
      ],
      facts: ['43 skills', '9 agents', 'v0.10.0', 'MIT'],
      stat: { label: 'PICKED THE EXPECTED WORKFLOW', value: '34/36', detail: ['runs with pstack-ghcp', '6/36 with no plugin'], source: 'The project’s own evaluation' },
      why: [
        { icon: '🎯', title: 'Give it a goal', detail: '/poteto-mode picks the workflow: debug, plan, build, review, or refactor.', z: 'purple' },
        { icon: '🧪', title: 'It proves the work', detail: 'You get the cause, the fix, and the failing and passing output.', z: 'green' },
        { icon: '🧠', title: 'Several models, one problem', detail: 'Role agents pin their own models, so a review hears from different model families.', z: 'remote' },
        { icon: '🔒', title: 'Local and inspectable', detail: 'No server and no telemetry, plus a decision trail whenever you ask.', z: 'local' }
      ]
    }),
    S('live-interrogate', 1, 'Let’s ask three adversaries to break this talk', {
      scene: 'terminal', pill: 'live in VS Code', termTitle: 'Chat · Copilot harness',
      subtitle: 'It runs for a few minutes. Session B is the same request, recorded earlier.',
      transcript: [
        { type: 'user', text: '/pstack-ghcp:interrogate' },
        { type: 'response', lines: [
          'Do not modify any files. Inspect slides.js for this talk.',
          'Adversary 1: prove a menu label or setting is out of date.',
          'Adversary 2: prove the flow chart misses a handoff.',
          'Adversary 3: prove a demo cue cannot be reproduced.'
        ] },
        { type: 'divider' },
        { type: 'outcome', mark: '→', text: 'Let it run while we look at what else pstack can do.' }
      ]
    }),
    S('pstack-skills', 1, 'A few workflows people reach for first', {
      scene: 'rows', pill: 'pstack-ghcp · skills and agents',
      subtitle: 'Each one turns a single command into several agents working a plan.',
      labelW: 260, mono: true,
      rows: [
        { label: '/interrogate', detail: 'Adversaries try to break a change. Only findings proven by a run survive.', z: 'accent', hl: true },
        { label: '/arena', detail: 'Several candidates attempt the same task; the best parts are grafted together.', z: 'purple' },
        { label: '/blast-radius', detail: 'Finds what a change could break beyond the diff, then proves it.', z: 'local' },
        { label: '/unslop', detail: 'Edits prose to remove AI writing patterns.', z: 'remote' },
        { label: 'panel agents', detail: 'Three seats that /interrogate and /arena launch: one GPT, one Claude, one Gemini.', z: 'green' }
      ]
    }),
    S('panel-tour', 1, 'The record lands in Agent Debug Logs', {
      scene: 'panel-map', pill: 'Agent Debug Logs · the map for today',
      subtitle: 'A live run takes a moment to appear here, so we’ll read the two recorded runs.',
      crumb: 'Sessions', sessions: SESSIONS, activeSession: 0,
      regions: REGIONS, lit: Object.keys(REGIONS)
    }),
    S('chat-debug-aside', 1, 'Chat Debug View leaves with the Local harness', {
      scene: 'harness-sunset', pill: 'one aside',
      subtitle: 'VS Code 1.146 deprecated the Local harness, and it’s removed in February 2027. Agent Debug Logs is the view to learn.',
      timeline: [
        { x: 140, when: 'VS Code 1.143', what: 'Copilot harness is the default' },
        { x: 520, when: 'VS Code 1.146', what: 'Local harness deprecated' },
        { x: 900, when: 'Today', what: 'Switch sessions to Copilot', now: true },
        { x: 1300, when: 'February 2027', what: 'Local harness removed' }
      ],
      cards: [
        { label: 'LOCAL HARNESS · DEPRECATED', title: 'Chat Debug View', detail: 'Shows each hidden call before the main request, for Local-harness sessions only.', badge: 'Removed February 2027', z: 'orange' },
        { label: 'COPILOT HARNESS · DEFAULT', title: 'Agent Debug Logs', detail: 'Decisions, handoffs, and report-backs for every session. Everything in today’s demo.', badge: 'Default since VS Code 1.143', z: 'purple' }
      ],
      move: 'move to',
      tip: '💡 Quick check: on the Copilot harness, Chat Debug View lists only background calls such as modelList and contentExclusion.'
    }),

    S('part-2', 2, 'Why did the agent make the decisions it made?', { scene: 'opener',
      subtitle: 'Start with what the chat showed, then trace each decision in the record.',
      cards: [{ icon: '💬', title: 'Chat', blurb: 'What you saw' }, { icon: '🔀', title: 'Flow Chart', blurb: 'Who acted' }, { icon: '📜', title: 'Logs', blurb: 'Why it acted' }],
      terminal: { context: 'Session A · snarky commit', detail: 'agent-host-copilotcli:/47b30…' } }),
    S('chat-window', 2, 'One request came back as a question', {
      scene: 'terminal', pill: 'Session A · the chat window', termTitle: 'Chat · Session A',
      subtitle: 'I asked for a commit. The chat showed a stopped subagent, a choice, and then a commit.',
      transcript: [
        { type: 'user', text: 'let’s snarky commit walkthrough.md to main and push to remote' },
        { type: 'response', lines: [
          'Deploy · Commit walkthrough change · stopped without committing',
          'You’re on harness-microsoft-copilot-sdk, and the walkthrough is',
          'untracked amid extensive unrelated changes. How should I proceed?',
          '▸ Create a worktree from main and commit only this file'
        ] },
        { type: 'divider' },
        { type: 'outcome', mark: '✓', text: '669e99c pushed to main from a temporary worktree' }
      ]
    }),
    S('session-a-chart', 2, 'The Flow Chart shows who did each step', {
      scene: 'flow-chart', pill: 'Agent Flow Chart · Session A',
      subtitle: 'The parent delegated once, asked me once, and finished the job itself.',
      nodes: [
        { id: 'ask', kind: 'chat', title: 'snarky commit', detail: 'my request', z: 'accent', x: 0, y: 170, w: 200 },
        { id: 'parent', kind: 'agent', title: 'Parent agent', detail: 'MAI Code 2 Flash', z: 'purple', x: 250, y: 170, w: 220 },
        { id: 'deploy', kind: 'subagent', title: 'Deploy', detail: 'gpt-5.6-luna', z: 'local', x: 530, y: 30, sel: true },
        { id: 'dtools', kind: 'tool', title: 'view × 3 · git', detail: '4 tool calls', z: 'accent', x: 810, y: 30, w: 240 },
        { id: 'askuser', kind: 'tool', title: 'ask_user', detail: '119 s · my choice', z: 'orange', x: 530, y: 310 },
        { id: 'push', kind: 'tool', title: 'worktree + push', detail: '669e99c', z: 'green', x: 810, y: 310, w: 240 }
      ],
      edges: [['ask', 'parent'], ['parent', 'deploy'], ['deploy', 'dtools'], ['parent', 'askuser'], ['askuser', 'push']],
      inspect: { head: 'Deploy', lines: ['Model: gpt-5.6-luna', 'Source: agent definition', '4 tool calls · 33 s', 'Result: stopped, reported'] },
      hints: ['Recorded in Session A', 'In VS Code: select Deploy']
    }),
    S('agent-choice', 2, 'The parent matched my words to an agent’s description', {
      scene: 'source-compare', pill: 'decision 1 · which agent?',
      subtitle: 'Custom agent descriptions are in the parent’s context before I type. One of them matched.',
      excerpts: [
        { file: 'My request', location: 'Chat · Session A', text: 'snarky commit … and push' },
        { file: 'deploy.agent.md', location: 'description', text: '…writes a snarky commit, and pushes it.' }
      ],
      question: 'Which words connect the request to the agent?',
      result: 'subagent.started records Deploy with the description the parent chose from.'
    }),
    S('handoff-prompt', 2, 'The handoff carried rules I never typed', {
      scene: 'handoff-map', pill: 'decision 2 · what did the parent ask for?',
      subtitle: 'Expand the task call. Its prompt is the parent’s rewrite of my request.',
      parentHead: 'What I asked for',
      parent: ['Commit walkthrough.md', 'Write a snarky message', 'Push to main'],
      assignment: 'Stop on unrelated changes',
      sourcesPassed: 'Plus: pre-flight, never amend',
      childHead: 'Deploy’s own context',
      child: 'Deploy reads AGENTS.md and its own definition, then checks branch, status, and diff.',
      childNote: 'task call → prompt',
      result: 'Stopped · reported back'
    }),
    S('deploy-model', 2, 'The agent file chose the model', {
      scene: 'rows', pill: 'decision 3 · which model?',
      subtitle: 'The chat’s model picked the agent. The agent’s definition picked its own model.',
      labelW: 220,
      rows: [
        { label: 'Parent', detail: 'MAI Code 2 Flash · the chat’s selected model', z: 'remote' },
        { label: 'Subagent', detail: 'Deploy · .github/agents/deploy.agent.md', z: 'purple' },
        { label: 'Model', detail: 'gpt-5.6-luna', z: 'purple', tag: 'model: GPT-5.6 Luna' },
        { label: 'Why', detail: 'modelSelectionSource: agent_definition_default', z: 'green', tag: 'subagent.completed' },
        { label: 'Tools', detail: 'read, search, edit, execute', z: 'local', tag: 'tools: [...]' }
      ]
    }),
    S('deploy-stops', 2, 'Deploy checked the branch and stopped', {
      scene: 'logs-tree', pill: 'Logs · tree view · Session A', view: 'Tree',
      subtitle: 'Four tool calls, then a report to the parent. The report is the last thing Deploy said.',
      filters: [{ label: 'Model requests', z: 'purple' }, { label: 'Tool calls', z: 'accent', on: true }],
      tree: [
        { type: 'Subagent', z: 'purple', text: 'Deploy · gpt-5.6-luna', status: '33 s', sz: 'local' },
        { type: 'Tool call', z: 'accent', text: 'view × 3   AGENTS.md · deploy.agent.md · walkthrough.md', mono: true, indent: 1, status: '0.1 s', sz: 'local' },
        { type: 'Tool call', z: 'accent', text: 'powershell   git status · diff · branch', mono: true, indent: 1, status: '28.1 s', sz: 'orange', hl: true,
          expand: ['Branch: harness-microsoft-copilot-sdk', 'walkthrough.md untracked among unrelated changes'] },
        { type: 'Report', z: 'green', text: 'Stopped without committing or pushing.', indent: 1 }
      ]
    }),
    S('tool-timing', 2, 'The parent handed one decision to me', {
      scene: 'logs-tree', pill: 'decision 4 · who decides?', view: 'List',
      subtitle: 'Filter to tool calls. The longest one is ask_user: the run waited while I chose.',
      filters: [{ label: 'Tool calls', z: 'accent', on: true }],
      tree: [
        { type: 'Tool call', z: 'orange', text: 'ask_user · how should I proceed?', status: '119.4 s', sz: 'orange', hl: true,
          expand: ['Waiting on a person', 'Worktree from main, commit here, or stop'] },
        { type: 'Tool call', z: 'purple', text: 'task · Deploy subagent', status: '33.2 s', sz: 'local' },
        { type: 'Tool call', z: 'accent', text: 'powershell · Deploy’s git status', status: '28.1 s', sz: 'local' },
        { type: 'Tool call', z: 'accent', text: 'powershell · commit and push', status: '4.5 s', sz: 'local' }
      ]
    }),
    S('parent-finishes', 2, 'The parent finished the job in a clean worktree', {
      scene: 'four-phases', pill: 'decision 5 · who finishes?',
      subtitle: 'After my choice, the parent ran the git steps itself. Deploy had already reported.',
      stageLabel: 'Step', gateLabel: '✓ ok',
      stages: [
        { label: '1', name: 'Fetch main', icon: '🌐', description: 'Add a worktree from origin/main.' },
        { label: '2', name: 'Copy one file', icon: '📄', description: 'Only walkthrough.md moves in.' },
        { label: '3', name: 'Commit and push', icon: '📤', description: 'Snarky message, co-author trailer.', target: true },
        { label: '4', name: 'Verify, clean up', icon: '✅', description: 'ls-remote shows 669e99c; worktree removed.' }
      ]
    }),
    S('decision-trail', 2, 'Every decision left a receipt', {
      scene: 'recap', pill: 'what the chat showed → what the record shows',
      subtitle: 'The chat tells you what happened. The record tells you why.',
      lanes: [
        { q: 'Which agent?', z: 'purple', before: 'A Deploy card appeared.', after: 'Its description matched “snarky commit.”', where: 'subagent.started' },
        { q: 'Which model?', z: 'local', before: 'The chat never said.', after: 'gpt-5.6-luna, from the agent file.', where: 'subagent.completed' },
        { q: 'Why stop?', z: 'orange', before: 'Deploy stopped without committing.', after: 'The handoff said to stop on unrelated changes.', where: 'task prompt' },
        { q: 'Who finished?', z: 'green', before: 'A commit landed on main.', after: 'The parent, in a worktree, after I chose.', where: 'ask_user → git' }
      ],
      band: 'One sentence from me. Every decision behind it is in the record.'
    }),

    S('part-3', 3, 'Where do agents talk to each other?', { scene: 'opener',
      subtitle: 'Read each assignment going out and each report coming back.',
      cards: [{ icon: '📤', title: 'Assignment', blurb: 'Parent → seat' }, { icon: '📥', title: 'Report', blurb: 'Seat → parent' }, { icon: '✅', title: 'Re-check', blurb: 'Parent proves it' }],
      terminal: { context: 'Session B · /interrogate', detail: '6dec45ab…' } }),
    S('flow-chart-b', 3, 'Three seats, three model families', {
      scene: 'flow-chart', pill: 'Agent Flow Chart · Session B',
      subtitle: 'The parent started all three in the same second. Select one to read its assignment.',
      nodes: [
        { id: 'ask', kind: 'chat', title: '/interrogate', detail: 'Three claims', z: 'accent', x: 0, y: 170, w: 200 },
        { id: 'parent', kind: 'agent', title: 'Parent agent', detail: 'MAI Code 2 Flash', z: 'purple', x: 260, y: 170, w: 230 },
        { id: 'p1', kind: 'subagent', title: 'panel-1', detail: 'gpt-6.2-sol', z: 'local', x: 560, y: 28 },
        { id: 'p2', kind: 'subagent', title: 'panel-2', detail: 'claude-opus-5.5', z: 'local', x: 560, y: 170 },
        { id: 'p3', kind: 'subagent', title: 'panel-3', detail: 'gemini-4-hydrogen', z: 'local', x: 560, y: 312, sel: true },
        { id: 'glob', kind: 'tool', title: 'glob × 5', detail: 'started together', z: 'accent', x: 850, y: 312, w: 190 }
      ],
      edges: [['ask', 'parent'], ['parent', 'p1'], ['parent', 'p2'], ['parent', 'p3'], ['p3', 'glob']],
      inspect: { head: 'panel-3', lines: ['Assigned: demo-repro-audit', '17 tool calls', '146 s from start to stop'] },
      hints: ['Recorded in Session B', 'In VS Code: select a node']
    }),
    S('assignments', 3, 'Each seat got one claim to prove', {
      scene: 'seat-briefs', pill: 'task prompts · Session B',
      subtitle: 'The parent wrote three briefs with the same rules, and asked for every report in the same shape.',
      parent: { label: 'SESSION B', title: 'Parent agent', detail: 'writes 3 briefs' },
      seats: [
        { seat: 'panel-1', family: 'GPT', model: 'gpt-6.2-sol', claim: 'Prove a menu label or setting is out of date.', z: 'local' },
        { seat: 'panel-2', family: 'Claude', model: 'claude-opus-5.5', claim: 'Prove the flow chart omits an important handoff.', z: 'remote' },
        { seat: 'panel-3', family: 'Gemini', model: 'gemini-4-hydrogen', claim: 'Prove a live-demo cue cannot be reproduced.', z: 'amber' }
      ],
      report: { label: 'EVERY REPORT', fields: ['Title', 'Exact command', 'Result', 'Why it matters'], leave: 'Leave out style findings.' },
      rulesLabel: 'SAME RULES',
      rules: ['read-only', 'one file: slides.js', 'proof by command or file read']
    }),
    S('child-receives', 3, 'A seat starts with two messages', {
      scene: 'handoff-map', pill: 'inside panel-3 · Session B',
      subtitle: 'Its agent definition arrives as the system message. The parent’s prompt arrives as the user message.',
      parentHead: 'Parent conversation', parentZ: 'purple',
      parent: ['The /interrogate request', 'arena plan and todo list', 'Three seats to launch'],
      assignment: 'Break a live-demo cue',
      sourcesPassed: 'via the task call',
      childHead: 'panel-3 · Gemini starts with', childZ: 'amber',
      messages: [
        { kind: 'system.message · agent definition', text: 'Panel seat 3, a /poteto-mode delegate. Load poteto-mode first.' },
        { kind: 'user.message · parent’s brief', text: 'Break a live-demo cue. Read-only, slides.js only.' }
      ],
      result: 'Title · command · result · why'
    }),
    S('report-backs', 3, 'Reports come back as notifications', {
      scene: 'logs-tree', pill: 'Logs · Session B parent', view: 'List',
      subtitle: 'The task calls return at once. Each report arrives later, and the parent reads it.',
      filters: [{ label: 'Tool calls', z: 'accent', on: true }, { label: 'Model requests', z: 'purple' }],
      tree: [
        { type: 'Tool call', z: 'accent', text: '20:33:38   task × 3 → agent started in background', mono: true },
        { type: 'Response', z: 'purple', text: '20:33:43   “Waiting for the three adversaries to finish.”', mono: true },
        { type: 'Subagent', z: 'purple', text: '20:35:32 panel-2 · 20:35:52 panel-1 · 20:36:04 panel-3', mono: true, status: 'done', sz: 'green' },
        { type: 'Notification', z: 'orange', text: '20:36:04   agent_idle × 3', mono: true },
        { type: 'Tool call', z: 'accent', text: '20:36:04   read_agent × 3', mono: true, hl: true,
          expand: ['Each result is the seat’s final message', 'Read it here, exactly as the parent did'] }
      ],
      footnote: 'Event names from Session B’s record. The panel labels them in its own words.'
    }),
    S('subagent-tree', 3, 'Open one seat to read its side of the conversation', {
      scene: 'logs-tree', pill: 'Logs · tree view', view: 'Tree',
      subtitle: 'The flat list interleaves three agents. The tree gives each one its own lane.',
      filters: [{ label: 'Model requests', z: 'purple' }, { label: 'Tool calls', z: 'accent' }],
      tree: [
        { type: 'Subagent', z: 'purple', text: 'panel-1 · gpt-6.2-sol', status: '134 s', sz: 'local' },
        { type: 'Subagent', z: 'purple', text: 'panel-2 · claude-opus-5.5', status: '114 s', sz: 'local' },
        { type: 'Subagent', z: 'purple', text: 'panel-3 · gemini-4-hydrogen', status: '146 s', sz: 'local', hl: true },
        { type: 'Model request', z: 'purple', text: '20:33:44   gemini-4-hydrogen   79,224 input tokens', mono: true, indent: 1 },
        { type: 'Tool call', z: 'accent', text: '20:34:05   glob .vscode/**', mono: true, indent: 1, status: '69.0 s', sz: 'orange',
          expand: ['Four of five parallel globs took 67–70 s', 'The searches took the time, not the model.'] }
      ]
    }),
    S('reverify', 3, 'The parent re-ran every proof before reporting', {
      scene: 'verify', pill: 'Session B · checking the reports',
      subtitle: 'One seat guessed the VS Code install path. The parent caught it.',
      claim: { who: 'panel-1 · gpt-6.2-sol', text: '“gear menu → View Agent Logs” in the deck is out of date.' },
      evidence: [
        { view: 'Parent · 20:36:42', line: 'Get-Command code -All', note: 'The seat’s inferred path missed the real install.', status: 'Retry' },
        { view: 'Parent · 20:36:55', line: 'nls.messages.json · VS Code 1.148.0', note: 'Show and Open Agent Debug Logs exist. View Agent Logs does not.', status: 'Holds' }
      ],
      verdict: 'Verified after one correction. All three findings reached the final table.'
    }),
    S('cache-timeline', 3, 'Cache reuse fell at the synthesis turn', {
      scene: 'cache-timeline', pill: 'cache reuse · Session B parent agent',
      subtitle: 'Each bar is one parent model request. The first drop lands where the reports were merged.',
      low: 50, gapAfter: 11, gapLabel: '80 min idle',
      points: [
        { t: '20:32:25', pct: 7 }, { t: '20:32:31', pct: 91 }, { t: '20:33:18', pct: 90 }, { t: '20:33:26', pct: 97 },
        { t: '20:33:38', pct: 99 }, { t: '20:33:43', pct: 98 }, { t: '20:36:13', pct: 93 }, { t: '20:36:24', pct: 94 },
        { t: '20:36:42', pct: 98 }, { t: '20:36:49', pct: 99 }, { t: '20:36:55', pct: 99 }, { t: '20:37:08', pct: 7 },
        { t: '21:57:57', pct: 7 }, { t: '21:58:06', pct: 100 }, { t: '21:58:15', pct: 91 }, { t: '21:58:27', pct: 96 }, { t: '21:58:44', pct: 98 }
      ],
      marks: [
        { i: 0, side: 'right', z: 'local', label: 'First request', detail: 'Nothing earlier to reuse yet.' },
        { i: 11, side: 'left', label: '20:37:08 · final table', detail: 'Same turn, 99% → 7%. Open Cache Explorer here.' },
        { i: 12, side: 'right', label: 'After 80 idle minutes', detail: 'The log records a 30-minute cache lifetime.' }
      ]
    }),
    S('findings-fixed', 3, 'The findings rewrote this deck', {
      scene: 'source-compare', pill: 'what the adversaries found',
      subtitle: 'All three were real problems in the earlier version. Here is one, before and after.',
      excerpts: [
        { file: 'slides.js · before', location: 'Speaker cue', text: 'gear menu → View Agent Logs' },
        { file: 'slides.js · now', location: 'Speaker cue', text: 'Developer: Open Agent Debug Logs' }
      ],
      question: 'Does the cue match the installed build?',
      result: 'Now it does. The other fixes removed cues for missing files and redrew the chart.'
    }),

    S('part-4', 4, 'What can /troubleshoot tell me, and what do I still check?', { scene: 'opener',
      subtitle: 'Let it reconstruct the run, then check its claims with what we’ve just practiced.',
      cards: [{ icon: '🩺', title: 'Reconstruct', blurb: 'Timeline and chart' }, { icon: '🔍', title: 'Check', blurb: 'Claim → event' }, { icon: '🧾', title: 'Share', blurb: 'Only what’s needed' }],
      terminal: { context: 'Chat · /troubleshoot', detail: 'Session B, after the review' } }),
    S('troubleshoot-uses', 4, 'Reach for /troubleshoot when a run surprises you', {
      scene: 'troubleshoot-hub', pill: 'primary uses',
      subtitle: 'Start it from any of three places. It reads the session’s event log and answers in chat.',
      waysLabel: 'WAYS IN',
      ways: [
        { label: 'The same chat', detail: '/troubleshoot' },
        { label: 'Any recorded session', detail: '#session · Agents window' },
        { label: 'The Chat panel', detail: '✨ attach a session' }
      ],
      node: 'reads the event log',
      nodeNote: 'answers in chat',
      uses: [
        { icon: '⏱️', label: 'Slow request', question: 'Which tool or model call took the time?', z: 'local' },
        { icon: '🔧', label: 'Tool failure', question: 'Which call failed, was denied, or never returned?', z: 'amber' },
        { icon: '🧩', label: 'Customization', question: 'Did an instruction, skill, or agent load?', z: 'remote' },
        { icon: '🧭', label: 'Reconstruction', question: 'What happened, in order, across every agent?', z: 'github' }
      ]
    }),
    S('troubleshoot', 4, 'Ask for a timeline you can check', {
      scene: 'terminal', pill: 'Session B · the prompt we used', termTitle: 'Chat · /troubleshoot',
      subtitle: 'Ask for the chronology, a chart, and confirmation against Logs.',
      transcript: [
        { type: 'user', text: '/troubleshoot' },
        { type: 'response', lines: [
          'Summarize this session chronologically: skills loaded, subagents',
          'started, tool calls and durations, model changes, permissions, failures.',
          'Then produce a Mermaid flowchart and a compact ASCII fallback.',
          'Confirm the important claims against the Logs view.'
        ] },
        { type: 'divider' },
        { type: 'outcome', mark: '→', text: 'Read the answer as a set of claims.' }
      ]
    }),
    S('troubleshoot-output', 4, 'What it found in Session B', {
      scene: 'answer-audit', pill: '/troubleshoot · the recorded answer',
      subtitle: 'A chronology, a flowchart, and counts. Most of it holds up; two items deserve a second look.',
      window: 'Chat · /troubleshoot answer',
      holdsLabel: 'HOLDS UP',
      holds: [
        { label: 'Chronology', detail: 'Source reads, interrogate and arena, three seats, reports by 20:36' },
        { label: 'Models', detail: 'MAI Code 2 Flash parent; GPT, Claude, and Gemini seats' },
        { label: 'Failures', detail: 'No failed tools · 28 permission requests, 28 completions' }
      ],
      checkLabel: 'WORTH A SECOND LOOK',
      checks: [
        { label: 'TOOL COUNTS', value: '62 → 61', caption: 'starts → completions', question: 'Which start has no completion?' },
        { label: 'FLOWCHART', value: 'arena → 3', caption: 'seats launched', question: 'Who made the task calls?' }
      ]
    }),
    S('troubleshoot-verify', 4, 'Check its claims with what you now know', {
      scene: 'verify', pill: 'Session B · checking the reconstruction',
      subtitle: 'Use the handoff events from Part 3 and the finished log.',
      claim: { who: '/troubleshoot', text: 'arena started the three subagents. 62 tool starts, 61 completions.' },
      evidence: [
        { view: 'Logs · parent', line: '20:33:18 skill arena · 20:33:38 task × 3', note: 'arena shaped the plan. The parent’s task calls launched the seats.', status: 'Adjust' },
        { view: 'Logs · finished run', line: '62 tool starts · 62 completions', note: 'One call was still running when it counted.', status: 'Explained' }
      ],
      verdict: 'Use the reconstruction as a map. Confirm each edge and count in the record before you repeat it.'
    }),
    S('share', 4, 'Keep the record, and share what the question needs', {
      scene: 'share-path', pill: 'capture · export · team telemetry',
      subtitle: 'Capture before the run, review the export before it leaves your machine, and let a teammate open the same view.',
      machine: 'YOUR MACHINE',
      steps: [
        { label: '1 · CAPTURE', title: 'Turn it on first', lines: ['chat.agentHost.', 'agentDebugLog.enabled', 'before the run you keep'], mono: true, z: 'local' },
        { label: '2 · EXPORT', title: 'OpenTelemetry JSON', lines: ['Use Export in the', 'Agent Debug Logs panel,', 'and read it first.'], z: 'purple' },
        { label: '3 · IMPORT', title: 'A teammate’s panel', lines: ['They open the same Summary,', 'Logs, and Flow Chart that', 'you read today.'], z: 'remote' }
      ],
      gate: 'review first',
      travelLabel: 'Travels with it:',
      travels: ['prompts', 'file paths', 'code', 'tool output'],
      collector: { label: 'TEAM DECISION · COLLECTOR', text: 'For patterns across many runs, agree on', chips: ['destination', 'access', 'retention'] }
    }),
    S('before-after', 0, 'Leave a note the next reviewer can check', {
      scene: 'terminal', pill: 'take the method with you', termTitle: 'Hand-off note · one claim',
      subtitle: 'A short note can be enough when it points to the right evidence.',
      transcript: [
        { type: 'response', lines: [
          'Claim: What did the agent or review report?',
          'Evidence: Which event or source lets a teammate check it?',
          'Open question: What do we still need to verify?'
        ] },
        { type: 'divider' },
        { type: 'outcome', mark: '→', text: 'Share only the detail the reviewer needs and is authorized to see.' }
      ]
    }),
    S('today', 0, 'Try this on your next multi-agent run', { scene: 'today',
      horizons: [
        { icon: '⚡', label: 'Today', z: 'green', items: ['Open Agent Debug Logs on a recent run', 'Find one subagent and its model', 'Read one task prompt'] },
        { icon: '🗓️', label: 'This week', z: 'local', items: ['Try /interrogate on a small change', 'Read each report before acting on it', 'Check one /troubleshoot claim in Logs'] },
        { icon: '🔐', label: 'With your team', z: 'purple', items: ['Agree on log access and retention', 'Review before exporting a session', 'Decide which agents may run git'] }
      ], takeaway: 'Read the decision, the handoff, and the report before you trust the result.' }),
    S('references', 0, 'References', { scene: 'references', groups: [
      { icon: '🔍', title: 'Inspect a run', z: 'local', items: [
        { ...SRC.debug, description: 'Agent Debug Logs, capture, export, and privacy.' },
        { ...SRC.trouble, description: 'Troubleshooting and /troubleshoot.' },
        { ...SRC.cache, description: 'Compare consecutive model requests.' }
      ] },
      { icon: '🧩', title: 'Agents and delegation', z: 'purple', items: [
        { ...SRC.sub, description: 'Delegation and subagent context.' },
        { ...SRC.custom, description: 'Custom agents, models, and tools.' },
        { ...SRC.pstack, description: 'The plugin used in this talk.' }
      ] },
      { icon: '📈', title: 'Operate safely', z: 'green', items: [
        { ...SRC.monitor, description: 'OpenTelemetry settings and signals.' },
        { ...SRC.mcp, description: 'MCP server troubleshooting.' },
        { ...SRC.context, description: 'Context windows and compaction.' }
      ] }
    ] }),
    S('thanks', 0, 'Which agent run will you read first?', { scene: 'thanks', chrome: false,
      visual: 'run-inspector',
      subtitle: 'Before you trust a multi-agent workflow, read its decisions, handoffs, and reports.',
      cards: [{ value: 'Why', detail: 'Flow Chart, task prompt, model source' }, { value: 'Where', detail: 'Assignments, notifications, read_agent' }, { value: 'Check', detail: '/troubleshoot, then the record' }],
      prompt: 'Questions and discussion' })
  ];

  const NOTES = {
    title: { seconds: 30, sources: [SRC.debug], notes: [
      '"Multi-agent workflows are fun to watch and fast to run. Today we’ll learn to read one, so the result is something we can trust.',
      'Before presenting, complete the prep steps in the live walkthrough. Confirm that Sessions A and B appear in the panel’s session list.'
    ] },
    'core-question': { seconds: 75, sources: [SRC.debug], notes: [
      '"Here’s the situation. You type one command, and several agents on several models go to work. The chat shows you the outcome. It doesn’t show you why the agents chose what they chose, what they told each other, or whether the final report matches what they did.',
      '"Agent Debug Logs keeps all of that. We’ll use two runs I recorded earlier, a commit and an adversarial review, plus one we’ll start live. The agent names, models, and timings on the slides come from those recordings.',
      '→ Four questions, one panel.'
    ] },
    contents: { seconds: 45, notes: [
      '"First, a quick look at pstack and what one command sets in motion. Then three questions: why did the agent decide that, what did the agents say to each other, and which parts of /troubleshoot’s story hold up.',
      '→ Let’s meet pstack.'
    ] },
    'part-1': { seconds: 30, sources: [SRC.pstack], notes: [
      '"pstack is the most fun way I know to watch several agents work one problem. That’s exactly why it’s worth learning to read.'
    ] },
    pstack: { seconds: 105, sources: [SRC.pstack], notes: [
      '"pstack started as Lauren Tan’s personal agent stack; poteto is her handle. Michael Denyer ported it to more tools, and Tsuyoshi Ushio rebuilt it for GitHub Copilot as pstack-ghcp.',
      '"Here’s why people like it. You give it a goal, and /poteto-mode picks the workflow: reproduce a bug, plan a feature, review a branch. It proves the work, so you get the failing and passing output along with the fix. And its role agents pin their own models, so one problem gets several model families.',
      '"The number on the left is from the project’s own evaluation: Copilot picked the expected workflow in 34 of 36 runs with the plugin, and 6 of 36 without one.',
      '"One command gets you a rigorous process. Before you lean on it, you’ll want to see what that process actually does.',
      '→ Let’s start one.'
    ], know: [
      'Evaluation figures come from the pstack-ghcp README and its eval report; they are the project’s own measurements, not an independent benchmark.',
      'The same eval reports 0.73x the input tokens and 0.77x the tool calls of pstack-claude across six tasks, with credits about equal (0.98x).',
      'The plugin has no server and no telemetry; content the agent reads still goes to your model provider.'
    ], cue: ['Show the repository page or the installed plugin in the Agent Customizations view. Keep it brief.'] },
    'live-interrogate': { seconds: 180, sources: [SRC.pstack, SRC.sub], notes: [
      '"/interrogate assigns adversaries to break a change or a design. A finding counts only when the adversary proves it with a command or a file read. I’m giving it three claims about this very talk.',
      '"The parent reads the request, picks a plan, and starts three seats, each on a different model family. You’ll see tool calls and approvals stream by in the chat.',
      '"The debug record for a live run takes a little while to show up, so we’ll read a recorded run of the same request in a minute.',
      '→ While it works, here’s what else is in the box.'
    ], cue: [
      'Paste the review prompt from step 1 of the live walkthrough. Approve read-only tool calls as they appear.',
      'Let it run. Return to the deck while the seats work.'
    ], know: ['The live run decides its own branches and findings. Sessions A and B are the evidence for every deep dive; the live run is the hook.'] },
    'pstack-skills': { seconds: 120, sources: [SRC.pstack], notes: [
      '"A few skills people try first. /interrogate is the one running now. /arena has several candidates attempt the same task, then grafts the best parts into one result. /blast-radius looks beyond the diff for what a change could break, and proves it.',
      '"/unslop cleans AI patterns out of prose. And the panel agents, panel-1, 2, and 3, are three seats that /interrogate and /arena launch. Each defaults to a different model family, so a review gets genuinely different perspectives. You’ll see those names in the Flow Chart later.',
      '"poteto-mode is the router underneath: it picks the right workflow for a task. That makes the behavior powerful, and a little opaque. So let’s open the record.',
      '→ Switch to Agent Debug Logs.'
    ], cue: ['Glance back at the live chat to show it’s still working.'] },
    'panel-tour': { seconds: 90, sources: [SRC.debug], notes: [
      '"This is Agent Debug Logs as a map. Sessions on the left, Summary across the top, then Logs with filters, the Agent Flow Chart, and Cache Explorer. The sparkle and Export handle sharing.',
      '"The live run is at the top of the session list. Below it are Session A, the commit, and Session B, the same interrogate request recorded earlier.',
      '→ One quick aside about the other debug view.'
    ], cue: ['Open <b>Developer: Open Agent Debug Logs</b>. Point to the session list and the breadcrumb. Select Session A.'] },
    'chat-debug-aside': { seconds: 45, sources: [SRC.harness, SRC.harnessBlog, SRC.debug], notes: [
      '"You may know Chat Debug View. It shows Local-harness sessions, and the Local harness is on its way out: VS Code 1.146 deprecated it, and it’s removed in February 2027.',
      '"The Copilot harness has been the default for new sessions since 1.143, and Agent Debug Logs is where its record lives. If Chat Debug View shows only modelList and contentExclusion, you’re already on the Copilot harness.',
      '"If you still have Local sessions, start a new session and pick Copilot under Session Target.',
      '→ Now, Session A.'
    ], know: [
      'Dates come from the GitHub changelog of 2026-11-16 and the VS Code blog of 2026-11-18. The enterprise setting vscode.temporaryDefaultToLocalHarness is removed with the Local harness, so keeping it configured does not extend the Local harness.',
      'The Local-harness call list comes from a rehearsal run in the presenter’s build.'
    ] },
    'part-2': { seconds: 30, sources: [SRC.sub], notes: [
      '"One sentence from me turned into a subagent, a model switch, a question, and a commit. Let’s find out why each of those happened.'
    ] },
    'chat-window': { seconds: 120, sources: [SRC.sub], notes: [
      '"I asked for a snarky commit of the walkthrough, pushed to main. Here’s what came back in the chat.',
      '"A Deploy subagent ran and stopped without committing. Then the chat asked me a question: I was on a feature branch, the file was untracked, and there were lots of unrelated changes. Did I want a worktree from main, a commit on this branch, or to stop?',
      '"I picked the worktree. A minute later the commit was on main. That’s the whole story the chat tells. Let’s see the one the record tells.',
      '→ Open the Flow Chart.'
    ], cue: ['Switch to the Session A chat and scroll through it: the Deploy card, the question, the commit.'] },
    'session-a-chart': { seconds: 120, sources: [SRC.debug, SRC.sub], notes: [
      '"The parent on MAI Code 2 Flash has two branches. One goes to Deploy, which ran on a different model and made four tool calls. The other goes to ask_user, which is where I made my choice, and then to the worktree and push.',
      '"Deploy never touched git history. The parent did the commit after I answered.',
      '→ Let’s take those decisions one at a time, starting with why Deploy.'
    ], cue: ['In Session A, open Summary → <b>Agent Flow Chart</b>. Select the Deploy node.'] },
    'agent-choice': { seconds: 120, sources: [SRC.custom, SRC.sub], notes: [
      '"I never named the Deploy agent. The parent found it. Custom agent descriptions are part of the parent’s context from the first request, and Deploy’s description says it writes a snarky commit and pushes it.',
      '"The subagent.started event records which agent was picked, along with that exact description. When the wrong agent runs, this is the line to read: what did its description promise?',
      '→ Next: what did the parent tell Deploy?'
    ], cue: ['Expand the Deploy subagent start in Logs. Then open <code>.github/agents/deploy.agent.md</code> and point to the description.'] },
    'handoff-prompt': { seconds: 120, sources: [SRC.sub], notes: [
      '"Expand the task call and read the prompt. My request was one sentence. The parent turned it into a full assignment: pre-flight the branch, status, and diff, never amend, follow AGENTS.md and the Deploy instructions.',
      '"And one rule I never typed: if the repo has unrelated changes, stop and report. That rule is the reason Deploy stopped. The safety came from the parent’s rewrite.',
      '→ Deploy also ran on a different model. Here’s why.'
    ], cue: ['In Session A Logs, expand the task tool call and scroll its prompt. Read the stop-and-report line aloud.'] },
    'deploy-model': { seconds: 90, sources: [SRC.custom, SRC.sub], notes: [
      '"The chat ran on MAI Code 2 Flash. Deploy ran on GPT-5.6 Luna, because its agent file names that model. The completion event even says why: modelSelectionSource, agent definition default.',
      '"The tools came from the same file. So the parent picked the agent, and the agent file picked the model and the tools.',
      '→ What did Deploy actually do?'
    ], cue: ['Show the model and tools lines in <code>deploy.agent.md</code>, then the subagent completion event.'] },
    'deploy-stops': { seconds: 90, sources: [SRC.debug], notes: [
      '"Switch Logs to the tree and expand Deploy. It read AGENTS.md, its own agent file, and the walkthrough. Then one PowerShell call checked branch, status, and diff. That call took 28 seconds, because the diff was large.',
      '"It found the feature branch and the untracked file, and reported back: stopped without committing or pushing. That report is all the parent received.',
      '→ The parent then asked me.'
    ], cue: ['In Session A, switch Logs to Tree, expand Deploy, and expand the PowerShell call.'] },
    'tool-timing': { seconds: 75, sources: [SRC.debug], notes: [
      '"Filter to tool calls and sort by duration in your head. The longest is ask_user, at nearly two minutes. That was me, deciding.',
      '"The parent could have committed on the current branch. It asked instead, with three options. When a run feels slow, check whether it was waiting on a person.',
      '→ After I answered, who did the work?'
    ], cue: ['Turn on the Tool calls filter, switch to List, and expand ask_user to show the options.'] },
    'parent-finishes': { seconds: 90, sources: [SRC.debug], notes: [
      '"The parent did it, not Deploy. It fetched main, added a temporary worktree, copied in only the walkthrough, committed with a snarky message and the co-author trailer, and pushed.',
      '"Then it verified the remote had the commit and removed the worktree. My feature branch was never touched.',
      '→ Let’s put the receipts side by side.'
    ], cue: ['Expand the last three PowerShell calls in Session A. Point to <code>git worktree add</code> and the push.'] },
    'decision-trail': { seconds: 75, sources: [SRC.debug], notes: [
      '"The chat showed a Deploy card, a stop, a question, and a commit. The record shows why: a description that matched, a model from the agent file, a stop rule from the handoff, and a parent that finished after I chose.',
      '"That’s the method: start with what you saw, then find the event that explains it.',
      '→ Session A had one subagent. Session B has three, talking back.'
    ] },
    'part-3': { seconds: 30, sources: [SRC.sub], notes: [
      '"Now we know how to follow one decision. Session B has three seats working at once. Where do they talk to each other?'
    ] },
    'flow-chart-b': { seconds: 105, sources: [SRC.debug, SRC.sub], notes: [
      '"This is Session B, the same interrogate request you saw me start. The parent started three seats in the same second: GPT, Claude, and Gemini.',
      '"I’ve selected panel-3. Its assignment was to prove that a demo cue can’t be reproduced. It made 17 tool calls in about two and a half minutes.',
      '→ What exactly did each seat get?'
    ], cue: ['Select Session B, open the Agent Flow Chart, and select panel-3. If the live run has fanned out by now, show its chart too.'] },
    'assignments': { seconds: 105, sources: [SRC.sub], notes: [
      '"Each task call carries a prompt, and these are the three. One claim per seat. Each one is read-only, scoped to one file, and asked for a title, the exact command, the result, and why.',
      '"Notice the last rule: no style findings, and leave out anything you can’t prove. The parent wrote the contract for the report before the seat started.',
      '→ What does a seat see when it starts?'
    ], cue: ['In Session B Logs, expand the three task calls and read each intent line.'] },
    'child-receives': { seconds: 90, sources: [SRC.sub], notes: [
      '"Open panel-3’s first events. It starts with two messages. The system message is its agent definition: panel seat 3, a delegate of a poteto-mode run. The user message is the parent’s assignment.',
      '"That’s everything it knows. None of our earlier conversation comes along. Then it loads poteto-mode on its own, because its definition tells it to.',
      '→ Now the return trip.'
    ], cue: ['In the panel-3 lane, expand the first system and user messages.'] },
    'report-backs': { seconds: 105, sources: [SRC.sub, SRC.debug], notes: [
      '"The three task calls returned immediately: agent started in background. The parent said it was waiting.',
      '"The seats finished at 20:35:32, 20:35:52, and 20:36:04. The parent heard about all three at 20:36:04 as idle notifications, and called read_agent for each.',
      '"That read_agent result is the report. It’s the seat’s final message, and you can read it exactly as the parent did.',
      '→ Let’s look at one seat’s side of the conversation.'
    ], cue: ['In the parent lane, find the notifications and expand one read_agent call. Point to the finding, command, and result.'] },
    'subagent-tree': { seconds: 90, sources: [SRC.debug], notes: [
      '"Switch to the tree and each seat gets its own lane. Open panel-3: its first model request carried about 79,000 input tokens, then five glob searches started together, and four took around 68 seconds each.',
      '"That’s the seat’s side of the story, which you can compare with its report.',
      '→ Did the parent take the reports at face value?'
    ], cue: ['In Session B Logs, toggle List and Tree. Expand panel-3 and the <code>.vscode/**</code> glob.'] },
    reverify: { seconds: 120, sources: [SRC.debug], notes: [
      '"It didn’t. The parent said it would rerun the strongest proof commands and drop anything without a reproducible result.',
      '"panel-1 claimed the deck’s gear-menu label was stale, but it had guessed the VS Code install path. The parent noticed, located the real install, and read the localization file itself. The finding held: Show and Open Agent Debug Logs exist; View Agent Logs doesn’t.',
      '"Only then did it build the final table. Dropped: none.',
      '→ That synthesis turn shows up somewhere else too.'
    ], cue: ['In the parent lane, expand the PowerShell calls at 20:36:42 and 20:36:55.'] },
    'cache-timeline': { seconds: 75, sources: [SRC.cache], notes: [
      '"Each bar is one parent request, with the share of input read from cache. Reuse sits in the 90s, then drops to 7% at 20:37:08, the turn that wrote the final table.',
      '"If cost or latency surprises you, open Cache Explorer at that turn and look for the first component that changed. The later drop has a simpler explanation: I stepped away for 80 minutes, and the cache lasts 30.',
      '→ And the findings themselves?'
    ], cue: ['Optional: open Summary → <b>Cache Explorer</b> and select 20:37:08.'], know: ['The event log does not name the cause of the 20:37:08 drop. Cache Explorer shows the divergence for this model when cache data is available.'] },
    'findings-fixed': { seconds: 75, sources: [SRC.debug], notes: [
      '"All three findings were real problems in an earlier version of this deck. The speaker cue said gear menu, View Agent Logs. Today it says Developer: Open Agent Debug Logs.',
      '"The other two removed cues for files this repo never had and redrew the flow chart. The adversaries improved the talk you’re watching.',
      '→ Last question: what can /troubleshoot add?'
    ] },
    'part-4': { seconds: 30, sources: [SRC.trouble], notes: [
      '"Reading the record by hand works. /troubleshoot reads it for you. Let’s see what it says, and check it.'
    ] },
    'troubleshoot-uses': { seconds: 90, sources: [SRC.trouble, SRC.debug], notes: [
      '"Use /troubleshoot when a run surprises you: a slow request, a tool that failed or was denied, a customization that didn’t load, or a run you want reconstructed in order.',
      '"Ask it in the same chat, point it at any recorded session with #session from the Agents window, or use the sparkle in the panel to attach a session.',
      '→ Here’s the prompt I used after the interrogate run.'
    ] },
    troubleshoot: { seconds: 75, sources: [SRC.trouble], notes: [
      '"I asked for a chronology, a Mermaid flowchart with an ASCII fallback, and confirmation against the Logs view.',
      '"Asking for something you can check keeps the answer honest.',
      '→ Here’s what it said.'
    ], cue: ['In Session B, scroll to the /troubleshoot response. If the live run has finished, you can run the same prompt there.'], know: ['VS Code documents a built-in /troubleshoot, and pstack also ships one. Confirm during rehearsal which one your command resolves to.'] },
    'troubleshoot-output': { seconds: 90, sources: [SRC.trouble], notes: [
      '"It got a lot right: the chronology, the skills, the models, no failed tools, and 28 permission requests matched by 28 completions.',
      '"Two things deserve a second look. It counted 62 tool starts and 61 completions. And its flowchart draws arena as the thing that started the three subagents.',
      '→ We know how to check both.'
    ], cue: ['Show the Mermaid chart in the recorded answer.'] },
    'troubleshoot-verify': { seconds: 120, sources: [SRC.debug, SRC.trouble], notes: [
      '"From Part 3, we know where launches live. The parent loaded the arena skill at 20:33:18, and its own task calls started the seats at 20:33:38. Arena shaped the plan; the parent did the launching. The chart is a fair summary with one edge to adjust.',
      '"For the counts, the finished log has 62 starts and 62 completions. One call was still running when /troubleshoot counted.',
      '"So the reconstruction is a good map. Confirm the edges and numbers you plan to repeat.',
      '→ One last practical step: sharing.'
    ], cue: ['In Session B Logs, show the arena skill event and the three task calls side by side.'] },
    share: { seconds: 90, sources: [SRC.debug, SRC.monitor], notes: [
      '"Turn capture on before the run you want to keep. Past sessions stay in the panel, like the two we used today.',
      '"When a teammate needs a run, export it as OpenTelemetry JSON and they import it into their own panel. Prompts, paths, code, and tool output travel with it, so review it first.',
      '"For patterns across many runs, a collector is a team decision about destination, access, and retention.',
      '→ Let’s wrap up.'
    ], cue: ['Show the setting and the Export and Import controls. Leave export and collection off during the talk.'] },
    'before-after': { seconds: 45, notes: [
      '"Write down the claim, the event or source that supports it, and what you still don’t know. That gives a teammate a place to start.'
    ] },
    today: { seconds: 45, sources: [SRC.debug], notes: [
      '"Today, open Agent Debug Logs on a run you already have, find a subagent and its model, and read one task prompt.',
      '"This week, try /interrogate on a small change and read every report before you act. With your team, agree on log sharing and on which agents may run git.',
      '→ References are in the notes.'
    ] },
    references: { seconds: 15, notes: ['"The notes link to the first-party docs and to the pstack-ghcp repository.'] },
    thanks: { seconds: 15, notes: ['"Before you trust a multi-agent workflow, read its decisions, its handoffs, and its reports. Let’s take questions.'] }
  };
  slides.forEach((s) => Object.assign(s, NOTES[s.id]));
  window.DECK = { meta: {
    slug: 'copilot-chat-internals', title: 'Copilot Chat Internals', short: 'Chat Internals', category: 'tech-talks',
    source: 'tech-talks/copilot-chat-internals/README.md',
    question: 'Before I trust a multi-agent workflow, how do I check its work?',
    thesis: 'Agent Debug Logs records every decision, handoff, and report in a multi-agent run. Read them there, and check /troubleshoot’s reconstruction against the record, before you trust the result.'
  }, slides };
})();
