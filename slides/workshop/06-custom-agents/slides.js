window.DECK = (() => {
  const S = (id, part, title, more = {}) => ({
    id,
    part,
    title,
    section: part ? `Part ${part}` : 'Frame',
    ...more,
  });

  const slides = [
    S('title', 0, 'Module 6: Custom Agents', {
      scene: 'ws-title',
      kind: 'frame',
      subtitle: 'THE FINALE — orchestrate every layer into specialist presets',
      quote: {
        text: 'I have instructions, prompts, skills, and MCP servers — now I need workflow presets that switch roles cleanly without rebuilding context.',
        who: 'Sarah',
      },
      facts: [['77 min', 'hands-on target'], ['6 exercises', 'review, implement, spec, squad, finale']],
      seconds: 30,
      notes: [
        '"Welcome to Module 6 — the finale. Every customization you built from Module 1 through Module 5 now comes together inside custom .agent.md personas."',
        'Point to the journey rail: M0–M5 are done; M6 is the capstone.',
        '→ Surface the team’s assumptions about custom agents.',
      ],
    }),
    S('team-before', 0, 'The team, before', {
      scene: 'ws-team',
      mode: 'before',
      people: [
        { name: 'Jessica', archetype: 'Eager junior', line: 'Is a custom agent just a longer prompt file with a cooler icon?' },
        { name: 'David', archetype: 'Seasoned architect', line: 'If one agent can edit everything, how do we keep a review agent from rewriting code during review?' },
        { name: 'Sarah', archetype: 'Skeptical senior', line: 'Every time I switch from coding to reviewing, I rebuild my tool list and prompt context from scratch.' },
        { name: 'Elena', archetype: 'Quality champion', line: 'Can an implementation agent hand off directly to my review workflow without anyone forgetting?' },
        { name: 'Marcus', archetype: 'DevOps developer', line: 'Are custom agents strictly solo, or can we explore persistent multi-agent teams too?' },
        { name: 'Rafael', archetype: 'Product visionary', line: 'After five modules of show work, can we have one Show-Expert entry point that knows it all?' },
      ],
      seconds: 120,
      notes: [
        '"Every one of these six questions maps to an exercise in Module 6: tool boundaries, handoffs, spec sharpening, Squad teams, and the Show-Expert finale."',
        '→ See why context-switching is the final bottleneck.',
      ],
    }),
    S('story', 1, 'Great tools still stall when switching roles is manual', {
      scene: 'ws-story',
      kind: 'concept',
      quote: {
        text: 'Each workflow needs different tools and rules. Manually reconfiguring Copilot on every context switch wastes focus.',
        who: 'Sarah',
      },
      people: [
        { name: 'Elena', role: 'Quality champion', line: 'Wants read-only review that bundles her prompt, skill, and DB MCP without edit risk.', gap: 'Needs @character-review' },
        { name: 'Sarah', role: 'Senior developer', line: 'Wants systematic Feature Spec implementation that hands off directly to review.', gap: 'Needs @implement + handoff' },
        { name: 'David', role: 'Staff engineer', line: 'Knows an implementation agent is only as good as the Feature Spec it reads.', gap: 'Needs spec audit first' },
      ],
      bridge: 'Bundle instructions, skills, MCP servers, tool limits, and handoffs into switchable .agent.md presets.',
      seconds: 120,
      notes: [
        '"The payoff in Module 6 is boundaries: review agents stay read-only, implementation agents can edit, and handoff buttons make transitions explicit."',
        '→ Pause for Module 6’s mindful moment.',
      ],
    }),
    S('mindful-presets', 1, 'From tool collections to role presets', {
      subtitle: 'Custom agents enforce role-appropriate tools, models, and handoffs automatically.',
      scene: 'ws-mindful',
      kind: 'mindful',
      from: {
        label: 'Traditional thinking',
        text: 'Memorize which tools to enable and reset Copilot before every task.',
      },
      to: {
        label: 'AI-native thinking',
        text: 'Create .agent.md role presets that bind tools, instructions, and handoffs in one click.',
      },
      columns: ['Control', 'What it enforces', 'Example'],
      rows: [
        ['tools', 'Exact tool allow-list', 'Read-only search/usages vs edit/create'],
        ['handoffs', 'Guided next-role button', '@implement → @character-review'],
        ['agents / invoke', 'Subagent & model guardrails', 'user-invokable, agents.allow, fallback'],
      ],
      callout: 'Boundaries make autonomy safe: read-only reviewers cannot edit; implementers hand off to reviewers.',
      seconds: 150,
      notes: [
        '"Point to the three rows: tool allow-lists, handoff buttons, and VS Code 1.109 invocation controls."',
        '→ See how custom agents sit at the top of the customization hierarchy.',
      ],
    }),
    S('orchestration-stack', 1, 'Custom agents orchestrate every layer from Modules 1–5', {
      scene: 'orchestration-stack',
      kind: 'concept',
      subtitle: 'Priority flows from the active agent down through skills, prompts, path rules, and repo baseline.',
      callout: 'Agent instructions override lower layers when a role needs stricter focus or read-only rules.',
      seconds: 120,
      notes: [
        '"Walk top to bottom: Agent > Skills > Prompts > Path Instructions > Repo Instructions, with MCP and built-in workspace search supplying live runtime context."',
        '→ Inspect the exact anatomy of a .agent.md file.',
      ],
    }),
    S('agent-anatomy', 1, 'Anatomy of a .agent.md preset', {
      scene: 'agent-anatomy',
      kind: 'concept',
      subtitle: 'Frontmatter sets tools, model fallback, and handoffs; the Markdown body defines role behavior.',
      callout: 'Store team agents in .github/agents/*.agent.md and personal agents in ~/.copilot/agents/.',
      seconds: 120,
      notes: [
        '"Show the three frontmatter superpowers: tool allow-lists, model fallback chains, and handoff buttons with optional pre-filled prompts."',
        '→ Start with Exercise 6.1: reverse-engineer Microsoft’s built-in @plan agent before writing your own.',
      ],
    }),
    S('ex-6-1-explain', 2, 'Study a production agent before building your own', {
      scene: 'reverse-plan-agent',
      kind: 'example',
      ex: '6.1',
      subtitle: 'Inspect plan.agent.md.example to see how role enforcement, read-only tools, and stopping rules work.',
      seconds: 75,
      notes: [
        '"Exercise 6.1 reverse-engineers the default Plan agent so you see real patterns for stopping rules, tool restrictions, and handoff buttons."',
        '→ Release Exercise 6.1 now.',
      ],
    }),
    S('ex-6-1', 2, 'Exercise 6.1 · Understand the Default Plan Agent', {
      exercise: { id: '6.1', minutes: 10, file: 'workshop/06-custom-agents/exercise-6.1.md', lead: 'All', support: ['All'] },
      scene: 'ws-exercise',
      kind: 'work',
      goal: 'Analyze plan.agent.md.example to identify frontmatter, tool boundaries, workflow steps, and stopping rules.',
      steps: [
        'Open workshop/06-custom-agents/plan.agent.md.example.',
        'Identify its frontmatter fields, read-only tools list, and handoff configuration.',
        'Note the explicit stopping rules that keep @plan from editing files.',
      ],
      prompt: 'Analyze #plan.agent.md.example and list its tool boundaries, stopping rules, workflow phases, and handoff triggers.',
      artifacts: ['Notes on production agent patterns ready for Exercises 6.2–6.6'],
      done: [
        'Identified frontmatter fields (name, description, tools, handoffs)',
        'Spotted how read-only tool selection enforces the planning boundary',
        'Noted stopping rules that prevent premature code edits',
      ],
      seconds: 60,
      notes: [
        'Release the room for ten minutes. Have learners call out the single strongest guardrail they noticed.',
      ],
    }),
    S('ex-6-1-check', 2, 'Check what makes @plan stay in its lane', {
      subtitle: 'Role discipline comes from both the tools allow-list and explicit stopping rules.',
      scene: 'ws-check',
      kind: 'check',
      ex: '6.1',
      where: 'plan.agent.md.example',
      ask: 'Name one frontmatter control and one body instruction that keep @plan from modifying workspace files.',
      expect: [
        'Tools list omits file-editing tools',
        'Body explicitly states research-and-plan-only boundaries and handoff behavior',
      ],
      recover: [
        'Re-read the YAML frontmatter and top instruction block of plan.agent.md.example',
      ],
      refs: ['workshop/06-custom-agents/plan.agent.md.example'],
      seconds: 60,
      notes: [
        '"Now apply that exact read-only pattern to build Elena’s @character-review agent in Exercise 6.2."',
      ],
    }),
    S('ex-6-2-explain', 2, 'Bundle review prompt, skill, and DB MCP into one read-only role', {
      scene: 'review-agent-card',
      kind: 'example',
      ex: '6.2',
      subtitle: '@character-review inspects code and live data without ever modifying a file.',
      seconds: 75,
      notes: [
        '"Exercise 6.2 turns five minutes of manual review setup into one dropdown click: @character-review."',
        '→ Release Exercise 6.2 now.',
      ],
    }),
    S('ex-6-2', 2, 'Exercise 6.2 · Create Character Review Agent', {
      exercise: { id: '6.2', minutes: 12, file: 'workshop/06-custom-agents/exercise-6.2.md', lead: 'Elena', support: ['Sarah'] },
      scene: 'ws-exercise',
      kind: 'work',
      goal: 'Create .github/agents/character-review.agent.md with read-only tools, skill awareness, and MCP escalation.',
      steps: [
        'Create .github/agents/character-review.agent.md with read-only tools (no edit/create tools).',
        'Reference the Module 4.2 test workflow skill and Module 5.2 fanhub-db MCP duplicate check.',
        'Select @character-review in Chat and run a review on a character-detail change.',
      ],
      prompt: 'Create .github/agents/character-review.agent.md as a read-only reviewer bundling character-change-test-workflow and fanhub-db MCP duplicate checks, with a handoff back to @implement.',
      artifacts: ['.github/agents/character-review.agent.md', 'Verified read-only review output'],
      done: [
        '@character-review appears in the VS Code Chat agent selector',
        'Tools list enforces read-only review with no file edits',
        'Review surfaces edge cases and live-data duplicate risks when relevant',
      ],
      seconds: 60,
      notes: [
        'Release the room for twelve minutes. Elena leads; Sarah checks that no edit tools slipped into frontmatter.',
      ],
    }),
    S('ex-6-2-check', 2, 'Check the read-only review boundary', {
      subtitle: 'Verify @character-review critiques code and live data without attempting file edits.',
      scene: 'ws-check',
      kind: 'check',
      ex: '6.2',
      where: 'Copilot Chat (@character-review)',
      ask: '@character-review Review our current character detail implementation for missing edge cases and duplicate-data risks.',
      expect: [
        'Agent runs without modifying any files',
        'Output reflects test-workflow checks and offers a handoff to @implement',
      ],
      recover: [
        'Check .github/agents/character-review.agent.md frontmatter for syntax errors',
        'Remove edit/create tools from tools: if the agent offers direct edits',
      ],
      refs: ['.github/agents/character-review.agent.md'],
      seconds: 60,
      notes: [
        '"Next, build the editing counterpart — @implement — and wire the handoff between them."',
      ],
    }),
    S('ex-6-3-explain', 3, 'Pair @implement with a guided handoff to @character-review', {
      scene: 'handoff-loop',
      kind: 'example',
      ex: '6.3',
      subtitle: '@implement executes Feature Specs systematically, then presents a one-click button to review.',
      seconds: 75,
      notes: [
        '"Watch the closed loop: @implement reads the Feature Spec, implements in dependency order, and ends with a handoff button straight into @character-review."',
        '→ Release Exercise 6.3 now.',
      ],
    }),
    S('ex-6-3', 3, 'Exercise 6.3 · Create Implementation Agent', {
      exercise: { id: '6.3', minutes: 15, file: 'workshop/06-custom-agents/exercise-6.3.md', lead: 'Sarah', support: ['Marcus', 'David'] },
      scene: 'ws-exercise',
      kind: 'work',
      goal: 'Create .github/agents/implement.agent.md with full editing tools, spec-first sequence, and handoff to @character-review.',
      steps: [
        'Create .github/agents/implement.agent.md with editing tools and a systematic spec-execution checklist.',
        'Add a handoff entry targeting agent: character-review with a pre-filled review prompt.',
        'Invoke @implement on a scoped task and verify the Review handoff button appears.',
      ],
      prompt: 'Create .github/agents/implement.agent.md with full editing tools, a systematic Feature Spec execution order (DB → API → UI → tests), and a handoff button to character-review.',
      artifacts: ['.github/agents/implement.agent.md', 'Working Implement → Review handoff button'],
      done: [
        '@implement appears in Chat with full editing capabilities',
        'Instructions enforce systematic DB → API → UI → test order',
        'Handoff button transitions directly into @character-review with pre-filled prompt',
      ],
      seconds: 60,
      notes: [
        'Release the room for fifteen minutes. Verify the handoff agent ID matches character-review exactly.',
      ],
    }),
    S('ex-6-3-check', 3, 'Check the Implement → Review handoff', {
      subtitle: 'One button moves from editing mode into read-only review with context preserved.',
      scene: 'ws-check',
      kind: 'check',
      ex: '6.3',
      where: 'Copilot Chat (@implement)',
      ask: 'Confirm the handoff button appears after @implement responds and opens @character-review with the pre-filled prompt.',
      expect: [
        'Handoff button label renders at the end of @implement’s response',
        'Clicking it switches active agent to @character-review without manual setup',
      ],
      recover: [
        'Verify handoffs[].agent matches the filename/name of character-review.agent.md',
        'Keep send: false if you want to review the pre-filled prompt before submitting',
      ],
      refs: ['.github/agents/implement.agent.md'],
      seconds: 60,
      notes: [
        '"Now David asks the next architect question: what if the Feature Spec itself has gaps?"',
      ],
    }),
    S('ex-6-4-explain', 3, 'Sharpen the Feature Spec before @implement runs', {
      scene: 'spec-contract',
      kind: 'example',
      ex: '6.4',
      subtitle: 'Use @plan to audit FEATURE-CHARACTER-DETAIL.md against real code so @implement gets a tight contract.',
      seconds: 75,
      notes: [
        '"Even the best implementation agent drifts when a spec is vague. Exercise 6.4 uses @plan to turn a design doc into an evidence-backed implementation contract."',
        '→ Release Exercise 6.4 now.',
      ],
    }),
    S('ex-6-4', 3, 'Exercise 6.4 · Sharpen the Feature Spec', {
      exercise: { id: '6.4', minutes: 10, file: 'workshop/06-custom-agents/exercise-6.4.md', lead: 'David', support: ['Sarah', 'Marcus'] },
      scene: 'ws-exercise',
      kind: 'work',
      goal: 'Audit fanhub/docs/FEATURE-CHARACTER-DETAIL.md with @plan against real code and tighten API, migration, and test contracts.',
      steps: [
        'Open fanhub/docs/FEATURE-CHARACTER-DETAIL.md and run @plan to audit gaps against the codebase.',
        'Resolve ambiguous API shapes, migration expectations, and edge-case tests.',
        'Save the sharpened spec so @implement can execute with higher first-pass completeness.',
      ],
      prompt: '/plan Audit #FEATURE-CHARACTER-DETAIL.md against the actual FanHub codebase. Identify vague API shapes, missing schema details, and ambiguous test requirements, then propose concrete contract updates.',
      artifacts: ['Improved fanhub/docs/FEATURE-CHARACTER-DETAIL.md'],
      done: [
        'Spec names concrete API shapes and database expectations',
        'Edge cases and test expectations are explicit',
        'Document reads like an implementation contract rather than a loose wish list',
      ],
      seconds: 60,
      notes: [
        'Release the room for ten minutes. David leads; Sarah and Marcus verify API and schema accuracy.',
      ],
    }),
    S('ex-6-4-check', 3, 'Check your implementation contract', {
      subtitle: 'A sharper spec eliminates guesswork before @implement writes a single line.',
      scene: 'ws-check',
      kind: 'check',
      ex: '6.4',
      where: 'fanhub/docs/FEATURE-CHARACTER-DETAIL.md',
      ask: 'Name two ambiguities @plan caught in the original spec that would have caused rework in @implement.',
      expect: [
        'Concrete API fields, error/fallback behavior, and test expectations added',
        'Every requirement aligns with the real FanHub codebase',
      ],
      recover: [
        'Point @plan at existing backend routes and frontend components if answers stayed generic',
      ],
      refs: ['fanhub/docs/FEATURE-CHARACTER-DETAIL.md'],
      seconds: 60,
      notes: [
        '"Before the finale, Exercise 6.5 gives a glimpse of the art of the possible: persistent multi-agent teams with Squad."',
      ],
    }),
    S('ex-6-5-explain', 4, 'Explore persistent multi-agent teams with Squad', {
      scene: 'squad-preview',
      kind: 'example',
      ex: '6.5',
      subtitle: 'See how custom role agents scale into a persistent .squad/ team that remembers decisions across sessions.',
      seconds: 75,
      notes: [
        '"Custom agents solve focused role workflows. Exercise 6.5 explores Squad — a persistent multi-agent team stored in .squad/ — so you can compare solo presets against coordinated agent teams."',
        '→ Release Exercise 6.5 now.',
      ],
    }),
    S('ex-6-5', 4, 'Exercise 6.5 · Explore Agent Teams with Squad', {
      exercise: { id: '6.5', minutes: 10, file: 'workshop/06-custom-agents/exercise-6.5.md', lead: 'Marcus', support: ['Sarah', 'Rafael'] },
      scene: 'ws-exercise',
      kind: 'work',
      goal: 'Install Squad, initialize .squad/ in FanHub, and run one lightweight multi-agent FanHub interaction.',
      steps: [
        'Install Squad and initialize a team configuration in your FanHub workspace (.squad/).',
        'Inspect the generated team roles and shared decision memory files.',
        'Run one FanHub-style prompt and compare the experience to single custom agents.',
      ],
      prompt: 'Inspect the initialized .squad/ team directory and summarize how roles, routing, and shared decision memory differ from a standalone .github/agents/*.agent.md file.',
      artifacts: ['.squad/ team configuration', 'Clear comparison: custom agents vs agent teams'],
      done: [
        'Squad installed and .squad/ initialized in the workspace',
        'Ran at least one FanHub-style interaction with the team',
        'Can articulate when a single .agent.md is enough vs when a multi-agent team helps',
      ],
      seconds: 60,
      notes: [
        'Release the room for ten minutes. Keep this exploratory — the goal is mental-model clarity, not building a massive team.',
      ],
    }),
    S('ex-6-5-check', 4, 'Check custom agents vs agent teams', {
      subtitle: 'Pick the simplest abstraction that fits: one preset for focused roles, a team for coordinated handoffs.',
      scene: 'ws-check',
      kind: 'check',
      ex: '6.5',
      where: '.squad/ directory and Chat',
      ask: 'When would you pick a single .github/agents/*.agent.md preset over a persistent .squad/ team?',
      expect: [
        '.squad/ initialized and tested on one FanHub task',
        'Clear boundary stated between focused role presets and persistent multi-agent teams',
      ],
      recover: [
        'Review exercise-6.5.md install commands if CLI initialization hit a path or network issue',
      ],
      seconds: 60,
      notes: [
        '"Now for the workshop finale: Exercise 6.6 brings Modules 1 through 5 together into one Show-Expert agent."',
      ],
    }),
    S('ex-6-6-explain', 4, 'THE FINALE — one Show-Expert agent uniting Modules 1–5', {
      scene: 'show-expert-finale',
      kind: 'example',
      ex: '6.6',
      subtitle: '@[show]-expert combines universe docs (M1), accuracy prompt (M3), lore skill (M4), MCP (M5), and @implement handoff (M6).',
      seconds: 90,
      notes: [
        '"Look at this diagram: every single module you built today plugs into one coherent @[show]-expert agent."',
        'It stays read-only for canon questions, live DB queries, and review — then hands off to @implement when code or seed data needs to change.',
        '→ Release Exercise 6.6 — the finale!',
      ],
    }),
    S('ex-6-6', 4, 'Exercise 6.6 · The Show-Expert Agent', {
      exercise: { id: '6.6', minutes: 20, file: 'workshop/06-custom-agents/exercise-6.6.md', lead: 'Sarah', support: ['David', 'Elena', 'Marcus', 'Rafael'] },
      scene: 'ws-exercise',
      kind: 'work',
      goal: 'Create @[show]-expert uniting M1–M5 artifacts, test all four scenarios, and fire the @implement handoff.',
      steps: [
        'Create .github/agents/[show]-expert.agent.md with read-only tools and a handoff to @implement.',
        'Wire docs/[show]-universe.md (M1), /lore-accuracy-check (M3), [show]-lore (M4), and fanhub-db MCP (M5).',
        'Test Q&A, review, live DB query, and drafting — then click the @implement handoff button.',
      ],
      prompt: 'Create .github/agents/[show]-expert.agent.md as a read-only expert uniting docs/[show]-universe.md, /lore-accuracy-check, [show]-lore skill, and fanhub-db MCP, with a handoff to @implement.',
      artifacts: ['.github/agents/[show]-expert.agent.md', '4 passing scenarios + handoff'],
      done: [
        '@[show]-expert runs read-only with M1, M3, M4, and M5 wired',
        'All 4 interaction scenarios pass accurately',
        'Handoff button transitions smoothly into @implement',
      ],
      seconds: 60,
      notes: [
        'Release the room for twenty minutes. Walk the room and celebrate when all four scenarios and the handoff fire!',
      ],
    }),
    S('ex-6-6-check', 4, 'Check the Show-Expert finale', {
      subtitle: 'Four scenarios, five modules of context, one clean handoff — FanHub is now AI-native.',
      scene: 'ws-check',
      kind: 'check',
      ex: '6.6',
      where: 'Copilot Chat (@[show]-expert)',
      ask: '@[show]-expert Query our live FanHub DB for characters with sparse bios, draft a canon-accurate bio citing our lore skill, and prepare a handoff for @implement.',
      expect: [
        'Agent queries live DB via MCP and cites [show]-lore resources',
        'No files are edited directly while in @[show]-expert',
        'Handoff button opens @implement ready to apply the approved change',
      ],
      recover: [
        'Verify fanhub-db MCP is started and [show]-lore/SKILL.md is discovered in Chat Diagnostics',
      ],
      refs: ['.github/agents/[show]-expert.agent.md', 'docs/[show]-universe.md', '.vscode/mcp.json'],
      seconds: 90,
      notes: [
        '"Pause and celebrate what the room just built — compare this response to Exercise 0.3’s Attempt 1 struggle this morning!"',
        '→ Revisit the team one last time.',
      ],
    }),
    S('team-after', 4, 'The team, after the workshop', {
      scene: 'ws-team',
      mode: 'after',
      people: [
        { name: 'Jessica', archetype: 'Eager junior', line: 'Custom agents are not longer prompts — they are role presets with tools, boundaries, and handoffs.', note: 'Navigates the whole stack confidently.' },
        { name: 'David', archetype: 'Seasoned architect', line: 'Read-only review agents plus sharpened Feature Specs keep architectural judgment firmly in human hands.', note: 'Protected quality at every boundary.' },
        { name: 'Sarah', archetype: 'Skeptical senior', line: 'From generic guesses at 9:00 AM to @[show]-expert handing off to @implement — the proof is in the output.', note: 'Won over by observable evidence.' },
        { name: 'Elena', archetype: 'Quality champion', line: 'Implementation now hands off directly to @character-review with live DB checks built in.', note: 'Turned QA rigor into a one-click workflow.' },
        { name: 'Marcus', archetype: 'DevOps developer', line: 'We built solo role presets, connected live DB and API MCP servers, and saw how Squad scales to teams.', note: 'Shipped full-stack with live tooling.' },
        { name: 'Rafael', archetype: 'Product visionary', line: 'One Show-Expert entry point unites five modules of engineering and domain knowledge for the whole team.', note: 'Got his OKR — and a repeatable system.' },
      ],
      seconds: 150,
      notes: [
        '"Revisit docs/my-success-metrics.md from Exercise 0.4! Ask how the team’s metrics moved from 9:00 AM to now."',
        '→ Close with the workshop debrief.',
      ],
    }),
    S('debrief', 4, 'Compounding configuration turned Copilot into a teammate', {
      subtitle: 'Six modules, one coherent system: instructions, plans, prompts, skills, MCP, and custom agents.',
      scene: 'ws-debrief',
      kind: 'debrief',
      before: [
        'Unconfigured Copilot guessed generic patterns and placeholder data',
        'Every context switch meant retyping rules and tool setups',
        'Domain accuracy and QA checks depended on manual senior review',
      ],
      after: [
        'Layered instructions and evergreen docs anchor every request',
        'Read-only planning, reusable prompts, and portable skills scale team craft',
        'Live MCP tools and specialist .agent.md presets orchestrate safe handoffs',
      ],
      quotes: [
        { text: 'My expertise is not obsolete — it is the filter and the configuration that makes the whole system work.', who: 'David' },
        { text: 'I asked for proof at 9:00 AM. We built a repeatable engineering system by end of day.', who: 'Sarah' },
      ],
      transfer: 'Pick one workflow on your real team tomorrow: start with copilot-instructions.md, add one high-frequency .prompt.md, then graduate it into a skill or custom agent when it earns the scope.',
      seconds: 180,
      notes: [
        '"Remind everyone not to build all six layers on day one at work — start with the single highest-friction gap and let the layers compound."',
      ],
    }),
    S('next', 4, 'Ready for FanHub Unplugged — or your own repo', {
      subtitle: 'Take the full six-layer toolkit back to your day job, or test it in the open-ended sprint.',
      scene: 'ws-next',
      kind: 'frame',
      carry: [
        ['M1–M2 Foundation', 'ARCHITECTURE.md, layered instructions, and read-only /plan habits.'],
        ['M3–M4 Leverage', 'Reusable .prompt.md functions and portable .github/skills/ capabilities.'],
        ['M5–M6 Orchestration', 'Live MCP servers and bounded .agent.md personas with handoffs.'],
      ],
      next: {
        title: 'FanHub Unplugged',
        blurb: 'An optional open-ended 4-hour build sprint — apply every layer you built today to ship a new feature on your own.',
        file: 'workshop/fanhub-unplugged/README.md',
        quote: {
          text: 'The training wheels are off. Let us see what your configured workspace can ship in a real sprint.',
          who: 'Sarah',
        },
      },
      seconds: 90,
      notes: [
        '"Point to FanHub Unplugged for teams doing the extended capstone sprint, or wrap up with the official docs."',
      ],
    }),
    S('references', 4, 'References', {
      subtitle: 'Official documentation for Custom Agents, subagents, handoffs, and customization tutorials.',
      scene: 'ws-refs',
      kind: 'frame',
      groups: [
        {
          label: 'VS Code Custom Agents',
          mark: 'VS',
          tone: 'accent',
          links: [
            { label: 'Custom agents in VS Code', href: 'https://code.visualstudio.com/docs/copilot/customization/custom-agents' },
            { label: 'Custom agents with subagents', href: 'https://code.visualstudio.com/docs/copilot/chat/chat-sessions#_use-a-custom-agent-with-subagents-experimental' },
          ],
        },
        {
          label: 'GitHub Tutorials',
          mark: 'GH',
          tone: 'good',
          links: [
            { label: 'Custom agents tutorials', href: 'https://docs.github.com/en/copilot/tutorials/customization-library/custom-agents' },
            { label: 'Creating custom agents', href: 'https://docs.github.com/en/copilot/how-tos/use-copilot-agents/coding-agent/create-custom-agents' },
          ],
        },
      ],
      callout: 'Congratulations on completing Modules 0 through 6 of the FanHub Copilot Workshop!',
      seconds: 60,
      notes: [
        '"Thank the room, share the docs, and open the floor for final questions."',
      ],
    }),
  ];

  return {
    meta: {
      slug: '06-custom-agents',
      title: 'Module 6: Custom Agents',
      short: 'Custom Agents',
      category: 'workshop',
      module: 'M6',
      eyebrow: 'Hands-on workshop',
      sources: ['workshop/06-custom-agents/README.md'],
      repo: 'https://github.com/MSBart2/CopilotTraining/blob/main/',
      journey: [
        { id: 'M0', label: 'Challenge', done: true },
        { id: 'M1', label: 'Instructions', done: true },
        { id: 'M2', label: 'Plan mode', done: true },
        { id: 'M3', label: 'Prompts', done: true },
        { id: 'M4', label: 'Skills', done: true },
        { id: 'M5', label: 'MCP', done: true },
        { id: 'M6', label: 'Agents', done: false },
      ],
      brief: [
        ['Question', 'How do we orchestrate instructions, prompts, skills, and MCP servers into safe, switchable role presets?'],
        ['Outcome', 'Build @character-review, @implement with handoffs, sharpen the Feature Spec, explore Squad, and ship @[show]-expert.'],
      ],
      updated: '2026-12-02',
    },
    slides,
  };
})();
