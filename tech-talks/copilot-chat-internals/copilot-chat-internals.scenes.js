/*
  Copilot Chat Internals — deck-only scenes.
  Generic `rows` (labelled evidence rows) and `columns` (three explanation cards), plus two
  product mocks: `logs-tree` (the Logs view in tree mode) and `flow-chart` (the Agent Flow Chart).
  It draws event lists, setting lists, span trees, and comparison rows. Everything else
  uses the shared frames (native/frames.js) and patterns (native/patterns.js).
*/
(() => {
  const { svg, html, wrap, curve } = window.Kit;

  const runInspector = () => {
    let body = svg.enter(
      svg.rect(20, 30, 720, 700, { cls: 'box ci-window', r: 24 }) +
      svg.path('M20 92H740', { cls: 'wire faint' }) +
      [52, 74, 96].map((x) => svg.circle(x, 61, 6, { cls: 'ci-dot' })).join('') +
      svg.text(120, 69, 'Agent Debug Logs', { cls: 'ci-label', anchor: 'start' }) +
      svg.text(708, 68, 'FLOW CHART', { cls: 't-xs t-mono', anchor: 'end' }), 100);

    body += svg.pop(svg.g(
      svg.rect(260, 122, 240, 56, { cls: 'zone', r: 28 }) +
      svg.text(380, 158, '/interrogate', { cls: 'ci-code t-mono z-text' }),
      { cls: 'z-purple' }), 300);
    body += svg.enter(svg.text(244, 157, 'you ask', { cls: 'ci-small t-muted', anchor: 'end' }), 400);
    body += svg.g(svg.trace('M380 178V218', { cls: 'route', at: 550, dur: 300 }), { cls: 'z-purple' });

    body += svg.pop(svg.g(
      svg.rect(240, 218, 280, 84, { cls: 'zone', r: 16 }) +
      svg.text(380, 255, 'Parent agent', { cls: 'ci-label z-text' }) +
      svg.text(380, 284, 'plans · delegates · checks', { cls: 'ci-small t-muted' }),
      { cls: 'z-purple' }), 700);
    body += svg.enter(svg.text(536, 266, 'hands off ×3', { cls: 'ci-small z-text', anchor: 'start' }), 900, 'z-purple');

    const seats = [
      { x: 150, seat: 'panel-1', family: 'GPT', model: 'gpt-6.2-sol', z: 'local' },
      { x: 380, seat: 'panel-2', family: 'Claude', model: 'claude-opus-5.5', z: 'remote' },
      { x: 610, seat: 'panel-3', family: 'Gemini', model: 'gemini-4-hydrogen', z: 'amber' }
    ];
    seats.forEach((p, i) => {
      const out = `M380 302C380 346 ${p.x} 346 ${p.x} 390`;
      const back = `M${p.x} 500V584`;
      body += svg.g(svg.trace(out, { cls: 'route', at: 1000 + i * 120, dur: 500 }), { cls: 'z-purple' });
      body += svg.ride(out, { z: 'purple', at: 2600 + i * 300, dur: 2400 });
      body += svg.pop(svg.g(
        svg.rect(p.x - 104, 390, 208, 110, { cls: 'zone', r: 16 }) +
        svg.text(p.x, 420, p.seat, { cls: 't-xs t-mono' }) +
        svg.text(p.x, 455, p.family, { cls: 'ci-label z-text' }) +
        svg.text(p.x, 484, p.model, { cls: 'ci-model t-mono t-muted' }),
        { cls: `z-${p.z}` }), 1300 + i * 150);
      body += svg.g(svg.trace(back, { cls: 'route', at: 1900 + i * 120, dur: 350 }), { cls: 'z-green' });
      body += svg.ride(back, { z: 'green', at: 3200 + i * 300, dur: 1800 });
    });
    body += svg.enter(
      svg.text(265, 550, 'report back', { cls: 'ci-small z-text' }) +
      svg.text(495, 550, 'report back', { cls: 'ci-small z-text' }), 2100, 'z-green');

    const chips = ['why each decision', 'every handoff', 'every report'];
    const widths = chips.map((c) => svg.chip(0, 0, c, { size: 18, h: 36 }).w);
    const gap = (584 - widths.reduce((a, b) => a + b, 0)) / (chips.length - 1);
    let cx = 88;
    const row = chips.map((c, i) => {
      const chip = svg.chip(Math.round(cx), 636, c, { z: 'green', size: 18, h: 36 });
      cx += widths[i] + gap;
      return chip.markup;
    }).join('');
    body += svg.enter(svg.g(
      svg.rect(60, 584, 640, 116, { cls: 'zone', r: 16 }) +
      svg.rect(60, 584, 6, 116, { cls: 'card-edge', r: 3 }) +
      svg.text(88, 618, 'ONE RECORD YOU CAN READ', { cls: 't-xs t-mono z-text', anchor: 'start' }) +
      row,
      { cls: 'z-green' }), 2300);
    return svg.scene(760, 760,
      'One /interrogate command reaches a parent agent, which hands off to three panel seats on GPT, Claude, and Gemini; every report back lands in one record you can read.',
      body, 'run-inspector');
  };

  const pstackIntro = (s) => {
    let body = svg.enter(
      svg.rect(0, 0, 560, 560, { cls: 'box ci-window', r: 20 }) +
      svg.text(28, 40, 'WHERE IT CAME FROM', { cls: 't-xs t-mono', anchor: 'start' }), 100);
    body += svg.g(svg.trace('M48 86V246', { cls: 'route', at: 300, dur: 700 }), { cls: 'z-purple' });
    s.lineage.forEach((n, i) => {
      const y = 86 + i * 80;
      const last = i === s.lineage.length - 1;
      body += svg.pop(svg.g(
        (last ? svg.rect(24, y - 34, 512, 68, { cls: 'zone', r: 14 }) : '') +
        svg.circle(48, y, last ? 11 : 8, { cls: last ? 'z-fill' : 'ci-dot' }) +
        svg.text(76, y - 4, n.name, { cls: `ci-label ${last ? 'z-text' : ''}`, anchor: 'start' }) +
        svg.text(76, y + 22, n.by, { cls: 'ci-small t-muted', anchor: 'start' }),
        { cls: 'z-purple' }), 400 + i * 250);
    });
    let cx = 28;
    const chips = s.facts.map((f) => {
      const c = svg.chip(cx, 290, f, { z: 'local', size: 17, h: 34 });
      cx += c.w + 12;
      return c.markup;
    }).join('');
    body += svg.enter(chips, 1200);
    body += svg.pop(svg.g(
      svg.rect(24, 352, 512, 188, { cls: 'zone', r: 16 }) +
      svg.rect(24, 352, 6, 188, { cls: 'card-edge', r: 3 }) +
      svg.text(52, 388, s.stat.label, { cls: 't-xs t-mono z-text', anchor: 'start' }) +
      svg.text(52, 482, s.stat.value, { cls: 'ci-stat z-text', anchor: 'start' }) +
      svg.text(292, 446, s.stat.detail[0], { cls: 'ci-small', anchor: 'start' }) +
      svg.text(292, 476, s.stat.detail[1], { cls: 'ci-small t-muted', anchor: 'start' }) +
      svg.text(52, 522, s.stat.source, { cls: 'ci-small t-muted', anchor: 'start' }),
      { cls: 'z-green' }), 1500);

    body += svg.enter(svg.text(600, 40, 'WHY PEOPLE LIKE IT', { cls: 't-xs t-mono', anchor: 'start' }), 1700);
    s.why.forEach((w, i) => {
      const x = 600 + (i % 2) * 430;
      const y = 60 + Math.floor(i / 2) * 260;
      body += svg.enter(svg.g(
        svg.rect(x, y, 410, 240, { cls: 'zone', r: 18 }) +
        svg.rect(x, y, 410, 6, { cls: 'card-edge', r: 3 }) +
        svg.text(x + 28, y + 64, w.icon, { cls: 'ci-icon', anchor: 'start' }) +
        svg.text(x + 28, y + 116, w.title, { cls: 'ci-label z-text', anchor: 'start' }) +
        svg.lines(x + 28, y + 154, w.detail, { cls: 'ci-small', anchor: 'start', max: 34, lh: 27 }),
        { cls: `z-${w.z}` }), 1900 + i * 200);
    });
    return html.head(s) + svg.scene(1440, 560,
      'pstack-ghcp is the Copilot port of Lauren Tan’s pstack: give it a goal and it picks a workflow, splits work across agents on different models, proves the result, and runs locally with no telemetry.',
      body, 'pstack-intro');
  };

  const harnessSunset = (s) => {
    const pts = s.timeline;
    let body = svg.g(svg.trace(`M${pts[0].x} 70H${pts[2].x}`, { cls: 'route', at: 200, dur: 700 }), { cls: 'z-purple' });
    body += svg.enter(svg.path(`M${pts[2].x} 70H${pts[3].x}`, { cls: 'wire ci-dashed' }), 800);
    pts.forEach((p, i) => {
      const end = i === pts.length - 1;
      const now = p.now;
      body += svg.pop(svg.g(
        svg.circle(p.x, 70, end ? 14 : 10, { cls: end || now ? 'z-fill' : 'ci-dot' }) +
        svg.text(p.x, 36, p.when, { cls: `ci-label ${end ? 'z-text' : ''}` }) +
        svg.text(p.x, 112, p.what, { cls: 'ci-small t-muted' }),
        { cls: `z-${end ? 'orange' : 'purple'}` }), 300 + i * 250);
      if (now) body += svg.halo(p.x, 70, 22, { z: 'purple', at: 1200 });
    });

    s.cards.forEach((c, i) => {
      const x = i ? 800 : 0;
      const old = c.z === 'orange';
      body += svg.enter(svg.g(
        svg.rect(x, 160, 640, 250, { cls: 'zone', r: 18 }) +
        svg.rect(x, 160, 640, 6, { cls: 'card-edge', r: 3 }) +
        svg.text(x + 32, 204, c.label, { cls: 't-xs t-mono z-text', anchor: 'start' }) +
        svg.text(x + 32, 250, c.title, { cls: `ci-title ${old ? 't-muted ci-strike' : 'z-text'}`, anchor: 'start' }) +
        svg.lines(x + 32, 292, c.detail, { cls: 'ci-small', anchor: 'start', max: 52, lh: 28 }) +
        svg.chip(x + 32, 354, c.badge, { z: c.z, size: 18, h: 36 }).markup,
        { cls: `z-${c.z}` }), 1500 + i * 400);
    });
    body += svg.g(svg.trace('M652 285H786', { cls: 'route', at: 2000, dur: 400 }), { cls: 'z-purple' });
    body += svg.enter(svg.text(720, 268, s.move, { cls: 'ci-small z-text' }), 2100, 'z-purple');
    body += svg.ride('M652 285H786', { z: 'purple', at: 2500, dur: 1600 });

    body += svg.enter(
      svg.rect(0, 446, 1440, 64, { cls: 'box', r: 14 }) +
      svg.text(720, 486, s.tip, { cls: 'ci-small' }), 2600);
    return html.head(s) + svg.scene(1440, 520,
      'The Local harness was deprecated in VS Code 1.146 and is removed in February 2027; Chat Debug View goes with it, and Agent Debug Logs on the Copilot harness is the tool to learn.',
      body, 'harness-sunset');
  };

  const seatBriefs = (s) => {
    let body = svg.pop(svg.g(
      svg.rect(0, 150, 250, 120, { cls: 'zone', r: 18 }) +
      svg.text(125, 190, s.parent.label, { cls: 't-xs t-mono z-text' }) +
      svg.text(125, 226, s.parent.title, { cls: 'ci-label z-text' }) +
      svg.text(125, 254, s.parent.detail, { cls: 'ci-small t-muted' }),
      { cls: 'z-purple' }), 200);

    s.seats.forEach((p, i) => {
      const y = i * 140;
      const out = curve(250, 210, 330, y + 58);
      const back = curve(1010, y + 58, 1100, 210);
      body += svg.g(svg.trace(out, { cls: 'route', at: 500 + i * 150, dur: 500 }), { cls: 'z-purple' });
      body += svg.ride(out, { z: 'purple', at: 2600 + i * 300, dur: 1800 });
      body += svg.enter(svg.g(
        svg.rect(330, y, 680, 116, { cls: 'zone', r: 16 }) +
        svg.rect(330, y, 6, 116, { cls: 'card-edge', r: 3 }) +
        svg.text(360, y + 38, `${p.seat} · ${p.family}`, { cls: 'ci-label z-text', anchor: 'start' }) +
        svg.text(984, y + 38, p.model, { cls: 'ci-model t-mono t-muted', anchor: 'end' }) +
        svg.text(360, y + 84, p.claim, { cls: 'ci-small', anchor: 'start' }),
        { cls: `z-${p.z}` }), 800 + i * 200);
      body += svg.g(svg.trace(back, { cls: 'route', at: 1700 + i * 150, dur: 450 }), { cls: 'z-green' });
      body += svg.ride(back, { z: 'green', at: 3200 + i * 300, dur: 1800 });
    });

    body += svg.enter(svg.g(
      svg.rect(1100, 40, 340, 340, { cls: 'zone', r: 18 }) +
      svg.rect(1100, 40, 340, 6, { cls: 'card-edge', r: 3 }) +
      svg.text(1130, 84, s.report.label, { cls: 't-xs t-mono z-text', anchor: 'start' }) +
      s.report.fields.map((f, i) =>
        svg.circle(1144, 128 + i * 44, 6, { cls: 'z-fill' }) +
        svg.text(1164, 135 + i * 44, f, { cls: 'ci-small', anchor: 'start' })).join('') +
      svg.path('M1130 300H1410', { cls: 'wire faint' }) +
      svg.text(1130, 340, s.report.leave, { cls: 'ci-small t-muted', anchor: 'start' }),
      { cls: 'z-green' }), 2100);

    const chips = s.rules.map((r) => svg.chip(0, 0, r, { size: 18, h: 36 }).w);
    let cx = 330 + (680 - chips.reduce((a, b) => a + b, 0) - (chips.length - 1) * 16) / 2;
    const row = s.rules.map((r, i) => {
      const c = svg.chip(Math.round(cx), 448, r, { z: 'purple', size: 18, h: 36 }).markup;
      cx += chips[i] + 16;
      return c;
    }).join('');
    body += svg.enter(
      svg.rect(0, 420, 1440, 92, { cls: 'box', r: 14 }) +
      svg.text(32, 472, s.rulesLabel, { cls: 't-xs t-mono', anchor: 'start' }) + row, 2500);

    return html.head(s) + svg.scene(1440, 520,
      'The parent agent writes one brief per panel seat, each with a single claim to prove under the same rules, and every seat reports back in the same four-part format.',
      body, 'seat-briefs');
  };

  const troubleshootHub = (s) => {
    let body = svg.enter(svg.text(0, 24, s.waysLabel, { cls: 't-xs t-mono', anchor: 'start' }), 100);
    s.ways.forEach((w, i) => {
      const y = 60 + i * 120;
      body += svg.enter(
        svg.rect(0, y, 300, 80, { cls: 'box', r: 14 }) +
        svg.text(24, y + 34, w.label, { cls: 'ci-small', anchor: 'start' }) +
        svg.text(24, y + 60, w.detail, { cls: 'ci-model t-mono t-muted', anchor: 'start' }), 200 + i * 150);
      const wire = curve(300, y + 40, 400, 220);
      body += svg.g(svg.trace(wire, { cls: 'route', at: 700 + i * 120, dur: 400 }), { cls: 'z-purple' });
      body += svg.ride(wire, { z: 'purple', at: 2600 + i * 400, dur: 1600 });
    });

    body += svg.pop(svg.g(
      svg.rect(400, 150, 250, 140, { cls: 'zone', r: 20 }) +
      svg.text(525, 205, '/troubleshoot', { cls: 'ci-code t-mono z-text' }) +
      svg.text(525, 240, s.node, { cls: 'ci-small' }) +
      svg.text(525, 266, s.nodeNote, { cls: 'ci-small t-muted' }),
      { cls: 'z-purple' }), 1100);
    body += svg.halo(525, 220, 150, { z: 'purple', at: 1500 });

    s.uses.forEach((u, i) => {
      const x = 760 + (i % 2) * 350;
      const y = (i < 2 ? 0 : 1) * 230 + 10;
      if (i % 2 === 0) {
        const wire = curve(650, 220, 760, y + 100);
        body += svg.g(svg.trace(wire, { cls: 'route', at: 1600 + i * 60, dur: 400 }), { cls: 'z-purple' });
      }
      body += svg.enter(svg.g(
        svg.rect(x, y, 330, 200, { cls: 'zone', r: 16 }) +
        svg.rect(x, y, 330, 6, { cls: 'card-edge', r: 3 }) +
        svg.text(x + 28, y + 64, u.icon, { cls: 'ci-icon', anchor: 'start' }) +
        svg.text(x + 82, y + 58, u.label, { cls: 'ci-label z-text', anchor: 'start' }) +
        svg.lines(x + 28, y + 118, u.question, { cls: 'ci-small', anchor: 'start', max: 28, lh: 28 }),
        { cls: `z-${u.z}` }), 1900 + i * 180);
    });

    return html.head(s) + svg.scene(1440, 450,
      `${s.title}. Open /troubleshoot from ${s.ways.map((w) => w.label).join(', ')}. It ${s.node} and answers four kinds of question: ${s.uses.map((u) => `${u.label}: ${u.question}`).join(' ')}`,
      body, 'troubleshoot-hub');
  };

  const answerAudit = (s) => {
    let body = svg.enter(
      svg.rect(0, 0, 1440, 470, { cls: 'box ci-window', r: 22 }) +
      svg.path('M0 56H1440', { cls: 'wire faint' }) +
      [32, 54, 76].map((x) => svg.circle(x, 28, 6, { cls: 'ci-dot' })).join('') +
      svg.text(104, 36, s.window, { cls: 'ci-label', anchor: 'start' }), 100);

    body += svg.enter(svg.text(30, 96, s.holdsLabel, { cls: 't-xs t-mono z-text', anchor: 'start' }), 300, 'z-green');
    s.holds.forEach((h, i) => {
      const y = 116 + i * 112;
      body += svg.enter(svg.g(
        svg.rect(30, y, 830, 96, { cls: 'zone', r: 14 }) +
        svg.circle(74, y + 48, 20, { cls: 'z-fill' }) +
        svg.text(74, y + 56, '✓', { cls: 'ci-label ci-on' }) +
        svg.text(114, y + 40, h.label, { cls: 'ci-label z-text', anchor: 'start' }) +
        svg.text(114, y + 72, h.detail, { cls: 'ci-small', anchor: 'start' }),
        { cls: 'z-green' }), 500 + i * 220);
    });

    body += svg.enter(svg.text(900, 96, s.checkLabel, { cls: 't-xs t-mono z-text', anchor: 'start' }), 1300, 'z-amber');
    s.checks.forEach((c, i) => {
      const y = 116 + i * 176;
      body += svg.pop(svg.g(
        svg.rect(900, y, 510, 160, { cls: 'zone', r: 14 }) +
        svg.rect(900, y, 6, 160, { cls: 'card-edge', r: 3 }) +
        svg.text(930, y + 30, c.label, { cls: 't-xs t-mono z-text', anchor: 'start' }) +
        svg.text(930, y + 100, c.value, { cls: 'ci-metric z-text', anchor: 'start' }) +
        svg.text(1386, y + 100, c.caption, { cls: 'ci-small t-muted', anchor: 'end' }) +
        svg.text(930, y + 142, `? ${c.question}`, { cls: 'ci-small', anchor: 'start' }),
        { cls: 'z-amber' }), 1500 + i * 300);
      body += svg.halo(1386, y + 30, 10, { z: 'amber', at: 2300 + i * 300 });
    });

    return html.head(s) + svg.scene(1440, 480,
      `${s.title}. Holds up: ${s.holds.map((h) => `${h.label}, ${h.detail}`).join('; ')}. Worth a second look: ${s.checks.map((c) => `${c.label} ${c.value}, ${c.question}`).join('; ')}.`,
      body, 'answer-audit');
  };

  const sharePath = (s) => {
    let body = svg.enter(
      svg.rect(0, 20, 760, 290, { cls: 'wire ci-dashed', r: 20 }) +
      svg.text(30, 54, s.machine, { cls: 't-xs t-mono', anchor: 'start' }), 100);
    const step = (x, w, c, at) => svg.enter(svg.g(
      svg.rect(x, 74, w, 200, { cls: 'zone', r: 16 }) +
      svg.rect(x, 74, w, 6, { cls: 'card-edge', r: 3 }) +
      svg.text(x + 26, 112, c.label, { cls: 't-xs t-mono z-text', anchor: 'start' }) +
      svg.text(x + 26, 152, c.title, { cls: 'ci-label z-text', anchor: 'start' }) +
      c.lines.map((l, i) => svg.text(x + 26, 196 + i * 28, l, { cls: `ci-small ${c.mono && i < 2 ? 't-mono ci-model' : ''}`, anchor: 'start' })).join(''),
      { cls: `z-${c.z}` }), at);
    body += step(30, 290, s.steps[0], 300);
    body += svg.g(svg.trace('M320 174H390', { cls: 'route', at: 700, dur: 300 }), { cls: 'z-purple' });
    body += step(390, 290, s.steps[1], 900);
    body += svg.g(svg.trace('M680 174H900', { cls: 'route', at: 1400, dur: 500 }), { cls: 'z-purple' });
    body += svg.pop(svg.g(
      svg.circle(760, 174, 34, { cls: 'stop' }) +
      svg.text(760, 186, '🔍', { cls: 'ci-label' }) +
      svg.text(760, 240, s.gate, { cls: 'ci-small z-text' }),
      { cls: 'z-orange' }), 1700);
    body += svg.ride('M320 174H390', { z: 'purple', at: 2600, dur: 1200 });
    body += svg.ride('M680 174H900', { z: 'purple', at: 3200, dur: 1400 });
    body += step(900, 540, s.steps[2], 2000);

    const chips = s.travels.map((t) => svg.chip(0, 0, t, { size: 18, h: 36 }).w);
    let cx = 186;
    const row = s.travels.map((t, i) => {
      const c = svg.chip(Math.round(cx), 328, t, { z: 'amber', size: 18, h: 36 }).markup;
      cx += chips[i] + 14;
      return c;
    }).join('');
    body += svg.enter(svg.text(30, 352, s.travelLabel, { cls: 'ci-small t-muted', anchor: 'start' }) + row, 2300);

    const dec = s.collector;
    let dx = 470;
    const decChips = dec.chips.map((t) => {
      const c = svg.chip(Math.round(dx), 422, t, { z: 'orange', size: 18, h: 36 });
      dx += c.w + 14;
      return c.markup;
    }).join('');
    body += svg.enter(svg.g(
      svg.rect(0, 396, 1440, 88, { cls: 'zone', r: 16 }) +
      svg.rect(0, 396, 6, 88, { cls: 'card-edge', r: 3 }) +
      svg.text(30, 430, dec.label, { cls: 't-xs t-mono z-text', anchor: 'start' }) +
      svg.text(30, 462, dec.text, { cls: 'ci-small', anchor: 'start' }) + decChips,
      { cls: 'z-orange' }), 2600);

    return html.head(s) + svg.scene(1440, 490,
      `${s.title}. On your machine: ${s.steps[0].title}, then ${s.steps[1].title}. ${s.gate} before it leaves. A teammate can then ${s.steps[2].title}. ${s.travelLabel} ${s.travels.join(', ')}. ${dec.text}: ${dec.chips.join(', ')}.`,
      body, 'share-path');
  };

  const requestMap = (s) => {
    const inputs = s.columns.slice(0, 2).flatMap((c) => c.items.map((it) => ({ ...it, z: c.z })));
    let body = svg.enter(
      svg.rect(0, 0, 660, 540, { cls: 'box ci-window', r: 20 }) +
      svg.text(28, 38, 'REQUEST TO THE MODEL', { cls: 't-xs t-mono', anchor: 'start' }), 100);
    inputs.forEach((it, i) => {
      const y = 62 + i * 116;
      body += svg.enter(svg.g(
        svg.rect(20, y, 620, 100, { cls: 'zone', r: 12 }) +
        svg.rect(20, y, 5, 100, { cls: 'card-edge', r: 2 }) +
        svg.text(44, y + 32, it.t, { cls: 'ci-label z-text', anchor: 'start' }) +
        svg.lines(44, y + 62, it.d, { cls: 'ci-small t-muted', anchor: 'start', max: 53, lh: 25 }),
        { cls: `z-${it.z}` }), 250 + i * 180);
    });
    body += svg.pop(svg.g(
      svg.circle(845, 270, 72, { cls: 'zone' }) +
      svg.text(845, 278, 'Model', { cls: 'ci-label z-text' }), { cls: 'z-purple' }), 1100);
    body += svg.g(svg.trace('M660 270H773', { cls: 'route', at: 900, dur: 400 }), { cls: 'z-purple' });
    s.columns[2].items.forEach((it, i) => {
      const y = 65 + i * 300;
      body += svg.enter(svg.g(
        svg.rect(1010, y, 430, 145, { cls: 'zone', r: 18 }) +
        svg.text(1038, y + 42, it.t, { cls: 'ci-label z-text', anchor: 'start' }) +
        svg.lines(1038, y + 80, it.d, { cls: 'ci-small', anchor: 'start', max: 33, lh: 27 }),
        { cls: `z-${i ? 'green' : 'purple'}` }), 1400 + i * 700);
    });
    body += svg.g(svg.trace(curve(917, 245, 1010, 140), { cls: 'route', at: 1300, dur: 400 }), { cls: 'z-purple' });
    body += svg.g(svg.trace(curve(1010, 435, 917, 295), { cls: 'route', at: 2400, dur: 450 }), { cls: 'z-green' });
    body += svg.enter(svg.g(svg.path('M998 132L1010 140L998 148', { cls: 'route' }), { cls: 'z-purple' }), 1600);
    body += svg.enter(svg.g(svg.path('M929 287L917 295L929 303', { cls: 'route' }), { cls: 'z-green' }), 2800);
    body += svg.enter(
      svg.text(930, 390, 'next request', { cls: 't-xs t-mono', anchor: 'end' }) +
      svg.text(1225, 268, 'When a tool is called', { cls: 'ci-small t-muted' }) +
      svg.path('M1225 286V342', { cls: 'wire' }) +
      svg.text(1225, 326, '↓', { cls: 'ci-label' }), 1850);
    const label = `${s.title}. A model request contains ${inputs.map((it) => `${it.t}: ${it.d}`).join('. ')}. The model response can request a tool call; the tool response returns in a later model request.`;
    return html.head(s) + svg.scene(1440, 540, label, body, 'request-map') + html.footnote(s.footnote);
  };

  const contextBudget = (s) => {
    let body = svg.enter(
      svg.text(24, 50, 'ONE REQUEST', { cls: 't-sm t-mono t-muted', anchor: 'start' }) +
      svg.rect(0, 82, 1440, 218, { cls: 'box ci-window', r: 24 }), 100);
    s.parts.forEach((p, i) => {
      const x = 20 + i * 284;
      body += svg.enter(svg.g(
        svg.rect(x, 102, 264, 178, { cls: 'zone', r: 14 }) +
        svg.path(`M${x + 24} 135H${x + 70}`, { cls: 'route' }) +
        svg.text(x + 24, 186, p.label, { cls: 'ci-label z-text', anchor: 'start' }) +
        svg.lines(x + 24, 221, p.detail, { cls: 'ci-small t-muted', anchor: 'start', max: 22, lh: 26 }),
        { cls: `z-${p.z}` }), 250 + i * 180);
    });
    body += svg.enter(svg.g(
      svg.rect(1156, 102, 264, 178, { cls: 'zone dashed', r: 14 }) +
      svg.lines(1288, 177, 'Room for the next turn', { cls: 'ci-label t-muted', max: 15, lh: 32 }),
      { cls: 'z-green' }), 1050);
    body += svg.enter(
      svg.path('M36 320V344H1404V320', { cls: 'wire' }) +
      svg.text(720, 383, 'Read the usage reported by Chat’s context indicator', { cls: 'ci-label' }), 1300);
    body += svg.enter(svg.g(
      svg.path('M224 440V500H272V450H224 M238 455H258 M238 468H258 M238 481H250', { cls: 'route' }) +
      svg.text(310, 460, s.action, { cls: 'ci-label z-text', anchor: 'start' }) +
      svg.text(310, 499, s.detail, { cls: 'ci-small', anchor: 'start' }),
      { cls: 'z-local' }), 1600);
    return html.head(s) + svg.scene(1440, 540,
      `${s.title} A bounded request contains ${s.parts.map((p) => p.label).join(', ')} and room for later work. Read actual usage in Chat; ${s.detail}`,
      body, 'context-budget') + html.footnote(s.footnote);
  };

  const historyFold = (s) => {
    let body = svg.enter(
      svg.text(195, 40, 'EARLIER TURNS', { cls: 't-sm t-mono t-muted' }) +
      svg.text(720, 40, 'COMPACTION', { cls: 't-sm t-mono t-muted' }) +
      svg.text(1245, 40, 'CONTINUE', { cls: 't-sm t-mono t-muted' }), 100);
    s.history.forEach((text, i) => {
      const y = 88 + i * 100;
      body += svg.enter(svg.g(
        svg.rect(10, y, 370, 76, { cls: 'zone', r: 12 }) +
        svg.path(`M32 ${y + 22}H74 M32 ${y + 34}H62`, { cls: 'wire' }) +
        svg.text(94, y + 46, text, { cls: 'ci-small', anchor: 'start' }),
        { cls: 'z-local' }), 200 + i * 130);
      body += svg.trace(curve(380, y + 38, 530, 225), { at: 700 + i * 130, dur: 500 });
    });
    body += svg.pop(svg.g(
      svg.rect(530, 120, 380, 210, { cls: 'zone', r: 20 }) +
      svg.lines(564, 168, s.summary, { cls: 'ci-label z-text', anchor: 'start', max: 24, lh: 34 }) +
      svg.lines(564, 261, s.summaryDetail, { cls: 'ci-small t-muted', anchor: 'start', max: 28, lh: 28 }),
      { cls: 'z-purple' }), 1150);
    body += svg.g(svg.trace('M910 225H1055', { cls: 'route', at: 1500, dur: 400 }), { cls: 'z-purple' });
    body += svg.enter(svg.g(
      svg.rect(1055, 120, 380, 210, { cls: 'zone', r: 20 }) +
      svg.text(1087, 166, s.next, { cls: 'ci-label z-text', anchor: 'start' }) +
      svg.text(1087, 207, 'Summary + current turn', { cls: 'ci-small', anchor: 'start' }) +
      svg.path('M1087 234H1403', { cls: 'wire' }) +
      svg.lines(1087, 271, s.constraint, { cls: 'ci-small', anchor: 'start', max: 28, lh: 27 }),
      { cls: 'z-green' }), 1750);
    body += svg.enter(svg.g(
      svg.text(240, 455, 'YOU', { cls: 't-sm t-mono z-text', anchor: 'start' }) +
      svg.text(320, 455, s.action, { cls: 'ci-label', anchor: 'start' }) +
      svg.path('M860 447H1225Q1245 447 1245 427V350', { cls: 'route' }),
      { cls: 'z-orange' }), 2150);
    return html.head(s) + svg.scene(1440, 520,
      `${s.title} ${s.history.join(', ')} condense into ${s.summary}. ${s.summaryDetail} The practitioner explicitly restates: ${s.constraint}`,
      body, 'history-fold') + html.footnote(s.footnote);
  };

  const prefixDiff = (s) => {
    let body = '';
    ['Earlier request', 'Next request'].forEach((label, row) => {
      const y = 80 + row * 185;
      body += svg.enter(svg.lines(0, y + 56, label, { cls: 'ci-label', anchor: 'start', max: 10, lh: 32 }), 100 + row * 650);
      s.components.forEach((name, i) => {
        const x = 200 + i * 310;
        const changed = i === s.change;
        const tone = i < s.change ? 'local' : changed ? (row ? 'orange' : 'purple') : 'remote';
        body += svg.enter(svg.g(
          svg.rect(x, y, 286, 130, { cls: 'zone', r: 14 }) +
          svg.text(x + 24, y + 49, name, { cls: 'ci-label z-text', anchor: 'start' }) +
          svg.text(x + 24, y + 89, changed ? (row ? 'changed definition' : 'original definition') : (i < s.change ? 'unchanged' : 'later component'),
            { cls: 'ci-small t-muted', anchor: 'start' }),
          { cls: `z-${tone}${i > s.change ? ' ci-tail' : ''}` }), 250 + row * 650 + i * 130);
      });
    });
    const boundary = 200 + s.change * 310 - 12;
    body += svg.enter(svg.g(
      svg.path(`M${boundary} 48V418`, { cls: 'route ci-dashed' }) +
      svg.circle(boundary, 418, 6, { cls: 'z-fill' }) +
      svg.text(boundary + 24, 452, s.changeLabel, { cls: 'ci-label z-text', anchor: 'start' }),
      { cls: 'z-orange' }), 1700);
    body += svg.enter(
      svg.path(`M212 422V442H${boundary - 20}V422`, { cls: 'wire' }) +
      svg.text((212 + boundary - 20) / 2, 478, 'Matching prefix', { cls: 'ci-small t-muted' }) +
      svg.text(720, 535, s.action, { cls: 'ci-label' }), 1950);
    return html.head(s) + svg.scene(1440, 570,
      `${s.title} Two requests align by ${s.components.join(', ')}. ${s.changeLabel}; the matching prefix ends there. ${s.action}`,
      body, 'prefix-diff') + html.footnote(s.footnote);
  };

  const handoffMap = (s) => {
    const pz = `z-${s.parentZ || 'local'}`;
    const cz = `z-${s.childZ || 'purple'}`;
    let body = svg.enter(svg.g(
      svg.rect(0, 55, 500, 300, { cls: 'zone', r: 20 }) +
      svg.text(30, 101, s.parentHead || 'Parent conversation', { cls: 'ci-label z-text', anchor: 'start' }) +
      svg.path('M0 126H500', { cls: 'wire' }),
      { cls: pz }), 100);
    s.parent.forEach((text, i) => {
      const y = 155 + i * 60;
      body += svg.enter(svg.g(
        svg.circle(37, y + 12, 5, { cls: 'z-fill' }) +
        svg.text(58, y + 20, text, { cls: 'ci-small', anchor: 'start' }),
        { cls: pz }), 250 + i * 130);
    });
    body += svg.g(svg.trace('M500 207H594', { cls: 'route', at: 750, dur: 400 }), { cls: 'z-purple' });
    body += svg.pop(svg.g(
      svg.rect(594, 92, 276, 246, { cls: 'zone', r: 14 }) +
      svg.text(620, 130, 'ASSIGNMENT', { cls: 't-xs t-mono z-text', anchor: 'start' }) +
      svg.lines(620, 181, s.assignment, { cls: 'ci-label', anchor: 'start', max: 19, lh: 32 }) +
      svg.path('M620 243H844', { cls: 'wire' }) +
      svg.lines(620, 281, s.sourcesPassed, { cls: 'ci-small t-muted', anchor: 'start', max: 21, lh: 26 }),
      { cls: 'z-purple' }), 1050);
    body += svg.g(svg.trace('M870 207H964', { cls: 'route', at: 1350, dur: 400 }), { cls: 'z-purple' });
    const inside = s.messages
      ? s.messages.map((m, i) => {
        const y = 140 + i * 102;
        return svg.rect(984, y, 436, 90, { cls: 'box', r: 12 }) +
          svg.text(1004, y + 26, m.kind, { cls: 't-xs t-mono z-text', anchor: 'start' }) +
          svg.lines(1004, y + 56, m.text, { cls: 'ci-small', anchor: 'start', max: 34, lh: 24 });
      }).join('')
      : svg.lines(994, 184, s.child, { cls: 'ci-label', anchor: 'start', max: 31, lh: 34 }) +
        svg.text(994, 313, s.childNote || 'Inspect what was passed here', { cls: 'ci-small t-muted', anchor: 'start' });
    body += svg.enter(svg.g(
      svg.rect(964, 55, 476, 300, { cls: 'zone', r: 20 }) +
      svg.text(994, 101, s.childHead || 'Reviewer’s own context', { cls: 'ci-label z-text', anchor: 'start' }) +
      svg.path('M964 126H1440', { cls: 'wire' }) + inside,
      { cls: cz }), 1600);
    body += svg.g(svg.trace('M1202 355V439Q1202 459 1182 459H270Q250 459 250 439V375', { cls: 'route', at: 2050, dur: 900 }) +
      svg.path('M242 387L250 375L258 387', { cls: 'route' }), { cls: 'z-green' });
    body += svg.enter(svg.g(
      svg.rect(490, 432, 480, 54, { cls: 'zone', r: 12 }) +
      svg.text(730, 467, s.result, { cls: 'ci-label z-text' }),
      { cls: 'z-green' }), 2800);
    const childText = s.messages ? s.messages.map((m) => `${m.kind}: ${m.text}`).join(' ') : s.child;
    return html.head(s) + svg.scene(1440, 530,
      `${s.title} The parent has ${s.parent.join(', ')}. It sends a bounded assignment: ${s.assignment}, using ${s.sourcesPassed}. The child starts with its own context: ${childText} It returns ${s.result}.`,
      body, 'handoff-map') + html.footnote(s.footnote);
  };

  const sourceCompare = (s) => {
    let body = '';
    s.excerpts.forEach((source, i) => {
      const x = i * 790;
      body += svg.enter(
        svg.rect(x, 50, 650, 265, { cls: 'box ci-window', r: 18 }) +
        svg.path(`M${x} 116H${x + 650}`, { cls: 'wire' }) +
        svg.text(x + 28, 93, source.file, { cls: 'ci-label t-mono', anchor: 'start' }) +
        svg.text(x + 28, 156, source.location, { cls: 'ci-small t-muted', anchor: 'start' }) +
        svg.g(svg.rect(x + 20, 183, 610, 72, { cls: 'zone', r: 10 }) +
          svg.text(x + 40, 227, source.text, { cls: 'ci-code t-mono z-text', anchor: 'start' }),
          { cls: 'z-local' }), 200 + i * 500);
    });
    body += svg.g(svg.trace('M650 219H790', { cls: 'route', at: 1300, dur: 500 }), { cls: 'z-green' });
    body += svg.pop(svg.g(
      svg.circle(720, 219, 28, { cls: 'stop' }) +
      svg.text(720, 228, '=', { cls: 'ci-label z-text' }), { cls: 'z-green' }), 1650);
    body += svg.enter(
      svg.text(720, 407, s.question, { cls: 't-lg' }) +
      svg.g(svg.text(720, 461, s.result, { cls: 'ci-label z-text' }), { cls: 'z-green' }), 1900);
    return html.head(s) + svg.scene(1440, 530,
      `${s.title} ${s.excerpts.map((e) => `${e.file}, ${e.location}: ${e.text}`).join('. ')}. ${s.result}`,
      body, 'source-compare') + html.footnote(s.footnote);
  };

  const telemetryRoute = (s) => {
    let body = svg.enter(
      svg.text(720, 42, s.question, { cls: 't-lg' }) +
      svg.g(svg.rect(0, 92, 580, 350, { cls: 'zone dashed', r: 22 }) +
        svg.text(30, 138, 'ACTIVE HARNESS', { cls: 't-sm t-mono z-text', anchor: 'start' }),
        { cls: 'z-local' }), 100);
    s.spans.forEach((label, i) => {
      const x = i ? 125 : 35, y = 172 + i * 72, width = i ? 350 : 450;
      body += svg.enter(svg.g(
        svg.rect(x, y, width, 54, { cls: 'zone', r: 10 }) +
        svg.rect(x, y, 5, 54, { cls: 'card-edge', r: 2 }) +
        svg.text(x + 22, y + 34, label, { cls: 'ci-small z-text', anchor: 'start' }),
        { cls: `z-${i === 0 ? 'purple' : 'local'}` }), 250 + i * 180);
      if (i) body += svg.path(`M70 226V${y + 27}H113`, { cls: 'wire faint' });
    });
    body += svg.enter(svg.text(30, 412, 'Supported spans and attributes', { cls: 'ci-small t-muted', anchor: 'start' }), 850);
    body += svg.g(svg.trace('M580 267H695', { cls: 'route', at: 1000, dur: 400 }), { cls: 'z-local' });
    body += svg.pop(svg.g(
      svg.path('M752 210L809 267L752 324L695 267Z', { cls: 'stop' }) +
      svg.path('M728 267L746 284L778 248', { cls: 'check' }) +
      svg.text(752, 176, 'TEAM APPROVAL', { cls: 't-sm t-mono z-text' }),
      { cls: 'z-orange' }), 1400);
    s.approvals.forEach((label, i) => {
      body += svg.enter(svg.g(
        svg.circle(682, 372 + i * 37, 4, { cls: 'z-fill' }) +
        svg.text(698, 379 + i * 37, label, { cls: 'ci-small', anchor: 'start' }),
        { cls: 'z-orange' }), 1650 + i * 120);
    });
    body += svg.g(svg.trace('M809 267H950', { cls: 'route', at: 2200, dur: 450 }), { cls: 'z-orange' });
    body += svg.enter(svg.g(
      svg.path('M950 191C950 145 1440 145 1440 191V355C1440 401 950 401 950 355Z', { cls: 'zone' }) +
      svg.path('M950 191C950 237 1440 237 1440 191', { cls: 'wire' }) +
      svg.text(1195, 291, s.collector, { cls: 'ci-label z-text' }) +
      svg.text(1195, 338, s.outcome, { cls: 'ci-small' }),
      { cls: 'z-remote' }), 2550);
    return html.head(s) + svg.scene(1440, 520,
      `${s.title} The team asks: ${s.question} The active harness can send supported ${s.spans.join(', ')} signals. The team approves ${s.approvals.join(', ')} before export to an ${s.collector}. ${s.outcome}.`,
      body, 'telemetry-route') + html.footnote(s.footnote);
  };

  /* Data: rows[{ label, detail?, tag?, z?, tz?, indent?, hl? }], labelW?, tagW?, mono? (labels), monoDetail?, colLabels?[3]. */
  const rows = (s) => {
    const W = 1440;
    const IND = 48;
    const PAD = 24;
    const GAP = 12;
    const LH = 28;
    const L = 22;
    const D = 20;
    const labelW = s.labelW || 340;
    const hasTag = s.rows.some((r) => r.tag);
    const tagW = s.tagW || 230;
    const lPx = s.mono ? L * 0.64 : L * 0.6;
    const dPx = s.monoDetail ? D * 0.64 : D * 0.58;
    let y = 0;
    let body = '';
    if (s.colLabels) {
      const dx = labelW + 16;
      body += svg.text(PAD, 20, s.colLabels[0].toUpperCase(), { cls: 't-xs t-mono', anchor: 'start' }) +
        svg.text(dx, 20, s.colLabels[1].toUpperCase(), { cls: 't-xs t-mono', anchor: 'start' }) +
        (hasTag && s.colLabels[2] ? svg.text(W - 12 - tagW / 2, 20, s.colLabels[2].toUpperCase(), { cls: 't-xs t-mono' }) : '');
      y = 40;
    }
    s.rows.forEach((r, i) => {
      const x = (r.indent || 0) * IND;
      const lMax = Math.max(8, Math.floor((labelW - PAD - 12) / lPx));
      const lLines = wrap(r.label, lMax);
      const dx = x + labelW + 16;
      const dRight = W - (hasTag ? tagW + 36 : PAD);
      const dMax = Math.max(10, Math.floor((dRight - dx) / dPx));
      const dLines = r.detail ? wrap(r.detail, dMax) : [];
      const n = Math.max(lLines.length, dLines.length, 1);
      const h = Math.max(s.rowH || 64, 22 + n * LH + 10);
      const mid = y + h / 2;
      const lY = mid - ((lLines.length - 1) * LH) / 2 + 8;
      const dY = mid - ((dLines.length - 1) * LH) / 2 + 7;
      const tag = r.tag
        ? svg.g(
          svg.rect(W - 12 - tagW, mid - 21, tagW, 42, { cls: 'zone', r: 21 }) +
          svg.text(W - 12 - tagW / 2, mid + 7, r.tag, { cls: 'z-text rw-tag' }),
          { cls: `z-${r.tz || r.z || 'accent'}` })
        : '';
      const row = svg.g(
        svg.rect(x, y, W - x, h, { cls: r.hl ? 'zone' : 'box', r: 14 }) +
        lLines.map((l, k) => svg.text(x + PAD, lY + k * LH, l, { cls: `rw-label${s.mono ? ' t-mono' : ''}`, anchor: 'start' })).join('') +
        dLines.map((l, k) => svg.text(dx, dY + k * LH, l, { cls: `t-muted rw-detail${s.monoDetail ? ' t-mono' : ''}`, anchor: 'start' })).join('') +
        tag,
        { cls: `z-${r.z || 'accent'}` });
      body += svg.enter(row, 300 + 170 * i);
      y += h + GAP;
    });
    const H = y - GAP;
    const label = `${s.title}. ${s.rows.map((r) => `${r.label}${r.detail ? `: ${r.detail}` : ''}${r.tag ? ` (${r.tag})` : ''}`).join('. ')}.`;
    return `${html.head(s)}${svg.scene(W, H, label, body, 'rows')}${html.footnote(s.footnote)}`;
  };

  /* Logs view mock. Data: tree[{ type, z, text, indent?, status?, sz?, hl?, expand? }], filters[{ label, z?, on? }]. */
  const logsTree = (s) => {
    const W = 1440;
    const IND = 46;
    const RH = 46;
    const GAP = 8;
    const TYPE_W = 170;
    let body = '';
    body += svg.enter(
      svg.rect(0, 0, W, 60, { cls: 'box head', r: 14 }) +
      svg.text(24, 38, 'Agent Debug Logs', { cls: 'lt-title', anchor: 'start' }) +
      svg.text(232, 38, '› Logs', { cls: 't-muted lt-title', anchor: 'start' }) +
      (() => {
        let x = W - 24;
        const parts = [];
        const toggle = [{ label: 'Tree', on: s.view !== 'List' }, { label: 'List', on: s.view === 'List' }].reverse();
        toggle.forEach((t) => {
          const c = svg.chip(0, 0, t.label, { size: 16, h: 30 });
          x -= c.w;
          parts.push(svg.chip(x, 15, t.label, { z: t.on ? 'accent' : undefined, size: 16, h: 30, cls: t.on ? '' : 'lt-off' }).markup);
          x -= 8;
        });
        x -= 18;
        [...s.filters].reverse().forEach((f) => {
          const c = svg.chip(0, 0, f.label, { size: 16, h: 30 });
          x -= c.w;
          parts.push(svg.chip(x, 15, f.label, { z: f.z || 'accent', size: 16, h: 30, cls: f.on ? 'lt-on' : 'lt-off' }).markup);
          x -= 8;
        });
        return parts.join('');
      })(), 150);
    let y = 80;
    const stack = [];
    s.tree.forEach((r, i) => {
      const lv = r.indent || 0;
      const x = 16 + lv * IND;
      const mid = y + RH / 2;
      let wires = '';
      if (lv > 0 && stack[lv - 1] !== undefined) {
        const px = 16 + (lv - 1) * IND + 22;
        wires = svg.path(`M${px} ${stack[lv - 1]}L${px} ${mid}L${x} ${mid}`, { cls: 'wire faint' });
      }
      stack[lv] = mid;
      stack.length = lv + 1;
      const type = svg.g(
        svg.rect(x + 10, mid - 15, TYPE_W, 30, { cls: 'chip', r: 8 }) +
        svg.text(x + 10 + TYPE_W / 2, mid + 6, r.type, { cls: 'chip-text lt-type' }),
        { cls: `z-${r.z || 'accent'}` });
      const status = r.status
        ? svg.g(
          svg.rect(W - 130, mid - 15, 110, 30, { cls: 'chip', r: 15 }) +
          svg.text(W - 75, mid + 6, r.status, { cls: 'chip-text lt-type' }),
          { cls: `z-${r.sz || 'green'}` })
        : '';
      const row = svg.g(
        svg.rect(x, y, W - x, RH, { cls: r.hl ? 'zone' : 'box soft', r: 10 }) +
        type +
        svg.text(x + TYPE_W + 30, mid + 7, r.text, { cls: `lt-text${r.mono ? ' t-mono' : ''}`, anchor: 'start' }) +
        status,
        { cls: `z-${r.z || 'accent'}` });
      body += svg.enter(wires + row, 350 + 140 * i);
      y += RH + GAP;
      if (r.expand) {
        const ex = x + IND;
        const h = 34 + r.expand.length * 28;
        body += svg.enter(
          svg.path(`M${x + 22} ${mid + RH / 2}L${x + 22} ${y + h / 2}L${ex} ${y + h / 2}`, { cls: 'wire faint' }) +
          svg.g(svg.rect(ex, y, W - ex, h, { cls: 'zone dashed', r: 10 }) +
            r.expand.map((l, k) => svg.text(ex + 24, y + 30 + k * 28, l, { cls: `lt-exp t-mono${k ? ' t-muted' : ' z-text'}`, anchor: 'start' })).join(''),
          { cls: `z-${r.z || 'accent'}` }),
          350 + 140 * i + 300);
        y += h + GAP;
      }
    });
    const H = y - GAP;
    const entries = s.tree.map((r) => `${r.type}: ${[r.text, r.status, ...(r.expand || [])].filter(Boolean).join('. ')}`);
    const label = `${s.title}. A Logs view in ${s.view === 'List' ? 'list' : 'tree'} mode. ${entries.join('. ')}.`;
    return `${html.head(s)}${svg.scene(W, H, label, body, 'logs-tree')}${html.footnote(s.footnote)}`;
  };

  /* Flow chart mock. Data: nodes[{ id, kind, title, detail?, z, x, y, w?, sel?, err? }], edges[[from, to]], inspect{ head, lines[] }, hints[]. */
  const flowChart = (s) => {
    const W = 1440;
    const NH = 92;
    const byId = Object.fromEntries(s.nodes.map((n) => [n.id, { w: 230, ...n }]));
    let body = '';
    s.edges.forEach(([a, b], i) => {
      const A = byId[a];
      const B = byId[b];
      body += svg.trace(curve(A.x + A.w, A.y + NH / 2, B.x, B.y + NH / 2), { cls: 'wire link', at: 500 + 160 * i, dur: 600 });
    });
    s.nodes.forEach((n0, i) => {
      const n = byId[n0.id];
      const z = n.err ? 'orange' : n.z;
      const chip = svg.chip(n.x + 14, n.y - 15, n.kind, { z, size: 14, h: 28 });
      const node = svg.g(
        svg.rect(n.x, n.y, n.w, NH, { cls: n.sel || n.err ? 'zone' : 'box', r: 14 }) +
        (n.sel ? svg.rect(n.x - 6, n.y - 6, n.w + 12, NH + 12, { cls: 'focus-ring', r: 18 }) : '') +
        chip.markup +
        svg.text(n.x + 18, n.y + 46, n.title, { cls: 'fc-title', anchor: 'start' }) +
        (n.detail ? svg.text(n.x + 18, n.y + 74, n.detail, { cls: 't-muted fc-detail', anchor: 'start' }) : ''),
        { cls: `z-${z}` });
      body += svg.pop(node, 250 + 160 * i);
    });
    const sel = s.nodes.map((n) => byId[n.id]).find((n) => n.sel);
    const ix = 1090;
    const iw = W - ix;
    const iy = 120;
    const ih = 70 + s.inspect.lines.length * 36 + 10;
    body += svg.enter(
      svg.g(
        svg.rect(ix, iy, iw, ih, { cls: 'zone', r: 16 }) +
        svg.text(ix + 22, iy + 42, s.inspect.head, { cls: 'z-text fc-title', anchor: 'start' }) +
        s.inspect.lines.map((l, k) => svg.text(ix + 22, iy + 84 + k * 36, l, { cls: 't-muted fc-detail', anchor: 'start' })).join(''),
        { cls: `z-${sel ? sel.z : 'accent'}` }),
      1700);
    const maxY = Math.max(...s.nodes.map((n) => n.y + NH), iy + ih);
    let hx = 0;
    const hy = maxY + 40;
    const hints = s.hints.map((h, k) => {
      const c = svg.chip(hx, hy, h, { z: k ? 'accent' : 'purple', size: 16, h: 34 });
      hx += c.w + 12;
      return c.markup;
    }).join('');
    body += svg.enter(hints, 1900);
    const H = hy + 34;
    const links = s.edges.map(([from, to]) => `${byId[from].title} connects to ${byId[to].title}`);
    const label = `${s.title}. ${links.join('. ')}. ${s.inspect.lines.join(' ')} ${s.hints.join('. ')}.`;
    return `${html.head(s)}${svg.scene(W, H, label, body, 'flow-chart')}${html.footnote(s.footnote)}`;
  };

  /* Three explanation columns. Data: columns[{ head, z, items[{ t, d?, mono? }] }]. */
  const columns = (s) => {
    const W = 1440;
    const GAP = 28;
    const n = s.columns.length;
    const cw = (W - GAP * (n - 1)) / n;
    const PAD = 24;
    const tMax = Math.floor((cw - PAD * 2) / (21 * 0.56));
    const dMaxSans = Math.floor((cw - PAD * 2) / (21 * 0.55));
    const dMaxMono = Math.floor((cw - PAD * 2) / (16 * 0.61));
    const lineH = 28;
    const laid = s.columns.map((c) => {
      let y = 80;
      const parts = c.items.map((it) => {
        const tl = it.t ? wrap(it.t, tMax) : [];
        const dl = it.d ? wrap(it.d, it.mono ? dMaxMono : dMaxSans) : [];
        const top = y;
        y += (tl.length + dl.length) * lineH + 22;
        return { tl, dl, top, mono: it.mono };
      });
      return { c, parts, h: y };
    });
    const colH = Math.max(...laid.map((l) => l.h));
    const H = colH + (s.band ? 92 : 0);
    let body = '';
    laid.forEach(({ c, parts }, i) => {
      const x = i * (cw + GAP);
      let col = svg.rect(x, 0, cw, colH, { cls: 'zone', r: 18 }) +
        svg.rect(x, 0, cw, 6, { cls: 'card-top', r: 3 }) +
        svg.text(x + PAD, 50, c.head, { cls: 'z-text col-head', anchor: 'start' });
      parts.forEach((p) => {
        col += p.tl.map((l, k) => svg.text(x + PAD, p.top + 20 + k * lineH, l, { cls: 'col-t', anchor: 'start' })).join('') +
          p.dl.map((l, k) => svg.text(x + PAD, p.top + 20 + (p.tl.length + k) * lineH, l, { cls: `t-muted col-d${p.mono ? ' t-mono' : ''}`, anchor: 'start' })).join('');
      });
      body += svg.enter(svg.g(col, { cls: `z-${c.z || 'accent'}` }), 300 + 350 * i);
    });
    if (s.band) {
      const by = colH + 28;
      body += svg.enter(svg.g(
        svg.rect(0, by, W, 64, { cls: 'zone', r: 32 }) +
        svg.circle(40, by + 32, 14, { cls: 'z-fill' }) +
        svg.text(40, by + 39, '!', { cls: 't-dark' }) +
        svg.text(72, by + 40, s.band, { cls: 'z-text band-t', anchor: 'start' }),
        { cls: 'z-accent' }), 300 + 350 * n);
    }
    const label = `${s.title}. ${s.columns.map((c) => `${c.head}: ${c.items.map((it) => `${it.t}${it.d ? ` (${it.d})` : ''}`).join('; ')}`).join('. ')}.${s.band ? ` ${s.band}` : ''}`;
    return `${html.head(s)}${svg.scene(W, H, label, body, 'columns')}${html.footnote(s.footnote)}`;
  };

  /* Claim and its evidence. Data: claim{ who, text }, evidence[{ view, line, note, status }], verdict. */
  const verify = (s) => {
    const W = 1440;
    const CW = 430;
    const EX = 540;
    const EH = 118;
    const EG = 18;
    const stackH = s.evidence.length * EH + (s.evidence.length - 1) * EG;
    const cl = wrap(s.claim.text, 34);
    const ch = 110 + cl.length * 30;
    const cy = (stackH - ch) / 2;
    let body = svg.enter(svg.g(
      svg.rect(0, cy, CW, ch, { cls: 'zone', r: 18 }) +
      svg.rect(0, cy, 6, ch, { cls: 'card-edge', r: 3 }) +
      svg.chip(26, cy + 24, 'claim', { z: 'purple', size: 15, h: 28 }).markup +
      svg.text(26 + 90, cy + 44, s.claim.who, { cls: 'z-text vf-who', anchor: 'start' }) +
      cl.map((l, k) => svg.text(26, cy + 92 + k * 30, l, { cls: 'vf-claim t-mono', anchor: 'start' })).join(''),
      { cls: 'z-purple' }), 200);
    s.evidence.forEach((ev, i) => {
      const y = i * (EH + EG);
      const mid = y + EH / 2;
      const last = i === s.evidence.length - 1;
      const at = 700 + 450 * i;
      body += svg.trace(curve(CW, cy + ch / 2, EX, mid), { cls: 'wire link', at, dur: 500 });
      const st = svg.chip(0, 0, ev.status, { size: 16, h: 32 });
      body += svg.enter(svg.g(
        svg.rect(EX, y, W - EX, EH, { cls: last ? 'zone' : 'box', r: 16 }) +
        svg.text(EX + 26, y + 34, ev.view.toUpperCase(), { cls: 't-xs t-mono col-label', anchor: 'start' }) +
        svg.text(EX + 26, y + 72, ev.line, { cls: 'vf-line t-mono', anchor: 'start' }) +
        svg.text(EX + 26, y + 100, ev.note, { cls: 't-muted vf-note', anchor: 'start' }) +
        svg.chip(W - 24 - st.w - 40, mid - 16, ev.status, { z: 'green', size: 16, h: 32 }).markup +
        svg.circle(W - 40, mid, 14, { cls: 'stop' }) +
        svg.path(`M${W - 47} ${mid}l5 5l9 -10`, { cls: 'check' }),
        { cls: 'z-green' }), at + 250);
    });
    const vy = stackH + 30;
    body += svg.enter(svg.g(
      svg.rect(0, vy, W, 64, { cls: 'zone', r: 32 }) +
      svg.circle(40, vy + 32, 15, { cls: 'z-fill' }) +
      svg.path(`M32 ${vy + 32}l6 6l10 -12`, { cls: 'check vf-dark' }) +
      svg.text(72, vy + 41, s.verdict, { cls: 'z-text band-t', anchor: 'start' }),
      { cls: 'z-green' }), 700 + 450 * s.evidence.length + 200);
    const H = vy + 64;
    const label = `${s.title}. Claim: ${s.claim.text}. ${s.evidence.map((e) => `${e.view}: ${e.line} (${e.status})`).join('. ')}. ${s.verdict}`;
    return `${html.head(s)}${svg.scene(W, H, label, body, 'verify')}${html.footnote(s.footnote)}`;
  };

  /* Two side-by-side runbooks. Data: panels[{ head, tag, z, steps[{ t, d, mono? }], watch }]. */
  const runbook = (s) => {
    const W = 1440;
    const GAP = 32;
    const n = s.panels.length;
    const pw = (W - GAP * (n - 1)) / n;
    const PAD = 28;
    const tx = PAD + 50;
    const dMax = Math.floor((pw - tx - PAD) / (17 * 0.55));
    const laid = s.panels.map((p) => {
      let y = 96;
      const steps = p.steps.map((st) => {
        const dl = wrap(st.d, st.mono ? Math.floor(dMax * 0.9) : dMax);
        const top = y;
        y += 30 + dl.length * 24 + 18;
        return { ...st, dl, top };
      });
      return { p, steps, h: y };
    });
    const stepsH = Math.max(...laid.map((l) => l.h));
    const H = stepsH + 70;
    let body = '';
    laid.forEach(({ p, steps }, i) => {
      const x = i * (pw + GAP);
      const tag = svg.chip(0, 0, p.tag, { size: 15, h: 28 });
      let g = svg.rect(x, 0, pw, H, { cls: 'zone', r: 18 }) +
        svg.rect(x, 0, pw, 6, { cls: 'card-top', r: 3 }) +
        svg.text(x + PAD, 52, p.head, { cls: 'z-text col-head', anchor: 'start' }) +
        svg.chip(x + pw - PAD - tag.w, 30, p.tag, { z: p.z, size: 15, h: 28 }).markup;
      steps.forEach((st, k) => {
        g += svg.enter(
          svg.circle(x + PAD + 17, st.top + 12, 17, { cls: 'z-fill' }) +
          svg.text(x + PAD + 17, st.top + 19, String(k + 1), { cls: 't-dark rb-num' }) +
          svg.text(x + tx, st.top + 20, st.t, { cls: 'col-t', anchor: 'start' }) +
          st.dl.map((l, j) => svg.text(x + tx, st.top + 46 + j * 24, l, { cls: `t-muted col-d${st.mono ? ' t-mono' : ''}`, anchor: 'start' })).join(''),
          500 + 300 * k + 150 * i);
        if (k < steps.length - 1) g += svg.path(`M${x + PAD + 17} ${st.top + 32}L${x + PAD + 17} ${steps[k + 1].top - 8}`, { cls: 'wire faint' });
      });
      g += svg.enter(
        svg.path(`M${x + PAD} ${stepsH + 4}L${x + pw - PAD} ${stepsH + 4}`, { cls: 'wire faint dashed' }) +
        svg.g(svg.circle(x + PAD + 12, stepsH + 36, 12, { cls: 'z-fill' }) +
          svg.text(x + PAD + 12, stepsH + 42, '!', { cls: 't-dark rb-num' }) +
          svg.text(x + PAD + 36, stepsH + 43, p.watch, { cls: 'z-text rb-watch', anchor: 'start' }), { cls: 'z-orange' }),
        500 + 300 * p.steps.length + 150 * i);
      body += svg.enter(svg.g(g, { cls: `z-${p.z}` }), 200 + 200 * i);
    });
    const label = `${s.title}. ${s.panels.map((p) => `${p.head} (${p.tag}): ${p.steps.map((st, k) => `${k + 1}. ${st.t}: ${st.d}`).join('; ')}. Watch for: ${p.watch}`).join(' ')}`;
    return `${html.head(s)}${svg.scene(W, H, label, body, 'runbook')}${html.footnote(s.footnote)}`;
  };

  /* Before-to-evidence lanes, one per question. Data: lanes[{ q, z, before, after, where }], band. */
  const recap = (s) => {
    const W = 1440;
    const GAP = 24;
    const n = s.lanes.length;
    const lw = (W - GAP * (n - 1)) / n;
    const PAD = 22;
    const max = Math.floor((lw - PAD * 2) / (19 * 0.55));
    const bl = s.lanes.map((l) => wrap(l.before, max));
    const al = s.lanes.map((l) => wrap(l.after, max - 2));
    const BH = 40 + Math.max(...bl.map((x) => x.length)) * 26;
    const AH = 40 + Math.max(...al.map((x) => x.length)) * 26;
    const by = 70;
    const ay = by + BH + 70;
    const wy = ay + AH + 22;
    const LH = wy + 34 + 22;
    let body = '';
    s.lanes.forEach((l, i) => {
      const x = i * (lw + GAP);
      const cxm = x + lw / 2;
      const at = 300 + 380 * i;
      const where = svg.chip(0, 0, l.where, { size: 15, h: 30 });
      body += svg.enter(svg.g(
        svg.rect(x, 0, lw, LH, { cls: 'box soft', r: 18 }) +
        svg.rect(x, 0, lw, 6, { cls: 'card-top', r: 3 }) +
        svg.circle(x + PAD + 15, 38, 15, { cls: 'z-fill' }) +
        svg.text(x + PAD + 15, 44, String(i + 1), { cls: 't-dark rb-num' }) +
        svg.text(x + PAD + 42, 45, l.q, { cls: 'z-text rc-q', anchor: 'start' }) +
        svg.rect(x + 14, by, lw - 28, BH, { cls: 'box soft rc-before', r: 12 }) +
        bl[i].map((t, k) => svg.text(x + PAD + 6, by + 32 + k * 26, t, { cls: 't-muted rc-before-t', anchor: 'start' })).join(''),
        { cls: `z-${l.z}` }), at);
      body += svg.trace(`M${cxm} ${by + BH + 8}L${cxm} ${ay - 12}`, { cls: 'wire link', at: at + 250, dur: 400 }) +
        svg.enter(svg.path(`M${cxm - 8} ${ay - 20}l8 9l8 -9`, { cls: 'wire link' }), at + 550);
      body += svg.enter(svg.g(
        svg.rect(x + 14, ay, lw - 28, AH, { cls: 'zone', r: 12 }) +
        svg.path(`M${x + PAD + 4} ${ay + 26}l6 6l11 -13`, { cls: 'check' }) +
        al[i].map((t, k) => svg.text(x + PAD + 34, ay + 32 + k * 26, t, { cls: 'rc-after-t', anchor: 'start' })).join(''),
        { cls: 'z-green' }) +
        svg.chip(cxm - where.w / 2, wy, l.where, { z: l.z, size: 15, h: 30 }).markup, at + 600);
    });
    let H = LH;
    if (s.band) {
      const y = LH + 26;
      body += svg.enter(svg.g(
        svg.rect(0, y, W, 64, { cls: 'zone', r: 32 }) +
        svg.circle(40, y + 32, 15, { cls: 'z-fill' }) +
        svg.path(`M32 ${y + 32}l6 6l10 -12`, { cls: 'check vf-dark' }) +
        svg.text(72, y + 41, s.band, { cls: 'z-text band-t', anchor: 'start' }),
        { cls: 'z-green' }), 300 + 380 * n + 400);
      H = y + 64;
    }
    const label = `${s.title}. ${s.lanes.map((l) => `${l.q} Before: ${l.before}. After: ${l.after} (${l.where}).`).join(' ')}${s.band ? ` ${s.band}` : ''}`;
    return `${html.head(s)}${svg.scene(W, H, label, body, 'recap')}${html.footnote(s.footnote)}`;
  };

  /* Schematic of the Agent Debug Logs panel. Data: crumb, sessions[], regions{ sessions, summary, logs, flow, cache, share: { title, q, tag?, z } }, lit[] (ids). */
  const PANEL = {
    sessions: [0, 80, 300, 460], summary: [320, 80, 1120, 140], logs: [320, 240, 440, 300],
    flow: [780, 240, 320, 300], cache: [1120, 240, 320, 140], share: [1120, 400, 320, 140]
  };
  /* Small wireframes that make each region read as the real view. */
  const PANEL_MINI = {
    summary: (x, y, w) => [0, 1, 2, 3, 4].map((k) =>
      svg.rect(x + 470 + k * 104, y + 30, 90, 80, { cls: 'box soft', r: 10 }) +
      svg.rect(x + 485 + k * 104, y + 52, 60, 16, { cls: 'ci-mark', r: 4 }) +
      svg.rect(x + 485 + k * 104, y + 80, 44, 8, { cls: 'ci-skel', r: 4 })).join(''),
    logs: (x, y, w) => [0, 1, 2, 3, 4].map((k) => {
      const ry = y + 120 + k * 34;
      const ind = k === 2 || k === 3 ? 28 : 0;
      return svg.rect(x + 24 + ind, ry, 86, 22, { cls: 'ci-mark', r: 6 }) +
        svg.rect(x + 124 + ind, ry + 6, w - 170 - ind - k * 24, 10, { cls: 'ci-skel', r: 5 });
    }).join(''),
    flow: (x, y, w) => {
      const px = x + 40; const py = y + 190; const cx = x + w - 120;
      return [-60, 0, 60].map((d) =>
        svg.path(`M ${px + 80} ${py} C ${px + 130} ${py}, ${cx - 50} ${py + d}, ${cx} ${py + d}`, { cls: 'wire' }) +
        svg.rect(cx, py + d - 18, 90, 36, { cls: 'box soft', r: 8 })).join('') +
        svg.rect(px, py - 20, 80, 40, { cls: 'ci-mark', r: 8 });
    }
  };
  const panelMap = (s) => {
    const W = 1440;
    let body = svg.enter(
      svg.rect(0, 0, W, 60, { cls: 'box head', r: 14 }) +
      svg.text(24, 38, 'Agent Debug Logs', { cls: 'lt-title', anchor: 'start' }) +
      svg.text(232, 38, `› ${s.crumb}`, { cls: 't-muted lt-title t-mono', anchor: 'start' }), 100);
    const order = Object.keys(PANEL);
    order.forEach((id, i) => {
      const r = s.regions[id];
      const [x, y, w, h] = PANEL[id];
      const lit = s.lit.includes(id);
      const tag = r.tag ? svg.chip(0, 0, r.tag, { size: 14, h: 26 }) : null;
      let inner = svg.rect(x, y, w, h, { cls: lit ? 'zone' : 'box soft', r: 14 }) +
        (lit ? svg.rect(x, y, 6, h, { cls: 'card-edge', r: 3 }) : '') +
        svg.text(x + 24, y + 40, r.title, { cls: `ci-label${lit ? ' z-text' : ''}`, anchor: 'start' }) +
        svg.lines(x + 24, y + 74, r.q, { cls: 'ci-small t-muted', anchor: 'start', max: Math.floor((w - 48) / 10.5), lh: 26 });
      if (tag) inner += svg.chip(x + w - tag.w - 16, y + 18, r.tag, { z: r.z, size: 14, h: 26 }).markup;
      if (PANEL_MINI[id]) inner += PANEL_MINI[id](x, y, w, h);
      if (id === 'sessions' && s.sessions) {
        s.sessions.forEach((name, k) => {
          const sy = y + 150 + k * 70;
          inner += svg.rect(x + 18, sy, w - 36, 56, { cls: k === s.activeSession ? 'zone' : 'box soft', r: 10 }) +
            svg.text(x + 36, sy + 35, name, { cls: 'ci-small t-mono', anchor: 'start' });
        });
      }
      const g = svg.g(inner, { cls: `z-${r.z}${lit ? '' : ' ci-tail'}` });
      body += lit ? svg.pop(g, 500 + i * 160) : svg.enter(g, 250 + i * 60);
    });
    const label = `${s.title}. The Agent Debug Logs panel: ${order.map((id) => `${s.regions[id].title} answers ${s.regions[id].q}${s.lit.includes(id) ? ' (highlighted)' : ''}`).join('. ')}.`;
    return html.head(s) + svg.scene(W, 540, label, body, 'panel-map') + html.footnote(s.footnote);
  };

  /* Summary view mock. Data: session, metrics[{ value, label, z, to? }], buttons[{ label, q, z }]. */
  const summaryBoard = (s) => {
    const W = 1440;
    const GAP = 20;
    const n = s.metrics.length;
    const mw = (W - GAP * (n - 1)) / n;
    const bw = (W - GAP * 2) / 3;
    let body = svg.enter(
      svg.rect(0, 0, W, 60, { cls: 'box head', r: 14 }) +
      svg.text(24, 38, 'Agent Debug Logs', { cls: 'lt-title', anchor: 'start' }) +
      svg.text(232, 38, `› ${s.session} › Summary`, { cls: 't-muted lt-title t-mono', anchor: 'start' }), 100);
    s.metrics.forEach((m, i) => {
      const x = i * (mw + GAP);
      body += svg.enter(svg.g(
        svg.rect(x, 84, mw, 150, { cls: 'zone', r: 14 }) +
        svg.text(x + mw / 2, 160, m.value, { cls: 'ci-metric z-text' }) +
        svg.lines(x + mw / 2, 200, m.label, { cls: 'ci-small t-muted', max: Math.floor((mw - 24) / 10.5), lh: 24 }),
        { cls: `z-${m.z}` }), 250 + i * 140);
    });
    s.buttons.forEach((b, i) => {
      const x = i * (bw + GAP);
      body += svg.enter(svg.g(
        svg.rect(x, 330, bw, 130, { cls: 'box', r: 14 }) +
        svg.rect(x, 330, bw, 6, { cls: 'card-edge', r: 3 }) +
        svg.text(x + 28, 378, b.label, { cls: 'ci-label z-text', anchor: 'start' }) +
        svg.lines(x + 28, 418, b.q, { cls: 'ci-small t-muted', anchor: 'start', max: Math.floor((bw - 56) / 10.5), lh: 26 }),
        { cls: `z-${b.z}` }), 1100 + i * 160);
    });
    s.metrics.forEach((m, i) => {
      if (m.to === undefined) return;
      const x1 = i * (mw + GAP) + mw / 2;
      const x2 = m.to * (bw + GAP) + bw / 2;
      body += svg.g(svg.trace(curve(x1, 234, x2, 330), { cls: 'route', at: 1700, dur: 500 }), { cls: `z-${m.z}` });
    });
    const label = `${s.title}. Summary for ${s.session}: ${s.metrics.map((m) => `${m.value} ${m.label}`).join(', ')}. Buttons: ${s.buttons.map((b) => `${b.label} (${b.q})`).join(', ')}.`;
    return html.head(s) + svg.scene(W, 460, label, body, 'summary-board') + html.footnote(s.footnote);
  };

  /* Cache reuse per parent model request. Data: points[{ t, pct }], gapAfter?, gapLabel?, low (threshold), marks[{ i, side, label, detail }]. */
  const cacheTimeline = (s) => {
    const W = 1440;
    const X0 = 90;
    const top = 30;
    const CH = 260;
    const base = top + CH;
    const n = s.points.length;
    const gapW = s.gapAfter != null ? 110 : 0;
    const slot = (W - X0 - gapW) / n;
    const bw = slot * 0.62;
    const cx = (i) => X0 + i * slot + (s.gapAfter != null && i > s.gapAfter ? gapW : 0) + slot / 2;
    let body = svg.enter(
      svg.path(`M${X0} ${top}V${base}H${W}`, { cls: 'wire' }) +
      svg.path(`M${X0} ${top + CH / 2}H${W}`, { cls: 'wire faint ci-dashed' }) +
      svg.text(X0 - 14, top + 8, '100%', { cls: 't-xs t-mono', anchor: 'end' }) +
      svg.text(X0 - 14, top + CH / 2 + 6, '50%', { cls: 't-xs t-mono', anchor: 'end' }) +
      svg.text(X0 - 14, base + 4, '0%', { cls: 't-xs t-mono', anchor: 'end' }), 100);
    s.points.forEach((p, i) => {
      const h = Math.max(4, (CH * p.pct) / 100);
      const low = p.pct < s.low;
      body += svg.enter(svg.g(
        svg.rect(cx(i) - bw / 2, base - h, bw, h, { cls: 'z-fill', r: 4 }) +
        (low ? svg.text(cx(i), base - h - 12, `${p.pct}%`, { cls: 't-sm t-mono z-text' }) : ''),
        { cls: `z-${low ? 'orange' : 'local'}` }), 250 + i * 70);
    });
    if (s.gapAfter != null) {
      const gx = cx(s.gapAfter) + slot / 2 + gapW / 2;
      body += svg.enter(
        svg.path(`M${gx - 30} ${top + 20}V${base} M${gx + 30} ${top + 20}V${base}`, { cls: 'wire ci-dashed' }) +
        svg.lines(gx, top + 100, s.gapLabel, { cls: 't-sm t-mono t-muted', max: 7, lh: 24 }), 250 + (s.gapAfter + 1) * 70);
    }
    s.marks.forEach((m, k) => {
      const x = cx(m.i);
      const BW = 400;
      const bx = Math.min(W - BW, Math.max(0, m.side === 'left' ? x + 24 - BW : x - 24));
      const by = base + 56;
      body += svg.enter(svg.g(
        svg.path(`M${x} ${base + 6}V${by}`, { cls: 'route' }) +
        svg.rect(bx, by, BW, 124, { cls: 'zone', r: 14 }) +
        svg.text(bx + 22, by + 38, m.label, { cls: 'ci-label z-text', anchor: 'start' }) +
        svg.lines(bx + 22, by + 72, m.detail, { cls: 'ci-small', anchor: 'start', max: 36, lh: 25 }),
        { cls: `z-${m.z || 'orange'}` }), 1700 + k * 450);
    });
    const label = `${s.title}. Cache reuse for each parent model request: ${s.points.map((p) => `${p.t} ${p.pct}%`).join(', ')}. ${s.marks.map((m) => `${m.label}: ${m.detail}`).join('. ')}.`;
    return html.head(s) + svg.scene(W, base + 190, label, body, 'cache-timeline') + html.footnote(s.footnote);
  };

  window.SCENES = {
    'panel-map': panelMap, 'summary-board': summaryBoard, 'cache-timeline': cacheTimeline,
    'run-inspector': runInspector, 'pstack-intro': pstackIntro, 'harness-sunset': harnessSunset, 'seat-briefs': seatBriefs, 'troubleshoot-hub': troubleshootHub, 'answer-audit': answerAudit, 'share-path': sharePath, 'request-map': requestMap,
    'context-budget': contextBudget, 'history-fold': historyFold,
    'prefix-diff': prefixDiff, 'handoff-map': handoffMap,
    'source-compare': sourceCompare, 'telemetry-route': telemetryRoute,
    rows, 'logs-tree': logsTree, 'flow-chart': flowChart, columns, verify, runbook, recap
  };
})();
