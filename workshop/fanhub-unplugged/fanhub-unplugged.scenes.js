/*
  FanHub Unplugged — bespoke animated SVG scenes.
  Matches the warm workshop palette (workshop.css) and WorkshopKit helpers.
*/
(() => {
  const { svg } = window.Kit;
  const { head, callout } = window.WorkshopKit;

  const chipRow = (x, y, items, { z, size = 15, h = 32, gap = 10 } = {}) => {
    let cx = x;
    return items.map((label) => {
      const c = svg.chip(Math.round(cx), y, label, { z, size, h });
      cx += c.w + gap;
      return c.markup;
    }).join('');
  };

  /* Slide 5: sprint-timeline — 3-phase 60-minute sprint clock */
  const sprintTimeline = (s, ctx) => {
    const phases = [
      { n: '1', time: '0:00 – 0:20', title: 'Onramp', desc: 'Pick your track, run /init with folder hint, and get the app running locally.', chip: '20 min · Mandatory', z: 'orange' },
      { n: '2', time: '0:20 – 0:48', title: 'Build Sprint', desc: 'Pick Path A, B, C, or D in 5 min, write one complete brief, and direct for 23 min.', chip: '28 min · Choose path', z: 'purple' },
      { n: '3', time: '0:48 – 1:00', title: 'MCP & Demo', desc: 'Verify live data via fanhub-api-server, polish README, and run Show & Tell.', chip: '12 min · Verify & ship', z: 'green' }
    ];
    let body = '';
    phases.forEach((p, i) => {
      const x = i * 492;
      const w = 456;
      if (i > 0) {
        const d = `M${x - 36} 214H${x}`;
        body += svg.g(svg.trace(d, { cls: 'route', at: 500 + i * 200, dur: 320 }), { cls: `z-${p.z}` });
        body += svg.ride(d, { z: p.z, at: 1900 + i * 260, dur: 1300, r: 5 });
      }
      const c = svg.chip(x + 28, 344, p.chip, { z: p.z, size: 15, h: 34, pad: 14 });
      body += svg.enter(svg.g(
        svg.rect(x, 20, w, 392, { cls: 'zone', r: 20 }) +
        svg.rect(x, 20, w, 6, { cls: 'card-edge', r: 3 }) +
        svg.circle(x + 50, 86, 24, { cls: 'z-fill' }) +
        svg.text(x + 50, 95, p.n, { cls: 'ws-s-num t-dark t-mono' }) +
        svg.text(x + 90, 92, p.time, { cls: 'ws-s-code t-mono z-text', anchor: 'start' }) +
        svg.text(x + 28, 174, p.title, { cls: 'ws-s-title', anchor: 'start' }) +
        svg.lines(x + 28, 224, p.desc, { cls: 'ws-s-small t-muted', anchor: 'start', max: 34, lh: 28 }) +
        c.markup,
        { cls: `z-${p.z}` }), 180 + i * 180);
    });

    const label = `${s.title}. Three timed phases: 20-minute Onramp, 28-minute Build Sprint, and 12-minute MCP Power Move and Demo.`;
    return head(s, ctx) + svg.scene(1440, 430, label, body, 'sprint-timeline') + callout(s);
  };

  /* Slide 6: surfaces — VS Code Agent Mode vs Copilot CLI */
  const surfaces = (s, ctx) => {
    const cols = [
      {
        x: 0, z: 'purple', badge: 'IDE EXPERIENCE', title: 'VS Code · Agent Mode',
        chip: 'Chat mode → Agent',
        steps: [
          'Open FanHub in Codespaces or local VS Code',
          'Switch Copilot Chat selector to Agent (not Ask/Edit)',
          'Watch tool calls live; steer with follow-up messages'
        ]
      },
      {
        x: 760, z: 'blue', badge: 'TERMINAL NATIVE', title: 'Copilot CLI',
        chip: 'copilot + Shift+Tab',
        steps: [
          'cd into your track folder and run copilot',
          'Use /init to orient and Shift+Tab for Plan Mode',
          'Use --autopilot or & delegation when direction is clear'
        ]
      }
    ];
    let body = '';
    cols.forEach((c, i) => {
      const chip = svg.chip(c.x + 30, 148, c.chip, { z: c.z, size: 15, h: 34, pad: 14 });
      body += svg.enter(svg.g(
        svg.rect(c.x, 14, 680, 404, { cls: 'zone', r: 20 }) +
        svg.rect(c.x, 14, 680, 6, { cls: 'card-edge', r: 3 }) +
        svg.text(c.x + 30, 60, c.badge, { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
        svg.text(c.x + 30, 110, c.title, { cls: 'ws-s-title', anchor: 'start' }) +
        chip.markup +
        c.steps.map((st, si) => {
          const sy = 228 + si * 58;
          return svg.circle(c.x + 44, sy, 10, { cls: 'z-fill' }) +
            svg.text(c.x + 44, sy + 5, String(si + 1), { cls: 'ws-s-tag t-dark t-mono' }) +
            svg.text(c.x + 68, sy + 6, st, { cls: 'ws-s-small', anchor: 'start' });
        }).join(''),
        { cls: `z-${c.z}` }), 180 + i * 240);
    });

    const label = `${s.title}. Choose VS Code Copilot Chat in Agent mode or terminal-native Copilot CLI — both share the same model, tools, and director loop.`;
    return head(s, ctx) + svg.scene(1440, 434, label, body, 'surfaces') + callout(s);
  };

  /* Slide 7: phase1-init — 4 language tracks + /init track hint + startup gotchas */
  const phase1Init = (s, ctx) => {
    const tracks = [
      { name: 'Node.js', stack: 'Express + React', init: '/init node/ track', run: 'npm run install:all', z: 'blue' },
      { name: '.NET', stack: 'ASP.NET + Blazor', init: '/init dotnet/ track', run: 'docker-compose up -d db', z: 'purple' },
      { name: 'Java', stack: 'Spring + React', init: '/init java/ track', run: 'Ports 3000 & 5265', z: 'orange' },
      { name: 'Go', stack: 'Gin + React', init: '/init go/ track', run: 'docker-compose up --build', z: 'green' }
    ];
    let body = '';
    tracks.forEach((t, i) => {
      const x = i * 366;
      const w = 342;
      body += svg.enter(svg.g(
        svg.rect(x, 12, w, 300, { cls: 'zone', r: 18 }) +
        svg.rect(x, 12, w, 6, { cls: 'card-edge', r: 3 }) +
        svg.text(x + 24, 62, t.name, { cls: 'ws-s-title', anchor: 'start' }) +
        svg.text(x + 24, 98, t.stack, { cls: 'ws-s-small t-muted', anchor: 'start' }) +
        svg.chip(x + 24, 134, t.init, { z: t.z, size: 14, h: 32, pad: 12 }).markup +
        svg.path(`M${x + 24} 198H${x + w - 24}`, { cls: 'wire faint' }) +
        svg.text(x + 24, 234, 'START GOTCHA', { cls: 'ws-s-tag t-mono t-muted', anchor: 'start' }) +
        svg.text(x + 24, 270, t.run, { cls: 'ws-s-code-sm t-mono z-text', anchor: 'start' }),
        { cls: `z-${t.z}` }), 140 + i * 140);
    });

    const chip = svg.chip(28, 356, 'AFTER /INIT', { z: 'amber', size: 14, h: 34, pad: 14 });
    body += svg.enter(
      svg.rect(0, 338, 1440, 70, { cls: 'box', r: 14 }) +
      chip.markup +
      svg.text(28 + chip.w + 20, 380, 'Ask: “What are the 3 most impactful things I can fix or build in the next 45 minutes?”', { cls: 'ws-s-small', anchor: 'start' }), 1000);

    const label = `${s.title}. Four FanHub tracks (Node, .NET, Java, Go), each scoped via /init with a track hint and a startup check.`;
    return head(s, ctx) + svg.scene(1440, 424, label, body, 'phase1-init') + callout(s);
  };

  /* Slide 8: paths-overview — 4 Choose Your Adventure cards (A, B, C, D) */
  const pathsOverview = (s, ctx) => {
    const paths = [
      { id: 'A', name: 'Bug Blitz', lead: 'Sarah', blurb: 'Batch a cluster from BUGS.md: Jesse duplicate, API consistency, auth wiring, or security sweep.', z: 'red' },
      { id: 'B', name: 'Full Rebrand', lead: 'Marcus', blurb: 'One complete brief for palette, tone, cards, header tagline, and footer for your show.', z: 'orange' },
      { id: 'C', name: 'Build New', lead: 'David', blurb: 'Ship an end-to-end missing feature: navbar search, character detail page, or episode ratings.', z: 'blue' },
      { id: 'D', name: 'Delight Mode', lead: 'Jessica', blurb: 'Trivia game (/trivia), Quote of the Day, D3 relationship graph, or PNG quote card share.', z: 'purple' }
    ];
    let body = '';
    paths.forEach((p, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = col * 736;
      const y = 8 + row * 214;
      const chip = svg.chip(x + 560, y + 30, `Path ${p.id}`, { z: p.z, size: 14, h: 32, pad: 14 });
      body += svg.enter(svg.g(
        svg.rect(x, y, 704, 192, { cls: 'zone', r: 18 }) +
        svg.rect(x, y, 6, 192, { cls: 'card-edge', r: 3 }) +
        svg.text(x + 30, y + 54, p.name, { cls: 'ws-s-title', anchor: 'start' }) +
        chip.markup +
        svg.lines(x + 30, y + 102, p.blurb, { cls: 'ws-s-small t-muted', anchor: 'start', max: 54, lh: 26 }) +
        svg.text(x + 30, y + 168, `Team inspiration: ${p.lead}`, { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }),
        { cls: `z-${p.z}` }), 160 + i * 160);
    });

    const label = `${s.title}. Four sprint paths: Path A Bug Blitz, Path B Full Rebrand, Path C Build New Feature, and Path D Delight Mode.`;
    return head(s, ctx) + svg.scene(1440, 434, label, body, 'paths-overview') + callout(s);
  };

  /* Slide 9: sprint-rules — Right vs Wrong sprint habits + Error-Paste rule */
  const sprintRules = (s, ctx) => {
    let body = svg.enter(svg.g(
      svg.rect(0, 12, 690, 320, { cls: 'zone', r: 18 }) +
      svg.rect(0, 12, 6, 320, { cls: 'card-edge', r: 3 }) +
      svg.text(28, 56, 'DO THIS · DIRECTOR HABITS', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(28, 108, '✓  Describe goal, constraints, and done state up front', { cls: 'ws-s-small', anchor: 'start' }) +
      svg.text(28, 158, '✓  Let the agent run at least 5 minutes uninterrupted', { cls: 'ws-s-small', anchor: 'start' }) +
      svg.text(28, 208, '✓  Paste raw stack traces with zero preamble', { cls: 'ws-s-small', anchor: 'start' }) +
      svg.text(28, 258, '✓  Batch related bugs or features into one prompt', { cls: 'ws-s-small', anchor: 'start' }),
      { cls: 'z-green' }), 140);

    body += svg.enter(svg.g(
      svg.rect(750, 12, 690, 320, { cls: 'zone ws-s-dashed', r: 18 }) +
      svg.text(778, 56, 'AVOID THIS · IMPLEMENTER RELAPSES', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(778, 108, '✕  Reading generated files line by line mid-run', { cls: 'ws-s-small t-muted', anchor: 'start' }) +
      svg.text(778, 158, '✕  Hand-editing files while the agent is working', { cls: 'ws-s-small t-muted', anchor: 'start' }) +
      svg.text(778, 208, '✕  One-bug-at-a-time back-and-forth chatter', { cls: 'ws-s-small t-muted', anchor: 'start' }) +
      svg.text(778, 258, '✕  Googling an error before pasting it to Chat', { cls: 'ws-s-small t-muted', anchor: 'start' }),
      { cls: 'z-red' }), 380);

    const chip = svg.chip(28, 374, '2-MINUTE RULE', { z: 'amber', size: 14, h: 34, pad: 14 });
    body += svg.enter(
      svg.rect(0, 356, 1440, 70, { cls: 'box', r: 14 }) +
      chip.markup +
      svg.text(28 + chip.w + 20, 398, 'Stuck more than 2 minutes? It is a prompt problem — tighten constraints and show the error.', { cls: 'ws-s-small', anchor: 'start' }), 860);

    const label = `${s.title}. Stay in Director mode: write complete briefs, let the agent run, paste raw errors, and avoid mid-run manual edits.`;
    return head(s, ctx) + svg.scene(1440, 442, label, body, 'sprint-rules') + callout(s);
  };

  /* Slide 10: mcp-power-move — Before (manual copy-paste) vs After (fanhub-api-server closed loop) */
  const mcpPowerMove = (s, ctx) => {
    let body = svg.enter(svg.g(
      svg.rect(0, 12, 640, 404, { cls: 'zone ws-s-dashed', r: 18 }) +
      svg.text(28, 56, 'WITHOUT MCP · OPEN LOOP', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(28, 104, 'Human as copy-paste relay', { cls: 'ws-s-title', anchor: 'start' }) +
      svg.text(28, 166, '1. Copilot suggests code or SQL', { cls: 'ws-s-small t-muted', anchor: 'start' }) +
      svg.text(28, 214, '2. You switch windows and run it', { cls: 'ws-s-small t-muted', anchor: 'start' }) +
      svg.text(28, 262, '3. You copy output back into Chat', { cls: 'ws-s-small t-muted', anchor: 'start' }) +
      svg.text(28, 310, '4. Repeat until it matches runtime', { cls: 'ws-s-small t-muted', anchor: 'start' }),
      { cls: 'z-red' }), 140);

    const d = 'M640 214H780';
    body += svg.g(svg.trace(d, { cls: 'route', at: 580, dur: 400 }), { cls: 'z-green' });
    body += svg.pop(svg.chip(656, 168, 'MCP', { z: 'green', size: 15, h: 32, pad: 14 }).markup, 720);
    body += svg.ride(d, { z: 'green', at: 1900, dur: 1300, r: 5 });

    body += svg.enter(svg.g(
      svg.rect(780, 12, 660, 404, { cls: 'zone', r: 20 }) +
      svg.rect(780, 12, 6, 404, { cls: 'card-edge', r: 3 }) +
      svg.text(810, 56, 'WITH FANHUB-API-SERVER · CLOSED LOOP', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(810, 104, 'Agent verifies its own work', { cls: 'ws-s-title', anchor: 'start' }) +
      svg.text(810, 166, '✓  Query live DB counts & spot duplicates', { cls: 'ws-s-small', anchor: 'start' }) +
      svg.text(810, 214, '✓  Add quotes or characters right from Chat', { cls: 'ws-s-small', anchor: 'start' }) +
      svg.text(810, 262, '✓  Test your new search endpoint live', { cls: 'ws-s-small', anchor: 'start' }) +
      svg.text(810, 310, '✓  Inspect a 500 error payload directly', { cls: 'ws-s-small', anchor: 'start' }) +
      chipRow(810, 354, ['Call tool', 'Read live JSON', 'Self-correct'], { z: 'green', size: 15, h: 34, gap: 10 }),
      { cls: 'z-green' }), 920);

    const label = `${s.title}. Connecting fanhub-api-server closes the verification loop so Copilot calls live endpoints and inspects responses directly.`;
    return head(s, ctx) + svg.scene(1440, 434, label, body, 'mcp-power-move') + callout(s);
  };

  /* Slide 11: polish-demo — 2 polish prompts + Show-and-Tell rubric */
  const polishDemo = (s, ctx) => {
    const cards = [
      { n: '1', tag: '0:53 – 0:55 · DOCS', title: 'Auto-write README', prompt: '“Write a README section documenting what we built, how to use it, and technical details.”', z: 'blue' },
      { n: '2', tag: '0:55 – 0:57 · SELF-CRITIQUE', title: 'Fix the rough edge', prompt: '“Review what we built. What is the most brittle or incomplete part? Fix it.”', z: 'orange' },
      { n: '3', tag: '0:57 – 1:00 · SHOW & TELL', title: '30-second demo', prompt: 'Show your highest-leverage prompt, fastest root-cause fix, or live MCP verification.', z: 'green' }
    ];
    let body = '';
    cards.forEach((c, i) => {
      const x = i * 492;
      const w = 456;
      if (i > 0) {
        const d = `M${x - 36} 210H${x}`;
        body += svg.g(svg.trace(d, { cls: 'route', at: 500 + i * 200, dur: 320 }), { cls: `z-${c.z}` });
      }
      body += svg.enter(svg.g(
        svg.rect(x, 20, w, 392, { cls: 'zone', r: 20 }) +
        svg.rect(x, 20, w, 6, { cls: 'card-edge', r: 3 }) +
        svg.circle(x + 48, 86, 22, { cls: 'z-fill' }) +
        svg.text(x + 48, 95, c.n, { cls: 'ws-s-num t-dark t-mono' }) +
        svg.text(x + 86, 92, c.tag, { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
        svg.text(x + 28, 174, c.title, { cls: 'ws-s-title', anchor: 'start' }) +
        svg.lines(x + 28, 228, c.prompt, { cls: 'ws-s-small t-muted', anchor: 'start', max: 34, lh: 28 }),
        { cls: `z-${c.z}` }), 180 + i * 180);
    });

    const label = `${s.title}. Three closing moves: ask the agent to write README docs, self-critique and fix its roughest edge, then demo in Show and Tell.`;
    return head(s, ctx) + svg.scene(1440, 430, label, body, 'polish-demo') + callout(s);
  };

  /* Slide 12: honest-tradeoffs — Cited evidence + production boundary */
  const honestTradeoffs = (s, ctx) => {
    const cards = [
      { stat: '19% slower', src: 'METR study (Jul 2025)', detail: 'Experienced open-source devs on complex tasks — even while feeling faster.', z: 'amber' },
      { stat: '1.7× issues', src: 'CodeRabbit (470 PRs, 2025)', detail: 'AI co-authored PRs showed higher major-issue and security-finding rates.', z: 'red' },
      { stat: 'Right fit', src: 'Prototypes & sprints', detail: 'Bounded sandboxes thrive on speed; production auth demands full human review.', z: 'green' }
    ];
    let body = '';
    cards.forEach((c, i) => {
      const x = i * 492;
      const w = 456;
      body += svg.enter(svg.g(
        svg.rect(x, 18, w, 396, { cls: 'zone', r: 20 }) +
        svg.rect(x, 18, w, 6, { cls: 'card-edge', r: 3 }) +
        svg.text(x + 28, 66, c.src.toUpperCase(), { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
        svg.text(x + 28, 134, c.stat, { cls: 'ws-s-title', anchor: 'start' }) +
        svg.path(`M${x + 28} 168H${x + w - 28}`, { cls: 'wire faint' }) +
        svg.lines(x + 28, 214, c.detail, { cls: 'ws-s-small t-muted', anchor: 'start', max: 33, lh: 28 }),
        { cls: `z-${c.z}` }), 160 + i * 180);
    });

    const label = `${s.title}. Sourced tradeoffs: METR 2025 study found 19% slower complex OSS tasks, CodeRabbit 2025 found 1.7x major issues; match review rigor to production risk.`;
    return head(s, ctx) + svg.scene(1440, 434, label, body, 'honest-tradeoffs') + callout(s);
  };

  window.SCENES = {
    'sprint-timeline': sprintTimeline,
    'surfaces': surfaces,
    'phase1-init': phase1Init,
    'paths-overview': pathsOverview,
    'sprint-rules': sprintRules,
    'mcp-power-move': mcpPowerMove,
    'polish-demo': polishDemo,
    'honest-tradeoffs': honestTradeoffs
  };
})();
