/*
  Modules 3 & 4 Combined: Custom Prompts & Agent Skills — bespoke animated SVG scenes.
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

  /* Slide 5: prompt-anatomy — .prompt.md editor anatomy + 3 live context pillars */
  const promptAnatomy = (s, ctx) => {
    let body = svg.enter(
      svg.rect(0, 8, 720, 444, { cls: 'box ws-window', r: 20 }) +
      svg.path('M0 62H720', { cls: 'wire faint' }) +
      [30, 52, 74].map((x) => svg.circle(x, 35, 6, { cls: 'ws-dot' })).join('') +
      svg.text(104, 42, '.github/prompts/feature-kickoff.prompt.md', { cls: 'ws-s-code t-mono', anchor: 'start' }), 100);

    const blocks = [
      { y: 84, head: 'YAML Frontmatter', line: 'name, description, mode (ask/agent), tools', z: 'orange' },
      { y: 186, head: 'Dynamic Variables', line: '${file}, ${selection}, ${input:featureName}', z: 'purple' },
      { y: 288, head: 'Living Doc Links', line: '[ARCHITECTURE.md] + [copilot-instructions.md]', z: 'green' }
    ];
    blocks.forEach((b, i) => {
      body += svg.enter(svg.g(
        svg.rect(24, b.y, 672, 84, { cls: 'zone', r: 12 }) +
        svg.rect(24, b.y, 5, 84, { cls: 'card-edge', r: 2 }) +
        svg.text(46, b.y + 34, b.head, { cls: 'ws-s-code t-mono z-text', anchor: 'start' }) +
        svg.text(46, b.y + 64, b.line, { cls: 'ws-s-small', anchor: 'start' }),
        { cls: `z-${b.z}` }), 260 + i * 180);
    });

    body += svg.enter(
      svg.rect(24, 392, 672, 46, { cls: 'box', r: 10 }) +
      svg.text(46, 421, 'Invoked on demand via /prompt-name in Copilot Chat', { cls: 'ws-s-small t-muted', anchor: 'start' }), 860);

    const right = [
      { mark: '1', tag: 'WORKSPACE', title: '.github/prompts/', blurb: 'Version-controlled team functions shared via Git.', z: 'orange' },
      { mark: '2', tag: 'PARAMETERS', title: 'Input variables', blurb: 'Same template, fresh inputs on every invocation.', z: 'purple' },
      { mark: '3', tag: 'NO DRIFT', title: 'Relative links', blurb: 'Always reads the latest docs without copy-pasting.', z: 'green' }
    ];
    right.forEach((r, i) => {
      const y = 14 + i * 148;
      const fromY = 126 + i * 102;
      const d = curve(720, fromY, 824, y + 66);
      body += svg.g(svg.trace(d, { cls: 'route', at: 920 + i * 160, dur: 380 }), { cls: `z-${r.z}` });
      body += svg.ride(d, { z: r.z, at: 2100 + i * 240, dur: 1500, r: 5 });
      body += svg.enter(svg.g(
        svg.rect(824, y, 616, 130, { cls: 'zone', r: 16 }) +
        svg.rect(824, y, 6, 130, { cls: 'card-edge', r: 3 }) +
        svg.circle(866, y + 48, 20, { cls: 'z-fill' }) +
        svg.text(866, y + 56, r.mark, { cls: 'ws-s-label t-dark t-mono' }) +
        svg.text(902, y + 40, r.tag, { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
        svg.text(902, y + 72, r.title, { cls: 'ws-s-label', anchor: 'start' }) +
        svg.text(902, y + 106, r.blurb, { cls: 'ws-s-small t-muted', anchor: 'start' }),
        { cls: `z-${r.z}` }), 1100 + i * 180);
    });

    const label = `${s.title}. A prompt file combines YAML frontmatter, dynamic variables, and living doc links into a slash-invoked workspace function.`;
    return head(s, ctx) + svg.scene(1440, 460, label, body, 'prompt-anatomy') + callout(s);
  };

  /* Slide 6: ex-3-1-explain — Surgical /Refresh-Docs loop */
  const refreshDocsFlow = (s, ctx) => {
    const stages = [
      { n: '1', tag: 'CODE CHANGE', title: 'Ship a feature', detail: 'New route, table, or pattern lands in FanHub.', z: 'orange' },
      { n: '2', tag: 'INVOKE', title: '/Refresh-Docs', detail: 'Agent reviews the diff against foundational docs.', z: 'purple' },
      { n: '3', tag: 'SURGICAL DIFF', title: 'Patch only deltas', detail: 'Updates changed sections; leaves accurate text intact.', z: 'green' }
    ];
    let body = '';
    stages.forEach((st, i) => {
      const x = i * 492;
      const w = 456;
      if (i > 0) {
        const d = `M${x - 36} 180H${x}`;
        body += svg.g(svg.trace(d, { cls: 'route', at: 500 + i * 220, dur: 320 }), { cls: `z-${st.z}` });
        body += svg.ride(d, { z: st.z, at: 1900 + i * 260, dur: 1300, r: 5 });
      }
      body += svg.enter(svg.g(
        svg.rect(x, 28, w, 304, { cls: 'zone', r: 18 }) +
        svg.rect(x, 28, w, 6, { cls: 'card-edge', r: 3 }) +
        svg.circle(x + 48, 92, 22, { cls: 'z-fill' }) +
        svg.text(x + 48, 101, st.n, { cls: 'ws-s-num t-dark t-mono' }) +
        svg.text(x + 86, 98, st.tag, { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
        svg.text(x + 28, 174, st.title, { cls: 'ws-s-title', anchor: 'start' }) +
        svg.lines(x + 28, 220, st.detail, { cls: 'ws-s-small t-muted', anchor: 'start', max: 34, lh: 28 }),
        { cls: `z-${st.z}` }), 180 + i * 200);
    });

    const chip = svg.chip(28, 384, 'GUARDRAIL', { z: 'amber', size: 14, h: 34, pad: 14 });
    body += svg.enter(
      svg.rect(0, 366, 1440, 70, { cls: 'box', r: 14 }) +
      chip.markup +
      svg.text(28 + chip.w + 20, 408, 'Explicitly forbid full rewrites — evergreen docs stay lean when only deltas change.', { cls: 'ws-s-small', anchor: 'start' }), 1300);

    const label = `${s.title}. After a code change, /Refresh-Docs reviews the diff and updates only changed sections of ARCHITECTURE.md and copilot-instructions.md.`;
    return head(s, ctx) + svg.scene(1440, 452, label, body, 'refresh-docs-flow');
  };

  /* Slide 9: ex-3-2-explain — One template + two ${input:featureName} values → two structured briefs */
  const variablePrompt = (s, ctx) => {
    let body = svg.enter(svg.g(
      svg.rect(0, 12, 540, 428, { cls: 'box ws-window', r: 20 }) +
      svg.path('M0 64H540', { cls: 'wire faint' }) +
      [30, 52, 74].map((x) => svg.circle(x, 38, 6, { cls: 'ws-dot' })).join('') +
      svg.text(104, 45, 'feature-kickoff.prompt.md', { cls: 'ws-s-code t-mono', anchor: 'start' }) +
      svg.chip(28, 92, '${input:featureName}', { z: 'purple', size: 16, h: 36, pad: 14 }).markup +
      svg.text(28, 170, 'LINKED CONTEXT', { cls: 'ws-s-tag t-mono t-muted', anchor: 'start' }) +
      svg.text(28, 204, '→ ARCHITECTURE.md', { cls: 'ws-s-code-sm t-mono z-text', anchor: 'start' }) +
      svg.text(28, 238, '→ .github/copilot-instructions.md', { cls: 'ws-s-code-sm t-mono z-text', anchor: 'start' }) +
      svg.text(28, 294, 'FIXED 5-PART OUTPUT', { cls: 'ws-s-tag t-mono t-muted', anchor: 'start' }) +
      svg.text(28, 328, '1. Files  ·  2. Patterns  ·  3. Dependencies', { cls: 'ws-s-small', anchor: 'start' }) +
      svg.text(28, 362, '4. Open Questions  ·  5. First PR Scope', { cls: 'ws-s-small', anchor: 'start' }),
      { cls: 'z-purple' }), 140);

    const runs = [
      { y: 12, z: 'orange', arg: '"Lore Quick-Add Form"', detail: 'Surfaces lore_entries, POST endpoint, form state, and counter refresh.' },
      { y: 244, z: 'blue', arg: '"Character Detail Stats Card"', detail: 'Surfaces CharacterDetail page, stats query, card layout, and empty state.' }
    ];
    runs.forEach((r, i) => {
      const d = curve(540, 150 + i * 150, 740, r.y + 98);
      body += svg.g(svg.trace(d, { cls: 'route', at: 620 + i * 200, dur: 440 }), { cls: `z-${r.z}` });
      body += svg.ride(d, { z: r.z, at: 1950 + i * 280, dur: 1500, r: 5 });
      body += svg.enter(svg.g(
        svg.rect(740, r.y, 700, 196, { cls: 'zone', r: 18 }) +
        svg.rect(740, r.y, 6, 196, { cls: 'card-edge', r: 3 }) +
        svg.text(770, r.y + 44, `INVOCATION ${i + 1}`, { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
        svg.text(770, r.y + 88, `/Feature-Kickoff ${r.arg}`, { cls: 'ws-s-code t-mono', anchor: 'start' }) +
        svg.lines(770, r.y + 130, r.detail, { cls: 'ws-s-small t-muted', anchor: 'start', max: 52, lh: 26 }),
        { cls: `z-${r.z}` }), 940 + i * 220);
    });

    const label = `${s.title}. One feature-kickoff prompt with an input variable produces identically structured briefs for two different features.`;
    return head(s, ctx) + svg.scene(1440, 456, label, body, 'variable-prompt');
  };

  /* Slide 12: ex-3-3-explain — ${selection} + universe file → /lore-accuracy-check → catch bad / pass good */
  const canonCheckFlow = (s, ctx) => {
    let body = svg.enter(svg.g(
      svg.rect(0, 12, 460, 196, { cls: 'zone', r: 16 }) +
      svg.rect(0, 12, 6, 196, { cls: 'card-edge', r: 3 }) +
      svg.text(28, 52, 'INPUT 1 · ${selection}', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(28, 94, 'Selected lore entry', { cls: 'ws-s-label', anchor: 'start' }) +
      svg.lines(28, 134, 'Any draft bio or lore card highlighted in the editor.', { cls: 'ws-s-small t-muted', anchor: 'start', max: 34, lh: 26 }),
      { cls: 'z-orange' }), 140);

    body += svg.enter(svg.g(
      svg.rect(0, 236, 460, 196, { cls: 'zone', r: 16 }) +
      svg.rect(0, 236, 6, 196, { cls: 'card-edge', r: 3 }) +
      svg.text(28, 276, 'INPUT 2 · CANON RULES', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(28, 318, 'docs/[show]-universe.md', { cls: 'ws-s-code t-mono', anchor: 'start' }) +
      svg.lines(28, 358, 'Your Module 1 verified characters, locations, and rules.', { cls: 'ws-s-small t-muted', anchor: 'start', max: 34, lh: 26 }),
      { cls: 'z-blue' }), 320);

    const d1 = curve(460, 110, 620, 222);
    const d2 = curve(460, 334, 620, 222);
    body += svg.g(svg.trace(d1, { cls: 'route', at: 580, dur: 380 }), { cls: 'z-orange' });
    body += svg.g(svg.trace(d2, { cls: 'route', at: 680, dur: 380 }), { cls: 'z-blue' });

    body += svg.pop(svg.g(
      svg.rect(560, 152, 260, 140, { cls: 'zone', r: 18 }) +
      svg.text(690, 206, '/lore-accuracy-check', { cls: 'ws-s-code-sm t-mono z-text' }) +
      svg.text(690, 246, 'mode: ask · factual only', { cls: 'ws-s-small t-muted' }),
      { cls: 'z-purple' }), 860);

    const dBad = curve(820, 196, 940, 110);
    const dGood = curve(820, 248, 940, 334);
    body += svg.g(svg.trace(dBad, { cls: 'route', at: 1080, dur: 360 }), { cls: 'z-red' });
    body += svg.g(svg.trace(dGood, { cls: 'route', at: 1180, dur: 360 }), { cls: 'z-green' });
    body += svg.ride(dBad, { z: 'red', at: 2100, dur: 1300, r: 5 });
    body += svg.ride(dGood, { z: 'green', at: 2300, dur: 1300, r: 5 });

    body += svg.enter(svg.g(
      svg.rect(940, 12, 500, 196, { cls: 'zone', r: 16 }) +
      svg.rect(940, 12, 6, 196, { cls: 'card-edge', r: 3 }) +
      svg.text(968, 52, 'BAD ENTRY · FLAGGED', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(968, 94, 'Quotes violation + fix', { cls: 'ws-s-label', anchor: 'start' }) +
      svg.lines(968, 134, 'Catches “University of New Mexico” → corrects to J.P. Wynne High School.', { cls: 'ws-s-small t-muted', anchor: 'start', max: 38, lh: 26 }),
      { cls: 'z-red' }), 1320);

    body += svg.enter(svg.g(
      svg.rect(940, 236, 500, 196, { cls: 'zone', r: 16 }) +
      svg.rect(940, 236, 6, 196, { cls: 'card-edge', r: 3 }) +
      svg.text(968, 276, 'GOOD ENTRY · PASSES CLEANLY', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(968, 318, 'Zero false positives', { cls: 'ws-s-label', anchor: 'start' }) +
      svg.lines(968, 358, 'Confirms accuracy without flagging creative tone or style.', { cls: 'ws-s-small t-muted', anchor: 'start', max: 38, lh: 26 }),
      { cls: 'z-green' }), 1480);

    const label = `${s.title}. Selected lore plus docs/[show]-universe.md feeds /lore-accuracy-check, flagging canon contradictions while passing accurate entries cleanly.`;
    return head(s, ctx) + svg.scene(1440, 448, label, body, 'canon-check-flow');
  };

  /* Slide 16: progressive-loading — 3-level Agent Skill loading funnel */
  const progressiveLoading = (s, ctx) => {
    const levels = [
      { n: '1', tag: 'DISCOVERY · ALWAYS LOADED', title: 'name + description', detail: 'Copilot scans tiny YAML metadata across all installed skills without bloating context.', chip: 'All skills visible', z: 'orange' },
      { n: '2', tag: 'INSTRUCTIONS · ON MATCH', title: 'SKILL.md body', detail: 'When your prompt matches a skill description, Copilot loads its full workflow steps.', chip: '1–2 skills active', z: 'purple' },
      { n: '3', tag: 'RESOURCES · ON DEMAND', title: 'scripts/, templates/, examples/', detail: 'Additional files open only when SKILL.md references them during execution.', chip: 'Zero wasted tokens', z: 'green' }
    ];

    let body = svg.g(svg.trace('M58 68V370', { cls: 'route', at: 200, dur: 900 }), { cls: 'z-orange' });
    body += svg.ride('M58 68V370', { z: 'orange', at: 1800, dur: 2200, r: 5 });

    levels.forEach((l, i) => {
      const y = 14 + i * 144;
      const p = svg.chip(0, 0, l.chip, { z: l.z, size: 15, h: 34, pad: 14 });
      const chipM = svg.chip(1412 - p.w, y + 44, l.chip, { z: l.z, size: 15, h: 34, pad: 14 }).markup;
      body += svg.enter(svg.g(
        svg.rect(108, y, 1332, 122, { cls: 'zone', r: 16 }) +
        svg.rect(108, y, 6, 122, { cls: 'card-edge', r: 3 }) +
        svg.circle(58, y + 61, 24, { cls: 'z-fill' }) +
        svg.text(58, y + 70, l.n, { cls: 'ws-s-num t-dark t-mono' }) +
        svg.text(136, y + 36, l.tag, { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
        svg.text(136, y + 74, l.title, { cls: 'ws-s-label', anchor: 'start' }) +
        svg.text(136, y + 104, l.detail, { cls: 'ws-s-small t-muted', anchor: 'start' }) +
        chipM,
        { cls: `z-${l.z}` }), 240 + i * 220);
    });

    const label = `${s.title}. Three-level progressive disclosure: Level 1 loads metadata always, Level 2 loads SKILL.md on match, and Level 3 opens scripts and examples on demand.`;
    return head(s, ctx) + svg.scene(1440, 444, label, body, 'progressive-loading') + callout(s);
  };

  /* Slide 17: ex-4-1-explain — Skill folder anatomy standardized by make-skill-template */
  const skillScaffold = (s, ctx) => {
    let body = svg.enter(
      svg.rect(0, 12, 660, 432, { cls: 'box ws-window', r: 20 }) +
      svg.path('M0 64H660', { cls: 'wire faint' }) +
      [30, 52, 74].map((x) => svg.circle(x, 38, 6, { cls: 'ws-dot' })).join('') +
      svg.text(104, 45, '.github/skills/<skill-name>/', { cls: 'ws-s-code t-mono', anchor: 'start' }), 100);

    const tree = [
      { y: 102, path: 'SKILL.md', note: 'Required · name, description, workflow', z: 'orange' },
      { y: 186, path: 'scripts/', note: 'Optional · runnable verification scripts', z: 'green' },
      { y: 270, path: 'templates/', note: 'Optional · reusable output skeletons', z: 'purple' },
      { y: 354, path: 'examples/ · resources/', note: 'Optional · patterns & domain facts', z: 'blue' }
    ];
    tree.forEach((t, i) => {
      body += svg.enter(svg.g(
        svg.rect(24, t.y, 612, 68, { cls: 'zone', r: 12 }) +
        svg.rect(24, t.y, 5, 68, { cls: 'card-edge', r: 2 }) +
        svg.text(48, t.y + 30, t.path, { cls: 'ws-s-code t-mono z-text', anchor: 'start' }) +
        svg.text(48, t.y + 55, t.note, { cls: 'ws-s-small t-muted', anchor: 'start' }),
        { cls: `z-${t.z}` }), 240 + i * 160);
    });

    const d = 'M660 228H770';
    body += svg.g(svg.trace(d, { cls: 'route', at: 860, dur: 360 }), { cls: 'z-green' });
    body += svg.ride(d, { z: 'green', at: 2000, dur: 1300, r: 5 });

    body += svg.enter(svg.g(
      svg.rect(770, 12, 670, 432, { cls: 'zone', r: 20 }) +
      svg.rect(770, 12, 6, 432, { cls: 'card-edge', r: 3 }) +
      svg.text(802, 56, 'PORTABLE OPEN STANDARD · AGENTSKILLS.IO', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(802, 102, 'One scaffold, three skills ahead', { cls: 'ws-s-title', anchor: 'start' }) +
      svg.lines(802, 148, 'Installing make-skill-template removes blank-page setup so Exercises 4.2, 4.3, and 4.4 start with valid frontmatter and clean structure.', { cls: 'ws-s-small t-muted', anchor: 'start', max: 48, lh: 28 }) +
      chipRow(802, 266, ['VS Code', 'Copilot CLI', 'Coding Agent'], { z: 'green', size: 16, h: 36, gap: 12 }) +
      svg.path('M802 336H1408', { cls: 'wire faint' }) +
      svg.text(802, 376, 'VERIFY IN VS CODE', { cls: 'ws-s-tag t-mono t-muted', anchor: 'start' }) +
      svg.text(802, 412, 'Command Palette → Chat: Open Customizations', { cls: 'ws-s-code t-mono', anchor: 'start' }),
      { cls: 'z-green' }), 1080);

    const label = `${s.title}. Standard skill folder structure: required SKILL.md plus optional scripts, templates, examples, and resources, portable across VS Code, CLI, and coding agent.`;
    return head(s, ctx) + svg.scene(1440, 456, label, body, 'skill-scaffold');
  };

  /* Slide 20: ex-4-2-explain — character-change-test-workflow skill components */
  const testSkillFlow = (s, ctx) => {
    const parts = [
      { badge: 'TEMPLATE', file: 'character-change-test-template.md', desc: 'Structures changed files, tests to update, tests to add, and regression risks.', z: 'orange' },
      { badge: 'CHECKLIST', file: 'edge-cases.md', desc: 'Checks optional fields, empty arrays, fallback UI, and partial API responses.', z: 'purple' },
      { badge: 'EXAMPLES', file: 'examples/*.test.ts', desc: 'Shows real coverage patterns for new fields and fallback rendering.', z: 'green' }
    ];
    let body = '';
    parts.forEach((p, i) => {
      const x = i * 492;
      const w = 456;
      const chip = svg.chip(x + 26, 36, p.badge, { z: p.z, size: 14, h: 30, pad: 12 });
      body += svg.enter(svg.g(
        svg.rect(x, 12, w, 336, { cls: 'zone', r: 18 }) +
        svg.rect(x, 12, w, 6, { cls: 'card-edge', r: 3 }) +
        chip.markup +
        svg.text(x + 26, 114, p.file, { cls: 'ws-s-code-sm t-mono z-text', anchor: 'start' }) +
        svg.lines(x + 26, 162, p.desc, { cls: 'ws-s-small', anchor: 'start', max: 33, lh: 28 }),
        { cls: `z-${p.z}` }), 180 + i * 180);
    });

    const outChip = svg.chip(28, 392, 'ELENA · 4.2', { z: 'purple', size: 15, h: 34, pad: 14 });
    body += svg.enter(
      svg.rect(0, 374, 1440, 70, { cls: 'box', r: 14 }) +
      outChip.markup +
      svg.text(28 + outChip.w + 20, 416, '“A prompt asks for tests. A skill teaches how to decide which tests and edge cases matter before a PR.”', { cls: 'ws-s-small', anchor: 'start' }), 1000);

    const label = `${s.title}. The character-change-test-workflow skill bundles a review template, an edge-cases checklist, and test examples.`;
    return head(s, ctx) + svg.scene(1440, 458, label, body, 'test-skill-flow');
  };

  /* Slide 23: ex-4-3-explain — Script-backed readiness skill */
  const scriptSkillFlow = (s, ctx) => {
    const steps = [
      { n: '1', tag: 'RUN SCRIPT', title: 'check-character-detail-change.js', detail: 'Inspects diff for UI, API, tests, and doc changes.', z: 'orange' },
      { n: '2', tag: 'APPLY CHECKLIST', title: 'readiness-checklist.md', detail: 'Verifies layers moved together and fallbacks exist.', z: 'purple' },
      { n: '3', tag: 'EMIT REPORT', title: 'Ready / Needs follow-up', detail: 'Formats clear summary matching examples/ready-report.md.', z: 'green' }
    ];
    let body = '';
    steps.forEach((st, i) => {
      const x = i * 492;
      const w = 456;
      if (i > 0) {
        const d = `M${x - 36} 184H${x}`;
        body += svg.g(svg.trace(d, { cls: 'route', at: 500 + i * 200, dur: 320 }), { cls: `z-${st.z}` });
        body += svg.ride(d, { z: st.z, at: 1900 + i * 260, dur: 1300, r: 5 });
      }
      body += svg.enter(svg.g(
        svg.rect(x, 24, w, 320, { cls: 'zone', r: 18 }) +
        svg.rect(x, 24, w, 6, { cls: 'card-edge', r: 3 }) +
        svg.circle(x + 48, 88, 22, { cls: 'z-fill' }) +
        svg.text(x + 48, 97, st.n, { cls: 'ws-s-num t-dark t-mono' }) +
        svg.text(x + 86, 94, st.tag, { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
        svg.text(x + 26, 166, st.title, { cls: 'ws-s-code t-mono', anchor: 'start' }) +
        svg.lines(x + 26, 214, st.detail, { cls: 'ws-s-small t-muted', anchor: 'start', max: 34, lh: 28 }),
        { cls: `z-${st.z}` }), 180 + i * 200);
    });

    const chip = svg.chip(28, 390, 'EVIDENCE FIRST', { z: 'green', size: 14, h: 34, pad: 14 });
    body += svg.enter(
      svg.rect(0, 372, 1440, 70, { cls: 'box', r: 14 }) +
      chip.markup +
      svg.text(28 + chip.w + 20, 414, 'The script gathers deterministic diff signals; Copilot and the team make the readiness decision.', { cls: 'ws-s-small', anchor: 'start' }), 1250);

    const label = `${s.title}. The readiness checker runs a verification script on the diff, applies the checklist, and outputs a ready or needs-follow-up report.`;
    return head(s, ctx) + svg.scene(1440, 456, label, body, 'script-skill-flow');
  };

  /* Slide 26: ex-4-4-explain — Human-authored Show-Lore resources → Citable generation */
  const loreSkillResources = (s, ctx) => {
    const files = [
      { f: 'resources/characters.md', d: 'Verified bios and character arcs', z: 'orange' },
      { f: 'resources/canon-facts.md', d: 'Truths & common misconceptions', z: 'red' },
      { f: 'resources/seasons.md', d: 'Timeline and major story beats', z: 'purple' },
      { f: 'resources/quotes.md', d: 'Verified dialogue attribution', z: 'blue' }
    ];
    let body = svg.enter(
      svg.text(0, 24, 'HUMAN-AUTHORED RESOURCES · .github/skills/[show]-lore/', { cls: 'ws-s-tag t-mono t-muted', anchor: 'start' }) +
      svg.text(856, 24, 'FIRST-PASS ACCURATE OUTPUT', { cls: 'ws-s-tag t-mono t-muted', anchor: 'start' }), 80);

    files.forEach((f, i) => {
      const y = 48 + i * 102;
      const d = curve(620, y + 42, 856, 246);
      body += svg.g(svg.trace(d, { cls: 'route', at: 560 + i * 140, dur: 420 }), { cls: `z-${f.z}` });
      body += svg.ride(d, { z: f.z, at: 1900 + i * 240, dur: 1600, r: 5 });

      body += svg.enter(svg.g(
        svg.rect(0, y, 620, 84, { cls: 'zone', r: 14 }) +
        svg.rect(0, y, 6, 84, { cls: 'card-edge', r: 3 }) +
        svg.text(28, y + 36, f.f, { cls: 'ws-s-code t-mono z-text', anchor: 'start' }) +
        svg.text(28, y + 66, f.d, { cls: 'ws-s-small t-muted', anchor: 'start' }),
        { cls: `z-${f.z}` }), 160 + i * 150);
    });

    body += svg.enter(svg.g(
      svg.rect(856, 48, 584, 390, { cls: 'zone', r: 20 }) +
      svg.rect(856, 48, 6, 390, { cls: 'card-edge', r: 3 }) +
      svg.text(886, 92, 'SKILL.MD CITATION CONTRACT', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(886, 136, 'Lookup before writing', { cls: 'ws-s-title', anchor: 'start' }) +
      svg.lines(886, 182, 'Copilot consults your four resource files before drafting any bio or lore fact, then cites the file it used.', { cls: 'ws-s-small t-muted', anchor: 'start', max: 42, lh: 28 }) +
      chipRow(886, 290, ['Zero canon drift', 'Explicit citations', 'Passes /lore-accuracy-check'], { z: 'green', size: 15, h: 34, gap: 10 }) +
      svg.text(886, 394, 'Your domain expertise is the input — Copilot scales it.', { cls: 'ws-s-small', anchor: 'start' }),
      { cls: 'z-green' }), 1040);

    const label = `${s.title}. Four human-authored show-lore resource files feed Copilot before generation so every bio is accurate and cited on the first pass.`;
    return head(s, ctx) + svg.scene(1440, 456, label, body, 'lore-skill-resources');
  };

  window.SCENES = {
    'prompt-anatomy': promptAnatomy,
    'refresh-docs-flow': refreshDocsFlow,
    'variable-prompt': variablePrompt,
    'canon-check-flow': canonCheckFlow,
    'progressive-loading': progressiveLoading,
    'skill-scaffold': skillScaffold,
    'test-skill-flow': testSkillFlow,
    'script-skill-flow': scriptSkillFlow,
    'lore-skill-resources': loreSkillResources
  };
})();
