/*
  Module 6: Custom Agents — bespoke animated SVG scenes.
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

  /* Slide 5: orchestration-stack — Priority stack showing Custom Agent orchestrating M1-M5 */
  const orchestrationStack = (s, ctx) => {
    const layers = [
      { n: '1', name: 'Custom Agent (.agent.md)', role: 'Role rules, tool allow-list, model fallback, and handoffs', badge: 'HIGHEST PRIORITY', z: 'green' },
      { n: '2', name: 'Agent Skills (SKILL.md)', role: 'Portable workflows, verification scripts, and domain resources', badge: 'MODULE 4', z: 'blue' },
      { n: '3', name: 'Prompt Files (.prompt.md)', role: 'Slash-invoked templates with variables and living doc links', badge: 'MODULE 3', z: 'purple' },
      { n: '4', name: 'Path & Repo Instructions', role: 'Always-on standards, applyTo globs, and ARCHITECTURE.md', badge: 'MODULE 1', z: 'orange' }
    ];
    let body = svg.g(svg.trace('M58 58V394', { cls: 'route', at: 200, dur: 900 }), { cls: 'z-green' });
    body += svg.ride('M58 58V394', { z: 'green', at: 1800, dur: 2200, r: 5 });

    layers.forEach((l, i) => {
      const y = 10 + i * 110;
      const p = svg.chip(0, 0, l.badge, { z: l.z, size: 14, h: 32, pad: 14 });
      const chipM = svg.chip(1412 - p.w, y + 30, l.badge, { z: l.z, size: 14, h: 32, pad: 14 }).markup;
      body += svg.enter(svg.g(
        svg.rect(108, y, 1332, 92, { cls: 'zone', r: 16 }) +
        svg.rect(108, y, 6, 92, { cls: 'card-edge', r: 3 }) +
        svg.circle(58, y + 46, 22, { cls: 'z-fill' }) +
        svg.text(58, y + 54, l.n, { cls: 'ws-s-num t-dark t-mono' }) +
        svg.text(136, y + 42, l.name, { cls: 'ws-s-label', anchor: 'start' }) +
        svg.text(136, y + 72, l.role, { cls: 'ws-s-small t-muted', anchor: 'start' }) +
        chipM,
        { cls: `z-${l.z}` }), 220 + i * 180);
    });

    const label = `${s.title}. Priority hierarchy from Custom Agent at the top through Skills, Prompts, and Path/Repo Instructions.`;
    return head(s, ctx) + svg.scene(1440, 450, label, body, 'orchestration-stack') + callout(s);
  };

  /* Slide 6: agent-anatomy — .agent.md frontmatter + body anatomy */
  const agentAnatomy = (s, ctx) => {
    let body = svg.enter(
      svg.rect(0, 8, 700, 440, { cls: 'box ws-window', r: 20 }) +
      svg.path('M0 62H700', { cls: 'wire faint' }) +
      [30, 52, 74].map((x) => svg.circle(x, 35, 6, { cls: 'ws-dot' })).join('') +
      svg.text(104, 42, '.github/agents/implement.agent.md', { cls: 'ws-s-code t-mono', anchor: 'start' }), 100);

    const blocks = [
      { y: 84, head: 'tools: [...]', line: 'Exact allow-list (read-only vs full edit + MCP)', z: 'orange' },
      { y: 184, head: 'model: [primary, fallback]', line: 'Preferred model with automatic fallback chain', z: 'purple' },
      { y: 284, head: 'handoffs: [{ label, agent, prompt }]', line: 'One-click transition button into the next role', z: 'green' }
    ];
    blocks.forEach((b, i) => {
      body += svg.enter(svg.g(
        svg.rect(24, b.y, 652, 82, { cls: 'zone', r: 12 }) +
        svg.rect(24, b.y, 5, 82, { cls: 'card-edge', r: 2 }) +
        svg.text(46, b.y + 32, b.head, { cls: 'ws-s-code-sm t-mono z-text', anchor: 'start' }) +
        svg.text(46, b.y + 62, b.line, { cls: 'ws-s-small', anchor: 'start' }),
        { cls: `z-${b.z}` }), 260 + i * 180);
    });

    body += svg.enter(
      svg.rect(24, 386, 652, 46, { cls: 'box', r: 10 }) +
      svg.text(46, 415, '# Markdown body: role mission, workflow steps, stopping rules', { cls: 'ws-s-small t-muted', anchor: 'start' }), 860);

    const controls = [
      { tag: 'BOUNDARY', title: 'Tool restrictions', blurb: 'Keep reviewers read-only; give implementers edit tools.', z: 'orange' },
      { tag: 'ORCHESTRATION', title: 'Invocation controls', blurb: 'user-invokable, disable-model-invocation, agents.allow.', z: 'purple' },
      { tag: 'FLOW', title: 'Guided handoffs', blurb: 'Pre-fill the next prompt and switch roles in one click.', z: 'green' }
    ];
    controls.forEach((c, i) => {
      const y = 14 + i * 146;
      const d = curve(700, 125 + i * 100, 804, y + 65);
      body += svg.g(svg.trace(d, { cls: 'route', at: 920 + i * 160, dur: 360 }), { cls: `z-${c.z}` });
      body += svg.ride(d, { z: c.z, at: 2100 + i * 240, dur: 1500, r: 5 });
      body += svg.enter(svg.g(
        svg.rect(804, y, 636, 128, { cls: 'zone', r: 16 }) +
        svg.rect(804, y, 6, 128, { cls: 'card-edge', r: 3 }) +
        svg.text(834, y + 40, c.tag, { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
        svg.text(834, y + 76, c.title, { cls: 'ws-s-label', anchor: 'start' }) +
        svg.text(834, y + 108, c.blurb, { cls: 'ws-s-small t-muted', anchor: 'start' }),
        { cls: `z-${c.z}` }), 1080 + i * 180);
    });

    const label = `${s.title}. A custom agent file pairs tools, model fallback, and handoffs in YAML frontmatter with role instructions and stopping rules in Markdown.`;
    return head(s, ctx) + svg.scene(1440, 456, label, body, 'agent-anatomy') + callout(s);
  };

  /* Slide 7: ex-6-1-explain — Reverse-engineering @plan */
  const reversePlanAgent = (s, ctx) => {
    const pillars = [
      { n: '1', tag: 'TOOLS', title: 'Read-only allow-list', detail: 'Search, fetch, usages — zero file-edit tools.', z: 'orange' },
      { n: '2', tag: 'WORKFLOW', title: 'Structured phases', detail: 'Discovery → synthesis → open questions.', z: 'blue' },
      { n: '3', tag: 'STOPPING RULE', title: 'Never edit code', detail: 'Explicit prohibition against jumping to edits.', z: 'red' },
      { n: '4', tag: 'HANDOFF', title: 'Start Implementation', detail: 'Pre-filled transition button when plan is approved.', z: 'green' }
    ];
    let body = '';
    pillars.forEach((p, i) => {
      const x = i * 366;
      const w = 342;
      body += svg.enter(svg.g(
        svg.rect(x, 30, w, 336, { cls: 'zone', r: 18 }) +
        svg.rect(x, 30, w, 6, { cls: 'card-edge', r: 3 }) +
        svg.circle(x + 48, 92, 22, { cls: 'z-fill' }) +
        svg.text(x + 48, 101, p.n, { cls: 'ws-s-num t-dark t-mono' }) +
        svg.text(x + 86, 98, p.tag, { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
        svg.text(x + 24, 174, p.title, { cls: 'ws-s-title', anchor: 'start' }) +
        svg.lines(x + 24, 224, p.detail, { cls: 'ws-s-small t-muted', anchor: 'start', max: 27, lh: 28 }),
        { cls: `z-${p.z}` }), 180 + i * 160);
    });

    const chip = svg.chip(28, 404, 'SOURCE', { z: 'blue', size: 14, h: 34, pad: 14 });
    body += svg.enter(
      svg.rect(0, 386, 1440, 68, { cls: 'box', r: 14 }) +
      chip.markup +
      svg.text(28 + chip.w + 20, 427, 'Study workshop/06-custom-agents/plan.agent.md.example before writing your first agent.', { cls: 'ws-s-small', anchor: 'start' }), 1100);

    const label = `${s.title}. Four production patterns in the Plan agent: read-only tools, structured phases, explicit stopping rules, and an implementation handoff.`;
    return head(s, ctx) + svg.scene(1440, 466, label, body, 'reverse-plan-agent');
  };

  /* Slide 10: ex-6-2-explain — @character-review read-only preset */
  const reviewAgentCard = (s, ctx) => {
    const inputs = [
      { tag: 'M3 PROMPT', text: 'Character review structure', z: 'orange' },
      { tag: 'M4 SKILL', text: 'character-change-test-workflow', z: 'purple' },
      { tag: 'M5 MCP', text: 'fanhub-db MCP duplicate check', z: 'blue' }
    ];
    let body = '';
    inputs.forEach((inp, i) => {
      const y = 18 + i * 144;
      const d = curve(540, y + 60, 740, 224);
      body += svg.g(svg.trace(d, { cls: 'route', at: 540 + i * 160, dur: 400 }), { cls: `z-${inp.z}` });
      body += svg.ride(d, { z: inp.z, at: 1900 + i * 240, dur: 1500, r: 5 });
      body += svg.enter(svg.g(
        svg.rect(0, y, 540, 120, { cls: 'zone', r: 16 }) +
        svg.rect(0, y, 6, 120, { cls: 'card-edge', r: 3 }) +
        svg.text(28, y + 44, inp.tag, { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
        svg.text(28, y + 86, inp.text, { cls: 'ws-s-label', anchor: 'start' }),
        { cls: `z-${inp.z}` }), 160 + i * 160);
    });

    body += svg.enter(svg.g(
      svg.rect(740, 32, 700, 384, { cls: 'zone', r: 20 }) +
      svg.rect(740, 32, 6, 384, { cls: 'card-edge', r: 3 }) +
      svg.text(772, 76, '.github/agents/character-review.agent.md', { cls: 'ws-s-code t-mono z-text', anchor: 'start' }) +
      svg.text(772, 126, '@character-review', { cls: 'ws-s-title', anchor: 'start' }) +
      chipRow(772, 154, ['Read-only tools', 'Zero edits', 'Handoff → @implement'], { z: 'green', size: 15, h: 34, gap: 10 }) +
      svg.lines(772, 232, 'Replaces 5 minutes of manual context assembly with one repeatable review role that escalates live duplicate records automatically.', { cls: 'ws-s-small t-muted', anchor: 'start', max: 50, lh: 28 }) +
      svg.path('M772 340H1408', { cls: 'wire faint' }) +
      svg.text(772, 382, 'Elena’s guardrail: review agents critique — they never rewrite your code.', { cls: 'ws-s-small', anchor: 'start' }),
      { cls: 'z-green' }), 920);

    const label = `${s.title}. @character-review bundles the Module 3 prompt, Module 4 test skill, and Module 5 DB MCP into one read-only reviewer.`;
    return head(s, ctx) + svg.scene(1440, 448, label, body, 'review-agent-card');
  };

  /* Slide 13: ex-6-3-explain — @implement → Handoff button → @character-review loop */
  const handoffLoop = (s, ctx) => {
    let body = svg.enter(svg.g(
      svg.rect(0, 20, 560, 340, { cls: 'zone', r: 20 }) +
      svg.rect(0, 20, 560, 6, { cls: 'card-edge', r: 3 }) +
      svg.text(28, 66, 'EDITING ROLE', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(28, 114, '@implement', { cls: 'ws-s-title', anchor: 'start' }) +
      svg.text(28, 166, '1. Read Feature Spec contract', { cls: 'ws-s-small', anchor: 'start' }) +
      svg.text(28, 204, '2. Execute DB → API → UI → Tests', { cls: 'ws-s-small', anchor: 'start' }) +
      svg.text(28, 242, '3. Summarize changed files', { cls: 'ws-s-small', anchor: 'start' }) +
      chipRow(28, 290, ['edit', 'create', 'runTests'], { z: 'orange', size: 15, h: 34, gap: 10 }),
      { cls: 'z-orange' }), 140);

    const dTop = 'M560 154H880';
    const dBot = 'M880 250H560';
    body += svg.g(svg.trace(dTop, { cls: 'route', at: 580, dur: 460 }), { cls: 'z-green' });
    body += svg.g(svg.trace(dBot, { cls: 'route', at: 960, dur: 460 }), { cls: 'z-amber' });
    body += svg.ride(dTop, { z: 'green', at: 1900, dur: 1500, r: 6 });
    body += svg.ride(dBot, { z: 'amber', at: 2400, dur: 1500, r: 5 });

    body += svg.pop(svg.chip(608, 108, 'Review Character Change →', { z: 'green', size: 15, h: 34, pad: 14 }).markup, 760);
    body += svg.pop(svg.chip(620, 264, '← Fix Findings in @implement', { z: 'amber', size: 14, h: 32, pad: 12 }).markup, 1160);

    body += svg.enter(svg.g(
      svg.rect(880, 20, 560, 340, { cls: 'zone', r: 20 }) +
      svg.rect(880, 20, 560, 6, { cls: 'card-edge', r: 3 }) +
      svg.text(908, 66, 'READ-ONLY ROLE', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(908, 114, '@character-review', { cls: 'ws-s-title', anchor: 'start' }) +
      svg.text(908, 166, '1. Check edge cases & fallbacks', { cls: 'ws-s-small', anchor: 'start' }) +
      svg.text(908, 204, '2. Query fanhub-db MCP for duplicates', { cls: 'ws-s-small', anchor: 'start' }) +
      svg.text(908, 242, '3. Approve or hand back findings', { cls: 'ws-s-small', anchor: 'start' }) +
      chipRow(908, 290, ['search', 'usages', 'fanhub-db'], { z: 'green', size: 15, h: 34, gap: 10 }),
      { cls: 'z-green' }), 780);

    const chip = svg.chip(28, 404, 'HANDOFFS', { z: 'purple', size: 14, h: 34, pad: 14 });
    body += svg.enter(
      svg.rect(0, 386, 1440, 68, { cls: 'box', r: 14 }) +
      chip.markup +
      svg.text(28 + chip.w + 20, 427, 'Keep send: false when a human approves the transition; use send: true only for fully trusted steps.', { cls: 'ws-s-small', anchor: 'start' }), 1420);

    const label = `${s.title}. @implement executes DB, API, UI, and tests then hands off to read-only @character-review, which approves or hands findings back.`;
    return head(s, ctx) + svg.scene(1440, 466, label, body, 'handoff-loop');
  };

  /* Slide 16: ex-6-4-explain — Loose design doc → @plan audit → Tight implementation contract */
  const specContract = (s, ctx) => {
    let body = svg.enter(svg.g(
      svg.rect(0, 16, 480, 412, { cls: 'zone ws-s-dashed', r: 18 }) +
      svg.text(28, 56, 'BEFORE · LOOSE DESIGN DOC', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(28, 102, 'Gaps invite drift', { cls: 'ws-s-title', anchor: 'start' }) +
      svg.text(28, 160, '✕  Vague JSON response shapes', { cls: 'ws-s-small t-muted', anchor: 'start' }) +
      svg.text(28, 206, '✕  Unstated migration assumptions', { cls: 'ws-s-small t-muted', anchor: 'start' }) +
      svg.text(28, 252, '✕  Missing empty/error UI states', { cls: 'ws-s-small t-muted', anchor: 'start' }) +
      svg.text(28, 298, '✕  No explicit test assertions', { cls: 'ws-s-small t-muted', anchor: 'start' }),
      { cls: 'z-red' }), 140);

    const d = 'M480 222H650';
    body += svg.g(svg.trace(d, { cls: 'route', at: 580, dur: 400 }), { cls: 'z-orange' });
    body += svg.pop(svg.chip(498, 174, '@plan audit', { z: 'orange', size: 15, h: 32, pad: 14 }).markup, 720);
    body += svg.ride(d, { z: 'orange', at: 1900, dur: 1300, r: 5 });

    body += svg.enter(svg.g(
      svg.rect(650, 16, 790, 412, { cls: 'zone', r: 20 }) +
      svg.rect(650, 16, 6, 412, { cls: 'card-edge', r: 3 }) +
      svg.text(682, 56, 'AFTER · IMPLEMENTATION CONTRACT', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(682, 102, 'fanhub/docs/FEATURE-CHARACTER-DETAIL.md', { cls: 'ws-s-code t-mono', anchor: 'start' }) +
      svg.text(682, 160, '✓  Exact API endpoints and JSON fields verified in code', { cls: 'ws-s-small', anchor: 'start' }) +
      svg.text(682, 206, '✓  Schema & migration dependencies sequenced explicitly', { cls: 'ws-s-small', anchor: 'start' }) +
      svg.text(682, 252, '✓  Fallback states and error responses specified', { cls: 'ws-s-small', anchor: 'start' }) +
      svg.text(682, 298, '✓  Acceptance tests named before @implement starts', { cls: 'ws-s-small', anchor: 'start' }) +
      chipRow(682, 352, ['Evidence-backed', 'Ready for @implement'], { z: 'green', size: 15, h: 34, gap: 12 }),
      { cls: 'z-green' }), 920);

    const label = `${s.title}. Auditing FEATURE-CHARACTER-DETAIL.md with @plan turns a vague design doc into a concrete implementation contract for @implement.`;
    return head(s, ctx) + svg.scene(1440, 444, label, body, 'spec-contract');
  };

  /* Slide 19: ex-6-5-explain — Standalone Custom Agent vs Persistent Squad Team */
  const squadPreview = (s, ctx) => {
    const cards = [
      {
        x: 0, z: 'blue', badge: 'FOCUSED WORKFLOW', title: 'Custom Agent (.agent.md)',
        bullets: [
          'Single role preset you pick in VS Code Chat',
          'Best for review, implementation, or domain Q&A',
          'Lightweight: one Markdown file in .github/agents/'
        ],
        foot: 'Start here for 90% of day-to-day team workflows.'
      },
      {
        x: 760, z: 'purple', badge: 'PERSISTENT TEAM', title: 'Agent Team (.squad/)',
        bullets: [
          'Multiple specialist roles coordinated under one team',
          'Shared decision log persists across work sessions',
          'Great for exploring multi-role delivery coordination'
        ],
        foot: 'Art of the possible when one role preset is not enough.'
      }
    ];
    let body = '';
    cards.forEach((c, i) => {
      body += svg.enter(svg.g(
        svg.rect(c.x, 16, 680, 420, { cls: 'zone', r: 20 }) +
        svg.rect(c.x, 16, 680, 6, { cls: 'card-edge', r: 3 }) +
        svg.text(c.x + 30, 62, c.badge, { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
        svg.text(c.x + 30, 112, c.title, { cls: 'ws-s-title', anchor: 'start' }) +
        c.bullets.map((b, bi) => {
          const by = 178 + bi * 58;
          return svg.circle(c.x + 44, by, 10, { cls: 'z-fill' }) +
            svg.text(c.x + 44, by + 5, '✓', { cls: 'ws-s-tag t-dark' }) +
            svg.text(c.x + 68, by + 6, b, { cls: 'ws-s-small', anchor: 'start' });
        }).join('') +
        svg.path(`M${c.x + 30} 366H${c.x + 650}`, { cls: 'wire faint' }) +
        svg.text(c.x + 30, 404, c.foot, { cls: 'ws-s-small t-muted', anchor: 'start' }),
        { cls: `z-${c.z}` }), 180 + i * 260);
    });

    const label = `${s.title}. Compare a standalone .agent.md role preset with a persistent .squad/ multi-agent team.`;
    return head(s, ctx) + svg.scene(1440, 452, label, body, 'squad-preview');
  };

  /* Slide 22: ex-6-6-explain — Finale: M1+M3+M4+M5 converging into @[show]-expert → @implement */
  const showExpertFinale = (s, ctx) => {
    const inputs = [
      { tag: 'M1 · UNIVERSE', file: 'docs/[show]-universe.md', z: 'orange' },
      { tag: 'M3 · PROMPT', file: '/lore-accuracy-check', z: 'red' },
      { tag: 'M4 · SKILL', file: '.github/skills/[show]-lore/', z: 'purple' },
      { tag: 'M5 · MCP', file: 'fanhub-db MCP (live SQLite)', z: 'blue' }
    ];
    let body = '';
    inputs.forEach((inp, i) => {
      const y = 14 + i * 108;
      const d = curve(480, y + 46, 650, 224);
      body += svg.g(svg.trace(d, { cls: 'route', at: 520 + i * 140, dur: 400 }), { cls: `z-${inp.z}` });
      body += svg.ride(d, { z: inp.z, at: 1850 + i * 220, dur: 1500, r: 5 });
      body += svg.enter(svg.g(
        svg.rect(0, y, 480, 88, { cls: 'zone', r: 14 }) +
        svg.rect(0, y, 6, 88, { cls: 'card-edge', r: 3 }) +
        svg.text(26, y + 34, inp.tag, { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
        svg.text(26, y + 66, inp.file, { cls: 'ws-s-code-sm t-mono', anchor: 'start' }),
        { cls: `z-${inp.z}` }), 140 + i * 140);
    });

    body += svg.enter(svg.g(
      svg.rect(650, 46, 480, 356, { cls: 'zone', r: 20 }) +
      svg.rect(650, 46, 480, 6, { cls: 'card-edge', r: 3 }) +
      svg.text(680, 90, 'THE FINALE · READ-ONLY EXPERT', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(680, 136, '@[show]-expert', { cls: 'ws-s-title', anchor: 'start' }) +
      svg.text(680, 190, '1. Canon Q&A (cites M4 skill)', { cls: 'ws-s-small', anchor: 'start' }) +
      svg.text(680, 228, '2. Content review (runs M3 rules)', { cls: 'ws-s-small', anchor: 'start' }) +
      svg.text(680, 266, '3. Live DB audits (M5 MCP)', { cls: 'ws-s-small', anchor: 'start' }) +
      svg.text(680, 304, '4. Canon-safe drafting (M1+M4)', { cls: 'ws-s-small', anchor: 'start' }) +
      chipRow(680, 342, ['Read-only', 'All 4 checks'], { z: 'green', size: 15, h: 34, gap: 10 }),
      { cls: 'z-green' }), 940);

    const dOut = 'M1130 224H1234';
    body += svg.g(svg.trace(dOut, { cls: 'route', at: 1280, dur: 340 }), { cls: 'z-amber' });
    body += svg.ride(dOut, { z: 'amber', at: 2400, dur: 1200, r: 5 });

    body += svg.enter(svg.g(
      svg.rect(1234, 130, 206, 188, { cls: 'zone', r: 18 }) +
      svg.rect(1234, 130, 206, 6, { cls: 'card-edge', r: 3 }) +
      svg.text(1258, 174, 'HANDOFF', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(1258, 218, '@implement', { cls: 'ws-s-label', anchor: 'start' }) +
      svg.lines(1258, 256, 'Applies approved edits safely', { cls: 'ws-s-small t-muted', anchor: 'start', max: 16, lh: 24 }),
      { cls: 'z-amber' }), 1440);

    const label = `${s.title}. Universe docs, accuracy prompt, lore skill, and DB MCP converge into read-only @[show]-expert, which hands off approved changes to @implement.`;
    return head(s, ctx) + svg.scene(1440, 444, label, body, 'show-expert-finale');
  };

  window.SCENES = {
    'orchestration-stack': orchestrationStack,
    'agent-anatomy': agentAnatomy,
    'reverse-plan-agent': reversePlanAgent,
    'review-agent-card': reviewAgentCard,
    'handoff-loop': handoffLoop,
    'spec-contract': specContract,
    'squad-preview': squadPreview,
    'show-expert-finale': showExpertFinale
  };
})();
