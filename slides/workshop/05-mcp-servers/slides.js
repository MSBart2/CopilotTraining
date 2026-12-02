window.DECK = (() => {
  const S = (id, part, title, more = {}) => ({
    id,
    part,
    title,
    section: part ? `Part ${part}` : 'Frame',
    ...more,
  });

  const slides = [
    S('title', 0, 'Module 5: MCP Servers', {
      scene: 'ws-title',
      kind: 'frame',
      subtitle: 'Give Copilot live eyes into databases and running APIs',
      quote: {
        text: 'Copilot is great at code generation, but it has no idea what is actually in our database. I keep explaining our schema over and over.',
        who: 'Marcus',
      },
      facts: [['57 min', 'hands-on target'], ['4 exercises', 'DB, skill+MCP, API, canon audit']],
      seconds: 30,
      notes: [
        '"Welcome to Module 5. Up to now, every instruction, prompt, and skill worked on files inside the workspace. Today we connect Copilot to live runtime systems via MCP."',
        'Point to the journey rail: M5 bridges static workspace context and autonomous custom agents in M6.',
        '→ Surface the team’s assumptions about MCP first.',
      ],
    }),
    S('team-before', 0, 'The team, before', {
      scene: 'ws-team',
      mode: 'before',
      people: [
        { name: 'Jessica', archetype: 'Eager junior', line: 'Is MCP a database driver I have to import into our React app?' },
        { name: 'David', archetype: 'Seasoned architect', line: 'Every AI tool invents its own plugin API. I am not maintaining three different connectors.' },
        { name: 'Sarah', archetype: 'Skeptical senior', line: 'Connecting an AI directly to our database sounds like a security incident waiting to happen.' },
        { name: 'Elena', archetype: 'Quality champion', line: 'Even if Copilot reads the database, the running API can still drop fields before the UI sees them.' },
        { name: 'Marcus', archetype: 'DevOps developer', line: 'I just want to stop copy-pasting table schemas from a SQL client into Chat.' },
        { name: 'Rafael', archetype: 'Product visionary', line: 'Once Copilot queries the database, it can automatically tell us if the show data is accurate, right?' },
      ],
      seconds: 120,
      notes: [
        '"Ask the room which worry they share — especially Sarah’s security question and Rafael’s assumption about automated data accuracy."',
        '→ See how the static context ceiling sets up Module 5.',
      ],
    }),
    S('story', 1, 'Static workspace files stop at the database wall', {
      scene: 'ws-story',
      kind: 'concept',
      quote: {
        text: 'Skills taught Copilot our schema, but the schema doc is static. We need Copilot to see real rows and live API responses.',
        who: 'Marcus',
      },
      people: [
        { name: 'Marcus', role: 'DevOps developer', line: 'Switches to a separate DB client every time a query needs real table columns or null values.', gap: 'Needs live DB access' },
        { name: 'Elena', role: 'Quality champion', line: 'Suspects duplicate character records and API drift, but manual curl checks get skipped.', gap: 'Needs live API & DB tools' },
        { name: 'Rafael', role: 'Product visionary', line: 'Sees raw rows returning cleanly, yet cannot tell from SQL alone whether show canon is right.', gap: 'Needs human canon gate' },
      ],
      bridge: 'Connect Copilot to live systems via Model Context Protocol, then pair live queries with human judgment.',
      seconds: 120,
      notes: [
        '"Marcus, Elena, and Rafael expose the progression of Module 5: connect the DB, upgrade a skill with MCP, check the running API, and apply domain judgment to live rows."',
        '→ Pause for Module 5’s mindful moment.',
      ],
    }),
    S('mindful-dynamic', 1, 'From static files to live runtime context', {
      subtitle: 'Treat databases, running APIs, and external tools as first-class context sources in Chat.',
      scene: 'ws-mindful',
      kind: 'mindful',
      from: {
        label: 'Traditional thinking',
        text: 'If it is not in a workspace file, Copilot cannot see it.',
      },
      to: {
        label: 'AI-native thinking',
        text: 'MCP connects Copilot directly to live databases, APIs, and tools through one open protocol.',
      },
      columns: ['Primitive', 'What it exposes', 'FanHub example'],
      rows: [
        ['Tools', 'Callable functions', 'Run SQLite query or GET /api/characters'],
        ['Resources', 'Readable data sources', 'Database table schemas and live records'],
        ['Prompts', 'Reusable server workflows', 'Guided DB or API inspection templates'],
      ],
      callout: 'One open MCP server works across VS Code, Copilot CLI, and any MCP-compatible client.',
      seconds: 150,
      notes: [
        '"Answer David’s worry directly: MCP is an open protocol, not a proprietary plugin API. Write or configure a server once, use it across tools."',
        '→ See how VS Code, .vscode/mcp.json, and MCP servers fit together.',
      ],
    }),
    S('mcp-architecture', 1, 'How VS Code talks to an MCP server', {
      scene: 'mcp-architecture',
      kind: 'concept',
      subtitle: 'Configure once in .vscode/mcp.json, discover tools automatically, and invoke live data in Chat.',
      callout: 'VS Code asks for explicit trust before starting a new MCP server and keeps credentials out of config.',
      seconds: 120,
      notes: [
        '"Walk left to right: .vscode/mcp.json registers the server → VS Code spawns or connects and discovers tools → Copilot invokes a tool → live results flow back into Chat."',
        '→ Compare the two transports: stdio for local tools, HTTP for remote services.',
      ],
    }),
    S('stdio-vs-http', 1, 'Choose stdio for local tools, HTTP for remote services', {
      scene: 'stdio-vs-http',
      kind: 'concept',
      subtitle: 'Local databases stay off the network with stdio; hosted cloud APIs connect over HTTP.',
      callout: 'For FanHub’s local SQLite DB and local API, stdio gives zero network exposure and automatic cleanup.',
      seconds: 120,
      notes: [
        '"Answer Sarah’s security concern: stdio spawns a local child process over stdin/stdout pipes — no open ports, no exposed credentials, automatic teardown when VS Code closes."',
        '→ Start Exercise 5.1 to connect FanHub’s SQLite database.',
      ],
    }),
    S('ex-5-1-explain', 2, 'Bring live character schema and rows into Chat', {
      scene: 'db-mcp-flow',
      kind: 'example',
      ex: '5.1',
      subtitle: 'Point .vscode/mcp.json at mcp-sqlite so Copilot inspects tables, nulls, and sample rows directly.',
      seconds: 75,
      notes: [
        '"Exercise 5.1 eliminates the five-minute DB-client context switch. Configure fanhub-db in .vscode/mcp.json, start it in Agent mode, and ask live schema questions."',
        '→ Release Exercise 5.1 now.',
      ],
    }),
    S('ex-5-1', 2, 'Exercise 5.1 · Connect to FanHub Character Data', {
      exercise: { id: '5.1', minutes: 15, file: 'workshop/05-mcp-servers/exercise-5.1.md', lead: 'Marcus', support: ['Elena', 'David'] },
      scene: 'ws-exercise',
      kind: 'work',
      goal: 'Configure the fanhub-db SQLite MCP server in .vscode/mcp.json and query live character data in Chat.',
      steps: [
        'Create .vscode/mcp.json with the fanhub-db mcp-sqlite server pointing at your FanHub SQLite file.',
        'Open Copilot Chat in Agent mode, trust and start the fanhub-db server.',
        'Run live schema and sample-row queries against the fanhub-db MCP server.',
      ],
      prompt: 'Using the fanhub-db MCP server, show me the schema for character-related tables and sample rows highlighting optional or empty fields.',
      artifacts: ['.vscode/mcp.json', 'Verified live schema and character row output'],
      done: [
        'fanhub-db server starts cleanly in VS Code',
        'Copilot returns live table columns and real sample rows',
        'Optional or empty character fields identified without leaving VS Code',
      ],
      seconds: 60,
      notes: [
        'Release the room for fifteen minutes. Remind participants to verify the path to fanhub.db for their chosen stack.',
      ],
    }),
    S('ex-5-1-check', 2, 'Check live database access', {
      subtitle: 'Confirm Copilot is reading real rows from fanhub.db rather than guessing from code.',
      scene: 'ws-check',
      kind: 'check',
      ex: '5.1',
      where: 'Copilot Chat (Agent mode)',
      ask: 'Using the fanhub-db MCP server, which columns look most relevant to the character detail experience?',
      expect: [
        'Tool call output shows fanhub-db executing a live SQLite query',
        'Column names and null/empty values match your actual database file',
      ],
      recover: [
        'Confirm fanhub.db exists at the path in .vscode/mcp.json',
        'Restart the MCP server from the MCP list in Chat if tool discovery stalled',
      ],
      refs: ['.vscode/mcp.json'],
      seconds: 60,
      notes: [
        '"Now that live DB access works, Exercise 5.2 shows the highest-leverage move in Module 5: upgrading a Module 4 skill with MCP."',
        '→ Move to Exercise 5.2.',
      ],
    }),
    S('ex-5-2-explain', 2, 'Upgrade a static skill into a live data investigator', {
      scene: 'skill-plus-mcp',
      kind: 'example',
      ex: '5.2',
      subtitle: 'Combine Module 4’s character-change-test-workflow with the fanhub-db MCP server to catch real duplicates.',
      seconds: 75,
      notes: [
        '"Do not replace the Module 4.2 skill — upgrade it. Adding the fanhub-db MCP server lets the same test-review skill inspect duplicate rows in FanHub and recommend exact tests and guardrails."',
        '→ Release Exercise 5.2 now.',
      ],
    }),
    S('ex-5-2', 2, 'Exercise 5.2 · Upgrade Test Workflow with MCP', {
      exercise: { id: '5.2', minutes: 15, file: 'workshop/05-mcp-servers/exercise-5.2.md', lead: 'Elena', support: ['Marcus'] },
      scene: 'ws-exercise',
      kind: 'work',
      goal: 'Upgrade character-change-test-workflow to query fanhub-db MCP and investigate live duplicates.',
      steps: [
        'Update character-change-test-workflow/SKILL.md to query the fanhub-db MCP server for duplicate records.',
        'Create .github/prompts/investigate-character-duplicates.prompt.md combining the skill and MCP.',
        'Run the prompt and review duplicate rows, differing fields, and test recommendations.',
      ],
      prompt: '/investigate-character-duplicates Investigate duplicate character records using the fanhub-db MCP server and recommend tests, cleanup, or guardrails.',
      artifacts: ['Updated character-change-test-workflow/SKILL.md', '.github/prompts/investigate-character-duplicates.prompt.md'],
      done: [
        'Skill instructions reference the fanhub-db MCP server for live duplicate checks',
        'Reusable prompt invokes both the skill and database MCP server',
        'Output lists likely duplicates, differing fields, and concrete test/cleanup steps',
      ],
      seconds: 60,
      notes: [
        'Release the room for fifteen minutes. Highlight how Module 3 (prompt) + Module 4 (skill) + Module 5 (MCP) compose together.',
      ],
    }),
    S('ex-5-2-check', 2, 'Check the upgraded skill + MCP workflow', {
      subtitle: 'Verify the investigation cites real conflicting database rows rather than hypothetical advice.',
      scene: 'ws-check',
      kind: 'check',
      ex: '5.2',
      where: 'Copilot Chat',
      ask: 'Check your investigation output: did it cite real row IDs or differing columns from fanhub.db?',
      expect: [
        'Both character-change-test-workflow and fanhub-db MCP participated',
        'Recommendations distinguish data cleanup from regression test coverage',
      ],
      recover: [
        'Confirm fanhub-db is running before invoking /investigate-character-duplicates',
        'Explicitly name the fanhub-db MCP server in SKILL.md if Copilot answered from memory',
      ],
      refs: ['.github/skills/character-change-test-workflow/SKILL.md', '.github/prompts/investigate-character-duplicates.prompt.md'],
      seconds: 60,
      notes: [
        '"Database truth is half the picture — next, Exercise 5.3 checks the running API itself."',
        '→ Move to Exercise 5.3.',
      ],
    }),
    S('ex-5-3-explain', 3, 'Validate the running API, not just the database', {
      scene: 'api-mcp-flow',
      kind: 'example',
      ex: '5.3',
      subtitle: 'Build a lightweight stdio MCP server in Node that queries your local FanHub API for runtime drift.',
      seconds: 75,
      notes: [
        '"Elena’s worry from the opening slide: the DB can be right while the running API drops a field or changes a fallback shape. Exercise 5.3 builds mcp-servers/fanhub-api-server.js to verify live HTTP responses."',
        '→ Release Exercise 5.3 now.',
      ],
    }),
    S('ex-5-3', 3, 'Exercise 5.3 · Validate Running Character Detail API', {
      exercise: { id: '5.3', minutes: 15, file: 'workshop/05-mcp-servers/exercise-5.3.md', lead: 'Elena', support: ['Marcus'] },
      scene: 'ws-exercise',
      kind: 'work',
      goal: 'Create mcp-servers/fanhub-api-server.js, register it in .vscode/mcp.json, and validate live API responses.',
      steps: [
        'Create mcp-servers/fanhub-api-server.js (or copy from workshop/05-mcp-servers/fanhub-api-server.js.example).',
        'Register fanhub-api in .vscode/mcp.json and start both the FanHub backend and the MCP server.',
        'Ask Copilot to call the running character endpoints and compare the JSON shape against UI expectations.',
      ],
      prompt: 'Using fanhub-api MCP, query the running character endpoints and flag missing fields, fallback drift, or contract mismatches.',
      artifacts: ['mcp-servers/fanhub-api-server.js', 'Updated .vscode/mcp.json and live API validation report'],
      done: [
        'fanhub-api MCP server starts and calls the running FanHub backend',
        'Copilot inspects real JSON responses from the live API',
        'Any missing fields or fallback drift are clearly reported',
      ],
      seconds: 60,
      notes: [
        'Release the room for fifteen minutes. Remind learners that the FanHub backend server needs to be running locally on FANHUB_API_URL.',
      ],
    }),
    S('ex-5-3-check', 3, 'Check runtime API contract confidence', {
      subtitle: 'Confirm Copilot queried the running HTTP service and compared live JSON to UI expectations.',
      scene: 'ws-check',
      kind: 'check',
      ex: '5.3',
      where: 'Copilot Chat and running FanHub backend',
      ask: 'Confirm the MCP tool returned live JSON from your local FanHub API port.',
      expect: [
        'Live HTTP status and JSON fields appear in the tool output',
        'Report identifies whether DB fields survive through the API to the UI',
      ],
      recover: [
        'Verify the FanHub backend is running and FANHUB_API_URL matches its port',
        'Check mcp-servers/fanhub-api-server.js for JSON-RPC syntax errors if startup fails',
      ],
      refs: ['mcp-servers/fanhub-api-server.js', '.vscode/mcp.json'],
      seconds: 60,
      notes: [
        '"You just wrote a working custom MCP server in Node.js — that unlocks any internal API at your company."',
        '→ Exercise 5.4 answers Rafael’s opening assumption: MCP fetches data, humans judge truth.',
      ],
    }),
    S('ex-5-4-explain', 4, 'MCP retrieves the rows; your show knowledge judges them', {
      scene: 'canon-audit-grid',
      kind: 'example',
      ex: '5.4',
      subtitle: 'Run four targeted database audits and rank what actually matters using human domain expertise.',
      seconds: 75,
      notes: [
        '"Rafael discovers that SQL returns technically valid rows with zero sense of importance. Copilot can find every empty bio — only someone who knows the show knows Gus Fring’s empty bio is a P0 bug."',
        '→ Release Exercise 5.4 now.',
      ],
    }),
    S('ex-5-4', 4, 'Exercise 5.4 · Live Data + Show Knowledge', {
      exercise: { id: '5.4', minutes: 12, file: 'workshop/05-mcp-servers/exercise-5.4.md', lead: 'Rafael', support: ['Marcus'] },
      scene: 'ws-exercise',
      kind: 'work',
      goal: 'Run four live MCP audits against FanHub and prioritize a remediation list using your show knowledge.',
      steps: [
        'Run the four audits via MCP: alive/dead status, sparse bios (<20 chars), missing factions, and coverage counts.',
        'Evaluate every result against real canon from your chosen show.',
        'Rank at least one gap that required human show knowledge to prioritize.',
      ],
      prompt: 'Using the fanhub-db MCP server, run four audits on the FanHub database: (1) all characters marked alive, (2) bios empty or under 20 chars, (3) characters with no faction, and (4) row counts per table.',
      artifacts: ['Prioritized content remediation list'],
      done: [
        'All four MCP data audits executed against live FanHub data',
        'At least one gap identified that SQL alone could not classify as a bug',
        'Remediation list prioritized by real importance to the show',
      ],
      seconds: 60,
      notes: [
        'Release the room for twelve minutes. Ask each learner to name one character Copilot could not prioritize without human domain knowledge.',
      ],
    }),
    S('ex-5-4-check', 4, 'Check your domain-expertise quality gate', {
      subtitle: 'Name one live database finding that only human domain knowledge could prioritize.',
      scene: 'ws-check',
      kind: 'check',
      ex: '5.4',
      where: 'Prioritized remediation list',
      ask: 'Share one row from your MCP audit where Copilot retrieved the fact, but your show knowledge decided the priority.',
      expect: [
        'Specific character or table gap cited from live MCP output',
        'Clear distinction between intentional nulls and genuine canon bugs',
      ],
      recover: [
        'Re-run Challenge 2 (bios under 20 chars) and compare a lead character against a background extra',
      ],
      seconds: 60,
      notes: [
        '"This is the core lesson of AI engineering: tools scale retrieval; domain experts own judgment."',
        '→ Revisit the team after Module 5.',
      ],
    }),
    S('team-after', 4, 'The team, after MCP Servers', {
      scene: 'ws-team',
      mode: 'after',
      people: [
        { name: 'Jessica', archetype: 'Eager junior', line: 'MCP is not a library inside our app — it is a standard adapter that gives Copilot live tools in VS Code.', note: 'Queried real schema without switching windows.' },
        { name: 'David', archetype: 'Seasoned architect', line: 'One open MCP server works across clients. We write the adapter once, not once per AI tool.', note: 'Validated protocol portability.' },
        { name: 'Sarah', archetype: 'Skeptical senior', line: 'Local stdio pipes, explicit trust prompts, and env-based secrets make local MCP practical and bounded.', note: 'Reviewed the stdio security model.' },
        { name: 'Elena', archetype: 'Quality champion', line: 'Upgrading our test skill with DB MCP and adding an API MCP server caught both duplicate rows and runtime drift.', note: 'Paired schema checks with live API checks.' },
        { name: 'Marcus', archetype: 'DevOps developer', line: 'Zero context switches to inspect tables, and writing a custom Node API MCP took minutes.', note: 'Connected both SQLite and local HTTP API.' },
        { name: 'Rafael', archetype: 'Product visionary', line: 'MCP fetches every row fast, and my show knowledge decides which gaps actually hurt fans.', note: 'Turned domain expertise into a quality gate.' },
      ],
      seconds: 120,
      notes: [
        '"Every concern from the opening slide now has a concrete technical answer."',
        '→ Debrief Module 5 and preview the finale: Module 6 Custom Agents.',
      ],
    }),
    S('debrief', 4, 'Live context turns Copilot from advisor into investigator', {
      subtitle: 'MCP brings real databases and running APIs into Chat — human judgment decides what is right.',
      scene: 'ws-debrief',
      kind: 'debrief',
      before: [
        'Copy-paste schemas from separate DB clients into Chat',
        'Skip manual curl checks and discover API drift late',
        'Guess at test coverage without seeing real duplicate data',
      ],
      after: [
        'Query live SQLite schema and rows directly via stdio MCP',
        'Combine Module 4 skills with live MCP tools for real diagnosis',
        'Validate running API contracts and apply domain judgment to data',
      ],
      quotes: [
        { text: 'Use Copilot to retrieve the data, then use what you know about the show to evaluate whether it is right.', who: 'Marcus' },
        { text: 'We have instructions, prompts, skills, and MCP servers. What if we combine them into one specialist agent?', who: 'Sarah' },
      ],
      transfer: 'Name one internal database, API, or ticketing system on your team that causes constant context switching — that is your first MCP candidate.',
      seconds: 120,
      notes: [
        '"Bridge straight into the finale: Module 6 orchestrates everything you built in Modules 1–5."',
      ],
    }),
    S('next', 4, 'Orchestrate everything in Custom Agents', {
      subtitle: 'Module 6 is the finale: combine instructions, plans, prompts, skills, and MCP servers into specialist agents.',
      scene: 'ws-next',
      kind: 'frame',
      carry: [
        ['Live DB MCP', 'fanhub-db gives custom agents direct schema and row visibility.'],
        ['Live API MCP', 'fanhub-api lets agents verify running endpoints automatically.'],
        ['Skills + Prompts', 'Reusable workflows and canon rules become tools an agent can orchestrate.'],
      ],
      next: {
        title: 'Module 6: Custom Agents',
        blurb: 'THE FINALE — build specialist .agent.md personas with tool boundaries and handoffs that pull every layer together.',
        file: 'workshop/06-custom-agents/README.md',
        quote: {
          text: 'We have skills, MCP servers, and prompts — now let us combine them into specialist agents that understand our entire stack.',
          who: 'Sarah',
        },
      },
      seconds: 90,
      notes: [
        '"Point to M6 on the journey rail — every artifact from M1 through M5 comes together next."',
      ],
    }),
    S('references', 4, 'References', {
      subtitle: 'Official documentation for MCP servers in VS Code and the Model Context Protocol specification.',
      scene: 'ws-refs',
      kind: 'frame',
      groups: [
        {
          label: 'VS Code MCP',
          mark: 'VS',
          tone: 'accent',
          links: [
            { label: 'MCP Servers in VS Code', href: 'https://code.visualstudio.com/docs/copilot/customization/mcp-servers' },
            { label: 'MCP Server Development Guide', href: 'https://code.visualstudio.com/docs/copilot/guides/mcp-developer-guide' },
          ],
        },
        {
          label: 'Open Standard',
          mark: 'MC',
          tone: 'good',
          links: [
            { label: 'Model Context Protocol Specification', href: 'https://modelcontextprotocol.io/' },
            { label: 'Reference SQLite MCP Server', href: 'https://github.com/modelcontextprotocol/servers/tree/main/src/sqlite' },
          ],
        },
      ],
      callout: 'Keep both fanhub-db and fanhub-api configured in .vscode/mcp.json for Module 6.',
      seconds: 60,
      notes: [
        '"Confirm everyone’s .vscode/mcp.json is saved before moving into Module 6."',
      ],
    }),
  ];

  return {
    meta: {
      slug: '05-mcp-servers',
      title: 'Module 5: MCP Servers',
      short: 'MCP Servers',
      category: 'workshop',
      module: 'M5',
      eyebrow: 'Hands-on workshop',
      sources: ['workshop/05-mcp-servers/README.md'],
      repo: 'https://github.com/MSBart2/CopilotTraining/blob/main/',
      journey: [
        { id: 'M0', label: 'Challenge', done: true },
        { id: 'M1', label: 'Instructions', done: true },
        { id: 'M2', label: 'Plan mode', done: true },
        { id: 'M3', label: 'Prompts', done: true },
        { id: 'M4', label: 'Skills', done: true },
        { id: 'M5', label: 'MCP', done: false },
        { id: 'M6', label: 'Agents', done: false },
      ],
      brief: [
        ['Question', 'How do we connect Copilot to live databases and running APIs safely without custom plugin code?'],
        ['Outcome', 'Configure SQLite MCP, upgrade a skill with MCP, build a local API MCP server, and audit live show data.'],
      ],
      updated: '2026-12-02',
    },
    slides,
  };
})();
