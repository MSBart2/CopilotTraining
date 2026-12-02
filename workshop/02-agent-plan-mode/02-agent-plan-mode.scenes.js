/*
  Module 2: Agent Plan Mode — bespoke animated SVG scenes.
  Matches the warm workshop palette (workshop.css) and WorkshopKit header/callout helpers
  established by slides/workshop/01-instructions/scenes.js.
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

  /* Slide 5: plan-workflow — 4-stage Plan-First workflow with human review gate */
  const planWorkflow = (s, ctx) => {
    let body = svg.enter(
      svg.rect(0, 0, 1440, 444, { cls: 'box ws-window', r: 22 }) +
      svg.path('M0 54H1440', { cls: 'wire faint' }) +
      [30, 52, 74].map((x) => svg.circle(x, 27, 6, { cls: 'ws-dot' })).join('') +
      svg.text(104, 34, 'Copilot Chat · plan-first workflow', { cls: 'ws-s-code t-mono', anchor: 'start' }) +
      svg.text(1410, 34, 'READ-ONLY → REVIEW → EXECUTE', { cls: 'ws-s-tag t-mono t-muted', anchor: 'end' }), 80);

    const stages = [
      { n: '1', tag: 'RESEARCH', title: 'Read-only scan', chip: '0 files edited', blurb: 'Reads ARCHITECTURE.md, conventions, routes, and schema.', z: 'orange' },
      { n: '2', tag: 'REVIEW', title: 'Human gate', chip: 'Challenge draft', blurb: 'Inspect file list, edge cases, and architectural fit.', z: 'amber' },
      { n: '3', tag: 'REFINE', title: 'Iterate in plan', chip: 'Clarify scope', blurb: 'Answer open questions, adjust order, or trim scope.', z: 'purple' },
      { n: '4', tag: 'EXECUTE', title: 'Agent handoff', chip: 'Ship roadmap', blurb: 'Switch to Agent mode and implement step by step.', z: 'green' }
    ];

    stages.forEach((st, i) => {
      const x = 32 + i * 350;
      const w = 326;
      const y = 84;
      const h = 328;
      if (i > 0) {
        const d = `M${x - 24} ${y + 164}H${x}`;
        body += svg.g(svg.trace(d, { cls: 'route', at: 520 + i * 180, dur: 260 }), { cls: `z-${st.z}` });
        body += svg.ride(d, { z: st.z, at: 1800 + i * 260, dur: 1400, r: 5 });
      }
      const c = svg.chip(x + 24, y + 178, st.chip, { z: st.z, size: 14, h: 30, pad: 12 });
      body += svg.enter(svg.g(
        svg.rect(x, y, w, h, { cls: 'zone', r: 16 }) +
        svg.rect(x, y, w, 6, { cls: 'card-edge', r: 3 }) +
        svg.circle(x + 48, y + 54, 22, { cls: 'z-fill' }) +
        svg.text(x + 48, y + 63, st.n, { cls: 'ws-s-num t-dark t-mono' }) +
        svg.text(x + 86, y + 48, st.tag, { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
        svg.text(x + 24, y + 128, st.title, { cls: 'ws-s-title', anchor: 'start' }) +
        c.markup +
        svg.lines(x + 24, y + 244, st.blurb, { cls: 'ws-s-small t-muted', anchor: 'start', max: 27, lh: 26 }),
        { cls: `z-${st.z}` }), 220 + i * 170);
    });

    body += svg.halo(32 + 350 + 48, 84 + 54, 30, { z: 'amber', at: 1400 });

    const label = `${s.title}. Four stages: Research read-only with zero edits, Review at the human gate, Refine open questions, then Execute in Agent mode.`;
    return head(s, ctx) + svg.scene(1440, 456, label, body, 'plan-workflow') + callout(s);
  };

  /* Slide 6: plan-foundation — Module 1 foundation inputs streaming into Plan Agent outputs */
  const foundationInputs = (s, ctx) => {
    const inputs = [
      { file: 'docs/ARCHITECTURE.md', role: 'Stack, folders, and request hops', z: 'orange' },
      { file: '.github/copilot-instructions.md', role: 'Always-on coding and test standards', z: 'red' },
      { file: 'docs/[show]-universe.md', role: 'Show canon, characters, and terms', z: 'purple' },
      { file: 'Existing source files', role: 'Current cards, routes, and schema', z: 'blue' }
    ];

    let body = svg.enter(
      svg.text(0, 24, 'MODULE 1 FOUNDATION · AUTOMATIC INPUTS', { cls: 'ws-s-tag t-mono t-muted', anchor: 'start' }) +
      svg.text(856, 24, 'PLAN AGENT · READ-ONLY OUTPUT', { cls: 'ws-s-tag t-mono t-muted', anchor: 'start' }), 80);

    inputs.forEach((inp, i) => {
      const y = 46 + i * 104;
      const d = curve(620, y + 44, 856, 244);
      body += svg.g(svg.trace(d, { cls: 'route', at: 580 + i * 140, dur: 440 }), { cls: `z-${inp.z}` });
      body += svg.ride(d, { z: inp.z, at: 1900 + i * 240, dur: 1700, r: 5 });

      body += svg.enter(svg.g(
        svg.rect(0, y, 620, 88, { cls: 'zone', r: 14 }) +
        svg.rect(0, y, 6, 88, { cls: 'card-edge', r: 3 }) +
        svg.text(28, y + 36, inp.file, { cls: 'ws-s-code t-mono z-text', anchor: 'start' }) +
        svg.text(28, y + 66, inp.role, { cls: 'ws-s-small t-muted', anchor: 'start' }),
        { cls: `z-${inp.z}` }), 160 + i * 150);
    });

    body += svg.pop(svg.chip(666, 228, 'auto-context', { z: 'amber', size: 15, h: 34, pad: 14 }).markup, 900);

    const outputs = [
      { tag: 'SUMMARY', text: 'Approach and scope before any edit', z: 'orange' },
      { tag: 'STEPS', text: 'Ordered tasks with exact file paths', z: 'blue' },
      { tag: 'DEPS', text: 'What runs first vs what can run in parallel', z: 'purple' },
      { tag: 'QUESTIONS', text: 'Ambiguities held for human judgment', z: 'green' }
    ];

    body += svg.enter(
      svg.rect(856, 46, 584, 400, { cls: 'box ws-window', r: 20 }) +
      svg.path('M856 100H1440', { cls: 'wire faint' }) +
      [886, 908, 930].map((x) => svg.circle(x, 73, 6, { cls: 'ws-dot' })).join('') +
      svg.text(958, 80, '/plan · structured roadmap', { cls: 'ws-s-code t-mono', anchor: 'start' }) +
      svg.text(1414, 80, 'READ-ONLY', { cls: 'ws-s-tag t-mono t-muted', anchor: 'end' }), 1050);

    outputs.forEach((o, i) => {
      const y = 122 + i * 76;
      const c = svg.chip(884, y + 16, o.tag, { z: o.z, size: 13, h: 30, pad: 12 });
      body += svg.enter(svg.g(
        svg.rect(876, y, 540, 62, { cls: 'zone', r: 12 }) +
        c.markup +
        svg.text(884 + c.w + 18, y + 38, o.text, { cls: 'ws-s-small', anchor: 'start' }),
        { cls: `z-${o.z}` }), 1220 + i * 140);
    });

    const label = `${s.title}. Four Module 1 inputs stream via workspace context into the read-only Plan Agent, producing summary, ordered steps, dependencies, and open questions.`;
    return head(s, ctx) + svg.scene(1440, 456, label, body, 'foundation-inputs') + callout(s);
  };

  /* Slide 7: plan-vs-todos — Side-by-side comparison of Plan Mode vs Agent Todos */
  const planVsTodos = (s, ctx) => {
    const cards = [
      {
        x: 0, z: 'orange', badge: 'BEFORE CODING', title: 'Plan Mode (/plan)',
        chip: 'Read-only research',
        bullets: [
          'Maps files, routes, and dependencies across layers',
          'Surfaces open questions before any file changes',
          'Saves as a reviewable .prompt.md roadmap'
        ],
        foot: 'Use when scope or architecture is still being decided.'
      },
      {
        x: 780, z: 'purple', badge: 'DURING CODING', title: 'Agent Mode + Todos',
        chip: 'Live execution tracker',
        bullets: [
          'Writes files and runs commands step by step',
          'Tracks progress across multi-file edits',
          'Keeps long-running agent sessions on the roadmap'
        ],
        foot: 'Use once the plan is approved and work is underway.'
      }
    ];

    let body = '';
    cards.forEach((c, i) => {
      const chip = svg.chip(c.x + 30, 148, c.chip, { z: c.z, size: 15, h: 32, pad: 14 });
      body += svg.enter(svg.g(
        svg.rect(c.x, 12, 660, 428, { cls: 'zone', r: 20 }) +
        svg.rect(c.x, 12, 660, 6, { cls: 'card-edge', r: 3 }) +
        svg.text(c.x + 30, 58, c.badge, { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
        svg.text(c.x + 30, 108, c.title, { cls: 'ws-s-title', anchor: 'start' }) +
        chip.markup +
        c.bullets.map((b, bi) => {
          const by = 224 + bi * 52;
          return svg.circle(c.x + 44, by, 10, { cls: 'z-fill' }) +
            svg.text(c.x + 44, by + 5, '✓', { cls: 'ws-s-tag t-dark' }) +
            svg.text(c.x + 68, by + 6, b, { cls: 'ws-s-small', anchor: 'start' });
        }).join('') +
        svg.path(`M${c.x + 30} 376H${c.x + 630}`, { cls: 'wire faint' }) +
        svg.text(c.x + 30, 412, c.foot, { cls: 'ws-s-small t-muted', anchor: 'start' }),
        { cls: `z-${c.z}` }), 180 + i * 320);
    });

    const d = 'M660 226H780';
    body += svg.g(svg.trace(d, { cls: 'route', at: 720, dur: 420 }), { cls: 'z-amber' });
    body += svg.ride(d, { z: 'amber', at: 1900, dur: 1400, r: 6 });
    body += svg.pop(svg.chip(674, 178, 'handoff', { z: 'amber', size: 14, h: 30, pad: 12 }).markup, 960);

    const label = `${s.title}. Plan mode runs read-only before coding to map scope and questions; Agent mode with todos runs during coding to track multi-file execution.`;
    return head(s, ctx) + svg.scene(1440, 452, label, body, 'plan-vs-todos') + callout(s);
  };

  /* Slide 8: ex-2-1-explain — Before (Breaking Bad seed data) → Agent Audit & Swap → After (Your Show) */
  const showSwap = (s, ctx) => {
    const beforeItems = [
      'Walter White & Jesse Pinkman in seed files',
      'Breaking Bad episodes and Albuquerque locations',
      'Every future plan runs on placeholder data'
    ];
    let body = svg.enter(svg.g(
      svg.rect(0, 12, 430, 354, { cls: 'zone ws-s-dashed', r: 18 }) +
      svg.text(28, 52, 'BEFORE · PLACEHOLDER DATA', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(28, 96, 'Still Breaking Bad', { cls: 'ws-s-title', anchor: 'start' }) +
      beforeItems.map((t, i) => {
        const y = 148 + i * 62;
        return svg.circle(44, y, 11, { cls: 'stop' }) +
          svg.text(44, y + 6, '✕', { cls: 'ws-s-tag z-text' }) +
          svg.lines(68, y + 6, t, { cls: 'ws-s-small t-muted', anchor: 'start', max: 30, lh: 24 });
      }).join(''),
      { cls: 'z-red' }), 120);

    const d1 = 'M430 189H524';
    body += svg.g(svg.trace(d1, { cls: 'route', at: 480, dur: 320 }), { cls: 'z-orange' });
    body += svg.ride(d1, { z: 'orange', at: 1800, dur: 1200, r: 5 });

    body += svg.enter(svg.g(
      svg.rect(524, 34, 392, 310, { cls: 'zone', r: 18 }) +
      svg.rect(524, 34, 392, 6, { cls: 'card-edge', r: 3 }) +
      svg.text(552, 74, 'AGENT MODE · TWO STEPS', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(552, 116, 'Audit, then swap', { cls: 'ws-s-title', anchor: 'start' }) +
      svg.rect(552, 144, 336, 74, { cls: 'box', r: 12 }) +
      svg.text(572, 174, '1. Audit seed files (read-only)', { cls: 'ws-s-code-sm t-mono z-text', anchor: 'start' }) +
      svg.text(572, 202, 'List every Breaking Bad reference', { cls: 'ws-s-small t-muted', anchor: 'start' }) +
      svg.rect(552, 236, 336, 82, { cls: 'box', r: 12 }) +
      svg.text(572, 266, '2. Generate & apply swap', { cls: 'ws-s-code-sm t-mono z-text', anchor: 'start' }) +
      svg.text(572, 294, 'Source: docs/[show]-universe.md', { cls: 'ws-s-small t-muted', anchor: 'start' }),
      { cls: 'z-orange' }), 640);

    const d2 = 'M916 189H1010';
    body += svg.g(svg.trace(d2, { cls: 'route', at: 1020, dur: 320 }), { cls: 'z-green' });
    body += svg.ride(d2, { z: 'green', at: 2200, dur: 1200, r: 5 });

    const afterItems = [
      '3+ characters from your chosen show',
      'Episodes and locations match schema',
      'Zero Breaking Bad names remaining'
    ];
    body += svg.enter(svg.g(
      svg.rect(1010, 12, 430, 354, { cls: 'zone', r: 18 }) +
      svg.rect(1010, 12, 6, 354, { cls: 'card-edge', r: 3 }) +
      svg.text(1040, 52, 'AFTER · ALIGNED FOUNDATION', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(1040, 96, 'Your chosen show', { cls: 'ws-s-title', anchor: 'start' }) +
      afterItems.map((t, i) => {
        const y = 148 + i * 62;
        return svg.circle(1056, y, 11, { cls: 'z-fill' }) +
          svg.text(1056, y + 6, '✓', { cls: 'ws-s-tag t-dark' }) +
          svg.lines(1080, y + 6, t, { cls: 'ws-s-small', anchor: 'start', max: 29, lh: 24 });
      }).join(''),
      { cls: 'z-green' }), 1200);

    const chip = svg.chip(28, 412, 'Rafael · 2.1', { z: 'blue', size: 15, h: 34, pad: 14 });
    body += svg.enter(
      svg.rect(0, 394, 1440, 70, { cls: 'box', r: 14 }) +
      chip.markup +
      svg.text(28 + chip.w + 20, 435, '“The architecture is fine. The data is wrong. Align the repo before anyone opens a feature branch.”', { cls: 'ws-s-small', anchor: 'start' }), 1600);

    const label = `${s.title}. Agent mode audits Breaking Bad seed files and replaces them using docs/[show]-universe.md so every subsequent plan runs on your real show.`;
    return head(s, ctx) + svg.scene(1440, 476, label, body, 'show-swap');
  };

  /* Slide 11: ex-2-2-explain — File-count guess (2-3) vs /plan 5-layer map + Save As Prompt File */
  const lorePlanMap = (s, ctx) => {
    let body = svg.enter(svg.g(
      svg.rect(0, 8, 344, 464, { cls: 'zone ws-s-dashed', r: 18 }) +
      svg.text(26, 48, 'INITIAL GUESS', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(26, 108, '2–3 files', { cls: 'ws-s-title', anchor: 'start' }) +
      svg.lines(26, 152, '“Just drop another card onto the homepage and add a page. How hard can it be?”', { cls: 'ws-s-small t-muted', anchor: 'start', max: 24, lh: 26 }) +
      svg.path('M26 282H318', { cls: 'wire faint' }) +
      svg.text(26, 322, 'WHAT GETS MISSED', { cls: 'ws-s-tag t-mono t-muted', anchor: 'start' }) +
      svg.text(26, 356, '✕  DB table migration', { cls: 'ws-s-small t-muted', anchor: 'start' }) +
      svg.text(26, 390, '✕  API route naming', { cls: 'ws-s-small t-muted', anchor: 'start' }) +
      svg.text(26, 424, '✕  App router wiring', { cls: 'ws-s-small t-muted', anchor: 'start' }),
      { cls: 'z-red' }), 120);

    const bridge = 'M344 240H438';
    body += svg.g(svg.trace(bridge, { cls: 'route', at: 500, dur: 360 }), { cls: 'z-orange' });
    body += svg.pop(svg.chip(354, 194, '/plan', { z: 'orange', size: 15, h: 32, pad: 14 }).markup, 620);
    body += svg.ride(bridge, { z: 'orange', at: 2000, dur: 1300, r: 5 });

    body += svg.enter(
      svg.rect(438, 8, 1002, 464, { cls: 'box ws-window', r: 20 }) +
      svg.path('M438 62H1440', { cls: 'wire faint' }) +
      [468, 490, 512].map((x) => svg.circle(x, 35, 6, { cls: 'ws-dot' })).join('') +
      svg.text(540, 42, 'Plan: Lore Card & /lore Page', { cls: 'ws-s-code t-mono', anchor: 'start' }) +
      svg.text(1412, 42, '4–6 FILES · 0 EDITS', { cls: 'ws-s-tag t-mono t-muted', anchor: 'end' }), 740);

    const layers = [
      { n: '1', name: 'Database', detail: 'lore_entries migration', z: 'orange' },
      { n: '2', name: 'API Route', detail: 'GET /api/lore-entries', z: 'red' },
      { n: '3', name: 'Lore Page', detail: '/lore card grid view', z: 'purple' },
      { n: '4', name: 'Homepage', detail: 'Add 5th Lore stat card', z: 'blue' },
      { n: '5', name: 'Routing', detail: 'Register /lore route', z: 'green' }
    ];
    layers.forEach((l, i) => {
      const x = 462 + i * 192;
      const w = 180;
      const y = 94;
      body += svg.pop(svg.g(
        svg.rect(x, y, w, 198, { cls: 'zone', r: 14 }) +
        svg.rect(x, y, w, 5, { cls: 'card-edge', r: 2 }) +
        svg.circle(x + 32, y + 40, 16, { cls: 'z-fill' }) +
        svg.text(x + 32, y + 47, l.n, { cls: 'ws-s-small t-dark t-mono' }) +
        svg.text(x + 16, y + 96, l.name, { cls: 'ws-s-label', anchor: 'start' }) +
        svg.lines(x + 16, y + 132, l.detail, { cls: 'ws-s-code-sm t-mono z-text', anchor: 'start', max: 18, lh: 24 }),
        { cls: `z-${l.z}` }), 900 + i * 140);
    });

    body += svg.enter(svg.g(
      svg.rect(462, 324, 952, 120, { cls: 'zone', r: 14 }) +
      svg.rect(462, 324, 6, 120, { cls: 'card-edge', r: 3 }) +
      svg.text(490, 362, 'NEXT MOVE · SAVE FOR EXERCISE 2.3', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      chipRow(490, 382, ['Open in Editor', 'Save As Prompt File', '.prompt.md ready for David'], { z: 'green', size: 15, h: 34, gap: 12 }),
      { cls: 'z-green' }), 1750);

    const label = `${s.title}. Most participants guess 2 to 3 files; /plan surfaces 5 layers read-only: database migration, API route, Lore page, homepage card, and routing.`;
    return head(s, ctx) + svg.scene(1440, 480, label, body, 'lore-plan-map');
  };

  /* Slide 14: ex-2-3-explain — Jessica's open plan + David's form prompt → Combine gate → Shared lore_entries contract */
  const planContinuity = (s, ctx) => {
    let body = svg.enter(svg.g(
      svg.rect(0, 12, 540, 152, { cls: 'zone', r: 16 }) +
      svg.rect(0, 12, 6, 152, { cls: 'card-edge', r: 3 }) +
      svg.text(28, 50, 'OPEN IN EDITOR · JESSICA (2.2)', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(28, 90, 'Lore card & /lore page plan', { cls: 'ws-s-label', anchor: 'start' }) +
      svg.text(28, 126, 'Creates lore_entries + GET /api/lore-entries', { cls: 'ws-s-code-sm t-mono t-muted', anchor: 'start' }),
      { cls: 'z-amber' }), 120);

    body += svg.enter(svg.g(
      svg.rect(0, 198, 540, 152, { cls: 'zone', r: 16 }) +
      svg.rect(0, 198, 6, 152, { cls: 'card-edge', r: 3 }) +
      svg.text(28, 236, 'NEW /PLAN PROMPT · DAVID (2.3)', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(28, 276, 'Show Lore entry form', { cls: 'ws-s-label', anchor: 'start' }) +
      svg.text(28, 312, 'Title + description → save & refresh list + count', { cls: 'ws-s-code-sm t-mono t-muted', anchor: 'start' }),
      { cls: 'z-blue' }), 320);

    const d1 = curve(540, 88, 690, 181);
    const d2 = curve(540, 274, 690, 181);
    body += svg.g(svg.trace(d1, { cls: 'route', at: 580, dur: 400 }), { cls: 'z-amber' });
    body += svg.g(svg.trace(d2, { cls: 'route', at: 680, dur: 400 }), { cls: 'z-blue' });
    body += svg.ride(d1, { z: 'amber', at: 1900, dur: 1400, r: 5 });
    body += svg.ride(d2, { z: 'blue', at: 2100, dur: 1400, r: 5 });

    body += svg.pop(svg.g(
      svg.circle(690, 181, 44, { cls: 'stop' }) +
      svg.text(690, 188, 'MERGE', { cls: 'ws-s-tag t-mono z-text' }) +
      svg.text(690, 250, 'CHOOSE COMBINE', { cls: 'ws-s-tag t-mono z-text' }),
      { cls: 'z-purple' }), 940);
    body += svg.halo(690, 181, 54, { z: 'purple', at: 1350 });

    const d3 = 'M734 181H830';
    body += svg.g(svg.trace(d3, { cls: 'route', at: 1120, dur: 300 }), { cls: 'z-green' });
    body += svg.ride(d3, { z: 'green', at: 2400, dur: 1200, r: 5 });

    const checks = [
      'Reuses lore_entries — no duplicate table',
      'Adds POST /api/lore-entries matching GET route',
      'Matches the same type enum values from 2.2'
    ];
    body += svg.enter(svg.g(
      svg.rect(830, 12, 610, 338, { cls: 'zone', r: 18 }) +
      svg.rect(830, 12, 6, 338, { cls: 'card-edge', r: 3 }) +
      svg.text(860, 52, 'CONTINUITY CHECK · COMBINED PLAN', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(860, 96, 'One shared schema contract', { cls: 'ws-s-title', anchor: 'start' }) +
      checks.map((line, i) => {
        const cy = 154 + i * 58;
        return svg.circle(876, cy, 12, { cls: 'z-fill' }) +
          svg.text(876, cy + 6, '✓', { cls: 'ws-s-small t-dark' }) +
          svg.text(902, cy + 6, line, { cls: 'ws-s-small', anchor: 'start' });
      }).join(''),
      { cls: 'z-green' }), 1300);

    const qChip = svg.chip(28, 398, 'OPEN QUESTION', { z: 'purple', size: 14, h: 34, pad: 14 });
    body += svg.enter(
      svg.rect(0, 380, 1440, 72, { cls: 'box', r: 14 }) +
      qChip.markup +
      svg.text(28 + qChip.w + 20, 422, 'Answer at least one decision yourself: optimistic vs server refresh, duplicate titles, or form position.', { cls: 'ws-s-small', anchor: 'start' }), 1680);

    const label = `${s.title}. Opening Jessica's saved plan while running David's form prompt lets VS Code combine them onto one lore_entries table and POST /api/lore-entries contract.`;
    return head(s, ctx) + svg.scene(1440, 464, label, body, 'plan-continuity');
  };

  /* Slide 17: ex-2-4-explain — Combined .prompt.md → Agent Mode 4-step sequence + Human Monitor + Payoff */
  const executionHandoff = (s, ctx) => {
    let body = svg.enter(
      svg.rect(0, 0, 1440, 260, { cls: 'box ws-window', r: 20 }) +
      svg.path('M0 54H1440', { cls: 'wire faint' }) +
      [30, 52, 74].map((x) => svg.circle(x, 27, 6, { cls: 'ws-dot' })).join('') +
      svg.text(104, 34, 'Agent mode · /universe-dashboard-plan.prompt.md', { cls: 'ws-s-code t-mono', anchor: 'start' }) +
      svg.text(1410, 34, 'DEPENDENCY-SAFE EXECUTION', { cls: 'ws-s-tag t-mono t-muted', anchor: 'end' }), 80);

    const steps = [
      { n: '1', title: 'Migration', detail: 'Create lore_entries table', z: 'orange' },
      { n: '2', title: 'API Routes', detail: 'GET & POST /api/lore-entries', z: 'red' },
      { n: '3', title: 'Lore Page', detail: '/lore grid + add form', z: 'purple' },
      { n: '4', title: 'Homepage', detail: '5th Lore card + live count', z: 'green' }
    ];
    steps.forEach((st, i) => {
      const x = 32 + i * 350;
      const w = 326;
      const y = 80;
      if (i > 0) {
        const d = `M${x - 24} ${y + 78}H${x}`;
        body += svg.g(svg.trace(d, { cls: 'route', at: 480 + i * 180, dur: 260 }), { cls: `z-${st.z}` });
        body += svg.ride(d, { z: st.z, at: 1800 + i * 240, dur: 1300, r: 5 });
      }
      body += svg.pop(svg.g(
        svg.rect(x, y, w, 152, { cls: 'zone', r: 14 }) +
        svg.rect(x, y, w, 5, { cls: 'card-edge', r: 2 }) +
        svg.circle(x + 38, y + 44, 18, { cls: 'z-fill' }) +
        svg.text(x + 38, y + 51, st.n, { cls: 'ws-s-label t-dark t-mono' }) +
        svg.text(x + 70, y + 52, st.title, { cls: 'ws-s-label', anchor: 'start' }) +
        svg.text(x + 24, y + 112, st.detail, { cls: 'ws-s-code-sm t-mono z-text', anchor: 'start' }),
        { cls: `z-${st.z}` }), 240 + i * 170);
    });

    body += svg.enter(svg.g(
      svg.rect(0, 286, 704, 174, { cls: 'zone', r: 16 }) +
      svg.rect(0, 286, 6, 174, { cls: 'card-edge', r: 3 }) +
      svg.text(28, 326, 'HUMAN OVERSIGHT · WATCH FOR DRIFT', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(28, 366, '•  Wrong table name? Flag it and point back to lore_entries.', { cls: 'ws-s-small', anchor: 'start' }) +
      svg.text(28, 400, '•  Unrequested extras? Decide to accept or revert.', { cls: 'ws-s-small', anchor: 'start' }) +
      svg.text(28, 434, '•  Skipped step? Direct Agent mode back to the roadmap.', { cls: 'ws-s-small', anchor: 'start' }),
      { cls: 'z-amber' }), 1150);

    body += svg.enter(svg.g(
      svg.rect(736, 286, 704, 174, { cls: 'zone', r: 16 }) +
      svg.rect(736, 286, 6, 174, { cls: 'card-edge', r: 3 }) +
      svg.text(764, 326, 'THE PAYOFF · POPULATE YOUR UNIVERSE', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(764, 368, 'Homepage: Characters · Episodes · Seasons · Network · Lore', { cls: 'ws-s-code-sm t-mono', anchor: 'start' }) +
      chipRow(764, 396, ['POST 200 OK', 'Lore count: 0 → 3+', 'Feeds Module 3'], { z: 'green', size: 15, h: 34, gap: 12 }),
      { cls: 'z-green' }), 1420);

    const label = `${s.title}. Agent mode executes migration, API routes, Lore page, and homepage card in sequence while you monitor for drift and populate 3 or more Show Lore entries.`;
    return head(s, ctx) + svg.scene(1440, 472, label, body, 'execution-handoff');
  };

  /* Slide 20: evergreen — Shipped Lore artifacts feed back into ARCHITECTURE.md & copilot-instructions.md */
  const evergreenSync = (s, ctx) => {
    const shipped = ['lore_entries table', 'GET / POST /api/lore-entries', '/lore page & form', '5th homepage stat card'];
    let body = svg.enter(svg.g(
      svg.rect(0, 12, 540, 356, { cls: 'zone', r: 18 }) +
      svg.rect(0, 12, 6, 356, { cls: 'card-edge', r: 3 }) +
      svg.text(28, 52, 'JUST SHIPPED IN MODULE 2', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(28, 96, 'The codebase moved ahead', { cls: 'ws-s-title', anchor: 'start' }) +
      shipped.map((item, i) => {
        const y = 150 + i * 50;
        return svg.circle(44, y, 10, { cls: 'z-fill' }) +
          svg.text(44, y + 5, '+', { cls: 'ws-s-tag t-dark t-mono' }) +
          svg.text(68, y + 6, item, { cls: 'ws-s-code-sm t-mono', anchor: 'start' });
      }).join(''),
      { cls: 'z-green' }), 140);

    const dTop = curve(540, 146, 760, 96);
    const dBot = curve(540, 234, 760, 284);
    body += svg.g(svg.trace(dTop, { cls: 'route', at: 580, dur: 460 }), { cls: 'z-blue' });
    body += svg.g(svg.trace(dBot, { cls: 'route', at: 720, dur: 460 }), { cls: 'z-purple' });
    body += svg.ride(dTop, { z: 'blue', at: 1900, dur: 1500, r: 5 });
    body += svg.ride(dBot, { z: 'purple', at: 2150, dur: 1500, r: 5 });
    body += svg.pop(svg.chip(588, 174, 'update docs', { z: 'orange', size: 15, h: 32, pad: 14 }).markup, 860);

    const targets = [
      { y: 12, file: 'docs/ARCHITECTURE.md', z: 'blue', tag: 'REFRESH SYSTEM MAP', desc: 'Add lore_entries, /api/lore-entries, and /lore so future /plan runs see them.' },
      { y: 202, file: '.github/copilot-instructions.md', z: 'purple', tag: 'CAPTURE PATTERNS', desc: 'Record any new naming or form conventions so future prompts inherit them.' }
    ];
    targets.forEach((t, i) => {
      body += svg.enter(svg.g(
        svg.rect(760, t.y, 680, 166, { cls: 'zone', r: 16 }) +
        svg.rect(760, t.y, 6, 166, { cls: 'card-edge', r: 3 }) +
        svg.text(790, t.y + 42, t.tag, { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
        svg.text(790, t.y + 82, t.file, { cls: 'ws-s-code t-mono', anchor: 'start' }) +
        svg.lines(790, t.y + 118, t.desc, { cls: 'ws-s-small t-muted', anchor: 'start', max: 52, lh: 24 }),
        { cls: `z-${t.z}` }), 1050 + i * 220);
    });

    const label = `${s.title}. Update docs/ARCHITECTURE.md and .github/copilot-instructions.md with the newly shipped Lore table, routes, and page so future plans stay accurate.`;
    return head(s, ctx) + svg.scene(1440, 392, label, body, 'evergreen-sync') + callout(s);
  };

  window.SCENES = {
    'plan-workflow': planWorkflow,
    'foundation-inputs': foundationInputs,
    'plan-vs-todos': planVsTodos,
    'show-swap': showSwap,
    'lore-plan-map': lorePlanMap,
    'plan-continuity': planContinuity,
    'execution-handoff': executionHandoff,
    'evergreen-sync': evergreenSync
  };
})();
