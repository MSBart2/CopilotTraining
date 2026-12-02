/*
  Module 5: MCP Servers — bespoke animated SVG scenes.
  Matches the warm workshop palette (workshop.css) and WorkshopKit helpers.
*/
(() => {
  const { svg, curve } = window.Kit;
  const { head, callout } = window.WorkshopKit;

  const chipRow = (x, y, items, { z, size = 15, h = 32, gap = 10 } = {}) => {
    let cx = x;
    return items.map((label) => {
      const c = svg.chip(Math.round(cx), y, label, { z, size, h });
      cx += c.w + gap;
      return c.markup;
    }).join('');
  };

  /* Slide 5: mcp-architecture — .vscode/mcp.json → VS Code Host → MCP Servers → Live Systems */
  const mcpArchitecture = (s, ctx) => {
    const stages = [
      { n: '1', tag: 'CONFIG', title: '.vscode/mcp.json', detail: 'Declares servers, command/URL, and env vars.', z: 'orange' },
      { n: '2', tag: 'HOST', title: 'VS Code + Copilot', detail: 'Asks trust, discovers tools, routes #mcp calls.', z: 'purple' },
      { n: '3', tag: 'ADAPTER', title: 'MCP Server', detail: 'Executes tools over JSON-RPC (stdio or HTTP).', z: 'blue' },
      { n: '4', tag: 'LIVE DATA', title: 'DB & APIs', detail: 'Returns real schema, rows, and HTTP responses.', z: 'green' }
    ];

    let body = svg.enter(
      svg.rect(0, 0, 1440, 444, { cls: 'box ws-window', r: 22 }) +
      svg.path('M0 54H1440', { cls: 'wire faint' }) +
      [30, 52, 74].map((x) => svg.circle(x, 27, 6, { cls: 'ws-dot' })).join('') +
      svg.text(104, 34, 'Model Context Protocol · request lifecycle', { cls: 'ws-s-code t-mono', anchor: 'start' }) +
      svg.text(1410, 34, 'OPEN STANDARD · JSON-RPC', { cls: 'ws-s-tag t-mono t-muted', anchor: 'end' }), 80);

    stages.forEach((st, i) => {
      const x = 32 + i * 350;
      const w = 326;
      const y = 84;
      const h = 328;
      if (i > 0) {
        const d = `M${x - 24} ${y + 164}H${x}`;
        body += svg.g(svg.trace(d, { cls: 'route', at: 500 + i * 180, dur: 260 }), { cls: `z-${st.z}` });
        body += svg.ride(d, { z: st.z, at: 1800 + i * 240, dur: 1400, r: 5 });
      }
      body += svg.enter(svg.g(
        svg.rect(x, y, w, h, { cls: 'zone', r: 16 }) +
        svg.rect(x, y, w, 6, { cls: 'card-edge', r: 3 }) +
        svg.circle(x + 48, y + 54, 22, { cls: 'z-fill' }) +
        svg.text(x + 48, y + 63, st.n, { cls: 'ws-s-num t-dark t-mono' }) +
        svg.text(x + 86, y + 48, st.tag, { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
        svg.text(x + 24, y + 132, st.title, { cls: 'ws-s-title', anchor: 'start' }) +
        svg.lines(x + 24, y + 186, st.detail, { cls: 'ws-s-small t-muted', anchor: 'start', max: 27, lh: 28 }),
        { cls: `z-${st.z}` }), 220 + i * 170);
    });

    const label = `${s.title}. Four steps: .vscode/mcp.json declares servers, VS Code discovers tools, the MCP server executes JSON-RPC calls, and live DB or API data returns to Chat.`;
    return head(s, ctx) + svg.scene(1440, 456, label, body, 'mcp-architecture') + callout(s);
  };

  /* Slide 6: stdio-vs-http — Side-by-side transport comparison */
  const stdioVsHttp = (s, ctx) => {
    const cards = [
      {
        x: 0, z: 'green', badge: 'LOCAL PROCESSES', title: 'stdio Transport',
        chip: 'stdin / stdout pipes',
        bullets: [
          'VS Code spawns the server as a local child process',
          'Zero open network ports or firewall exposure',
          'Lifecycle tied to VS Code — automatic cleanup'
        ],
        foot: 'Best for: local SQLite/Postgres DBs, file tools, local APIs.'
      },
      {
        x: 760, z: 'blue', badge: 'REMOTE SERVICES', title: 'HTTP / SSE Transport',
        chip: 'HTTPS endpoint + auth',
        bullets: [
          'Connects to hosted or shared team MCP servers',
          'Uses OAuth or masked input variables for tokens',
          'No local runtime or process setup required'
        ],
        foot: 'Best for: GitHub API, cloud platforms, shared SaaS tools.'
      }
    ];

    let body = '';
    cards.forEach((c, i) => {
      const chip = svg.chip(c.x + 30, 148, c.chip, { z: c.z, size: 15, h: 32, pad: 14 });
      body += svg.enter(svg.g(
        svg.rect(c.x, 12, 680, 428, { cls: 'zone', r: 20 }) +
        svg.rect(c.x, 12, 680, 6, { cls: 'card-edge', r: 3 }) +
        svg.text(c.x + 30, 58, c.badge, { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
        svg.text(c.x + 30, 108, c.title, { cls: 'ws-s-title', anchor: 'start' }) +
        chip.markup +
        c.bullets.map((b, bi) => {
          const by = 224 + bi * 52;
          return svg.circle(c.x + 44, by, 10, { cls: 'z-fill' }) +
            svg.text(c.x + 44, by + 5, '✓', { cls: 'ws-s-tag t-dark' }) +
            svg.text(c.x + 68, by + 6, b, { cls: 'ws-s-small', anchor: 'start' });
        }).join('') +
        svg.path(`M${c.x + 30} 376H${c.x + 650}`, { cls: 'wire faint' }) +
        svg.text(c.x + 30, 412, c.foot, { cls: 'ws-s-small t-muted', anchor: 'start' }),
        { cls: `z-${c.z}` }), 180 + i * 260);
    });

    const label = `${s.title}. Use stdio for secure local processes with no open ports; use HTTP/SSE for remote hosted services and cloud APIs.`;
    return head(s, ctx) + svg.scene(1440, 452, label, body, 'stdio-vs-http') + callout(s);
  };

  /* Slide 7: ex-5-1-explain — .vscode/mcp.json → mcp-sqlite → live FanHub DB */
  const dbMcpFlow = (s, ctx) => {
    let body = svg.enter(
      svg.rect(0, 12, 640, 428, { cls: 'box ws-window', r: 20 }) +
      svg.path('M0 64H640', { cls: 'wire faint' }) +
      [30, 52, 74].map((x) => svg.circle(x, 38, 6, { cls: 'ws-dot' })).join('') +
      svg.text(104, 45, '.vscode/mcp.json', { cls: 'ws-s-code t-mono', anchor: 'start' }) +
      svg.text(30, 114, '{', { cls: 'ws-s-code-sm t-mono t-muted', anchor: 'start' }) +
      svg.text(50, 148, '"servers": {', { cls: 'ws-s-code-sm t-mono', anchor: 'start' }) +
      svg.text(72, 182, '"fanhub-db": {', { cls: 'ws-s-code-sm t-mono z-text', anchor: 'start' }) +
      svg.text(94, 216, '"command": "npx",', { cls: 'ws-s-code-sm t-mono', anchor: 'start' }) +
      svg.text(94, 250, '"args": ["-y", "mcp-sqlite",', { cls: 'ws-s-code-sm t-mono', anchor: 'start' }) +
      svg.text(114, 284, '"${workspaceFolder}/.../fanhub.db"]', { cls: 'ws-s-code-sm t-mono', anchor: 'start' }) +
      svg.text(72, 318, '}', { cls: 'ws-s-code-sm t-mono z-text', anchor: 'start' }) +
      svg.text(50, 352, '}', { cls: 'ws-s-code-sm t-mono', anchor: 'start' }) +
      svg.text(30, 386, '}', { cls: 'ws-s-code-sm t-mono t-muted', anchor: 'start' }), 140, 'z-orange');

    const d = 'M640 226H780';
    body += svg.g(svg.trace(d, { cls: 'route', at: 580, dur: 420 }), { cls: 'z-green' });
    body += svg.pop(svg.chip(664, 178, 'stdio', { z: 'green', size: 15, h: 32, pad: 14 }).markup, 720);
    body += svg.ride(d, { z: 'green', at: 1900, dur: 1300, r: 5 });

    const queries = [
      { tag: 'SCHEMA', q: 'Inspect real columns & foreign keys', z: 'orange' },
      { tag: 'SAMPLE ROWS', q: 'Spot empty or optional fields live', z: 'purple' },
      { tag: 'ZERO SWITCHES', q: 'Stay in VS Code Chat — no DB client', z: 'green' }
    ];
    queries.forEach((q, i) => {
      const y = 18 + i * 144;
      body += svg.enter(svg.g(
        svg.rect(780, y, 660, 124, { cls: 'zone', r: 16 }) +
        svg.rect(780, y, 6, 124, { cls: 'card-edge', r: 3 }) +
        svg.text(810, y + 44, q.tag, { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
        svg.text(810, y + 88, q.q, { cls: 'ws-s-label', anchor: 'start' }),
        { cls: `z-${q.z}` }), 900 + i * 180);
    });

    const label = `${s.title}. Configuring fanhub-db with mcp-sqlite over stdio lets Copilot inspect real tables, sample rows, and optional fields inside VS Code Chat.`;
    return head(s, ctx) + svg.scene(1440, 456, label, body, 'db-mcp-flow');
  };

  /* Slide 10: ex-5-2-explain — Module 4 Skill + Module 5 MCP → Live Duplicate Investigation */
  const skillPlusMcp = (s, ctx) => {
    let body = svg.enter(svg.g(
      svg.rect(0, 12, 540, 186, { cls: 'zone', r: 16 }) +
      svg.rect(0, 12, 6, 186, { cls: 'card-edge', r: 3 }) +
      svg.text(28, 52, 'MODULE 4 SKILL', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(28, 94, 'character-change-test-workflow', { cls: 'ws-s-code t-mono', anchor: 'start' }) +
      svg.lines(28, 136, 'Knows edge cases, fallback UI checks, and how to plan tests.', { cls: 'ws-s-small t-muted', anchor: 'start', max: 40, lh: 26 }),
      { cls: 'z-purple' }), 140);

    body += svg.enter(svg.g(
      svg.rect(0, 234, 540, 186, { cls: 'zone', r: 16 }) +
      svg.rect(0, 234, 6, 186, { cls: 'card-edge', r: 3 }) +
      svg.text(28, 274, 'MODULE 5 MCP SERVER', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(28, 316, 'fanhub-db MCP', { cls: 'ws-s-code t-mono', anchor: 'start' }) +
      svg.lines(28, 358, 'Queries real duplicate character records and conflicting columns.', { cls: 'ws-s-small t-muted', anchor: 'start', max: 40, lh: 26 }),
      { cls: 'z-green' }), 320);

    const d1 = curve(540, 105, 740, 216);
    const d2 = curve(540, 327, 740, 216);
    body += svg.g(svg.trace(d1, { cls: 'route', at: 580, dur: 420 }), { cls: 'z-purple' });
    body += svg.g(svg.trace(d2, { cls: 'route', at: 680, dur: 420 }), { cls: 'z-green' });
    body += svg.ride(d1, { z: 'purple', at: 1900, dur: 1500, r: 5 });
    body += svg.ride(d2, { z: 'green', at: 2100, dur: 1500, r: 5 });

    body += svg.enter(svg.g(
      svg.rect(740, 36, 700, 360, { cls: 'zone', r: 20 }) +
      svg.rect(740, 36, 6, 360, { cls: 'card-edge', r: 3 }) +
      svg.text(770, 80, '/investigate-character-duplicates', { cls: 'ws-s-code t-mono z-text', anchor: 'start' }) +
      svg.text(770, 128, 'Live data + test judgment', { cls: 'ws-s-title', anchor: 'start' }) +
      svg.text(770, 184, '✓  Lists likely duplicate character rows from DB', { cls: 'ws-s-small', anchor: 'start' }) +
      svg.text(770, 224, '✓  Compares differing fields and null fallbacks', { cls: 'ws-s-small', anchor: 'start' }) +
      svg.text(770, 264, '✓  Flags concrete UI and regression risks', { cls: 'ws-s-small', anchor: 'start' }) +
      svg.text(770, 304, '✓  Recommends exact tests and data cleanup steps', { cls: 'ws-s-small', anchor: 'start' }) +
      chipRow(770, 336, ['M3 Prompt', 'M4 Skill', 'M5 MCP'], { z: 'orange', size: 15, h: 34, gap: 12 }),
      { cls: 'z-orange' }), 980);

    const label = `${s.title}. Combining Module 4's test workflow skill with fanhub-db MCP turns static test advice into live duplicate investigation.`;
    return head(s, ctx) + svg.scene(1440, 444, label, body, 'skill-plus-mcp');
  };

  /* Slide 13: ex-5-3-explain — Custom Node API MCP server bridging Chat to running FanHub HTTP API */
  const apiMcpFlow = (s, ctx) => {
    const nodes = [
      { n: '1', tag: 'CHAT', title: 'fanhub-api MCP', detail: 'Ask Copilot to inspect character detail JSON.', z: 'orange' },
      { n: '2', tag: 'CUSTOM MCP', title: 'fanhub-api-server.js', detail: 'Tiny Node stdio server calling FANHUB_API_URL.', z: 'purple' },
      { n: '3', tag: 'RUNTIME API', title: 'GET /api/characters', detail: 'Returns live HTTP status and actual payload.', z: 'blue' },
      { n: '4', tag: 'VERDICT', title: 'Catch API drift', detail: 'Flags dropped fields or fallback mismatches.', z: 'green' }
    ];
    let body = '';
    nodes.forEach((nd, i) => {
      const x = i * 366;
      const w = 342;
      if (i > 0) {
        const d = `M${x - 24} 200H${x}`;
        body += svg.g(svg.trace(d, { cls: 'route', at: 460 + i * 160, dur: 260 }), { cls: `z-${nd.z}` });
        body += svg.ride(d, { z: nd.z, at: 1800 + i * 240, dur: 1300, r: 5 });
      }
      body += svg.enter(svg.g(
        svg.rect(x, 40, w, 316, { cls: 'zone', r: 18 }) +
        svg.rect(x, 40, w, 6, { cls: 'card-edge', r: 3 }) +
        svg.circle(x + 48, 102, 22, { cls: 'z-fill' }) +
        svg.text(x + 48, 111, nd.n, { cls: 'ws-s-num t-dark t-mono' }) +
        svg.text(x + 86, 108, nd.tag, { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
        svg.text(x + 24, 180, nd.title, { cls: 'ws-s-code t-mono', anchor: 'start' }) +
        svg.lines(x + 24, 224, nd.detail, { cls: 'ws-s-small t-muted', anchor: 'start', max: 27, lh: 28 }),
        { cls: `z-${nd.z}` }), 180 + i * 160);
    });

    const chip = svg.chip(28, 402, 'RUNTIME CHECK', { z: 'green', size: 14, h: 34, pad: 14 });
    body += svg.enter(
      svg.rect(0, 384, 1440, 68, { cls: 'box', r: 14 }) +
      chip.markup +
      svg.text(28 + chip.w + 20, 425, 'Database truth alone is not enough — verify the JSON the running API actually sends to the UI.', { cls: 'ws-s-small', anchor: 'start' }), 1300);

    const label = `${s.title}. A lightweight Node stdio MCP server queries the running FanHub API so Copilot detects runtime payload drift.`;
    return head(s, ctx) + svg.scene(1440, 464, label, body, 'api-mcp-flow');
  };

  /* Slide 16: ex-5-4-explain — 4 live data audits paired with human canon judgment */
  const canonAuditGrid = (s, ctx) => {
    const audits = [
      { n: '1', title: 'Alive / Dead Audit', mcp: 'Lists all rows marked alive', human: 'Checks against Season 1 canon', z: 'orange' },
      { n: '2', title: 'Missing Bios (<20 chars)', mcp: 'Finds every sparse bio row', human: 'Ranks major leads above extras', z: 'red' },
      { n: '3', title: 'Faction Check', mcp: 'Lists NULL faction records', human: 'Separates intentional vs missing', z: 'purple' },
      { n: '4', title: 'Coverage Counts', mcp: 'Counts rows across tables', human: 'Spots missing key episodes/cast', z: 'blue' }
    ];
    let body = '';
    audits.forEach((a, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = col * 736;
      const y = 8 + row * 184;
      body += svg.enter(svg.g(
        svg.rect(x, y, 704, 162, { cls: 'zone', r: 16 }) +
        svg.rect(x, y, 6, 162, { cls: 'card-edge', r: 3 }) +
        svg.circle(x + 42, y + 48, 18, { cls: 'z-fill' }) +
        svg.text(x + 42, y + 55, a.n, { cls: 'ws-s-label t-dark t-mono' }) +
        svg.text(x + 76, y + 56, a.title, { cls: 'ws-s-label', anchor: 'start' }) +
        svg.text(x + 28, y + 104, `MCP retrieves:  ${a.mcp}`, { cls: 'ws-s-small t-muted', anchor: 'start' }) +
        svg.text(x + 28, y + 138, `You judge:  ${a.human}`, { cls: 'ws-s-small z-text', anchor: 'start' }),
        { cls: `z-${a.z}` }), 160 + i * 160);
    });

    const chip = svg.chip(28, 398, 'QUALITY GATE', { z: 'green', size: 14, h: 34, pad: 14 });
    body += svg.enter(
      svg.rect(0, 380, 1440, 70, { cls: 'box', r: 14 }) +
      chip.markup +
      svg.text(28 + chip.w + 20, 422, 'MCP scales data retrieval; your show expertise decides which rows are bugs vs canon.', { cls: 'ws-s-small', anchor: 'start' }), 1100);

    const label = `${s.title}. Four MCP audits retrieve raw rows for alive status, sparse bios, missing factions, and table counts; human domain knowledge prioritizes real bugs.`;
    return head(s, ctx) + svg.scene(1440, 462, label, body, 'canon-audit-grid');
  };

  window.SCENES = {
    'mcp-architecture': mcpArchitecture,
    'stdio-vs-http': stdioVsHttp,
    'db-mcp-flow': dbMcpFlow,
    'skill-plus-mcp': skillPlusMcp,
    'api-mcp-flow': apiMcpFlow,
    'canon-audit-grid': canonAuditGrid
  };
})();
