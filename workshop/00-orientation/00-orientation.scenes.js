/*
  Module 0: The Challenge — bespoke animated SVG scenes.
  Matches the warm workshop palette (workshop.css) and WorkshopKit helpers.
*/
(() => {
  const { svg } = window.Kit;
  const { head, callout } = window.WorkshopKit;

  /* Slide 2: before-we-start — Prerequisites checklist + full-day compounding arc */
  const beforeWeStart = (s, ctx) => {
    const needs = [
      { title: 'GitHub Copilot access', detail: 'Individual, Business, or Enterprise account signed in', z: 'orange' },
      { title: 'VS Code + Copilot Chat', detail: 'Recent VS Code with Agent mode enabled', z: 'blue' },
      { title: 'Git + local stack runtime', detail: 'Node, .NET, Java, or Go to run FanHub locally', z: 'green' },
      { title: 'FanHub starter cloned', detail: 'github.com/MSBart2/FanHub ready in your workspace', z: 'purple' }
    ];
    let body = svg.enter(
      svg.text(0, 24, 'WHAT YOU NEED', { cls: 'ws-s-tag t-mono t-muted', anchor: 'start' }) +
      svg.text(720, 24, 'TODAY’S COMPOUNDING ARC (M0 → M6)', { cls: 'ws-s-tag t-mono t-muted', anchor: 'start' }), 80);

    needs.forEach((n, i) => {
      const y = 44 + i * 100;
      body += svg.enter(svg.g(
        svg.rect(0, y, 660, 84, { cls: 'zone', r: 14 }) +
        svg.rect(0, y, 6, 84, { cls: 'card-edge', r: 3 }) +
        svg.circle(36, y + 42, 12, { cls: 'z-fill' }) +
        svg.text(36, y + 47, '✓', { cls: 'ws-s-tag t-dark' }) +
        svg.text(64, y + 36, n.title, { cls: 'ws-s-label', anchor: 'start' }) +
        svg.text(64, y + 66, n.detail, { cls: 'ws-s-small t-muted', anchor: 'start' }),
        { cls: `z-${n.z}` }), 140 + i * 120);
    });

    const arc = [
      { id: 'M0', label: 'Orientation — feel the struggle & set your baseline', z: 'orange' },
      { id: 'M1', label: 'Instructions — system map, repo defaults & path rules', z: 'red' },
      { id: 'M2', label: 'Plan Mode — read-only roadmaps before editing code', z: 'amber' },
      { id: 'M3', label: 'Custom Prompts — reusable /slash functions with variables', z: 'purple' },
      { id: 'M4', label: 'Agent Skills — portable workflows, scripts & lore', z: 'blue' },
      { id: 'M5', label: 'MCP Servers — live database & running API context', z: 'green' },
      { id: 'M6', label: 'Custom Agents — bounded specialist presets & handoffs', z: 'green' }
    ];
    body += svg.g(svg.trace('M756 70V410', { cls: 'route', at: 460, dur: 900 }), { cls: 'z-orange' });
    arc.forEach((m, i) => {
      const y = 44 + i * 57;
      body += svg.enter(svg.g(
        svg.rect(720, y, 720, 48, { cls: 'zone', r: 12 }) +
        svg.circle(756, y + 24, 15, { cls: 'z-fill' }) +
        svg.text(756, y + 30, m.id, { cls: 'ws-s-tag t-dark t-mono' }) +
        svg.text(788, y + 30, m.label, { cls: 'ws-s-small', anchor: 'start' }),
        { cls: `z-${m.z}` }), 380 + i * 100);
    });

    const label = `${s.title}. Four prerequisites on the left and the compounding M0 to M6 workshop arc on the right.`;
    return head(s, ctx) + svg.scene(1440, 444, label, body, 'before-we-start') + callout(s);
  };

  /* Slide 6: markdown-medium — 4 Markdown file types as AI collaboration primitives */
  const markdownMedium = (s, ctx) => {
    let body = svg.enter(
      svg.rect(0, 0, 1440, 444, { cls: 'box ws-window', r: 22 }) +
      svg.path('M0 54H1440', { cls: 'wire faint' }) +
      [30, 52, 74].map((x) => svg.circle(x, 27, 6, { cls: 'ws-dot' })).join('') +
      svg.text(104, 34, 'FanHub workspace · Markdown as executable leverage', { cls: 'ws-s-code t-mono', anchor: 'start' }) +
      svg.text(1410, 34, 'PROSE → BEHAVIOR', { cls: 'ws-s-tag t-mono t-muted', anchor: 'end' }), 80);

    const cards = [
      { n: '1', role: 'CODE', file: 'copilot-instructions.md', title: 'Programs defaults', blurb: 'Sets coding standards and team conventions on every request.', z: 'orange' },
      { n: '2', role: 'CONTEXT', file: 'ARCHITECTURE.md', title: 'Maps the system', blurb: 'Gives Copilot stack, folders, and data flow instead of guessing.', z: 'blue' },
      { n: '3', role: 'FUNCTIONS', file: '*.prompt.md', title: 'Repeatable tasks', blurb: 'Turns recurring workflows into invokable slash commands.', z: 'purple' },
      { n: '4', role: 'PROGRAMS', file: '*.agent.md', title: 'Orchestrates steps', blurb: 'Combines tools, skills, and rules into specialist workflows.', z: 'green' }
    ];

    cards.forEach((c, i) => {
      const x = 32 + i * 350;
      const w = 326;
      const y = 84;
      const h = 328;
      if (i > 0) {
        const d = `M${x - 24} ${y + 164}H${x}`;
        body += svg.g(svg.trace(d, { cls: 'route', at: 500 + i * 160, dur: 260 }), { cls: `z-${c.z}` });
        body += svg.ride(d, { z: c.z, at: 1800 + i * 240, dur: 1400, r: 5 });
      }
      const chip = svg.chip(x + 24, y + 178, c.file, { z: c.z, size: 14, h: 30, pad: 12 });
      body += svg.enter(svg.g(
        svg.rect(x, y, w, h, { cls: 'zone', r: 16 }) +
        svg.rect(x, y, w, 6, { cls: 'card-edge', r: 3 }) +
        svg.circle(x + 48, y + 54, 22, { cls: 'z-fill' }) +
        svg.text(x + 48, y + 63, c.n, { cls: 'ws-s-num t-dark t-mono' }) +
        svg.text(x + 86, y + 48, c.role, { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
        svg.text(x + 24, y + 128, c.title, { cls: 'ws-s-title', anchor: 'start' }) +
        chip.markup +
        svg.lines(x + 24, y + 244, c.blurb, { cls: 'ws-s-small t-muted', anchor: 'start', max: 27, lh: 26 }),
        { cls: `z-${c.z}` }), 220 + i * 160);
    });

    const label = `${s.title}. Four Markdown roles: instructions program defaults, architecture maps context, prompts act as functions, and agents orchestrate multi-step programs.`;
    return head(s, ctx) + svg.scene(1440, 456, label, body, 'markdown-medium') + callout(s);
  };

  /* Slide 8: five-principles — 5 non-overlapping meta-habits for AI-assisted software delivery */
  const fivePrinciples = (s, ctx) => {
    const items = [
      { n: '1', name: 'Context Is Everything', desc: 'Put team knowledge in the repo and point Copilot at the exact files or live data each task needs.', chip: 'Right context', z: 'orange' },
      { n: '2', name: 'Specify Intent & “Done”', desc: 'State the outcome, constraints, and acceptance criteria plainly — let AI draft the syntax.', chip: 'WHAT + criteria', z: 'red' },
      { n: '3', name: 'Scope & Plan First', desc: 'Map files, dependencies, and open questions in small slices before touching code.', chip: 'Plan first', z: 'purple' },
      { n: '4', name: 'Verify With Evidence', desc: 'Copilot proposes, you decide — back human review with tests, scripts, and live checks.', chip: 'Prove it works', z: 'blue' },
      { n: '5', name: 'Encode What Repeats', desc: 'Turn recurring prompts or review fixes into instructions, prompts, skills, or agents.', chip: 'Compound it', z: 'green' }
    ];

    let body = '';
    items.forEach((p, i) => {
      const y = 6 + i * 90;
      const pill = svg.chip(0, 0, p.chip, { z: p.z, size: 14, h: 32, pad: 14 });
      const chipMarkup = svg.chip(1414 - pill.w, y + 22, p.chip, { z: p.z, size: 14, h: 32, pad: 14 }).markup;
      body += svg.enter(svg.g(
        svg.rect(0, y, 1440, 76, { cls: 'zone', r: 14 }) +
        svg.rect(0, y, 6, 76, { cls: 'card-edge', r: 3 }) +
        svg.circle(44, y + 38, 19, { cls: 'z-fill' }) +
        svg.text(44, y + 45, p.n, { cls: 'ws-s-label t-dark t-mono' }) +
        svg.text(84, y + 46, p.name, { cls: 'ws-s-label', anchor: 'start' }) +
        svg.text(430, y + 46, p.desc, { cls: 'ws-s-small t-muted', anchor: 'start' }) +
        chipMarkup,
        { cls: `z-${p.z}` }), 120 + i * 140);
    });

    const label = `${s.title}. Five habits: Context Is Everything, Specify Intent and Done, Scope and Plan First, Verify With Evidence, and Encode What Repeats.`;
    return head(s, ctx) + svg.scene(1440, 456, label, body, 'five-principles') + callout(s);
  };

  /* Slide 8: customization-map — 5 Copilot customization surfaces side by side */
  const customizationMap = (s, ctx) => {
    const cols = [
      { mod: 'M1', name: 'Repo Rules', file: 'copilot-instructions', trigger: 'Always on', best: 'Project basics & team defaults', z: 'orange' },
      { mod: 'M1', name: 'Path Rules', file: '*.instructions.md', trigger: 'applyTo glob', best: 'Layer, language, or file-type rules', z: 'red' },
      { mod: 'M3', name: 'Prompts', file: '*.prompt.md', trigger: '/prompt-name', best: 'Reusable task templates', z: 'purple' },
      { mod: 'M4', name: 'Skills', file: 'SKILL.md', trigger: 'Auto-loaded', best: 'Domain knowledge & scripts', z: 'blue' },
      { mod: 'M6', name: 'Agents', file: '*.agent.md', trigger: '@agent-name', best: 'Multi-step specialist workflows', z: 'green' }
    ];

    let body = '';
    cols.forEach((c, i) => {
      const x = i * 292;
      const w = 272;
      const modChip = svg.chip(x + 22, 34, c.mod, { z: c.z, size: 14, h: 30, pad: 12 });
      const trigChip = svg.chip(x + 22, 240, c.trigger, { z: c.z, size: 14, h: 32, pad: 12 });
      body += svg.enter(svg.g(
        svg.rect(x, 10, w, 434, { cls: 'zone', r: 16 }) +
        svg.rect(x, 10, w, 6, { cls: 'card-edge', r: 3 }) +
        modChip.markup +
        svg.text(x + 22, 114, c.name, { cls: 'ws-s-title', anchor: 'start' }) +
        svg.text(x + 22, 152, c.file, { cls: 'ws-s-code-sm t-mono z-text', anchor: 'start' }) +
        svg.path(`M${x + 22} 184H${x + w - 22}`, { cls: 'wire faint' }) +
        svg.text(x + 22, 222, 'TRIGGER', { cls: 'ws-s-tag t-mono t-muted', anchor: 'start' }) +
        trigChip.markup +
        svg.text(x + 22, 316, 'BEST FOR', { cls: 'ws-s-tag t-mono t-muted', anchor: 'start' }) +
        svg.lines(x + 22, 350, c.best, { cls: 'ws-s-small', anchor: 'start', max: 21, lh: 26 }),
        { cls: `z-${c.z}` }), 140 + i * 140);
    });

    const label = `${s.title}. Five customization surfaces: Repo Rules (always on), Path Rules (applyTo), Prompts (/prompt), Skills (auto-loaded), and Agents (@agent).`;
    return head(s, ctx) + svg.scene(1440, 456, label, body, 'customization-map') + callout(s);
  };

  /* Slide 9: ex-0-1-explain — 4-step setup lane */
  const setupChecklist = (s, ctx) => {
    const steps = [
      { n: '1', tag: 'CLONE', title: 'Get FanHub', detail: 'Clone MSBart2/FanHub and open in VS Code.', z: 'orange' },
      { n: '2', tag: 'STACK', title: 'Pick flavor', detail: 'Choose Node, .NET, Java, or Go closest to your day job.', z: 'blue' },
      { n: '3', tag: 'THEME', title: 'Pick your show', detail: 'The Office, Stranger Things, Breaking Bad, or any favorite.', z: 'purple' },
      { n: '4', tag: 'VERIFY', title: 'Run locally', detail: 'Start the dev server and confirm Copilot Chat is active.', z: 'green' }
    ];

    let body = '';
    steps.forEach((st, i) => {
      const x = i * 366;
      const w = 342;
      if (i > 0) {
        const d = `M${x - 24} 200H${x}`;
        body += svg.g(svg.trace(d, { cls: 'route', at: 460 + i * 160, dur: 260 }), { cls: `z-${st.z}` });
        body += svg.ride(d, { z: st.z, at: 1800 + i * 240, dur: 1300, r: 5 });
      }
      body += svg.enter(svg.g(
        svg.rect(x, 40, w, 316, { cls: 'zone', r: 18 }) +
        svg.rect(x, 40, w, 6, { cls: 'card-edge', r: 3 }) +
        svg.circle(x + 48, 102, 22, { cls: 'z-fill' }) +
        svg.text(x + 48, 111, st.n, { cls: 'ws-s-num t-dark t-mono' }) +
        svg.text(x + 86, 108, st.tag, { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
        svg.text(x + 26, 184, st.title, { cls: 'ws-s-title', anchor: 'start' }) +
        svg.lines(x + 26, 228, st.detail, { cls: 'ws-s-small t-muted', anchor: 'start', max: 27, lh: 28 }),
        { cls: `z-${st.z}` }), 180 + i * 160);
    });

    const chip = svg.chip(28, 402, 'TIP', { z: 'amber', size: 14, h: 32, pad: 14 });
    body += svg.enter(
      svg.rect(0, 384, 1440, 68, { cls: 'box', r: 14 }) +
      chip.markup +
      svg.text(28 + chip.w + 20, 425, 'If the local server throws an error, paste it straight into Copilot Chat — first live test.', { cls: 'ws-s-small', anchor: 'start' }), 1300);

    const label = `${s.title}. Four setup steps: clone FanHub, pick your stack flavor, choose your TV show theme, and run the local server with Copilot active.`;
    return head(s, ctx) + svg.scene(1440, 464, label, body, 'setup-checklist');
  };

  /* Slide 13: ex-0-2-explain — 5 Copilot harness context mechanisms */
  const contextToolkit = (s, ctx) => {
    const tools = [
      { token: '#file / @file', when: 'Attach a known file or folder', ex: '#schema.sql or drag-and-drop (+)', z: 'orange' },
      { token: '#selection', when: 'Focus on highlighted editor code', ex: 'Explain edge cases in #selection', z: 'blue' },
      { token: 'Plain English', when: 'Repo search & overview (auto-tools)', ex: 'Where is auth configured in this repo?', z: 'purple' },
      { token: 'Direct URLs', when: 'External docs, Issues, or PRs', ex: 'Paste https://react.dev/... or PR link', z: 'green' },
      { token: 'Images / Paste', when: 'UI mockups, screenshots, stack traces', ex: '+ Screenshot Window / paste error block', z: 'amber' }
    ];

    let body = '';
    tools.forEach((t, i) => {
      const y = 6 + i * 90;
      const tok = svg.chip(28, y + 20, t.token, { z: t.z, size: 16, h: 36, pad: 16 });
      body += svg.enter(svg.g(
        svg.rect(0, y, 1440, 76, { cls: 'zone', r: 14 }) +
        svg.rect(0, y, 6, 76, { cls: 'card-edge', r: 3 }) +
        tok.markup +
        svg.text(268, y + 46, t.when, { cls: 'ws-s-label', anchor: 'start' }) +
        svg.text(1412, y + 46, t.ex, { cls: 'ws-s-code-sm t-mono z-text', anchor: 'end' }),
        { cls: `z-${t.z}` }), 120 + i * 140);
    });

    const label = `${s.title}. Five Copilot harness context mechanisms: #file or @file for files, #selection for highlighted code, plain English for repo search, direct URLs for docs and GitHub items, and images or pasted errors.`;
    return head(s, ctx) + svg.scene(1440, 462, label, body, 'context-toolkit');
  };

  /* Slide 15: ex-0-3-explain — Unconfigured Copilot → Character Detail prompt → 4 friction signals */
  const theStruggle = (s, ctx) => {
    let body = svg.enter(svg.g(
      svg.rect(0, 12, 540, 444, { cls: 'zone ws-s-dashed', r: 18 }) +
      svg.text(28, 52, 'UNCONFIGURED REPO', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(28, 96, 'Zero context for Copilot', { cls: 'ws-s-title', anchor: 'start' }) +
      svg.text(28, 154, '✕  No docs/ARCHITECTURE.md', { cls: 'ws-s-small t-muted', anchor: 'start' }) +
      svg.text(28, 196, '✕  No .github/copilot-instructions.md', { cls: 'ws-s-small t-muted', anchor: 'start' }) +
      svg.text(28, 238, '✕  Mixed component & API styles', { cls: 'ws-s-small t-muted', anchor: 'start' }) +
      svg.text(28, 280, '✕  Generic placeholder show data', { cls: 'ws-s-small t-muted', anchor: 'start' }) +
      svg.path('M28 326H512', { cls: 'wire faint' }) +
      svg.text(28, 366, 'PROMPT', { cls: 'ws-s-tag t-mono t-muted', anchor: 'start' }) +
      svg.lines(28, 400, '“Add a character detail page with name, photo, bio, and episodes.”', { cls: 'ws-s-small', anchor: 'start', max: 42, lh: 26 }),
      { cls: 'z-red' }), 140);

    const d = 'M540 234H670';
    body += svg.g(svg.trace(d, { cls: 'route', at: 580, dur: 400 }), { cls: 'z-amber' });
    body += svg.pop(svg.chip(556, 186, 'guesses', { z: 'amber', size: 15, h: 32, pad: 14 }).markup, 720);
    body += svg.ride(d, { z: 'amber', at: 1900, dur: 1300, r: 5 });

    const signals = [
      { title: 'Generic content', detail: 'Outputs “John Doe” instead of your show’s characters.' },
      { title: 'Wrong API pattern', detail: 'Invents endpoints or mixes REST and GraphQL.' },
      { title: 'Style mismatch', detail: 'Picks a different CSS or component style from neighbors.' },
      { title: 'Extra retries', detail: 'Requires multiple follow-up prompts to patch guesses.' }
    ];
    body += svg.enter(
      svg.rect(670, 12, 770, 444, { cls: 'box ws-window', r: 20 }) +
      svg.path('M670 66H1440', { cls: 'wire faint' }) +
      [700, 722, 744].map((x) => svg.circle(x, 39, 6, { cls: 'ws-dot' })).join('') +
      svg.text(772, 46, 'Attempt 1 · Observable friction signals', { cls: 'ws-s-code t-mono', anchor: 'start' }), 860);

    signals.forEach((sig, i) => {
      const y = 92 + i * 86;
      body += svg.enter(svg.g(
        svg.rect(696, y, 718, 72, { cls: 'zone', r: 12 }) +
        svg.rect(696, y, 5, 72, { cls: 'card-edge', r: 2 }) +
        svg.text(722, y + 32, sig.title, { cls: 'ws-s-label z-text', anchor: 'start' }) +
        svg.text(722, y + 58, sig.detail, { cls: 'ws-s-small t-muted', anchor: 'start' }),
        { cls: 'z-orange' }), 1040 + i * 150);
    });

    const label = `${s.title}. Unconfigured Copilot guesses on the Character Detail prompt, producing generic content, wrong API patterns, style mismatches, and extra retries.`;
    return head(s, ctx) + svg.scene(1440, 470, label, body, 'the-struggle');
  };

  /* Slide 18: ex-0-4-explain — Old metrics → New metrics → docs/my-success-metrics.md */
  const metricsShift = (s, ctx) => {
    const pairs = [
      ['Lines of code per day', 'Features shipped per week'],
      ['Memorized API signatures', 'Clarity of intent in prompts'],
      ['Being the only expert', 'Knowledge scaled across the team'],
      ['Fast typing speed', 'Fast design thinking']
    ];

    let body = svg.enter(
      svg.text(0, 24, 'OLD METRICS', { cls: 'ws-s-tag t-mono t-muted', anchor: 'start' }) +
      svg.text(780, 24, 'NEW METRICS · YOUR NORTH STAR', { cls: 'ws-s-tag t-mono t-muted', anchor: 'start' }), 80);

    pairs.forEach(([oldM, newM], i) => {
      const y = 46 + i * 88;
      const d = `M610 ${y + 34}H780`;
      body += svg.enter(svg.g(
        svg.rect(0, y, 610, 68, { cls: 'zone ws-s-dashed', r: 14 }) +
        svg.text(28, y + 42, `✕  ${oldM}`, { cls: 'ws-s-small t-muted', anchor: 'start' }),
        { cls: 'z-red' }), 140 + i * 140);

      body += svg.g(svg.trace(d, { cls: 'route', at: 460 + i * 140, dur: 300 }), { cls: 'z-green' });
      body += svg.ride(d, { z: 'green', at: 1800 + i * 220, dur: 1200, r: 4 });

      body += svg.enter(svg.g(
        svg.rect(780, y, 660, 68, { cls: 'zone', r: 14 }) +
        svg.rect(780, y, 6, 68, { cls: 'card-edge', r: 3 }) +
        svg.text(808, y + 42, `✓  ${newM}`, { cls: 'ws-s-label', anchor: 'start' }),
        { cls: 'z-green' }), 560 + i * 140);
    });

    const chip = svg.chip(28, 412, 'docs/my-success-metrics.md', { z: 'blue', size: 15, h: 34, pad: 14 });
    body += svg.enter(
      svg.rect(0, 394, 1440, 68, { cls: 'box', r: 14 }) +
      chip.markup +
      svg.text(28 + chip.w + 20, 435, 'Save your persona, three targets, and one honest fear — revisit after every module.', { cls: 'ws-s-small', anchor: 'start' }), 1350);

    const label = `${s.title}. Shift from lines of code, memorized APIs, solo expertise, and typing speed to shipped features, clear intent, scaled knowledge, and fast design thinking.`;
    return head(s, ctx) + svg.scene(1440, 474, label, body, 'metrics-shift');
  };

  window.SCENES = {
    'before-we-start': beforeWeStart,
    'markdown-medium': markdownMedium,
    'five-principles': fivePrinciples,
    'customization-map': customizationMap,
    'setup-checklist': setupChecklist,
    'context-toolkit': contextToolkit,
    'the-struggle': theStruggle,
    'metrics-shift': metricsShift
  };
})();
