/*
  Module 1: Repository Instructions — bespoke animated SVG scenes.
  Uses the warm workshop palette (workshop.css) and WorkshopKit header/callout helpers
  so every concept and explanation slide has a distinct, memorable visual while staying
  visually distinct from tech-talk decks.
*/
(() => {
  const { svg, curve } = window.Kit;
  const { head, callout } = window.WorkshopKit;

  const chipRow = (x, y, items, { z, size = 16, h = 32, gap = 10 } = {}) => {
    let cx = x;
    return items.map((label) => {
      const c = svg.chip(Math.round(cx), y, label, { z, size, h });
      cx += c.w + gap;
      return c.markup;
    }).join('');
  };

  /* Slide 5: quick-start — 4 complementary artifacts built across Module 1 */
  const moduleArtifacts = (s, ctx) => {
    const tones = ['orange', 'red', 'purple', 'blue'];
    let body = svg.enter(
      svg.rect(0, 0, 1440, 446, { cls: 'box ws-window', r: 22 }) +
      svg.path('M0 54H1440', { cls: 'wire faint' }) +
      [30, 52, 74].map((x) => svg.circle(x, 27, 6, { cls: 'ws-dot' })).join('') +
      svg.text(104, 34, 'FanHub workspace · instruction system', { cls: 'ws-s-code t-mono', anchor: 'start' }) +
      svg.text(1410, 34, '4 LAYERED ARTIFACTS', { cls: 'ws-s-tag t-mono t-muted', anchor: 'end' }), 80);

    s.items.forEach((it, i) => {
      const z = tones[i % tones.length];
      const x = 32 + i * 350;
      const w = 326;
      const y = 84;
      const h = 330;
      if (i > 0) {
        const d = `M${x - 24} ${y + 165}H${x}`;
        body += svg.g(svg.trace(d, { cls: 'route', at: 550 + i * 180, dur: 260 }), { cls: `z-${z}` });
        body += svg.ride(d, { z, at: 1800 + i * 260, dur: 1400, r: 5 });
      }
      const fileChip = svg.chip(x + 24, y + 178, it.file, { z, size: 14, h: 30, pad: 12 });
      body += svg.enter(svg.g(
        svg.rect(x, y, w, h, { cls: 'zone', r: 16 }) +
        svg.rect(x, y, w, 6, { cls: 'card-edge', r: 3 }) +
        svg.circle(x + 48, y + 54, 22, { cls: 'z-fill' }) +
        svg.text(x + 48, y + 63, it.mark, { cls: 'ws-s-num t-dark t-mono' }) +
        svg.text(x + 86, y + 48, it.tag.toUpperCase(), { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
        svg.text(x + 24, y + 128, it.title, { cls: 'ws-s-title', anchor: 'start' }) +
        fileChip.markup +
        svg.lines(x + 24, y + 244, it.blurb, { cls: 'ws-s-small t-muted', anchor: 'start', max: 28, lh: 26 }),
        { cls: `z-${z}` }), 220 + i * 170);
    });

    const label = `${s.title}. Four artifacts in order: ${s.items.map((it) => `${it.title} (${it.file}): ${it.blurb}`).join(' ')}`;
    return head(s, ctx) + svg.scene(1440, 456, label, body, 'module-artifacts') + callout(s);
  };

  /* Slide 6: ex-1-0-explain — /init discover → draft → human-review gate → verified baseline */
  const initLoop = (s, ctx) => {
    let body = svg.enter(
      svg.rect(0, 12, 706, 344, { cls: 'wire ws-s-dashed', r: 20 }) +
      svg.text(28, 46, 'COPILOT · AUTOMATED DRAFT', { cls: 'ws-s-tag t-mono t-muted', anchor: 'start' }), 100);

    const leftCards = [
      { x: 26, z: 'orange', n: '1', tag: 'DISCOVER', title: 'Analyze repo', detail: 'Scans folder structure, package files, and existing code patterns.' },
      { x: 386, z: 'purple', n: '2', tag: 'GENERATE', title: 'Draft baseline', detail: 'Creates an initial AGENTS.md or copilot-instructions.md draft.' }
    ];
    leftCards.forEach((c, i) => {
      body += svg.enter(svg.g(
        svg.rect(c.x, 70, 294, 256, { cls: 'zone', r: 16 }) +
        svg.rect(c.x, 70, 294, 6, { cls: 'card-edge', r: 3 }) +
        svg.circle(c.x + 42, 122, 20, { cls: 'z-fill' }) +
        svg.text(c.x + 42, 130, c.n, { cls: 'ws-s-label t-dark t-mono' }) +
        svg.text(c.x + 76, 128, c.tag, { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
        svg.text(c.x + 24, 184, c.title, { cls: 'ws-s-label', anchor: 'start' }) +
        svg.lines(c.x + 24, 224, c.detail, { cls: 'ws-s-small t-muted', anchor: 'start', max: 25, lh: 27 }),
        { cls: `z-${c.z}` }), 260 + i * 260);
    });

    const d1 = 'M320 198H386';
    body += svg.g(svg.trace(d1, { cls: 'route', at: 460, dur: 300 }), { cls: 'z-orange' });
    body += svg.ride(d1, { z: 'orange', at: 2000, dur: 1200, r: 5 });

    const d2 = 'M680 198H876';
    body += svg.g(svg.trace(d2, { cls: 'route', at: 860, dur: 450 }), { cls: 'z-amber' });
    body += svg.ride(d2, { z: 'amber', at: 2400, dur: 1400, r: 5 });

    body += svg.pop(svg.g(
      svg.circle(786, 198, 36, { cls: 'stop' }) +
      svg.text(786, 207, '3', { cls: 'ws-s-num z-text t-mono' }) +
      svg.text(786, 264, 'HUMAN REVIEW', { cls: 'ws-s-tag t-mono z-text' }),
      { cls: 'z-amber' }), 1100);
    body += svg.halo(786, 198, 44, { z: 'amber', at: 1500 });

    const checks = [
      'Keep accurate patterns Copilot found',
      'Fix wrong assumptions or outdated names',
      'Add team judgment only humans know'
    ];
    body += svg.enter(svg.g(
      svg.rect(876, 46, 564, 304, { cls: 'zone', r: 18 }) +
      svg.rect(876, 46, 6, 304, { cls: 'card-edge', r: 3 }) +
      svg.text(906, 86, '3 · REFINE & VERIFY', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(906, 128, 'Team-owned baseline', { cls: 'ws-s-title', anchor: 'start' }) +
      checks.map((line, i) => {
        const cy = 178 + i * 54;
        return svg.circle(922, cy, 13, { cls: 'z-fill' }) +
          svg.text(922, cy + 6, '✓', { cls: 'ws-s-small t-dark' }) +
          svg.text(948, cy + 6, line, { cls: 'ws-s-small', anchor: 'start' });
      }).join(''),
      { cls: 'z-green' }), 1350);

    const cmdChip = svg.chip(28, 398, '/init', { z: 'orange', size: 17, h: 36, pad: 16 });
    body += svg.enter(
      svg.rect(0, 380, 1440, 72, { cls: 'box', r: 14 }) +
      cmdChip.markup +
      svg.text(28 + cmdChip.w + 22, 423, 'Generates a starting draft fast — human inspection decides what ships into the repository.', { cls: 'ws-s-small', anchor: 'start' }), 1750);

    const label = `${s.title}. Copilot analyzes the repository and drafts a baseline; a human review gate refines it into a team-owned baseline.`;
    return head(s, ctx) + svg.scene(1440, 462, label, body, 'init-loop');
  };

  /* Slide 9: architecture — 4-layer colored progression stack */
  const layerStack = (s, ctx) => {
    const tones = ['orange', 'red', 'purple', 'blue'];
    let body = svg.g(svg.trace('M58 58V394', { cls: 'route', at: 200, dur: 900 }), { cls: 'z-orange' });
    body += svg.ride('M58 58V394', { z: 'orange', at: 1800, dur: 2400, r: 5 });

    s.layers.forEach((l, i) => {
      const z = tones[i % tones.length];
      const y = 10 + i * 112;
      const pill = svg.chip(0, 0, l.when, { z, size: 16, h: 36, pad: 16 });
      const px = 1412 - pill.w;
      const chipMarkup = svg.chip(px, y + 30, l.when, { z, size: 16, h: 36, pad: 16 }).markup;
      body += svg.enter(svg.g(
        svg.rect(108, y, 1332, 96, { cls: 'zone', r: 16 }) +
        svg.rect(108, y, 6, 96, { cls: 'card-edge', r: 3 }) +
        svg.circle(58, y + 48, 24, { cls: 'z-fill' }) +
        svg.text(58, y + 57, l.n, { cls: 'ws-s-num t-dark t-mono' }) +
        svg.text(136, y + 42, l.name, { cls: 'ws-s-label', anchor: 'start' }) +
        svg.text(136, y + 74, l.file, { cls: 'ws-s-code t-mono z-text', anchor: 'start' }) +
        svg.text(600, y + 56, l.role, { cls: 'ws-s-small', anchor: 'start' }) +
        chipMarkup,
        { cls: `z-${z}` }), 250 + i * 200);
    });

    const label = `${s.title}. Four layers from broad to specific: ${s.layers.map((l) => `${l.name} (${l.file}) for ${l.when}`).join('; ')}.`;
    return head(s, ctx) + svg.scene(1440, 456, label, body, 'layer-stack') + callout(s);
  };

  /* Slide 10: ex-1-1-explain — Before (unmapped repo) → After (4-hop active-show trace in ARCHITECTURE.md) */
  const requestRoute = (s, ctx) => {
    const beforeItems = [
      'Scans 847 files to guess structure',
      'Conflicting patterns across folders',
      'Show name changes at every layer'
    ];
    let body = svg.enter(svg.g(
      svg.rect(0, 8, 412, 464, { cls: 'zone ws-s-dashed', r: 18 }) +
      svg.text(28, 46, 'BEFORE · NO SYSTEM MAP', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(28, 88, 'Copilot infers from scratch', { cls: 'ws-s-label', anchor: 'start' }) +
      beforeItems.map((t, i) => {
        const y = 140 + i * 74;
        return svg.circle(44, y, 12, { cls: 'stop' }) +
          svg.text(44, y + 6, '✕', { cls: 'ws-s-tag z-text' }) +
          svg.lines(70, y + 6, t, { cls: 'ws-s-small t-muted', anchor: 'start', max: 28, lh: 24 });
      }).join('') +
      svg.path('M28 380H384', { cls: 'wire faint' }) +
      svg.chip(28, 404, 'Every structural question guesses', { z: 'red', size: 15, h: 34, pad: 14 }).markup,
      { cls: 'z-red' }), 120);

    const bridge = 'M412 240H494';
    body += svg.g(svg.trace(bridge, { cls: 'route', at: 500, dur: 380 }), { cls: 'z-orange' });
    body += svg.enter(svg.text(453, 222, 'map it', { cls: 'ws-s-tag t-mono z-text' }), 560, 'z-orange');
    body += svg.ride(bridge, { z: 'orange', at: 2000, dur: 1400, r: 5 });

    body += svg.enter(
      svg.rect(494, 8, 946, 464, { cls: 'box ws-window', r: 20 }) +
      svg.path('M494 62H1440', { cls: 'wire faint' }) +
      [524, 546, 568].map((x) => svg.circle(x, 35, 6, { cls: 'ws-dot' })).join('') +
      svg.text(596, 42, 'docs/ARCHITECTURE.md', { cls: 'ws-s-code t-mono', anchor: 'start' }) +
      svg.text(1412, 42, 'GET /api/quotes/spotlight', { cls: 'ws-s-code t-mono t-muted', anchor: 'end' }), 700);

    const hops = [
      { n: '1', layer: 'Middleware', term: 'req.show', z: 'orange' },
      { n: '2', layer: 'Service', term: 'showService', z: 'red' },
      { n: '3', layer: 'API JSON', term: 'showId', z: 'purple' },
      { n: '4', layer: 'React UI', term: 'activeShow', z: 'blue' }
    ];
    hops.forEach((h, i) => {
      const x = 524 + i * 228;
      const w = 198;
      const y = 96;
      if (i > 0) {
        const d = `M${x - 30} ${y + 84}H${x}`;
        body += svg.g(svg.trace(d, { cls: 'route', at: 1050 + i * 180, dur: 260 }), { cls: `z-${h.z}` });
        body += svg.ride(d, { z: h.z, at: 2300 + i * 240, dur: 1200, r: 4 });
      }
      body += svg.pop(svg.g(
        svg.rect(x, y, w, 174, { cls: 'zone', r: 14 }) +
        svg.rect(x, y, w, 5, { cls: 'card-edge', r: 2 }) +
        svg.circle(x + 36, y + 44, 17, { cls: 'z-fill' }) +
        svg.text(x + 36, y + 51, h.n, { cls: 'ws-s-small t-dark t-mono' }) +
        svg.text(x + 20, y + 102, h.layer, { cls: 'ws-s-label', anchor: 'start' }) +
        svg.text(x + 20, y + 142, h.term, { cls: 'ws-s-code t-mono z-text', anchor: 'start' }),
        { cls: `z-${h.z}` }), 900 + i * 180);
    });

    body += svg.enter(svg.g(
      svg.rect(524, 304, 886, 138, { cls: 'zone', r: 14 }) +
      svg.rect(524, 304, 6, 138, { cls: 'card-edge', r: 3 }) +
      svg.text(554, 342, 'AFTER · CONCISE SYSTEM MAP (UNDER 200 LINES)', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      chipRow(554, 362, ['Tech stack', 'Folder structure', 'Data flow', 'Terminology map'], { z: 'green', size: 16, h: 34, gap: 12 }) +
      svg.text(554, 424, 'Leave out exhaustive implementation detail — point Copilot at the real path instead.', { cls: 'ws-s-small t-muted', anchor: 'start' }),
      { cls: 'z-green' }), 1750);

    const label = `${s.title}. Before ARCHITECTURE.md Copilot guesses across 847 files; after documenting the four request hops from middleware to React UI, structural questions become specific and fast.`;
    return head(s, ctx) + svg.scene(1440, 480, label, body, 'request-route');
  };

  /* Slide 13: ex-1-2-explain — Editor anatomy of .github/copilot-instructions.md + 3 verdict cards */
  const baselineAnatomy = (s, ctx) => {
    let body = svg.enter(
      svg.rect(0, 8, 720, 464, { cls: 'box ws-window', r: 20 }) +
      svg.path('M0 62H720', { cls: 'wire faint' }) +
      [30, 52, 74].map((x) => svg.circle(x, 35, 6, { cls: 'ws-dot' })).join('') +
      svg.text(104, 42, '.github/copilot-instructions.md', { cls: 'ws-s-code t-mono', anchor: 'start' }) +
      svg.text(694, 42, '< 100 LINES', { cls: 'ws-s-tag t-mono t-muted', anchor: 'end' }), 100);

    const blocks = [
      { y: 84, head: '## Code & React', line: 'Use async/await and functional React components.', z: 'orange' },
      { y: 186, head: '## Error handling', line: 'Return structured JSON errors with HTTP status codes.', z: 'red' },
      { y: 288, head: '## Testing & imports', line: 'Jest arrange-act-assert tests; explicit named imports.', z: 'green' }
    ];
    blocks.forEach((b, i) => {
      body += svg.enter(svg.g(
        svg.rect(24, b.y, 672, 84, { cls: 'zone', r: 12 }) +
        svg.rect(24, b.y, 5, 84, { cls: 'card-edge', r: 2 }) +
        svg.text(46, b.y + 34, b.head, { cls: 'ws-s-code t-mono z-text', anchor: 'start' }) +
        svg.text(46, b.y + 64, b.line, { cls: 'ws-s-small', anchor: 'start' }),
        { cls: `z-${b.z}` }), 280 + i * 200);
    });

    body += svg.enter(
      svg.rect(24, 396, 672, 52, { cls: 'box', r: 10 }) +
      svg.text(46, 428, 'Loaded automatically on every GitHub Copilot interaction', { cls: 'ws-s-small t-muted', anchor: 'start' }), 920);

    const verdicts = [
      { mark: 'A', tag: 'REPOSITORY', title: 'Automatic', blurb: 'Loads repo-wide without repeating standards in every prompt.', z: 'orange' },
      { mark: 'B', tag: 'STANDARDS', title: 'Specific', blurb: 'Write concrete directives, never generic “best practices”.', z: 'red' },
      { mark: 'C', tag: 'EVIDENCE', title: 'Testable', blurb: 'Generate an API call and Jest test to prove rules took effect.', z: 'green' }
    ];
    verdicts.forEach((v, i) => {
      const y = 16 + i * 154;
      const fromY = 126 + i * 102;
      const d = curve(720, fromY, 824, y + 66);
      body += svg.g(svg.trace(d, { cls: 'route', at: 950 + i * 180, dur: 400 }), { cls: `z-${v.z}` });
      body += svg.ride(d, { z: v.z, at: 2200 + i * 280, dur: 1600, r: 5 });
      body += svg.enter(svg.g(
        svg.rect(824, y, 616, 134, { cls: 'zone', r: 16 }) +
        svg.rect(824, y, 6, 134, { cls: 'card-edge', r: 3 }) +
        svg.circle(866, y + 48, 20, { cls: 'z-fill' }) +
        svg.text(866, y + 56, v.mark, { cls: 'ws-s-label t-dark t-mono' }) +
        svg.text(902, y + 42, v.tag, { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
        svg.text(902, y + 74, v.title, { cls: 'ws-s-label', anchor: 'start' }) +
        svg.lines(902, y + 106, v.blurb, { cls: 'ws-s-small t-muted', anchor: 'start', max: 48, lh: 24 }),
        { cls: `z-${v.z}` }), 1150 + i * 200);
    });

    const label = `${s.title}. Keep .github/copilot-instructions.md under 100 lines with automatic, specific, testable directives.`;
    return head(s, ctx) + svg.scene(1440, 480, label, body, 'baseline-anatomy');
  };

  /* Slide 16: path-based — Cascading scope funnel from Org → Repo → Path → Directory */
  const scopeRouting = (s, ctx) => {
    const toneMap = { base: 'muted', accent: 'orange', purple: 'purple', human: 'blue' };
    let body = svg.enter(
      svg.text(0, 26, 'BROAD POLICY', { cls: 'ws-s-tag t-mono t-muted', anchor: 'start' }) +
      svg.text(1440, 26, 'MOST SPECIFIC TO ACTIVE FILE', { cls: 'ws-s-tag t-mono t-muted', anchor: 'end' }), 80);

    s.rows.forEach((r, i) => {
      const z = toneMap[r.tone] || 'purple';
      const x = i * 48;
      const y = 48 + i * 106;
      const w = 1440 - x;
      if (i > 0) {
        const px = (i - 1) * 48 + 24;
        const d = `M${px} ${y - 16}V${y + 44}H${x}`;
        body += svg.g(svg.trace(d, { cls: 'route', at: 350 + i * 180, dur: 320 }), { cls: `z-${z}` });
      }
      const scopeChip = svg.chip(x + 24, y + 28, r.scope.toUpperCase(), { z, size: 14, h: 34, pad: 14 });
      body += svg.enter(svg.g(
        svg.rect(x, y, w, 90, { cls: 'zone', r: 15 }) +
        svg.rect(x, y, 6, 90, { cls: 'card-edge', r: 3 }) +
        scopeChip.markup +
        svg.text(x + 216, y + 40, r.need, { cls: 'ws-s-label', anchor: 'start' }) +
        svg.text(x + 216, y + 70, r.why, { cls: 'ws-s-small t-muted', anchor: 'start' }) +
        svg.text(1410, y + 52, r.file, { cls: 'ws-s-code t-mono z-text', anchor: 'end' }),
        { cls: `z-${z}` }), 200 + i * 180);
    });

    const label = `${s.title}. Scope narrows from organization settings to repository instructions, path applyTo rules, and nearest AGENTS.md.`;
    return head(s, ctx) + svg.scene(1440, 474, label, body, 'scope-routing');
  };

  /* Slide 17: ex-1-3-explain — Open editor file routes to matching layer instruction */
  const layerBoundary = (s, ctx) => {
    const cols = [
      {
        x: 0, z: 'purple', tab: 'frontend/src/App.jsx', glob: 'applyTo: "frontend/**"',
        file: 'frontend.instructions.md', title: 'UI sees UI rules',
        include: ['React patterns', 'User-facing errors', 'Accessibility'],
        leave: 'No SQL · No Express middleware · No server auth'
      },
      {
        x: 750, z: 'green', tab: 'backend/routes/characters.js', glob: 'applyTo: "backend/**"',
        file: 'backend.instructions.md', title: 'API sees API rules',
        include: ['REST patterns', 'Parameterized queries', 'HTTP errors'],
        leave: 'No JSX · No React state · No component lifecycle'
      }
    ];

    let body = '';
    cols.forEach((c, i) => {
      const cx = c.x + 345;
      const d = `M${cx} 74V176`;
      body += svg.enter(svg.g(
        svg.rect(c.x + 65, 8, 560, 66, { cls: 'box ws-window', r: 14 }) +
        svg.circle(c.x + 96, 41, 7, { cls: 'z-fill' }) +
        svg.text(c.x + 118, 34, 'OPEN FILE', { cls: 'ws-s-tag t-mono t-muted', anchor: 'start' }) +
        svg.text(c.x + 118, 58, c.tab, { cls: 'ws-s-code t-mono', anchor: 'start' }),
        { cls: `z-${c.z}` }), 140 + i * 240);

      body += svg.g(svg.trace(d, { cls: 'route', at: 460 + i * 240, dur: 380 }), { cls: `z-${c.z}` });
      body += svg.ride(d, { z: c.z, at: 1900 + i * 320, dur: 1500, r: 5 });

      const gChip = svg.chip(0, 0, c.glob, { z: c.z, size: 16, h: 34, pad: 16 });
      body += svg.pop(svg.chip(Math.round(cx - gChip.w / 2), 108, c.glob, { z: c.z, size: 16, h: 34, pad: 16 }).markup, 620 + i * 240);

      body += svg.enter(svg.g(
        svg.rect(c.x, 176, 690, 294, { cls: 'zone', r: 18 }) +
        svg.rect(c.x, 176, 690, 6, { cls: 'card-edge', r: 3 }) +
        svg.text(c.x + 30, 218, c.file, { cls: 'ws-s-code t-mono z-text', anchor: 'start' }) +
        svg.text(c.x + 30, 260, c.title, { cls: 'ws-s-title', anchor: 'start' }) +
        svg.text(c.x + 30, 304, 'ACTIVATES', { cls: 'ws-s-tag t-mono t-muted', anchor: 'start' }) +
        chipRow(c.x + 30, 318, c.include, { z: c.z, size: 16, h: 34, gap: 10 }) +
        svg.path(`M${c.x + 30} 388H${c.x + 660}`, { cls: 'wire faint' }) +
        svg.text(c.x + 30, 422, 'KEPT OUT OF CONTEXT', { cls: 'ws-s-tag t-mono t-muted', anchor: 'start' }) +
        svg.text(c.x + 30, 450, `✕  ${c.leave}`, { cls: 'ws-s-small t-muted', anchor: 'start' }),
        { cls: `z-${c.z}` }), 820 + i * 240);
    });

    const label = `${s.title}. Opening a frontend file matches frontend/** and loads UI rules only; opening a backend route matches backend/** and loads API rules only.`;
    return head(s, ctx) + svg.scene(1440, 480, label, body, 'layer-boundary');
  };

  /* Slide 23: ex-1-5-explain — File-purpose specialized rules (Tests, Docker, Docs) */
  const filePurpose = (s, ctx) => {
    let body = svg.enter(
      svg.rect(0, 4, 1440, 58, { cls: 'box', r: 14 }) +
      svg.text(720, 40, 'One file can be JavaScript, frontend, AND a test — file purpose supplies the sharpest rules.', { cls: 'ws-s-small' }), 100);

    const cols = [
      {
        badge: 'TEST', title: 'Tests', z: 'green', glob: '**/{tests,__tests__,test}/**',
        code: ["test('returns 404 on missing', () => {", '  // Arrange, act, assert', '});'],
        rules: ['Explicit', 'Edge cases', 'Mocks']
      },
      {
        badge: 'DOCKER', title: 'Containers', z: 'amber', glob: '**/Dockerfile*',
        code: ['FROM node:20-slim AS runtime', 'USER node', 'HEALTHCHECK CMD curl -f ...'],
        rules: ['Least privilege', 'Pinned base', 'Health check']
      },
      {
        badge: 'DOCS', title: 'Documentation', z: 'blue', glob: '**/*.md',
        code: ['## Decision', 'Use the terminology map as', 'the shared reference.'],
        rules: ['Audience clear', 'Accurate', 'Actionable']
      }
    ];

    cols.forEach((c, i) => {
      const x = i * 492;
      const w = 456;
      const cx = x + w / 2;
      const d = `M${cx} 62V104`;
      body += svg.g(svg.trace(d, { cls: 'route', at: 320 + i * 160, dur: 280 }), { cls: `z-${c.z}` });

      const badgeChip = svg.chip(x + 24, 128, c.badge, { z: c.z, size: 14, h: 30, pad: 12 });
      body += svg.enter(svg.g(
        svg.rect(x, 104, w, 372, { cls: 'zone', r: 18 }) +
        svg.rect(x, 104, w, 6, { cls: 'card-edge', r: 3 }) +
        badgeChip.markup +
        svg.text(x + 24 + badgeChip.w + 14, 151, c.title, { cls: 'ws-s-title', anchor: 'start' }) +
        svg.text(x + 24, 194, c.glob, { cls: 'ws-s-code t-mono z-text', anchor: 'start' }) +
        svg.rect(x + 24, 214, w - 48, 134, { cls: 'box ws-window', r: 12 }) +
        c.code.map((line, li) => svg.text(x + 38, 250 + li * 34, line, { cls: 'ws-s-code-sm t-mono', anchor: 'start' })).join('') +
        chipRow(x + 24, 384, c.rules, { z: c.z, size: 15, h: 32, gap: 8 }),
        { cls: `z-${c.z}` }), 460 + i * 180);
    });

    const label = `${s.title}. Specialized instructions match Tests, Dockerfiles, and Documentation by file purpose.`;
    return head(s, ctx) + svg.scene(1440, 484, label, body, 'file-purpose');
  };

  /* Slide 26: ex-1-6-explain — Pointer pattern separating engineering rules and domain universe */
  const universePointer = (s, ctx) => {
    const leftRules = ['Coding standards & async/await', 'Error handling & HTTP codes', 'Jest testing conventions'];
    const rightRules = ['Premise & tone of the show', 'Characters (5+ verified bios)', 'Terminology (3+ domain terms)', 'Canon accuracy rules (2+)'];

    let body = svg.enter(svg.g(
      svg.rect(0, 8, 610, 372, { cls: 'box ws-window', r: 20 }) +
      svg.path('M0 60H610', { cls: 'wire faint' }) +
      [30, 52, 74].map((x) => svg.circle(x, 34, 6, { cls: 'ws-dot' })).join('') +
      svg.text(104, 41, '.github/copilot-instructions.md', { cls: 'ws-s-code t-mono', anchor: 'start' }) +
      svg.text(28, 96, 'ENGINEERING RULES', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      leftRules.map((r, i) => {
        const y = 136 + i * 44;
        return svg.circle(42, y, 10, { cls: 'z-fill' }) +
          svg.text(42, y + 5, '✓', { cls: 'ws-s-tag t-dark' }) +
          svg.text(66, y + 6, r, { cls: 'ws-s-small', anchor: 'start' });
      }).join('') +
      svg.rect(24, 286, 562, 70, { cls: 'zone', r: 12 }) +
      svg.rect(24, 286, 5, 70, { cls: 'card-edge', r: 2 }) +
      svg.text(46, 316, '## Universe', { cls: 'ws-s-code t-mono z-text', anchor: 'start' }) +
      svg.text(46, 344, 'See docs/[show]-universe.md for show canon.', { cls: 'ws-s-small', anchor: 'start' }),
      { cls: 'z-orange' }), 140);

    const d = 'M610 321C710 321 710 194 820 194';
    body += svg.g(svg.trace(d, { cls: 'route', at: 700, dur: 520 }), { cls: 'z-blue' });
    body += svg.ride(d, { z: 'blue', at: 2000, dur: 1700, r: 6 });
    body += svg.pop(svg.chip(648, 236, 'pointer link', { z: 'blue', size: 15, h: 32, pad: 14 }).markup, 950);

    body += svg.enter(svg.g(
      svg.rect(820, 8, 620, 372, { cls: 'box ws-window', r: 20 }) +
      svg.path('M820 60H1440', { cls: 'wire faint' }) +
      [850, 872, 894].map((x) => svg.circle(x, 34, 6, { cls: 'ws-dot' })).join('') +
      svg.text(924, 41, 'docs/[show]-universe.md', { cls: 'ws-s-code t-mono', anchor: 'start' }) +
      svg.text(848, 96, 'DOMAIN KNOWLEDGE', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      rightRules.map((r, i) => {
        const y = 136 + i * 54;
        return svg.circle(862, y, 11, { cls: 'z-fill' }) +
          svg.text(862, y + 5, '✓', { cls: 'ws-s-tag t-dark' }) +
          svg.text(888, y + 6, r, { cls: 'ws-s-small', anchor: 'start' });
      }).join(''),
      { cls: 'z-green' }), 1150);

    body += svg.enter(svg.g(
      svg.rect(0, 404, 1440, 68, { cls: 'zone', r: 14 }) +
      svg.rect(0, 404, 6, 68, { cls: 'card-edge', r: 3 }) +
      svg.text(30, 444, 'INDEPENDENTLY MAINTAINABLE', { cls: 'ws-s-tag t-mono z-text', anchor: 'start' }) +
      svg.text(310, 444, 'Engineering standards stay lean; show canon lives in one linked domain reference.', { cls: 'ws-s-small', anchor: 'start' }),
      { cls: 'z-blue' }), 1600);

    const label = `${s.title}. Repository instructions hold engineering rules and point to docs/[show]-universe.md for domain knowledge.`;
    return head(s, ctx) + svg.scene(1440, 480, label, body, 'universe-pointer');
  };

  window.SCENES = {
    'module-artifacts': moduleArtifacts,
    'init-loop': initLoop,
    'layer-stack': layerStack,
    'request-route': requestRoute,
    'baseline-anatomy': baselineAnatomy,
    'scope-routing': scopeRouting,
    'layer-boundary': layerBoundary,
    'file-purpose': filePurpose,
    'universe-pointer': universePointer
  };
})();

